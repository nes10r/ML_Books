import type { ChapterInput } from "@/lib/schemas";

export const sqChapter01: ChapterInput = {
  "id": "sq01",
  "slug": "ml-fundamentals",
  "number": 1,
  "partId": "sq-part-1",
  "title": "Maşın öyrənməsinin təməl anlayışları",
  "description": "Proqnoz və təsnifat, model nədir, təlim və test məlumatı ilə modellərin müqayisəsi, asılı və asılı olmayan dəyişənlər, məlumat növləri, yanlılıq və dispersiya — hamısı kiçik, əl ilə izlənilə bilən nümunələrlə.",
  "estimatedDuration": 150,
  "difficulty": "beginner",
  "status": "published",
  "bookReference": {
    "chapter": 1,
    "originalTitle": "Fundamental Concepts in Machine Learning"
  },
  "tags": [
    "intuition",
    "regression",
    "classification",
    "overfitting"
  ],
  "prerequisites": [],
  "learningObjectives": [
    {
      "id": "sq01.obj.tasks",
      "text": "Reqressiya və təsnifat məsələlərini fərqləndirmək və model anlayışını izah etmək",
      "level": "understand"
    },
    {
      "id": "sq01.obj.eval",
      "text": "Modelləri təlim və test məlumatı ilə müqayisə etmək",
      "level": "apply"
    },
    {
      "id": "sq01.obj.data",
      "text": "Dəyişənlərin rolunu və məlumat növlərini müəyyən etmək",
      "level": "understand"
    },
    {
      "id": "sq01.obj.bv",
      "text": "Yanlılıq və dispersiyanı tanıyıb zəif və həddən artıq uyğunlaşmanın diaqnozunu qoymaq",
      "level": "analyze"
    }
  ],
  "mediaReferences": [],
  "interactiveDemoReferences": [
    "sq-prediction-classification",
    "sq-line-vs-squiggle",
    "sq-variable-types",
    "sq-bias-variance"
  ],
  "githubReferences": [],
  "quizIds": [
    "sq01.quiz.final"
  ],
  "lessons": [
    {
      "id": "sq01.what-is-ml",
      "slug": "ml-nedir",
      "title": "Maşın öyrənməsi nədir: proqnoz və təsnifat",
      "description": "On tələbənin dərs saatı və balı üzərində iki əsas sual: neçə bal alacaq (reqressiya) və keçəcəkmi (təsnifat).",
      "type": "visual-simulation",
      "estimatedDuration": 35,
      "difficulty": "beginner",
      "status": "published",
      "tags": [
        "regression",
        "classification"
      ],
      "prerequisites": [],
      "learningObjectives": [
        {
          "id": "sq01.what-is-ml.obj1",
          "text": "Reqressiya və təsnifatı nümunələrlə fərqləndirmək",
          "level": "understand"
        },
        {
          "id": "sq01.what-is-ml.obj2",
          "text": "Sadə modelin (xətt, hədd) məlumatdan necə öyrənildiyini izah etmək",
          "level": "understand"
        }
      ],
      "sections": [
        {
          "id": "big-idea",
          "title": "Əsas ideya",
          "kind": "concept"
        },
        {
          "id": "regression-classification",
          "title": "Reqressiya və təsnifat",
          "kind": "concept"
        },
        {
          "id": "how-models-learn",
          "title": "Model necə öyrənir",
          "kind": "worked-example"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: proqnoz və təsnifat",
          "kind": "visualization"
        },
        {
          "id": "python",
          "title": "Python: iki model",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "machine-learning",
        "regression",
        "classification",
        "model"
      ],
      "interactiveDemoReferences": [
        "sq-prediction-classification"
      ],
      "codeExampleIds": [
        "sq01.code.basics"
      ],
      "quizId": "sq01.quiz.what-is-ml",
      "exerciseIds": [
        "sq01.ex.own-tasks"
      ],
      "resourceIds": [
        "res.statquest",
        "res.sklearn-docs"
      ]
    },
    {
      "id": "sq01.train-test",
      "slug": "telim-ve-test",
      "title": "Təlim və test məlumatı: modelləri müqayisə etmək",
      "description": "Düz xətt, yoxsa qıvrım xətt? Modelləri görmədikləri məlumatda yoxlamaq, SSR, həddən artıq və zəif uyğunlaşma.",
      "type": "visual-simulation",
      "estimatedDuration": 40,
      "difficulty": "beginner",
      "status": "published",
      "tags": [
        "train/test",
        "overfitting"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "sq01.what-is-ml"
        }
      ],
      "learningObjectives": [
        {
          "id": "sq01.train-test.obj1",
          "text": "Məlumatı təlim və test hissələrinə bölüb modelləri müqayisə etmək",
          "level": "apply"
        },
        {
          "id": "sq01.train-test.obj2",
          "text": "Təlim və test xətasının çeviklikdən asılılığını izah etmək",
          "level": "analyze"
        }
      ],
      "sections": [
        {
          "id": "problem",
          "title": "Hansı model daha yaxşıdır?",
          "kind": "concept"
        },
        {
          "id": "train-test-idea",
          "title": "Təlim və test məlumatı",
          "kind": "concept"
        },
        {
          "id": "worked-example",
          "title": "Rəqəmlərlə müqayisə",
          "kind": "worked-example"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: düz xətt və qıvrım xətt",
          "kind": "visualization"
        },
        {
          "id": "python",
          "title": "Python: təlim və test SSR",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "training-set",
        "test-set",
        "sum-of-squared-residuals",
        "overfitting",
        "underfitting"
      ],
      "interactiveDemoReferences": [
        "sq-line-vs-squiggle"
      ],
      "codeExampleIds": [
        "sq01.code.squiggle"
      ],
      "quizId": "sq01.quiz.train-test",
      "exerciseIds": [
        "sq01.ex.split-change"
      ],
      "resourceIds": [
        "res.statquest"
      ]
    },
    {
      "id": "sq01.data-types",
      "slug": "deyisenler-ve-melumat-novleri",
      "title": "Dəyişənlər və məlumat növləri",
      "description": "Asılı və asılı olmayan dəyişənlər, xüsusiyyət və hədəf; diskret, kəsilməz və kateqorial məlumat.",
      "type": "theory",
      "estimatedDuration": 25,
      "difficulty": "beginner",
      "status": "published",
      "tags": [
        "data types",
        "features"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "sq01.train-test"
        }
      ],
      "learningObjectives": [
        {
          "id": "sq01.data-types.obj1",
          "text": "Dəyişənin rolunu (xüsusiyyət və ya hədəf) müəyyən etmək",
          "level": "apply"
        },
        {
          "id": "sq01.data-types.obj2",
          "text": "Diskret, kəsilməz və kateqorial məlumatı fərqləndirmək",
          "level": "understand"
        }
      ],
      "sections": [
        {
          "id": "variables",
          "title": "Asılı və asılı olmayan dəyişənlər",
          "kind": "concept"
        },
        {
          "id": "data-types",
          "title": "Məlumat növləri",
          "kind": "concept"
        },
        {
          "id": "simulation",
          "title": "Tapşırıq: sütunları təsnif edin",
          "kind": "visualization"
        },
        {
          "id": "why-it-matters",
          "title": "Bu niyə vacibdir",
          "kind": "common-mistakes"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "independent-variable",
        "dependent-variable",
        "feature",
        "label",
        "discrete-data",
        "continuous-data",
        "categorical-data"
      ],
      "interactiveDemoReferences": [
        "sq-variable-types"
      ],
      "codeExampleIds": [],
      "quizId": "sq01.quiz.data-types",
      "exerciseIds": [],
      "resourceIds": []
    },
    {
      "id": "sq01.bias-variance",
      "slug": "yanliliq-ve-dispersiya",
      "title": "Yanlılıq və dispersiya",
      "description": "Fikir təcrübəsi və simulyasiya: sadə modellər niyə sistematik səhv edir, çevik modellər niyə qeyri-sabitdir və tarazlığı necə tapmalı.",
      "type": "visual-simulation",
      "estimatedDuration": 40,
      "difficulty": "beginner",
      "status": "published",
      "tags": [
        "bias",
        "variance"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "sq01.data-types"
        }
      ],
      "learningObjectives": [
        {
          "id": "sq01.bias-variance.obj1",
          "text": "Yanlılıq və dispersiyanı tərif edib simulyasiyada ölçmək",
          "level": "understand"
        },
        {
          "id": "sq01.bias-variance.obj2",
          "text": "Təlim və test xətalarına görə diaqnoz qoyub müalicə seçmək",
          "level": "analyze"
        }
      ],
      "sections": [
        {
          "id": "thought-experiment",
          "title": "Fikir təcrübəsi",
          "kind": "concept"
        },
        {
          "id": "definitions",
          "title": "Yanlılıq və dispersiya",
          "kind": "math"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: çoxlu təlim dəsti",
          "kind": "visualization"
        },
        {
          "id": "remedies",
          "title": "Diaqnoz və müalicə",
          "kind": "common-mistakes"
        },
        {
          "id": "python",
          "title": "Python: yanlılıq və dispersiyanı ölçmək",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "bias",
        "variance",
        "bias-variance-tradeoff",
        "overfitting",
        "underfitting",
        "regularization"
      ],
      "interactiveDemoReferences": [
        "sq-bias-variance"
      ],
      "codeExampleIds": [
        "sq01.code.bias-variance"
      ],
      "quizId": "sq01.quiz.bias-variance",
      "exerciseIds": [
        "sq01.ex.bias-noise"
      ],
      "resourceIds": [
        "res.statquest"
      ]
    }
  ]
};
