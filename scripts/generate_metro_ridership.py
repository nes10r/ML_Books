""""Bakı metrosu: gündəlik sərnişinlər" sintetik zaman sırasının generatoru.

Platforma üçün orijinal, deterministik (seed) məlumat dəsti yaradır:
    python scripts/generate_metro_ridership.py
Nəticə: public/data/baku-metro-ridership.csv

Məlumat real statistikadan götürülməyib. Sıra zaman sıralarının tipik
komponentlərini nümayiş etdirmək üçün qurulub: trend, həftəlik və illik
mövsümilik, bayram günləri, temperaturun kiçik təsiri və avtokorrelyasiyalı küy.
"""
from pathlib import Path

import numpy as np
import pandas as pd

SEED = 2026
OUT = Path(__file__).resolve().parents[1] / "public" / "data" / "baku-metro-ridership.csv"
rng = np.random.default_rng(SEED)

dates = pd.date_range("2021-01-01", "2024-12-31", freq="D")
n = len(dates)
t = np.arange(n)
doy = dates.dayofyear.to_numpy()

# Bayramlar (sabit tarixli qeyri-iş günləri) — sərnişin sayı kəskin azalır
HOLIDAYS = {(1, 1), (1, 2), (3, 8), (3, 20), (3, 21), (3, 22), (3, 23), (3, 24), (5, 9), (5, 28),
            (6, 15), (6, 26), (11, 8), (11, 9), (12, 31)}
holiday = np.array([(d.month, d.day) in HOLIDAYS for d in dates], dtype=int)

temperature = 15 + 11 * np.sin(2 * np.pi * (doy - 110) / 365.25) + rng.normal(0, 3, n)

weekly = np.array([1.00, 1.01, 1.01, 1.00, 0.98, 0.80, 0.63])[dates.dayofweek.to_numpy()]
yearly = 1 + 0.05 * np.cos(2 * np.pi * (doy - 15) / 365.25) - 0.07 * np.exp(-((doy - 215) / 22) ** 2)  # yay boşalması
trend = 470 + 0.022 * t                                                                                  # ~8 min/il artım
heat = 1 - 0.006 * np.clip(temperature - 30, 0, None)                                                     # çox isti günlər

noise = np.zeros(n)
for i in range(1, n):                                                                                     # AR(1) küy
    noise[i] = 0.6 * noise[i - 1] + rng.normal(0, 0.025)

riders = trend * weekly * yearly * heat * np.where(holiday == 1, 0.58, 1.0) * (1 + noise)
df = pd.DataFrame({
    "tarix": dates.strftime("%Y-%m-%d"),
    "sernisin": np.round(riders, 1),
    "bayram": holiday,
    "temperatur": np.round(temperature, 1),
})
df.to_csv(OUT, index=False)
print(f"{OUT.name}: {len(df)} sətir, sərnişin {df.sernisin.min():.0f}–{df.sernisin.max():.0f} min")
