"""Pooling: maks/orta birləşdirmə, yerdəyişməyə qarşı dözümlülük və qlobal orta pooling."""
import torch
import torch.nn as nn
import torch.nn.functional as F

x = torch.tensor([[1.0, 3, 2, 1], [4, 6, 5, 0], [7, 2, 9, 8], [1, 0, 3, 4]]).reshape(1, 1, 4, 4)
print("Giriş:\n", x[0, 0])
print("MaxPool2d(2):\n", F.max_pool2d(x, 2)[0, 0])
print("AvgPool2d(2):\n", F.avg_pool2d(x, 2)[0, 0])

# Yerdəyişmə: 2×2 pəncərə daxilində sürüşmə maks-pooling çıxışını dəyişmir, pəncərə sərhədini keçən sürüşmə isə dəyişir
img = torch.zeros(1, 1, 8, 8)
img[0, 0, 2:6, 2] = 1.0                                  # şaquli xətt 2-ci sütunda
pool = lambda t: F.max_pool2d(t, 2)
for shift in (1, 2):
    moved = torch.roll(img, shifts=shift, dims=3)
    px = int((img != moved).sum())
    pooled = int((pool(img) != pool(moved)).sum())
    print(f"{shift} piksel sağa: dəyişən piksellər = {px:2d} / 64, dəyişən MaxPool çıxışları = {pooled} / 16")

gap = nn.AdaptiveAvgPool2d(1)
fm = torch.randn(2, 64, 7, 7)
print("\nQlobal orta pooling: (2, 64, 7, 7) →", tuple(gap(fm).shape), "→ flatten →", tuple(gap(fm).flatten(1).shape))
