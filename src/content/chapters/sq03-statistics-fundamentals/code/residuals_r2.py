"""Qalıqlar, SSR, MSE və R²."""
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error, r2_score

hours = np.array([0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0])
score = np.array([35, 48, 42, 55, 50, 66, 58, 71, 74, 79])

mean_pred = np.full_like(score, score.mean(), dtype=float)
model = LinearRegression().fit(hours.reshape(-1, 1), score)
fit_pred = model.predict(hours.reshape(-1, 1))

for name, pred in [("orta xətt", mean_pred), ("ən kiçik kvadratlar", fit_pred)]:
    res = score - pred
    print(f"{name}:")
    print("  qalıqlar:", np.round(res, 1))
    print(f"  qalıqların cəmi = {res.sum():.1f}, SSR = {(res ** 2).sum():.1f}, MSE = {(res ** 2).mean():.1f}")

ss_mean = ((score - score.mean()) ** 2).sum()
ss_fit = ((score - fit_pred) ** 2).sum()
print(f"\nR² = (SS(orta) − SS(xətt)) / SS(orta) = ({ss_mean:.1f} − {ss_fit:.1f}) / {ss_mean:.1f} = {(ss_mean - ss_fit) / ss_mean:.4f}")
print(f"scikit-learn: r2_score = {r2_score(score, fit_pred):.4f}, MSE = {mean_squared_error(score, fit_pred):.2f}")
print(f"Ballar 100-lük əvəzinə 10-luq şkalada olsaydı: MSE = {mean_squared_error(score / 10, fit_pred / 10):.4f}, "
      f"R² = {r2_score(score / 10, fit_pred / 10):.4f}")
