import type { ChapterInput } from "@/lib/schemas";

export const chapter15: ChapterInput = {
  "id": "ch15",
  "slug": "transformers-nlp",
  "number": 15,
  "partId": "part-2",
  "title": "NLP və çatbotlar üçün transformerlər",
  "description": "Transformer arxitekturası (özünə diqqət, çoxbaşlı diqqət, mövqe kodlaşdırması), tərcümə üçün transformer, BERT və yalnız kodlayıcılı modellər, GPT və böyük dil modelləri, nümunə götürmə strategiyaları, SFT, RLHF, DPO və çatbot sistemləri (RAG, alətlər, MCP).",
  "estimatedDuration": 300,
  "difficulty": "advanced",
  "status": "published",
  "bookReference": {
    "chapter": 15,
    "originalTitle": "Transformers for Natural Language Processing and Chatbots"
  },
  "tags": [
    "transformer",
    "BERT",
    "GPT",
    "LLM",
    "DPO",
    "RAG"
  ],
  "prerequisites": [
    {
      "kind": "chapter",
      "chapterId": "ch14"
    }
  ],
  "learningObjectives": [
    {
      "id": "ch15.obj.arch",
      "text": "Transformerin komponentlərini (özünə diqqət, çoxbaşlı diqqət, mövqe kodları, FFN, maskalar) izah edib implementasiya etmək",
      "level": "apply"
    },
    {
      "id": "ch15.obj.families",
      "text": "Yalnız kodlayıcılı, yalnız dekodlayıcılı və kodlayıcı–dekodlayıcı modelləri və onların öncədən öyrədilmə tapşırıqlarını müqayisə etmək",
      "level": "analyze"
    },
    {
      "id": "ch15.obj.generation",
      "text": "Dil modelindən mətn yaratmaq üçün nümunə götürmə strategiyalarını seçmək",
      "level": "apply"
    },
    {
      "id": "ch15.obj.chat",
      "text": "Baza modelin çatbota çevrilməsini (SFT, RLHF, DPO) və çatbot sisteminin komponentlərini izah etmək",
      "level": "understand"
    }
  ],
  "mediaReferences": [
    "ch15.media.transformer"
  ],
  "interactiveDemoReferences": [
    "self-attention",
    "positional-encoding",
    "sampling-strategies"
  ],
  "githubReferences": [],
  "quizIds": [
    "ch15.quiz.final"
  ],
  "lessons": [
    {
      "id": "ch15.transformer",
      "slug": "transformer-architecture",
      "title": "Transformer arxitekturası",
      "description": "Özünə diqqət, sorğu–açar–qiymət, miqyaslanmış skalyar hasil diqqəti, maskalar, çoxbaşlı diqqət, mövqe kodlaşdırması, FFN, qalıq bağlantıları və LayerNorm.",
      "type": "visual-simulation",
      "estimatedDuration": 70,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "self-attention",
        "multi-head",
        "positional encoding"
      ],
      "prerequisites": [
        {
          "kind": "chapter",
          "chapterId": "ch14"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch15.transformer.obj1",
          "text": "Miqyaslanmış skalyar hasil diqqətini və maskaları hesablamaq",
          "level": "apply"
        },
        {
          "id": "ch15.transformer.obj2",
          "text": "Transformer blokunun hər komponentinin rolunu izah etmək",
          "level": "understand"
        }
      ],
      "sections": [
        {
          "id": "overview",
          "title": "“Sizə yalnız diqqət lazımdır”",
          "kind": "concept"
        },
        {
          "id": "attention",
          "title": "Özünə diqqət",
          "kind": "math"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: özünə diqqət",
          "kind": "visualization"
        },
        {
          "id": "multi-head",
          "title": "Çoxbaşlı diqqət",
          "kind": "concept"
        },
        {
          "id": "positional",
          "title": "Mövqe kodlaşdırması",
          "kind": "math"
        },
        {
          "id": "architecture",
          "title": "Blokun qalan hissələri",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: diqqət sıfırdan",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "transformer-architecture",
        "self-attention",
        "scaled-dot-product-attention",
        "causal-mask",
        "multi-head-attention",
        "positional-encoding",
        "residual-connection",
        "layer-normalization"
      ],
      "mediaReferences": [
        "ch15.media.transformer"
      ],
      "interactiveDemoReferences": [
        "self-attention",
        "positional-encoding"
      ],
      "codeExampleIds": [
        "ch15.code.attention"
      ],
      "quizId": "ch15.quiz.transformer",
      "exerciseIds": [
        "ch15.ex.rope"
      ],
      "resourceIds": [
        "res.attention-is-all-you-need",
        "res.illustrated-transformer"
      ]
    },
    {
      "id": "ch15.translation",
      "slug": "transformer-translation",
      "title": "Tərcümə üçün transformer",
      "description": "nn.Transformer ilə kodlayıcı–dekodlayıcı model: maskalar, təlim və dekodlama; Fəsil 14-dəki RNN modelləri ilə müqayisə.",
      "type": "code-lab",
      "estimatedDuration": 45,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "nn.Transformer",
        "masks"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch15.transformer"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch15.translation.obj1",
          "text": "nn.Transformer üçün doldurma və səbəbli maskaları düzgün qurmaq",
          "level": "apply"
        },
        {
          "id": "ch15.translation.obj2",
          "text": "Transformeri RNN əsaslı modellərlə müqayisə etmək",
          "level": "evaluate"
        }
      ],
      "sections": [
        {
          "id": "model",
          "title": "Modelin quruluşu",
          "kind": "step-by-step"
        },
        {
          "id": "masks",
          "title": "Maskalar",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: tarix çevirən transformer",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "transformer-architecture",
        "encoder-decoder",
        "causal-mask",
        "padding-mask"
      ],
      "codeExampleIds": [
        "ch15.code.dates",
        "ch15.code.transformer"
      ],
      "quizId": "ch15.quiz.translation",
      "exerciseIds": [
        "ch15.ex.transformer-size"
      ],
      "resourceIds": [
        "res.pytorch-docs"
      ]
    },
    {
      "id": "ch15.encoder-only",
      "slug": "bert",
      "title": "Yalnız kodlayıcılı transformerlər: BERT",
      "description": "BERT-in arxitekturası, maskalanmış dil modelləşdirməsi, incə tənzimləmə və digər kodlayıcı modellər; kiçik MLM təcrübəsi.",
      "type": "code-lab",
      "estimatedDuration": 55,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "BERT",
        "MLM",
        "fine-tuning"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch15.translation"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch15.encoder-only.obj1",
          "text": "MLM maskalama qaydasını (15%, 80/10/10) tətbiq etmək",
          "level": "apply"
        },
        {
          "id": "ch15.encoder-only.obj2",
          "text": "Kodlayıcı modelləri anlama tapşırıqlarına uyğunlaşdırmaq",
          "level": "apply"
        }
      ],
      "sections": [
        {
          "id": "bert",
          "title": "BERT",
          "kind": "concept"
        },
        {
          "id": "pretraining",
          "title": "Öncədən öyrətmə",
          "kind": "concept"
        },
        {
          "id": "fine-tuning",
          "title": "İncə tənzimləmə",
          "kind": "step-by-step"
        },
        {
          "id": "others",
          "title": "Digər kodlayıcı modellər",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: kiçik BERT",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "encoder-only-transformer",
        "bert",
        "masked-language-modeling",
        "fine-tuning",
        "self-supervised-learning"
      ],
      "codeExampleIds": [
        "ch15.code.bert"
      ],
      "quizId": "ch15.quiz.encoder-only",
      "exerciseIds": [
        "ch15.ex.bert-finetune"
      ],
      "resourceIds": [
        "res.bert-paper",
        "res.hf-transformers"
      ]
    },
    {
      "id": "ch15.decoder-only",
      "slug": "gpt-and-llms",
      "title": "GPT və böyük dil modelləri",
      "description": "Yalnız dekodlayıcılı transformerlər, GPT-1-dən GPT-3-ə, miqyaslanma, sıfır- və az-nümunəli öyrənmə, nümunə götürmə strategiyaları, açıq modellərin lokal işlədilməsi; kiçik GPT.",
      "type": "visual-simulation",
      "estimatedDuration": 65,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "GPT",
        "in-context learning",
        "top-p"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch15.encoder-only"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch15.decoder-only.obj1",
          "text": "Yalnız dekodlayıcılı dil modelini qurub öyrətmək",
          "level": "apply"
        },
        {
          "id": "ch15.decoder-only.obj2",
          "text": "Temperatur, top-k və top-p strategiyalarını müqayisə etmək",
          "level": "analyze"
        }
      ],
      "sections": [
        {
          "id": "gpt",
          "title": "GPT ailəsi",
          "kind": "concept"
        },
        {
          "id": "in-context",
          "title": "Kontekstdə öyrənmə",
          "kind": "concept"
        },
        {
          "id": "sampling",
          "title": "Nümunə götürmə strategiyaları",
          "kind": "concept"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: temperatur, top-k, top-p",
          "kind": "visualization"
        },
        {
          "id": "open-models",
          "title": "Açıq modellər və lokal istifadə",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: kiçik GPT",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "decoder-only-transformer",
        "large-language-model",
        "in-context-learning",
        "top-k-sampling",
        "top-p-sampling",
        "temperature"
      ],
      "interactiveDemoReferences": [
        "sampling-strategies"
      ],
      "codeExampleIds": [
        "ch15.code.corpus",
        "ch15.code.gpt"
      ],
      "quizId": "ch15.quiz.decoder-only",
      "exerciseIds": [
        "ch15.ex.gpt-scaling"
      ],
      "resourceIds": [
        "res.hf-transformers"
      ]
    },
    {
      "id": "ch15.chatbots",
      "slug": "chatbots",
      "title": "Dil modelindən çatbota",
      "description": "Söhbət şablonları, nəzarətli incə tənzimləmə, RLHF və DPO; çatbot sistemi: sistem təlimatı, RAG, alətlər, MCP; kodlayıcı–dekodlayıcı modellər.",
      "type": "theory",
      "estimatedDuration": 65,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "SFT",
        "RLHF",
        "DPO",
        "RAG",
        "MCP"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch15.decoder-only"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch15.chatbots.obj1",
          "text": "SFT, RLHF və DPO-nun məqsədini və fərqini izah etmək",
          "level": "understand"
        },
        {
          "id": "ch15.chatbots.obj2",
          "text": "Çatbot sisteminin komponentlərini (RAG, alətlər) layihələndirmək",
          "level": "create"
        }
      ],
      "sections": [
        {
          "id": "chat-models",
          "title": "Baza modeldən söhbət modelinə",
          "kind": "concept"
        },
        {
          "id": "sft",
          "title": "Nəzarətli incə tənzimləmə",
          "kind": "concept"
        },
        {
          "id": "rlhf-dpo",
          "title": "RLHF və DPO",
          "kind": "math"
        },
        {
          "id": "systems",
          "title": "Çatbot sistemi",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: şablon, DPO və RAG",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "chat-template",
        "supervised-fine-tuning",
        "rlhf",
        "direct-preference-optimization",
        "retrieval-augmented-generation",
        "hallucination",
        "model-context-protocol",
        "prompt-engineering"
      ],
      "codeExampleIds": [
        "ch15.code.chat"
      ],
      "quizId": "ch15.quiz.chatbots",
      "exerciseIds": [
        "ch15.ex.mini-rag"
      ],
      "resourceIds": [
        "res.trl",
        "res.mcp",
        "res.hf-transformers"
      ]
    }
  ]
};
