"""Zaman sırasının proqnozu: sadə əsas modellər, avtokorrelyasiya və SARIMA."""
import warnings

import numpy as np
from statsmodels.tsa.statespace.sarimax import SARIMAX
from statsmodels.tsa.stattools import acf

from metro_data import load, splits

warnings.filterwarnings("ignore")
df = load()
y = df["sernisin"]
train, valid, test = splits(df)
print(f"Sıra: {len(y)} gün ({y.index[0].date()} – {y.index[-1].date()}), orta = {y.mean():.1f} min sərnişin")
print(f"Həftənin günlərinə görə orta: {[round(v) for v in y.groupby(y.index.dayofweek).mean()]} (B.e. … Bazar)")
print(f"Avtokorrelyasiya: lag 1 = {acf(y, nlags=7)[1]:.2f}, lag 7 = {acf(y, nlags=7)[7]:.2f}")

period = y["2024-01-01":]                                     # qiymətləndirmə: 2024-cü ilin hər günü (1 gün qabağa)
mae = lambda pred: float(np.mean(np.abs(period.to_numpy() - pred.loc[period.index].to_numpy())))
print("\n1 gün qabağa proqnoz, 2024-cü il üzrə MAE (min sərnişin):")
print(f"  sadəlövh (dünənki qiymət):           {mae(y.shift(1)):6.2f}")
print(f"  mövsümi sadəlövh (7 gün əvvəlki):     {mae(y.shift(7)):6.2f}")
print(f"  son 4 həftənin eyni günlərinin ortası: {mae((y.shift(7) + y.shift(14) + y.shift(21) + y.shift(28)) / 4):6.2f}")

# SARIMA(1,0,1)(1,1,1)₇: parametrlər 2021–2023 üzrə öyrənilir, sonra bütün sıraya tətbiq olunur
model = SARIMAX(y[:"2023-12-31"], order=(1, 0, 1), seasonal_order=(1, 1, 1, 7))
res = model.fit(disp=False)
full = SARIMAX(y, order=(1, 0, 1), seasonal_order=(1, 1, 1, 7)).filter(res.params)
pred = full.get_prediction(start="2024-01-01").predicted_mean
print(f"  SARIMA(1,0,1)(1,1,1)₇:                {mae(pred):6.2f}")
print(f"  SARIMA parametrləri: {', '.join(f'{k}={v:.2f}' for k, v in res.params.items() if k != 'sigma2')}")
big = (period - pred).abs().sort_values(ascending=False)[:3]
print("Ən böyük SARIMA xətaları:", ", ".join(f"{d.date()} ({v:.0f})" for d, v in big.items()), "— bayramlar")
