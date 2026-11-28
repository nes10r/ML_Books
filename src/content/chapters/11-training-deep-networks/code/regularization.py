"""Requlyarlaşdırma: çəki azalması, dropout, max-norm və MC dropout (küylü etiketlərlə)."""
import torch
import torch.nn as nn
import torch.nn.functional as F
from torch.utils.data import DataLoader, TensorDataset

from digits_data import accuracy, load

X_tr, X_te, y_tr, y_te = load()
# 500 təlim şəkli, etiketlərin 25%-i təsadüfi dəyişdirilib: böyük şəbəkə küyü əzbərləyir → güclü overfitting
g = torch.Generator().manual_seed(0)
X_small, y_small = X_tr[:500], y_tr[:500].clone()
flip = torch.rand(500, generator=g) < 0.25
y_small[flip] = torch.randint(0, 10, (int(flip.sum()),), generator=g)


def make(p_drop=0.0):
    return nn.Sequential(nn.Linear(64, 256), nn.ReLU(), nn.Dropout(p_drop),
                         nn.Linear(256, 256), nn.ReLU(), nn.Dropout(p_drop), nn.Linear(256, 10))


def fit(model, weight_decay=0.0, epochs=100, max_norm=None):
    opt = torch.optim.AdamW(model.parameters(), lr=1e-3, weight_decay=weight_decay)
    for _ in range(epochs):
        model.train()
        for xb, yb in DataLoader(TensorDataset(X_small, y_small), batch_size=32, shuffle=True):
            loss = F.cross_entropy(model(xb), yb)
            loss.backward()
            opt.step()
            opt.zero_grad()
            if max_norm:
                with torch.no_grad():                      # hər neyronun giriş çəkiləri: ‖w‖₂ ≤ r
                    for m in model:
                        if isinstance(m, nn.Linear):
                            m.weight.copy_(torch.renorm(m.weight, p=2, dim=0, maxnorm=max_norm))
    return model


def test_loss(model):
    model.eval()
    with torch.no_grad():
        return F.cross_entropy(model(X_te), y_te).item()


print(f"500 təlim şəkli ({int(flip.sum())} etiket təsadüfi sinfə dəyişdirilib), 2 × 256 neyron, 100 dövr:")
for label, kw, p in [("requlyarlaşdırmasız", {}, 0.0), ("çəki azalması 1.0", {"weight_decay": 1.0}, 0.0),
                     ("dropout 0.5", {}, 0.5), ("max-norm r = 0.5", {"max_norm": 0.5}, 0.0)]:
    torch.manual_seed(0)
    m = fit(make(p), **kw)
    print(f"  {label:<20}: təlim (küylü) = {accuracy(m, X_small, y_small):.3f}, "
          f"test = {accuracy(m, X_te, y_te):.3f}, test itkisi = {test_loss(m):.3f}")

# MC dropout: test zamanı da dropout aktivdir; 100 keçidin ortası və yayılması
torch.manual_seed(0)
model = fit(make(0.5))
model.eval()
with torch.no_grad():
    det = F.softmax(model(X_te), dim=1)
model.train()                                              # dropout-u yandırırıq (modeldə BatchNorm yoxdur)
with torch.no_grad():
    mc = torch.stack([F.softmax(model(X_te), dim=1) for _ in range(100)])
mean, std = mc.mean(0), mc.std(0)
print(f"\nMC dropout (100 keçid): test dəqiqliyi = {(mean.argmax(1) == y_te).float().mean():.3f} "
      f"(adi proqnoz: {(det.argmax(1) == y_te).float().mean():.3f})")
conf = mean.max(1).values
wrong = mean.argmax(1) != y_te
print(f"  orta əminlik: düzgün proqnozlarda {conf[~wrong].mean():.3f}, səhv proqnozlarda {conf[wrong].mean():.3f}")
unc = std.gather(1, mean.argmax(1, keepdim=True)).squeeze(1)
print(f"  seçilmiş sinfin std-si: düzgün proqnozlarda {unc[~wrong].mean():.3f}, səhv proqnozlarda {unc[wrong].mean():.3f}")
