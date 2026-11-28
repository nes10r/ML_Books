import type { z } from "zod";
import type { exerciseSchema } from "@/lib/schemas";

export const chapter11Exercises: z.input<typeof exerciseSchema>[] = [
  {
    "id": "ch11.ex.init-experiment",
    "title": "Başlanğıcın statistikası",
    "prompt": "init_activations.py-dəki 20 qatlı şəbəkə üçün hər qatın aktivasiyalarının std-sini və qradiyent normasını qrafikdə göstərin (tanh + Glorot, ReLU + He, ReLU + Glorot, SELU + LeCun). Qatların sayını 50-yə qaldırın: hansı kombinasiya sağlam qalır?",
    "kind": "coding",
    "difficulty": "intermediate",
    "estimatedDuration": 30,
    "chapterId": "ch11",
    "lessonId": "ch11.vanishing-gradients"
  },
  {
    "id": "ch11.ex.bn-placement",
    "title": "BatchNorm aktivasiyadan əvvəl, yoxsa sonra?",
    "prompt": "batchnorm_clipping.py-də BatchNorm-u aktivasiyadan sonra yerləşdirin və nəticəni müqayisə edin. Sonra BatchNorm-dan əvvəlki Linear qatlarda bias=False edin: parametr sayı necə dəyişdi, nəticə dəyişdimi? Niyə?",
    "kind": "research",
    "difficulty": "intermediate",
    "estimatedDuration": 30,
    "chapterId": "ch11",
    "lessonId": "ch11.normalization"
  },
  {
    "id": "ch11.ex.transfer-depth",
    "title": "Neçə qatı köçürməli?",
    "prompt": "transfer_learning.py-dəki 8/9 təcrübəsində A modelinin yalnız birinci, ilk iki və bütün üç gizli qatını köçürün (qalanları yenidən başlansın). Hansı halda mənfi köçürmə yox olur? Nəticəni aşağı və yuxarı qatların öyrəndiyi əlamətlərin ümumiliyi ilə izah edin.",
    "kind": "research",
    "difficulty": "advanced",
    "estimatedDuration": 40,
    "chapterId": "ch11",
    "lessonId": "ch11.transfer"
  },
  {
    "id": "ch11.ex.lr-finder",
    "title": "Öyrənmə sürəti axtarışı və 1cycle",
    "prompt": "Rəqəmlər üzrə MLP üçün öyrənmə sürəti axtarışı edin (η-nı hər paketdə 10⁻⁵-dən 10-a qədər eksponensial artırın, itkini qeyd edin). Tapdığınız maksimal η ilə OneCycleLR qurun və schedules.py-dəki nəticə ilə müqayisə edin.",
    "kind": "coding",
    "difficulty": "advanced",
    "estimatedDuration": 40,
    "chapterId": "ch11",
    "lessonId": "ch11.optimizers"
  },
  {
    "id": "ch11.ex.mc-dropout-reject",
    "title": "Qeyri-müəyyən proqnozlardan imtina",
    "prompt": "regularization.py-dəki MC dropout modeli üçün: seçilmiş sinfin std-si ən böyük olan 10% test nümunəsini “insana göndərin” (proqnozdan imtina edin). Qalan 90%-də dəqiqlik nə qədərdir? 0–50% imtina payı üçün dəqiqlik əyrisini çəkin.",
    "kind": "coding",
    "difficulty": "intermediate",
    "estimatedDuration": 30,
    "chapterId": "ch11",
    "lessonId": "ch11.regularization"
  }
];
