"""Semantik seqmentasiya: transpozisiyalı konvolyusiya və kiçik U-Net (sintetik şəkillər)."""
import torch
import torch.nn as nn
import torch.nn.functional as F

S = 32
up = nn.ConvTranspose2d(8, 4, kernel_size=2, stride=2)
print("ConvTranspose2d(k=2, s=2): (1, 8, 8, 8) →", tuple(up(torch.zeros(1, 8, 8, 8)).shape))
up3 = nn.ConvTranspose2d(8, 4, kernel_size=3, stride=2, padding=1, output_padding=1)
print("ConvTranspose2d(k=3, s=2, p=1, op=1): (1, 8, 8, 8) →", tuple(up3(torch.zeros(1, 8, 8, 8)).shape))


def make_dataset(n, seed):
    """Hər şəkildə 1–3 fiqur: kvadrat (sinif 1) və dairə (sinif 2); maska hər piksel üçün sinif."""
    g = torch.Generator().manual_seed(seed)
    X = torch.zeros(n, 1, S, S)
    M = torch.zeros(n, S, S, dtype=torch.long)
    yy, xx = torch.meshgrid(torch.arange(S), torch.arange(S), indexing="ij")
    for i in range(n):
        for _ in range(int(torch.randint(1, 4, (1,), generator=g))):
            size = int(torch.randint(6, 13, (1,), generator=g))
            x0, y0 = (int(v) for v in torch.randint(0, S - size + 1, (2,), generator=g))
            if torch.rand(1, generator=g) < 0.5:
                mask = (yy >= y0) & (yy < y0 + size) & (xx >= x0) & (xx < x0 + size)
                cls = 1
            else:
                r, cx, cy = size / 2, x0 + size / 2 - 0.5, y0 + size / 2 - 0.5
                mask = ((xx - cx) ** 2 + (yy - cy) ** 2) <= r * r
                cls = 2
            X[i, 0][mask] = 1.0
            M[i][mask] = cls
    X += 0.15 * torch.randn(X.shape, generator=g)
    return X, M


def block(c_in, c_out):
    return nn.Sequential(nn.Conv2d(c_in, c_out, 3, padding=1), nn.ReLU(), nn.Conv2d(c_out, c_out, 3, padding=1), nn.ReLU())


class TinyUNet(nn.Module):
    def __init__(self, n_classes=3, skips=True):
        super().__init__()
        self.skips = skips
        self.enc1, self.enc2, self.bottom = block(1, 16), block(16, 32), block(32, 64)
        self.up2, self.up1 = nn.ConvTranspose2d(64, 32, 2, 2), nn.ConvTranspose2d(32, 16, 2, 2)
        self.dec2 = block(64 if skips else 32, 32)
        self.dec1 = block(32 if skips else 16, 16)
        self.head = nn.Conv2d(16, n_classes, 1)             # hər piksel üçün sinif balları

    def forward(self, x):
        e1 = self.enc1(x)                                   # 16×32×32
        e2 = self.enc2(F.max_pool2d(e1, 2))                 # 32×16×16
        b = self.bottom(F.max_pool2d(e2, 2))                # 64×8×8
        d2 = self.up2(b)
        d2 = self.dec2(torch.cat([d2, e2], 1) if self.skips else d2)
        d1 = self.up1(d2)
        d1 = self.dec1(torch.cat([d1, e1], 1) if self.skips else d1)
        return self.head(d1)


X_tr, M_tr = make_dataset(1200, 0)
X_te, M_te = make_dataset(200, 1)


def miou(pred, target, n=3):
    ious = [((pred == c) & (target == c)).sum() / ((pred == c) | (target == c)).sum() for c in range(n)]
    return torch.stack(ious)


for skips in (False, True):
    torch.manual_seed(0)
    net = TinyUNet(skips=skips)
    opt = torch.optim.Adam(net.parameters(), lr=2e-3)
    for epoch in range(6):
        net.train()
        perm = torch.randperm(len(X_tr))
        for i in range(0, len(X_tr), 32):
            idx = perm[i:i + 32]
            loss = F.cross_entropy(net(X_tr[idx]), M_tr[idx])
            loss.backward()
            opt.step()
            opt.zero_grad()
    net.eval()
    with torch.no_grad():
        pred = net(X_te).argmax(1)
    iou = miou(pred, M_te)
    name = "U-Net (qısa yollarla)" if skips else "kodlayıcı–dekodlayıcı (qısa yolsuz)"
    print(f"{name:<36}: piksel dəqiqliyi = {(pred == M_te).float().mean():.3f}, "
          f"IoU fon/kvadrat/dairə = {[round(v, 3) for v in iou.tolist()]}, mIoU = {iou.mean():.3f}")
