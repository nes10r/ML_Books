"""Yaddaş və hesablama büdcəsi: parametrlər, Adam ilə təlim, FLOP-lar və ədəd formatları (fp32, fp16, bf16)."""
import torch

GB = 1024 ** 3
print("Modelin çəkiləri üçün yaddaş (yalnız proqnoz):")
print(f"{'parametr':>10} {'fp32':>8} {'bf16':>8} {'int8':>8} {'int4':>8}")
for n in (125e6, 1e9, 7e9, 70e9):
    print(f"{n / 1e9:>9.3g}B " + " ".join(f"{n * b / GB:>7.1f}G" for b in (4, 2, 1, 0.5)))

n = 7e9
# qarışıq dəqiqlikli Adam: bf16 çəkilər (2) + bf16 qradiyentlər (2) + fp32 əsas çəkilər (4) + Adam m və v (4 + 4) = 16 bayt
print(f"\n7B modelin təlimi (qarışıq dəqiqlik + Adam, aktivasiyalarsız): {n * 16 / GB:.0f} GB")
tokens = 2e12
print(f"Təlimin hesablaması ≈ 6·N·D = 6 · 7e9 · 2e12 = {6 * n * tokens:.1e} FLOP "
      f"→ 1000 TFLOP/s sürətlə (40% səmərə) {6 * n * tokens / (1e15 * 0.4) / 86400:.0f} GPU-gün")

print("\nƏdəd formatları:")
for name, dt in [("float32", torch.float32), ("float16", torch.float16), ("bfloat16", torch.bfloat16)]:
    fi = torch.finfo(dt)
    print(f"  {name:<9}: bit = {fi.bits}, maks = {fi.max:.3g}, ən kiçik normal = {fi.tiny:.3g}, eps (1-dən sonrakı addım) = {fi.eps:.3g}")

x = torch.tensor([70000.0, 3.14159265, 1e-8])
print("\n70000, π, 1e-8 →", "fp16:", x.half().tolist(), "| bf16:", [round(v, 6) for v in x.bfloat16().float().tolist()])

# fp16-da kiçik qradiyentlər sıfıra “düşür” — itkinin miqyaslanması bunu düzəldir
grad = torch.tensor([3e-8, 1e-5, 2e-3])
print("Kiçik qradiyentlər fp16-da:", grad.half().float().tolist())
scale = 2 ** 16
print(f"İtki {scale} dəfə miqyaslananda: {((grad * scale).half().float() / scale).tolist()} (geri bölündükdən sonra)")

acc16, acc32 = torch.tensor(0.0, dtype=torch.bfloat16), torch.tensor(0.0)
for _ in range(1000):                                   # ardıcıl toplama: hər addımda nəticə həmin formata yuvarlaqlaşdırılır
    acc16 = acc16 + torch.tensor(0.1, dtype=torch.bfloat16)
    acc32 = acc32 + 0.1
print(f"\n0.1-i 1000 dəfə toplamaq: fp32 akkumulyator = {acc32.item():.4f}, bf16 akkumulyator = {acc16.item():.1f} "
      f"(addım 0.1 cari cəmin eps-indən kiçik olanda toplama “dayanır”)")
