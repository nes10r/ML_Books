"""R², F statistikası və p-dəyər — əl ilə və scipy ilə."""
import numpy as np
from scipy import stats

def f_test(x, y):
    n = len(x)
    r = stats.linregress(x, y)
    pred = r.intercept + r.slope * x
    ss_mean = ((y - y.mean()) ** 2).sum()
    ss_fit = ((y - pred) ** 2).sum()
    F = ((ss_mean - ss_fit) / (2 - 1)) / (ss_fit / (n - 2))
    p = stats.f.sf(F, 1, n - 2)
    return 1 - ss_fit / ss_mean, F, p, r.pvalue

hours = np.array([0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0])
score = np.array([35, 48, 42, 55, 50, 66, 58, 71, 74, 79])
r2, F, p, p_scipy = f_test(hours, score)
print(f"10 tələbə:  R² = {r2:.4f}, F = {F:.2f}, p = {p:.2e} (scipy: {p_scipy:.2e})")

x3, y3 = np.array([1.0, 2, 3]), np.array([4.0, 5, 9])
r2, F, p, _ = f_test(x3, y3)
print(f"3 nöqtə:    R² = {r2:.4f}, F = {F:.2f}, p = {p:.4f}")

# Əlaqə yoxdursa, 3 nöqtə ilə R² nə qədər tez-tez böyük çıxır?
rng = np.random.default_rng(0)
r2s = [stats.linregress(rng.normal(size=3), rng.normal(size=3)).rvalue ** 2 for _ in range(10_000)]
print(f"Əlaqəsiz 3 nöqtə: R² > 0.8 olma payı = {np.mean(np.array(r2s) > 0.8):.3f}")
