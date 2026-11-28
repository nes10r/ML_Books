"""Generativ çəkişmə şəbəkəsi (GAN): 8 Qauss halqası üzərində təlim, rejimlərin əhatəsi və rejim çöküşü."""
import math

import torch
import torch.nn as nn
import torch.nn.functional as F

CENTERS = torch.tensor([[2 * math.cos(a), 2 * math.sin(a)] for a in torch.arange(8) * math.pi / 4])


def real_batch(n, g):
    idx = torch.randint(0, 8, (n,), generator=g)
    return CENTERS[idx] + 0.05 * torch.randn(n, 2, generator=g)


def coverage(samples):
    """Hər nümunə ən yaxın mərkəzə aid edilir; mərkəzə 0.2-dən yaxın olanlar “keyfiyyətli” sayılır."""
    d = torch.cdist(samples, CENTERS)
    nearest, dist = d.argmin(1), d.min(1).values
    good = dist < 0.2
    modes = torch.bincount(nearest[good], minlength=8)
    return int((modes >= 0.02 * len(samples)).sum()), good.float().mean().item()


def run(seed, steps=4000, lr=1e-3):
    torch.manual_seed(seed)
    G = nn.Sequential(nn.Linear(2, 128), nn.ReLU(), nn.Linear(128, 128), nn.ReLU(), nn.Linear(128, 2))
    D = nn.Sequential(nn.Linear(2, 128), nn.ReLU(), nn.Linear(128, 128), nn.ReLU(), nn.Linear(128, 1))
    opt_g = torch.optim.Adam(G.parameters(), lr=lr, betas=(0.5, 0.999))
    opt_d = torch.optim.Adam(D.parameters(), lr=lr, betas=(0.5, 0.999))
    g = torch.Generator().manual_seed(seed)
    history = []
    for step in range(1, steps + 1):
        real, z = real_batch(256, g), torch.randn(256, 2, generator=g)
        fake = G(z)
        # Diskriminator: real → 1, saxta → 0
        d_loss = F.binary_cross_entropy_with_logits(D(real), torch.ones(256, 1)) + \
                 F.binary_cross_entropy_with_logits(D(fake.detach()), torch.zeros(256, 1))
        d_loss.backward()
        opt_d.step()
        opt_d.zero_grad()
        # Generator (doymayan itki): diskriminatoru “real” deməyə məcbur etmək
        g_loss = F.binary_cross_entropy_with_logits(D(fake), torch.ones(256, 1))
        g_loss.backward()
        opt_g.step()
        opt_g.zero_grad()
        if step in (500, 1000, 2000, 4000):
            with torch.no_grad():
                history.append((step, *coverage(G(torch.randn(2000, 2, generator=torch.Generator().manual_seed(0))))))
    return history


print("8 Qauss halqası (radius 2): generasiya edilmiş 2000 nöqtədən neçə rejim əhatə olunur, nə qədəri keyfiyyətlidir")
for seed in (0, 1, 2):
    print(f"Toxum {seed}: " + "; ".join(f"addım {s}: {m}/8 rejim, keyfiyyətli {q:.0%}" for s, m, q in run(seed)))
