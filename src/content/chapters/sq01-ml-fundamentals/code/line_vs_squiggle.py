"""Təlim və test məlumatı ilə modelləri müqayisə etmək."""
import numpy as np

x = np.array([0.4, 0.7, 1.8, 2.3, 2.4, 2.7, 2.9, 3.2, 3.2, 4.5, 4.7, 5.1,
              5.6, 6.1, 6.2, 6.2, 7.7, 7.8, 7.9, 8.1, 8.6, 8.8, 9.7, 9.8])
y = np.array([1.45, 1.6, 1.56, 2.52, 2.75, 2.94, 2.45, 2.93, 2.76, 3.2, 3.9, 3.33,
              3.69, 4.09, 3.59, 3.76, 3.99, 3.98, 3.54, 4.01, 4.49, 3.49, 4.37, 4.12])
train = np.arange(len(x)) % 2 == 0          # cüt indekslər — təlim, təklər — test
t = (x - 5) / 5                              # x-i [-1, 1] aralığına gətiririk (ədədi sabitlik)

def ssr(obs, pred):
    return ((obs - pred) ** 2).sum()

print("dərəcə | təlim SSR | test SSR")
for d in [1, 2, 3, 5, 8, 11]:
    coef = np.polyfit(t[train], y[train], d)
    pred = np.polyval(coef, t)
    print(f"{d:>6} | {ssr(y[train], pred[train]):9.3f} | {ssr(y[~train], pred[~train]):8.3f}")
