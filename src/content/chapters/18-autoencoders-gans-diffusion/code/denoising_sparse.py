"""Küy təmizləyən, seyrək və konvolyusiyalı avtokodlayıcılar."""
import torch
import torch.nn as nn
import torch.nn.functional as F

from digits_data import load, train

torch.manual_seed(0)
X_tr, X_te, y_tr, y_te = load()
SIGMA = 0.3


def net():
    return nn.Sequential(nn.Linear(64, 128), nn.ReLU(), nn.Linear(128, 32), nn.ReLU(), nn.Linear(32, 128), nn.ReLU(), nn.Linear(128, 64), nn.Sigmoid())


# Küy təmizləyən avtokodlayıcı: giriş küylü, hədəf təmiz şəkil
denoise_loss = lambda m, X: F.mse_loss(m((X + SIGMA * torch.randn_like(X)).clamp(0, 1)), X)
plain = train(net(), X_tr, lambda m, X: F.mse_loss(m(X), X), epochs=150)
dae = train(net(), X_tr, denoise_loss, epochs=150)
g = torch.Generator().manual_seed(1)
noisy = (X_te + SIGMA * torch.randn(X_te.shape, generator=g)).clamp(0, 1)
with torch.no_grad():
    print(f"Küylü test şəkilləri (σ = {SIGMA}): küylü giriş ilə təmiz şəkil arasında MSE = {F.mse_loss(noisy, X_te):.4f}")
    print(f"  adi avtokodlayıcının çıxışı  = {F.mse_loss(plain(noisy), X_te):.4f}")
    print(f"  küy təmizləyən avtokodlayıcı  = {F.mse_loss(dae(noisy), X_te):.4f}")


# Seyrək avtokodlayıcı: geniş gizli qat (128) + aktivasiyalara L1 cəzası
class Sparse(nn.Module):
    def __init__(self):
        super().__init__()
        self.enc, self.dec = nn.Sequential(nn.Linear(64, 128), nn.ReLU()), nn.Sequential(nn.Linear(128, 64), nn.Sigmoid())

    def forward(self, x):
        return self.dec(self.enc(x))


for l1 in (0.0, 1e-3):
    torch.manual_seed(0)
    m = train(Sparse(), X_tr, lambda m, X, l1=l1: F.mse_loss(m(X), X) + l1 * m.enc(X).abs().mean() * 128, epochs=150)
    with torch.no_grad():
        codes = m.enc(X_te)
        active = (codes > 1e-3).float().mean().item()
        print(f"Seyrək avtokodlayıcı, L1 = {l1:g}: aktiv gizli neyronların payı = {active:.2f}, MSE = {F.mse_loss(m(X_te), X_te):.4f}")

conv = nn.Sequential(nn.Unflatten(1, (1, 8, 8)), nn.Conv2d(1, 16, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),       # 16×4×4
                     nn.Conv2d(16, 8, 3, padding=1), nn.ReLU(),                                                      # 8×4×4 = 128
                     nn.ConvTranspose2d(8, 16, 2, stride=2), nn.ReLU(), nn.Conv2d(16, 1, 3, padding=1), nn.Sigmoid(), nn.Flatten())
torch.manual_seed(0)
conv = train(conv, X_tr, lambda m, X: F.mse_loss(m(X), X), epochs=60)
with torch.no_grad():
    print(f"Konvolyusiyalı avtokodlayıcı ({sum(p.numel() for p in conv.parameters()):,} parametr): MSE = {F.mse_loss(conv(X_te), X_te):.4f}, "
          f"tam bağlı ({sum(p.numel() for p in plain.parameters()):,} parametr): {F.mse_loss(plain(X_te), X_te):.4f}")
