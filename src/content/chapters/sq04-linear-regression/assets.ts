import type { z } from "zod";
import type { codeExampleSchema, mediaAssetSchema } from "@/lib/schemas";

const dir = "chapters/sq04-linear-regression/code";

/** Expected outputs were produced with Python 3.11, NumPy 2.4, SciPy 1.16, scikit-learn 1.8. */
export const sqChapter04CodeExamples: z.input<typeof codeExampleSchema>[] = [
  {
    id: "sq04.code.least-squares",
    title: "Ən kiçik kvadratlar: düstur, SSR əyrisi, scipy",
    description: "Sxy/Sxx düsturu, meylə görə SSR cədvəli və scipy.stats.linregress.",
    language: "python",
    file: `${dir}/least_squares.py`,
    expectedOutput: `x̄ = 2.75, ȳ = 57.8, Sxy = 187.00, Sxx = 20.625
meyl = Sxy / Sxx = 9.0667, kəsişmə = ȳ − meyl·x̄ = 32.8667

Xətt (x̄, ȳ)-dən keçir; meylə görə SSR:
  meyl  5.0000 → SSR    533.2
  meyl  7.0000 → SSR    280.2
  meyl  8.0000 → SSR    215.6
  meyl  9.0667 → SSR    192.1
  meyl 10.0000 → SSR    210.1
  meyl 11.0000 → SSR    269.2
  meyl 13.0000 → SSR    511.2

scipy.stats.linregress: meyl 9.0667, kəsişmə 32.8667, R² 0.8982, p 3.06e-05`,
    chapterId: "sq04",
    lessonId: "sq04.least-squares",
    libraries: ["numpy", "scipy"],
  },
  {
    id: "sq04.code.significance",
    title: "R², F statistikası və p-dəyər",
    description: "F testinin əl ilə hesablanması, 3 nöqtə və 10 nöqtənin müqayisəsi, əlaqəsiz nöqtələrdə R²-ın paylanması.",
    language: "python",
    file: `${dir}/significance.py`,
    expectedOutput: `10 tələbə:  R² = 0.8982, F = 70.60, p = 3.06e-05 (scipy: 3.06e-05)
3 nöqtə:    R² = 0.8929, F = 8.33, p = 0.2123
Əlaqəsiz 3 nöqtə: R² > 0.8 olma payı = 0.293`,
    chapterId: "sq04",
    lessonId: "sq04.significance",
    libraries: ["numpy", "scipy"],
  },
  {
    id: "sq04.code.multiple",
    title: "Çoxlu reqressiya və düzəldilmiş R²",
    description: "Bütün xüsusiyyət kombinasiyaları, yekun model və iç-içə modellərin F testi.",
    language: "python",
    file: `${dir}/multiple_regression.py`,
    expectedOutput: `xüsusiyyətlər            |   R²   | düzəldilmiş R²
saat                     | 0.7979 | 0.7867
yuxu                     | 0.0683 | 0.0166
ayaqqabı                 | 0.0024 | -0.0530
saat + yuxu              | 0.8791 | 0.8649
saat + ayaqqabı          | 0.7979 | 0.7742
yuxu + ayaqqabı          | 0.0714 | -0.0378
saat + yuxu + ayaqqabı   | 0.8791 | 0.8565

bal ≈ 25.97 + 7.49·saat + 2.39·yuxu
Yuxu əlavə olunanda: F = 11.42, p = 0.0036
Ayaqqabı əlavə olunanda: F = 0.0001, p = 0.990`,
    chapterId: "sq04",
    lessonId: "sq04.multiple",
    libraries: ["numpy", "scipy", "scikit-learn"],
  },
];

export const sqChapter04Media: z.input<typeof mediaAssetSchema>[] = [

];
