import type { ChapterInput } from "@/lib/schemas";

export const sqChapter04: ChapterInput = {
  "id": "sq04",
  "slug": "linear-regression",
  "number": 4,
  "partId": "sq-part-1",
  "title": "Xətti reqressiya",
  "description": "Ən kiçik kvadratlar üsulu və onun qapalı həlli, R² ilə F statistikası və p-dəyər, çoxlu xətti reqressiya və düzəldilmiş R².",
  "estimatedDuration": 140,
  "difficulty": "beginner",
  "status": "published",
  "bookReference": {
    "chapter": 4,
    "originalTitle": "Linear Regression"
  },
  "tags": [
    "linear regression",
    "least squares",
    "R²",
    "F-test"
  ],
  "prerequisites": [
    {
      "kind": "chapter",
      "chapterId": "sq03"
    }
  ],
  "learningObjectives": [
    {
      "id": "sq04.obj.ols",
      "text": "Ən kiçik kvadratlar xəttini həm düsturla, həm də SSR əyrisi ilə tapmaq",
      "level": "apply"
    },
    {
      "id": "sq04.obj.sig",
      "text": "R² və p-dəyəri birlikdə şərh edib F statistikasını hesablamaq",
      "level": "analyze"
    },
    {
      "id": "sq04.obj.multi",
      "text": "Çoxlu reqressiya qurub xüsusiyyətlərin faydasını düzəldilmiş R² və F testi ilə qiymətləndirmək",
      "level": "evaluate"
    }
  ],
  "mediaReferences": [],
  "interactiveDemoReferences": [
    "sq-ssr-landscape",
    "sq-regression-significance",
    "sq-multiple-regression"
  ],
  "githubReferences": [],
  "quizIds": [
    "sq04.quiz.final"
  ],
  "lessons": [
    {
      "id": "sq04.least-squares",
      "slug": "en-kicik-kvadratlar",
      "title": "Ən kiçik kvadratlar",
      "description": "Xətti orta nöqtə ətrafında fırladaraq SSR əyrisini qurmaq, minimumda törəmənin sıfırlanması və meyl ilə kəsişmənin qapalı düsturu.",
      "type": "math",
      "estimatedDuration": 45,
      "difficulty": "beginner",
      "status": "published",
      "tags": [
        "least squares"
      ],
      "prerequisites": [
        {
          "kind": "chapter",
          "chapterId": "sq03"
        }
      ],
      "learningObjectives": [
        {
          "id": "sq04.least-squares.obj1",
          "text": "SSR-in parametrlərdən asılılığını izah etmək",
          "level": "understand"
        },
        {
          "id": "sq04.least-squares.obj2",
          "text": "Meyl və kəsişməni düsturla addım-addım hesablamaq",
          "level": "apply"
        }
      ],
      "sections": [
        {
          "id": "goal",
          "title": "Məqsəd",
          "kind": "concept"
        },
        {
          "id": "rotating",
          "title": "Xətti fırladaq",
          "kind": "step-by-step"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: SSR əyrisi",
          "kind": "visualization"
        },
        {
          "id": "derivative",
          "title": "Törəmə sıfırdır",
          "kind": "math"
        },
        {
          "id": "worked-example",
          "title": "Addım-addım hesablama",
          "kind": "worked-example"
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
        "linear-regression",
        "least-squares",
        "sum-of-squared-residuals",
        "derivative"
      ],
      "interactiveDemoReferences": [
        "sq-ssr-landscape"
      ],
      "codeExampleIds": [
        "sq04.code.least-squares"
      ],
      "quizId": "sq04.quiz.least-squares",
      "exerciseIds": [
        "sq04.ex.ols-hand"
      ],
      "resourceIds": [
        "res.sklearn-linear-models",
        "res.statquest"
      ]
    },
    {
      "id": "sq04.significance",
      "slug": "r2-ve-p-deyer",
      "title": "R², F statistikası və p-dəyər",
      "description": "Eyni R², fərqli etibarlılıq: 3 nöqtə və 10 nöqtə; F statistikasının quruluşu və reqressiyanın p-dəyəri.",
      "type": "visual-simulation",
      "estimatedDuration": 45,
      "difficulty": "beginner",
      "status": "published",
      "tags": [
        "F-test",
        "p-value"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "sq04.least-squares"
        }
      ],
      "learningObjectives": [
        {
          "id": "sq04.significance.obj1",
          "text": "F statistikasını hesablayıb p-dəyərə çevirmək",
          "level": "apply"
        },
        {
          "id": "sq04.significance.obj2",
          "text": "R² ilə p-dəyərin fərqli suallara cavab verdiyini izah etmək",
          "level": "understand"
        }
      ],
      "sections": [
        {
          "id": "r2-again",
          "title": "Nə qədər yaxşıdır?",
          "kind": "concept"
        },
        {
          "id": "small-n",
          "title": "Az nöqtənin tələsi",
          "kind": "concept"
        },
        {
          "id": "f-statistic",
          "title": "F statistikası",
          "kind": "math"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: nöqtə sayı və etibarlılıq",
          "kind": "visualization"
        },
        {
          "id": "python",
          "title": "Python: F və p",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "r-squared",
        "f-statistic",
        "p-value",
        "statistical-power"
      ],
      "interactiveDemoReferences": [
        "sq-regression-significance"
      ],
      "codeExampleIds": [
        "sq04.code.significance"
      ],
      "quizId": "sq04.quiz.significance",
      "exerciseIds": [
        "sq04.ex.f-sim"
      ],
      "resourceIds": [
        "res.scipy-stats",
        "res.statquest"
      ]
    },
    {
      "id": "sq04.multiple",
      "slug": "coxlu-reqressiya",
      "title": "Çoxlu xətti reqressiya",
      "description": "Dərs saatı, yuxu və ayaqqabı ölçüsü: bir neçə xüsusiyyətli model, əmsalların şərhi, düzəldilmiş R² və iç-içə modellərin F testi.",
      "type": "visual-simulation",
      "estimatedDuration": 45,
      "difficulty": "beginner",
      "status": "published",
      "tags": [
        "multiple regression",
        "adjusted R²"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "sq04.significance"
        }
      ],
      "learningObjectives": [
        {
          "id": "sq04.multiple.obj1",
          "text": "Çoxlu reqressiya qurub əmsalları şərh etmək",
          "level": "apply"
        },
        {
          "id": "sq04.multiple.obj2",
          "text": "Faydasız xüsusiyyətləri düzəldilmiş R² və F testi ilə aşkar etmək",
          "level": "evaluate"
        }
      ],
      "sections": [
        {
          "id": "more-features",
          "title": "Bir neçə xüsusiyyət",
          "kind": "concept"
        },
        {
          "id": "example",
          "title": "Nümunə: 20 tələbə",
          "kind": "worked-example"
        },
        {
          "id": "adjusted",
          "title": "Düzəldilmiş R² və F testi",
          "kind": "math"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: xüsusiyyətləri seçin",
          "kind": "visualization"
        },
        {
          "id": "python",
          "title": "Python: bütün kombinasiyalar",
          "kind": "python"
        },
        {
          "id": "pitfalls",
          "title": "Tələlər",
          "kind": "common-mistakes"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "multiple-linear-regression",
        "adjusted-r-squared",
        "r-squared",
        "f-statistic",
        "feature"
      ],
      "interactiveDemoReferences": [
        "sq-multiple-regression"
      ],
      "codeExampleIds": [
        "sq04.code.multiple"
      ],
      "quizId": "sq04.quiz.multiple",
      "exerciseIds": [
        "sq04.ex.cv-features"
      ],
      "resourceIds": [
        "res.sklearn-linear-models"
      ]
    }
  ]
};
