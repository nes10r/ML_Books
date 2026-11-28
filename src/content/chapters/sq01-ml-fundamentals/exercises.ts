import type { z } from "zod";
import type { exerciseSchema } from "@/lib/schemas";

export const sqChapter01Exercises: z.input<typeof exerciseSchema>[] = [
  {
    "id": "sq01.ex.own-tasks",
    "title": "Öz həyatınızdan məsələlər",
    "prompt": "Gündəlik həyatınızdan üç reqressiya və üç təsnifat məsələsi yazın. Hər biri üçün hansı xüsusiyyətləri istifadə edəcəyinizi və hədəfin nə olduğunu göstərin. Hansı məsələni hər iki formada qurmaq olar?",
    "kind": "conceptual",
    "difficulty": "beginner",
    "estimatedDuration": 15,
    "chapterId": "sq01",
    "lessonId": "sq01.what-is-ml"
  },
  {
    "id": "sq01.ex.split-change",
    "title": "Başqa bölgü ilə təkrarlayın",
    "prompt": "line_vs_squiggle.py faylında təlim/test bölgüsünü dəyişin: cüt indekslər əvəzinə ilk 12 nöqtə təlim, son 12 nöqtə test olsun. Cədvəli yenidən hesablayın. Nəticələr niyə bu qədər pisləşdi? (İpucu: modellər nəyi proqnozlaşdırmağa məcbur olur?)",
    "kind": "coding",
    "difficulty": "beginner",
    "estimatedDuration": 30,
    "chapterId": "sq01",
    "lessonId": "sq01.train-test"
  },
  {
    "id": "sq01.ex.bias-noise",
    "title": "Səs-küy və məlumat həcmi",
    "prompt": "bias_variance.py-də əvvəlcə səs-küyün standart kənarlaşmasını 0.35-dən 0.1-ə endirin, sonra hər təlim dəstindəki nöqtə sayını 12-dən 50-yə qaldırın. Hər dəfə yanlılıq² və dispersiya necə dəyişir? Nəticəni dərsdəki “müalicə” siyahısı ilə müqayisə edin.",
    "kind": "coding",
    "difficulty": "beginner",
    "estimatedDuration": 30,
    "chapterId": "sq01",
    "lessonId": "sq01.bias-variance"
  }
];
