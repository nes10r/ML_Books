import type { z } from "zod";
import type { codeExampleSchema, mediaAssetSchema } from "@/lib/schemas";

const dir = "chapters/sq01-ml-fundamentals/code";

/** Expected outputs were produced with Python 3.11, NumPy 2.4, scikit-learn 1.8, SciPy 1.16. */
export const sqChapter01CodeExamples: z.input<typeof codeExampleSchema>[] = [
  {
    id: "sq01.code.basics",
    title: "Reqressiya və təsnifat scikit-learn ilə",
    description: "Eyni tələbə məlumatında LinearRegression və bir səviyyəli qərar ağacı.",
    language: "python",
    file: `${dir}/ml_basics.py`,
    expectedOutput: `Öyrənilmiş xətt: bal = 32.87 + 9.07 × saat
  1.2 saat → proqnoz 43.7 bal
  3.8 saat → proqnoz 67.3 bal
  6.0 saat → proqnoz 87.3 bal

Öyrənilmiş qayda: saat > 2.75 → keçər
Təlim məlumatında düzgün: 9 / 10
  1.2 saat → keçməz
  3.8 saat → keçər`,
    chapterId: "sq01",
    lessonId: "sq01.what-is-ml",
    libraries: ["numpy", "scikit-learn"],
  },
  {
    id: "sq01.code.squiggle",
    title: "Təlim və test SSR polinom dərəcəsinə görə",
    description: "Pomidor məlumatında 1–11 dərəcəli polinomların təlim və test xətaları.",
    language: "python",
    file: `${dir}/line_vs_squiggle.py`,
    expectedOutput: `dərəcə | təlim SSR | test SSR
     1 |     1.821 |    1.918
     2 |     1.250 |    0.923
     3 |     1.227 |    0.915
     5 |     0.694 |    1.738
     8 |     0.401 |    8.711
    11 |     0.000 | 1527.748`,
    chapterId: "sq01",
    lessonId: "sq01.train-test",
    libraries: ["numpy"],
  },
  {
    id: "sq01.code.bias-variance",
    title: "Yanlılıq və dispersiyanın simulyasiyası",
    description: "200 təlim dəstində polinomları öyrədib yanlılıq² və dispersiyanı ölçmək.",
    language: "python",
    file: `${dir}/bias_variance.py`,
    expectedOutput: `dərəcə | yanlılıq² | dispersiya
     1 |    0.0414 |     0.0457
     2 |    0.0022 |     0.0367
     3 |    0.0007 |     0.1805
     4 |    0.0050 |     0.5238
     5 |    0.0223 |     7.6144`,
    chapterId: "sq01",
    lessonId: "sq01.bias-variance",
    libraries: ["numpy"],
  },
];

export const sqChapter01Media: z.input<typeof mediaAssetSchema>[] = [

];
