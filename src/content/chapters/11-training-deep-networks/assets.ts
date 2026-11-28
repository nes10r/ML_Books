import type { z } from "zod";
import type { codeExampleSchema, mediaAssetSchema } from "@/lib/schemas";

const dir = "chapters/11-training-deep-networks/code";

/** Expected outputs were produced with Python 3.11, PyTorch 2.12 (CPU), scikit-learn 1.8. */
export const chapter11CodeExamples: z.input<typeof codeExampleSchema>[] = [
  {
    id: "ch11.code.data",
    title: "Ortaq məlumat modulu: digits_data.py",
    description: "Fəslin skriptlərinin idxal etdiyi standartlaşdırılmış 8×8 rəqəmlər və dəqiqlik funksiyası. Digər skriptlərlə eyni qovluqda saxlayın.",
    language: "python",
    file: `${dir}/digits_data.py`,
    chapterId: "ch11",
    lessonId: "ch11.vanishing-gradients",
    libraries: ["torch", "scikit-learn"],
  },
  {
    id: "ch11.code.init",
    title: "Başlanğıc çəkilər və aktivasiyalar",
    description: "20 qatlı şəbəkədə aktivasiya və qradiyent ölçmələri, müasir aktivasiyaların qiymətləri və 10 qatlı şəbəkənin real təlimi.",
    language: "python",
    file: `${dir}/init_activations.py`,
    expectedOutput: `20 qatlı şəbəkə (100 neyron), təsadüfi giriş: aktivasiyaların std-si və qradiyent normaları
kombinasiya              std (1-ci qat)  std (son qat)  ‖∇W‖ 1-ci qat  ‖∇W‖ son qat
sigmoid + N(0, 1)                 0.459          0.438        0.00501        0.0593
sigmoid + Glorot                  0.211          0.127        1.3e-14         0.119
tanh + Glorot                     0.632          0.186         0.0157        0.0255
ReLU + normal(0, 1)                5.97       4.04e+16            inf           inf
ReLU + He                         0.845          0.414          0.156         0.478
SELU + LeCun                       1.02           1.07          0.312          0.61

z           = [-3.0, -1.0, 0.0, 1.0, 3.0]
Leaky ReLU  = [-0.6, -0.2, 0.0, 1.0, 3.0]
ELU         = [-0.95, -0.632, 0.0, 1.0, 3.0]
SELU        = [-1.671, -1.111, 0.0, 1.051, 3.152]
GELU        = [-0.004, -0.159, 0.0, 0.841, 2.996]
Swish (SiLU)= [-0.142, -0.269, 0.0, 0.731, 2.858]

10 gizli qat × 64 neyron, rəqəmlər, SGD (η = 0.05), 15 dövr:
  sigmoid + N(0, 1)   : test dəqiqliyi = 0.420
  sigmoid + Glorot    : test dəqiqliyi = 0.100
  ReLU + He           : test dəqiqliyi = 0.944
  SELU + LeCun        : test dəqiqliyi = 0.960`,
    chapterId: "ch11",
    lessonId: "ch11.vanishing-gradients",
    libraries: ["torch", "scikit-learn"],
  },
  {
    id: "ch11.code.bn",
    title: "BatchNorm, LayerNorm və qradiyentin kəsilməsi",
    description: "8 qatlı sigmoid/tanh şəbəkələri normallaşdırma ilə və onsuz; BatchNorm-un daxili statistikası; clip_grad_norm_.",
    language: "python",
    file: `${dir}/batchnorm_clipping.py`,
    expectedOutput: `8 gizli qat × 64, SGD η = 0.1, 15 dövr (3 təsadüfi başlanğıcın ortası):
                               təlim itkisi: dövr 1   dövr 5  dövr 15    test
  Sigmoid, normallaşdırmasız                  2.320    2.321    2.319   0.101
  Sigmoid, BatchNorm                          1.763    0.670    0.298   0.858
  Sigmoid, LayerNorm                          2.323    2.326    2.324   0.099
  Tanh, normallaşdırmasız                     2.304    1.303    0.164   0.888
  Tanh, BatchNorm                             0.908    0.571    0.268   0.878
  Tanh, LayerNorm                             0.869    0.117    0.004   0.973

BatchNorm (təlim rejimi): çıxışın sütun ortaları = [-0.0, -0.0, -0.0] , std = [1.0, 1.0, 1.0]
  hərəkətli ortalar (running_mean) = [0.3, 3.0, -0.55]
  öyrənilən parametrlər: γ (weight), β (bias) → ['weight', 'bias']
  test rejimində eyni paket → [0.614, 1.095, -4.627] (hərəkətli statistika ilə)

clip_grad_norm_: əvvəl ‖g‖ = 200.96, sonra ‖g‖ = 1.00 (istiqamət dəyişmir)`,
    chapterId: "ch11",
    lessonId: "ch11.normalization",
    libraries: ["torch", "scikit-learn"],
  },
  {
    id: "ch11.code.transfer",
    title: "Köçürmə öyrənməsi: iki təcrübə",
    description: "Oxşar tapşırıqda (cüt/tək) faydalı köçürmə və fərqli tapşırıqda (8/9) mənfi köçürmə; dondurma və incə tənzimləmə.",
    language: "python",
    file: `${dir}/transfer_learning.py`,
    expectedOutput: `A modeli (10 rəqəm, 673 şəkil): test dəqiqliyi = 0.962
B: cüt / tək, 50 etiketli şəkil, 10 təsadüfi seçimin ortası:
  sıfırdan            : 0.871 ± 0.035
  dondurulmuş qatlar  : 0.916 ± 0.024
  + incə tənzimləmə   : 0.924 ± 0.021

A modeli (yalnız 0–7): test dəqiqliyi = 0.983
B: 8 / 9, 20 etiketli şəkil — A-nın əlamətləri bu tapşırıq üçün yararsızdır:
  sıfırdan            : 0.931 ± 0.041
  dondurulmuş qatlar  : 0.701 ± 0.076
  + incə tənzimləmə   : 0.724 ± 0.081`,
    chapterId: "ch11",
    lessonId: "ch11.transfer",
    libraries: ["torch", "scikit-learn"],
  },
  {
    id: "ch11.code.optimizers",
    title: "Optimizatorların müqayisəsi",
    description: "Uzunsov dərə funksiyasında addım sayı və 5 qatlı şəbəkənin rəqəmlər üzrə təlimi səkkiz optimizatorla.",
    language: "python",
    file: `${dir}/optimizers.py`,
    expectedOutput: `f(x, y) = 0.05x² + 2y², başlanğıc (-8, 1): f < 0.01 olana qədər addım sayı (maks. 500)
  SGD      (η = 0.2 ):  143 addım, son nöqtə = (-0.445,  0.000)
  Momentum (η = 0.2 ):   37 addım, son nöqtə = ( 0.006, -0.070)
  Nesterov (η = 0.2 ):   13 addım, son nöqtə = (-0.375, -0.000)
  AdaGrad  (η = 1.0 ):   53 addım, son nöqtə = (-0.433,  0.000)
  RMSProp  (η = 0.1 ):   48 addım, son nöqtə = (-0.426,  0.000)
  Adam     (η = 0.5 ):   45 addım, son nöqtə = ( 0.058,  0.060)
  NAdam    (η = 0.5 ):   26 addım, son nöqtə = (-0.367, -0.001)
  AdamW    (η = 0.5 ):   17 addım, son nöqtə = (-0.210, -0.022)

5 gizli qat × 100 (ReLU), rəqəmlər, 8 dövr — son təlim itkisi və test dəqiqliyi
(η: SGD ailəsi 0.01, AdaGrad 0.1, RMSProp/Adam ailəsi 0.001):
  SGD      : itki = 2.3007, test = 0.149
  Momentum : itki = 0.9485, test = 0.807
  Nesterov : itki = 0.8329, test = 0.844
  AdaGrad  : itki = 0.1443, test = 0.951
  RMSProp  : itki = 0.1048, test = 0.964
  Adam     : itki = 0.0307, test = 0.969
  NAdam    : itki = 0.1011, test = 0.960
  AdamW    : itki = 0.0231, test = 0.958`,
    chapterId: "ch11",
    lessonId: "ch11.optimizers",
    libraries: ["torch", "scikit-learn"],
  },
  {
    id: "ch11.code.schedules",
    title: "Öyrənmə sürəti cədvəlləri",
    description: "Sabit, eksponensial, kosinus, isinmə + kosinus, 1cycle və ReduceLROnPlateau.",
    language: "python",
    file: `${dir}/schedules.py`,
    expectedOutput: `SGD + momentum, 20 dövr, 43 paket/dövr:
  sabit                  η (dövr 0/5/10/19) = 0.0500, 0.0500, 0.0500, 0.0500       test = 0.972
  eksponensial (γ=0.85)  η (dövr 0/5/10/19) = 0.0500, 0.0222, 0.0098, 0.0023       test = 0.980
  kosinus                η (dövr 0/5/10/19) = 0.0500, 0.0427, 0.0250, 0.0003       test = 0.972
  isinmə + kosinus       η (dövr 0/5/10/19) = 0.0050, 0.0483, 0.0318, 0.0004       test = 0.972
  1cycle (maks. 0.2)     η (dövr 0/5/10/19) = 0.0080, 0.1876, 0.1619, 0.0024       test = 0.096
  1cycle (maks. 0.1)     η (dövr 0/5/10/19) = 0.0040, 0.0938, 0.0810, 0.0012       test = 0.976
  performansa görə       η (dövr 0/5/10/19) = 0.0500, 0.0500, 0.0250, 0.0125       test = 0.972`,
    chapterId: "ch11",
    lessonId: "ch11.optimizers",
    libraries: ["torch", "scikit-learn"],
  },
  {
    id: "ch11.code.regularization",
    title: "Requlyarlaşdırma və MC dropout",
    description: "Küylü etiketli kiçik dəstdə çəki azalması, dropout və max-norm; MC dropout ilə əminlik və qeyri-müəyyənlik.",
    language: "python",
    file: `${dir}/regularization.py`,
    expectedOutput: `500 təlim şəkli (134 etiket təsadüfi sinfə dəyişdirilib), 2 × 256 neyron, 100 dövr:
  requlyarlaşdırmasız : təlim (küylü) = 1.000, test = 0.758, test itkisi = 1.504
  çəki azalması 1.0   : təlim (küylü) = 1.000, test = 0.780, test itkisi = 0.818
  dropout 0.5         : təlim (küylü) = 0.992, test = 0.787, test itkisi = 1.500
  max-norm r = 0.5    : təlim (küylü) = 0.858, test = 0.836, test itkisi = 0.720

MC dropout (100 keçid): test dəqiqliyi = 0.791 (adi proqnoz: 0.787)
  orta əminlik: düzgün proqnozlarda 0.774, səhv proqnozlarda 0.538
  seçilmiş sinfin std-si: düzgün proqnozlarda 0.206, səhv proqnozlarda 0.301`,
    chapterId: "ch11",
    lessonId: "ch11.regularization",
    libraries: ["torch", "scikit-learn"],
  },
];

export const chapter11Media: z.input<typeof mediaAssetSchema>[] = [
  {
    id: "ch11.media.activations",
    type: "image",
    title: "Müasir aktivasiya funksiyaları",
    src: "/media/ch11/activation-functions.svg",
    alt: "Altı aktivasiya funksiyasının qrafiki −4-dən 4-ə qədər: ReLU sıfırdan sonra düz xətt, Leaky ReLU mənfi tərəfdə kiçik meyl, ELU və SELU mənfi tərəfdə hamar şəkildə mənfi həddə yaxınlaşır, GELU və Swish isə sıfır ətrafında hamar əyilir və mənfi tərəfdə kiçik çuxur əmələ gətirir.",
    width: 960,
    height: 420,
    caption: "Hamısı müsbət tərəfdə təxminən xəttidir (doymur); fərq mənfi tərəfdə və sıfır ətrafındakı formadadır.",
    credit: "Platforma üçün orijinal diaqram",
    license: "CC BY 4.0",
    chapterId: "ch11",
  },
];
