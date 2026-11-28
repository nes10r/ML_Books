"""Simvol səviyyəli RNN dil modeli: təlim, çaşqınlıq (perplexity) və temperaturla mətn generasiyası."""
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
print(f"Korpus: {len(text):,} simvol, lüğət: {len(chars)} simvol; təlim {len(train):,}, validasiya {len(valid):,}")

SEQ, BATCH = 100, 64


def batch(source, g=None):
    idx = torch.randint(0, len(source) - SEQ - 1, (BATCH,), generator=g)
    X = torch.stack([source[i:i + SEQ] for i in idx])
    Y = torch.stack([source[i + 1:i + SEQ + 1] for i in idx])        # hədəf: növbəti simvol (1 addım sürüşmə)
    return X, Y


class CharRNN(nn.Module):
    def __init__(self, vocab, emb=32, hidden=192, dropout=0.3):
        super().__init__()
        self.embed = nn.Embedding(vocab, emb)                          # indeks → öyrənilən vektor
        self.gru = nn.GRU(emb, hidden, batch_first=True)
        self.drop = nn.Dropout(dropout)
        self.out = nn.Linear(hidden, vocab)                            # hər addımda növbəti simvolun logitləri

    def forward(self, X, h=None):
        z, h = self.gru(self.embed(X), h)
        return self.out(self.drop(z)), h


@torch.no_grad()
def valid_loss(model, n=20):
    g = torch.Generator().manual_seed(0)
    model.eval()
    losses = []
    for _ in range(n):
        X, Y = batch(valid, g)
        logits, _ = model(X)
        losses.append(F.cross_entropy(logits.reshape(-1, len(chars)), Y.reshape(-1)).item())
    return sum(losses) / n


model = CharRNN(len(chars))
freq = torch.bincount(train, minlength=len(chars)).float()
unigram = -(freq / freq.sum() * torch.log(freq / freq.sum() + 1e-12)).sum().item()
print(f"Müqayisə: təsadüfi təxmin çaşqınlığı = {len(chars)}, simvol tezliklərinə görə = {math.exp(unigram):.1f}")
print(f"Təlimdən əvvəl: validasiya itkisi = {valid_loss(model):.3f}")

import copy

opt = torch.optim.Adam(model.parameters(), lr=3e-3)
best, best_state = float("inf"), None
for step in range(1, 2001):
    model.train()
    X, Y = batch(train)
    logits, _ = model(X)
    loss = F.cross_entropy(logits.reshape(-1, len(chars)), Y.reshape(-1))
    loss.backward()
    nn.utils.clip_grad_norm_(model.parameters(), 1.0)
    opt.step()
    opt.zero_grad()
    if step % 250 == 0:
        vl = valid_loss(model)
        if vl < best:
            best, best_state = vl, copy.deepcopy(model.state_dict())
        print(f"addım {step:4d}: təlim itkisi = {loss.item():.3f}, validasiya itkisi = {vl:.3f}, çaşqınlıq = {math.exp(vl):.2f}")
model.load_state_dict(best_state)                                      # erkən dayandırma: ən yaxşı yoxlama nöqtəsi
print(f"Ən yaxşı validasiya çaşqınlığı = {math.exp(best):.2f}")


@torch.no_grad()
def generate(prompt, n=160, temperature=1.0, seed=0):
    g = torch.Generator().manual_seed(seed)
    model.eval()
    X = torch.tensor([[stoi[c] for c in prompt]])
    logits, h = model(X)
    out = prompt
    for _ in range(n):
        probs = F.softmax(logits[0, -1] / temperature, dim=-1)          # temperatur: logitləri bölürük
        nxt = torch.multinomial(probs, 1, generator=g).item()
        out += chars[nxt]
        logits, h = model(torch.tensor([[nxt]]), h)                    # gizli vəziyyəti saxlayaraq davam edirik
    return out.replace("\n", " ")


for T in (0.2, 0.8, 1.5):
    print(f"\nT = {T}: {generate('maşın öyrənməsi ', temperature=T)}")
