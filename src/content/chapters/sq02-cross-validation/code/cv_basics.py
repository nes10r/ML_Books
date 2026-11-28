"""Tək bölgü, k-qat və bir-kənarda çarpaz yoxlama."""
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import KFold, LeaveOneOut, cross_val_score, train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures

x = np.array([0.4, 0.7, 1.8, 2.3, 2.4, 2.7, 2.9, 3.2, 3.2, 4.5, 4.7, 5.1,
              5.6, 6.1, 6.2, 6.2, 7.7, 7.8, 7.9, 8.1, 8.6, 8.8, 9.7, 9.8])
y = np.array([1.45, 1.6, 1.56, 2.52, 2.75, 2.94, 2.45, 2.93, 2.76, 3.2, 3.9, 3.33,
              3.69, 4.09, 3.59, 3.76, 3.99, 3.98, 3.54, 4.01, 4.49, 3.49, 4.37, 4.12])
X = x.reshape(-1, 1)
line = LinearRegression()
curve = make_pipeline(PolynomialFeatures(2), LinearRegression())

# 1) Tək bölgünün nəticəsi şansdan asılıdır
wins = 0
for seed in range(100):
    Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.25, random_state=seed)
    e_line = ((line.fit(Xtr, ytr).predict(Xte) - yte) ** 2).mean()
    e_curve = ((curve.fit(Xtr, ytr).predict(Xte) - yte) ** 2).mean()
    wins += e_line < e_curve
print(f"100 təsadüfi bölgüdən {wins}-də düz xətt əyridən yaxşı görünür")

# 2) k-qat və LOO: hər nöqtə bir dəfə test olunur
for name, cv in [("4-qat", KFold(4, shuffle=True, random_state=5)),
                 ("10-qat", KFold(10, shuffle=True, random_state=5)),
                 ("LOO", LeaveOneOut())]:
    s_line = -cross_val_score(line, X, y, cv=cv, scoring="neg_mean_squared_error")
    s_curve = -cross_val_score(curve, X, y, cv=cv, scoring="neg_mean_squared_error")
    print(f"{name:>6}: qat sayı {len(s_line):2d} | xətt MSE {s_line.mean():.3f} | əyri MSE {s_curve.mean():.3f}")

s = -cross_val_score(line, X, y, cv=KFold(4, shuffle=True, random_state=5), scoring="neg_mean_squared_error")
print("\n4-qat, düz xətt, hər qatın MSE-si:", np.round(s, 3))
