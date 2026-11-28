"""Spekulyativ dekodlama: kiçik “qaralama” modeli təklif edir, böyük model bir keçiddə yoxlayır — paylanma dəyişmir."""
import torch

torch.manual_seed(0)
V = 8
target_table = torch.softmax(torch.randn(V, V) * 2, -1)                          # “böyük” model: P(növbəti | cari)
draft_table = torch.softmax(torch.log(target_table) + torch.randn(V, V) * 0.6, -1)   # təxmini “kiçik” model
g = torch.Generator().manual_seed(1)


def speculative_step(cur, k):
    """k qaralama tokeni təklif olunur; hər biri min(1, p/q) ehtimalla qəbul edilir, rədd olunanda düzəldilmiş paylanmadan seçilir."""
    seq, qs = [], []
    c = cur
    for _ in range(k):
        q = draft_table[c]
        t = torch.multinomial(q, 1, generator=g).item()
        seq.append(t)
        qs.append(q)
        c = t
    out, c = [], cur
    for t, q in zip(seq, qs):                                      # böyük model bütün k mövqeni BİR keçiddə qiymətləndirir
        p = target_table[c]
        if torch.rand(1, generator=g).item() < min(1.0, (p[t] / q[t]).item()):
            out.append(t)
            c = t
        else:
            residual = torch.clamp(p - q, min=0)
            out.append(torch.multinomial(residual / residual.sum(), 1, generator=g).item())
            return out, len(out)                                    # sonrakı təkliflər atılır
    out.append(torch.multinomial(target_table[c], 1, generator=g).item())   # hamısı qəbul: bonus token
    return out, len(out)


for k in (1, 2, 4, 8):
    produced, calls, tokens = 0, 0, []
    while produced < 20000:
        out, n = speculative_step(tokens[-1] if tokens else 0, k)
        tokens += out
        produced += n
        calls += 1
    print(f"k = {k}: böyük modelin bir çağırışına orta hesabla {produced / calls:.2f} token")

# Paylanma yoxlaması: spekulyativ üsulla alınan keçid tezlikləri böyük modelin cədvəlinə bərabər olmalıdır
tokens = []
while len(tokens) < 200_000:
    out, _ = speculative_step(tokens[-1] if tokens else 0, 4)
    tokens += out
counts = torch.zeros(V, V)
for a, b in zip(tokens[:-1], tokens[1:]):
    counts[a, b] += 1
emp = counts / counts.sum(1, keepdim=True)
print(f"\nk = 4, {len(tokens):,} token: empirik keçid ehtimalları ilə böyük modelin cədvəli arasında maks. fərq = "
      f"{(emp - target_table).abs().max():.3f}; qaralama modelinin cədvəli ilə böyük modelinki arasında = {(draft_table - target_table).abs().max():.3f}")
