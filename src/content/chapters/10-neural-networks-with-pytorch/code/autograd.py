"""Autograd: hesablama qrafı, backward(), qradiyentlərin toplanması və no_grad."""
import torch

x = torch.tensor(5.0, requires_grad=True)
f = x ** 2 + 3 * x                         # f(x) = x² + 3x, f'(x) = 2x + 3
f.backward()
print(f"f(5) = {f.item()}, autograd f'(5) = {x.grad.item()}, analitik = {2 * 5 + 3}")
print("f.grad_fn =", type(f.grad_fn).__name__)

# Qradiyentlər TOPLANIR: sıfırlamasaq, ikinci backward birinciyə əlavə olunur
f = x ** 2 + 3 * x
f.backward()
print(f"Sıfırlamadan ikinci backward: x.grad = {x.grad.item()} (13 + 13)")
x.grad.zero_()

# Bir neçə dəyişən: z = w·x + b, L = (z − y)²
w = torch.tensor([0.5, -1.0], requires_grad=True)
b = torch.tensor(0.2, requires_grad=True)
xv, y = torch.tensor([2.0, 1.0]), torch.tensor(3.0)
L = (w @ xv + b - y) ** 2
L.backward()
print(f"\nL = {L.item():.2f}, dL/dw = {w.grad.tolist()}, dL/db = {b.grad.item():.1f}")
print("Əl ilə: dL/dw = 2(z − y)·x =", [round(2 * (w @ xv + b - y).item() * v, 2) for v in xv.tolist()])

# Qradiyent enmə autograd ilə: f(x) = (x − 3)² + 1 minimumu x = 3
x = torch.tensor(-4.0, requires_grad=True)
for step in range(1, 51):
    loss = (x - 3) ** 2 + 1
    loss.backward()
    with torch.no_grad():                  # yeniləmə qrafa yazılmamalıdır
        x -= 0.1 * x.grad
    x.grad.zero_()
    if step in (1, 10, 50):
        print(f"addım {step:2d}: x = {x.item():.4f}")

with torch.no_grad():
    z = x * 2
print("no_grad daxilində: z.requires_grad =", z.requires_grad, "| x.detach().requires_grad =", x.detach().requires_grad)
