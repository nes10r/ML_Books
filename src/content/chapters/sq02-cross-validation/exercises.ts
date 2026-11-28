import type { z } from "zod";
import type { exerciseSchema } from "@/lib/schemas";

export const sqChapter02Exercises: z.input<typeof exerciseSchema>[] = [
  {
    "id": "sq02.ex.repeat",
    "title": "Test dəstinin ölçüsü",
    "prompt": "cv_basics.py-də test payını 0.25-dən 0.5-ə qaldırın və 100 bölgünü təkrarlayın. Düz xəttin “qalib” gəlmə sayı necə dəyişir? Hər iki modelin orta test xətası necə dəyişir? Nəticəni izah edin.",
    "kind": "coding",
    "difficulty": "beginner",
    "estimatedDuration": 25,
    "chapterId": "sq02",
    "lessonId": "sq02.why-cv"
  },
  {
    "id": "sq02.ex.manual-kfold",
    "title": "k-qatı əl ilə yazın",
    "prompt": "scikit-learn-in KFold və cross_val_score funksiyalarından istifadə etmədən, yalnız NumPy ilə 4-qat çarpaz yoxlama funksiyası yazın: indeksləri qarışdırın, 4 hissəyə bölün, hər hissə üçün np.polyfit ilə öyrədin və MSE hesablayın. Nəticəni cross_val_score ilə müqayisə edin.",
    "kind": "coding",
    "difficulty": "beginner",
    "estimatedDuration": 40,
    "chapterId": "sq02",
    "lessonId": "sq02.k-fold"
  },
  {
    "id": "sq02.ex.repeated",
    "title": "Təkrarlanan çarpaz yoxlama",
    "prompt": "cv_tuning.py-də KFold əvəzinə RepeatedKFold(n_splits=5, n_repeats=20) istifadə edin. Seçilmiş dərəcə dəyişirmi? cv_results_['std_test_score'] sütununa baxın: dərəcə 2, 3 və 4 arasındakı fərq statistik baxımdan etibarlıdırmı?",
    "kind": "coding",
    "difficulty": "beginner",
    "estimatedDuration": 30,
    "chapterId": "sq02",
    "lessonId": "sq02.loo-tuning"
  }
];
