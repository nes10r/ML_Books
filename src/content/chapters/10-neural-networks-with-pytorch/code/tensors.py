"""PyTorch tensorları: yaratma, tiplər, indeksləmə, yayımlama (broadcasting) və NumPy ilə əlaqə."""
import numpy as np
import torch

X = torch.tensor([[1.0, 4.0, 7.0], [2.0, 3.0, 6.0]])
print("X =", X)
print(f"forma = {tuple(X.shape)}, tip = {X.dtype}, cihaz = {X.device}")
print("X[:, 1] =", X[:, 1], "| X.T forması =", tuple(X.T.shape))
print("X @ X.T =\n", X @ X.T)
print("sütun ortaları =", X.mean(dim=0), "| sətir cəmləri =", X.sum(dim=1))

# Yayımlama: (2, 3) + (3,) → hər sətrə eyni vektor əlavə olunur; (2, 1) isə hər sütuna
print("\nX + [10, 20, 30] =\n", X + torch.tensor([10.0, 20.0, 30.0]))
print("X − sətir ortaları =\n", X - X.mean(dim=1, keepdim=True))
try:
    X + torch.ones(2)
except RuntimeError as e:
    print("(2, 3) + (2,) → xəta:", str(e).split(" at ")[0][:70])

# Tiplər: tam ədəd + kəsr → kəsr; standart kəsr tipi float32
print("\ntorch.tensor([1, 2]).dtype =", torch.tensor([1, 2]).dtype,
      "| + 0.5 →", (torch.tensor([1, 2]) + 0.5).dtype)

# NumPy ilə yaddaşı bölüşmək: from_numpy/numpy() surət çıxarmır
a = np.array([1.0, 2.0, 3.0])
t = torch.from_numpy(a)
a[0] = 100.0
print("NumPy massivini dəyişdik → tensor:", t, "| tip:", t.dtype)
print("torch.tensor(a) isə surətdir:", torch.tensor(a).dtype, "→ adətən .float() ilə float32-yə çeviririk")

device = "cuda" if torch.cuda.is_available() else ("mps" if torch.backends.mps.is_available() else "cpu")
print(f"\nİstifadə olunan cihaz: {device}")
Y = torch.randn(3, 3, generator=torch.Generator().manual_seed(42)).to(device)
print("Y cihazı =", Y.device, "| (Y @ Y).shape =", tuple((Y @ Y).shape))
