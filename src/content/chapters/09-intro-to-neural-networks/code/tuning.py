"""Hiperparametrlər: öyrənmə sürəti, gizli qatlar və təsadüfi axtarış."""
import warnings

import numpy as np
from scipy.stats import loguniform
from sklearn.datasets import load_digits
from sklearn.exceptions import ConvergenceWarning
from sklearn.model_selection import RandomizedSearchCV, train_test_split
from sklearn.neural_network import MLPClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

warnings.filterwarnings("ignore", category=ConvergenceWarning)
X, y = load_digits(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, stratify=y, random_state=42)

print("Öyrənmə sürəti (SGD, 30 dövr):")
for lr in (1e-4, 1e-3, 1e-2, 1e-1, 1.0, 5.0):
    clf = make_pipeline(StandardScaler(), MLPClassifier(hidden_layer_sizes=(64,), solver="sgd", momentum=0,
                                                        learning_rate_init=lr, max_iter=30, random_state=42))
    clf.fit(X_train, y_train)
    loss = clf[-1].loss_
    shown = f"{loss:8.3f}" if np.isfinite(loss) and loss < 1e3 else " dağıldı"
    print(f"  η = {lr:<6g}: son təlim itkisi = {shown}, test dəqiqliyi = {clf.score(X_test, y_test):.3f}")

print("\nGizli qatların quruluşu (Adam):")
for hidden in [(128,), (64, 64), (40, 40, 40)]:
    clf = make_pipeline(StandardScaler(), MLPClassifier(hidden_layer_sizes=hidden, max_iter=300, random_state=42))
    clf.fit(X_train, y_train)
    n_params = sum(w.size for w in clf[-1].coefs_) + sum(b.size for b in clf[-1].intercepts_)
    print(f"  {str(hidden):<13}: parametr = {n_params:5d}, test dəqiqliyi = {clf.score(X_test, y_test):.3f}")

search = RandomizedSearchCV(
    make_pipeline(StandardScaler(), MLPClassifier(max_iter=300, random_state=42)),
    {
        "mlpclassifier__hidden_layer_sizes": [(32,), (64,), (128,), (64, 64), (128, 64)],
        "mlpclassifier__alpha": loguniform(1e-5, 1e-1),
        "mlpclassifier__learning_rate_init": loguniform(1e-4, 1e-2),
        "mlpclassifier__batch_size": [32, 64, 200],
    },
    n_iter=15, cv=3, random_state=42, n_jobs=-1,
)
search.fit(X_train, y_train)
best = {k.split("__")[1]: (round(float(v), 5) if isinstance(v, float) else v) for k, v in search.best_params_.items()}
print(f"\nTəsadüfi axtarış (15 namizəd × 3 qat): ən yaxşı CV = {search.best_score_:.3f}")
print(f"  parametrlər = {best}")
print(f"  test dəqiqliyi = {search.score(X_test, y_test):.3f}")
