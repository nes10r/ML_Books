"""Uzun ardıcıllıqlar: sadə RNN, LSTM, GRU, 1D konvolyusiya + GRU və WaveNet tipli genişlənmiş konvolyusiyalar."""
import torch
import torch.nn as nn

from metro_data import fit, load, windows

SEQ, H = 112, 14                                   # 16 həftəlik giriş, 14 gün qabağa
df = load()
train_end, valid_end = df.index.get_loc("2023-09-30") + 1, df.index.get_loc("2023-12-31") + 1
mean, std = df["sernisin"][:train_end].mean(), df["sernisin"][:train_end].std()
v = ((df[["sernisin"]] - mean) / std).to_numpy()
Xtr, Ytr = windows(v, SEQ, H, stop=train_end - H + 1)
Xva, Yva = windows(v, SEQ, H, start=train_end, stop=valid_end - H + 1)
Xte, Yte = windows(v, SEQ, H, start=valid_end)


class Recurrent(nn.Module):
    def __init__(self, cell):
        super().__init__()
        self.rnn = cell(1, 32, batch_first=True)
        self.head = nn.Linear(32, H)

    def forward(self, X):
        return self.head(self.rnn(X)[0][:, -1])


class ConvGRU(nn.Module):
    """1D konvolyusiya (addım 2) ardıcıllığı qısaldır və lokal naxışları çıxarır, sonra GRU."""

    def __init__(self):
        super().__init__()
        self.conv = nn.Conv1d(1, 32, kernel_size=4, stride=2)
        self.rnn = nn.GRU(32, 32, batch_first=True)
        self.head = nn.Linear(32, H)

    def forward(self, X):
        z = torch.relu(self.conv(X.transpose(1, 2))).transpose(1, 2)   # (N, ~SEQ/2, 32)
        return self.head(self.rnn(z)[0][:, -1])


class CausalConv(nn.Module):
    def __init__(self, c_in, c_out, k, dilation):
        super().__init__()
        self.pad = (k - 1) * dilation                                   # yalnız soldan doldurma: gələcəyə baxmır
        self.conv = nn.Conv1d(c_in, c_out, k, dilation=dilation)

    def forward(self, x):
        return self.conv(nn.functional.pad(x, (self.pad, 0)))


class WaveNetLike(nn.Module):
    """Genişlənmə 1, 2, 4, …, 64 olan səbəbli konvolyusiyalar: qəbul sahəsi 1 + (1 + 2 + … + 64) = 128 gün."""

    def __init__(self, residual=True, c=16):
        super().__init__()
        self.residual = residual
        self.inp = nn.Conv1d(1, c, 1)
        self.layers = nn.ModuleList([CausalConv(c, c, 2, d) for d in (1, 2, 4, 8, 16, 32, 64)])
        self.head = nn.Linear(c, H)

    def forward(self, X):
        h = self.inp(X.transpose(1, 2))
        for layer in self.layers:
            z = torch.relu(layer(h))
            h = h + z if self.residual else z          # qalıq bağlantısı (ResNet-dəki kimi)
        return self.head(h[:, :, -1])


def mae(model):
    model.eval()
    with torch.no_grad():
        err = (model(Xte) - Yte).abs() * std
    return err.mean().item(), err[:, 13].mean().item()


print(f"{SEQ} gün → 14 gün qabağa, test MAE (min sərnişin); mövsümi sadəlövh: 30.62")
for name, make in [("sadə RNN", lambda: Recurrent(nn.RNN)), ("LSTM", lambda: Recurrent(nn.LSTM)), ("GRU", lambda: Recurrent(nn.GRU)),
                   ("Conv1D + GRU", ConvGRU), ("WaveNet, qalıqsız", lambda: WaveNetLike(residual=False)),
                   ("WaveNet + qalıq", WaveNetLike)]:
    torch.manual_seed(0)
    m = fit(make(), Xtr, Ytr, Xva, Yva, epochs=80)
    avg, last = mae(m)
    print(f"  {name:<17}: orta = {avg:6.2f}, 14-cü gün = {last:6.2f}, parametr = {sum(p.numel() for p in m.parameters()):6,}")

lstm = nn.LSTM(1, 32)
print("\nLSTM çəkiləri (4 qapı birlikdə):", tuple(lstm.weight_ih_l0.shape), "=", "4 × 32 giriş çəkiləri;",
      tuple(lstm.weight_hh_l0.shape), "rekurrent çəkilər")
