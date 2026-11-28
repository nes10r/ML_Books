import type { ChapterInput } from "@/lib/schemas";

export const chapter11: ChapterInput = {
  "id": "ch11",
  "slug": "training-deep-networks",
  "number": 11,
  "partId": "part-2",
  "title": "Dərin neyron şəbəkələrin təlimi",
  "description": "Dərin şəbəkələrin təlimindəki çətinliklər və həlləri: qradiyentlərin yox olması, başlanğıc çəkilər, müasir aktivasiyalar, normallaşdırma, köçürmə öyrənməsi, sürətli optimizatorlar, öyrənmə sürəti cədvəlləri və requlyarlaşdırma.",
  "estimatedDuration": 270,
  "difficulty": "advanced",
  "status": "published",
  "bookReference": {
    "chapter": 11,
    "originalTitle": "Training Deep Neural Networks"
  },
  "tags": [
    "initialization",
    "BatchNorm",
    "Adam",
    "dropout",
    "transfer learning"
  ],
  "prerequisites": [
    {
      "kind": "chapter",
      "chapterId": "ch10"
    }
  ],
  "learningObjectives": [
    {
      "id": "ch11.obj.gradients",
      "text": "Qradiyentlərin yox olması və partlamasının səbəblərini izah edib düzgün başlanğıc və aktivasiya seçmək",
      "level": "apply"
    },
    {
      "id": "ch11.obj.normalization",
      "text": "Normallaşdırma və qradiyentin kəsilməsini tətbiq etmək",
      "level": "apply"
    },
    {
      "id": "ch11.obj.transfer",
      "text": "Köçürmə öyrənməsinin nə vaxt kömək etdiyini və nə vaxt zərər verdiyini qiymətləndirmək",
      "level": "evaluate"
    },
    {
      "id": "ch11.obj.optim",
      "text": "Optimizator, öyrənmə sürəti cədvəli və requlyarlaşdırma üsulunu əsaslandırılmış şəkildə seçmək",
      "level": "evaluate"
    }
  ],
  "mediaReferences": [
    "ch11.media.activations"
  ],
  "interactiveDemoReferences": [
    "gradient-flow",
    "optimizer-race",
    "lr-schedules",
    "mc-dropout"
  ],
  "githubReferences": [],
  "quizIds": [
    "ch11.quiz.final"
  ],
  "lessons": [
    {
      "id": "ch11.vanishing-gradients",
      "slug": "vanishing-gradients",
      "title": "Qradiyentlərin yox olması və partlaması",
      "description": "Dərin şəbəkələrdə qradiyentlərin niyə sönüb və ya partladığı; Glorot və He başlanğıcı; Leaky ReLU, ELU, SELU, GELU və Swish.",
      "type": "visual-simulation",
      "estimatedDuration": 60,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "Glorot",
        "He",
        "SELU",
        "GELU"
      ],
      "prerequisites": [
        {
          "kind": "chapter",
          "chapterId": "ch10"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch11.vanishing-gradients.obj1",
          "text": "Qradiyentlərin yox olma səbəbini dispersiya baxımından izah etmək",
          "level": "understand"
        },
        {
          "id": "ch11.vanishing-gradients.obj2",
          "text": "Aktivasiyaya uyğun başlanğıc üsulunu seçmək",
          "level": "apply"
        }
      ],
      "sections": [
        {
          "id": "problem",
          "title": "Problem",
          "kind": "concept"
        },
        {
          "id": "init",
          "title": "Glorot və He başlanğıcı",
          "kind": "math"
        },
        {
          "id": "activations",
          "title": "Daha yaxşı aktivasiya funksiyaları",
          "kind": "concept"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: qradiyent axını",
          "kind": "visualization"
        },
        {
          "id": "python",
          "title": "Python: başlanğıc və aktivasiyalar",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "vanishing-gradients",
        "exploding-gradients",
        "glorot-initialization",
        "he-initialization",
        "leaky-relu",
        "elu",
        "selu",
        "gelu",
        "swish"
      ],
      "mediaReferences": [
        "ch11.media.activations"
      ],
      "interactiveDemoReferences": [
        "gradient-flow"
      ],
      "codeExampleIds": [
        "ch11.code.data",
        "ch11.code.init"
      ],
      "quizId": "ch11.quiz.vanishing-gradients",
      "exerciseIds": [
        "ch11.ex.init-experiment"
      ],
      "resourceIds": [
        "res.pytorch-init"
      ]
    },
    {
      "id": "ch11.normalization",
      "slug": "batch-normalization",
      "title": "Normallaşdırma və qradiyentin kəsilməsi",
      "description": "Batch Normalization necə işləyir, təlim və test rejimləri; Layer Normalization; qradiyentin normasının məhdudlaşdırılması.",
      "type": "theory",
      "estimatedDuration": 45,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "BatchNorm1d",
        "LayerNorm",
        "clip_grad_norm_"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch11.vanishing-gradients"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch11.normalization.obj1",
          "text": "BatchNorm-un təlim və test rejimlərindəki fərqi izah etmək",
          "level": "understand"
        },
        {
          "id": "ch11.normalization.obj2",
          "text": "Normallaşdırma qatlarını və qradiyentin kəsilməsini modelə əlavə etmək",
          "level": "apply"
        }
      ],
      "sections": [
        {
          "id": "batchnorm",
          "title": "Batch Normalization",
          "kind": "math"
        },
        {
          "id": "layernorm",
          "title": "Layer Normalization",
          "kind": "concept"
        },
        {
          "id": "clipping",
          "title": "Qradiyentin kəsilməsi",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: normallaşdırmanın təsiri",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "batch-normalization",
        "layer-normalization",
        "gradient-clipping"
      ],
      "codeExampleIds": [
        "ch11.code.bn"
      ],
      "quizId": "ch11.quiz.normalization",
      "exerciseIds": [
        "ch11.ex.bn-placement"
      ],
      "resourceIds": [
        "res.pytorch-docs"
      ]
    },
    {
      "id": "ch11.transfer",
      "slug": "transfer-learning",
      "title": "Öncədən öyrədilmiş qatların yenidən istifadəsi",
      "description": "Köçürmə öyrənməsi: qatları dondurmaq və incə tənzimləmək; nəzarətsiz və köməkçi tapşırıqla öncədən öyrətmə; mənfi köçürmə.",
      "type": "code-lab",
      "estimatedDuration": 45,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "requires_grad",
        "fine-tuning"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch11.normalization"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch11.transfer.obj1",
          "text": "PyTorch-da qatları dondurub yeni çıxış öyrətmək və sonra incə tənzimləmək",
          "level": "apply"
        },
        {
          "id": "ch11.transfer.obj2",
          "text": "Köçürmənin faydalı və zərərli olduğu halları ayırd etmək",
          "level": "evaluate"
        }
      ],
      "sections": [
        {
          "id": "reuse",
          "title": "Qatları niyə yenidən istifadə etməli?",
          "kind": "concept"
        },
        {
          "id": "pytorch",
          "title": "PyTorch-da köçürmə öyrənməsi",
          "kind": "step-by-step"
        },
        {
          "id": "pretraining",
          "title": "Nəzarətsiz və köməkçi tapşırıqla öncədən öyrətmə",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: iki təcrübə",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "transfer-learning",
        "fine-tuning",
        "self-supervised-learning"
      ],
      "codeExampleIds": [
        "ch11.code.transfer"
      ],
      "quizId": "ch11.quiz.transfer",
      "exerciseIds": [
        "ch11.ex.transfer-depth"
      ],
      "resourceIds": [
        "res.pytorch-tutorials"
      ]
    },
    {
      "id": "ch11.optimizers",
      "slug": "optimizers-and-schedules",
      "title": "Sürətli optimizatorlar və öyrənmə sürəti cədvəlləri",
      "description": "Momentum, Nesterov, AdaGrad, RMSProp, Adam ailəsi (AdaMax, NAdam, AdamW) və cədvəllər: eksponensial, kosinus, isinmə, 1cycle, performansa görə.",
      "type": "visual-simulation",
      "estimatedDuration": 65,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "Adam",
        "AdamW",
        "OneCycleLR"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch11.transfer"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch11.optimizers.obj1",
          "text": "Momentum və adaptiv üsulların fərqini izah etmək",
          "level": "understand"
        },
        {
          "id": "ch11.optimizers.obj2",
          "text": "Tapşırığa uyğun optimizator və öyrənmə sürəti cədvəli seçmək",
          "level": "apply"
        }
      ],
      "sections": [
        {
          "id": "momentum",
          "title": "Momentum və Nesterov",
          "kind": "math"
        },
        {
          "id": "adaptive",
          "title": "Adaptiv üsullar: AdaGrad və RMSProp",
          "kind": "math"
        },
        {
          "id": "adam",
          "title": "Adam ailəsi",
          "kind": "math"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: optimizatorların yarışı",
          "kind": "visualization"
        },
        {
          "id": "schedules",
          "title": "Öyrənmə sürəti cədvəlləri",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: müqayisələr",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "momentum-optimization",
        "nesterov-accelerated-gradient",
        "adagrad",
        "rmsprop",
        "adam",
        "adamw",
        "learning-schedule",
        "warmup",
        "one-cycle-scheduling",
        "cosine-annealing"
      ],
      "interactiveDemoReferences": [
        "optimizer-race",
        "lr-schedules"
      ],
      "codeExampleIds": [
        "ch11.code.optimizers",
        "ch11.code.schedules"
      ],
      "quizId": "ch11.quiz.optimizers",
      "exerciseIds": [
        "ch11.ex.lr-finder"
      ],
      "resourceIds": [
        "res.pytorch-optim"
      ]
    },
    {
      "id": "ch11.regularization",
      "slug": "regularization-dnn",
      "title": "Requlyarlaşdırma: çəki azalması, dropout, max-norm",
      "description": "ℓ₁/ℓ₂ və çəki azalması, dropout, MC dropout ilə qeyri-müəyyənlik, max-norm və praktiki tövsiyələr.",
      "type": "visual-simulation",
      "estimatedDuration": 55,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "weight_decay",
        "nn.Dropout",
        "MC dropout"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch11.optimizers"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch11.regularization.obj1",
          "text": "Dropout-un təlim və test zamanı necə işlədiyini izah etmək",
          "level": "understand"
        },
        {
          "id": "ch11.regularization.obj2",
          "text": "Requlyarlaşdırma üsullarını overfitting-ə qarşı tətbiq edib müqayisə etmək",
          "level": "apply"
        }
      ],
      "sections": [
        {
          "id": "l1-l2",
          "title": "ℓ₁, ℓ₂ və çəki azalması",
          "kind": "math"
        },
        {
          "id": "dropout",
          "title": "Dropout",
          "kind": "concept"
        },
        {
          "id": "mc-dropout",
          "title": "Monte-Karlo dropout",
          "kind": "concept"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: qeyri-müəyyənlik",
          "kind": "visualization"
        },
        {
          "id": "max-norm",
          "title": "Max-norm requlyarlaşdırması",
          "kind": "concept"
        },
        {
          "id": "guidelines",
          "title": "Praktiki tövsiyələr",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: requlyarlaşdırmanın təsiri",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "weight-decay",
        "dropout",
        "mc-dropout",
        "max-norm-regularization",
        "regularization",
        "early-stopping"
      ],
      "interactiveDemoReferences": [
        "mc-dropout"
      ],
      "codeExampleIds": [
        "ch11.code.regularization"
      ],
      "quizId": "ch11.quiz.regularization",
      "exerciseIds": [
        "ch11.ex.mc-dropout-reject"
      ],
      "resourceIds": [
        "res.pytorch-docs"
      ]
    }
  ]
};
