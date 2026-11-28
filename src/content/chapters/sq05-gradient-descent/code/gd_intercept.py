"""Qradiyent enmə ilə yalnız kəsişməni tapmaq (meyl = 2.5 sabit)."""
import numpy as np

x = np.array([1.0, 2.0, 3.0])
y = np.array([4.0, 5.0, 9.0])
slope, intercept, lr = 2.5, 0.0, 0.1

print("addım | kəsişmə |   SSR   | törəmə  | addım ölçüsü")
for step in range(100):
    resid = y - (intercept + slope * x)
    ssr = (resid ** 2).sum()
    d = -2 * resid.sum()              # zəncir qaydası: d/db Σ(y − (b + m·x))² = Σ 2·(…)·(−1)
    step_size = d * lr
    if step < 6 or abs(step_size) < 0.001:
        print(f"{step:5d} | {intercept:7.4f} | {ssr:7.4f} | {d:7.4f} | {step_size:8.5f}")
    if abs(step_size) < 0.001:
        print(f"Addım ölçüsü 0.001-dən kiçikdir — dayandıq. Kəsişmə ≈ {intercept:.4f}")
        break
    intercept -= step_size

for lr in [0.05, 0.3, 0.34, 0.4]:
    b = 0.0
    for _ in range(30):
        b -= lr * (-2 * (y - (b + slope * x)).sum())
    print(f"öyrənmə sürəti {lr:4.2f}: 30 addımdan sonra kəsişmə {b:12.4f}")
