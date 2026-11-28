import type { ChapterInput } from "@/lib/schemas";

export const chapter09: ChapterInput = {
  "id": "ch09",
  "slug": "intro-to-neural-networks",
  "number": 9,
  "partId": "part-2",
  "title": "Süni neyron şəbəkələrinə giriş",
  "description": "Bioloji neyrondan perseptrona, çoxqatlı perseptrona və geriyə yayılma alqoritminə; Scikit-Learn ilə reqressiya və təsnifat MLP-ləri və hiperparametrlərin seçimi.",
  "estimatedDuration": 225,
  "difficulty": "intermediate",
  "status": "published",
  "bookReference": {
    "chapter": 9,
    "originalTitle": "Introduction to Artificial Neural Networks"
  },
  "tags": [
    "perceptron",
    "MLP",
    "backpropagation",
    "activation functions"
  ],
  "prerequisites": [
    {
      "kind": "chapter",
      "chapterId": "ch08"
    }
  ],
  "learningObjectives": [
    {
      "id": "ch09.obj.neurons",
      "text": "Süni neyronun, perseptronun və onun məhdudiyyətlərinin işini izah etmək",
      "level": "understand"
    },
    {
      "id": "ch09.obj.backprop",
      "text": "Geriyə yayılmanın zəncir qaydası ilə qradiyentləri necə hesabladığını göstərmək",
      "level": "analyze"
    },
    {
      "id": "ch09.obj.sklearn",
      "text": "Scikit-Learn ilə reqressiya və təsnifat MLP-ləri qurmaq və öyrətmək",
      "level": "apply"
    },
    {
      "id": "ch09.obj.tuning",
      "text": "Qat, neyron, öyrənmə sürəti və paket ölçüsünü əsaslandırılmış şəkildə seçmək",
      "level": "evaluate"
    }
  ],
  "mediaReferences": [
    "ch09.media.mlp-architecture"
  ],
  "interactiveDemoReferences": [
    "perceptron",
    "backprop",
    "nn-playground"
  ],
  "githubReferences": [],
  "quizIds": [
    "ch09.quiz.final"
  ],
  "lessons": [
    {
      "id": "ch09.neurons",
      "slug": "artificial-neurons",
      "title": "Bioloji neyrondan perseptrona",
      "description": "Neyron şəbəkələrin ilham mənbəyi, məntiqi neyronlar, hədd məntiqi vahidi, perseptronun öyrənmə qaydası və XOR problemi.",
      "type": "visual-simulation",
      "estimatedDuration": 50,
      "difficulty": "intermediate",
      "status": "published",
      "tags": [
        "TLU",
        "Perceptron"
      ],
      "prerequisites": [
        {
          "kind": "chapter",
          "chapterId": "ch08"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch09.neurons.obj1",
          "text": "Süni neyronun girişləri necə emal etdiyini izah etmək",
          "level": "understand"
        },
        {
          "id": "ch09.neurons.obj2",
          "text": "Perseptronun öyrənmə qaydasını tətbiq etmək və XOR məhdudiyyətini göstərmək",
          "level": "apply"
        }
      ],
      "sections": [
        {
          "id": "history",
          "title": "Neyron şəbəkələrin qısa tarixi",
          "kind": "concept"
        },
        {
          "id": "logic",
          "title": "Neyronlarla məntiqi hesablamalar",
          "kind": "concept"
        },
        {
          "id": "perceptron",
          "title": "Perseptron",
          "kind": "math"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: perseptron öyrənir",
          "kind": "visualization"
        },
        {
          "id": "xor",
          "title": "XOR problemi və onun həlli",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: perseptron və XOR",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "artificial-neural-network",
        "artificial-neuron",
        "threshold-logic-unit",
        "perceptron",
        "perceptron-learning-rule",
        "xor-problem"
      ],
      "interactiveDemoReferences": [
        "perceptron"
      ],
      "codeExampleIds": [
        "ch09.code.perceptron"
      ],
      "quizId": "ch09.quiz.neurons",
      "exerciseIds": [
        "ch09.ex.logic-gates"
      ],
      "resourceIds": [
        "res.sklearn-neural-network"
      ]
    },
    {
      "id": "ch09.backprop",
      "slug": "mlp-and-backpropagation",
      "title": "Çoxqatlı perseptron və geriyə yayılma",
      "description": "MLP-nin quruluşu, aktivasiya funksiyaları və zəncir qaydasına əsaslanan geriyə yayılma alqoritmi.",
      "type": "math",
      "estimatedDuration": 50,
      "difficulty": "intermediate",
      "status": "published",
      "tags": [
        "MLP",
        "backprop",
        "ReLU"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch09.neurons"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch09.backprop.obj1",
          "text": "İrəli keçidi və itkinin hesablanmasını addım-addım aparmaq",
          "level": "apply"
        },
        {
          "id": "ch09.backprop.obj2",
          "text": "Geriyə yayılmanın hər çəki üçün qradiyenti necə hesabladığını izah etmək",
          "level": "understand"
        }
      ],
      "sections": [
        {
          "id": "mlp",
          "title": "Çoxqatlı perseptronun quruluşu",
          "kind": "concept"
        },
        {
          "id": "activations",
          "title": "Aktivasiya funksiyaları",
          "kind": "math"
        },
        {
          "id": "backprop",
          "title": "Geriyə yayılma alqoritmi",
          "kind": "math"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: qradiyentləri izləyin",
          "kind": "visualization"
        },
        {
          "id": "python",
          "title": "Python: sıfırdan MLP",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "multilayer-perceptron",
        "hidden-layer",
        "dense-layer",
        "deep-neural-network",
        "backpropagation",
        "chain-rule",
        "reverse-mode-autodiff",
        "activation-function",
        "relu"
      ],
      "mediaReferences": [
        "ch09.media.mlp-architecture"
      ],
      "interactiveDemoReferences": [
        "backprop"
      ],
      "codeExampleIds": [
        "ch09.code.backprop"
      ],
      "quizId": "ch09.quiz.backprop",
      "exerciseIds": [
        "ch09.ex.backprop-extend"
      ],
      "resourceIds": [
        "res.sklearn-neural-network"
      ]
    },
    {
      "id": "ch09.regression-mlp",
      "slug": "regression-mlp",
      "title": "Reqressiya üçün MLP",
      "description": "Reqressiya şəbəkəsinin çıxış qatı və itki funksiyası; Bakı mənzillərinin qiyməti üçün MLPRegressor.",
      "type": "code-lab",
      "estimatedDuration": 35,
      "difficulty": "intermediate",
      "status": "published",
      "tags": [
        "MLPRegressor",
        "Huber"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch09.backprop"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch09.regression-mlp.obj1",
          "text": "Reqressiya MLP-si üçün çıxış qatını və itkini seçmək",
          "level": "apply"
        },
        {
          "id": "ch09.regression-mlp.obj2",
          "text": "MLP-ni xətti modellə müqayisə edib nəticəni şərh etmək",
          "level": "evaluate"
        }
      ],
      "sections": [
        {
          "id": "architecture",
          "title": "Reqressiya şəbəkəsinin quruluşu",
          "kind": "concept"
        },
        {
          "id": "losses",
          "title": "İtki funksiyaları",
          "kind": "math"
        },
        {
          "id": "python",
          "title": "Python: MLPRegressor",
          "kind": "python"
        },
        {
          "id": "pitfalls",
          "title": "Tez-tez rast gəlinən səhvlər",
          "kind": "common-mistakes"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "huber-loss",
        "multilayer-perceptron",
        "early-stopping"
      ],
      "codeExampleIds": [
        "ch09.code.regression"
      ],
      "quizId": "ch09.quiz.regression-mlp",
      "exerciseIds": [
        "ch09.ex.regression-loss"
      ],
      "resourceIds": [
        "res.sklearn-neural-network"
      ]
    },
    {
      "id": "ch09.classification-mlp",
      "slug": "classification-mlp",
      "title": "Təsnifat üçün MLP",
      "description": "İkili, çoxsinifli (softmax) və çoxetiketli təsnifat şəbəkələri; brauzerdə neyron şəbəkə laboratoriyası.",
      "type": "visual-simulation",
      "estimatedDuration": 45,
      "difficulty": "intermediate",
      "status": "published",
      "tags": [
        "MLPClassifier",
        "softmax"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch09.regression-mlp"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch09.classification-mlp.obj1",
          "text": "Tapşırıq növünə görə çıxış qatını və itkini seçmək",
          "level": "apply"
        },
        {
          "id": "ch09.classification-mlp.obj2",
          "text": "Gizli qatların qərar sərhədinin formasına təsirini izah etmək",
          "level": "analyze"
        }
      ],
      "sections": [
        {
          "id": "outputs",
          "title": "Çıxış qatı və itki",
          "kind": "concept"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: neyron şəbəkə laboratoriyası",
          "kind": "visualization"
        },
        {
          "id": "python",
          "title": "Python: MLPClassifier",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "multilayer-perceptron",
        "softmax-regression",
        "cross-entropy",
        "multilabel-classification"
      ],
      "interactiveDemoReferences": [
        "nn-playground"
      ],
      "codeExampleIds": [
        "ch09.code.classification"
      ],
      "quizId": "ch09.quiz.classification-mlp",
      "exerciseIds": [
        "ch09.ex.playground"
      ],
      "resourceIds": [
        "res.sklearn-neural-network",
        "res.tf-playground"
      ]
    },
    {
      "id": "ch09.hyperparameters",
      "slug": "hyperparameter-tuning",
      "title": "Neyron şəbəkənin hiperparametrləri",
      "description": "Gizli qat və neyron sayı, öyrənmə sürəti, paket ölçüsü və digər hiperparametrlər üçün praktiki qaydalar.",
      "type": "theory",
      "estimatedDuration": 45,
      "difficulty": "intermediate",
      "status": "published",
      "tags": [
        "learning rate",
        "batch size"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch09.classification-mlp"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch09.hyperparameters.obj1",
          "text": "Öyrənmə sürətinin təlimə təsirini izah etmək və yaxşı qiyməti tapmaq",
          "level": "apply"
        },
        {
          "id": "ch09.hyperparameters.obj2",
          "text": "Şəbəkənin ölçüsü üçün “geniş şalvar” yanaşmasını əsaslandırmaq",
          "level": "evaluate"
        }
      ],
      "sections": [
        {
          "id": "layers",
          "title": "Gizli qatların sayı",
          "kind": "concept"
        },
        {
          "id": "neurons",
          "title": "Hər qatda neyron sayı",
          "kind": "concept"
        },
        {
          "id": "learning-rate",
          "title": "Öyrənmə sürəti",
          "kind": "concept"
        },
        {
          "id": "batch-size",
          "title": "Paket ölçüsü və digərləri",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: hiperparametrlərin təsiri və axtarış",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "learning-rate",
        "batch-size",
        "hyperparameter",
        "randomized-search",
        "deep-neural-network"
      ],
      "interactiveDemoReferences": [
        "nn-playground"
      ],
      "codeExampleIds": [
        "ch09.code.tuning"
      ],
      "quizId": "ch09.quiz.hyperparameters",
      "exerciseIds": [
        "ch09.ex.lr-finder"
      ],
      "resourceIds": [
        "res.sklearn-neural-network",
        "res.sklearn-grid-search"
      ]
    }
  ]
};
