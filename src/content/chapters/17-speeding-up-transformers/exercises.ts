import type { z } from "zod";
import type { exerciseSchema } from "@/lib/schemas";

export const chapter17Exercises: z.input<typeof exerciseSchema>[] = [
  {
    "id": "ch17.ex.amp",
    "title": "autocast ilə təlim",
    "prompt": "GPU varsa: Fəsil 10-dakı image_classifier.py-də təlim dövrünü torch.autocast(\"cuda\", dtype=torch.bfloat16) ilə əhatə edin və fp32 ilə vaxtı və dəqiqliyi müqayisə edin. fp16 üçün torch.amp.GradScaler əlavə edin. GPU yoxdursa, memory_precision.py-yə fp16 ilə 0.1-in toplanmasını əlavə edin və bf16 ilə müqayisə edin.",
    "kind": "research",
    "difficulty": "intermediate",
    "estimatedDuration": 35,
    "chapterId": "ch17",
    "lessonId": "ch17.budget"
  },
  {
    "id": "ch17.ex.per-channel",
    "title": "Kanallar üzrə kvantlaşdırma",
    "prompt": "quantization.py-yə hər çıxış neyronu (sətir) üçün ayrı miqyaslı int4 kvantlaşdırma əlavə edin və onu bütöv tensor və 64-lük qruplarla müqayisə edin: nisbi xəta, əlavə yaddaş (miqyaslar) və MLP-nin test dəqiqliyi.",
    "kind": "coding",
    "difficulty": "advanced",
    "estimatedDuration": 40,
    "chapterId": "ch17",
    "lessonId": "ch17.quantization"
  },
  {
    "id": "ch17.ex.flash-block",
    "title": "Blok ölçüsü və ədədi dəqiqlik",
    "prompt": "kv_cache.py-dəki onlayn softmax-ı float16-da yazın və blok ölçüsünü 16, 128, 1024 edin. Adi (tam) softmax ilə maks. fərqi ölçün. Maksimumun çıxılması (m_new) olmasa nə baş verir?",
    "kind": "coding",
    "difficulty": "advanced",
    "estimatedDuration": 40,
    "chapterId": "ch17",
    "lessonId": "ch17.attention"
  },
  {
    "id": "ch17.ex.lora-rank",
    "title": "LoRA ranqı və hansı qatlar",
    "prompt": "distill_lora_prune.py-də LoRA-nı yalnız birinci, yalnız sonuncu və bütün qatlara tətbiq edin; r = 1, 4, 16, 64 üçün nəticəni cədvəldə göstərin. Tərsinə çevrilmiş şəkillər tapşırığında hansı qatın uyğunlaşdırılması ən vacibdir? Niyə?",
    "kind": "research",
    "difficulty": "advanced",
    "estimatedDuration": 45,
    "chapterId": "ch17",
    "lessonId": "ch17.smaller"
  },
  {
    "id": "ch17.ex.spec-acceptance",
    "title": "Qəbul nisbəti və sürət",
    "prompt": "speculative.py-də qaralama modelinin küyünü (0.6) 0, 0.3, 1, 2 edin. Hər biri üçün qəbul nisbətini və böyük modelin çağırışına düşən token sayını k = 2, 4, 8 üçün qrafikdə göstərin. Qaralama modeli böyük modelin 1/10 dəyərindədirsə, ən sərfəli k hansıdır?",
    "kind": "coding",
    "difficulty": "intermediate",
    "estimatedDuration": 35,
    "chapterId": "ch17",
    "lessonId": "ch17.scaling"
  }
];
