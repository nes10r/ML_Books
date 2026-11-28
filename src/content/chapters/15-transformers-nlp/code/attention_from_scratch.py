"""Transformerin əsas blokları sıfırdan: miqyaslanmış skalyar hasil diqqəti, maskalar, çoxbaşlı diqqət, mövqe kodlaşdırması."""
import math

import torch
import torch.nn as nn
import torch.nn.functional as F

torch.manual_seed(0)


def attention(Q, K, V, mask=None):
    """softmax(QKᵀ / √d_k) V; mask: True olan mövqelərə diqqət qadağandır."""
    scores = Q @ K.transpose(-2, -1) / math.sqrt(Q.shape[-1])
    if mask is not None:
        scores = scores.masked_fill(mask, float("-inf"))
    weights = F.softmax(scores, dim=-1)
    return weights @ V, weights


X = torch.randn(1, 4, 8)                                   # 4 token, hər biri 8 ölçülü
out, w = attention(X, X, X)
ref = F.scaled_dot_product_attention(X, X, X)
print("Öz implementasiyamız F.scaled_dot_product_attention ilə eynidir:", torch.allclose(out, ref, atol=1e-6))
causal = torch.triu(torch.ones(4, 4, dtype=torch.bool), diagonal=1)   # diaqonaldan yuxarı: gələcək
_, w_causal = attention(X, X, X, causal)
print("Səbəbli maska ilə diqqət çəkiləri (sətir = sorğu, sütun = açar):\n", w_causal[0].round(decimals=2))


class MultiHeadAttention(nn.Module):
    def __init__(self, d_model, n_heads):
        super().__init__()
        self.h, self.d_k = n_heads, d_model // n_heads
        self.W_q, self.W_k, self.W_v = (nn.Linear(d_model, d_model) for _ in range(3))
        self.W_o = nn.Linear(d_model, d_model)

    def forward(self, x, mask=None):
        N, T, _ = x.shape
        split = lambda t: t.view(N, T, self.h, self.d_k).transpose(1, 2)     # (N, başlar, T, d_k)
        out, _ = attention(split(self.W_q(x)), split(self.W_k(x)), split(self.W_v(x)), mask)
        return self.W_o(out.transpose(1, 2).reshape(N, T, -1))               # başları birləşdirib proyeksiya


d_model, heads = 16, 4
mine = MultiHeadAttention(d_model, heads)
torch_mha = nn.MultiheadAttention(d_model, heads, batch_first=True)
with torch.no_grad():                                                         # eyni çəkiləri köçürürük
    torch_mha.in_proj_weight.copy_(torch.cat([mine.W_q.weight, mine.W_k.weight, mine.W_v.weight]))
    torch_mha.in_proj_bias.copy_(torch.cat([mine.W_q.bias, mine.W_k.bias, mine.W_v.bias]))
    torch_mha.out_proj.weight.copy_(mine.W_o.weight)
    torch_mha.out_proj.bias.copy_(mine.W_o.bias)
x = torch.randn(2, 5, d_model)
print("\nÇoxbaşlı diqqət: nn.MultiheadAttention ilə eyni nəticə:", torch.allclose(mine(x), torch_mha(x, x, x)[0], atol=1e-5),
      f"| parametr = {sum(p.numel() for p in mine.parameters())} (4 × (16·16 + 16))")


def positional_encoding(max_len, d):
    pos = torch.arange(max_len)[:, None]
    i = torch.arange(0, d, 2)
    angle = pos / 10000 ** (i / d)
    pe = torch.zeros(max_len, d)
    pe[:, 0::2], pe[:, 1::2] = torch.sin(angle), torch.cos(angle)
    return pe


pe = positional_encoding(100, 64)
sims = [round((pe[30] @ pe[30 + k]).item() / 32, 3) for k in (0, 1, 2, 5, 10, 30)]
print("\nSinusoidal mövqe kodları: 30-cu mövqe ilə 30+k mövqelərinin oxşarlığı, k = 0, 1, 2, 5, 10, 30:", sims)
print("Eyni məsafə fərqli yerdə: oxşarlıq(10, 15) =", round((pe[10] @ pe[15]).item() / 32, 3),
      "| oxşarlıq(60, 65) =", round((pe[60] @ pe[65]).item() / 32, 3), "(yalnız məsafədən asılıdır)")

layer = nn.TransformerEncoderLayer(d_model=512, nhead=8, dim_feedforward=2048, batch_first=True)
n = sum(p.numel() for p in layer.parameters())
print(f"\nOrijinal transformerin bir kodlayıcı qatı (d=512, 8 baş, FFN=2048): {n:,} parametr "
      f"(diqqət {4 * (512 * 512 + 512):,} + FFN {512 * 2048 + 2048 + 2048 * 512 + 512:,} + 2 LayerNorm {4 * 512:,})")
