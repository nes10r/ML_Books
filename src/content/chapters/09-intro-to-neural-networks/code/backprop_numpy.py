"""Sıfırdan iki qatlı MLP: irəli keçid, geriyə yayılma və qradiyentin ədədi yoxlanması."""
import numpy as np
from sklearn.datasets import make_moons
from sklearn.model_selection import train_test_split

rng = np.random.default_rng(42)
X, y = make_moons(n_samples=1000, noise=0.2, random_state=42)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42)
y_train = y_train.reshape(-1, 1)


def init(n_in, n_hidden):
    return {
        "W1": rng.normal(0, np.sqrt(1 / n_in), (n_in, n_hidden)), "b1": np.zeros(n_hidden),
        "W2": rng.normal(0, np.sqrt(1 / n_hidden), (n_hidden, 1)), "b2": np.zeros(1),
    }


def sigmoid(z):
    return 1 / (1 + np.exp(-z))


def forward(p, X):
    h = np.tanh(X @ p["W1"] + p["b1"])          # gizli qat
    out = sigmoid(h @ p["W2"] + p["b2"])          # çıxış: P(sinif 1)
    return h, out


def loss_fn(p, X, y):
    _, out = forward(p, X)
    out = np.clip(out, 1e-12, 1 - 1e-12)
    return -np.mean(y * np.log(out) + (1 - y) * np.log(1 - out))


def backward(p, X, y):
    h, out = forward(p, X)
    m = len(X)
    d_z2 = (out - y) / m                          # sigmoid + çarpaz entropiya: sadə qradiyent
    grads = {"W2": h.T @ d_z2, "b2": d_z2.sum(axis=0)}
    d_h = d_z2 @ p["W2"].T
    d_z1 = d_h * (1 - h ** 2)                     # tanh'(z) = 1 − tanh²(z)
    grads["W1"] = X.T @ d_z1
    grads["b1"] = d_z1.sum(axis=0)
    return grads


# Qradiyentin yoxlanması: analitik vs ədədi (mərkəzi fərq)
p = init(2, 8)
g = backward(p, X_train[:50], y_train[:50])
eps, worst = 1e-6, 0.0
for name in p:
    it = np.nditer(p[name], flags=["multi_index"])
    for _ in it:
        idx = it.multi_index
        old = p[name][idx]
        p[name][idx] = old + eps
        lp = loss_fn(p, X_train[:50], y_train[:50])
        p[name][idx] = old - eps
        lm = loss_fn(p, X_train[:50], y_train[:50])
        p[name][idx] = old
        num = (lp - lm) / (2 * eps)
        worst = max(worst, abs(num - g[name][idx]) / max(1e-8, abs(num) + abs(g[name][idx])))
print(f"Qradiyent yoxlaması: ən böyük nisbi fərq = {worst:.1e}")

# Təlim: tam paketli qradiyent enməsi
p = init(2, 8)
for epoch in range(1, 3001):
    grads = backward(p, X_train, y_train)
    for name in p:
        p[name] -= 1.0 * grads[name]
    if epoch in (1, 100, 500, 3000):
        acc = np.mean((forward(p, X_test)[1].ravel() >= 0.5) == y_test)
        print(f"dövr {epoch:4d}: təlim itkisi = {loss_fn(p, X_train, y_train):.4f}, test dəqiqliyi = {acc:.3f}")
