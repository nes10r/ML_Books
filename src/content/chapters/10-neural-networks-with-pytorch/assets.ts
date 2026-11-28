import type { z } from "zod";
import type { codeExampleSchema, mediaAssetSchema } from "@/lib/schemas";

const dir = "chapters/10-neural-networks-with-pytorch/code";

/** Expected outputs were produced with Python 3.11, PyTorch 2.12 (CPU), scikit-learn 1.8. */
export const chapter10CodeExamples: z.input<typeof codeExampleSchema>[] = [
  {
    id: "ch10.code.tensors",
    title: "Tensorlar",
    description: "Yaratma, forma və tip, indeksləmə, matris hasili, yayımlama, NumPy ilə yaddaş bölgüsü və cihaz seçimi.",
    language: "python",
    file: `${dir}/tensors.py`,
    expectedOutput: `X = tensor([[1., 4., 7.],
        [2., 3., 6.]])
forma = (2, 3), tip = torch.float32, cihaz = cpu
X[:, 1] = tensor([4., 3.]) | X.T forması = (3, 2)
X @ X.T =
 tensor([[66., 56.],
        [56., 49.]])
sütun ortaları = tensor([1.5000, 3.5000, 6.5000]) | sətir cəmləri = tensor([12., 11.])

X + [10, 20, 30] =
 tensor([[11., 24., 37.],
        [12., 23., 36.]])
X − sətir ortaları =
 tensor([[-3.0000,  0.0000,  3.0000],
        [-1.6667, -0.6667,  2.3333]])
(2, 3) + (2,) → xəta: The size of tensor a (3) must match the size of tensor b (2)

torch.tensor([1, 2]).dtype = torch.int64 | + 0.5 → torch.float32
NumPy massivini dəyişdik → tensor: tensor([100.,   2.,   3.], dtype=torch.float64) | tip: torch.float64
torch.tensor(a) isə surətdir: torch.float64 → adətən .float() ilə float32-yə çeviririk

İstifadə olunan cihaz: cpu
Y cihazı = cpu | (Y @ Y).shape = (3, 3)`,
    chapterId: "ch10",
    lessonId: "ch10.tensors",
    libraries: ["torch", "numpy"],
  },
  {
    id: "ch10.code.autograd",
    title: "Autograd",
    description: "backward(), qradiyentlərin toplanması, çoxdəyişənli qradiyent və autograd ilə qradiyent enmə.",
    language: "python",
    file: `${dir}/autograd.py`,
    expectedOutput: `f(5) = 40.0, autograd f'(5) = 13.0, analitik = 13
f.grad_fn = AddBackward0
Sıfırlamadan ikinci backward: x.grad = 26.0 (13 + 13)

L = 7.84, dL/dw = [-11.199999809265137, -5.599999904632568], dL/db = -5.6
Əl ilə: dL/dw = 2(z − y)·x = [-11.2, -5.6]
addım  1: x = -2.6000
addım 10: x = 2.2484
addım 50: x = 2.9999
no_grad daxilində: z.requires_grad = False | x.detach().requires_grad = False`,
    chapterId: "ch10",
    lessonId: "ch10.autograd",
    libraries: ["torch"],
  },
  {
    id: "ch10.code.linreg",
    title: "Xətti reqressiya: iki yanaşma",
    description: "Bakı mənzillərində əl ilə autograd və nn.Linear + SGD; sklearn normal tənliyi ilə müqayisə.",
    language: "python",
    file: `${dir}/linear_regression.py`,
    expectedOutput: `Əl ilə (autograd): test RMSE = 44.79 min AZN, b = 161.4
nn.Linear + SGD:   test RMSE = 44.79 min AZN, son təlim MSE = 1864.7
Parametrlər: [('weight', (1, 8)), ('bias', (1,))]
sklearn LinearRegression (normal tənlik): test RMSE = 44.79 min AZN`,
    chapterId: "ch10",
    lessonId: "ch10.linear-regression",
    libraries: ["torch", "pandas", "scikit-learn"],
  },
  {
    id: "ch10.code.mlp",
    title: "MLP, DataLoader, Wide & Deep",
    description: "Mini-paket təlimi, validasiya ilə izləmə, ardıcıl MLP və xüsusi Wide & Deep modulu.",
    language: "python",
    file: `${dir}/mlp_training.py`,
    expectedOutput: `Ardıcıl MLP (5601 parametr), DataLoader: 51 paket/dövr
  dövr  1: validasiya RMSE = 180.22
  dövr 20: validasiya RMSE = 39.90
  dövr 60: validasiya RMSE = 38.45
Ardıcıl MLP: test RMSE = 38.16 min AZN

Wide & Deep (3059 parametr):
  dövr  1: validasiya RMSE = 185.56
  dövr 20: validasiya RMSE = 41.28
  dövr 60: validasiya RMSE = 39.45
Wide & Deep: test RMSE = 38.62 min AZN`,
    chapterId: "ch10",
    lessonId: "ch10.mlp",
    libraries: ["torch", "pandas", "scikit-learn"],
  },
  {
    id: "ch10.code.image",
    title: "Rəqəm təsnifatçısı",
    description: "8×8 rəqəmlər üçün MLP, sadə təsadüfi hiperparametr axtarışı, state_dict ilə saxlama və yükləmə.",
    language: "python",
    file: `${dir}/image_classifier.py`,
    expectedOutput: `Təlim (1149, 1, 8, 8), validasiya 288, test 360
Əsas model: validasiya dəqiqliyi = 0.969
İlk test şəkli (həqiqi 5): proqnoz 5, ehtimal 0.999
  sınaq 0: lr=0.0040, neyron=239, qat=2, dropout=0.33 → validasiya 0.983
  sınaq 1: lr=0.0005, neyron=182, qat=3, dropout=0.31 → validasiya 0.972
  sınaq 2: lr=0.0012, neyron=106, qat=2, dropout=0.28 → validasiya 0.976
  sınaq 3: lr=0.0007, neyron= 20, qat=3, dropout=0.18 → validasiya 0.750
  sınaq 4: lr=0.0145, neyron=143, qat=1, dropout=0.05 → validasiya 0.958
  sınaq 5: lr=0.0445, neyron=243, qat=3, dropout=0.35 → validasiya 0.323
  sınaq 6: lr=0.0037, neyron= 66, qat=3, dropout=0.31 → validasiya 0.969
  sınaq 7: lr=0.0198, neyron=152, qat=1, dropout=0.34 → validasiya 0.972
Ən yaxşı: validasiya 0.983, test 0.986
Yüklənmiş model: test 0.986, fayl 297 KB`,
    chapterId: "ch10",
    lessonId: "ch10.image-classifier",
    libraries: ["torch", "scikit-learn"],
  },
];

export const chapter10Media: z.input<typeof mediaAssetSchema>[] = [
  {
    id: "ch10.media.pytorch-workflow",
    type: "image",
    title: "PyTorch-da təlimin quruluşu",
    src: "/media/ch10/pytorch-workflow.svg",
    alt: "Dataset-dən DataLoader mini-paketlər verir; paket modeldən (nn.Module) keçir, itki funksiyası proqnozu hədəflə müqayisə edir; loss.backward() qradiyentləri hesablayır, optimizer.step() parametrləri yeniləyir, optimizer.zero_grad() qradiyentləri sıfırlayır və dövr təkrarlanır.",
    width: 960,
    height: 380,
    caption: "Hər mini-paket üçün eyni beş addım təkrarlanır: irəli keçid, itki, backward, step, zero_grad.",
    credit: "Platforma üçün orijinal diaqram",
    license: "CC BY 4.0",
    chapterId: "ch10",
  },
];
