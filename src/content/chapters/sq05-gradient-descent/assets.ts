import type { z } from "zod";
import type { codeExampleSchema, mediaAssetSchema } from "@/lib/schemas";

const dir = "chapters/sq05-gradient-descent/code";

/** Expected outputs were produced with Python 3.11, NumPy 2.4, scikit-learn 1.8. */
export const sqChapter05CodeExamples: z.input<typeof codeExampleSchema>[] = [
  {
    id: "sq05.code.intercept",
    title: "Kəsişmənin qradiyent enmə ilə tapılması",
    description: "Addımlar cədvəli və müxtəlif öyrənmə sürətlərinin təsiri.",
    language: "python",
    file: `${dir}/gd_intercept.py`,
    expectedOutput: `addım | kəsişmə |   SSR   | törəmə  | addım ölçüsü
    0 |  0.0000 |  4.5000 | -6.0000 | -0.60000
    1 |  0.6000 |  1.9800 | -2.4000 | -0.24000
    2 |  0.8400 |  1.5768 | -0.9600 | -0.09600
    3 |  0.9360 |  1.5123 | -0.3840 | -0.03840
    4 |  0.9744 |  1.5020 | -0.1536 | -0.01536
    5 |  0.9898 |  1.5003 | -0.0614 | -0.00614
    7 |  0.9984 |  1.5000 | -0.0098 | -0.00098
Addım ölçüsü 0.001-dən kiçikdir — dayandıq. Kəsişmə ≈ 0.9984
öyrənmə sürəti 0.05: 30 addımdan sonra kəsişmə       1.0000
öyrənmə sürəti 0.30: 30 addımdan sonra kəsişmə       0.9988
öyrənmə sürəti 0.34: 30 addımdan sonra kəsişmə      -2.2434
öyrənmə sürəti 0.40: 30 addımdan sonra kəsişmə  -24200.4324`,
    chapterId: "sq05",
    lessonId: "sq05.intercept",
    libraries: ["numpy"],
  },
  {
    id: "sq05.code.both",
    title: "Kəsişmə və meyl birlikdə",
    description: "Dörd öyrənmə sürəti ilə iki parametrli qradiyent enmə və analitik həll.",
    language: "python",
    file: `${dir}/gd_both.py`,
    expectedOutput: `öyrənmə sürəti 0.005:
  başlanğıc: SSR 122.00, dSSR/db -36.00, dSSR/dm -82.00
  306 addım → kəsişmə 1.028, meyl 2.488
öyrənmə sürəti 0.03:
  başlanğıc: SSR 122.00, dSSR/db -36.00, dSSR/dm -82.00
  133 addım → kəsişmə 1.005, meyl 2.498
öyrənmə sürəti 0.055:
  başlanğıc: SSR 122.00, dSSR/db -36.00, dSSR/dm -82.00
  87 addım → kəsişmə 1.002, meyl 2.499
öyrənmə sürəti 0.065:
  başlanğıc: SSR 122.00, dSSR/db -36.00, dSSR/dm -82.00
  90 addım → kəsişmə 1.016e+06, meyl 2.309e+06
Analitik həll (ən kiçik kvadratlar): [1.  2.5]`,
    chapterId: "sq05",
    lessonId: "sq05.two-params",
    libraries: ["numpy"],
  },
  {
    id: "sq05.code.sgd",
    title: "Tam paket, mini-paket və stoxastik",
    description: "Üç variantın əl ilə yazılmış kodu və scikit-learn SGDRegressor.",
    language: "python",
    file: `${dir}/sgd.py`,
    expectedOutput: `tam paket  : kəsişmə  32.86, meyl  9.07, SSR  192.1, hesablanan qalıq sayı 8000
mini-paket : kəsişmə  32.62, meyl  8.65, SSR  215.3, hesablanan qalıq sayı 2400
stoxastik  : kəsişmə  34.42, meyl  9.75, SSR  319.8, hesablanan qalıq sayı 800
SGDRegressor: kəsişmə 32.85, meyl 9.07  (dəqiq: 32.87, 9.07)`,
    chapterId: "sq05",
    lessonId: "sq05.sgd",
    libraries: ["numpy", "scikit-learn"],
  },
];

export const sqChapter05Media: z.input<typeof mediaAssetSchema>[] = [

];
