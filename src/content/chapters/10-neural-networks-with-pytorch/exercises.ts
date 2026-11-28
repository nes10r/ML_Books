import type { z } from "zod";
import type { exerciseSchema } from "@/lib/schemas";

export const chapter10Exercises: z.input<typeof exerciseSchema>[] = [
  {
    "id": "ch10.ex.broadcasting",
    "title": "Yayımlama ilə məsafə matrisi",
    "prompt": "(N, 2) formalı nöqtələr tensoru üçün dövrsüz, yalnız yayımlama ilə N×N cüt məsafələr matrisini hesablayın (ipucu: X[:, None, :] − X[None, :, :]). Nəticəni torch.cdist ilə yoxlayın və N = 2000 üçün vaxtı Python dövrü ilə müqayisə edin.",
    "kind": "coding",
    "difficulty": "intermediate",
    "estimatedDuration": 25,
    "chapterId": "ch10",
    "lessonId": "ch10.tensors"
  },
  {
    "id": "ch10.ex.autograd-check",
    "title": "Autograd-ı yoxlayın",
    "prompt": "f(x, y) = sin(x·y) + x² funksiyası üçün ∂f/∂x və ∂f/∂y-ni əl ilə tapın, sonra autograd ilə (x, y) = (1, 2) nöqtəsində hesablayıb müqayisə edin. torch.autograd.gradcheck ilə də yoxlayın (float64 lazımdır).",
    "kind": "coding",
    "difficulty": "beginner",
    "estimatedDuration": 20,
    "chapterId": "ch10",
    "lessonId": "ch10.autograd"
  },
  {
    "id": "ch10.ex.huber",
    "title": "Huber itkisi və öyrənmə sürəti cədvəli",
    "prompt": "linear_regression.py-də MSELoss-u nn.HuberLoss(delta=…) ilə əvəz edin və müxtəlif delta qiymətləri üçün test RMSE-ni müqayisə edin. Sonra torch.optim.lr_scheduler.StepLR əlavə edib yığılma sürətinə baxın.",
    "kind": "coding",
    "difficulty": "intermediate",
    "estimatedDuration": 30,
    "chapterId": "ch10",
    "lessonId": "ch10.linear-regression"
  },
  {
    "id": "ch10.ex.multi-output",
    "title": "Çoxlu çıxışlı model",
    "prompt": "Wide & Deep modelinə köməkçi çıxış əlavə edin: dərin yolun öz çıxışı da qiyməti proqnozlaşdırsın. Ümumi itki = 0.9·əsas + 0.1·köməkçi. forward() iki çıxış qaytarsın. Köməkçi itkinin dərin yolun təliminə təsirini müzakirə edin.",
    "kind": "coding",
    "difficulty": "advanced",
    "estimatedDuration": 40,
    "chapterId": "ch10",
    "lessonId": "ch10.mlp"
  },
  {
    "id": "ch10.ex.optuna",
    "title": "Optuna ilə axtarış",
    "prompt": "image_classifier.py-dəki sadə axtarışı Optuna ilə əvəz edin (pip install optuna): trial.suggest_float(\"lr\", 1e-4, 1e-1, log=True) və s. MedianPruner ilə zəif sınaqları erkən dayandırın. 30 sınaqdan sonra ən yaxşı nəticəni sadə axtarışla müqayisə edin.",
    "kind": "research",
    "difficulty": "advanced",
    "estimatedDuration": 45,
    "chapterId": "ch10",
    "lessonId": "ch10.image-classifier"
  }
];
