"""Histoqram və ehtimal paylanmaları."""
import numpy as np
from scipy import stats

apples = np.array([138, 186, 164, 128, 151, 160, 147, 162, 149, 162, 176, 138, 154, 142, 152,
                   129, 140, 146, 166, 171, 126, 136, 162, 114, 142, 148, 173, 162, 144, 143,
                   145, 177, 142, 145, 156, 148, 146, 130, 150, 142, 171, 162, 150, 162, 144,
                   169, 150, 161, 127, 156, 120, 113, 145, 134, 153, 190, 135, 139, 154, 159])
print(f"60 alma: orta {apples.mean():.1f} q, standart kənarlaşma {apples.std(ddof=1):.1f} q")

counts, edges = np.histogram(apples, bins=np.arange(110, 200, 10))
for c, lo in zip(counts, edges[:-1]):
    print(f"{lo:.0f}–{lo + 10:.0f} q | {'█' * c} {c}")

share = ((apples >= 140) & (apples <= 160)).mean()
mu, sd = apples.mean(), apples.std(ddof=1)
print(f"\n140–160 q: məlumatda {share:.1%}, normal əyriyə görə "
      f"{stats.norm.cdf(160, mu, sd) - stats.norm.cdf(140, mu, sd):.1%}")

print("\nBinomial: 10 cəhd, p = 0.3")
for k in range(6):
    print(f"  P(X = {k}) = {stats.binom.pmf(k, 10, 0.3):.4f}")
print(f"Puasson λ = 3.5: P(X = 2) = {stats.poisson.pmf(2, 3.5):.4f}, P(X ≥ 6) = {stats.poisson.sf(5, 3.5):.4f}")
print(f"Eksponensial (orta gözləmə 10 dəq): 5 dəqiqədən az gözləmə ehtimalı {stats.expon.cdf(5, scale=10):.4f}")
