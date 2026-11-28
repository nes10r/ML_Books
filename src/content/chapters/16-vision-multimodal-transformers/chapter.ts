import type { ChapterInput } from "@/lib/schemas";

export const chapter16: ChapterInput = {
  "id": "ch16",
  "slug": "vision-multimodal-transformers",
  "number": 16,
  "partId": "part-2",
  "title": "Görmə və multimodal transformerlər",
  "description": "Vision Transformer (ViT), az məlumatla təlim (DeiT), ierarxik transformerlər (PVT, Swin), DETR, öz-özünə nəzarətli görmə (DINO, MAE), CLIP və kontrastiv öyrənmə, multimodal modellər: DALL·E, Perceiver, Flamingo, BLIP-2.",
  "estimatedDuration": 270,
  "difficulty": "advanced",
  "status": "published",
  "bookReference": {
    "chapter": 16,
    "originalTitle": "Vision and Multimodal Transformers"
  },
  "tags": [
    "ViT",
    "Swin",
    "MAE",
    "CLIP",
    "multimodal"
  ],
  "prerequisites": [
    {
      "kind": "chapter",
      "chapterId": "ch15"
    }
  ],
  "learningObjectives": [
    {
      "id": "ch16.obj.vit",
      "text": "ViT-in şəkli tokenlərə necə çevirdiyini və CNN ilə fərqini (induktiv meyl) izah etmək",
      "level": "understand"
    },
    {
      "id": "ch16.obj.efficient",
      "text": "DeiT, Swin və DETR-in əsas ideyalarını və hesablama üstünlüklərini təhlil etmək",
      "level": "analyze"
    },
    {
      "id": "ch16.obj.ssl",
      "text": "Etiketsiz şəkillərlə öncədən öyrətmənin (MAE, DINO) faydasını göstərmək",
      "level": "apply"
    },
    {
      "id": "ch16.obj.multimodal",
      "text": "Kontrastiv şəkil–mətn öyrənməsini və multimodal modellərin arxitekturalarını izah etmək",
      "level": "understand"
    }
  ],
  "mediaReferences": [
    "ch16.media.vit-clip"
  ],
  "interactiveDemoReferences": [
    "patch-explorer",
    "window-attention",
    "contrastive-loss"
  ],
  "githubReferences": [],
  "quizIds": [
    "ch16.quiz.final"
  ],
  "lessons": [
    {
      "id": "ch16.vit",
      "slug": "vision-transformer",
      "title": "Vision Transformer (ViT)",
      "description": "Vizual diqqətli RNN-lərdən ViT-ə: yamaqlar, yamaq yerləşdirməsi, [CLS] tokeni, mövqe yerləşdirmələri və induktiv meyl.",
      "type": "visual-simulation",
      "estimatedDuration": 55,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "ViT",
        "patches"
      ],
      "prerequisites": [
        {
          "kind": "chapter",
          "chapterId": "ch15"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch16.vit.obj1",
          "text": "Şəkli yamaqlara bölüb transformer ardıcıllığı qurmaq",
          "level": "apply"
        },
        {
          "id": "ch16.vit.obj2",
          "text": "ViT-in az məlumatla niyə CNN-dən zəif olduğunu izah etmək",
          "level": "understand"
        }
      ],
      "sections": [
        {
          "id": "history",
          "title": "Görmədə diqqət",
          "kind": "concept"
        },
        {
          "id": "vit",
          "title": "ViT-in quruluşu",
          "kind": "concept"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: şəkildən tokenlərə",
          "kind": "visualization"
        },
        {
          "id": "inductive-bias",
          "title": "İnduktiv meyl və məlumat",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: kiçik ViT",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "vision-transformer",
        "patch-embedding",
        "class-token",
        "inductive-bias"
      ],
      "mediaReferences": [
        "ch16.media.vit-clip"
      ],
      "interactiveDemoReferences": [
        "patch-explorer"
      ],
      "codeExampleIds": [
        "ch16.code.data",
        "ch16.code.vit"
      ],
      "quizId": "ch16.quiz.vit",
      "exerciseIds": [
        "ch16.ex.patch-size"
      ],
      "resourceIds": [
        "res.vit-paper",
        "res.timm"
      ]
    },
    {
      "id": "ch16.efficient",
      "slug": "deit-swin-detr",
      "title": "DeiT, Swin və DETR",
      "description": "Az məlumatla ViT təlimi (DeiT, distillyasiya), ierarxik görmə transformerləri (PVT, Swin, pəncərəli diqqət) və transformerli obyekt aşkarlanması (DETR).",
      "type": "visual-simulation",
      "estimatedDuration": 55,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "DeiT",
        "Swin",
        "DETR"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch16.vit"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch16.efficient.obj1",
          "text": "Pəncərəli diqqətin hesablama üstünlüyünü hesablamaq",
          "level": "apply"
        },
        {
          "id": "ch16.efficient.obj2",
          "text": "DETR-in Macar uyğunlaşdırması ilə NMS-siz aşkarlamasını izah etmək",
          "level": "understand"
        }
      ],
      "sections": [
        {
          "id": "deit",
          "title": "DeiT: az məlumatla ViT",
          "kind": "concept"
        },
        {
          "id": "hierarchical",
          "title": "PVT və Swin",
          "kind": "concept"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: pəncərəli diqqət",
          "kind": "visualization"
        },
        {
          "id": "detr",
          "title": "DETR",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: dəyər, birləşdirmə, uyğunlaşdırma",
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
        "swin-transformer",
        "detr",
        "object-detection"
      ],
      "interactiveDemoReferences": [
        "window-attention"
      ],
      "codeExampleIds": [
        "ch16.code.efficient"
      ],
      "quizId": "ch16.quiz.efficient",
      "exerciseIds": [
        "ch16.ex.deit-distill"
      ],
      "resourceIds": [
        "res.timm"
      ]
    },
    {
      "id": "ch16.self-supervised",
      "slug": "self-supervised-vision",
      "title": "Öz-özünə nəzarətli görmə: DINO və MAE",
      "description": "Etiketsiz şəkillərdən öyrənmə: öz-özünə distillyasiya (DINO), maskalı avtokodlayıcılar (MAE) və digər əsas modellər.",
      "type": "code-lab",
      "estimatedDuration": 50,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "MAE",
        "DINO",
        "linear probe"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch16.efficient"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch16.self-supervised.obj1",
          "text": "MAE öncədən öyrətməsini və xətti yoxlamanı həyata keçirmək",
          "level": "apply"
        },
        {
          "id": "ch16.self-supervised.obj2",
          "text": "Öz-özünə nəzarətli öyrənmənin etiket ehtiyacını necə azaltdığını qiymətləndirmək",
          "level": "evaluate"
        }
      ],
      "sections": [
        {
          "id": "why",
          "title": "Niyə etiketsiz öyrənmə?",
          "kind": "concept"
        },
        {
          "id": "dino",
          "title": "DINO",
          "kind": "concept"
        },
        {
          "id": "mae",
          "title": "Maskalı avtokodlayıcılar",
          "kind": "concept"
        },
        {
          "id": "others",
          "title": "Digər görmə modelləri",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: MAE və xətti yoxlama",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "masked-autoencoder",
        "dino",
        "self-supervised-learning",
        "knowledge-distillation"
      ],
      "codeExampleIds": [
        "ch16.code.mae"
      ],
      "quizId": "ch16.quiz.self-supervised",
      "exerciseIds": [
        "ch16.ex.mask-ratio"
      ],
      "resourceIds": [
        "res.timm"
      ]
    },
    {
      "id": "ch16.clip",
      "slug": "clip-multimodal",
      "title": "CLIP və kontrastiv öyrənmə",
      "description": "Multimodal transformerlər (VideoBERT, ViLBERT), CLIP-in ikili kodlayıcısı, InfoNCE itkisi və sıfır-nümunəli təsnifat.",
      "type": "visual-simulation",
      "estimatedDuration": 55,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "CLIP",
        "InfoNCE",
        "zero-shot"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch16.self-supervised"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch16.clip.obj1",
          "text": "Kontrastiv InfoNCE itkisini hesablamaq və təfsir etmək",
          "level": "apply"
        },
        {
          "id": "ch16.clip.obj2",
          "text": "CLIP ilə sıfır-nümunəli təsnifat və axtarış qurmaq",
          "level": "apply"
        }
      ],
      "sections": [
        {
          "id": "multimodal",
          "title": "Multimodal transformerlər",
          "kind": "concept"
        },
        {
          "id": "clip",
          "title": "CLIP",
          "kind": "math"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: kontrastiv itki",
          "kind": "visualization"
        },
        {
          "id": "zero-shot",
          "title": "Sıfır-nümunəli təsnifat və axtarış",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: rəqəmlər üçün kiçik CLIP",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "multimodal-model",
        "contrastive-learning",
        "clip",
        "zero-shot-classification"
      ],
      "interactiveDemoReferences": [
        "contrastive-loss"
      ],
      "codeExampleIds": [
        "ch16.code.clip"
      ],
      "quizId": "ch16.quiz.clip",
      "exerciseIds": [
        "ch16.ex.clip-unseen"
      ],
      "resourceIds": [
        "res.clip-paper"
      ]
    },
    {
      "id": "ch16.multimodal",
      "slug": "multimodal-models",
      "title": "Generativ və dialoq qabiliyyətli multimodal modellər",
      "description": "Mətndən şəkil (DALL·E), istənilən modallıq üçün Perceiver, görmə–dil modelləri (Flamingo, BLIP, BLIP-2, LLaVA) və müasir multimodal köməkçilər.",
      "type": "theory",
      "estimatedDuration": 45,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "DALL·E",
        "Perceiver",
        "Flamingo",
        "BLIP-2"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch16.clip"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch16.multimodal.obj1",
          "text": "Görmə–dil modellərinin şəkil kodlayıcısını dil modelinə necə bağladığını izah etmək",
          "level": "understand"
        },
        {
          "id": "ch16.multimodal.obj2",
          "text": "Tapşırığa uyğun multimodal yanaşma seçmək",
          "level": "evaluate"
        }
      ],
      "sections": [
        {
          "id": "dalle",
          "title": "Mətndən şəkilə: DALL·E",
          "kind": "concept"
        },
        {
          "id": "perceiver",
          "title": "Perceiver və Perceiver IO",
          "kind": "concept"
        },
        {
          "id": "vlm",
          "title": "Görmə–dil modelləri",
          "kind": "concept"
        },
        {
          "id": "practice",
          "title": "Praktikada multimodal modellər",
          "kind": "concept"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "perceiver",
        "vision-language-model",
        "multimodal-model",
        "large-language-model"
      ],
      "codeExampleIds": [],
      "quizId": "ch16.quiz.multimodal",
      "exerciseIds": [
        "ch16.ex.vlm-try"
      ],
      "resourceIds": [
        "res.hf-transformers"
      ]
    }
  ]
};
