"""1 gün qabağa proqnoz: xətti model, sadə RNN, dərin RNN və çoxdəyişənli RNN."""
import torch
import torch.nn as nn

from metro_data import fit, load, windows

SEQ = 28
df = load()
df["bayram_sabah"] = df["bayram"].shift(-1).fillna(0)          # sabahkı bayram — təqvimdən əvvəlcədən məlumdur
train_end, valid_end = df.index.get_loc("2023-09-30") + 1, df.index.get_loc("2023-12-31") + 1
mean, std = df["sernisin"][:train_end].mean(), df["sernisin"][:train_end].std()
t_mean, t_std = df["temperatur"][:train_end].mean(), df["temperatur"][:train_end].std()
uni = ((df[["sernisin"]] - mean) / std).to_numpy()
multi = df.assign(sernisin=(df.sernisin - mean) / std, temperatur=(df.temperatur - t_mean) / t_std)[
    ["sernisin", "bayram", "temperatur", "bayram_sabah"]].to_numpy()


def data(values):
    return (windows(values, SEQ, stop=train_end), windows(values, SEQ, start=train_end, stop=valid_end),
            windows(values, SEQ, start=valid_end))


def test_mae(model, Xte, Yte):
    model.eval()
    with torch.no_grad():
        return ((model(Xte) - Yte).abs().mean() * std).item()  # standartlaşdırmanı geri qaytarırıq: min sərnişin


class RNNForecaster(nn.Module):
    def __init__(self, n_features=1, hidden=32, layers=1):
        super().__init__()
        self.rnn = nn.RNN(n_features, hidden, num_layers=layers, batch_first=True)
        self.head = nn.Linear(hidden, 1)

    def forward(self, X):
        out, _ = self.rnn(X)                     # out: (N, SEQ, hidden) — hər addımın çıxışı
        return self.head(out[:, -1])             # yalnız son addımın çıxışı → proqnoz


class TinyRNN(nn.Module):
    """Bir rekurrent neyron, başlıqsız: çıxış birbaşa gizli vəziyyətdir (tanh ilə −1…1)."""

    def __init__(self):
        super().__init__()
        self.rnn = nn.RNN(1, 1, batch_first=True)

    def forward(self, X):
        return self.rnn(X)[0][:, -1]


(Xtr, Ytr), (Xva, Yva), (Xte, Yte) = data(uni)
print(f"Pəncərələr ({SEQ} gün → növbəti gün): təlim {tuple(Xtr.shape)}, validasiya {len(Xva)}, test {len(Xte)}")
models = {                                       # fabriklər: hər model toxumdan (seed) sonra yaradılır
    "xətti model (28 → 1)": lambda: nn.Sequential(nn.Flatten(), nn.Linear(SEQ, 1)),
    "1 neyronlu RNN": TinyRNN,
    "RNN (32) + Linear": lambda: RNNForecaster(hidden=32),
    "dərin RNN (2 × 32)": lambda: RNNForecaster(hidden=32, layers=2),
}
print("Test (2024) MAE, min sərnişin — müqayisə üçün: mövsümi sadəlövh 31.71, SARIMA 21.89")
for name, make in models.items():
    torch.manual_seed(0)
    m = fit(make(), Xtr, Ytr, Xva, Yva)
    print(f"  {name:<26}: {test_mae(m, Xte, Yte):6.2f}  ({sum(p.numel() for p in m.parameters())} parametr)")

(Xtr, Ytr), (Xva, Yva), (Xte, Yte) = data(multi)
torch.manual_seed(0)
m = fit(RNNForecaster(n_features=4, hidden=32), Xtr, Ytr, Xva, Yva)
print(f"  {'çoxdəyişənli RNN (4 əlamət)':<26}: {test_mae(m, Xte, Yte):6.2f}  — sərnişin + bayram + temperatur + sabahkı bayram")
