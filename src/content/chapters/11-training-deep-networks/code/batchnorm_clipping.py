"""Batch Normalization, Layer Normalization və qradiyentin kəsilməsi."""
import torch
import torch.nn as nn
import torch.nn.functional as F
from torch.utils.data import DataLoader, TensorDataset

from digits_data import accuracy, load

X_tr, X_te, y_tr, y_te = load()


def make(norm=None, act=nn.Sigmoid, depth=8, width=64):
    layers, n_in = [], 64
    for _ in range(depth):
        layers.append(nn.Linear(n_in, width))
        if norm == "batch":
            layers.append(nn.BatchNorm1d(width))
        elif norm == "layer":
            layers.append(nn.LayerNorm(width))
        layers.append(act())
        n_in = width
    return nn.Sequential(*layers, nn.Linear(width, 10))


def train(model, epochs=15, lr=0.1):
    opt = torch.optim.SGD(model.parameters(), lr=lr)
    losses = []
    for _ in range(epochs):
        model.train()
        total, n = 0.0, 0
        for xb, yb in DataLoader(TensorDataset(X_tr, y_tr), batch_size=32, shuffle=True):
            loss = F.cross_entropy(model(xb), yb)
            loss.backward()
            opt.step()
            opt.zero_grad()
            total, n = total + loss.item() * len(xb), n + len(xb)
        losses.append(total / n)
    return losses, accuracy(model, X_te, y_te)


print("8 gizli qat × 64, SGD η = 0.1, 15 dövr (3 təsadüfi başlanğıcın ortası):")
print(f"  {'':<28}{'təlim itkisi: dövr 1':>21}{'dövr 5':>9}{'dövr 15':>9}{'test':>8}")
for act in (nn.Sigmoid, nn.Tanh):
    for norm, label in [(None, "normallaşdırmasız"), ("batch", "BatchNorm"), ("layer", "LayerNorm")]:
        runs = []
        for seed in range(3):
            torch.manual_seed(seed)
            runs.append(train(make(norm, act)))
        L = torch.tensor([r[0] for r in runs]).mean(0)
        acc = sum(r[1] for r in runs) / 3
        print(f"  {act.__name__ + ', ' + label:<28}{L[0]:>21.3f}{L[4]:>9.3f}{L[14]:>9.3f}{acc:>8.3f}")

torch.manual_seed(0)
bn = nn.BatchNorm1d(3)
batch = torch.tensor([[1.0, 10.0, -5.0], [3.0, 30.0, -5.5], [5.0, 50.0, -6.0]])
out = bn(batch)
print("\nBatchNorm (təlim rejimi): çıxışın sütun ortaları =", [round(v, 3) for v in out.mean(0).tolist()],
      ", std =", [round(v, 3) for v in out.std(0, unbiased=False).tolist()])
print("  hərəkətli ortalar (running_mean) =", [round(v, 3) for v in bn.running_mean.tolist()])
print("  öyrənilən parametrlər: γ (weight), β (bias) →", [n for n, _ in bn.named_parameters()])
bn.eval()
print("  test rejimində eyni paket →", [round(v, 3) for v in bn(batch)[0].tolist()], "(hərəkətli statistika ilə)")

# Qradiyentin kəsilməsi
torch.manual_seed(0)
model = make(None)
loss = F.cross_entropy(model(X_tr[:64]) * 50, y_tr[:64])     # süni olaraq böyük itki → böyük qradiyent
loss.backward()
total = nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0)
after = torch.sqrt(sum(p.grad.norm() ** 2 for p in model.parameters())).item()
print(f"\nclip_grad_norm_: əvvəl ‖g‖ = {total.item():.2f}, sonra ‖g‖ = {after:.2f} (istiqamət dəyişmir)")
