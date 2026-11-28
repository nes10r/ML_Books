"""14 gün qabağa proqnoz: təkrarlanan addımlar, birbaşa çoxlu çıxış və ardıcıllıqdan-ardıcıllığa (seq2seq) təlim."""
import torch
import torch.nn as nn

from metro_data import fit, load, windows

SEQ, H = 56, 14
df = load()
train_end, valid_end = df.index.get_loc("2023-09-30") + 1, df.index.get_loc("2023-12-31") + 1
mean, std = df["sernisin"][:train_end].mean(), df["sernisin"][:train_end].std()
v = ((df[["sernisin"]] - mean) / std).to_numpy()


class Seq2Vec(nn.Module):
    def __init__(self, horizon):
        super().__init__()
        self.rnn = nn.GRU(1, 64, batch_first=True)
        self.head = nn.Linear(64, horizon)

    def forward(self, X):
        return self.head(self.rnn(X)[0][:, -1])


class Seq2Seq(nn.Module):
    """Hər zaman addımında növbəti 14 günü proqnozlaşdırır; itki bütün addımlar üzrə hesablanır."""

    def __init__(self, horizon):
        super().__init__()
        self.rnn = nn.GRU(1, 64, batch_first=True)
        self.head = nn.Linear(64, horizon)

    def forward(self, X):
        out = self.head(self.rnn(X)[0])          # (N, SEQ, H)
        return out if self.training else out[:, -1]


def seq_targets(values, start, stop):
    """Seq2seq hədəfləri: hər t addımı üçün t+1 … t+H qiymətləri."""
    vals = torch.as_tensor(values[:, 0], dtype=torch.float32)
    X, Y = [], []
    for t in range(max(SEQ, start), stop - H + 1):
        X.append(vals[t - SEQ:t, None])
        Y.append(torch.stack([vals[t - SEQ + 1 + i:t - SEQ + 1 + i + H] for i in range(SEQ)]))
    return torch.stack(X), torch.stack(Y)


def report(name, pred, Y):
    err = (pred - Y).abs() * std
    print(f"  {name:<34}: orta MAE = {err.mean():6.2f} | 1-ci gün {err[:, 0].mean():6.2f}, "
          f"7-ci gün {err[:, 6].mean():6.2f}, 14-cü gün {err[:, 13].mean():6.2f}")


# test: 2024-cü ildə başlayan bütün 14 günlük üfüqlər
Xte, Yte = windows(v, SEQ, H, start=valid_end)
print(f"14 gün qabağa, test pəncərələri: {len(Xte)}; MAE min sərnişin ilə")
season = Xte[:, -7:, 0].repeat(1, 2)            # mövsümi sadəlövh: son həftəni təkrarlamaq
report("mövsümi sadəlövh (son həftə × 2)", season, Yte)

# (a) 1 günlük modeli 14 dəfə təkrarlamaq: hər proqnoz girişə əlavə olunur
X1tr, Y1tr = windows(v, SEQ, 1, stop=train_end)
X1va, Y1va = windows(v, SEQ, 1, start=train_end, stop=valid_end)
torch.manual_seed(0)
one = fit(Seq2Vec(1), X1tr, Y1tr, X1va, Y1va)
one.eval()
with torch.no_grad():
    seq, preds = Xte.clone(), []
    for _ in range(H):
        p = one(seq)
        preds.append(p)
        seq = torch.cat([seq[:, 1:], p[:, None, :]], dim=1)
report("(a) 1 günlük modeli təkrarlamaq", torch.cat(preds, dim=1), Yte)

# (b) birbaşa: model bir dəfəyə 14 çıxış verir
Xtr, Ytr = windows(v, SEQ, H, stop=train_end - H + 1)
Xva, Yva = windows(v, SEQ, H, start=train_end, stop=valid_end - H + 1)
torch.manual_seed(0)
direct = fit(Seq2Vec(H), Xtr, Ytr, Xva, Yva)
direct.eval()
with torch.no_grad():
    report("(b) birbaşa 14 çıxış (seq2vec)", direct(Xte), Yte)

# (c) seq2seq: hər zaman addımında itki — daha çox qradiyent siqnalı
Str, STtr = seq_targets(v, 0, train_end)
torch.manual_seed(0)
s2s = fit(Seq2Seq(H), Str, STtr, Xva, Yva)      # validasiyada (eval) yalnız son addımın proqnozu müqayisə olunur
s2s.eval()
with torch.no_grad():
    report("(c) seq2seq təlim", s2s(Xte), Yte)
