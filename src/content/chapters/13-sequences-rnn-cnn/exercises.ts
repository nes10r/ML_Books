import type { z } from "zod";
import type { exerciseSchema } from "@/lib/schemas";

export const chapter13Exercises: z.input<typeof exerciseSchema>[] = [
  {
    "id": "ch13.ex.bptt",
    "title": "Qradiyentin sönməsini ölçün",
    "prompt": "nn.RNN(1, 32) ilə 100 addımlıq təsadüfi ardıcıllıq yaradın, itkini yalnız son çıxışdan hesablayın və hər giriş addımına görə qradiyentin normasını (x.requires_grad=True) qrafikdə göstərin. Eyni təcrübəni nn.LSTM ilə təkrarlayın.",
    "kind": "coding",
    "difficulty": "intermediate",
    "estimatedDuration": 30,
    "chapterId": "ch13",
    "lessonId": "ch13.recurrent"
  },
  {
    "id": "ch13.ex.holiday-feature",
    "title": "Bayramları SARIMA-ya əlavə edin",
    "prompt": "baselines_arma.py-də SARIMAX-a exog=bayram sütununu əlavə edin (gələcək üçün də məlumdur). 2024 üzrə MAE necə dəyişdi? Ən böyük xətalar hələ də bayramlardadırmı?",
    "kind": "coding",
    "difficulty": "intermediate",
    "estimatedDuration": 30,
    "chapterId": "ch13",
    "lessonId": "ch13.time-series"
  },
  {
    "id": "ch13.ex.dow-feature",
    "title": "Həftənin günü əlaməti",
    "prompt": "rnn_forecast.py-dəki çoxdəyişənli modelə proqnoz gününün həftə gününü one-hot (7 sütun) kimi əlavə edin. MAE yaxşılaşırmı? Pəncərə uzunluğunu 7, 14, 28, 56 edib nəticəni müqayisə edin.",
    "kind": "research",
    "difficulty": "intermediate",
    "estimatedDuration": 35,
    "chapterId": "ch13",
    "lessonId": "ch13.rnn-forecasting"
  },
  {
    "id": "ch13.ex.quantile",
    "title": "Proqnoz intervalları",
    "prompt": "multistep.py-dəki birbaşa modeli üç çıxış başlığı ilə (10%, 50%, 90% kvantillər) kvantil itkisi (pinball loss) ilə öyrədin. 2024-də həqiqi qiymətlərin neçə faizi 10–90% intervalına düşür?",
    "kind": "coding",
    "difficulty": "advanced",
    "estimatedDuration": 45,
    "chapterId": "ch13",
    "lessonId": "ch13.multi-step"
  },
  {
    "id": "ch13.ex.copy-task",
    "title": "Yaddaş tapşırığı",
    "prompt": "Sintetik “yaddaş” tapşırığı qurun: ardıcıllığın əvvəlində bir rəqəm görünür, sonra T addım sıfırlar gəlir, model sonda həmin rəqəmi qaytarmalıdır. T = 10, 50, 100 üçün RNN, LSTM və GRU-nun dəqiqliyini müqayisə edin.",
    "kind": "research",
    "difficulty": "advanced",
    "estimatedDuration": 45,
    "chapterId": "ch13",
    "lessonId": "ch13.long-sequences"
  }
];
