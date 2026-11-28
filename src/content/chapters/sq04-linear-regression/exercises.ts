import type { z } from "zod";
import type { exerciseSchema } from "@/lib/schemas";

export const sqChapter04Exercises: z.input<typeof exerciseSchema>[] = [
  {
    "id": "sq04.ex.ols-hand",
    "title": "Xətti əl ilə tapın",
    "prompt": "Nöqtələr: (1, 2), (2, 2), (3, 4), (4, 4). x̄, ȳ, Sxy və Sxx-i əl ilə hesablayıb ən kiçik kvadratlar xəttini tapın. Qalıqları və SSR-i hesablayın. Qalıqların cəminin sıfır olduğunu yoxlayın. Nəticəni np.polyfit ilə müqayisə edin.",
    "kind": "conceptual",
    "difficulty": "beginner",
    "estimatedDuration": 25,
    "chapterId": "sq04",
    "lessonId": "sq04.least-squares"
  },
  {
    "id": "sq04.ex.f-sim",
    "title": "F paylanmasını simulyasiya edin",
    "prompt": "Əlaqəsiz (x və y müstəqil normal) n = 10 nöqtəlik 10 000 nümunə yaradın və hər biri üçün F statistikasını hesablayın. F-lərin histoqramını scipy.stats.f.pdf(x, 1, 8) əyrisi ilə müqayisə edin. F > 70.6 olan nümunələrin payı tələbə məlumatının p-dəyəri ilə necə əlaqəlidir?",
    "kind": "coding",
    "difficulty": "beginner",
    "estimatedDuration": 35,
    "chapterId": "sq04",
    "lessonId": "sq04.significance"
  },
  {
    "id": "sq04.ex.cv-features",
    "title": "Xüsusiyyətləri çarpaz yoxlama ilə seçin",
    "prompt": "multiple_regression.py-dəki 7 kombinasiyanın hər biri üçün LOO çarpaz yoxlama MSE-sini hesablayın (cross_val_score, LeaveOneOut). Çarpaz yoxlamanın seçimi düzəldilmiş R²-ın seçimi ilə üst-üstə düşürmü? Ayaqqabı ölçüsü əlavə olunanda CV xətası necə dəyişir?",
    "kind": "coding",
    "difficulty": "beginner",
    "estimatedDuration": 35,
    "chapterId": "sq04",
    "lessonId": "sq04.multiple"
  }
];
