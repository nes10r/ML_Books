import type { ChapterInput } from "@/lib/schemas";

export const sqChapter05: ChapterInput = {
  "id": "sq05",
  "slug": "gradient-descent",
  "number": 5,
  "partId": "sq-part-1",
  "title": "Qradiyent enmə",
  "description": "Parametrləri addım-addım optimallaşdırmaq: törəmə və öyrənmə sürəti, zəncir qaydası ilə SSR-in törəmələri, iki parametrli enmə, tam paket, mini-paket və stoxastik qradiyent enmə.",
  "estimatedDuration": 160,
  "difficulty": "intermediate",
  "status": "published",
  "bookReference": {
    "chapter": 5,
    "originalTitle": "Gradient Descent"
  },
  "tags": [
    "gradient descent",
    "derivative",
    "chain rule",
    "SGD"
  ],
  "prerequisites": [
    {
      "kind": "chapter",
      "chapterId": "sq04"
    }
  ],
  "learningObjectives": [
    {
      "id": "sq05.obj.step",
      "text": "Qradiyent enmənin addımlarını əl ilə icra etmək",
      "level": "apply"
    },
    {
      "id": "sq05.obj.chain",
      "text": "Zəncir qaydası ilə SSR-in törəmələrini çıxarmaq",
      "level": "apply"
    },
    {
      "id": "sq05.obj.lr",
      "text": "Öyrənmə sürətinin yaxınlaşmaya və dağılmaya təsirini təhlil etmək",
      "level": "analyze"
    },
    {
      "id": "sq05.obj.sgd",
      "text": "Tam paket, mini-paket və stoxastik variantları müqayisə etmək",
      "level": "evaluate"
    }
  ],
  "mediaReferences": [],
  "interactiveDemoReferences": [
    "sq-gd-intercept",
    "sq-gd-two-params",
    "sq-sgd-compare"
  ],
  "githubReferences": [],
  "quizIds": [
    "sq05.quiz.final"
  ],
  "lessons": [
    {
      "id": "sq05.intercept",
      "slug": "kesisme-addim-addim",
      "title": "Qradiyent enmə: kəsişmə addım-addım",
      "description": "Üç nöqtə, bir parametr: başlanğıc təxmin, törəmə, addım ölçüsü = törəmə × öyrənmə sürəti, dayanma şərtləri və dağılma.",
      "type": "visual-simulation",
      "estimatedDuration": 45,
      "difficulty": "intermediate",
      "status": "published",
      "tags": [
        "gradient descent",
        "learning rate"
      ],
      "prerequisites": [
        {
          "kind": "chapter",
          "chapterId": "sq04"
        }
      ],
      "learningObjectives": [
        {
          "id": "sq05.intercept.obj1",
          "text": "Qradiyent enmənin addımlarını əl ilə hesablamaq",
          "level": "apply"
        },
        {
          "id": "sq05.intercept.obj2",
          "text": "Öyrənmə sürətinin təsirini izah etmək",
          "level": "understand"
        }
      ],
      "sections": [
        {
          "id": "why",
          "title": "Niyə qradiyent enmə?",
          "kind": "concept"
        },
        {
          "id": "setup",
          "title": "Məsələ və başlanğıc təxmin",
          "kind": "worked-example"
        },
        {
          "id": "derivative",
          "title": "İstiqaməti törəmə deyir",
          "kind": "math"
        },
        {
          "id": "step",
          "title": "Addım-addım",
          "kind": "step-by-step"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: addımları izləyin",
          "kind": "visualization"
        },
        {
          "id": "python",
          "title": "Python: addımlar cədvəli",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "gradient-descent",
        "derivative",
        "learning-rate",
        "step-size",
        "sum-of-squared-residuals"
      ],
      "interactiveDemoReferences": [
        "sq-gd-intercept"
      ],
      "codeExampleIds": [
        "sq05.code.intercept"
      ],
      "quizId": "sq05.quiz.intercept",
      "exerciseIds": [
        "sq05.ex.gd-hand"
      ],
      "resourceIds": [
        "res.statquest"
      ]
    },
    {
      "id": "sq05.chain-rule",
      "slug": "toreme-ve-zencir-qaydasi",
      "title": "Törəmə və zəncir qaydası",
      "description": "Törəmə toxunanın meyli kimi, qüvvət qaydası, zəncir qaydası və SSR-in kəsişmə və meylə görə törəmələrinin çıxarılması.",
      "type": "math",
      "estimatedDuration": 35,
      "difficulty": "intermediate",
      "status": "published",
      "tags": [
        "derivative",
        "chain rule"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "sq05.intercept"
        }
      ],
      "learningObjectives": [
        {
          "id": "sq05.chain-rule.obj1",
          "text": "Zəncir qaydasını iç-içə funksiyaya tətbiq etmək",
          "level": "apply"
        },
        {
          "id": "sq05.chain-rule.obj2",
          "text": "SSR-in törəmələrini çıxarıb ədədi yoxlamaq",
          "level": "apply"
        }
      ],
      "sections": [
        {
          "id": "derivative-intuition",
          "title": "Törəmə nədir",
          "kind": "concept"
        },
        {
          "id": "chain-rule",
          "title": "Zəncir qaydası",
          "kind": "math"
        },
        {
          "id": "worked-example",
          "title": "SSR-in törəmələri",
          "kind": "worked-example"
        },
        {
          "id": "why-it-matters",
          "title": "Bu niyə vacibdir",
          "kind": "case-study"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "derivative",
        "chain-rule",
        "cost-function"
      ],
      "codeExampleIds": [],
      "quizId": "sq05.quiz.chain-rule",
      "exerciseIds": [
        "sq05.ex.numeric-grad"
      ],
      "resourceIds": []
    },
    {
      "id": "sq05.two-params",
      "slug": "iki-parametr",
      "title": "İki parametrli qradiyent enmə",
      "description": "Kəsişmə və meylin birlikdə yenilənməsi, qradiyent vektoru, SSR səthi, öyrənmə sürətinin həddi və xüsusiyyətlərin miqyası.",
      "type": "visual-simulation",
      "estimatedDuration": 40,
      "difficulty": "intermediate",
      "status": "published",
      "tags": [
        "gradient",
        "convexity"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "sq05.chain-rule"
        }
      ],
      "learningObjectives": [
        {
          "id": "sq05.two-params.obj1",
          "text": "İki parametri eyni anda yeniləmək",
          "level": "apply"
        },
        {
          "id": "sq05.two-params.obj2",
          "text": "SSR səthinin formasının enməyə təsirini izah etmək",
          "level": "analyze"
        }
      ],
      "sections": [
        {
          "id": "two-at-once",
          "title": "İki parametr birlikdə",
          "kind": "math"
        },
        {
          "id": "landscape",
          "title": "SSR səthi və ilk addım",
          "kind": "worked-example"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: səth üzərində enmə",
          "kind": "visualization"
        },
        {
          "id": "scaling",
          "title": "Miqyas və uzunsov vadilər",
          "kind": "common-mistakes"
        },
        {
          "id": "python",
          "title": "Python: öyrənmə sürətləri",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "gradient-descent",
        "learning-rate",
        "convex-function",
        "feature-scaling"
      ],
      "interactiveDemoReferences": [
        "sq-gd-two-params"
      ],
      "codeExampleIds": [
        "sq05.code.both"
      ],
      "quizId": "sq05.quiz.two-params",
      "exerciseIds": [
        "sq05.ex.scaling"
      ],
      "resourceIds": [
        "res.statquest"
      ]
    },
    {
      "id": "sq05.sgd",
      "slug": "stoxastik-qradiyent-enme",
      "title": "Stoxastik və mini-paket qradiyent enmə",
      "description": "Böyük məlumatda tam paketin dəyəri, bir nöqtə ilə küylü addımlar, mini-paketlər və titrəməni azaltmaq üsulları.",
      "type": "visual-simulation",
      "estimatedDuration": 40,
      "difficulty": "intermediate",
      "status": "published",
      "tags": [
        "SGD",
        "mini-batch"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "sq05.two-params"
        }
      ],
      "learningObjectives": [
        {
          "id": "sq05.sgd.obj1",
          "text": "Tam paket, mini-paket və stoxastik variantları müqayisə etmək",
          "level": "evaluate"
        },
        {
          "id": "sq05.sgd.obj2",
          "text": "SGD-nin küyünü azaldan üsulları izah etmək",
          "level": "understand"
        }
      ],
      "sections": [
        {
          "id": "cost",
          "title": "Tam paketin dəyəri",
          "kind": "concept"
        },
        {
          "id": "sgd",
          "title": "Stoxastik və mini-paket",
          "kind": "math"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: üç variant",
          "kind": "visualization"
        },
        {
          "id": "tricks",
          "title": "Praktik üsullar",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: əl ilə və SGDRegressor",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "batch-gradient-descent",
        "stochastic-gradient-descent",
        "mini-batch-gradient-descent",
        "epoch",
        "learning-schedule"
      ],
      "interactiveDemoReferences": [
        "sq-sgd-compare"
      ],
      "codeExampleIds": [
        "sq05.code.sgd"
      ],
      "quizId": "sq05.quiz.sgd",
      "exerciseIds": [
        "sq05.ex.schedule"
      ],
      "resourceIds": [
        "res.sklearn-sgd"
      ]
    }
  ]
};
