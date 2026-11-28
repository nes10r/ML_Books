"""Reqressiya MLP-si: DataLoader ilə mini-paketlər, qiymətləndirmə və xüsusi modul (Wide & Deep)."""
from pathlib import Path

import pandas as pd
import torch
import torch.nn as nn
from sklearn.impute import SimpleImputer
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from torch.utils.data import DataLoader, TensorDataset

csv = Path(__file__).resolve().parents[5] / "public" / "data" / "baku-apartments.csv"
df = pd.read_csv(csv)
df.loc[df["sahe"] > 400, "sahe"] /= 10
features = ["enlik", "uzunluq", "sahe", "otaq_sayi", "mertebe", "bina_mertebe", "metro_mesafe", "kupca"]
X_full, X_te, y_full, y_te = train_test_split(df[features], df["qiymet"] / 1000, test_size=0.2, random_state=42)
X_tr, X_va, y_tr, y_va = train_test_split(X_full, y_full, test_size=0.15, random_state=42)
prep = make_pipeline(SimpleImputer(strategy="median"), StandardScaler()).fit(X_tr)
to_t = lambda a: torch.tensor(a, dtype=torch.float32)
X_train, X_valid, X_test = (to_t(prep.transform(x)) for x in (X_tr, X_va, X_te))
y_train, y_valid, y_test = (to_t(y.values).reshape(-1, 1) for y in (y_tr, y_va, y_te))


def evaluate(model, X, y):
    model.eval()
    with torch.no_grad():
        return ((model(X) - y) ** 2).mean().sqrt().item()


def train(model, n_epochs=60, lr=1e-3, seed=42):
    torch.manual_seed(seed)
    loader = DataLoader(TensorDataset(X_train, y_train), batch_size=32, shuffle=True)
    optimizer = torch.optim.Adam(model.parameters(), lr=lr)
    loss_fn = nn.MSELoss()
    for epoch in range(1, n_epochs + 1):
        model.train()
        for X_batch, y_batch in loader:
            loss = loss_fn(model(X_batch), y_batch)
            loss.backward()
            optimizer.step()
            optimizer.zero_grad()
        if epoch in (1, 20, n_epochs):
            print(f"  dövr {epoch:2d}: validasiya RMSE = {evaluate(model, X_valid, y_valid):.2f}")
    return model


torch.manual_seed(42)
mlp = nn.Sequential(nn.Linear(8, 50), nn.ReLU(), nn.Linear(50, 50), nn.ReLU(), nn.Linear(50, 50), nn.ReLU(), nn.Linear(50, 1))
print(f"Ardıcıl MLP ({sum(p.numel() for p in mlp.parameters())} parametr), DataLoader: "
      f"{len(DataLoader(TensorDataset(X_train, y_train), batch_size=32))} paket/dövr")
train(mlp)
print(f"Ardıcıl MLP: test RMSE = {evaluate(mlp, X_test, y_test):.2f} min AZN")


class WideAndDeep(nn.Module):
    """Geniş yol: girişlər birbaşa çıxışa; dərin yol: gizli qatlardan keçir."""

    def __init__(self, n_inputs, n_hidden=50):
        super().__init__()
        self.deep = nn.Sequential(nn.Linear(n_inputs, n_hidden), nn.ReLU(), nn.Linear(n_hidden, n_hidden), nn.ReLU())
        self.output = nn.Linear(n_inputs + n_hidden, 1)

    def forward(self, X):
        return self.output(torch.cat([X, self.deep(X)], dim=1))


torch.manual_seed(42)
wd = WideAndDeep(8)
print(f"\nWide & Deep ({sum(p.numel() for p in wd.parameters())} parametr):")
train(wd)
print(f"Wide & Deep: test RMSE = {evaluate(wd, X_test, y_test):.2f} min AZN")
