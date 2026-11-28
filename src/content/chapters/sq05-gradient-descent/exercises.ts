import type { z } from "zod";
import type { exerciseSchema } from "@/lib/schemas";

export const sqChapter05Exercises: z.input<typeof exerciseSchema>[] = [
  {
    "id": "sq05.ex.gd-hand",
    "title": "Üç addımı əl ilə atın",
    "prompt": "Nöqtələr (1, 3), (2, 5), (3, 6); meyl 1.5 sabitdir. Başlanğıc kəsişmə 0, öyrənmə sürəti 0.1. Üç addımın hər biri üçün qalıqları, törəməni, addım ölçüsünü və yeni kəsişməni hesablayın. Dəqiq cavab (ən kiçik kvadratlar kəsişməsi) nədir? Hansı öyrənmə sürətindən sonra alqoritm dağılır?",
    "kind": "conceptual",
    "difficulty": "intermediate",
    "estimatedDuration": 20,
    "chapterId": "sq05",
    "lessonId": "sq05.intercept"
  },
  {
    "id": "sq05.ex.numeric-grad",
    "title": "Törəməni ədədi yoxlayın",
    "prompt": "Python funksiyası yazın: ssr(b, m, x, y). Zəncir qaydası ilə tapılmış analitik törəmələri (−2Σr və −2Σx·r) ədədi təxminlə ((ssr(b + h) − ssr(b − h)) / 2h) müqayisə edin. h = 1e-1, 1e-3, 1e-6, 1e-12 üçün xətanı çap edin. Niyə çox kiçik h xətanı yenidən artırır?",
    "kind": "coding",
    "difficulty": "intermediate",
    "estimatedDuration": 25,
    "chapterId": "sq05",
    "lessonId": "sq05.chain-rule"
  },
  {
    "id": "sq05.ex.scaling",
    "title": "Miqyasın təsiri",
    "prompt": "gd_both.py-də x-ləri 100-ə vurun (1, 2, 3 → 100, 200, 300). İşləyən ən böyük öyrənmə sürəti necə dəyişir və neçə addım lazımdır? Sonra x-i standartlaşdırıb təkrarlayın. Nəticəni dərsdəki “uzunsov vadi” izahı ilə əlaqələndirin.",
    "kind": "coding",
    "difficulty": "intermediate",
    "estimatedDuration": 30,
    "chapterId": "sq05",
    "lessonId": "sq05.two-params"
  },
  {
    "id": "sq05.ex.schedule",
    "title": "Öyrənmə sürəti cədvəli",
    "prompt": "sgd.py-də stoxastik variant üçün öyrənmə sürətini hər yeniləmədə azaldın: lr_t = lr_0 / (1 + t/100). 800 yeniləmədən sonra SSR sabit sürətlə müqayisədə necə dəyişir? Parametrlərin son 100 yeniləmədəki dəyişkənliyini (standart kənarlaşmasını) hər iki halda ölçün.",
    "kind": "coding",
    "difficulty": "intermediate",
    "estimatedDuration": 30,
    "chapterId": "sq05",
    "lessonId": "sq05.sgd"
  }
];
