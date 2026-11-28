"""p-dəyərlər: iki gübrənin müqayisəsi və yalançı müsbətlər."""
import numpy as np
from scipy import stats

a = np.array([4.9, 4.8, 5.6, 5.4, 4.2, 4.9, 5.0, 4.2])   # gübrə A, kq/bitki
b = np.array([6.1, 5.2, 6.7, 6.1, 6.0, 5.4, 5.8, 4.3])   # gübrə B
t, p = stats.ttest_ind(b, a)
print(f"A ortası {a.mean():.3f}, B ortası {b.mean():.3f}, fərq {b.mean() - a.mean():.3f} kq")
print(f"t = {t:.3f}, p = {p:.4f}")

# Hər iki qrup EYNİ paylanmadan gəlirsə, p-dəyərlər necə paylanır?
rng = np.random.default_rng(1)
ps = np.array([stats.ttest_ind(rng.normal(5, 0.8, 8), rng.normal(5, 0.8, 8)).pvalue for _ in range(10_000)])
print(f"\nHəqiqi fərq yoxdur, 10 000 təcrübə: p < 0.05 payı = {(ps < 0.05).mean():.3f}")
print("p-dəyərlərin onluq qutulara paylanması:", np.histogram(ps, bins=10, range=(0, 1))[0])

# Həqiqi fərq 0.9 kq olduqda — testin gücü
for n in [4, 8, 16, 32]:
    ps = np.array([stats.ttest_ind(rng.normal(5, 0.8, n), rng.normal(5.9, 0.8, n)).pvalue for _ in range(4000)])
    print(f"n = {n:2d} bitki/qrup: p < 0.05 payı (güc) = {(ps < 0.05).mean():.3f}")
