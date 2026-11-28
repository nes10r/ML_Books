"""Kodlayıcı–dekodlayıcı transformer (nn.Transformer) tarix çevirmə tapşırığında; Fəsil 14-dəki RNN modelləri ilə müqayisə."""
import math
import warnings

import torch
import torch.nn as nn

warnings.filterwarnings("ignore", category=UserWarning)   # PyTorch-un daxili xəbərdarlıqları (maska tipi, nested tensor)

from dates_data import IN_CHARS, OUT_CHARS, PAD, SOS, decode, encode_batch, exact_match, make, train_seq2seq


class PositionalEncoding(nn.Module):
    def __init__(self, d, max_len=64):
        super().__init__()
        pos = torch.arange(max_len)[:, None]
        div = torch.exp(torch.arange(0, d, 2) * (-math.log(10000.0) / d))
        pe = torch.zeros(max_len, d)
        pe[:, 0::2], pe[:, 1::2] = torch.sin(pos * div), torch.cos(pos * div)
        self.register_buffer("pe", pe)

    def forward(self, x):
        return x + self.pe[: x.shape[1]]


class DateTransformer(nn.Module):
    def __init__(self, d=64, heads=4, layers=2):
        super().__init__()
        self.d = d
        self.src_embed = nn.Embedding(len(IN_CHARS) + 1, d, padding_idx=PAD)
        self.tgt_embed = nn.Embedding(len(OUT_CHARS) + 3, d, padding_idx=PAD)
        self.pos = PositionalEncoding(d)
        self.transformer = nn.Transformer(d, heads, layers, layers, dim_feedforward=4 * d, dropout=0.1, batch_first=True)
        self.out = nn.Linear(d, len(OUT_CHARS) + 3)

    def forward(self, src, lengths, tgt_in):
        src_pad = src == PAD                                                   # doldurma maskası
        causal = self.transformer.generate_square_subsequent_mask(tgt_in.shape[1])   # dekodlayıcı gələcəyi görmür
        z = self.transformer(self.pos(self.src_embed(src) * math.sqrt(self.d)), self.pos(self.tgt_embed(tgt_in) * math.sqrt(self.d)),
                             tgt_mask=causal, src_key_padding_mask=src_pad, memory_key_padding_mask=src_pad,
                             tgt_key_padding_mask=tgt_in == PAD, tgt_is_causal=True)
        return self.out(z)


def greedy(model, src, lengths, max_len=11):
    tgt = torch.full((len(src), 1), SOS)
    for _ in range(max_len):
        nxt = model(src, lengths, tgt)[:, -1].argmax(-1, keepdim=True)        # hər addımda bütün prefiks yenidən emal olunur
        tgt = torch.cat([tgt, nxt], dim=1)
    return [decode(row[1:]) for row in tgt]


train, test = make(12000, seed=1), make(1000, seed=2)
torch.manual_seed(0)
model = train_seq2seq(DateTransformer(), train, epochs=10, lr=1e-3)
n = sum(p.numel() for p in model.parameters())
print(f"Transformer (2 kodlayıcı + 2 dekodlayıcı qatı, d = 64, 4 baş): {n:,} parametr")
print(f"  tam uyğunluq = {exact_match(model, test, greedy):.3f}  (Fəsil 14: diqqətsiz RNN 0.362, diqqətli RNN 1.000)")
model.eval()
for s, t in test[:3]:
    src, L, _ = encode_batch([(s, t)])
    with torch.no_grad():
        print(f"  “{s}” → {greedy(model, src, L)[0]} (düzgün: {t})")
