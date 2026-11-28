"""Məntiqi neyronlar, perseptronun öyrənmə qaydası və XOR problemi."""
import numpy as np
from sklearn.datasets import make_blobs
from sklearn.linear_model import Perceptron
from sklearn.neural_network import MLPClassifier


def tlu(x, w, b):
    """Hədd məntiqi vahidi (TLU): çəkili cəm ≥ 0 olduqda 1."""
    return int(np.dot(w, x) + b >= 0)


inputs = [(0, 0), (0, 1), (1, 0), (1, 1)]
print("x1 x2 | VƏ  VƏ YA")
for x in inputs:
    print(f" {x[0]}  {x[1]} |  {tlu(x, [1, 1], -1.5)}    {tlu(x, [1, 1], -0.5)}")

# Perseptronun öyrənmə qaydası (sıfırdan): w ← w + η (y − ŷ) x
X, y = make_blobs(n_samples=200, centers=[[-2, -1], [2, 1.5]], cluster_std=1.0, random_state=4)
w, b, eta = np.zeros(2), 0.0, 1.0
for epoch in range(1, 21):
    errors = 0
    for xi, yi in zip(X, y):
        y_hat = int(w @ xi + b >= 0)
        if y_hat != yi:
            w += eta * (yi - y_hat) * xi
            b += eta * (yi - y_hat)
            errors += 1
    if errors == 0:
        break
acc = np.mean((X @ w + b >= 0).astype(int) == y)
print(f"\nSıfırdan perseptron: {epoch} dövrdə yığıldı, w = {np.round(w, 2)}, b = {b:.1f}, dəqiqlik = {acc:.3f}")

clf = Perceptron(random_state=42).fit(X, y)
print(f"sklearn Perceptron: dəqiqlik = {clf.score(X, y):.3f}")

# XOR xətti ayrıla bilmir — tək perseptron bacarmır, gizli qatlı MLP isə bacarır
X_xor = np.array(inputs, dtype=float)
y_xor = np.array([0, 1, 1, 0])
p = Perceptron(max_iter=1000, random_state=42).fit(X_xor, y_xor)
print(f"\nXOR, perseptron: dəqiqlik = {p.score(X_xor, y_xor):.2f}")
mlp = MLPClassifier(hidden_layer_sizes=(4,), activation="tanh", solver="lbfgs", random_state=0).fit(X_xor, y_xor)
print(f"XOR, 4 gizli neyronlu MLP: dəqiqlik = {mlp.score(X_xor, y_xor):.2f}, proqnoz = {mlp.predict(X_xor)}")
