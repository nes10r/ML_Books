"""Kəsişmə və meyli birlikdə optimallaşdırmaq."""
import numpy as np

x = np.array([1.0, 2.0, 3.0])
y = np.array([4.0, 5.0, 9.0])

def gd(lr, b=0.0, m=0.0, max_steps=5000, tol=1e-4):
    for step in range(max_steps):
        r = y - (b + m * x)
        db, dm = -2 * r.sum(), -2 * (r * x).sum()
        if step == 0:
            print(f"  başlanğıc: SSR {(r ** 2).sum():.2f}, dSSR/db {db:.2f}, dSSR/dm {dm:.2f}")
        if max(abs(lr * db), abs(lr * dm)) < tol:
            return b, m, step
        b, m = b - lr * db, m - lr * dm
        if abs(b) > 1e6:
            return b, m, step
    return b, m, max_steps

for lr in [0.005, 0.03, 0.055, 0.065]:
    print(f"öyrənmə sürəti {lr}:")
    b, m, steps = gd(lr)
    print(f"  {steps} addım → kəsişmə {b:.4g}, meyl {m:.4g}")

A = np.column_stack([np.ones(3), x])
print("Analitik həll (ən kiçik kvadratlar):", np.linalg.lstsq(A, y, rcond=None)[0])
