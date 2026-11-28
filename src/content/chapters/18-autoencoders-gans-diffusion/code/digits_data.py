"""Bu fəslin skriptləri üçün ortaq məlumat: 8×8 rəqəmlər, 0–1 aralığında, düzləşdirilmiş (N, 64)."""
import torch
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split


def load(seed=42):
    X, y = load_digits(return_X_y=True)
    X = torch.tensor(X / 16.0, dtype=torch.float32)
    X_tr, X_te, y_tr, y_te = train_test_split(X, torch.tensor(y), test_size=0.25, stratify=y, random_state=seed)
    return X_tr, X_te, y_tr, y_te


def train(model, X, loss_fn, epochs=100, lr=1e-3, batch_size=64, noise=None):
    opt = torch.optim.Adam(model.parameters(), lr=lr)
    for _ in range(epochs):
        model.train()
        perm = torch.randperm(len(X))
        for i in range(0, len(X), batch_size):
            xb = X[perm[i:i + batch_size]]
            loss = loss_fn(model, xb)
            loss.backward()
            opt.step()
            opt.zero_grad()
    model.eval()
    return model


def ascii_digit(v):
    """8×8 şəkli mətn kimi göstərmək: boşluq, ·, +, # (ağdan qaraya)."""
    chars = " ·+#"
    v = v.reshape(8, 8).clamp(0, 1)
    return ["".join(chars[min(3, int(p * 4))] * 2 for p in row) for row in v]
