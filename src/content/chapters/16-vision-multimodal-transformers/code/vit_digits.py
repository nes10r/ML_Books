"""Kiçik Vision Transformer (ViT): şəkli yamaqlara bölmək, [CLS] tokeni, mövqe yerləşdirmələri; CNN ilə müqayisə."""
import torch
import torch.nn as nn
import torchvision

from digits_data import accuracy, fit, load

X_tr, X_te, y_tr, y_te = load()


class TinyViT(nn.Module):
    def __init__(self, patch=2, d=64, depth=4, heads=4, n_classes=10, img=8):
        super().__init__()
        self.n_patches = (img // patch) ** 2
        self.patch_embed = nn.Conv2d(1, d, kernel_size=patch, stride=patch)     # hər yamaq → d ölçülü vektor
        self.cls = nn.Parameter(torch.zeros(1, 1, d))                            # öyrənilən [CLS] tokeni
        self.pos = nn.Parameter(torch.randn(1, self.n_patches + 1, d) * 0.02)    # öyrənilən mövqe yerləşdirmələri
        layer = nn.TransformerEncoderLayer(d, heads, 2 * d, dropout=0.1, batch_first=True, norm_first=True, activation="gelu")
        self.encoder = nn.TransformerEncoder(layer, depth, enable_nested_tensor=False)
        self.norm = nn.LayerNorm(d)
        self.head = nn.Linear(d, n_classes)

    def forward(self, x):
        z = self.patch_embed(x).flatten(2).transpose(1, 2)                       # (N, yamaq sayı, d)
        z = torch.cat([self.cls.expand(len(x), -1, -1), z], dim=1) + self.pos
        return self.head(self.norm(self.encoder(z)[:, 0]))                       # [CLS] çıxışı → sinif


# Yamaqlara bölmə = addımı yamaq ölçüsünə bərabər konvolyusiya: unfold ilə yoxlayırıq
torch.manual_seed(0)
vit = TinyViT()
patches = nn.functional.unfold(X_tr[:1], kernel_size=2, stride=2).transpose(1, 2)   # (1, 16, 4): 16 yamaq × 4 piksel
manual = patches @ vit.patch_embed.weight.reshape(64, -1).T + vit.patch_embed.bias
print(f"8×8 şəkil → {patches.shape[1]} yamaq × {patches.shape[2]} piksel; unfold + Linear = Conv2d(k=2, s=2):",
      torch.allclose(manual, vit.patch_embed(X_tr[:1]).flatten(2).transpose(1, 2), atol=1e-6))

def make_cnn():
    return nn.Sequential(nn.Conv2d(1, 32, 3, padding=1), nn.ReLU(), nn.Conv2d(32, 64, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
                         nn.Conv2d(64, 64, 3, padding=1), nn.ReLU(), nn.AdaptiveAvgPool2d(1), nn.Flatten(), nn.Linear(64, 10))


def shift(x):                                                                      # augmentasiya: ±1 piksel sürüşmə
    s = torch.randint(-1, 2, (len(x), 2)).tolist()
    return torch.stack([torch.roll(im, shifts=(a, b), dims=(1, 2)) for im, (a, b) in zip(x, s)])


for name, make in [("CNN", make_cnn), ("ViT (yamaq 2×2)", TinyViT)]:
    for n_label, sl in [("bütün təlim (1347)", slice(None)), ("cəmi 300 şəkil", slice(0, 300))]:
        torch.manual_seed(0)
        m = fit(make(), X_tr[sl], y_tr[sl], epochs=60, lr=1e-3, weight_decay=0.05, augment=shift)
        print(f"{name:<16} {n_label:<19}: test = {accuracy(m, X_te, y_te):.3f}, parametr = {sum(p.numel() for p in m.parameters()):,}")

vit_b = torchvision.models.vit_b_16(weights=None)
print(f"\ntorchvision ViT-B/16 (çəkisiz): {sum(p.numel() for p in vit_b.parameters()) / 1e6:.1f} M parametr; "
      f"224×224 şəkil → (224/16)² = {(224 // 16) ** 2} yamaq + [CLS] = 197 token")
