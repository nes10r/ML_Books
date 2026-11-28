"""Diffuziya modeli (DDPM) 2D məlumatda: irəli küyləndirmə, küyün proqnozlaşdırılması və geriyə nümunə götürmə."""
import math

import torch
import torch.nn as nn
from sklearn.datasets import make_moons

torch.manual_seed(0)
X = torch.tensor(make_moons(4000, noise=0.05, random_state=0)[0], dtype=torch.float32)
X = (X - X.mean(0)) / X.std(0)                                          # standartlaşdırma
T = 100
betas = torch.linspace(1e-4, 0.05, T)                                   # küy cədvəli
alphas = 1 - betas
abar = torch.cumprod(alphas, 0)                                         # ᾱ_t = Π α_s
print(f"İrəli proses: ᾱ_1 = {abar[0]:.4f}, ᾱ_50 = {abar[49]:.3f}, ᾱ_100 = {abar[-1]:.4f} "
      f"(t = 100-də siqnalın əmsalı √ᾱ = {abar[-1].sqrt():.3f}, küyünkü √(1 − ᾱ) = {(1 - abar[-1]).sqrt():.3f})")


class Denoiser(nn.Module):
    """ε_θ(x_t, t): küylü nöqtədən əlavə olunmuş küyü proqnozlaşdırır; t sinusoidal yerləşdirmə ilə verilir."""

    def __init__(self):
        super().__init__()
        self.net = nn.Sequential(nn.Linear(2 + 16, 128), nn.SiLU(), nn.Linear(128, 128), nn.SiLU(), nn.Linear(128, 128), nn.SiLU(), nn.Linear(128, 2))

    def forward(self, x, t):
        freqs = torch.exp(-math.log(1000) * torch.arange(8) / 8)
        ang = t[:, None].float() * freqs[None]
        return self.net(torch.cat([x, ang.sin(), ang.cos()], 1))


model = Denoiser()
opt = torch.optim.Adam(model.parameters(), lr=2e-3)
recent = []
for step in range(1, 6001):
    x0 = X[torch.randint(0, len(X), (256,))]
    t = torch.randint(0, T, (256,))
    eps = torch.randn_like(x0)
    xt = abar[t].sqrt()[:, None] * x0 + (1 - abar[t]).sqrt()[:, None] * eps   # q(x_t | x_0) bir addımda
    loss = ((model(xt, t) - eps) ** 2).mean()                               # sadə DDPM itkisi
    loss.backward()
    opt.step()
    opt.zero_grad()
    recent = (recent + [loss.item()])[-200:]
    if step in (200, 1000, 6000):
        print(f"addım {step:4d}: küy proqnozu itkisi (son 200 addımın ortası) = {sum(recent) / len(recent):.3f}")


@torch.no_grad()
def sample(n, seed=1):
    g = torch.Generator().manual_seed(seed)
    x = torch.randn(n, 2, generator=g)                                      # x_T ~ N(0, I)
    for t in reversed(range(T)):
        eps = model(x, torch.full((n,), t))
        mean = (x - betas[t] / (1 - abar[t]).sqrt() * eps) / alphas[t].sqrt()
        x = mean + (betas[t].sqrt() * torch.randn(n, 2, generator=g) if t > 0 else 0)
    return x


def near_data(points, thr=0.1):
    return (torch.cdist(points, X).min(1).values < thr).float().mean().item()


gen = sample(2000)
noise = torch.randn(2000, 2, generator=torch.Generator().manual_seed(2))
upper = (gen[:, 1] > 0).float().mean().item()
print(f"\nMəlumata yaxın nöqtələrin payı (ən yaxın təlim nöqtəsinə < 0.1): təmiz küy = {near_data(noise):.2f}, "
      f"diffuziya nümunələri = {near_data(gen):.2f}")
print(f"Nümunələrin {upper:.0%}-i yuxarı yarıda (məlumatda: {(X[:, 1] > 0).float().mean():.0%}) — hər iki “ay” əhatə olunur")
