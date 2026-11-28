import type { z } from "zod";
import type { codeExampleSchema, mediaAssetSchema } from "@/lib/schemas";

const dir = "chapters/09-intro-to-neural-networks/code";

/** Expected outputs were produced with Python 3.11, numpy 2.4, scikit-learn 1.8. */
export const chapter09CodeExamples: z.input<typeof codeExampleSchema>[] = [
  {
    id: "ch09.code.perceptron",
    title: "Perseptron və XOR",
    description: "Məntiqi neyronlar, sıfırdan perseptronun öyrənmə qaydası, sklearn Perceptron və XOR-un MLP ilə həlli.",
    language: "python",
    file: `${dir}/perceptron.py`,
    expectedOutput: `x1 x2 | VƏ  VƏ YA
 0  0 |  0    0
 0  1 |  0    1
 1  0 |  0    1
 1  1 |  1    1

Sıfırdan perseptron: 2 dövrdə yığıldı, w = [2.59 2.35], b = -1.0, dəqiqlik = 1.000
sklearn Perceptron: dəqiqlik = 1.000

XOR, perseptron: dəqiqlik = 0.50
XOR, 4 gizli neyronlu MLP: dəqiqlik = 1.00, proqnoz = [0 1 1 0]`,
    chapterId: "ch09",
    lessonId: "ch09.neurons",
    libraries: ["numpy", "scikit-learn"],
  },
  {
    id: "ch09.code.backprop",
    title: "Sıfırdan MLP və geriyə yayılma",
    description: "NumPy ilə iki qatlı şəbəkə, qradiyentin ədədi yoxlanması və “aylar” üzərində təlim.",
    language: "python",
    file: `${dir}/backprop_numpy.py`,
    expectedOutput: `Qradiyent yoxlaması: ən böyük nisbi fərq = 4.7e-08
dövr    1: təlim itkisi = 0.5359, test dəqiqliyi = 0.817
dövr  100: təlim itkisi = 0.2917, test dəqiqliyi = 0.877
dövr  500: təlim itkisi = 0.0909, test dəqiqliyi = 0.980
dövr 3000: təlim itkisi = 0.0557, test dəqiqliyi = 0.977`,
    chapterId: "ch09",
    lessonId: "ch09.backprop",
    libraries: ["numpy", "scikit-learn"],
  },
  {
    id: "ch09.code.regression",
    title: "MLPRegressor: mənzil qiymətləri",
    description: "Bakı mənzillərində xətti reqressiya, MLP və miqyaslamasız MLP-nin müqayisəsi.",
    language: "python",
    file: `${dir}/regression_mlp.py`,
    expectedOutput: `Xətti reqressiya: test RMSE = 44.8 min AZN
MLP (3×50, ReLU): test RMSE = 38.4 min AZN
  dövr sayı = 94, ən yaxşı validasiya R² = 0.875
  parametr sayı = 5601
Miqyaslamasız MLP: test RMSE = 56.2 min AZN

Orta qiymət = 173.2 min AZN, ilk 3 proqnoz: [ 99.4 115.1 139.1], həqiqi: [84.5, 87.3, 130.8]`,
    chapterId: "ch09",
    lessonId: "ch09.regression-mlp",
    libraries: ["numpy", "pandas", "scikit-learn"],
  },
  {
    id: "ch09.code.classification",
    title: "MLPClassifier: üç tapşırıq",
    description: "Rəqəmlər üzərində ikili, çoxsinifli və çoxetiketli təsnifat; çıxış aktivasiyaları.",
    language: "python",
    file: `${dir}/classification_mlp.py`,
    expectedOutput: `İkili (5 / digər): test dəqiqliyi = 0.996, çıxış neyronu = 1, aktivasiya = logistic
Çoxsinifli: test dəqiqliyi = 0.980, çıxış = 10, aktivasiya = softmax
  ilk şəkil (həqiqi 1): ehtimallar = [0.    0.808 0.    0.    0.001 0.025 0.007 0.    0.158 0.   ], cəm = 1.000
Çoxetiketli: çıxış = 2, aktivasiya = logistic, hər etiket üzrə dəqiqlik = [0.978 0.98 ]
  ilk şəkil üçün P(cüt), P(≥5) = [0.003 0.413]`,
    chapterId: "ch09",
    lessonId: "ch09.classification-mlp",
    libraries: ["numpy", "scikit-learn"],
  },
  {
    id: "ch09.code.tuning",
    title: "Hiperparametrlər",
    description: "Öyrənmə sürətinin təsiri, qat quruluşları və RandomizedSearchCV.",
    language: "python",
    file: `${dir}/tuning.py`,
    expectedOutput: `Öyrənmə sürəti (SGD, 30 dövr):
  η = 0.0001: son təlim itkisi =    2.440, test dəqiqliyi = 0.136
  η = 0.001 : son təlim itkisi =    2.112, test dəqiqliyi = 0.229
  η = 0.01  : son təlim itkisi =    0.825, test dəqiqliyi = 0.813
  η = 0.1   : son təlim itkisi =    0.107, test dəqiqliyi = 0.962
  η = 1     : son təlim itkisi =    0.007, test dəqiqliyi = 0.978
  η = 5     : son təlim itkisi =  dağıldı, test dəqiqliyi = 0.164

Gizli qatların quruluşu (Adam):
  (128,)       : parametr =  9610, test dəqiqliyi = 0.980
  (64, 64)     : parametr =  8970, test dəqiqliyi = 0.976
  (40, 40, 40) : parametr =  6290, test dəqiqliyi = 0.958

Təsadüfi axtarış (15 namizəd × 3 qat): ən yaxşı CV = 0.979
  parametrlər = {'alpha': 0.00401, 'batch_size': 32, 'hidden_layer_sizes': (64,), 'learning_rate_init': 0.00278}
  test dəqiqliyi = 0.980`,
    chapterId: "ch09",
    lessonId: "ch09.hyperparameters",
    libraries: ["numpy", "scipy", "scikit-learn"],
  },
];

export const chapter09Media: z.input<typeof mediaAssetSchema>[] = [
  {
    id: "ch09.media.mlp-architecture",
    type: "image",
    title: "Çoxqatlı perseptronun quruluşu",
    src: "/media/ch09/mlp-architecture.svg",
    alt: "Soldan sağa: 3 neyronlu giriş qatı, 4 neyronlu iki gizli qat və 2 neyronlu çıxış qatı; hər neyron növbəti qatın bütün neyronlarına bağlıdır. Yuxarıda irəli keçid oxu, aşağıda geriyə yayılma oxu göstərilib.",
    width: 960,
    height: 420,
    caption: "Məlumat soldan sağa axır (irəli keçid), xətanın qradiyenti isə sağdan sola ötürülür (geriyə yayılma).",
    credit: "Platforma üçün orijinal diaqram",
    license: "CC BY 4.0",
    chapterId: "ch09",
  },
];
