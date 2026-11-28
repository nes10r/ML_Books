import type { z } from "zod";
import type { codeExampleSchema, mediaAssetSchema } from "@/lib/schemas";

const dir = "chapters/sq02-cross-validation/code";

/** Expected outputs were produced with Python 3.11, NumPy 2.4, scikit-learn 1.8. */
export const sqChapter02CodeExamples: z.input<typeof codeExampleSchema>[] = [
  {
    id: "sq02.code.basics",
    title: "Tək bölgü, k-qat və LOO",
    description: "100 təsadüfi bölgünün nəticəsi və cross_val_score ilə 4-qat, 10-qat, LOO müqayisəsi.",
    language: "python",
    file: `${dir}/cv_basics.py`,
    expectedOutput: `100 təsadüfi bölgüdən 10-də düz xətt əyridən yaxşı görünür
 4-qat: qat sayı  4 | xətt MSE 0.163 | əyri MSE 0.118
10-qat: qat sayı 10 | xətt MSE 0.161 | əyri MSE 0.098
   LOO: qat sayı 24 | xətt MSE 0.176 | əyri MSE 0.105

4-qat, düz xətt, hər qatın MSE-si: [0.212 0.351 0.065 0.022]`,
    chapterId: "sq02",
    lessonId: "sq02.why-cv",
    libraries: ["numpy", "scikit-learn"],
  },
  {
    id: "sq02.code.tuning",
    title: "GridSearchCV ilə polinom dərəcəsinin seçimi",
    description: "Pipeline + GridSearchCV: dərəcə 1–8 üçün təlim və çarpaz yoxlama xətaları.",
    language: "python",
    file: `${dir}/cv_tuning.py`,
    expectedOutput: `dərəcə | təlim MSE | CV MSE
     1 |    0.1424 | 0.1603
     2 |    0.0796 | 0.0998
     3 |    0.0777 | 0.1018
     4 |    0.0704 | 0.1026
     5 |    0.0662 | 0.1415
     6 |    0.0637 | 0.1566
     7 |    0.0595 | 0.3046
     8 |    0.0527 | 2.0184
Seçilən dərəcə: 2
5 q gübrə üçün proqnoz: 3.48 kq`,
    chapterId: "sq02",
    lessonId: "sq02.loo-tuning",
    libraries: ["numpy", "scikit-learn"],
  },
];

export const sqChapter02Media: z.input<typeof mediaAssetSchema>[] = [

];
