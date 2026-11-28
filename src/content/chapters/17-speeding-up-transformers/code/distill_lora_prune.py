"""Kiçik modellər: bilik distillyasiyası, LoRA (aşağı ranqlı uyğunlaşdırma) və çəkilərin budanması."""
import torch
import torch.nn as nn
import torch.nn.functional as F
import torch.nn.utils.prune as prune
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split

X, y = load_digits(return_X_y=True)
X = torch.tensor(X / 16.0, dtype=torch.float32)
X_tr, X_te, y_tr, y_te = train_test_split(X, torch.tensor(y), test_size=0.5, stratify=y, random_state=42)
X_small, y_small = X_tr[:200], y_tr[:200]                       # tələbə üçün az etiketli məlumat
acc = lambda m, Xs=X_te, ys=y_te: (m(Xs).argmax(1) == ys).float().mean().item()
count = lambda m: sum(p.numel() for p in m.parameters() if p.requires_grad)


def train(model, X, y, epochs=60, teacher=None, T=4.0, alpha=0.7, params=None, lr=1e-3):
    opt = torch.optim.Adam(params if params is not None else model.parameters(), lr=lr)
    for _ in range(epochs):
        model.train()
        perm = torch.randperm(len(X))
        for i in range(0, len(X), 32):
            idx = perm[i:i + 32]
            logits = model(X[idx])
            loss = F.cross_entropy(logits, y[idx])
            if teacher is not None:                              # yumşaq hədəflər: müəllimin T ilə hamarlanmış ehtimalları
                with torch.no_grad():
                    soft = F.softmax(teacher(X[idx]) / T, -1)
                kd = F.kl_div(F.log_softmax(logits / T, -1), soft, reduction="batchmean") * T * T
                loss = alpha * kd + (1 - alpha) * loss
            loss.backward()
            opt.step()
            opt.zero_grad()
    model.eval()
    return model


torch.manual_seed(0)
teacher = train(nn.Sequential(nn.Linear(64, 512), nn.ReLU(), nn.Linear(512, 512), nn.ReLU(), nn.Linear(512, 10)), X_tr, y_tr, epochs=40)
print(f"Müəllim: {count(teacher):,} parametr, test = {acc(teacher):.3f}")
student = lambda: nn.Sequential(nn.Linear(64, 32), nn.ReLU(), nn.Linear(32, 10))
# Distillyasiyada tələbə müəllimin yumşaq proqnozlarını etiketsiz şəkillərdə də öyrənə bilər — burada 200 etiketli şəkil
torch.manual_seed(1)
s_plain = train(student(), X_small, y_small)
torch.manual_seed(1)
s_kd = train(student(), X_small, y_small, teacher=teacher)
torch.manual_seed(1)
s_kd_unl = train(student(), X_tr, teacher(X_tr).argmax(1).detach(), teacher=teacher, alpha=1.0)   # etiketsiz: yalnız müəllim
print(f"Tələbə ({count(s_plain):,} parametr, 200 etiket): adi təlim = {acc(s_plain):.3f}, distillyasiya = {acc(s_kd):.3f}")
print(f"Tələbə, müəllimin {len(X_tr)} etiketsiz şəkil üzrə proqnozları ilə: {acc(s_kd_unl):.3f}")


class LoRALinear(nn.Module):
    """W x + (α/r) · B A x; W dondurulub, yalnız A (r×in) və B (out×r) öyrədilir."""

    def __init__(self, base, r=4, alpha=8):
        super().__init__()
        self.base, self.scale = base, alpha / r
        for p in self.base.parameters():
            p.requires_grad = False
        self.A = nn.Parameter(torch.randn(r, base.in_features) * 0.01)
        self.B = nn.Parameter(torch.zeros(base.out_features, r))      # sıfırdan başlayır: əvvəlcə model dəyişmir

    def forward(self, x):
        return self.base(x) + self.scale * (x @ self.A.T @ self.B.T)


# Yeni tapşırıq: şəkillər tərsinə çevrilib (1 − x) — müəllim bu şəkillərdə pis işləyir
X_inv_tr, X_inv_te = 1 - X_tr, 1 - X_te
print(f"\nYeni tapşırıq (tərsinə çevrilmiş şəkillər): müəllim olduğu kimi = {acc(teacher, X_inv_te):.3f}")
import copy

for r in (4, 16):
    torch.manual_seed(2)
    lora = copy.deepcopy(teacher)
    for i in (0, 2, 4):
        lora[i] = LoRALinear(lora[i], r=r, alpha=2 * r)
    total = sum(p.numel() for p in lora.parameters())
    train(lora, X_inv_tr, y_tr, epochs=30, lr=3e-3)
    print(f"LoRA (r = {r:2d}): öyrədilən parametr = {count(lora):,} / {total:,} ({count(lora) / total:.1%}), test = {acc(lora, X_inv_te):.3f}")
torch.manual_seed(2)
full = train(copy.deepcopy(teacher), X_inv_tr, y_tr, epochs=30)
print(f"Tam incə tənzimləmə: öyrədilən parametr = {count(full):,}, test = {acc(full, X_inv_te):.3f}")

print("\nBudama (müəllim, ən kiçik |w| sıfırlanır, yenidən öyrətmədən):")
for amount in (0.5, 0.8, 0.9, 0.95):
    pruned = copy.deepcopy(teacher)
    for i in (0, 2, 4):
        prune.l1_unstructured(pruned[i], "weight", amount=amount)
    print(f"  çəkilərin {amount:.0%}-i sıfır: test = {acc(pruned):.3f}")
