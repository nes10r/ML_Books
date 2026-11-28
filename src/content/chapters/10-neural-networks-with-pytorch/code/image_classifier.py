"""Şəkil təsnifatçısı (8×8 rəqəmlər): MLP, sadə hiperparametr axtarışı, saxlama və yükləmə."""
import tempfile
from pathlib import Path

import torch
import torch.nn as nn
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from torch.utils.data import DataLoader, TensorDataset

X, y = load_digits(return_X_y=True)
X = torch.tensor(X / 16.0, dtype=torch.float32).reshape(-1, 1, 8, 8)   # (N, kanal, hündürlük, en)
y = torch.tensor(y)
X_full, X_test, y_full, y_test = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)
X_train, X_valid, y_train, y_valid = train_test_split(X_full, y_full, test_size=0.2, stratify=y_full, random_state=42)
print(f"Təlim {tuple(X_train.shape)}, validasiya {len(X_valid)}, test {len(X_test)}")


def make_model(n_hidden=128, n_layers=2, dropout=0.0):
    layers, n_in = [nn.Flatten()], 64
    for _ in range(n_layers):
        layers += [nn.Linear(n_in, n_hidden), nn.ReLU(), nn.Dropout(dropout)]
        n_in = n_hidden
    layers.append(nn.Linear(n_in, 10))   # logitlər: softmax CrossEntropyLoss-un içindədir
    return nn.Sequential(*layers)


def accuracy(model, X, y):
    model.eval()
    with torch.no_grad():
        return (model(X).argmax(dim=1) == y).float().mean().item()


def fit(model, lr, n_epochs=30, seed=0):
    torch.manual_seed(seed)
    loader = DataLoader(TensorDataset(X_train, y_train), batch_size=32, shuffle=True)
    opt = torch.optim.Adam(model.parameters(), lr=lr)
    loss_fn = nn.CrossEntropyLoss()
    for _ in range(n_epochs):
        model.train()
        for xb, yb in loader:
            loss = loss_fn(model(xb), yb)
            loss.backward()
            opt.step()
            opt.zero_grad()
    return accuracy(model, X_valid, y_valid)


torch.manual_seed(0)
model = make_model()
print(f"Əsas model: validasiya dəqiqliyi = {fit(model, 1e-3):.3f}")
probs = torch.softmax(model(X_test[:1]), dim=1)[0]
print(f"İlk test şəkli (həqiqi {y_test[0].item()}): proqnoz {probs.argmax().item()}, ehtimal {probs.max().item():.3f}")

# Sadə təsadüfi axtarış (Optuna-nın etdiyinin sadələşdirilmiş forması)
g = torch.Generator().manual_seed(7)
best = None
for trial in range(8):
    params = {
        "lr": 10 ** (torch.rand(1, generator=g).item() * 3 - 4),                    # 1e-4 … 1e-1
        "n_hidden": int(torch.randint(16, 257, (1,), generator=g).item()),
        "n_layers": int(torch.randint(1, 4, (1,), generator=g).item()),
        "dropout": round(torch.rand(1, generator=g).item() * 0.5, 2),
    }
    torch.manual_seed(trial)
    m = make_model(params["n_hidden"], params["n_layers"], params["dropout"])
    acc = fit(m, params["lr"], n_epochs=20, seed=trial)
    print(f"  sınaq {trial}: lr={params['lr']:.4f}, neyron={params['n_hidden']:3d}, qat={params['n_layers']}, "
          f"dropout={params['dropout']:.2f} → validasiya {acc:.3f}")
    if best is None or acc > best[0]:
        best = (acc, params, m)
acc, params, best_model = best
print(f"Ən yaxşı: validasiya {acc:.3f}, test {accuracy(best_model, X_test, y_test):.3f}")

# Saxlama və yükləmə: state_dict (yalnız parametrlər) + arxitekturanı yenidən qurmaq
with tempfile.TemporaryDirectory() as tmp:
    path = Path(tmp) / "digits_mlp.pt"
    torch.save({"params": params, "state_dict": best_model.state_dict()}, path)
    ckpt = torch.load(path, weights_only=True)
    loaded = make_model(ckpt["params"]["n_hidden"], ckpt["params"]["n_layers"], ckpt["params"]["dropout"])
    loaded.load_state_dict(ckpt["state_dict"])
    print(f"Yüklənmiş model: test {accuracy(loaded, X_test, y_test):.3f}, fayl {path.stat().st_size / 1024:.0f} KB")
