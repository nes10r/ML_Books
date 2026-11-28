import type { z } from "zod";
import type { codeExampleSchema, mediaAssetSchema } from "@/lib/schemas";

const dir = "chapters/13-sequences-rnn-cnn/code";

/** Expected outputs were produced with Python 3.11, PyTorch 2.12 (CPU), statsmodels 0.14, pandas 2.3. */
export const chapter13CodeExamples: z.input<typeof codeExampleSchema>[] = [
  {
    id: "ch13.code.data",
    title: "Ortaq modul: metro_data.py",
    description: "Metro sırasının yüklənməsi, təlim/validasiya/test bölgüsü, sızmasız pəncərələr və erkən dayandırmalı təlim funksiyası. Digər skriptlərlə eyni qovluqda saxlayın; CSV platformanın public/data qovluğundan oxunur.",
    language: "python",
    file: `${dir}/metro_data.py`,
    chapterId: "ch13",
    lessonId: "ch13.time-series",
    libraries: ["torch", "pandas"],
  },
  {
    id: "ch13.code.baselines",
    title: "Sadəlövh proqnozlar və SARIMA",
    description: "Həftəlik naxış, avtokorrelyasiya, sadəlövh və mövsümi proqnozlar, SARIMA(1,0,1)(1,1,1)₇.",
    language: "python",
    file: `${dir}/baselines_arma.py`,
    expectedOutput: `Sıra: 1461 gün (2021-01-01 – 2024-12-31), orta = 433.9 min sərnişin
Həftənin günlərinə görə orta: [472, 474, 476, 475, 464, 378, 298] (B.e. … Bazar)
Avtokorrelyasiya: lag 1 = 0.34, lag 7 = 0.73

1 gün qabağa proqnoz, 2024-cü il üzrə MAE (min sərnişin):
  sadəlövh (dünənki qiymət):            64.42
  mövsümi sadəlövh (7 gün əvvəlki):      31.71
  son 4 həftənin eyni günlərinin ortası:  28.77
  SARIMA(1,0,1)(1,1,1)₇:                 21.89
  SARIMA parametrləri: ar.L1=0.67, ma.L1=-0.19, ar.S.L7=0.04, ma.S.L7=-1.00
Ən böyük SARIMA xətaları: 2024-05-09 (213), 2024-12-31 (210), 2024-03-20 (200) — bayramlar`,
    chapterId: "ch13",
    lessonId: "ch13.time-series",
    libraries: ["pandas", "numpy", "statsmodels"],
  },
  {
    id: "ch13.code.rnn",
    title: "1 gün qabağa: xətti model və RNN-lər",
    description: "28 günlük pəncərələr; xətti model, 1 neyronlu RNN, RNN + Linear, dərin RNN və çoxdəyişənli RNN.",
    language: "python",
    file: `${dir}/rnn_forecast.py`,
    expectedOutput: `Pəncərələr (28 gün → növbəti gün): təlim (975, 28, 1), validasiya 92, test 366
Test (2024) MAE, min sərnişin — müqayisə üçün: mövsümi sadəlövh 31.71, SARIMA 21.89
  xətti model (28 → 1)      :  25.63  (29 parametr)
  1 neyronlu RNN            :  59.53  (4 parametr)
  RNN (32) + Linear         :  23.64  (1153 parametr)
  dərin RNN (2 × 32)        :  22.21  (3265 parametr)
  çoxdəyişənli RNN (4 əlamət):  12.10  — sərnişin + bayram + temperatur + sabahkı bayram`,
    chapterId: "ch13",
    lessonId: "ch13.rnn-forecasting",
    libraries: ["torch", "pandas"],
  },
  {
    id: "ch13.code.multistep",
    title: "14 gün qabağa: üç strategiya",
    description: "Təkrarlanan 1 günlük proqnoz, birbaşa 14 çıxış və seq2seq təlim; üfüq boyu MAE.",
    language: "python",
    file: `${dir}/multistep.py`,
    expectedOutput: `14 gün qabağa, test pəncərələri: 353; MAE min sərnişin ilə
  mövsümi sadəlövh (son həftə × 2)  : orta MAE =  30.62 | 1-ci gün  31.72, 7-ci gün  30.71, 14-cü gün  30.81
  (a) 1 günlük modeli təkrarlamaq   : orta MAE =  28.97 | 1-ci gün  20.09, 7-ci gün  29.79, 14-cü gün  32.71
  (b) birbaşa 14 çıxış (seq2vec)    : orta MAE =  26.02 | 1-ci gün  21.82, 7-ci gün  27.05, 14-cü gün  27.22
  (c) seq2seq təlim                 : orta MAE =  26.44 | 1-ci gün  22.58, 7-ci gün  26.62, 14-cü gün  28.09`,
    chapterId: "ch13",
    lessonId: "ch13.multi-step",
    libraries: ["torch", "pandas"],
  },
  {
    id: "ch13.code.long",
    title: "RNN, LSTM, GRU, Conv1D və WaveNet",
    description: "112 günlük girişlə 14 gün qabağa proqnozda arxitekturaların müqayisəsi; qalıqlı və qalıqsız WaveNet.",
    language: "python",
    file: `${dir}/lstm_gru_conv.py`,
    expectedOutput: `112 gün → 14 gün qabağa, test MAE (min sərnişin); mövsümi sadəlövh: 30.62
  sadə RNN         : orta =  25.75, 14-cü gün =  28.14, parametr =  1,582
  LSTM             : orta =  25.87, 14-cü gün =  27.92, parametr =  4,942
  GRU              : orta =  25.12, 14-cü gün =  27.89, parametr =  3,822
  Conv1D + GRU     : orta =  24.23, 14-cü gün =  26.22, parametr =  6,958
  WaveNet, qalıqsız: orta =  36.37, 14-cü gün =  35.15, parametr =  3,966
  WaveNet + qalıq  : orta =  26.61, 14-cü gün =  27.06, parametr =  3,966

LSTM çəkiləri (4 qapı birlikdə): (128, 1) = 4 × 32 giriş çəkiləri; (128, 32) rekurrent çəkilər`,
    chapterId: "ch13",
    lessonId: "ch13.long-sequences",
    libraries: ["torch", "pandas"],
  },
];

export const chapter13Media: z.input<typeof mediaAssetSchema>[] = [
  {
    id: "ch13.media.rnn-unrolled",
    type: "image",
    title: "Zaman boyu açılmış RNN və ardıcıllıq növləri",
    src: "/media/ch13/rnn-unrolled.svg",
    alt: "Yuxarıda: bir rekurrent neyron və onun zaman boyu açılmış forması — hər addımda giriş x_t və əvvəlki vəziyyət h_(t−1) yeni vəziyyət h_t verir. Aşağıda dörd sxem: ardıcıllıqdan-ardıcıllığa, ardıcıllıqdan-vektora, vektordan-ardıcıllığa və kodlayıcı–dekodlayıcı.",
    width: 960,
    height: 440,
    caption: "Eyni çəkilər hər zaman addımında təkrar istifadə olunur; giriş və çıxışın formasına görə dörd əsas sxem var.",
    credit: "Platforma üçün orijinal diaqram",
    license: "CC BY 4.0",
    chapterId: "ch13",
  },
];
