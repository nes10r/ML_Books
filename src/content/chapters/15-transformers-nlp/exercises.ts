import type { z } from "zod";
import type { exerciseSchema } from "@/lib/schemas";

export const chapter15Exercises: z.input<typeof exerciseSchema>[] = [
  {
    "id": "ch15.ex.rope",
    "title": "Fırlanan mövqe kodları (RoPE)",
    "prompt": "attention_from_scratch.py-yə RoPE əlavə edin: sorğu və açar vektorlarının hər koordinat cütünü mövqeyə mütənasib bucaqla fırladın. Göstərin ki, q(m)·k(n) yalnız m − n fərqindən asılıdır (müxtəlif m, n ilə yoxlayın).",
    "kind": "coding",
    "difficulty": "advanced",
    "estimatedDuration": 45,
    "chapterId": "ch15",
    "lessonId": "ch15.transformer"
  },
  {
    "id": "ch15.ex.transformer-size",
    "title": "Transformerin ölçüsü və məlumat",
    "prompt": "transformer_dates.py-də təlim nümunələrinin sayını 2 000, 5 000, 12 000 edin və hər biri üçün transformer ilə Fəsil 14-dəki diqqətli RNN-in tam uyğunluğunu müqayisə edin. Hansı model az məlumatla daha yaxşıdır? Niyə?",
    "kind": "research",
    "difficulty": "advanced",
    "estimatedDuration": 50,
    "chapterId": "ch15",
    "lessonId": "ch15.translation"
  },
  {
    "id": "ch15.ex.bert-finetune",
    "title": "Kiçik BERT-i sentiment üçün incə tənzimləyin",
    "prompt": "bert_mlm.py-dəki öncədən öyrədilmiş kiçik kodlayıcıya [CLS] üzərində təsnifat başlığı əlavə edin və Fəsil 14-dəki sintetik rəylərdə incə tənzimləyin. Eyni arxitekturanı sıfırdan öyrədilmiş versiya ilə 200 və 2 000 etiketli nümunədə müqayisə edin.",
    "kind": "coding",
    "difficulty": "advanced",
    "estimatedDuration": 60,
    "chapterId": "ch15",
    "lessonId": "ch15.encoder-only"
  },
  {
    "id": "ch15.ex.gpt-scaling",
    "title": "Kiçik GPT-nin miqyaslanması",
    "prompt": "mini_gpt.py-də qat sayını 2, 4, 6, yerləşdirmə ölçüsünü 64, 128, 192 edin və ən yaxşı validasiya çaşqınlığını parametr sayına görə qrafikdə göstərin. Kontekst uzunluğunun (64, 128, 256) təsirini də yoxlayın.",
    "kind": "research",
    "difficulty": "advanced",
    "estimatedDuration": 60,
    "chapterId": "ch15",
    "lessonId": "ch15.decoder-only"
  },
  {
    "id": "ch15.ex.mini-rag",
    "title": "Mini RAG çatbotu",
    "prompt": "chat_alignment.py-dəki simvol n-qramlı axtarışı istifadə edərək sual üçün ən uyğun 3 abzası tapın və onları söhbət şablonunun sistem mesajına “Kontekst:” kimi əlavə edin. İnternet varsa, kiçik açıq modellə (məs. Hugging Face pipeline) cavab yaradın və kontekstli/kontekstsiz cavabları müqayisə edin.",
    "kind": "research",
    "difficulty": "advanced",
    "estimatedDuration": 60,
    "chapterId": "ch15",
    "lessonId": "ch15.chatbots"
  }
];
