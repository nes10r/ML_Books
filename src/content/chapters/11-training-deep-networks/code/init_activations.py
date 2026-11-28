"""Qradiyentlərin yoxa çıxması: başlanğıc çəkilər və aktivasiya funksiyalarının təsiri."""
import torch
import torch.nn as nn
import torch.nn.functional as F
from torch.utils.data import DataLoader, TensorDataset

from digits_data import accuracy, load

torch.manual_seed(42)
DEPTH, WIDTH = 20, 100
X = torch.randn(512, WIDTH)


def deep_net(act, init):
    layers = []
    for _ in range(DEPTH):
        lin = nn.Linear(WIDTH, WIDTH)
        nn.init.zeros_(lin.bias)
        if init == "normal(0, 1)":
            nn.init.normal_(lin.weight, 0, 1)
        elif init == "Glorot":
            nn.init.xavier_normal_(lin.weight)
        elif init == "He":
            nn.init.kaiming_normal_(lin.weight, nonlinearity="relu")
        elif init == "LeCun":
            nn.init.normal_(lin.weight, 0, (1 / WIDTH) ** 0.5)
        layers += [lin, act()]
    return nn.Sequential(*layers)


print(f"{DEPTH} qatlı şəbəkə ({WIDTH} neyron), təsadüfi giriş: aktivasiyaların std-si və qradiyent normaları")
print(f"{'kombinasiya':<24}{'std (1-ci qat)':>15}{'std (son qat)':>15}{'‖∇W‖ 1-ci qat':>15}{'‖∇W‖ son qat':>14}")
for name, act, init in [("sigmoid + N(0, 1)", nn.Sigmoid, "normal(0, 1)"), ("sigmoid + Glorot", nn.Sigmoid, "Glorot"),
                        ("tanh + Glorot", nn.Tanh, "Glorot"), ("ReLU + normal(0, 1)", nn.ReLU, "normal(0, 1)"),
                        ("ReLU + He", nn.ReLU, "He"), ("SELU + LeCun", nn.SELU, "LeCun")]:
    torch.manual_seed(0)
    net = deep_net(act, init)
    acts = []
    h = X
    for layer in net:
        h = layer(h)
        if not isinstance(layer, nn.Linear):
            acts.append(h.std().item())
    out = net(X)
    out.pow(2).mean().backward()
    linears = [m for m in net if isinstance(m, nn.Linear)]
    g_first, g_last = linears[0].weight.grad.norm().item(), linears[-1].weight.grad.norm().item()
    print(f"{name:<24}{acts[0]:>15.3g}{acts[-1]:>15.3g}{g_first:>15.3g}{g_last:>14.3g}")

z = torch.tensor([-3.0, -1.0, 0.0, 1.0, 3.0])
print("\nz           =", z.tolist())
for nm, f in [("Leaky ReLU", lambda t: F.leaky_relu(t, 0.2)), ("ELU", F.elu), ("SELU", F.selu), ("GELU", F.gelu), ("Swish (SiLU)", F.silu)]:
    print(f"{nm:<12}=", [round(v, 3) for v in f(z).tolist()])

# Real təlim: 10 qatlı dərin şəbəkə, rəqəmlər, 15 dövr, SGD
X_tr, X_te, y_tr, y_te = load()
print("\n10 gizli qat × 64 neyron, rəqəmlər, SGD (η = 0.05), 15 dövr:")
for name, act, init in [("sigmoid + N(0, 1)", nn.Sigmoid, "normal(0, 1)"), ("sigmoid + Glorot", nn.Sigmoid, "Glorot"),
                        ("ReLU + He", nn.ReLU, "He"), ("SELU + LeCun", nn.SELU, "LeCun")]:
    torch.manual_seed(1)
    layers, n_in = [], 64
    for _ in range(10):
        lin = nn.Linear(n_in, 64)
        {"normal(0, 1)": lambda w: nn.init.normal_(w, 0, 1), "Glorot": nn.init.xavier_normal_,
         "He": lambda w: nn.init.kaiming_normal_(w, nonlinearity="relu"),
         "LeCun": lambda w: nn.init.normal_(w, 0, (1 / n_in) ** 0.5)}[init](lin.weight)
        layers += [lin, act()]
        n_in = 64
    model = nn.Sequential(*layers, nn.Linear(64, 10))
    opt = torch.optim.SGD(model.parameters(), lr=0.05)
    for _ in range(15):
        model.train()
        for xb, yb in DataLoader(TensorDataset(X_tr, y_tr), batch_size=32, shuffle=True):
            loss = F.cross_entropy(model(xb), yb)
            loss.backward()
            opt.step()
            opt.zero_grad()
    print(f"  {name:<20}: test dəqiqliyi = {accuracy(model, X_te, y_te):.3f}")
