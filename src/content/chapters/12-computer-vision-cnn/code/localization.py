"""Təsnifat + lokalizasiya (sintetik şəkillər), IoU və NMS (torchvision.ops)."""
import torch
import torch.nn as nn
import torch.nn.functional as F
from torchvision.ops import box_iou, nms

S = 32


def make_dataset(n, seed):
    """Qara fonda bir fiqur: kvadrat (0) və ya dairə (1); hədəf: sinif + qutu (x1, y1, x2, y2) / S."""
    g = torch.Generator().manual_seed(seed)
    X = torch.zeros(n, 1, S, S)
    labels = torch.randint(0, 2, (n,), generator=g)
    boxes = torch.zeros(n, 4)
    yy, xx = torch.meshgrid(torch.arange(S), torch.arange(S), indexing="ij")
    for i in range(n):
        size = int(torch.randint(8, 17, (1,), generator=g))
        x0, y0 = (int(v) for v in torch.randint(0, S - size + 1, (2,), generator=g))
        if labels[i] == 0:
            X[i, 0, y0:y0 + size, x0:x0 + size] = 1.0
        else:
            r, cx, cy = size / 2, x0 + size / 2 - 0.5, y0 + size / 2 - 0.5
            X[i, 0] = (((xx - cx) ** 2 + (yy - cy) ** 2) <= r * r).float()
        boxes[i] = torch.tensor([x0, y0, x0 + size, y0 + size]) / S
    X += 0.1 * torch.randn(X.shape, generator=g)            # küy
    return X, labels, boxes


X_tr, c_tr, b_tr = make_dataset(2000, 0)
X_te, c_te, b_te = make_dataset(400, 1)


class Localizer(nn.Module):
    def __init__(self):
        super().__init__()
        self.body = nn.Sequential(
            nn.Conv2d(1, 16, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),       # 16×16
            nn.Conv2d(16, 32, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),      # 8×8
            nn.Conv2d(32, 64, 3, padding=1), nn.ReLU(), nn.Flatten())         # 64·8·8 — yer informasiyası qorunur
        self.cls = nn.Linear(64 * 8 * 8, 2)        # təsnifat başlığı
        self.box = nn.Linear(64 * 8 * 8, 4)        # reqressiya başlığı: qutunun koordinatları

    def forward(self, x):
        h = self.body(x)
        return self.cls(h), torch.sigmoid(self.box(h))


torch.manual_seed(0)
model = Localizer()
opt = torch.optim.Adam(model.parameters(), lr=1e-3)
for epoch in range(8):
    model.train()
    perm = torch.randperm(len(X_tr))
    for i in range(0, len(X_tr), 64):
        idx = perm[i:i + 64]
        logits, box = model(X_tr[idx])
        loss = F.cross_entropy(logits, c_tr[idx]) + 5 * F.mse_loss(box, b_tr[idx])   # iki itkinin çəkili cəmi
        loss.backward()
        opt.step()
        opt.zero_grad()
model.eval()
with torch.no_grad():
    logits, box = model(X_te)
ious = box_iou(box * S, b_te * S).diagonal()
print(f"Təsnifat dəqiqliyi = {(logits.argmax(1) == c_te).float().mean():.3f}, "
      f"orta IoU = {ious.mean():.3f}, IoU ≥ 0.5 olan payı = {(ious >= 0.5).float().mean():.3f}")

# IoU və NMS: eyni obyektlər üçün bir neçə namizəd qutu
boxes = torch.tensor([[10, 10, 50, 50], [12, 8, 52, 48], [14, 14, 54, 54], [60, 60, 100, 100], [62, 58, 98, 102], [11, 52, 40, 80]], dtype=torch.float32)
scores = torch.tensor([0.90, 0.80, 0.70, 0.95, 0.60, 0.50])
print("\nIoU(qutu 0, qutu 1) =", round(box_iou(boxes[:1], boxes[1:2]).item(), 3),
      "| IoU(qutu 0, qutu 3) =", round(box_iou(boxes[:1], boxes[3:4]).item(), 3))
for thr in (0.5, 0.7, 0.85):
    print(f"NMS (IoU həddi {thr}): saxlanılan qutular = {nms(boxes, scores, thr).tolist()}")
