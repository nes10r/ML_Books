"""Bu fəslin skriptləri üçün ortaq məlumat: 8×8 rəqəmlər (N, 1, 8, 8), 0–1 aralığında (oflayn)."""
import torch
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split


def load(test_size=0.25, seed=42):
    X, y = load_digits(return_X_y=True)
    X = torch.tensor(X / 16.0, dtype=torch.float32).reshape(-1, 1, 8, 8)
    X_tr, X_te, y_tr, y_te = train_test_split(X, torch.tensor(y), test_size=test_size, stratify=y, random_state=seed)
    return X_tr, X_te, y_tr, y_te


def accuracy(model, X, y):
    model.eval()
    with torch.no_grad():
        return (model(X).argmax(1) == y).float().mean().item()


def fit(model, X, y, epochs=40, lr=1e-3, batch_size=64, seed=0, weight_decay=0.0, augment=None):
    torch.manual_seed(seed)
    opt = torch.optim.AdamW(model.parameters(), lr=lr, weight_decay=weight_decay)
    for _ in range(epochs):
        model.train()
        perm = torch.randperm(len(X))
        for i in range(0, len(X), batch_size):
            idx = perm[i:i + batch_size]
            xb = augment(X[idx]) if augment else X[idx]
            loss = torch.nn.functional.cross_entropy(model(xb), y[idx])
            loss.backward()
            opt.step()
            opt.zero_grad()
    return model
