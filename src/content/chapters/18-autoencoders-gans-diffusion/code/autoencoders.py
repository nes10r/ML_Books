"""Avtokodlayıcılar: xətti avtokodlayıcı ≈ PCA, çoxqatlı avtokodlayıcı və bərpa xətası ilə anomaliya aşkarlanması."""
import torch
import torch.nn as nn
import torch.nn.functional as F
from sklearn.decomposition import PCA
from sklearn.metrics import roc_auc_score

from digits_data import load, train

torch.manual_seed(0)
X_tr, X_te, y_tr, y_te = load()
K = 8                                                                  # gizli təsvirin ölçüsü: 64 → 8
mse = lambda m, X: F.mse_loss(m(X), X)

pca = PCA(K).fit(X_tr.numpy())
pca_err = ((pca.inverse_transform(pca.transform(X_te.numpy())) - X_te.numpy()) ** 2).mean()
linear = train(nn.Sequential(nn.Linear(64, K), nn.Linear(K, 64)), X_tr, mse, epochs=300)
stacked = train(nn.Sequential(nn.Linear(64, 32), nn.ReLU(), nn.Linear(32, K), nn.ReLU(),
                              nn.Linear(K, 32), nn.ReLU(), nn.Linear(32, 64), nn.Sigmoid()), X_tr, mse, epochs=300)
with torch.no_grad():
    print(f"Test bərpa xətası (MSE), gizli ölçü {K}:")
    print(f"  PCA ({K} komponent)                 = {pca_err:.4f}")
    print(f"  xətti avtokodlayıcı (64 → {K} → 64)   = {mse(linear, X_te):.4f}")
    print(f"  çoxqatlı avtokodlayıcı (64-32-{K}-32-64, ReLU) = {mse(stacked, X_te):.4f}")
    # xətti avtokodlayıcının dekoder çəkiləri PCA komponentlərinin əhatə etdiyi fəzanı əhatə edir
    W = linear[1].weight.detach().numpy()                              # (64, K)
    Q, _ = torch.linalg.qr(torch.tensor(W))
    P = torch.tensor(pca.components_.T, dtype=torch.float32)            # (64, K), ortonormal
    overlap = (Q.T @ P).svd().S.mean().item()                          # alt fəzalar arasındakı kosinusların ortası
    print(f"  xətti avtokodlayıcının alt fəzası ilə PCA alt fəzası arasında orta kosinus = {overlap:.3f} (1 = eyni fəza)")

# Anomaliya aşkarlanması: normal test şəkilləri vs “qeyri-adi” şəkillər (90° döndərilmiş və təsadüfi küy)
rot = torch.rot90(X_te.reshape(-1, 8, 8), 1, (1, 2)).reshape(-1, 64)
noise = torch.rand_like(X_te) * X_te.mean() * 2
with torch.no_grad():
    err = lambda X: ((stacked(X) - X) ** 2).mean(1)
    e_norm, e_rot, e_noise = err(X_te), err(rot), err(noise)
for name, e in [("90° döndərilmiş rəqəmlər", e_rot), ("təsadüfi küy", e_noise)]:
    auc = roc_auc_score([0] * len(e_norm) + [1] * len(e), torch.cat([e_norm, e]).numpy())
    print(f"Anomaliya: {name:<24} orta xəta {e.mean():.4f} (normal: {e_norm.mean():.4f}), ROC AUC = {auc:.3f}")
