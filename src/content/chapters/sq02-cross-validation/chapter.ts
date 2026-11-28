import type { ChapterInput } from "@/lib/schemas";

export const sqChapter02: ChapterInput = {
  "id": "sq02",
  "slug": "cross-validation",
  "number": 2,
  "partId": "sq-part-1",
  "title": "Çarpaz yoxlama",
  "description": "Tək təlim/test bölgüsünün şansdan asılılığı, k-qat və bir-kənarda çarpaz yoxlama, hiperparametrlərin çarpaz yoxlama ilə seçilməsi.",
  "estimatedDuration": 110,
  "difficulty": "beginner",
  "status": "published",
  "bookReference": {
    "chapter": 2,
    "originalTitle": "Cross Validation"
  },
  "tags": [
    "cross-validation",
    "k-fold",
    "LOOCV",
    "model selection"
  ],
  "prerequisites": [
    {
      "kind": "chapter",
      "chapterId": "sq01"
    }
  ],
  "learningObjectives": [
    {
      "id": "sq02.obj.why",
      "text": "Tək bölgüyə əsaslanan qiymətləndirmənin niyə etibarsız olduğunu izah etmək",
      "level": "understand"
    },
    {
      "id": "sq02.obj.kfold",
      "text": "k-qat və bir-kənarda çarpaz yoxlamanı tətbiq edib nəticələri şərh etmək",
      "level": "apply"
    },
    {
      "id": "sq02.obj.tune",
      "text": "Hiperparametrləri çarpaz yoxlama ilə düzgün seçmək",
      "level": "apply"
    }
  ],
  "mediaReferences": [],
  "interactiveDemoReferences": [
    "sq-split-luck",
    "sq-kfold-visual",
    "sq-cv-tuning"
  ],
  "githubReferences": [],
  "quizIds": [
    "sq02.quiz.final"
  ],
  "lessons": [
    {
      "id": "sq02.why-cv",
      "slug": "niye-carpaz-yoxlama",
      "title": "Niyə çarpaz yoxlama?",
      "description": "Eyni məlumat, eyni modellər — yalnız bölgü fərqlidir. Tək bölgünün nəticəsi nə qədər şansdan asılıdır?",
      "type": "visual-simulation",
      "estimatedDuration": 30,
      "difficulty": "beginner",
      "status": "published",
      "tags": [
        "train/test split"
      ],
      "prerequisites": [
        {
          "kind": "chapter",
          "chapterId": "sq01"
        }
      ],
      "learningObjectives": [
        {
          "id": "sq02.why-cv.obj1",
          "text": "Bölgüdən asılı olaraq test xətasının dəyişkənliyini müşahidə etmək",
          "level": "understand"
        },
        {
          "id": "sq02.why-cv.obj2",
          "text": "Bunun səbəblərini izah etmək",
          "level": "understand"
        }
      ],
      "sections": [
        {
          "id": "the-question",
          "title": "Hansı nöqtələr testə düşməlidir?",
          "kind": "concept"
        },
        {
          "id": "split-luck",
          "title": "Bölgünün şansı",
          "kind": "visualization"
        },
        {
          "id": "why-it-happens",
          "title": "Niyə belə olur",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: 100 bölgü və çarpaz yoxlama",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "test-set",
        "training-set",
        "cross-validation",
        "mean-squared-error"
      ],
      "interactiveDemoReferences": [
        "sq-split-luck"
      ],
      "codeExampleIds": [
        "sq02.code.basics"
      ],
      "quizId": "sq02.quiz.why-cv",
      "exerciseIds": [
        "sq02.ex.repeat"
      ],
      "resourceIds": [
        "res.sklearn-cross-validation"
      ]
    },
    {
      "id": "sq02.k-fold",
      "slug": "k-qat",
      "title": "k-qat çarpaz yoxlama",
      "description": "Məlumatı qatlara bölmək, hər qatı bir dəfə test etmək və nəticələri ortalamaq; k-nın seçimi və məlumat sızması.",
      "type": "visual-simulation",
      "estimatedDuration": 40,
      "difficulty": "beginner",
      "status": "published",
      "tags": [
        "k-fold"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "sq02.why-cv"
        }
      ],
      "learningObjectives": [
        {
          "id": "sq02.k-fold.obj1",
          "text": "k-qat çarpaz yoxlamanı addım-addım icra etmək",
          "level": "apply"
        },
        {
          "id": "sq02.k-fold.obj2",
          "text": "k-nın seçiminin təsirini qiymətləndirmək",
          "level": "evaluate"
        }
      ],
      "sections": [
        {
          "id": "procedure",
          "title": "Prosedur",
          "kind": "step-by-step"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: qatları bir-bir keçin",
          "kind": "visualization"
        },
        {
          "id": "choosing-k",
          "title": "k neçə olmalıdır?",
          "kind": "concept"
        },
        {
          "id": "worked-example",
          "title": "Rəqəmlərlə nümunə",
          "kind": "worked-example"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "k-fold-cross-validation",
        "cross-validation",
        "mean-squared-error"
      ],
      "interactiveDemoReferences": [
        "sq-kfold-visual"
      ],
      "codeExampleIds": [],
      "quizId": "sq02.quiz.k-fold",
      "exerciseIds": [
        "sq02.ex.manual-kfold"
      ],
      "resourceIds": [
        "res.sklearn-cross-validation",
        "res.statquest"
      ]
    },
    {
      "id": "sq02.loo-tuning",
      "slug": "loo-ve-hiperparametr",
      "title": "Bir-kənarda yoxlama və hiperparametr seçimi",
      "description": "LOOCV-nin üstünlükləri və çatışmazlıqları; model parametrləri və hiperparametrlər; şəbəkə axtarışı ilə polinomun dərəcəsini seçmək.",
      "type": "visual-simulation",
      "estimatedDuration": 40,
      "difficulty": "beginner",
      "status": "published",
      "tags": [
        "LOOCV",
        "hyperparameters"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "sq02.k-fold"
        }
      ],
      "learningObjectives": [
        {
          "id": "sq02.loo-tuning.obj1",
          "text": "LOOCV-ni k-qat yoxlama ilə müqayisə etmək",
          "level": "analyze"
        },
        {
          "id": "sq02.loo-tuning.obj2",
          "text": "Hiperparametri çarpaz yoxlama ilə seçmək",
          "level": "apply"
        }
      ],
      "sections": [
        {
          "id": "loo",
          "title": "Bir-kənarda çarpaz yoxlama",
          "kind": "concept"
        },
        {
          "id": "tuning",
          "title": "Hiperparametrlərin seçilməsi",
          "kind": "step-by-step"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: dərəcəni seçin",
          "kind": "visualization"
        },
        {
          "id": "python",
          "title": "Python: GridSearchCV",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "leave-one-out-cross-validation",
        "hyperparameter",
        "grid-search",
        "overfitting"
      ],
      "interactiveDemoReferences": [
        "sq-cv-tuning"
      ],
      "codeExampleIds": [
        "sq02.code.tuning"
      ],
      "quizId": "sq02.quiz.loo-tuning",
      "exerciseIds": [
        "sq02.ex.repeated"
      ],
      "resourceIds": [
        "res.sklearn-grid-search",
        "res.sklearn-cross-validation"
      ]
    }
  ]
};
