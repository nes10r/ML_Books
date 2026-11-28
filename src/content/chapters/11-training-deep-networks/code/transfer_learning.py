"""Köçürmə öyrənməsi: öyrədilmiş şəbəkənin qatlarını yeni, az məlumatlı tapşırıqda istifadə etmək."""
import copy

import torch
import torch.nn as nn
import torch.nn.functional as F
from torch.utils.data import DataLoader, TensorDataset

from digits_data import accuracy, load

X_tr, X_te, y_tr, y_te = load()


def body():
    return nn.Sequential(nn.Linear(64, 100), nn.ReLU(), nn.Linear(100, 100), nn.ReLU(), nn.Linear(100, 50), nn.ReLU())


def fit(model, X, y, epochs, lr=1e-3, params=None):
    opt = torch.optim.Adam(params if params is not None else model.parameters(), lr=lr)
    for _ in range(epochs):
        model.train()
        for xb, yb in DataLoader(TensorDataset(X, y), batch_size=16, shuffle=True):
            loss = F.cross_entropy(model(xb), yb)
            loss.backward()
            opt.step()
            opt.zero_grad()
    return model


def compare(model_a, XB_pool, yB_pool, XB_test, yB_test, n_labels, n_classes, seeds=10):
    res = {"sıfırdan": [], "dondurulmuş qatlar": [], "+ incə tənzimləmə": []}
    for seed in range(seeds):
        idx = torch.randperm(len(XB_pool), generator=torch.Generator().manual_seed(seed))[:n_labels]
        XB, yB = XB_pool[idx], yB_pool[idx]
        torch.manual_seed(seed)
        scratch = fit(nn.Sequential(body(), nn.Linear(50, n_classes)), XB, yB, epochs=40)
        res["sıfırdan"].append(accuracy(scratch, XB_test, yB_test))
        torch.manual_seed(seed)
        reuse = nn.Sequential(copy.deepcopy(model_a[0]), nn.Linear(50, n_classes))
        for p in reuse[0].parameters():
            p.requires_grad = False                       # köhnə qatlar dondurulur, yalnız yeni çıxış öyrənir
        fit(reuse, XB, yB, epochs=40, params=reuse[1].parameters())
        res["dondurulmuş qatlar"].append(accuracy(reuse, XB_test, yB_test))
        for p in reuse[0].parameters():
            p.requires_grad = True                        # sonra hamısı kiçik öyrənmə sürəti ilə
        fit(reuse, XB, yB, epochs=10, lr=1e-4)
        res["+ incə tənzimləmə"].append(accuracy(reuse, XB_test, yB_test))
    for k, v in res.items():
        t = torch.tensor(v)
        print(f"  {k:<20}: {t.mean():.3f} ± {t.std():.3f}")


# 1) Oxşar tapşırıq: A — rəqəmi tanımaq (10 sinif), B — rəqəm cütdür, yoxsa tək? (yeni şəkillər, cəmi 50 etiket)
half = len(X_tr) // 2
torch.manual_seed(0)
model_a = fit(nn.Sequential(body(), nn.Linear(50, 10)), X_tr[:half], y_tr[:half], epochs=20)
print(f"A modeli (10 rəqəm, {half} şəkil): test dəqiqliyi = {accuracy(model_a, X_te, y_te):.3f}")
print("B: cüt / tək, 50 etiketli şəkil, 10 təsadüfi seçimin ortası:")
compare(model_a, X_tr[half:], (y_tr[half:] % 2 == 0).long(), X_te, (y_te % 2 == 0).long(), n_labels=50, n_classes=2)

# 2) Fərqli tapşırıq: A — yalnız 0–7 rəqəmləri, B — 8 və 9-u ayırmaq (20 etiket)
mask_a = y_tr < 8
torch.manual_seed(0)
model_a2 = fit(nn.Sequential(body(), nn.Linear(50, 8)), X_tr[mask_a], y_tr[mask_a], epochs=20)
print(f"\nA modeli (yalnız 0–7): test dəqiqliyi = {accuracy(model_a2, X_te[y_te < 8], y_te[y_te < 8]):.3f}")
print("B: 8 / 9, 20 etiketli şəkil — A-nın əlamətləri bu tapşırıq üçün yararsızdır:")
compare(model_a2, X_tr[~mask_a], y_tr[~mask_a] - 8, X_te[y_te >= 8], y_te[y_te >= 8] - 8, n_labels=20, n_classes=2)
