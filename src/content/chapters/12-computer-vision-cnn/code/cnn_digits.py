"""Kiçik CNN və MLP: 8×8 rəqəmlər, parametr sayı, dəqiqlik və yerdəyişməyə dözümlülük."""
import torch
import torch.nn as nn
import torch.nn.functional as F
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from torch.utils.data import DataLoader, TensorDataset

X, y = load_digits(return_X_y=True)
X = torch.tensor(X / 16.0, dtype=torch.float32).reshape(-1, 1, 8, 8)
y = torch.tensor(y)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, stratify=y, random_state=42)


def cnn():
    return nn.Sequential(
        nn.Conv2d(1, 16, 3, padding=1), nn.ReLU(),           # 16×8×8
        nn.Conv2d(16, 32, 3, padding=1), nn.ReLU(),          # 32×8×8
        nn.MaxPool2d(2),                                      # 32×4×4
        nn.Conv2d(32, 64, 3, padding=1), nn.ReLU(),          # 64×4×4
        nn.AdaptiveAvgPool2d(1), nn.Flatten(),               # 64
        nn.Linear(64, 10),
    )


def mlp():
    return nn.Sequential(nn.Flatten(), nn.Linear(64, 128), nn.ReLU(), nn.Linear(128, 128), nn.ReLU(), nn.Linear(128, 10))


def accuracy(model, X, y):
    model.eval()
    with torch.no_grad():
        return (model(X).argmax(1) == y).float().mean().item()


def train(model, X, y, epochs=30, augment=False):
    opt = torch.optim.Adam(model.parameters(), lr=3e-3)
    for _ in range(epochs):
        model.train()
        for xb, yb in DataLoader(TensorDataset(X, y), batch_size=32, shuffle=True):
            if augment:                                       # hər şəkil üçün təsadüfi ±1 piksel yerdəyişmə
                shifts = torch.randint(-1, 2, (len(xb), 2)).tolist()
                xb = torch.stack([torch.roll(im, shifts=(dy, dx), dims=(1, 2)) for im, (dy, dx) in zip(xb, shifts)])
            loss = F.cross_entropy(model(xb), yb)
            loss.backward()
            opt.step()
            opt.zero_grad()
    return model


shifted = torch.roll(X_te, shifts=1, dims=3)                  # test şəkillərini 1 piksel sağa sürüşdürürük
for name, make, aug in [("MLP", mlp, False), ("CNN", cnn, False), ("CNN + augmentasiya", cnn, True)]:
    torch.manual_seed(0)
    m = train(make(), X_tr, y_tr, augment=aug)
    n = sum(p.numel() for p in m.parameters())
    print(f"{name:<19}: parametr = {n:6,}, test = {accuracy(m, X_te, y_te):.3f}, "
          f"1 piksel sürüşdürülmüş test = {accuracy(m, shifted, y_te):.3f}")
