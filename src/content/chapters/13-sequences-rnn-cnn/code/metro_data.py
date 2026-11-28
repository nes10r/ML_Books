"""Bu fəslin skriptləri üçün ortaq köməkçilər: metro sırasının yüklənməsi və pəncərələr."""
from pathlib import Path

import pandas as pd
import torch

CSV = Path(__file__).resolve().parents[5] / "public" / "data" / "baku-metro-ridership.csv"


def load():
    df = pd.read_csv(CSV, parse_dates=["tarix"]).set_index("tarix")
    return df


def splits(df):
    """Təlim: 2021–2023-ün yanvar–sentyabrı, validasiya: 2023-ün son rübü, test: 2024."""
    return df[:"2023-09-30"], df["2023-10-01":"2023-12-31"], df["2024-01-01":]


def windows(values, seq_len, horizon=1, start=0, stop=None):
    """(N, seq_len, F) girişlər və (N, horizon) hədəflər; values: (T, F), hədəf 0-cı sütundur.

    start/stop hədəfin ilk gününün indeks aralığını məhdudlaşdırır (sızmanın qarşısını almaq üçün)."""
    values = torch.as_tensor(values, dtype=torch.float32)
    stop = len(values) - horizon + 1 if stop is None else stop
    X, Y = [], []
    for t in range(max(seq_len, start), stop):
        X.append(values[t - seq_len:t])
        Y.append(values[t:t + horizon, 0])
    return torch.stack(X), torch.stack(Y)


def fit(model, X_tr, Y_tr, X_va, Y_va, epochs=60, lr=1e-3, batch_size=32, seed=42):
    """Adam + MSE, hər dövrdən sonra validasiya; ən yaxşı validasiya nəticəli çəkilər bərpa olunur (erkən dayandırma)."""
    import copy

    torch.manual_seed(seed)
    opt = torch.optim.Adam(model.parameters(), lr=lr)
    best, best_state, patience = float("inf"), None, 0
    for _ in range(epochs):
        model.train()
        perm = torch.randperm(len(X_tr))
        for i in range(0, len(X_tr), batch_size):
            idx = perm[i:i + batch_size]
            loss = torch.nn.functional.mse_loss(model(X_tr[idx]), Y_tr[idx])
            loss.backward()
            opt.step()
            opt.zero_grad()
        model.eval()
        with torch.no_grad():
            val = torch.nn.functional.mse_loss(model(X_va), Y_va).item()
        if val < best:
            best, best_state, patience = val, copy.deepcopy(model.state_dict()), 0
        else:
            patience += 1
            if patience >= 10:
                break
    model.load_state_dict(best_state)
    return model
