"""Səmərəli görmə transformerləri: qlobal və pəncərəli (Swin) diqqətin dəyəri, yamaqların birləşdirilməsi, DETR-də Macar uyğunlaşdırması."""
import numpy as np
import torch
import torch.nn.functional as F
from scipy.optimize import linear_sum_assignment
from torchvision.ops import generalized_box_iou

print("Diqqət matrisinin ölçüsü (skalyar hasillərin sayı), d nəzərə alınmadan:")
for side in (14, 28, 56):
    n = side * side
    window = 7 * 7
    print(f"  {side}×{side} = {n:5d} token: qlobal = {n * n:>12,}, 7×7 pəncərə = {n * window:>9,} ({n / window:.0f} dəfə az)")

x = torch.randn(1, 56, 56, 96)                                     # Swin: (N, H, W, C)
merged = torch.cat([x[:, 0::2, 0::2], x[:, 1::2, 0::2], x[:, 0::2, 1::2], x[:, 1::2, 1::2]], dim=-1)
print(f"\nYamaqların birləşdirilməsi (patch merging): {tuple(x.shape)} → {tuple(merged.shape)} → xətti qat → (1, 28, 28, 192)")
print("Swin mərhələləri: 56×56×96 → 28×28×192 → 14×14×384 → 7×7×768 (CNN kimi piramida)")

# DETR: proqnozlaşdırılan qutu dəsti ilə həqiqi qutuların bir-bir uyğunlaşdırılması (Macar alqoritmi)
gt_boxes = torch.tensor([[10.0, 10, 50, 60], [60, 20, 90, 70]])
gt_cls = torch.tensor([1, 2])
pred_boxes = torch.tensor([[58.0, 22, 92, 68], [0, 0, 20, 20], [12, 8, 48, 62], [30, 30, 40, 40]])
pred_prob = torch.tensor([[0.1, 0.1, 0.8], [0.9, 0.05, 0.05], [0.1, 0.85, 0.05], [0.6, 0.3, 0.1]])   # sinif 0 = “obyekt yoxdur”
cost = -pred_prob[:, gt_cls] + 0.01 * torch.cdist(pred_boxes, gt_boxes, p=1) - generalized_box_iou(pred_boxes, gt_boxes)
rows, cols = linear_sum_assignment(cost.numpy())
print("\nDETR uyğunlaşdırması (sorğu → həqiqi obyekt):", [(int(r), int(c)) for r, c in zip(rows, cols)])
print("Uyğun gəlməyən sorğular “obyekt yoxdur” sinfinə öyrədilir:", sorted(set(range(4)) - set(rows.tolist())), "— NMS lazım deyil")

# Perceiver: kiçik gizli massiv uzun girişə çarpaz diqqət yetirir
n_in, n_latent = 50_000, 256
print(f"\nPerceiver: {n_in:,} girişli diqqət → özünə diqqət {n_in ** 2:.1e} hasil, gizli massivlə çarpaz diqqət {n_in * n_latent:.1e} hasil")
