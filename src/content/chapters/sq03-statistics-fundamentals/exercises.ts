import type { z } from "zod";
import type { exerciseSchema } from "@/lib/schemas";

export const sqChapter03Exercises: z.input<typeof exerciseSchema>[] = [
  {
    "id": "sq03.ex.hist-bins",
    "title": "Histoqram və qutu eni",
    "prompt": "matplotlib ilə almaların histoqramını 5, 10 və 20 q qutu enləri ilə çəkin (plt.hist(apples, bins=np.arange(110, 200, w))). Hansı en paylanmanın formasını ən yaxşı göstərir? Sonra density=True ilə normal əyrini (scipy.stats.norm.pdf) üstünə çəkin.",
    "kind": "coding",
    "difficulty": "beginner",
    "estimatedDuration": 25,
    "chapterId": "sq03",
    "lessonId": "sq03.histograms"
  },
  {
    "id": "sq03.ex.binomial-hand",
    "title": "Binomialı əl ilə hesablayın",
    "prompt": "Sınaqda 5 suallı test var, hər sualın 4 variantı var. Tələbə bütün cavabları təsadüfi seçir. Düz 0, 1, 2, … 5 cavab tapma ehtimallarını əl ilə hesablayın və cəmlərinin 1 olduğunu yoxlayın. Ən azı 3 düz cavab tapma ehtimalı nədir? Nəticəni scipy.stats.binom ilə yoxlayın.",
    "kind": "conceptual",
    "difficulty": "beginner",
    "estimatedDuration": 20,
    "chapterId": "sq03",
    "lessonId": "sq03.distributions"
  },
  {
    "id": "sq03.ex.mae-vs-mse",
    "title": "Kvadrat, yoxsa mütləq qiymət?",
    "prompt": "Tələbə məlumatına bir “anomaliya” əlavə edin: 1 saat oxuyub 95 bal alan tələbə. Ən kiçik kvadratlar xəttini (LinearRegression) və mütləq qalıqlar cəmini minimallaşdıran xətti (sklearn.linear_model.QuantileRegressor(quantile=0.5, alpha=0)) tapın. Anomaliya hansı xətti daha çox dəyişdi? Niyə?",
    "kind": "coding",
    "difficulty": "beginner",
    "estimatedDuration": 30,
    "chapterId": "sq03",
    "lessonId": "sq03.residuals"
  },
  {
    "id": "sq03.ex.multiple-testing",
    "title": "Çoxlu test simulyasiyası",
    "prompt": "20 “gübrə” simulyasiya edin — hamısı eyni paylanmadan (heç bir həqiqi fərq yoxdur). Hər birini nəzarət qrupu ilə t-test edin. Bu prosesi 1000 dəfə təkrarlayıb ən azı bir “əhəmiyyətli” nəticə alınan halların payını tapın. Bonferroni düzəlişi (p < 0.05/20) ilə bu pay nə qədər olur?",
    "kind": "coding",
    "difficulty": "beginner",
    "estimatedDuration": 30,
    "chapterId": "sq03",
    "lessonId": "sq03.p-values"
  }
];
