"""Öz-özünə nəzarətli öyrənmə: maskalı avtokodlayıcı (MAE) ilə öncədən öyrətmə, sonra az etiketlə xətti yoxlama."""
import torch
import torch.nn as nn
import torch.nn.functional as F

from digits_data import load

X_tr, X_te, y_tr, y_te = load()
P, D = 2, 64                                                   # 2×2 yamaqlar → 16 yamaq, hər biri 4 piksel
patchify = lambda x: F.unfold(x, P, stride=P).transpose(1, 2)  # (N, 16, 4)


class Encoder(nn.Module):
    def __init__(self):
        super().__init__()
        self.embed = nn.Linear(P * P, D)
        self.pos = nn.Parameter(torch.randn(1, 16, D) * 0.02)
        layer = nn.TransformerEncoderLayer(D, 4, 2 * D, dropout=0.0, batch_first=True, norm_first=True, activation="gelu")
        self.blocks = nn.TransformerEncoder(layer, 4, enable_nested_tensor=False)

    def forward(self, patches, keep_idx=None):
        z = self.embed(patches) + self.pos
        if keep_idx is not None:                                                    # yalnız görünən yamaqlar
            z = torch.gather(z, 1, keep_idx[..., None].expand(-1, -1, D))
        return self.blocks(z)


class MAE(nn.Module):
    def __init__(self, mask_ratio=0.75):
        super().__init__()
        self.enc, self.ratio = Encoder(), mask_ratio
        self.mask_token = nn.Parameter(torch.zeros(1, 1, D))
        self.dec_pos = nn.Parameter(torch.randn(1, 16, D) * 0.02)
        layer = nn.TransformerEncoderLayer(D, 4, 2 * D, dropout=0.0, batch_first=True, norm_first=True)
        self.dec = nn.TransformerEncoder(layer, 1, enable_nested_tensor=False)       # kiçik dekodlayıcı
        self.out = nn.Linear(D, P * P)

    def forward(self, x):
        patches = patchify(x)
        N = len(x)
        n_keep = int(16 * (1 - self.ratio))
        order = torch.rand(N, 16).argsort(1)                                          # hər şəkil üçün təsadüfi maska
        keep, masked = order[:, :n_keep], order[:, n_keep:]
        z = self.enc(patches, keep)
        full = self.mask_token.expand(N, 16, D).clone()
        full.scatter_(1, keep[..., None].expand(-1, -1, D), z)
        rec = self.out(self.dec(full + self.dec_pos))
        tgt = torch.gather(patches, 1, masked[..., None].expand(-1, -1, P * P))
        pred = torch.gather(rec, 1, masked[..., None].expand(-1, -1, P * P))
        return F.mse_loss(pred, tgt)                                                  # itki yalnız gizlədilmiş yamaqlar üzrə


torch.manual_seed(0)
mae = MAE()
opt = torch.optim.AdamW(mae.parameters(), lr=1e-3, weight_decay=0.05)
X_all = torch.cat([X_tr, X_te[:0]])                                                   # etiketsiz: yalnız təlim şəkilləri
for epoch in range(1, 61):
    perm = torch.randperm(len(X_all))
    total = 0.0
    for i in range(0, len(X_all), 64):
        idx = perm[i:i + 64]
        loss = mae(X_all[idx])
        loss.backward()
        opt.step()
        opt.zero_grad()
        total += loss.item() * len(idx)
    if epoch in (1, 20, 60):
        print(f"MAE dövr {epoch:2d}: gizlədilmiş 75% yamağın orta bərpa xətası (MSE) = {total / len(X_all):.4f}")
print(f"Müqayisə: hər pikseli orta qiymətlə əvəz etmək MSE = {((X_all - X_all.mean()) ** 2).mean():.4f}")


@torch.no_grad()
def features(enc, X):
    enc.eval()
    return enc(patchify(X)).mean(1)                                                   # yamaqların ortası → şəkil təsviri


def linear_probe(enc, n):
    torch.manual_seed(0)
    Ftr, Fte = features(enc, X_tr[:n]), features(enc, X_te)
    clf = nn.Linear(D, 10)
    o = torch.optim.Adam(clf.parameters(), lr=1e-2)
    for _ in range(300):
        loss = F.cross_entropy(clf(Ftr), y_tr[:n])
        loss.backward()
        o.step()
        o.zero_grad()
    return (clf(Fte).argmax(1) == y_te).float().mean().item()


torch.manual_seed(0)
random_enc = Encoder()
print("\nXətti yoxlama (kodlayıcı dondurulub, yalnız xətti təsnifatçı öyrədilir):")
for n in (50, 300, 1347):
    print(f"  {n:4d} etiketli şəkil: təsadüfi kodlayıcı = {linear_probe(random_enc, n):.3f}, MAE kodlayıcısı = {linear_probe(mae.enc, n):.3f}")
