"""MLPClassifier: ikili, çoxsinifli (softmax) və çoxetiketli təsnifat."""
import numpy as np
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_digits(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, stratify=y, random_state=42)


def mlp():
    return make_pipeline(StandardScaler(), MLPClassifier(hidden_layer_sizes=(64,), max_iter=500, random_state=42))


# 1) İkili: “bu 5-dir?” — çıxışda bir neyron (logistik aktivasiya)
binary = mlp().fit(X_train, y_train == 5)
print(f"İkili (5 / digər): test dəqiqliyi = {binary.score(X_test, y_test == 5):.3f}, "
      f"çıxış neyronu = {binary[-1].n_outputs_}, aktivasiya = {binary[-1].out_activation_}")

# 2) Çoxsinifli: 10 çıxış neyronu + softmax
multi = mlp().fit(X_train, y_train)
proba = multi.predict_proba(X_test[:1])[0]
print(f"Çoxsinifli: test dəqiqliyi = {multi.score(X_test, y_test):.3f}, "
      f"çıxış = {multi[-1].n_outputs_}, aktivasiya = {multi[-1].out_activation_}")
print(f"  ilk şəkil (həqiqi {y_test[0]}): ehtimallar = {np.round(proba, 3)}, cəm = {proba.sum():.3f}")

# 3) Çoxetiketli: hər nümunəyə iki müstəqil etiket — “cütdür?” və “≥ 5?”
Y_train = np.c_[y_train % 2 == 0, y_train >= 5]
Y_test = np.c_[y_test % 2 == 0, y_test >= 5]
multilabel = mlp().fit(X_train, Y_train)
pred = multilabel.predict(X_test)
print(f"Çoxetiketli: çıxış = {multilabel[-1].n_outputs_}, aktivasiya = {multilabel[-1].out_activation_}, "
      f"hər etiket üzrə dəqiqlik = {np.round((pred == Y_test).mean(axis=0), 3)}")
print(f"  ilk şəkil üçün P(cüt), P(≥5) = {np.round(multilabel.predict_proba(X_test[:1])[0], 3)}")
