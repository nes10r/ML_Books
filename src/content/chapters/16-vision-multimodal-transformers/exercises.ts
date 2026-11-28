import type { z } from "zod";
import type { exerciseSchema } from "@/lib/schemas";

export const chapter16Exercises: z.input<typeof exerciseSchema>[] = [
  {
    "id": "ch16.ex.patch-size",
    "title": "Yamaq ölçüsünün təsiri",
    "prompt": "vit_digits.py-də yamaq ölçüsünü 1 (64 token), 2 (16 token) və 4 (4 token) edin. Dəqiqliyi, parametr sayını və təlim vaxtını müqayisə edin. Diqqət çəkilərini (need_weights) son qatdan çıxarıb [CLS] tokeninin hansı yamaqlara baxdığını göstərin.",
    "kind": "research",
    "difficulty": "advanced",
    "estimatedDuration": 45,
    "chapterId": "ch16",
    "lessonId": "ch16.vit"
  },
  {
    "id": "ch16.ex.deit-distill",
    "title": "DeiT tipli distillyasiya",
    "prompt": "vit_digits.py-dəki CNN-i müəllim kimi istifadə edin: ViT-in itkisinə müəllimin yumşaq proqnozları ilə KL-divergensiya əlavə edin (T = 2). 300 etiketli rejimdə ViT-in dəqiqliyi necə dəyişir?",
    "kind": "coding",
    "difficulty": "advanced",
    "estimatedDuration": 45,
    "chapterId": "ch16",
    "lessonId": "ch16.efficient"
  },
  {
    "id": "ch16.ex.mask-ratio",
    "title": "Maskalama nisbəti",
    "prompt": "mae_pretraining.py-də maskalama nisbətini 0.25, 0.5, 0.75, 0.9 edin və hər biri üçün 50 və 300 etiketli xətti yoxlama nəticəsini cədvəldə göstərin. Hansı nisbət ən faydalı təsvirlər verir? MAE məqaləsinin nəticəsi ilə müqayisə edin.",
    "kind": "research",
    "difficulty": "advanced",
    "estimatedDuration": 50,
    "chapterId": "ch16",
    "lessonId": "ch16.self-supervised"
  },
  {
    "id": "ch16.ex.clip-unseen",
    "title": "Görünməmiş sinif",
    "prompt": "clip_digits.py-də “doqquz” rəqəmini təlimdən tamamilə çıxarın (həm şəkillər, həm mətnlər). Sıfır-nümunəli təsnifatda 9-lar necə təsnif olunur? Mətn kodlayıcısı “doqquz” sözünü heç görməyibsə, bu, nə üçün mümkün deyil? Real CLIP-də bu problem niyə yoxdur?",
    "kind": "conceptual",
    "difficulty": "intermediate",
    "estimatedDuration": 30,
    "chapterId": "ch16",
    "lessonId": "ch16.clip"
  },
  {
    "id": "ch16.ex.vlm-try",
    "title": "Görmə–dil modelini sınayın",
    "prompt": "İnternet varsa: Hugging Face-dən kiçik açıq görmə–dil modelini (məs. image-text-to-text pipeline) yükləyin və Fəsil 12-nin bir neçə şəkli haqqında Azərbaycan və ingilis dillərində suallar verin. Cavabların keyfiyyətini və halüsinasiyaları müqayisə edin.",
    "kind": "research",
    "difficulty": "intermediate",
    "estimatedDuration": 40,
    "chapterId": "ch16",
    "lessonId": "ch16.multimodal"
  }
];
