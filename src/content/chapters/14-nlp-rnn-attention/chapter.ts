import type { ChapterInput } from "@/lib/schemas";

export const chapter14: ChapterInput = {
  "id": "ch14",
  "slug": "nlp-rnn-attention",
  "number": 14,
  "partId": "part-2",
  "title": "RNN və diqqət mexanizmi ilə NLP",
  "description": "Simvol səviyyəli dil modeli və temperaturla mətn generasiyası; tokenləşdirmə (simvol, söz, BPE); sentiment analizi, doldurma və ikitərəfli RNN-lər; kodlayıcı–dekodlayıcı, şüa axtarışı və diqqət mexanizmi.",
  "estimatedDuration": 270,
  "difficulty": "advanced",
  "status": "published",
  "bookReference": {
    "chapter": 14,
    "originalTitle": "Natural Language Processing with RNNs and Attention"
  },
  "tags": [
    "NLP",
    "char-RNN",
    "BPE",
    "seq2seq",
    "attention"
  ],
  "prerequisites": [
    {
      "kind": "chapter",
      "chapterId": "ch13"
    }
  ],
  "learningObjectives": [
    {
      "id": "ch14.obj.lm",
      "text": "Simvol səviyyəli dil modeli öyrədib temperaturla mətn yaratmaq",
      "level": "apply"
    },
    {
      "id": "ch14.obj.tokens",
      "text": "Tokenləşdirmə üsullarını (simvol, söz, alt-söz) müqayisə edib BPE-nin işini izah etmək",
      "level": "understand"
    },
    {
      "id": "ch14.obj.classify",
      "text": "Doldurma və maskalarla mətn təsnifatçısı qurmaq və söz sırasının vacibliyini göstərmək",
      "level": "apply"
    },
    {
      "id": "ch14.obj.seq2seq",
      "text": "Kodlayıcı–dekodlayıcı modelini, şüa axtarışını və diqqət mexanizmini izah edib tətbiq etmək",
      "level": "apply"
    }
  ],
  "mediaReferences": [
    "ch14.media.encoder-decoder-attention"
  ],
  "interactiveDemoReferences": [
    "bpe-tokenizer",
    "beam-search",
    "attention-explorer"
  ],
  "githubReferences": [],
  "quizIds": [
    "ch14.quiz.final"
  ],
  "lessons": [
    {
      "id": "ch14.char-rnn",
      "slug": "char-rnn",
      "title": "Simvol səviyyəli dil modeli",
      "description": "Dil modelləri, təlim məlumatının hazırlanması, yerləşdirmə (embedding) qatı, GRU ilə növbəti simvolun proqnozu, çaşqınlıq və temperaturla generasiya.",
      "type": "code-lab",
      "estimatedDuration": 55,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "nn.Embedding",
        "perplexity",
        "temperature"
      ],
      "prerequisites": [
        {
          "kind": "chapter",
          "chapterId": "ch13"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch14.char-rnn.obj1",
          "text": "Dil modelinin təlim məlumatını (giriş və 1 addım sürüşmüş hədəf) qurmaq",
          "level": "apply"
        },
        {
          "id": "ch14.char-rnn.obj2",
          "text": "Temperaturun generasiyaya təsirini izah etmək",
          "level": "understand"
        }
      ],
      "sections": [
        {
          "id": "language-models",
          "title": "Dil modelləri",
          "kind": "concept"
        },
        {
          "id": "dataset",
          "title": "Təlim məlumatı",
          "kind": "step-by-step"
        },
        {
          "id": "embeddings",
          "title": "Yerləşdirmələr",
          "kind": "concept"
        },
        {
          "id": "generation",
          "title": "Generasiya və temperatur",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: char-RNN",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "natural-language-processing",
        "language-model",
        "char-rnn",
        "word-embedding",
        "embedding-layer",
        "temperature",
        "perplexity"
      ],
      "codeExampleIds": [
        "ch14.code.corpus",
        "ch14.code.char"
      ],
      "quizId": "ch14.quiz.char-rnn",
      "exerciseIds": [
        "ch14.ex.stateful"
      ],
      "resourceIds": [
        "res.pytorch-rnn"
      ]
    },
    {
      "id": "ch14.tokenization",
      "slug": "tokenization",
      "title": "Tokenləşdirmə",
      "description": "Simvol, söz və alt-söz səviyyəli tokenləşdirmə; BPE alqoritmi; hazır tokenləşdiricilər (Hugging Face).",
      "type": "visual-simulation",
      "estimatedDuration": 50,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "BPE",
        "WordPiece",
        "Tokenizers"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch14.char-rnn"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch14.tokenization.obj1",
          "text": "Tokenləşdirmə səviyyələrinin üstünlük və çatışmazlıqlarını müqayisə etmək",
          "level": "analyze"
        },
        {
          "id": "ch14.tokenization.obj2",
          "text": "BPE birləşmələrini addım-addım tətbiq etmək",
          "level": "apply"
        }
      ],
      "sections": [
        {
          "id": "levels",
          "title": "Simvollar, sözlər, alt-sözlər",
          "kind": "concept"
        },
        {
          "id": "bpe",
          "title": "BPE alqoritmi",
          "kind": "step-by-step"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: BPE",
          "kind": "visualization"
        },
        {
          "id": "pretrained",
          "title": "Hazır tokenləşdiricilər",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: sıfırdan BPE",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "tokenization",
        "subword-tokenization",
        "byte-pair-encoding"
      ],
      "interactiveDemoReferences": [
        "bpe-tokenizer"
      ],
      "codeExampleIds": [
        "ch14.code.tok"
      ],
      "quizId": "ch14.quiz.tokenization",
      "exerciseIds": [
        "ch14.ex.bpe-lm"
      ],
      "resourceIds": [
        "res.hf-tokenizers",
        "res.hf-course"
      ]
    },
    {
      "id": "ch14.sentiment",
      "slug": "sentiment-analysis",
      "title": "Sentiment analizi",
      "description": "Ardıcıllıqdan-vektora təsnifat: söz çantası ilə müqayisə, doldurma və paketləmə, ikitərəfli RNN-lər, öncədən öyrədilmiş yerləşdirmələr və Hugging Face boru kəmərləri.",
      "type": "code-lab",
      "estimatedDuration": 50,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "pack_padded_sequence",
        "bidirectional",
        "pipeline"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch14.tokenization"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch14.sentiment.obj1",
          "text": "Dəyişən uzunluqlu mətnləri doldurma və paketləmə ilə emal etmək",
          "level": "apply"
        },
        {
          "id": "ch14.sentiment.obj2",
          "text": "Söz sırasını nəzərə alan modelin söz çantasından üstünlüyünü göstərmək",
          "level": "analyze"
        }
      ],
      "sections": [
        {
          "id": "task",
          "title": "Tapşırıq və məlumat",
          "kind": "concept"
        },
        {
          "id": "padding",
          "title": "Doldurma və maskalar",
          "kind": "concept"
        },
        {
          "id": "bidirectional",
          "title": "İkitərəfli RNN-lər",
          "kind": "concept"
        },
        {
          "id": "pretrained",
          "title": "Öncədən öyrədilmiş modellər",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: söz çantası vs GRU",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "sentiment-analysis",
        "padding-mask",
        "bidirectional-rnn",
        "transfer-learning"
      ],
      "codeExampleIds": [
        "ch14.code.sentiment"
      ],
      "quizId": "ch14.quiz.sentiment",
      "exerciseIds": [
        "ch14.ex.sentiment-hard"
      ],
      "resourceIds": [
        "res.hf-course"
      ]
    },
    {
      "id": "ch14.encoder-decoder",
      "slug": "encoder-decoder",
      "title": "Kodlayıcı–dekodlayıcı və şüa axtarışı",
      "description": "Neyron maşın tərcüməsinin quruluşu, müəllim məcburiyyəti, acgöz dekodlama və şüa axtarışı; sözlə yazılmış tarixləri çevirən model.",
      "type": "visual-simulation",
      "estimatedDuration": 55,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "teacher forcing",
        "beam search"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch14.sentiment"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch14.encoder-decoder.obj1",
          "text": "Kodlayıcı–dekodlayıcının təlim və proqnoz rejimlərini izah etmək",
          "level": "understand"
        },
        {
          "id": "ch14.encoder-decoder.obj2",
          "text": "Acgöz dekodlama ilə şüa axtarışını müqayisə etmək",
          "level": "analyze"
        }
      ],
      "sections": [
        {
          "id": "nmt",
          "title": "Kodlayıcı–dekodlayıcı arxitekturası",
          "kind": "concept"
        },
        {
          "id": "teacher-forcing",
          "title": "Müəllim məcburiyyəti",
          "kind": "concept"
        },
        {
          "id": "decoding",
          "title": "Acgöz dekodlama və şüa axtarışı",
          "kind": "concept"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: şüa axtarışı",
          "kind": "visualization"
        },
        {
          "id": "python",
          "title": "Python: tarixləri çevirən model",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "encoder-decoder",
        "teacher-forcing",
        "greedy-decoding",
        "beam-search",
        "sequence-to-sequence"
      ],
      "mediaReferences": [
        "ch14.media.encoder-decoder-attention"
      ],
      "interactiveDemoReferences": [
        "beam-search"
      ],
      "codeExampleIds": [
        "ch14.code.dates",
        "ch14.code.seq2seq"
      ],
      "quizId": "ch14.quiz.encoder-decoder",
      "exerciseIds": [
        "ch14.ex.beam-width"
      ],
      "resourceIds": [
        "res.pytorch-rnn"
      ]
    },
    {
      "id": "ch14.attention",
      "slug": "attention-mechanisms",
      "title": "Diqqət mexanizmi",
      "description": "Darboğaz problemi, Bahdanau və Luong diqqəti, diqqət çəkilərinin hesablanması və onların təfsiri.",
      "type": "visual-simulation",
      "estimatedDuration": 50,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "Bahdanau",
        "Luong",
        "alignment"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch14.encoder-decoder"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch14.attention.obj1",
          "text": "Diqqət çəkilərinin və kontekst vektorunun hesablanmasını izah etmək",
          "level": "understand"
        },
        {
          "id": "ch14.attention.obj2",
          "text": "Diqqət matrisini təfsir edərək modelin davranışını təhlil etmək",
          "level": "analyze"
        }
      ],
      "sections": [
        {
          "id": "bottleneck",
          "title": "Darboğaz problemi",
          "kind": "concept"
        },
        {
          "id": "mechanism",
          "title": "Diqqət necə işləyir",
          "kind": "math"
        },
        {
          "id": "variants",
          "title": "Bahdanau və Luong",
          "kind": "concept"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: diqqət matrisi",
          "kind": "visualization"
        },
        {
          "id": "python",
          "title": "Python: diqqətli model",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "attention-mechanism",
        "encoder-decoder",
        "bidirectional-rnn"
      ],
      "interactiveDemoReferences": [
        "attention-explorer"
      ],
      "codeExampleIds": [
        "ch14.code.attention"
      ],
      "quizId": "ch14.quiz.attention",
      "exerciseIds": [
        "ch14.ex.bahdanau"
      ],
      "resourceIds": [
        "res.attention-paper"
      ]
    }
  ]
};
