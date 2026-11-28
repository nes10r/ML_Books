import type { ChapterInput } from "@/lib/schemas";

export const chapter10: ChapterInput = {
  "id": "ch10",
  "slug": "neural-networks-with-pytorch",
  "number": 10,
  "partId": "part-2",
  "title": "PyTorch ilə neyron şəbəkələri",
  "description": "PyTorch-un əsasları: tensorlar, GPU, autograd; xətti reqressiyadan MLP-yə, DataLoader, xüsusi modullar, şəkil təsnifatçısı, hiperparametr axtarışı, modellərin saxlanması və kompilyasiyası.",
  "estimatedDuration": 260,
  "difficulty": "intermediate",
  "status": "published",
  "bookReference": {
    "chapter": 10,
    "originalTitle": "Building Neural Networks with PyTorch"
  },
  "tags": [
    "PyTorch",
    "autograd",
    "nn.Module",
    "DataLoader"
  ],
  "prerequisites": [
    {
      "kind": "chapter",
      "chapterId": "ch09"
    }
  ],
  "learningObjectives": [
    {
      "id": "ch10.obj.tensors",
      "text": "Tensorlarla işləmək: formalar, tiplər, yayımlama, cihazlar",
      "level": "apply"
    },
    {
      "id": "ch10.obj.autograd",
      "text": "Autograd-ın qradiyentləri necə hesabladığını və tipik tələləri izah etmək",
      "level": "understand"
    },
    {
      "id": "ch10.obj.loop",
      "text": "Standart təlim dövrünü yazmaq və modeli düzgün qiymətləndirmək",
      "level": "apply"
    },
    {
      "id": "ch10.obj.models",
      "text": "Ardıcıl və xüsusi (nn.Module) modellər qurmaq, saxlamaq və yükləmək",
      "level": "create"
    }
  ],
  "mediaReferences": [
    "ch10.media.pytorch-workflow"
  ],
  "interactiveDemoReferences": [
    "tensor-broadcasting",
    "autograd-graph",
    "training-loop"
  ],
  "githubReferences": [],
  "quizIds": [
    "ch10.quiz.final"
  ],
  "lessons": [
    {
      "id": "ch10.tensors",
      "slug": "pytorch-tensors",
      "title": "PyTorch və tensorlar",
      "description": "Niyə PyTorch, tensorların yaradılması, tiplər, indeksləmə, yayımlama qaydaları, NumPy ilə əlaqə və GPU.",
      "type": "visual-simulation",
      "estimatedDuration": 45,
      "difficulty": "intermediate",
      "status": "published",
      "tags": [
        "torch.tensor",
        "broadcasting",
        "GPU"
      ],
      "prerequisites": [
        {
          "kind": "chapter",
          "chapterId": "ch09"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch10.tensors.obj1",
          "text": "Tensorları yaratmaq, formalarını və tiplərini idarə etmək",
          "level": "apply"
        },
        {
          "id": "ch10.tensors.obj2",
          "text": "Yayımlama qaydasını tətbiq edərək nəticənin formasını əvvəlcədən demək",
          "level": "apply"
        }
      ],
      "sections": [
        {
          "id": "why-pytorch",
          "title": "Niyə PyTorch?",
          "kind": "concept"
        },
        {
          "id": "tensors",
          "title": "Tensorlar",
          "kind": "concept"
        },
        {
          "id": "broadcasting",
          "title": "Yayımlama qaydası",
          "kind": "concept"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: formaları uyğunlaşdırın",
          "kind": "visualization"
        },
        {
          "id": "hardware",
          "title": "Avadanlıq sürətləndirilməsi",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: tensorlar",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "pytorch",
        "tensor",
        "broadcasting"
      ],
      "interactiveDemoReferences": [
        "tensor-broadcasting"
      ],
      "codeExampleIds": [
        "ch10.code.tensors"
      ],
      "quizId": "ch10.quiz.tensors",
      "exerciseIds": [
        "ch10.ex.broadcasting"
      ],
      "resourceIds": [
        "res.pytorch-docs",
        "res.pytorch-tutorials"
      ]
    },
    {
      "id": "ch10.autograd",
      "slug": "autograd",
      "title": "Autograd: avtomatik diferensiallama",
      "description": "Hesablama qrafı, backward(), qradiyentlərin toplanması, no_grad və detach.",
      "type": "visual-simulation",
      "estimatedDuration": 45,
      "difficulty": "intermediate",
      "status": "published",
      "tags": [
        "requires_grad",
        "backward",
        "no_grad"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch10.tensors"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch10.autograd.obj1",
          "text": "Autograd-ın hesablama qrafını necə qurub geriyə gəzdiyini izah etmək",
          "level": "understand"
        },
        {
          "id": "ch10.autograd.obj2",
          "text": "Qradiyentlərin toplanması və no_grad kimi tipik tələlərdən qaçmaq",
          "level": "apply"
        }
      ],
      "sections": [
        {
          "id": "graph",
          "title": "Hesablama qrafı",
          "kind": "concept"
        },
        {
          "id": "backward",
          "title": "backward() necə işləyir",
          "kind": "math"
        },
        {
          "id": "pitfalls",
          "title": "Tipik tələlər",
          "kind": "common-mistakes"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: qrafda qradiyentlər",
          "kind": "visualization"
        },
        {
          "id": "python",
          "title": "Python: autograd",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "autograd",
        "computation-graph",
        "reverse-mode-autodiff"
      ],
      "interactiveDemoReferences": [
        "autograd-graph"
      ],
      "codeExampleIds": [
        "ch10.code.autograd"
      ],
      "quizId": "ch10.quiz.autograd",
      "exerciseIds": [
        "ch10.ex.autograd-check"
      ],
      "resourceIds": [
        "res.pytorch-docs"
      ]
    },
    {
      "id": "ch10.linear-regression",
      "slug": "linear-regression-pytorch",
      "title": "Xətti reqressiya PyTorch-da",
      "description": "Əvvəlcə tensorlar və autograd ilə, sonra nn.Linear, itki funksiyası və optimizatorla: standart təlim dövrü.",
      "type": "code-lab",
      "estimatedDuration": 50,
      "difficulty": "intermediate",
      "status": "published",
      "tags": [
        "nn.Linear",
        "torch.optim",
        "MSELoss"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch10.autograd"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch10.linear-regression.obj1",
          "text": "Standart təlim dövrünün beş addımını yazmaq",
          "level": "apply"
        },
        {
          "id": "ch10.linear-regression.obj2",
          "text": "Aşağı və yüksək səviyyəli API-ni müqayisə etmək",
          "level": "analyze"
        }
      ],
      "sections": [
        {
          "id": "manual",
          "title": "Tensorlar və autograd ilə",
          "kind": "step-by-step"
        },
        {
          "id": "high-level",
          "title": "Yüksək səviyyəli API",
          "kind": "concept"
        },
        {
          "id": "loop",
          "title": "Təlim dövrü",
          "kind": "concept"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: dövrü addım-addım icra edin",
          "kind": "visualization"
        },
        {
          "id": "python",
          "title": "Python: iki yanaşma",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "training-loop",
        "optimizer",
        "nn-module"
      ],
      "mediaReferences": [
        "ch10.media.pytorch-workflow"
      ],
      "interactiveDemoReferences": [
        "training-loop"
      ],
      "codeExampleIds": [
        "ch10.code.linreg"
      ],
      "quizId": "ch10.quiz.linear-regression",
      "exerciseIds": [
        "ch10.ex.huber"
      ],
      "resourceIds": [
        "res.pytorch-tutorials"
      ]
    },
    {
      "id": "ch10.mlp",
      "slug": "mlp-and-dataloaders",
      "title": "MLP, DataLoader və xüsusi modullar",
      "description": "Reqressiya MLP-si, mini-paketlər üçün DataLoader, qiymətləndirmə, nn.Module ilə qeyri-ardıcıl modellər, çoxlu giriş və çıxışlar.",
      "type": "code-lab",
      "estimatedDuration": 60,
      "difficulty": "intermediate",
      "status": "published",
      "tags": [
        "nn.Sequential",
        "DataLoader",
        "nn.Module"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch10.linear-regression"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch10.mlp.obj1",
          "text": "DataLoader ilə mini-paket təlim dövrü qurmaq",
          "level": "apply"
        },
        {
          "id": "ch10.mlp.obj2",
          "text": "Wide & Deep kimi xüsusi arxitekturanı nn.Module ilə yazmaq",
          "level": "create"
        }
      ],
      "sections": [
        {
          "id": "mlp",
          "title": "Reqressiya MLP-si",
          "kind": "concept"
        },
        {
          "id": "dataloader",
          "title": "DataLoader ilə mini-paketlər",
          "kind": "concept"
        },
        {
          "id": "evaluation",
          "title": "Modelin qiymətləndirilməsi",
          "kind": "concept"
        },
        {
          "id": "custom-modules",
          "title": "Xüsusi modullar",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: MLP və Wide & Deep",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "dataloader",
        "nn-module",
        "wide-and-deep"
      ],
      "codeExampleIds": [
        "ch10.code.mlp"
      ],
      "quizId": "ch10.quiz.mlp",
      "exerciseIds": [
        "ch10.ex.multi-output"
      ],
      "resourceIds": [
        "res.pytorch-data"
      ]
    },
    {
      "id": "ch10.image-classifier",
      "slug": "image-classifier",
      "title": "Şəkil təsnifatçısı, axtarış və saxlama",
      "description": "Şəkillərin tensor forması, çoxsinifli təsnifat, logitlər və CrossEntropyLoss, hiperparametr axtarışı, modellərin saxlanması və torch.compile.",
      "type": "code-lab",
      "estimatedDuration": 60,
      "difficulty": "intermediate",
      "status": "published",
      "tags": [
        "CrossEntropyLoss",
        "Optuna",
        "state_dict",
        "torch.compile"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch10.mlp"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch10.image-classifier.obj1",
          "text": "PyTorch-da çoxsinifli şəkil təsnifatçısı öyrətmək",
          "level": "apply"
        },
        {
          "id": "ch10.image-classifier.obj2",
          "text": "Modeli saxlamaq, yükləmək və hiperparametrləri axtarmaq",
          "level": "apply"
        }
      ],
      "sections": [
        {
          "id": "data",
          "title": "Şəkil məlumatı",
          "kind": "concept"
        },
        {
          "id": "model",
          "title": "Təsnifatçı və itki",
          "kind": "concept"
        },
        {
          "id": "tuning",
          "title": "Hiperparametr axtarışı",
          "kind": "concept"
        },
        {
          "id": "saving",
          "title": "Modelin saxlanması və yüklənməsi",
          "kind": "concept"
        },
        {
          "id": "compile",
          "title": "Kompilyasiya və optimallaşdırma",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: rəqəm təsnifatçısı",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "logits",
        "cross-entropy",
        "state-dict",
        "hyperparameter"
      ],
      "codeExampleIds": [
        "ch10.code.image"
      ],
      "quizId": "ch10.quiz.image-classifier",
      "exerciseIds": [
        "ch10.ex.optuna"
      ],
      "resourceIds": [
        "res.optuna",
        "res.pytorch-docs"
      ]
    }
  ]
};
