import type { ChapterInput } from "@/lib/schemas";

export const sqChapter03: ChapterInput = {
  "id": "sq03",
  "slug": "statistics-fundamentals",
  "number": 3,
  "partId": "sq-part-1",
  "title": "Statistikanın təməl anlayışları",
  "description": "Histoqramlar, diskret və kəsilməz ehtimal paylanmaları, modellər və qalıqlar, SSR və MSE, R², sıfır fərziyyə və p-dəyərlər — simulyasiyalar və əl ilə hesablamalarla.",
  "estimatedDuration": 200,
  "difficulty": "beginner",
  "status": "published",
  "bookReference": {
    "chapter": 3,
    "originalTitle": "Fundamental Concepts in Statistics"
  },
  "tags": [
    "statistics",
    "distributions",
    "R²",
    "p-value"
  ],
  "prerequisites": [
    {
      "kind": "chapter",
      "chapterId": "sq02"
    }
  ],
  "learningObjectives": [
    {
      "id": "sq03.obj.hist",
      "text": "Histoqram qurub ondan ehtimalları təxmin etmək",
      "level": "apply"
    },
    {
      "id": "sq03.obj.dist",
      "text": "Diskret və kəsilməz paylanmalarda ehtimalları hesablamaq",
      "level": "apply"
    },
    {
      "id": "sq03.obj.fit",
      "text": "Qalıq, SSR, MSE və R² ilə modelin uyğunluğunu qiymətləndirmək",
      "level": "evaluate"
    },
    {
      "id": "sq03.obj.p",
      "text": "p-dəyəri düzgün şərh etmək, yalançı müsbət və test gücü anlayışlarını izah etmək",
      "level": "understand"
    }
  ],
  "mediaReferences": [],
  "interactiveDemoReferences": [
    "sq-histogram-bins",
    "sq-distribution-explorer",
    "sq-residual-squares",
    "sq-r-squared",
    "sq-pvalue-simulator"
  ],
  "githubReferences": [],
  "quizIds": [
    "sq03.quiz.final"
  ],
  "lessons": [
    {
      "id": "sq03.histograms",
      "slug": "histoqramlar",
      "title": "Histoqramlar",
      "description": "60 almanın çəkisi: qutulara bölmək, qutu eninin təsiri və histoqramdan ehtimal təxmini.",
      "type": "visual-simulation",
      "estimatedDuration": 35,
      "difficulty": "beginner",
      "status": "published",
      "tags": [
        "histogram"
      ],
      "prerequisites": [
        {
          "kind": "chapter",
          "chapterId": "sq02"
        }
      ],
      "learningObjectives": [
        {
          "id": "sq03.histograms.obj1",
          "text": "Histoqram qurmaq və qutu eninin təsirini izah etmək",
          "level": "apply"
        },
        {
          "id": "sq03.histograms.obj2",
          "text": "Histoqramdan aralığın ehtimalını təxmin etmək",
          "level": "apply"
        }
      ],
      "sections": [
        {
          "id": "why-statistics",
          "title": "Niyə statistika?",
          "kind": "concept"
        },
        {
          "id": "building",
          "title": "Histoqram qurmaq",
          "kind": "step-by-step"
        },
        {
          "id": "bins",
          "title": "Qutunun eni",
          "kind": "concept"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: qutular və məlumat həcmi",
          "kind": "visualization"
        },
        {
          "id": "prediction",
          "title": "Histoqram proqnoz aləti kimi",
          "kind": "worked-example"
        },
        {
          "id": "python",
          "title": "Python: xülasə və histoqram",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "histogram",
        "standard-deviation",
        "probability-distribution"
      ],
      "interactiveDemoReferences": [
        "sq-histogram-bins"
      ],
      "codeExampleIds": [
        "sq03.code.distributions"
      ],
      "quizId": "sq03.quiz.histograms",
      "exerciseIds": [
        "sq03.ex.hist-bins"
      ],
      "resourceIds": [
        "res.seeing-theory",
        "res.statquest"
      ]
    },
    {
      "id": "sq03.distributions",
      "slug": "ehtimal-paylanmalari",
      "title": "Ehtimal paylanmaları",
      "description": "Binomial və Puasson (diskret), normal, eksponensial və bərabər (kəsilməz) paylanmalar; ehtimal sahə kimi.",
      "type": "math",
      "estimatedDuration": 45,
      "difficulty": "beginner",
      "status": "published",
      "tags": [
        "binomial",
        "normal",
        "poisson"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "sq03.histograms"
        }
      ],
      "learningObjectives": [
        {
          "id": "sq03.distributions.obj1",
          "text": "Binomial ehtimalı addım-addım hesablamaq",
          "level": "apply"
        },
        {
          "id": "sq03.distributions.obj2",
          "text": "Kəsilməz paylanmada ehtimalı sahə kimi şərh etmək",
          "level": "understand"
        }
      ],
      "sections": [
        {
          "id": "idea",
          "title": "Histoqramdan paylanmaya",
          "kind": "concept"
        },
        {
          "id": "discrete",
          "title": "Diskret paylanmalar",
          "kind": "math"
        },
        {
          "id": "continuous",
          "title": "Kəsilməz paylanmalar",
          "kind": "math"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: paylanmalar",
          "kind": "visualization"
        },
        {
          "id": "models",
          "title": "Paylanmalar ML-də",
          "kind": "case-study"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "probability-distribution",
        "binomial-distribution",
        "poisson-distribution",
        "normal-distribution",
        "exponential-distribution",
        "uniform-distribution",
        "standard-deviation"
      ],
      "interactiveDemoReferences": [
        "sq-distribution-explorer"
      ],
      "codeExampleIds": [],
      "quizId": "sq03.quiz.distributions",
      "exerciseIds": [
        "sq03.ex.binomial-hand"
      ],
      "resourceIds": [
        "res.scipy-stats",
        "res.seeing-theory"
      ]
    },
    {
      "id": "sq03.residuals",
      "slug": "modeller-ve-qaliqlar",
      "title": "Modellər, qalıqlar, SSR və MSE",
      "description": "Model reallığın sadələşdirilməsidir; qalıqlar, niyə kvadratlar, SSR və MSE-nin üstünlükləri və məhdudiyyətləri.",
      "type": "visual-simulation",
      "estimatedDuration": 40,
      "difficulty": "beginner",
      "status": "published",
      "tags": [
        "residuals",
        "SSR",
        "MSE"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "sq03.distributions"
        }
      ],
      "learningObjectives": [
        {
          "id": "sq03.residuals.obj1",
          "text": "Qalıqları hesablayıb SSR və MSE-ni tapmaq",
          "level": "apply"
        },
        {
          "id": "sq03.residuals.obj2",
          "text": "Kvadratlaşdırmanın səbəblərini izah etmək",
          "level": "understand"
        }
      ],
      "sections": [
        {
          "id": "models",
          "title": "Model nədir",
          "kind": "concept"
        },
        {
          "id": "residuals",
          "title": "Qalıqlar",
          "kind": "concept"
        },
        {
          "id": "ssr",
          "title": "Qalıqların kvadratları cəmi",
          "kind": "math"
        },
        {
          "id": "mse",
          "title": "Orta kvadratik xəta",
          "kind": "math"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: kvadratları kiçildin",
          "kind": "visualization"
        },
        {
          "id": "python",
          "title": "Python: SSR, MSE və R²",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "model",
        "residual",
        "sum-of-squared-residuals",
        "mean-squared-error"
      ],
      "interactiveDemoReferences": [
        "sq-residual-squares"
      ],
      "codeExampleIds": [
        "sq03.code.residuals"
      ],
      "quizId": "sq03.quiz.residuals",
      "exerciseIds": [
        "sq03.ex.mae-vs-mse"
      ],
      "resourceIds": [
        "res.statquest"
      ]
    },
    {
      "id": "sq03.r-squared",
      "slug": "r-kvadrat",
      "title": "R²: model nə qədər izah edir?",
      "description": "Orta xətt ilə müqayisə, izah olunan dəyişkənlik payı, R² və korrelyasiya, R²-ın tələləri.",
      "type": "visual-simulation",
      "estimatedDuration": 35,
      "difficulty": "beginner",
      "status": "published",
      "tags": [
        "R²"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "sq03.residuals"
        }
      ],
      "learningObjectives": [
        {
          "id": "sq03.r-squared.obj1",
          "text": "R²-ı SS(orta) və SS(xətt) ilə hesablamaq",
          "level": "apply"
        },
        {
          "id": "sq03.r-squared.obj2",
          "text": "R²-ın məhdudiyyətlərini qiymətləndirmək",
          "level": "evaluate"
        }
      ],
      "sections": [
        {
          "id": "idea",
          "title": "İdeya: ortadan nə qədər yaxşıdır?",
          "kind": "math"
        },
        {
          "id": "interpretation",
          "title": "Şərh",
          "kind": "concept"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: iki panel",
          "kind": "visualization"
        },
        {
          "id": "caveats",
          "title": "R²-ın tələləri",
          "kind": "common-mistakes"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "r-squared",
        "sum-of-squared-residuals",
        "correlation-coefficient"
      ],
      "interactiveDemoReferences": [
        "sq-r-squared"
      ],
      "codeExampleIds": [],
      "quizId": "sq03.quiz.r-squared",
      "exerciseIds": [],
      "resourceIds": [
        "res.statquest"
      ]
    },
    {
      "id": "sq03.p-values",
      "slug": "p-deyerler",
      "title": "p-dəyərlər",
      "description": "İki gübrənin müqayisəsi: sıfır fərziyyə, t-test, simulyasiya ilə p-dəyərlərin paylanması, yalançı müsbətlər və testin gücü.",
      "type": "visual-simulation",
      "estimatedDuration": 45,
      "difficulty": "beginner",
      "status": "published",
      "tags": [
        "p-value",
        "hypothesis testing"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "sq03.r-squared"
        }
      ],
      "learningObjectives": [
        {
          "id": "sq03.p-values.obj1",
          "text": "p-dəyəri düzgün şərh etmək",
          "level": "understand"
        },
        {
          "id": "sq03.p-values.obj2",
          "text": "Yalançı müsbət, güc və çoxlu test problemini simulyasiya ilə izah etmək",
          "level": "analyze"
        }
      ],
      "sections": [
        {
          "id": "question",
          "title": "Fərq həqiqidir, yoxsa təsadüf?",
          "kind": "concept"
        },
        {
          "id": "null-hypothesis",
          "title": "Sıfır fərziyyə və p-dəyər",
          "kind": "concept"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: minlərlə təcrübə",
          "kind": "visualization"
        },
        {
          "id": "misconceptions",
          "title": "Tipik yanlış şərhlər",
          "kind": "common-mistakes"
        },
        {
          "id": "python",
          "title": "Python: t-test və güc",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "null-hypothesis",
        "p-value",
        "false-positive",
        "statistical-power"
      ],
      "interactiveDemoReferences": [
        "sq-pvalue-simulator"
      ],
      "codeExampleIds": [
        "sq03.code.pvalues"
      ],
      "quizId": "sq03.quiz.p-values",
      "exerciseIds": [
        "sq03.ex.multiple-testing"
      ],
      "resourceIds": [
        "res.scipy-stats",
        "res.statquest"
      ]
    }
  ]
};
