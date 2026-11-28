"""KV-keş, onlayn softmax (FlashAttention-ın ideyası) və qruplaşdırılmış sorğu diqqəti (GQA)."""
import math
import time

import torch
import torch.nn as nn
import torch.nn.functional as F

torch.manual_seed(0)
D, H, L, VOCAB = 128, 4, 4, 100


class Block(nn.Module):
    def __init__(self):
        super().__init__()
        self.ln1, self.ln2 = nn.LayerNorm(D), nn.LayerNorm(D)
        self.qkv, self.proj = nn.Linear(D, 3 * D), nn.Linear(D, D)
        self.ffn = nn.Sequential(nn.Linear(D, 4 * D), nn.GELU(), nn.Linear(4 * D, D))

    def forward(self, x, cache=None):
        N, T, _ = x.shape
        q, k, v = self.qkv(self.ln1(x)).split(D, dim=-1)
        q, k, v = (t.view(N, T, H, D // H).transpose(1, 2) for t in (q, k, v))
        if cache is not None:                                   # köhnə açar və qiymətləri yenidən hesablamırıq
            if cache.get("k") is not None:
                k, v = torch.cat([cache["k"], k], 2), torch.cat([cache["v"], v], 2)
            cache["k"], cache["v"] = k, v
        causal = cache is None or T > 1
        att = F.scaled_dot_product_attention(q, k, v, is_causal=causal)
        x = x + self.proj(att.transpose(1, 2).reshape(N, T, D))
        return x + self.ffn(self.ln2(x))


class TinyLM(nn.Module):
    def __init__(self):
        super().__init__()
        self.tok, self.pos = nn.Embedding(VOCAB, D), nn.Embedding(512, D)
        self.blocks = nn.ModuleList([Block() for _ in range(L)])
        self.head = nn.Linear(D, VOCAB)

    def forward(self, idx, caches=None, start=0):
        x = self.tok(idx) + self.pos(torch.arange(start, start + idx.shape[1]))
        for i, b in enumerate(self.blocks):
            x = b(x, None if caches is None else caches[i])
        return self.head(x)


model = TinyLM().eval()
prompt = torch.randint(0, VOCAB, (1, 16))


@torch.no_grad()
def generate(n, use_cache):
    idx, caches = prompt.clone(), ([{} for _ in range(L)] if use_cache else None)
    logits = model(idx, caches)                                 # “prefill”: bütün sorğu bir dəfəyə
    for _ in range(n):
        nxt = logits[:, -1].argmax(-1, keepdim=True)
        idx = torch.cat([idx, nxt], 1)
        logits = model(nxt, caches, start=idx.shape[1] - 1) if use_cache else model(idx)   # keşlə: yalnız yeni token
    return idx


for use_cache in (False, True):
    t0 = time.perf_counter()
    out = generate(200, use_cache)
    print(f"{'KV-keşlə ' if use_cache else 'Keşsiz   '}: 200 token {time.perf_counter() - t0:.2f} s")
same = torch.equal(generate(200, False), generate(200, True))
print("Hər iki üsul eyni tokenləri yaradır:", same)
n, T = 200, 216
print(f"Diqqət skorlarının sayı (bir qat, bir baş): keşsiz ≈ Σ t² = {sum(t * t for t in range(17, T + 1)):,}, keşlə ≈ Σ t = {sum(range(17, T + 1)):,}")
kv_bytes = 2 * L * T * D * 2                                    # K və V, bf16
print(f"KV-keşin ölçüsü (bu model, {T} token, bf16): {kv_bytes / 1024:.0f} KB; "
      f"7B model (32 qat, d=4096), 4096 token: {2 * 32 * 4096 * 4096 * 2 / 1024 ** 3:.1f} GB")

# Onlayn softmax: ballar bloklarla emal olunur, tam T×T matrisi heç vaxt saxlanılmır
q, K, V = torch.randn(64), torch.randn(1024, 64), torch.randn(1024, 64)
m, s, acc = -math.inf, 0.0, torch.zeros(64)
for i in range(0, 1024, 128):                                   # 128-lik bloklar
    scores = K[i:i + 128] @ q / 8
    m_new = max(m, scores.max().item())
    corr = math.exp(m - m_new) if m > -math.inf else 0.0         # köhnə cəmləri yeni maksimuma görə düzəldirik
    p = torch.exp(scores - m_new)
    s = s * corr + p.sum().item()
    acc = acc * corr + p @ V[i:i + 128]
    m = m_new
exact = F.softmax(K @ q / 8, 0) @ V
print(f"\nOnlayn (bloklarla) softmax-diqqət = adi diqqət: {torch.allclose(acc / s, exact, atol=1e-5)}")

# Qruplaşdırılmış sorğu diqqəti: 32 sorğu başı, açar/qiymət başlarının sayı azaldılır
d, heads, T = 4096, 32, 4096
for kv_heads, name in [(32, "MHA"), (8, "GQA-8"), (1, "MQA")]:
    params = d * d + 2 * d * (d // heads * kv_heads) + d * d
    cache = 2 * T * (d // heads * kv_heads) * 2 / 1024 ** 2
    print(f"{name:<6}: K/V başları = {kv_heads:2d}, diqqət parametrləri = {params / 1e6:5.1f} M, bir qatın KV-keşi ({T} token) = {cache:5.0f} MB")
