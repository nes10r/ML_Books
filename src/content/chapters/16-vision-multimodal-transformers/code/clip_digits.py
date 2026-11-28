"""CLIP tipli ikili kodlayıcı: rəqəm şəkilləri və Azərbaycan dilində təsvirlər, kontrastiv öyrətmə və sıfır-nümunəli təsnifat."""
import random

import torch
import torch.nn as nn
import torch.nn.functional as F

from digits_data import load

X_tr, X_te, y_tr, y_te = load()
NAMES = ["sıfır", "bir", "iki", "üç", "dörd", "beş", "altı", "yeddi", "səkkiz", "doqquz"]
TRAIN_TEMPLATES = ["{} rəqəmi", "əl ilə yazılmış {}", "bu {} rəqəmidir", "kağızda {} yazılıb", "{}"]
TEST_TEMPLATE = "şəkildə {} rəqəmi görünür"                     # təlimdə görünməmiş şablon
rng = random.Random(0)
vocab = {w: i + 1 for i, w in enumerate(sorted({w for t in TRAIN_TEMPLATES + [TEST_TEMPLATE] for n in NAMES for w in t.format(n).split()}))}


def encode_text(texts):
    ids = [torch.tensor([vocab[w] for w in t.split()]) for t in texts]
    return nn.utils.rnn.pad_sequence(ids, batch_first=True)


class ImageEncoder(nn.Module):
    def __init__(self, d=32):
        super().__init__()
        self.net = nn.Sequential(nn.Conv2d(1, 32, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2), nn.Conv2d(32, 64, 3, padding=1), nn.ReLU(),
                                 nn.AdaptiveAvgPool2d(1), nn.Flatten(), nn.Linear(64, d))

    def forward(self, x):
        return F.normalize(self.net(x), dim=-1)


class TextEncoder(nn.Module):
    def __init__(self, d=32):
        super().__init__()
        self.embed = nn.Embedding(len(vocab) + 1, 32, padding_idx=0)
        self.gru = nn.GRU(32, 64, batch_first=True)
        self.proj = nn.Linear(64, d)

    def forward(self, ids):
        lengths = (ids != 0).sum(1)
        packed = nn.utils.rnn.pack_padded_sequence(self.embed(ids), lengths, batch_first=True, enforce_sorted=False)
        return F.normalize(self.proj(self.gru(packed)[1][0]), dim=-1)


torch.manual_seed(0)
img_enc, txt_enc = ImageEncoder(), TextEncoder()
log_scale = nn.Parameter(torch.tensor(2.0))                                         # öyrənilən temperatur: exp(2) ≈ 7.4
opt = torch.optim.Adam([*img_enc.parameters(), *txt_enc.parameters(), log_scale], lr=2e-3)
for epoch in range(1, 31):
    perm = torch.randperm(len(X_tr))
    total, n = 0.0, 0
    for i in range(0, len(X_tr) - 63, 64):                                         # yalnız tam 64-lük paketlər
        idx = perm[i:i + 64]
        # paketdə eyni rəqəm bir neçə dəfə ola bilər — “müsbət” cütlər yalnız diaqonaldır (CLIP kimi)
        texts = [rng.choice(TRAIN_TEMPLATES).format(NAMES[int(c)]) for c in y_tr[idx]]
        logits = log_scale.exp() * img_enc(X_tr[idx]) @ txt_enc(encode_text(texts)).T
        target = torch.arange(len(idx))
        loss = (F.cross_entropy(logits, target) + F.cross_entropy(logits.T, target)) / 2   # simmetrik InfoNCE
        loss.backward()
        opt.step()
        opt.zero_grad()
        total, n = total + loss.item(), n + 1
    if epoch in (1, 10, 30):
        print(f"dövr {epoch:2d}: orta kontrastiv itki = {total / n:.3f}, temperatur miqyası = {log_scale.exp().item():.1f}")
print(f"Qeyd: 64-lük paketdə hər rəqəm orta hesabla ~6.4 dəfə olur, şəkil eyni rəqəmin təsvirlərini ayıra bilmir — itkinin minimumu təxminən ln 6.4 = {__import__('math').log(6.4):.2f}")

img_enc.eval()
txt_enc.eval()
with torch.no_grad():
    prompts = txt_enc(encode_text([TEST_TEMPLATE.format(n) for n in NAMES]))         # 10 sinif üçün mətn təsvirləri
    sims = img_enc(X_te) @ prompts.T
    zero_shot = (sims.argmax(1) == y_te).float().mean().item()
    # mətn → şəkil axtarışı: hər sorğu üçün ən oxşar 5 şəkil
    top5 = sims.T.topk(5, dim=1).indices
    precision = (y_te[top5] == torch.arange(10)[:, None]).float().mean().item()
print(f"\nSıfır-nümunəli təsnifat (heç bir sinif başlığı öyrədilmədi, şablon: “{TEST_TEMPLATE}”): test = {zero_shot:.3f}")
print(f"Mətn → şəkil axtarışı: “… rəqəmi görünür” sorğuları üçün ilk 5 nəticənin dəqiqliyi = {precision:.3f}")
q = "şəkildə yeddi rəqəmi görünür"
with torch.no_grad():
    s = img_enc(X_te) @ txt_enc(encode_text([q])).T
print(f"“{q}” → ən oxşar 8 şəklin həqiqi etiketləri: {y_te[s[:, 0].topk(8).indices].tolist()}")
