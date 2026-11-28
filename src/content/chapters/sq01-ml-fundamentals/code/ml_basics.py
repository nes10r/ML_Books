"""Proqnoz və təsnifat: eyni məlumat, iki fərqli sual."""
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.tree import DecisionTreeClassifier

hours = np.array([0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0])
score = np.array([35, 48, 42, 55, 50, 66, 58, 71, 74, 79])
X = hours.reshape(-1, 1)  # scikit-learn xüsusiyyətləri sütun kimi gözləyir

# 1) Proqnoz (reqressiya): cavab ədəddir
reg = LinearRegression().fit(X, score)
print(f"Öyrənilmiş xətt: bal = {reg.intercept_:.2f} + {reg.coef_[0]:.2f} × saat")
for h in [1.2, 3.8, 6.0]:
    print(f"  {h:.1f} saat → proqnoz {reg.predict([[h]])[0]:.1f} bal")

# 2) Təsnifat: cavab kateqoriyadır (keçdi / kəsildi)
passed = (score >= 60).astype(int)
clf = DecisionTreeClassifier(max_depth=1, random_state=0).fit(X, passed)
t = clf.tree_.threshold[0]
print(f"\nÖyrənilmiş qayda: saat > {t:.2f} → keçər")
print("Təlim məlumatında düzgün:", (clf.predict(X) == passed).sum(), "/", len(passed))
for h in [1.2, 3.8]:
    print(f"  {h:.1f} saat → {'keçər' if clf.predict([[h]])[0] else 'keçməz'}")
