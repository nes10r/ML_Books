import type { z } from "zod";
import type { exerciseSchema } from "@/lib/schemas";

export const chapter14Exercises: z.input<typeof exerciseSchema>[] = [
  {
    "id": "ch14.ex.stateful",
    "title": "Daha böyük kontekst",
    "prompt": "char_rnn.py-də ardıcıllıq uzunluğunu 50, 100, 200 edin və hər biri üçün ən yaxşı validasiya çaşqınlığını müqayisə edin. Sonra GRU-nu 2 qatlı LSTM ilə əvəz edin. Hansı dəyişiklik daha çox kömək etdi?",
    "kind": "research",
    "difficulty": "intermediate",
    "estimatedDuration": 40,
    "chapterId": "ch14",
    "lessonId": "ch14.char-rnn"
  },
  {
    "id": "ch14.ex.bpe-lm",
    "title": "BPE tokenləri ilə dil modeli",
    "prompt": "tokenization.py-dəki BPE birləşmələri ilə korpusu tokenləşdirin və char_rnn.py-dəki modeli simvollar əvəzinə BPE tokenləri üzərində öyrədin. Generasiya edilmiş mətndəki sözlərin neçə faizi korpusda mövcuddur? Simvol modeli ilə müqayisə edin.",
    "kind": "coding",
    "difficulty": "advanced",
    "estimatedDuration": 50,
    "chapterId": "ch14",
    "lessonId": "ch14.tokenization"
  },
  {
    "id": "ch14.ex.sentiment-hard",
    "title": "Daha çətin sentiment məlumatı",
    "prompt": "sentiment.py-dəki generatora ikiqat inkar (“pis deyildi deyə bilmərəm”) və üç hissəli cümlələr əlavə edin. Birtərəfli və ikitərəfli GRU-nun, həmçinin bigram söz çantasının nəticələrini müqayisə edin. İkitərəfli model indi fərq yaradırmı?",
    "kind": "research",
    "difficulty": "intermediate",
    "estimatedDuration": 35,
    "chapterId": "ch14",
    "lessonId": "ch14.sentiment"
  },
  {
    "id": "ch14.ex.beam-width",
    "title": "Şüanın eni və uzunluq cəzası",
    "prompt": "seq2seq_dates.py-də təlimi 3 dövrlə məhdudlaşdırın (model az əmin olsun) və şüa eni k = 1, 3, 5, 10 üçün tam uyğunluğu ölçün. Uzunluq normallaşdırması (log-ehtimalı uzunluğa bölmək) nəticəyə necə təsir edir?",
    "kind": "coding",
    "difficulty": "advanced",
    "estimatedDuration": 40,
    "chapterId": "ch14",
    "lessonId": "ch14.encoder-decoder"
  },
  {
    "id": "ch14.ex.bahdanau",
    "title": "Bahdanau diqqəti",
    "prompt": "attention_dates.py-də Luong “general” balını Bahdanau additiv balı ilə əvəz edin: score = vᵀ tanh(W₁ z + W₂ e). Dəqiqliyi, təlim sürətini və diqqət matrislərinin kəskinliyini müqayisə edin.",
    "kind": "coding",
    "difficulty": "advanced",
    "estimatedDuration": 45,
    "chapterId": "ch14",
    "lessonId": "ch14.attention"
  }
];
