"""CNN arxitekturaları: qalıq bloku, ResNet-34-ün quruluşu, depthwise ayrıla bilən konvolyusiya və SE bloku."""
import torch
import torch.nn as nn
import torchvision

count = lambda m: sum(p.numel() for p in m.parameters())


class ResidualUnit(nn.Module):
    """İki 3×3 konvolyusiya + qısa yol (skip connection): çıxış = F(x) + x."""

    def __init__(self, c_in, c_out, stride=1):
        super().__init__()
        self.main = nn.Sequential(
            nn.Conv2d(c_in, c_out, 3, stride, 1, bias=False), nn.BatchNorm2d(c_out), nn.ReLU(),
            nn.Conv2d(c_out, c_out, 3, 1, 1, bias=False), nn.BatchNorm2d(c_out))
        self.skip = nn.Identity() if stride == 1 and c_in == c_out else nn.Sequential(
            nn.Conv2d(c_in, c_out, 1, stride, bias=False), nn.BatchNorm2d(c_out))

    def forward(self, x):
        return torch.relu(self.main(x) + self.skip(x))


def resnet34(n_classes=1000):
    layers = [nn.Conv2d(3, 64, 7, 2, 3, bias=False), nn.BatchNorm2d(64), nn.ReLU(), nn.MaxPool2d(3, 2, 1)]
    c_prev = 64
    for c, n in [(64, 3), (128, 4), (256, 6), (512, 3)]:
        for i in range(n):
            layers.append(ResidualUnit(c_prev, c, stride=2 if i == 0 and c != 64 else 1))
            c_prev = c
    layers += [nn.AdaptiveAvgPool2d(1), nn.Flatten(), nn.Linear(512, n_classes)]
    return nn.Sequential(*layers)


model = resnet34()
x = torch.randn(1, 3, 224, 224)
print(f"Öz ResNet-34: {count(model):,} parametr, çıxış {tuple(model(x).shape)}")
print(f"torchvision resnet34 (çəkisiz): {count(torchvision.models.resnet34(weights=None)):,} parametr")
h = x
for i, layer in enumerate(model[:4]):
    h = layer(h)
print("Giriş blokundan sonra forma:", tuple(h.shape), "(224 → 56: addım 2 + maks-pooling 2)")

print("\nTorchVision modelləri (weights=None — yükləmə tələb etmir):")
for name in ["resnet18", "resnet50", "mobilenet_v3_small", "efficientnet_b0", "convnext_tiny"]:
    print(f"  {name:<20}: {count(getattr(torchvision.models, name)(weights=None)) / 1e6:6.1f} M parametr")

c_in, c_out = 128, 256
regular = nn.Conv2d(c_in, c_out, 3, padding=1, bias=False)
separable = nn.Sequential(nn.Conv2d(c_in, c_in, 3, padding=1, groups=c_in, bias=False),   # depthwise
                          nn.Conv2d(c_in, c_out, 1, bias=False))                           # pointwise
print(f"\n3×3 konvolyusiya {c_in}→{c_out}: adi = {count(regular):,}, depthwise ayrıla bilən = {count(separable):,} "
      f"({count(regular) / count(separable):.1f} dəfə az)")


class SEBlock(nn.Module):
    """Squeeze-and-Excitation: kanalların əhəmiyyətini öyrənib xəritələri yenidən çəkiləndirir."""

    def __init__(self, c, r=16):
        super().__init__()
        self.net = nn.Sequential(nn.AdaptiveAvgPool2d(1), nn.Flatten(), nn.Linear(c, c // r), nn.ReLU(),
                                 nn.Linear(c // r, c), nn.Sigmoid())

    def forward(self, x):
        return x * self.net(x)[:, :, None, None]


se = SEBlock(256)
print(f"SE bloku (256 kanal, r=16): {count(se):,} parametr, forma dəyişmir: {tuple(se(torch.randn(2, 256, 14, 14)).shape)}")
