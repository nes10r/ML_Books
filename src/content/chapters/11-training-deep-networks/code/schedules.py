"""Öyrənmə sürəti cədvəlləri: eksponensial, kosinus, isinmə, 1cycle və performansa görə azaltma."""
import torch
import torch.nn as nn
import torch.nn.functional as F
from torch.utils.data import DataLoader, TensorDataset

from digits_data import accuracy, load

EPOCHS = 20
X_tr, X_te, y_tr, y_te = load()
X_va, y_va = X_te[:200], y_te[:200]
X_te, y_te = X_te[200:], y_te[200:]
loader = lambda: DataLoader(TensorDataset(X_tr, y_tr), batch_size=32, shuffle=True)
steps_per_epoch = len(loader())


def run(name, make_sched, per_batch=False, base_lr=0.05):
    torch.manual_seed(0)
    model = nn.Sequential(nn.Linear(64, 128), nn.ReLU(), nn.Linear(128, 128), nn.ReLU(), nn.Linear(128, 10))
    opt = torch.optim.SGD(model.parameters(), lr=base_lr, momentum=0.9)
    sched = make_sched(opt) if make_sched else None
    lrs = []
    for epoch in range(EPOCHS):
        lrs.append(opt.param_groups[0]["lr"])
        model.train()
        for xb, yb in loader():
            loss = F.cross_entropy(model(xb), yb)
            loss.backward()
            opt.step()
            opt.zero_grad()
            if sched and per_batch:
                sched.step()
        if sched and not per_batch:
            if isinstance(sched, torch.optim.lr_scheduler.ReduceLROnPlateau):
                model.eval()
                with torch.no_grad():
                    sched.step(F.cross_entropy(model(X_va), y_va).item())
            else:
                sched.step()
    shown = ", ".join(f"{lrs[e]:.4f}" for e in (0, 5, 10, 19))
    print(f"  {name:<22} η (dövr 0/5/10/19) = {shown:<36} test = {accuracy(model, X_te, y_te):.3f}")


print(f"SGD + momentum, {EPOCHS} dövr, {steps_per_epoch} paket/dövr:")
run("sabit", None)
run("eksponensial (γ=0.85)", lambda o: torch.optim.lr_scheduler.ExponentialLR(o, gamma=0.85))
run("kosinus", lambda o: torch.optim.lr_scheduler.CosineAnnealingLR(o, T_max=EPOCHS))
run("isinmə + kosinus", lambda o: torch.optim.lr_scheduler.SequentialLR(
    o, [torch.optim.lr_scheduler.LinearLR(o, start_factor=0.1, total_iters=3),
        torch.optim.lr_scheduler.CosineAnnealingLR(o, T_max=EPOCHS - 3)], milestones=[3]))
for max_lr in (0.2, 0.1):
    run(f"1cycle (maks. {max_lr})", lambda o, m=max_lr: torch.optim.lr_scheduler.OneCycleLR(o, max_lr=m, epochs=EPOCHS, steps_per_epoch=steps_per_epoch), per_batch=True)
run("performansa görə", lambda o: torch.optim.lr_scheduler.ReduceLROnPlateau(o, factor=0.5, patience=2))
