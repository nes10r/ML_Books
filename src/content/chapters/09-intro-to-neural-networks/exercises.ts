import type { z } from "zod";
import type { exerciseSchema } from "@/lib/schemas";

export const chapter09Exercises: z.input<typeof exerciseSchema>[] = [
  {
    "id": "ch09.ex.logic-gates",
    "title": "Məntiqi şəbəkə",
    "prompt": "Yalnız hədd məntiqi vahidlərindən (TLU) istifadə edərək XOR-u hesablayan iki qatlı şəbəkə qurun: çəkiləri və sürüşmələri əl ilə seçin (ipucu: XOR = (A VƏ YA B) VƏ NOT(A VƏ B)). Kodda bütün 4 giriş üçün yoxlayın.",
    "kind": "conceptual",
    "difficulty": "beginner",
    "estimatedDuration": 20,
    "chapterId": "ch09",
    "lessonId": "ch09.neurons"
  },
  {
    "id": "ch09.ex.backprop-extend",
    "title": "Sıfırdan şəbəkəni genişləndirin",
    "prompt": "backprop_numpy.py-ni dəyişin: (1) ikinci gizli qat əlavə edin, (2) tanh əvəzinə ReLU istifadə edin, (3) tam paket əvəzinə 32 nümunəlik mini-paketlər. Qradiyent yoxlamasının hələ də ~10⁻⁷ olduğunu göstərin və test dəqiqliyini müqayisə edin.",
    "kind": "coding",
    "difficulty": "advanced",
    "estimatedDuration": 45,
    "chapterId": "ch09",
    "lessonId": "ch09.backprop"
  },
  {
    "id": "ch09.ex.regression-loss",
    "title": "Huber itkisi və kənar qiymətlər",
    "prompt": "Bakı mənzilləri məlumatına süni olaraq 30 çox bahalı (10× qiymət) mənzil əlavə edin. MLPRegressor (MSE) ilə SGDRegressor(loss=\"huber\") və ya PyTorch-da HuberLoss ilə öyrədilmiş modelin təmiz test dəstindəki RMSE-sini müqayisə edin.",
    "kind": "research",
    "difficulty": "intermediate",
    "estimatedDuration": 35,
    "chapterId": "ch09",
    "lessonId": "ch09.regression-mlp"
  },
  {
    "id": "ch09.ex.playground",
    "title": "Laboratoriya tapşırığı",
    "prompt": "Neyron şəbəkə laboratoriyasında spiral məlumatı üçün test dəqiqliyi ≥ 95% olan ən kiçik şəbəkəni tapın (parametr sayı ən az). ReLU və tanh üçün ayrıca cavab verin və qərar sahələrinin formasını təsvir edin.",
    "kind": "conceptual",
    "difficulty": "intermediate",
    "estimatedDuration": 20,
    "chapterId": "ch09",
    "lessonId": "ch09.classification-mlp"
  },
  {
    "id": "ch09.ex.lr-finder",
    "title": "Öyrənmə sürəti axtarışı",
    "prompt": "Rəqəmlər üzrə MLPClassifier(solver=\"sgd\") üçün öyrənmə sürəti axtarışı edin: η-nı 10⁻⁵-dən 10-a qədər 30 loqarifmik addımla dəyişin, hər biri üçün 1 dövr öyrədib itkini qeyd edin (partial_fit). İtkinin η-dan asılılıq qrafikini çəkin və optimal qiyməti seçin.",
    "kind": "coding",
    "difficulty": "intermediate",
    "estimatedDuration": 35,
    "chapterId": "ch09",
    "lessonId": "ch09.hyperparameters"
  }
];
