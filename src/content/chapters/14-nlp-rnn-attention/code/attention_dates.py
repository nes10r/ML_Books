"""Diqqət mexanizmli kodlayıcı–dekodlayıcı (Luong üslubu): dəqiqlik, giriş uzunluğuna görə nəticə və diqqət matrisi.

python attention_dates.py --export  →  platformanın demosu üçün diqqət matrislərini JSON faylına yazır."""
import json
import sys
from pathlib import Path

import torch
import torch.nn as nn
import torch.nn.functional as F

from dates_data import IN_CHARS, OUT_CHARS, PAD, SOS, decode, encode_batch, exact_match, make, train_seq2seq


class AttnSeq2Seq(nn.Module):
    def __init__(self, hidden=128):
        super().__init__()
        self.src_embed = nn.Embedding(len(IN_CHARS) + 1, 32, padding_idx=0)
        self.encoder = nn.GRU(32, hidden, batch_first=True, bidirectional=True)
        self.bridge = nn.Linear(2 * hidden, hidden)
        self.tgt_embed = nn.Embedding(len(OUT_CHARS) + 3, 32, padding_idx=0)
        self.decoder = nn.GRU(32, hidden, batch_first=True)
        self.W = nn.Linear(hidden, 2 * hidden, bias=False)              # “general” bal funksiyası: zᵀ W e
        self.out = nn.Linear(hidden + 2 * hidden, len(OUT_CHARS) + 3)

    def encode(self, src, lengths):
        packed = nn.utils.rnn.pack_padded_sequence(self.src_embed(src), lengths, batch_first=True, enforce_sorted=False)
        enc, h = self.encoder(packed)
        enc, _ = nn.utils.rnn.pad_packed_sequence(enc, batch_first=True, total_length=src.shape[1])
        h0 = torch.tanh(self.bridge(torch.cat([h[0], h[1]], dim=1)))[None]
        return enc, h0, src != PAD                                      # bütün addımların çıxışları saxlanılır

    def attend(self, z, enc, mask):
        scores = self.W(z) @ enc.transpose(1, 2)                         # (N, T_çıxış, T_giriş)
        scores = scores.masked_fill(~mask[:, None, :], float("-inf"))   # doldurma mövqelərinə diqqət yoxdur
        alpha = F.softmax(scores, dim=-1)                               # diqqət çəkiləri: hər sətrin cəmi 1
        return alpha @ enc, alpha                                       # kontekst vektorları

    def forward(self, src, lengths, tgt_in, return_attention=False):
        enc, h0, mask = self.encode(src, lengths)
        z, _ = self.decoder(self.tgt_embed(tgt_in), h0)
        ctx, alpha = self.attend(z, enc, mask)
        logits = self.out(torch.cat([z, ctx], dim=-1))
        return (logits, alpha) if return_attention else logits


def greedy(model, src, lengths, max_len=11, with_attention=False):
    enc, h, mask = model.encode(src, lengths)
    token = torch.full((len(src), 1), SOS)
    outs, alphas = [], []
    for _ in range(max_len):
        z, h = model.decoder(model.tgt_embed(token), h)
        ctx, alpha = model.attend(z, enc, mask)
        token = model.out(torch.cat([z, ctx], dim=-1))[:, -1].argmax(-1, keepdim=True)
        outs.append(token)
        alphas.append(alpha[:, 0])
    preds = [decode(row) for row in torch.cat(outs, 1)]
    return (preds, torch.stack(alphas, 1)) if with_attention else preds


train, test = make(12000, seed=1), make(1000, seed=2)
torch.manual_seed(0)
model = train_seq2seq(AttnSeq2Seq(), train, epochs=10)
print(f"Diqqətli kodlayıcı–dekodlayıcı ({sum(p.numel() for p in model.parameters()):,} parametr): "
      f"tam uyğunluq = {exact_match(model, test, greedy):.3f} (diqqətsiz model: 0.362)")

long_ = [p for p in test if len(p[0]) >= 40]
short = [p for p in test if len(p[0]) < 30]
print(f"  uzun girişlər (≥ 40 simvol, {len(long_)}): {exact_match(model, long_, greedy):.3f}; "
      f"qısa girişlər (< 30 simvol, {len(short)}): {exact_match(model, short, greedy):.3f}")

examples = ["on beş mart iki min iyirmi dörd", "iyirmi səkkiz may min doqquz yüz on səkkiz", "bir yanvar iki min"]
src, L, _ = encode_batch([(s, "0000-00-00") for s in examples])
model.eval()
with torch.no_grad():
    preds, alpha = greedy(model, src, L, with_attention=True)
s, p = examples[0], preds[0]
print(f"\n“{s}” → {p}")
print("Hər çıxış simvolu üçün ən çox diqqət yetirilən giriş hissəsi:")
for j, ch in enumerate(p):
    a = alpha[0, j, :len(s)]
    top = a.argmax().item()
    lo, hi = max(0, top - 3), min(len(s), top + 4)
    print(f"  '{ch}' ← …{s[lo:hi]}… (çəki {a[top]:.2f})")

if "--export" in sys.argv:
    out = Path(__file__).resolve().parents[4] / "lib" / "data" / "date-attention.json"
    payload = [{"input": s, "output": p, "attention": [[round(float(v), 3) for v in alpha[i, j, :len(s)]] for j in range(len(p))]}
               for i, (s, p) in enumerate(zip(examples, preds))]
    out.write_text(json.dumps(payload, ensure_ascii=False), encoding="utf-8")
    print(f"\nDiqqət matrisləri yazıldı: {out.name}")
