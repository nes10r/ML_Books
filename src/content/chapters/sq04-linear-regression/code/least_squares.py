"""Ən kiçik kvadratlar: düsturla, SSR əyrisi ilə və scipy ilə."""
import numpy as np
from scipy import stats

x = np.array([0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0])
y = np.array([35, 48, 42, 55, 50, 66, 58, 71, 74, 79])

sxy = ((x - x.mean()) * (y - y.mean())).sum()
sxx = ((x - x.mean()) ** 2).sum()
slope = sxy / sxx
intercept = y.mean() - slope * x.mean()
print(f"x̄ = {x.mean():.2f}, ȳ = {y.mean():.1f}, Sxy = {sxy:.2f}, Sxx = {sxx:.3f}")
print(f"meyl = Sxy / Sxx = {slope:.4f}, kəsişmə = ȳ − meyl·x̄ = {intercept:.4f}")

print("\nXətt (x̄, ȳ)-dən keçir; meylə görə SSR:")
for m in [5, 7, 8, 9.0667, 10, 11, 13]:
    pred = y.mean() + m * (x - x.mean())
    print(f"  meyl {m:7.4f} → SSR {((y - pred) ** 2).sum():8.1f}")

r = stats.linregress(x, y)
print(f"\nscipy.stats.linregress: meyl {r.slope:.4f}, kəsişmə {r.intercept:.4f}, R² {r.rvalue ** 2:.4f}, p {r.pvalue:.2e}")
