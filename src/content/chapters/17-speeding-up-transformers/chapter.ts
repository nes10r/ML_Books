import type { ChapterInput } from "@/lib/schemas";

export const chapter17: ChapterInput = {
  "id": "ch17",
  "slug": "speeding-up-transformers",
  "number": 17,
  "partId": "part-2",
  "title": "Transformerlərin sürətləndirilməsi",
  "description": "Böyük modellərin yaddaş və hesablama büdcəsi; ədəd formatları və qarışıq dəqiqlik; kvantlaşdırma; KV-keş, FlashAttention və GQA; distillyasiya, budama və LoRA; çoxlu GPU ilə təlim və sürətli xidmət (paketləmə, spekulyativ dekodlama).",
  "estimatedDuration": 240,
  "difficulty": "advanced",
  "status": "published",
  "bookReference": {
    "chapter": 17,
    "originalTitle": "Speeding Up Transformers"
  },
  "tags": [
    "mixed precision",
    "quantization",
    "KV cache",
    "FlashAttention",
    "LoRA"
  ],
  "prerequisites": [
    {
      "kind": "chapter",
      "chapterId": "ch16"
    }
  ],
  "learningObjectives": [
    {
      "id": "ch17.obj.budget",
      "text": "Modelin təlim və proqnoz üçün yaddaş və hesablama tələbatını təxmin etmək",
      "level": "apply"
    },
    {
      "id": "ch17.obj.precision",
      "text": "Ədəd formatlarını və kvantlaşdırmanı dəqiqlik–yaddaş kompromisi baxımından seçmək",
      "level": "evaluate"
    },
    {
      "id": "ch17.obj.attention",
      "text": "KV-keş, FlashAttention və GQA-nın generasiyanı necə sürətləndirdiyini izah etmək",
      "level": "understand"
    },
    {
      "id": "ch17.obj.compress",
      "text": "Distillyasiya, budama və LoRA ilə modeli kiçiltmək və ya səmərəli uyğunlaşdırmaq",
      "level": "apply"
    }
  ],
  "mediaReferences": [
    "ch17.media.efficiency-map"
  ],
  "interactiveDemoReferences": [
    "number-formats",
    "quantization",
    "kv-cache"
  ],
  "githubReferences": [],
  "quizIds": [
    "ch17.quiz.final"
  ],
  "lessons": [
    {
      "id": "ch17.budget",
      "slug": "memory-and-compute",
      "title": "Yaddaş, hesablama və ədəd formatları",
      "description": "Parametrlər, qradiyentlər, optimizator vəziyyəti və aktivasiyalar üçün yaddaş; 6·N·D qaydası; fp32, fp16, bf16 və qarışıq dəqiqlikli təlim.",
      "type": "visual-simulation",
      "estimatedDuration": 55,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "autocast",
        "bf16",
        "GradScaler"
      ],
      "prerequisites": [
        {
          "kind": "chapter",
          "chapterId": "ch16"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch17.budget.obj1",
          "text": "Model ölçüsünə görə yaddaş tələbatını hesablamaq",
          "level": "apply"
        },
        {
          "id": "ch17.budget.obj2",
          "text": "fp16 və bf16 formatlarının fərqini və itkinin miqyaslanmasını izah etmək",
          "level": "understand"
        }
      ],
      "sections": [
        {
          "id": "budget",
          "title": "Yaddaş büdcəsi",
          "kind": "concept"
        },
        {
          "id": "compute",
          "title": "Hesablama büdcəsi",
          "kind": "math"
        },
        {
          "id": "formats",
          "title": "Ədəd formatları",
          "kind": "concept"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: ədəd formatları",
          "kind": "visualization"
        },
        {
          "id": "mixed",
          "title": "Qarışıq dəqiqlikli təlim",
          "kind": "step-by-step"
        },
        {
          "id": "python",
          "title": "Python: büdcələr və formatlar",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "mixed-precision",
        "bfloat16",
        "loss-scaling"
      ],
      "mediaReferences": [
        "ch17.media.efficiency-map"
      ],
      "interactiveDemoReferences": [
        "number-formats"
      ],
      "codeExampleIds": [
        "ch17.code.memory"
      ],
      "quizId": "ch17.quiz.budget",
      "exerciseIds": [
        "ch17.ex.amp"
      ],
      "resourceIds": [
        "res.pytorch-amp"
      ]
    },
    {
      "id": "ch17.quantization",
      "slug": "quantization",
      "title": "Kvantlaşdırma",
      "description": "Absmax və sıfır nöqtəli kvantlaşdırma, dənəvərlik (tensor, kanal, qrup), aykırı qiymətlər, öyrədilmədən (PTQ) və öyrədilərək (QAT) kvantlaşdırma, GPTQ, AWQ, QLoRA.",
      "type": "visual-simulation",
      "estimatedDuration": 50,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "int8",
        "int4",
        "GPTQ"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch17.budget"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch17.quantization.obj1",
          "text": "Çəkiləri int8 və int4-ə kvantlaşdırıb xətanı ölçmək",
          "level": "apply"
        },
        {
          "id": "ch17.quantization.obj2",
          "text": "Aykırı qiymətlərin təsirini və qruplarla kvantlaşdırmanın faydasını izah etmək",
          "level": "analyze"
        }
      ],
      "sections": [
        {
          "id": "basics",
          "title": "Kvantlaşdırmanın əsasları",
          "kind": "math"
        },
        {
          "id": "granularity",
          "title": "Dənəvərlik və aykırı qiymətlər",
          "kind": "concept"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: kvantlaşdırma",
          "kind": "visualization"
        },
        {
          "id": "methods",
          "title": "Kvantlaşdırma üsulları",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: kvantlaşdırma",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "quantization"
      ],
      "interactiveDemoReferences": [
        "quantization"
      ],
      "codeExampleIds": [
        "ch17.code.quant"
      ],
      "quizId": "ch17.quiz.quantization",
      "exerciseIds": [
        "ch17.ex.per-channel"
      ],
      "resourceIds": [
        "res.hf-peft"
      ]
    },
    {
      "id": "ch17.attention",
      "slug": "efficient-attention",
      "title": "Səmərəli diqqət: KV-keş, FlashAttention, GQA",
      "description": "Avtoreqressiv generasiyada KV-keş, onlayn softmax və FlashAttention, MQA/GQA, uzun kontekst üçün üsullar və PagedAttention.",
      "type": "visual-simulation",
      "estimatedDuration": 50,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "KV cache",
        "FlashAttention",
        "GQA"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch17.quantization"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch17.attention.obj1",
          "text": "KV-keşin hesablama və yaddaşa təsirini hesablamaq",
          "level": "apply"
        },
        {
          "id": "ch17.attention.obj2",
          "text": "FlashAttention-ın dəqiq qalaraq necə sürətləndirdiyini izah etmək",
          "level": "understand"
        }
      ],
      "sections": [
        {
          "id": "kv-cache",
          "title": "KV-keş",
          "kind": "concept"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: KV-keş",
          "kind": "visualization"
        },
        {
          "id": "flash",
          "title": "FlashAttention",
          "kind": "math"
        },
        {
          "id": "gqa",
          "title": "MQA və GQA",
          "kind": "concept"
        },
        {
          "id": "long-context",
          "title": "Uzun kontekst",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: keş, onlayn softmax, GQA",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "kv-cache",
        "flash-attention",
        "grouped-query-attention",
        "self-attention"
      ],
      "interactiveDemoReferences": [
        "kv-cache"
      ],
      "codeExampleIds": [
        "ch17.code.kv"
      ],
      "quizId": "ch17.quiz.attention",
      "exerciseIds": [
        "ch17.ex.flash-block"
      ],
      "resourceIds": [
        "res.flashattention-paper",
        "res.vllm"
      ]
    },
    {
      "id": "ch17.smaller",
      "slug": "smaller-models",
      "title": "Daha kiçik modellər: distillyasiya, budama, LoRA",
      "description": "Bilik distillyasiyası, strukturlu və strukturlu olmayan budama, LoRA və QLoRA ilə parametr baxımından səmərəli incə tənzimləmə.",
      "type": "code-lab",
      "estimatedDuration": 45,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "distillation",
        "pruning",
        "LoRA"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch17.attention"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch17.smaller.obj1",
          "text": "LoRA qatını yazıb öyrədilən parametrləri hesablamaq",
          "level": "apply"
        },
        {
          "id": "ch17.smaller.obj2",
          "text": "Distillyasiya və budamanın nə vaxt işlədiyini qiymətləndirmək",
          "level": "evaluate"
        }
      ],
      "sections": [
        {
          "id": "distillation",
          "title": "Bilik distillyasiyası",
          "kind": "math"
        },
        {
          "id": "pruning",
          "title": "Budama",
          "kind": "concept"
        },
        {
          "id": "lora",
          "title": "LoRA və PEFT",
          "kind": "math"
        },
        {
          "id": "python",
          "title": "Python: üç üsul",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "knowledge-distillation",
        "pruning",
        "lora",
        "fine-tuning"
      ],
      "codeExampleIds": [
        "ch17.code.small"
      ],
      "quizId": "ch17.quiz.smaller",
      "exerciseIds": [
        "ch17.ex.lora-rank"
      ],
      "resourceIds": [
        "res.lora-paper",
        "res.hf-peft"
      ]
    },
    {
      "id": "ch17.scaling",
      "slug": "training-and-serving",
      "title": "Böyük miqyasda təlim və xidmət",
      "description": "Qradiyentlərin toplanması, nəzarət nöqtələri, torch.compile; məlumat, tensor və konveyer paralelliyi, FSDP/ZeRO; fasiləsiz paketləmə, PagedAttention və spekulyativ dekodlama.",
      "type": "theory",
      "estimatedDuration": 40,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "FSDP",
        "DDP",
        "speculative decoding"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch17.smaller"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch17.scaling.obj1",
          "text": "Bir və çoxlu GPU-da təlimin yaddaş üsullarını seçmək",
          "level": "evaluate"
        },
        {
          "id": "ch17.scaling.obj2",
          "text": "Spekulyativ dekodlamanın paylanmanı dəyişmədən necə sürətləndirdiyini izah etmək",
          "level": "understand"
        }
      ],
      "sections": [
        {
          "id": "single-gpu",
          "title": "Bir GPU-dan maksimum",
          "kind": "concept"
        },
        {
          "id": "multi-gpu",
          "title": "Çoxlu GPU",
          "kind": "concept"
        },
        {
          "id": "serving",
          "title": "Sürətli xidmət",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: spekulyativ dekodlama",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "gradient-accumulation",
        "gradient-checkpointing",
        "model-parallelism",
        "speculative-decoding"
      ],
      "codeExampleIds": [
        "ch17.code.spec"
      ],
      "quizId": "ch17.quiz.scaling",
      "exerciseIds": [
        "ch17.ex.spec-acceptance"
      ],
      "resourceIds": [
        "res.vllm",
        "res.pytorch-docs"
      ]
    }
  ]
};
