"""Optimizatorların müqayisəsi: uzunsov dərə funksiyası və rəqəmlər üzrə dərin şəbəkə."""
import torch
import torch.nn as nn
import torch.nn.functional as F
from torch.utils.data import DataLoader, TensorDataset

from digits_data import accuracy, load

OPTS = {
    "SGD": lambda p, lr: torch.optim.SGD(p, lr=lr),
    "Momentum": lambda p, lr: torch.optim.SGD(p, lr=lr, momentum=0.9),
    "Nesterov": lambda p, lr: torch.optim.SGD(p, lr=lr, momentum=0.9, nesterov=True),
    "AdaGrad": lambda p, lr: torch.optim.Adagrad(p, lr=lr * 10),
    "RMSProp": lambda p, lr: torch.optim.RMSprop(p, lr=lr / 10),
    "Adam": lambda p, lr: torch.optim.Adam(p, lr=lr / 10),
    "NAdam": lambda p, lr: torch.optim.NAdam(p, lr=lr / 10),
    "AdamW": lambda p, lr: torch.optim.AdamW(p, lr=lr / 10, weight_decay=1e-2),
}


def valley(w):
    return 0.05 * w[0] ** 2 + 2.0 * w[1] ** 2              # şərt ədədi 40: x istiqamətində çox yastı


VALLEY_LR = {"SGD": 0.2, "Momentum": 0.2, "Nesterov": 0.2, "AdaGrad": 1.0, "RMSProp": 0.1, "Adam": 0.5, "NAdam": 0.5, "AdamW": 0.5}
print("f(x, y) = 0.05x² + 2y², başlanğıc (-8, 1): f < 0.01 olana qədər addım sayı (maks. 500)")
for name in OPTS:
    w = torch.tensor([-8.0, 1.0], requires_grad=True)
    lr = VALLEY_LR[name]
    opt = {"SGD": lambda: torch.optim.SGD([w], lr=lr), "Momentum": lambda: torch.optim.SGD([w], lr=lr, momentum=0.9),
           "Nesterov": lambda: torch.optim.SGD([w], lr=lr, momentum=0.9, nesterov=True), "AdaGrad": lambda: torch.optim.Adagrad([w], lr=lr),
           "RMSProp": lambda: torch.optim.RMSprop([w], lr=lr), "Adam": lambda: torch.optim.Adam([w], lr=lr),
           "NAdam": lambda: torch.optim.NAdam([w], lr=lr), "AdamW": lambda: torch.optim.AdamW([w], lr=lr, weight_decay=1e-2)}[name]()
    steps = None
    for t in range(1, 501):
        loss = valley(w)
        loss.backward()
        opt.step()
        opt.zero_grad()
        if valley(w).item() < 0.01:
            steps = t
            break
    print(f"  {name:<9}(η = {lr:<4}): {steps if steps else '500+':>4} addım, son nöqtə = ({w[0].item():6.3f}, {w[1].item():6.3f})")

X_tr, X_te, y_tr, y_te = load()
print("\n5 gizli qat × 100 (ReLU), rəqəmlər, 8 dövr — son təlim itkisi və test dəqiqliyi")
print("(η: SGD ailəsi 0.01, AdaGrad 0.1, RMSProp/Adam ailəsi 0.001):")
for name, make in OPTS.items():
    torch.manual_seed(0)
    model = nn.Sequential(nn.Linear(64, 100), nn.ReLU(), *[m for _ in range(4) for m in (nn.Linear(100, 100), nn.ReLU())], nn.Linear(100, 10))
    opt = make(model.parameters(), 0.01)
    for _ in range(8):
        model.train()
        total, n = 0.0, 0
        for xb, yb in DataLoader(TensorDataset(X_tr, y_tr), batch_size=32, shuffle=True):
            loss = F.cross_entropy(model(xb), yb)
            loss.backward()
            opt.step()
            opt.zero_grad()
            total, n = total + loss.item() * len(xb), n + len(xb)
    print(f"  {name:<9}: itki = {total / n:.4f}, test = {accuracy(model, X_te, y_te):.3f}")
