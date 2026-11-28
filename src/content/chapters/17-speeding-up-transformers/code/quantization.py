"""Kvantlaşdırma: absmax və sıfır nöqtəli int8, qruplarla 4 bit, aykırı qiymətlərin təsiri və öyrədilmiş modelin kvantlaşdırılması."""
import io
import warnings

import torch
import torch.nn as nn
import torch.nn.functional as F
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split

warnings.filterwarnings("ignore", category=DeprecationWarning)   # torch.ao.quantization → torchao köçü xəbərdarlığı
torch.manual_seed(0)


def absmax_quant(w, bits=8):
    qmax = 2 ** (bits - 1) - 1
    scale = w.abs().max() / qmax
    return torch.clamp((w / scale).round(), -qmax, qmax) * scale


def zeropoint_quant(w, bits=8):
    qmax = 2 ** bits - 1
    scale = (w.max() - w.min()) / qmax
    zero = (-w.min() / scale).round()
    return (torch.clamp((w / scale).round() + zero, 0, qmax) - zero) * scale


def group_quant(w, bits=4, group=64):
    flat = w.reshape(-1, group)
    return torch.stack([absmax_quant(g, bits) for g in flat]).reshape(w.shape)


W = torch.randn(256, 256) * 0.02
rel = lambda q, w: ((q - w).norm() / w.norm()).item()
print("Təsadüfi çəki matrisi (256×256), nisbi xəta ‖Ŵ − W‖ / ‖W‖:")
print(f"  int8 absmax = {rel(absmax_quant(W), W):.4f}, int8 sıfır nöqtəli = {rel(zeropoint_quant(W), W):.4f}")
print(f"  int4 bütöv matris = {rel(absmax_quant(W, 4), W):.4f}, int4 64-lük qruplarla = {rel(group_quant(W), W):.4f}")
W_out = W.clone()
W_out[0, 0] = 1.0                                   # bir aykırı qiymət (digərlərindən ~50 dəfə böyük)
print(f"Bir aykırı qiymətlə (1.0): int8 bütöv matris = {rel(absmax_quant(W_out), W_out):.4f} (10 dəfə pisləşdi), "
      f"int8 64-lük qruplarla = {rel(group_quant(W_out, 8), W_out):.4f} (aykırı qiymət yalnız öz qrupunu korlayır)")

X, y = load_digits(return_X_y=True)
X = torch.tensor(X / 16.0, dtype=torch.float32)
X_tr, X_te, y_tr, y_te = train_test_split(X, torch.tensor(y), test_size=0.25, stratify=y, random_state=42)
model = nn.Sequential(nn.Linear(64, 512), nn.ReLU(), nn.Linear(512, 512), nn.ReLU(), nn.Linear(512, 10))
opt = torch.optim.Adam(model.parameters(), lr=1e-3)
for epoch in range(30):
    perm = torch.randperm(len(X_tr))
    for i in range(0, len(X_tr), 64):
        idx = perm[i:i + 64]
        loss = F.cross_entropy(model(X_tr[idx]), y_tr[idx])
        loss.backward()
        opt.step()
        opt.zero_grad()
model.eval()
acc = lambda m: (m(X_te).argmax(1) == y_te).float().mean().item()


def size_kb(m):
    buf = io.BytesIO()
    torch.save(m.state_dict(), buf)
    return buf.getbuffer().nbytes / 1024


with torch.no_grad():
    base = acc(model)
    for bits in (8, 4, 3, 2):
        q = nn.Sequential(*[nn.Linear(l.in_features, l.out_features) if isinstance(l, nn.Linear) else l for l in model])
        q.load_state_dict(model.state_dict())
        for l in q:
            if isinstance(l, nn.Linear):
                l.weight.copy_(group_quant(l.weight, bits, group=64) if bits < 8 else absmax_quant(l.weight, 8))
        print(f"MLP çəkiləri {bits} bit ({'absmax' if bits == 8 else '64-lük qruplar'}): test = {acc(q):.3f} (fp32: {base:.3f})")
qdyn = torch.ao.quantization.quantize_dynamic(model, {nn.Linear}, dtype=torch.qint8)
with torch.no_grad():
    print(f"\nPyTorch dinamik int8 kvantlaşdırma: test = {acc(qdyn):.3f}, fayl ölçüsü {size_kb(model):.0f} KB → {size_kb(qdyn):.0f} KB")
