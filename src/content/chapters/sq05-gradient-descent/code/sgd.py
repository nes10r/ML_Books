"""Tam paket, mini-paket və stoxastik qradiyent enmə."""
import numpy as np
from sklearn.linear_model import SGDRegressor

hours = np.array([0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0])
score = np.array([35, 48, 42, 55, 50, 66, 58, 71, 74, 79], dtype=float)
n = len(hours)

def run(batch, lr=0.003, updates=800, seed=0):
    rng = np.random.default_rng(seed)
    b = m = 0.0
    for _ in range(updates):
        idx = rng.choice(n, size=batch, replace=False)
        r = score[idx] - (b + m * hours[idx])
        scale = n / batch                     # tam qradiyentlə müqayisə üçün miqyas
        b -= lr * scale * (-2 * r.sum())
        m -= lr * scale * (-2 * (r * hours[idx]).sum())
    ssr = ((score - (b + m * hours)) ** 2).sum()
    return b, m, ssr

for batch, name in [(10, "tam paket"), (3, "mini-paket"), (1, "stoxastik")]:
    b, m, ssr = run(batch)
    print(f"{name:11}: kəsişmə {b:6.2f}, meyl {m:5.2f}, SSR {ssr:6.1f}, hesablanan qalıq sayı {800 * batch}")

# scikit-learn: SGDRegressor (xüsusiyyəti standartlaşdırmaq tövsiyə olunur)
z = (hours - hours.mean()) / hours.std()
sgd = SGDRegressor(learning_rate="constant", eta0=0.01, max_iter=1000, tol=None, random_state=0)
sgd.fit(z.reshape(-1, 1), score)
m = sgd.coef_[0] / hours.std()
b = sgd.intercept_[0] - m * hours.mean()
print(f"SGDRegressor: kəsişmə {b:.2f}, meyl {m:.2f}  (dəqiq: 32.87, 9.07)")
