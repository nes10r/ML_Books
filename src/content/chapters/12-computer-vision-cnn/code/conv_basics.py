"""Konvolyusiya: əl ilə hesablama, filtrlər, addım (stride), doldurma (padding) və parametr sayı."""
import torch
import torch.nn as nn
import torch.nn.functional as F
from sklearn.datasets import load_digits

digits = load_digits()
img = torch.tensor(digits.images[0] / 16.0, dtype=torch.float32)          # 8×8 “0” rəqəmi
x = img.reshape(1, 1, 8, 8)                                                 # (N, C, H, W)

vertical = torch.tensor([[1.0, 0.0, -1.0], [1.0, 0.0, -1.0], [1.0, 0.0, -1.0]])   # şaquli kənar
horizontal = vertical.T.contiguous()                                                # üfüqi kənar


def conv2d_manual(image, kernel):
    """Klassik iki dövr: filtri şəkil üzərində sürüşdürüb elementlərin hasillərini toplayırıq."""
    kh, kw = kernel.shape
    H, W = image.shape
    out = torch.zeros(H - kh + 1, W - kw + 1)
    for i in range(out.shape[0]):
        for j in range(out.shape[1]):
            out[i, j] = (image[i:i + kh, j:j + kw] * kernel).sum()
    return out


manual = conv2d_manual(img, vertical)
torch_out = F.conv2d(x, vertical.reshape(1, 1, 3, 3))[0, 0]
print("Əl ilə və F.conv2d eynidir:", torch.allclose(manual, torch_out), "| çıxış forması:", tuple(manual.shape))
print("Şaquli kənar filtri (yuvarlaqlaşdırılmış):\n", manual.round(decimals=1))

feat_v = F.conv2d(x, vertical.reshape(1, 1, 3, 3)).abs().mean().item()
feat_h = F.conv2d(x, horizontal.reshape(1, 1, 3, 3)).abs().mean().item()
print(f"Orta |cavab|: şaquli filtr = {feat_v:.3f}, üfüqi filtr = {feat_h:.3f}")

print("\nÇıxış forması: (H + 2p − k) / s + 1")
for k, s, p in [(3, 1, 0), (3, 1, 1), (3, 2, 1), (5, 1, 2), (2, 2, 0)]:
    out = F.conv2d(x, torch.ones(1, 1, k, k), stride=s, padding=p)
    print(f"  k={k}, s={s}, p={p}: 8×8 → {out.shape[2]}×{out.shape[3]}")

conv = nn.Conv2d(in_channels=3, out_channels=32, kernel_size=3, padding=1)
dense = nn.Linear(3 * 32 * 32, 32 * 32 * 32)
print(f"\n32×32×3 şəkil → 32 xəritə: Conv2d parametri = {sum(p.numel() for p in conv.parameters()):,}, "
      f"eyni çıxışlı tam bağlı qat = {sum(p.numel() for p in dense.parameters()):,}")
print("Conv2d çəki forması (çıxış, giriş, h, w):", tuple(conv.weight.shape))
