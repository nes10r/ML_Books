"""Bu fəslin skriptləri üçün ortaq məlumat: standartlaşdırılmış 8×8 rəqəmlər (oflayn)."""
import torch
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler


def load(test_size=0.25, seed=42):
    X, y = load_digits(return_X_y=True)
    X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=test_size, stratify=y, random_state=seed)
    sc = StandardScaler().fit(X_tr)
    f = lambda a: torch.tensor(a, dtype=torch.float32)
    return f(sc.transform(X_tr)), f(sc.transform(X_te)), torch.tensor(y_tr), torch.tensor(y_te)


def accuracy(model, X, y):
    model.eval()
    with torch.no_grad():
        return (model(X).argmax(1) == y).float().mean().item()
