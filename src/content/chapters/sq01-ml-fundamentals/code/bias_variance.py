"""Yanlılıq və dispersiyanı simulyasiya ilə ölçmək."""
import numpy as np

rng = np.random.default_rng(0)
truth = lambda x: 1 + 3.2 * (1 - np.exp(-x / 3))
grid = np.linspace(1.0, 9.0, 60)   # kənarlarda nöqtə az olur, ona görə içəridə ölçürük

print("dərəcə | yanlılıq² | dispersiya")
for d in [1, 2, 3, 4, 5]:
    preds = []
    for _ in range(200):                       # 200 fərqli təlim dəsti
        xs = rng.uniform(0.3, 9.8, 12)
        ys = truth(xs) + rng.normal(0, 0.35, 12)
        coef = np.polyfit((xs - 5) / 5, ys, d)
        preds.append(np.polyval(coef, (grid - 5) / 5))
    preds = np.array(preds)
    avg = preds.mean(axis=0)
    bias2 = ((avg - truth(grid)) ** 2).mean()
    var = preds.var(axis=0).mean()
    print(f"{d:>6} | {bias2:9.4f} | {var:10.4f}")
