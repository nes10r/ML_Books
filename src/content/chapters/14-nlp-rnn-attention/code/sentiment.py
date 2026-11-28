"""Sentiment analizi: söz çantası + logistik reqressiya və ikitərəfli GRU (sintetik rəylər, inkar və “amma”)."""
import random
import re

import torch
import torch.nn as nn
import torch.nn.functional as F
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.linear_model import LogisticRegression
from torch.nn.utils.rnn import pack_padded_sequence, pad_sequence

SUBJ = ["yemək", "xidmət", "otaq", "qiymət", "mənzərə", "işçilər", "musiqi", "çatdırılma", "kofe", "çarpayı"]
POS = ["yaxşı", "əla", "gözəl", "mükəmməl", "xoş", "qənaətbəxş", "möhtəşəm", "rahat"]
NEG = ["pis", "bərbad", "zəif", "xoşagəlməz", "narahat", "dözülməz", "biabırçı", "qənaətbəxş olmayan"]
FILL = ["", "çox", "həqiqətən", "bir az", "olduqca"]


def clause(rng, positive):
    """İnkarla və ya inkarsız cümlə; ‘pis deyildi’ müsbət, ‘dadlı deyildi’ mənfidir."""
    negate = rng.random() < 0.4
    adj = rng.choice(POS if positive != negate else NEG)
    f = rng.choice(FILL)
    return f"{rng.choice(SUBJ)} {f + ' ' if f else ''}{adj} {'deyildi' if negate else 'idi'}"


def review(rng):
    label = rng.random() < 0.5
    if rng.random() < 0.5:
        return clause(rng, label), int(label)
    # “amma” ilə iki hissə: ümumi qiymət ikinci hissəyə görə verilir
    return f"{clause(rng, not label)}, amma {clause(rng, label)}", int(label)


rng = random.Random(7)
data = [review(rng) for _ in range(5000)]
train, test = data[:4000], data[4000:]
print("Nümunələr:", *[f"“{t}” → {'müsbət' if y else 'mənfi'}" for t, y in data[:3]], sep="\n  ")

# 1) Söz çantası: söz sırası itir
vec = CountVectorizer(token_pattern=r"[^\s,]+", ngram_range=(1, 1))
Xtr = vec.fit_transform([t for t, _ in train])
bow = LogisticRegression(max_iter=1000).fit(Xtr, [y for _, y in train])
acc_bow = bow.score(vec.transform([t for t, _ in test]), [y for _, y in test])
vec2 = CountVectorizer(token_pattern=r"[^\s,]+", ngram_range=(1, 2))
bow2 = LogisticRegression(max_iter=1000).fit(vec2.fit_transform([t for t, _ in train]), [y for _, y in train])
acc_bow2 = bow2.score(vec2.transform([t for t, _ in test]), [y for _, y in test])
print(f"\nSöz çantası + logistik reqressiya: test = {acc_bow:.3f}; söz cütləri (bigram) ilə: {acc_bow2:.3f}")

# 2) Embedding + ikitərəfli GRU
tokenize = lambda s: re.findall(r"[^\s,]+|,", s)
vocab = {"<pad>": 0, "<unk>": 1}
for t, _ in train:
    for w in tokenize(t):
        vocab.setdefault(w, len(vocab))
encode = lambda s: torch.tensor([vocab.get(w, 1) for w in tokenize(s)])


def to_batch(items):
    seqs = [encode(t) for t, _ in items]
    lengths = torch.tensor([len(s) for s in seqs])
    return pad_sequence(seqs, batch_first=True, padding_value=0), lengths, torch.tensor([y for _, y in items])


class SentimentGRU(nn.Module):
    def __init__(self, vocab_size, bidirectional=True):
        super().__init__()
        self.embed = nn.Embedding(vocab_size, 32, padding_idx=0)
        self.gru = nn.GRU(32, 64, batch_first=True, bidirectional=bidirectional)
        self.head = nn.Linear(64 * (2 if bidirectional else 1), 2)

    def forward(self, X, lengths):
        packed = pack_padded_sequence(self.embed(X), lengths, batch_first=True, enforce_sorted=False)
        _, h = self.gru(packed)                     # doldurma tokenləri nəzərə alınmır; h: son həqiqi addım(lar)
        return self.head(torch.cat(list(h), dim=1))  # ikitərəfli: irəli və geri vəziyyətlər birləşdirilir


Xte, Lte, Yte = to_batch(test)
for bidir in (False, True):
    torch.manual_seed(0)
    model = SentimentGRU(len(vocab), bidirectional=bidir)
    opt = torch.optim.Adam(model.parameters(), lr=3e-3)
    for epoch in range(6):
        model.train()
        random.Random(epoch).shuffle(train)
        for i in range(0, len(train), 64):
            X, L, Y = to_batch(train[i:i + 64])
            loss = F.cross_entropy(model(X, L), Y)
            loss.backward()
            opt.step()
            opt.zero_grad()
    model.eval()
    with torch.no_grad():
        acc = (model(Xte, Lte).argmax(1) == Yte).float().mean().item()
    print(f"{'İkitərəfli' if bidir else 'Birtərəfli'} GRU: test = {acc:.3f} ({sum(p.numel() for p in model.parameters()):,} parametr)")

for s in ["yemək pis deyildi", "otaq gözəl idi, amma işçilər bərbad idi", "qiymət zəif idi, amma kofe çox əla idi"]:
    X, L, _ = to_batch([(s, 0)])
    with torch.no_grad():
        p = F.softmax(model(X, L), dim=1)[0, 1].item()
    print(f"  “{s}” → P(müsbət) = {p:.3f}")
