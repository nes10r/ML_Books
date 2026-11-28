"""Kiçik GPT: yalnız dekodlayıcılı transformer, səbəbli maska, simvol səviyyəli dil modeli və nümunə götürmə üsulları."""
import copy
import math

import torch
import torch.nn as nn
import torch.nn.functional as F

from corpus import load_corpus

torch.manual_seed(42)
text = load_corpus()
chars = sorted(set(text))
stoi = {c: i for i, c in enumerate(chars)}
data = torch.tensor([stoi[c] for c in text])
split = int(0.9 * len(data))
train, valid = data[:split], data[split:]
CTX, BATCH = 128, 32


def batch(source, g=None):
    idx = torch.randint(0, len(source) - CTX - 1, (BATCH,), generator=g)
    return torch.stack([source[i:i + CTX] for i in idx]), torch.stack([source[i + 1:i + CTX + 1] for i in idx])


class Block(nn.Module):
    """Pre-LN transformer bloku: x + Diqqət(LN(x)), sonra x + FFN(LN(x))."""

    def __init__(self, d, heads, dropout=0.2):
        super().__init__()
        self.ln1, self.ln2 = nn.LayerNorm(d), nn.LayerNorm(d)
        self.attn = nn.MultiheadAttention(d, heads, dropout=dropout, batch_first=True)
        self.ffn = nn.Sequential(nn.Linear(d, 4 * d), nn.GELU(), nn.Linear(4 * d, d), nn.Dropout(dropout))

    def forward(self, x, mask):
        h = self.ln1(x)
        x = x + self.attn(h, h, h, attn_mask=mask, need_weights=False)[0]
        return x + self.ffn(self.ln2(x))


class MiniGPT(nn.Module):
    def __init__(self, vocab, d=128, heads=4, layers=4):
        super().__init__()
        self.tok = nn.Embedding(vocab, d)
        self.pos = nn.Embedding(CTX, d)                     # öyrənilən mövqe yerləşdirmələri (GPT-2-dəki kimi)
        self.blocks = nn.ModuleList([Block(d, heads) for _ in range(layers)])
        self.ln = nn.LayerNorm(d)
        self.head = nn.Linear(d, vocab, bias=False)
        self.head.weight = self.tok.weight                  # çəki bölüşdürülməsi: giriş və çıxış yerləşdirmələri eyni

    def forward(self, idx):
        T = idx.shape[1]
        mask = torch.triu(torch.ones(T, T, dtype=torch.bool), diagonal=1)    # səbəbli maska
        x = self.tok(idx) + self.pos(torch.arange(T))
        for b in self.blocks:
            x = b(x, mask)
        return self.head(self.ln(x))


@torch.no_grad()
def valid_loss(model, n=20):
    g = torch.Generator().manual_seed(0)
    model.eval()
    return sum(F.cross_entropy(model(X).reshape(-1, len(chars)), Y.reshape(-1)).item() for X, Y in (batch(valid, g) for _ in range(n))) / n


model = MiniGPT(len(chars))
print(f"MiniGPT: {sum(p.numel() for p in model.parameters()):,} parametr, kontekst {CTX} simvol, 4 blok × 4 baş")
opt = torch.optim.AdamW(model.parameters(), lr=1e-3, weight_decay=0.1)
sched = torch.optim.lr_scheduler.OneCycleLR(opt, max_lr=1e-3, total_steps=2000, pct_start=0.1)   # isinmə + azalma
best, best_state = float("inf"), None
for step in range(1, 2001):
    model.train()
    X, Y = batch(train)
    loss = F.cross_entropy(model(X).reshape(-1, len(chars)), Y.reshape(-1))
    loss.backward()
    nn.utils.clip_grad_norm_(model.parameters(), 1.0)
    opt.step()
    opt.zero_grad()
    sched.step()
    if step % 500 == 0:
        vl = valid_loss(model)
        if vl < best:
            best, best_state = vl, copy.deepcopy(model.state_dict())
        print(f"addım {step:4d}: təlim itkisi = {loss.item():.3f}, validasiya çaşqınlığı = {math.exp(vl):.2f}")
model.load_state_dict(best_state)
print(f"Ən yaxşı validasiya çaşqınlığı = {math.exp(best):.2f} (Fəsil 14, char-RNN: 4.76)")


def sample_next(logits, temperature=1.0, top_k=None, top_p=None, g=None):
    logits = logits / temperature
    if top_k:                                                       # yalnız ən ehtimallı k token
        kth = torch.topk(logits, top_k).values[-1]
        logits = logits.masked_fill(logits < kth, float("-inf"))
    if top_p:                                                       # ehtimal cəmi p-yə çatana qədər
        sorted_logits, order = torch.sort(logits, descending=True)
        cum = torch.cumsum(F.softmax(sorted_logits, -1), -1)
        remove = cum - F.softmax(sorted_logits, -1) > top_p
        logits[order[remove]] = float("-inf")
    return torch.multinomial(F.softmax(logits, -1), 1, generator=g).item()


@torch.no_grad()
def generate(prompt, n=150, seed=0, **kw):
    g = torch.Generator().manual_seed(seed)
    model.eval()
    idx = torch.tensor([[stoi[c] for c in prompt]])
    for _ in range(n):
        nxt = sample_next(model(idx[:, -CTX:])[0, -1], g=g, **kw)
        idx = torch.cat([idx, torch.tensor([[nxt]])], dim=1)
    return "".join(chars[i] for i in idx[0]).replace("\n", " ")


for name, kw in [("acgöz (T → 0)", {"temperature": 1e-4}), ("T = 0.8", {"temperature": 0.8}),
                 ("top-k = 10", {"top_k": 10}), ("top-p = 0.9", {"top_p": 0.9})]:
    print(f"\n{name}: {generate('neyron şəbəkə ', **kw)}")
