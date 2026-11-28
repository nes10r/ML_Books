"""Variasiyalı avtokodlayıcı (VAE): yenidən parametrləşdirmə, KL itkisi, yeni rəqəmlərin generasiyası və gizli fəzada interpolyasiya."""
import torch
import torch.nn as nn
import torch.nn.functional as F

from digits_data import ascii_digit, load

torch.manual_seed(0)
X_tr, X_te, y_tr, y_te = load()
Z = 4


class VAE(nn.Module):
    def __init__(self):
        super().__init__()
        self.enc = nn.Sequential(nn.Linear(64, 128), nn.ReLU(), nn.Linear(128, 2 * Z))       # μ və log σ²
        self.dec = nn.Sequential(nn.Linear(Z, 128), nn.ReLU(), nn.Linear(128, 64), nn.Sigmoid())

    def forward(self, x):
        mu, logvar = self.enc(x).chunk(2, dim=-1)
        z = mu + torch.exp(0.5 * logvar) * torch.randn_like(mu)                              # yenidən parametrləşdirmə
        return self.dec(z), mu, logvar


def loss_terms(model, x):
    rec, mu, logvar = model(x)
    recon = F.binary_cross_entropy(rec, x, reduction="sum") / len(x)
    kl = -0.5 * (1 + logvar - mu ** 2 - logvar.exp()).sum() / len(x)                       # KL(q(z|x) ‖ N(0, I))
    return recon, kl


vae = VAE()
opt = torch.optim.Adam(vae.parameters(), lr=1e-3)
for epoch in range(1, 201):
    perm = torch.randperm(len(X_tr))
    for i in range(0, len(X_tr), 64):
        recon, kl = loss_terms(vae, X_tr[perm[i:i + 64]])
        (recon + kl).backward()
        opt.step()
        opt.zero_grad()
    if epoch in (1, 50, 200):
        with torch.no_grad():
            r, k = loss_terms(vae, X_te)
        print(f"dövr {epoch:3d}: test bərpa itkisi = {r:.2f}, KL = {k:.2f} (nat/şəkil)")

vae.eval()
with torch.no_grad():
    mu, logvar = vae.enc(X_te).chunk(2, dim=-1)
    print(f"Gizli kodların ortası ≈ {mu.mean().item():+.2f}, std ≈ {mu.std(0).mean().item():.2f}; "
          f"hər ölçü üzrə KL: {[round(v, 2) for v in (-0.5 * (1 + logvar - mu ** 2 - logvar.exp())).mean(0).tolist()]}")
    g = torch.Generator().manual_seed(3)
    samples = vae.dec(torch.randn(4, Z, generator=g))                                       # N(0, I)-dən yeni rəqəmlər
    print("\nN(0, I)-dən götürülmüş 4 gizli kodun dekodlanması:")
    for row in zip(*[ascii_digit(s) for s in samples]):
        print("  " + "   ".join(row))
    a, b = X_te[y_te == 0][0], X_te[y_te == 1][0]                                           # 0-dan 1-ə interpolyasiya
    za, zb = vae.enc(a[None]).chunk(2, -1)[0], vae.enc(b[None]).chunk(2, -1)[0]
    steps = [vae.dec(za + t * (zb - za))[0] for t in (0, 0.25, 0.5, 0.75, 1)]
    print("\nGizli fəzada “0”-dan “1”-ə interpolyasiya:")
    for row in zip(*[ascii_digit(s) for s in steps]):
        print("  " + "   ".join(row))
