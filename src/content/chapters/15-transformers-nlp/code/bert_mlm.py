"""BERT tipli öncədən öyrətmə: maskalama qaydası (80/10/10) və kiçik kodlayıcının maskalanmış söz proqnozu."""
import re
from collections import Counter

import torch
import torch.nn as nn
import torch.nn.functional as F

from corpus import load_corpus

torch.manual_seed(0)
text = load_corpus()
sentences = [re.findall(r"[a-zəğıöüşç0-9]+", s) for s in re.split(r"[.!?\n]", text)]
sentences = [s for s in sentences if 5 <= len(s) <= 30]
counts = Counter(w for s in sentences for w in s)
SPECIAL = ["[PAD]", "[UNK]", "[CLS]", "[MASK]"]
vocab = SPECIAL + [w for w, c in counts.most_common() if c >= 3]
stoi = {w: i for i, w in enumerate(vocab)}
PAD, UNK, CLS, MASK = range(4)
encode = lambda s: [CLS] + [stoi.get(w, UNK) for w in s]
split = int(0.9 * len(sentences))
train_s, valid_s = sentences[:split], sentences[split:]
print(f"{len(sentences):,} cümlə, lüğət {len(vocab):,} söz (≥ 3 dəfə rast gəlinən)")


def mask_tokens(ids, g, p=0.15):
    """BERT: tokenlərin 15%-i seçilir; onların 80%-i [MASK], 10%-i təsadüfi söz, 10%-i dəyişmədən qalır."""
    ids = ids.clone()
    labels = torch.full_like(ids, -100)                                # -100: itkiyə daxil deyil
    cand = (ids > MASK)                                                # xüsusi tokenlər maskalanmır
    chosen = (torch.rand(ids.shape, generator=g) < p) & cand
    labels[chosen] = ids[chosen]
    r = torch.rand(ids.shape, generator=g)
    ids[chosen & (r < 0.8)] = MASK
    rand_pos = chosen & (r >= 0.8) & (r < 0.9)
    ids[rand_pos] = torch.randint(len(SPECIAL), len(vocab), (int(rand_pos.sum()),), generator=g)
    return ids, labels


g = torch.Generator().manual_seed(1)
demo = torch.tensor(encode(train_s[3]))
m, lab = mask_tokens(demo, g, p=0.3)
print("Nümunə:", " ".join(vocab[i] for i in demo))
print("Maskalanmış:", " ".join(vocab[i] for i in m))


def to_batch(sents, g):
    seqs = [torch.tensor(encode(s)) for s in sents]
    X = nn.utils.rnn.pad_sequence(seqs, batch_first=True, padding_value=PAD)
    return mask_tokens(X, g)


class TinyBERT(nn.Module):
    def __init__(self, vocab_size, d=128, heads=4, layers=3, max_len=32):
        super().__init__()
        self.tok, self.pos = nn.Embedding(vocab_size, d, padding_idx=PAD), nn.Embedding(max_len, d)
        layer = nn.TransformerEncoderLayer(d, heads, 4 * d, dropout=0.1, batch_first=True, norm_first=True)
        self.encoder = nn.TransformerEncoder(layer, layers, enable_nested_tensor=False)   # ikitərəfli: maska yoxdur, hamı hamını görür
        self.head = nn.Linear(d, vocab_size)

    def forward(self, X):
        h = self.tok(X) + self.pos(torch.arange(X.shape[1]))
        return self.head(self.encoder(h, src_key_padding_mask=X == PAD))


model = TinyBERT(len(vocab))
opt = torch.optim.AdamW(model.parameters(), lr=1e-3, weight_decay=0.01)
for epoch in range(25):
    model.train()
    perm = torch.randperm(len(train_s), generator=torch.Generator().manual_seed(epoch)).tolist()
    for i in range(0, len(perm), 64):
        X, Y = to_batch([train_s[j] for j in perm[i:i + 64]], g)
        loss = F.cross_entropy(model(X).reshape(-1, len(vocab)), Y.reshape(-1), ignore_index=-100)
        loss.backward()
        opt.step()
        opt.zero_grad()

model.eval()
gv = torch.Generator().manual_seed(123)
with torch.no_grad():
    X, Y = to_batch(valid_s, gv)
    pred = model(X).argmax(-1)
sel = Y != -100
acc = (pred[sel] == Y[sel]).float().mean().item()
top_word = counts.most_common(1)[0][0]
baseline = (Y[sel] == stoi[top_word]).float().mean().item()
print(f"\nValidasiya: maskalanmış sözlərin düzgün proqnozu = {acc:.3f} (həmişə “{top_word}” deyən model: {baseline:.3f})")

for s in ["model təlim [MASK] üzərində öyrədilir", "qərar [MASK] dərinliyi requlyarlaşdırma üçün vacibdir", "test dəstində [MASK] qiymətləndiririk"]:
    ids = torch.tensor([[CLS] + [MASK if w == "[MASK]" else stoi.get(w, UNK) for w in s.split()]])
    with torch.no_grad():
        p = F.softmax(model(ids)[0], -1)
    pos = s.split().index("[MASK]") + 1
    top = torch.topk(p[pos], 3)
    print(f"  “{s}” → " + ", ".join(f"{vocab[i]} ({v:.2f})" for v, i in zip(top.values, top.indices)))
