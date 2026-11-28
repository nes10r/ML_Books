"""Xətti reqressiya PyTorch-da: əvvəlcə tensorlar + autograd, sonra nn.Linear + optimizator."""
from pathlib import Path

import pandas as pd
import torch
import torch.nn as nn
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

torch.manual_seed(42)
csv = Path(__file__).resolve().parents[5] / "public" / "data" / "baku-apartments.csv"
df = pd.read_csv(csv)
df.loc[df["sahe"] > 400, "sahe"] /= 10
features = ["enlik", "uzunluq", "sahe", "otaq_sayi", "mertebe", "bina_mertebe", "metro_mesafe", "kupca"]
X_tr, X_te, y_tr, y_te = train_test_split(df[features], df["qiymet"] / 1000, test_size=0.2, random_state=42)
prep = make_pipeline(SimpleImputer(strategy="median"), StandardScaler()).fit(X_tr)
X_train = torch.tensor(prep.transform(X_tr), dtype=torch.float32)
X_test = torch.tensor(prep.transform(X_te), dtype=torch.float32)
y_train = torch.tensor(y_tr.values, dtype=torch.float32).reshape(-1, 1)
y_test = torch.tensor(y_te.values, dtype=torch.float32).reshape(-1, 1)
n_features = X_train.shape[1]

# 1) Aşağı səviyyə: parametrlər tensor, qradiyentlər autograd, yeniləmə əl ilə
w = torch.randn(n_features, 1, requires_grad=True)
b = torch.zeros(1, requires_grad=True)
lr = 0.1
for epoch in range(200):
    loss = ((X_train @ w + b - y_train) ** 2).mean()
    loss.backward()
    with torch.no_grad():
        w -= lr * w.grad
        b -= lr * b.grad
        w.grad.zero_()
        b.grad.zero_()
with torch.no_grad():
    rmse_manual = ((X_test @ w + b - y_test) ** 2).mean().sqrt().item()
print(f"Əl ilə (autograd): test RMSE = {rmse_manual:.2f} min AZN, b = {b.item():.1f}")

# 2) Yüksək səviyyə: nn.Linear + nn.MSELoss + torch.optim.SGD
model = nn.Linear(n_features, 1)
optimizer = torch.optim.SGD(model.parameters(), lr=0.1)
mse = nn.MSELoss()
for epoch in range(200):
    y_pred = model(X_train)          # irəli keçid
    loss = mse(y_pred, y_train)      # itki
    loss.backward()                  # geriyə keçid
    optimizer.step()                 # parametrlərin yenilənməsi
    optimizer.zero_grad()            # qradiyentlərin sıfırlanması
model.eval()
with torch.no_grad():
    rmse_api = mse(model(X_test), y_test).sqrt().item()
print(f"nn.Linear + SGD:   test RMSE = {rmse_api:.2f} min AZN, son təlim MSE = {loss.item():.1f}")
print("Parametrlər:", [(name, tuple(p.shape)) for name, p in model.named_parameters()])

sk = LinearRegression().fit(X_train.numpy(), y_train.numpy())
rmse_sk = (((sk.predict(X_test.numpy()) - y_test.numpy()) ** 2).mean()) ** 0.5
print(f"sklearn LinearRegression (normal tənlik): test RMSE = {rmse_sk:.2f} min AZN")
