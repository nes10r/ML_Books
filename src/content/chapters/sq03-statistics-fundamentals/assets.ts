import type { z } from "zod";
import type { codeExampleSchema, mediaAssetSchema } from "@/lib/schemas";

const dir = "chapters/sq03-statistics-fundamentals/code";

/** Expected outputs were produced with Python 3.11, NumPy 2.4, SciPy 1.16, scikit-learn 1.8. */
export const sqChapter03CodeExamples: z.input<typeof codeExampleSchema>[] = [
  {
    id: "sq03.code.distributions",
    title: "Histoqram və paylanmalar",
    description: "Almaların xülasəsi və histoqramı; binomial, Puasson, normal və eksponensial ehtimallar scipy.stats ilə.",
    language: "python",
    file: `${dir}/histograms_distributions.py`,
    expectedOutput: `60 alma: orta 149.8 q, standart kənarlaşma 16.2 q
110–120 q | ██ 2
120–130 q | █████ 5
130–140 q | ███████ 7
140–150 q | █████████████████ 17
150–160 q | ███████████ 11
160–170 q | ███████████ 11
170–180 q | █████ 5
180–190 q | ██ 2

140–160 q: məlumatda 48.3%, normal əyriyə görə 46.3%

Binomial: 10 cəhd, p = 0.3
  P(X = 0) = 0.0282
  P(X = 1) = 0.1211
  P(X = 2) = 0.2335
  P(X = 3) = 0.2668
  P(X = 4) = 0.2001
  P(X = 5) = 0.1029
Puasson λ = 3.5: P(X = 2) = 0.1850, P(X ≥ 6) = 0.1424
Eksponensial (orta gözləmə 10 dəq): 5 dəqiqədən az gözləmə ehtimalı 0.3935`,
    chapterId: "sq03",
    lessonId: "sq03.histograms",
    libraries: ["numpy", "scipy"],
  },
  {
    id: "sq03.code.residuals",
    title: "Qalıqlar, SSR, MSE və R²",
    description: "Orta xətt və ən kiçik kvadratlar xəttinin qalıqları; R²-ın əl ilə və scikit-learn ilə hesablanması.",
    language: "python",
    file: `${dir}/residuals_r2.py`,
    expectedOutput: `orta xətt:
  qalıqlar: [-22.8  -9.8 -15.8  -2.8  -7.8   8.2   0.2  13.2  16.2  21.2]
  qalıqların cəmi = 0.0, SSR = 1887.6, MSE = 188.8
ən kiçik kvadratlar:
  qalıqlar: [-2.4  6.1 -4.5  4.  -5.5  5.9 -6.6  1.9  0.3  0.8]
  qalıqların cəmi = 0.0, SSR = 192.1, MSE = 19.2

R² = (SS(orta) − SS(xətt)) / SS(orta) = (1887.6 − 192.1) / 1887.6 = 0.8982
scikit-learn: r2_score = 0.8982, MSE = 19.21
Ballar 100-lük əvəzinə 10-luq şkalada olsaydı: MSE = 0.1921, R² = 0.8982`,
    chapterId: "sq03",
    lessonId: "sq03.residuals",
    libraries: ["numpy", "scikit-learn"],
  },
  {
    id: "sq03.code.pvalues",
    title: "t-test, yalançı müsbətlər və güc",
    description: "İki gübrənin t-testi və simulyasiya ilə p-dəyərlərin paylanması, testin gücü.",
    language: "python",
    file: `${dir}/p_values.py`,
    expectedOutput: `A ortası 4.875, B ortası 5.700, fərq 0.825 kq
t = 2.643, p = 0.0193

Həqiqi fərq yoxdur, 10 000 təcrübə: p < 0.05 payı = 0.052
p-dəyərlərin onluq qutulara paylanması: [1000  967 1058 1047  987  940  987  994 1027  993]
n =  4 bitki/qrup: p < 0.05 payı (güc) = 0.289
n =  8 bitki/qrup: p < 0.05 payı (güc) = 0.556
n = 16 bitki/qrup: p < 0.05 payı (güc) = 0.869
n = 32 bitki/qrup: p < 0.05 payı (güc) = 0.993`,
    chapterId: "sq03",
    lessonId: "sq03.p-values",
    libraries: ["numpy", "scipy"],
  },
];

export const sqChapter03Media: z.input<typeof mediaAssetSchema>[] = [

];
