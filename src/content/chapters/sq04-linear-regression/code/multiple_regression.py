"""Çoxlu xətti reqressiya və düzəldilmiş R²."""
import numpy as np
from itertools import combinations
from scipy import stats
from sklearn.linear_model import LinearRegression

data = {
    "saat": [1.1, 2.7, 3.2, 0.6, 1.2, 4.7, 0.8, 1.1, 4.8, 3.3, 2.2, 2.8, 3.5, 1.7, 1.1, 4.0, 3.5, 2.8, 4.2, 3.0],
    "yuxu": [8.9, 5.4, 7.0, 6.7, 6.1, 7.2, 5.6, 8.1, 8.4, 5.1, 6.6, 5.7, 4.9, 8.5, 6.4, 5.2, 7.5, 5.4, 8.6, 5.5],
    "ayaqqabı": [42, 41, 43, 38, 40, 39, 38, 41, 42, 40, 44, 43, 42, 42, 43, 38, 42, 42, 37, 42],
}
y = np.array([54, 61, 64, 44, 49, 74, 45, 52, 86, 58, 62, 62, 61, 62, 54, 76, 62, 62, 81, 59])
n = len(y)

def fit(cols):
    X = np.column_stack([data[c] for c in cols])
    m = LinearRegression().fit(X, y)
    ss_fit = ((y - m.predict(X)) ** 2).sum()
    r2 = 1 - ss_fit / ((y - y.mean()) ** 2).sum()
    adj = 1 - (1 - r2) * (n - 1) / (n - len(cols) - 1)
    return m, r2, adj, ss_fit

print("xüsusiyyətlər            |   R²   | düzəldilmiş R²")
for k in (1, 2, 3):
    for cols in combinations(data, k):
        _, r2, adj, _ = fit(cols)
        print(f"{' + '.join(cols):24} | {r2:.4f} | {adj:.4f}")

m, *_ = fit(["saat", "yuxu"])
print(f"\nbal ≈ {m.intercept_:.2f} + {m.coef_[0]:.2f}·saat + {m.coef_[1]:.2f}·yuxu")

# Yuxu saatı modeli əhəmiyyətli dərəcədə yaxşılaşdırırmı? (iç-içə modellərin F testi)
_, _, _, ss_simple = fit(["saat"])
_, _, _, ss_multi = fit(["saat", "yuxu"])
F = (ss_simple - ss_multi) / 1 / (ss_multi / (n - 3))
print(f"Yuxu əlavə olunanda: F = {F:.2f}, p = {stats.f.sf(F, 1, n - 3):.4f}")
_, _, _, ss_shoe = fit(["saat", "yuxu", "ayaqqabı"])
F = (ss_multi - ss_shoe) / 1 / (ss_shoe / (n - 4))
print(f"Ayaqqabı əlavə olunanda: F = {F:.4f}, p = {stats.f.sf(F, 1, n - 4):.3f}")
