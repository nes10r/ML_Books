"""Çarpaz yoxlama ilə polinomun dərəcəsini (hiperparametri) seçmək."""
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import GridSearchCV, KFold
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import PolynomialFeatures, StandardScaler

x = np.array([0.4, 0.7, 1.8, 2.3, 2.4, 2.7, 2.9, 3.2, 3.2, 4.5, 4.7, 5.1,
              5.6, 6.1, 6.2, 6.2, 7.7, 7.8, 7.9, 8.1, 8.6, 8.8, 9.7, 9.8])
y = np.array([1.45, 1.6, 1.56, 2.52, 2.75, 2.94, 2.45, 2.93, 2.76, 3.2, 3.9, 3.33,
              3.69, 4.09, 3.59, 3.76, 3.99, 3.98, 3.54, 4.01, 4.49, 3.49, 4.37, 4.12])
X = x.reshape(-1, 1)

pipe = Pipeline([("scale", StandardScaler()), ("poly", PolynomialFeatures()), ("lr", LinearRegression())])
search = GridSearchCV(pipe, {"poly__degree": list(range(1, 9))},
                      cv=KFold(5, shuffle=True, random_state=5),
                      scoring="neg_mean_squared_error", return_train_score=True)
search.fit(X, y)

print("dərəcə | təlim MSE | CV MSE")
for d, tr, te in zip(range(1, 9), -search.cv_results_["mean_train_score"], -search.cv_results_["mean_test_score"]):
    print(f"{d:>6} | {tr:9.4f} | {te:6.4f}")
print("Seçilən dərəcə:", search.best_params_["poly__degree"])
# refit=True: seçilmiş model bütün 24 nöqtədə yenidən öyrədilib
print("5 q gübrə üçün proqnoz:", round(float(search.predict([[5.0]])[0]), 2), "kq")
