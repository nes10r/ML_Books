"""MLPRegressor: Bakı mənzillərinin qiyməti, xətti reqressiya ilə müqayisə."""
from pathlib import Path

import numpy as np
import pandas as pd
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LinearRegression
from sklearn.metrics import root_mean_squared_error
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPRegressor
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

csv = Path(__file__).resolve().parents[5] / "public" / "data" / "baku-apartments.csv"
df = pd.read_csv(csv)
df.loc[df["sahe"] > 400, "sahe"] /= 10                     # vergülsüz yazılmış sahələr
features = ["enlik", "uzunluq", "sahe", "otaq_sayi", "mertebe", "bina_mertebe", "metro_mesafe", "kupca"]
X, y = df[features], df["qiymet"] / 1000                    # min AZN
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

lin = make_pipeline(SimpleImputer(strategy="median"), StandardScaler(), LinearRegression())
lin.fit(X_train, y_train)
print(f"Xətti reqressiya: test RMSE = {root_mean_squared_error(y_test, lin.predict(X_test)):.1f} min AZN")

mlp = make_pipeline(
    SimpleImputer(strategy="median"), StandardScaler(),
    MLPRegressor(hidden_layer_sizes=(50, 50, 50), early_stopping=True, max_iter=2000, random_state=42),
)
mlp.fit(X_train, y_train)
reg = mlp[-1]
print(f"MLP (3×50, ReLU): test RMSE = {root_mean_squared_error(y_test, mlp.predict(X_test)):.1f} min AZN")
print(f"  dövr sayı = {reg.n_iter_}, ən yaxşı validasiya R² = {reg.best_validation_score_:.3f}")
print(f"  parametr sayı = {sum(w.size for w in reg.coefs_) + sum(b.size for b in reg.intercepts_)}")

# Miqyaslamasız eyni şəbəkə: qradiyent enməsi pis şərtlənmiş məsələdə çətinlik çəkir
raw = make_pipeline(SimpleImputer(strategy="median"),
                    MLPRegressor(hidden_layer_sizes=(50, 50, 50), early_stopping=True, max_iter=2000, random_state=42))
raw.fit(X_train, y_train)
print(f"Miqyaslamasız MLP: test RMSE = {root_mean_squared_error(y_test, raw.predict(X_test)):.1f} min AZN")
print(f"\nOrta qiymət = {y_test.mean():.1f} min AZN, ilk 3 proqnoz: {np.round(mlp.predict(X_test[:3]), 1)}, "
      f"həqiqi: {y_test[:3].round(1).tolist()}")
