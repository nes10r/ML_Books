import type { z } from "zod";
import type { quizSchema } from "@/lib/schemas";

export const sqChapter03Quizzes: z.input<typeof quizSchema>[] = [
  {
    "id": "sq03.quiz.histograms",
    "title": "Bilik yoxlaması: Histoqramlar",
    "description": "Histoqram qurmaq və şərh etmək.",
    "chapterId": "sq03",
    "lessonId": "sq03.histograms",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Histoqramda qutunun eni çox kiçik seçilərsə nə baş verir?",
        "options": [
          {
            "id": "a",
            "text": "Forma daha aydın görünür"
          },
          {
            "id": "b",
            "text": "Histoqram dişli və səs-küylü olur"
          },
          {
            "id": "c",
            "text": "Bütün məlumat bir qutuya düşür"
          },
          {
            "id": "d",
            "text": "Ortalama dəyişir"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Hər qutuya bir-iki müşahidə düşür, təsadüfi dalğalanmalar formanı gizlədir."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "60 almadan 15-i 160–170 q arasındadır. Növbəti almanın bu aralıqda olma ehtimalının histoqram təxmini nədir?",
        "options": [
          {
            "id": "a",
            "text": "15%"
          },
          {
            "id": "b",
            "text": "25%"
          },
          {
            "id": "c",
            "text": "60%"
          },
          {
            "id": "d",
            "text": "0.15%"
          }
        ],
        "correctOptionId": "b",
        "explanation": "15 / 60 = 0.25."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "Histoqramda heç bir müşahidə olmayan aralığın ehtimalı mütləq sıfırdır.",
        "answer": false,
        "explanation": "Sadəcə bu nümunədə müşahidə olunmayıb; paylanma modeli kiçik ehtimal verə bilər."
      }
    ]
  },
  {
    "id": "sq03.quiz.distributions",
    "title": "Bilik yoxlaması: Ehtimal paylanmaları",
    "description": "Diskret və kəsilməz paylanmalar.",
    "chapterId": "sq03",
    "lessonId": "sq03.distributions",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Hər birinin uğur ehtimalı 0.5 olan 4 atışdan düz 2-nin uğurlu olma ehtimalı nədir?",
        "options": [
          {
            "id": "a",
            "text": "0.25"
          },
          {
            "id": "b",
            "text": "0.375"
          },
          {
            "id": "c",
            "text": "0.5"
          },
          {
            "id": "d",
            "text": "0.0625"
          }
        ],
        "correctOptionId": "b",
        "explanation": "C(4,2)·0.5²·0.5² = 6 · 0.0625 = 0.375."
      },
      {
        "id": "q2",
        "type": "true-false",
        "prompt": "Kəsilməz paylanmada tam bir qiymətin (məs., tam 150 q) ehtimalı sıfırdır.",
        "answer": true,
        "explanation": "Ehtimal yalnız aralıqlar üçün müsbətdir — əyrinin altındakı sahədir."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "Normal paylanmada qiymətlərin təxminən neçə faizi μ ± 2σ aralığındadır?",
        "options": [
          {
            "id": "a",
            "text": "50%"
          },
          {
            "id": "b",
            "text": "68%"
          },
          {
            "id": "c",
            "text": "95%"
          },
          {
            "id": "d",
            "text": "99.7%"
          }
        ],
        "correctOptionId": "c",
        "explanation": "68–95–99.7 qaydası."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Bir saatda gələn zənglərin sayını hansı paylanma təsvir edir?",
        "options": [
          {
            "id": "a",
            "text": "Normal"
          },
          {
            "id": "b",
            "text": "Puasson"
          },
          {
            "id": "c",
            "text": "Bərabər"
          },
          {
            "id": "d",
            "text": "Eksponensial"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Vaxt vahidində hadisələrin sayı — Puasson. Zənglər arasındakı vaxt isə eksponensialdır."
      }
    ]
  },
  {
    "id": "sq03.quiz.residuals",
    "title": "Bilik yoxlaması: Qalıqlar, SSR və MSE",
    "description": "Modelin uyğunluğunu ölçmək.",
    "chapterId": "sq03",
    "lessonId": "sq03.residuals",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Müşahidə 66, proqnoz 60.1-dir. Qalıq nədir?",
        "options": [
          {
            "id": "a",
            "text": "−5.9"
          },
          {
            "id": "b",
            "text": "5.9"
          },
          {
            "id": "c",
            "text": "34.8"
          },
          {
            "id": "d",
            "text": "126.1"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Qalıq = müşahidə − proqnoz = 5.9."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Qalıqların sadə cəmi niyə modelin keyfiyyəti üçün yararsızdır?",
        "options": [
          {
            "id": "a",
            "text": "Hesablamaq çətindir"
          },
          {
            "id": "b",
            "text": "Müsbət və mənfi qalıqlar bir-birini yeyir"
          },
          {
            "id": "c",
            "text": "Həmişə çox böyük olur"
          },
          {
            "id": "d",
            "text": "Vahidsizdir"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Hətta orta xəttin də qalıqlarının cəmi sıfırdır."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "SSR = 300, n = 12. MSE nədir?",
        "options": [
          {
            "id": "a",
            "text": "25"
          },
          {
            "id": "b",
            "text": "3600"
          },
          {
            "id": "c",
            "text": "288"
          },
          {
            "id": "d",
            "text": "312"
          }
        ],
        "correctOptionId": "a",
        "explanation": "300 / 12 = 25."
      },
      {
        "id": "q4",
        "type": "true-false",
        "prompt": "Ballar 100-lük şkaladan 10-luq şkalaya keçirilsə, MSE 100 dəfə kiçilir.",
        "answer": true,
        "explanation": "Qalıqlar 10 dəfə kiçilir, kvadratları 100 dəfə."
      }
    ]
  },
  {
    "id": "sq03.quiz.r-squared",
    "title": "Bilik yoxlaması: R²",
    "description": "İzah olunan dəyişkənlik.",
    "chapterId": "sq03",
    "lessonId": "sq03.r-squared",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "SS(orta) = 200, SS(xətt) = 50. R² nədir?",
        "options": [
          {
            "id": "a",
            "text": "0.25"
          },
          {
            "id": "b",
            "text": "0.75"
          },
          {
            "id": "c",
            "text": "4"
          },
          {
            "id": "d",
            "text": "150"
          }
        ],
        "correctOptionId": "b",
        "explanation": "(200 − 50) / 200 = 0.75."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "R² = 0 nə deməkdir?",
        "options": [
          {
            "id": "a",
            "text": "Model mükəmməldir"
          },
          {
            "id": "b",
            "text": "Model orta xətdən yaxşı deyil"
          },
          {
            "id": "c",
            "text": "Bütün qalıqlar sıfırdır"
          },
          {
            "id": "d",
            "text": "Əlaqə mənfidir"
          }
        ],
        "correctOptionId": "b",
        "explanation": "SS(xətt) = SS(orta)."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "Böyük R² X-in Y-yə səbəb olduğunu sübut edir.",
        "answer": false,
        "explanation": "Korrelyasiya səbəbiyyət deyil."
      },
      {
        "id": "q4",
        "type": "true-false",
        "prompt": "Yeni (test) məlumatda R² mənfi ola bilər.",
        "answer": true,
        "explanation": "Model ortadan da pis proqnoz verərsə."
      }
    ]
  },
  {
    "id": "sq03.quiz.p-values",
    "title": "Bilik yoxlaması: p-dəyərlər",
    "description": "Sıfır fərziyyə, yalançı müsbət və güc.",
    "chapterId": "sq03",
    "lessonId": "sq03.p-values",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "p = 0.03 düzgün şərhi hansıdır?",
        "options": [
          {
            "id": "a",
            "text": "Sıfır fərziyyənin doğru olma ehtimalı 3%-dir"
          },
          {
            "id": "b",
            "text": "Fərq olmasaydı, ən azı bu qədər böyük fərq 3% hallarda yaranardı"
          },
          {
            "id": "c",
            "text": "Effekt 3% böyüklüyündədir"
          },
          {
            "id": "d",
            "text": "Təcrübəni təkrarlasaq, 97% ehtimalla eyni nəticə alarıq"
          }
        ],
        "correctOptionId": "b",
        "explanation": "p-dəyər sıfır fərziyyə şərtilə məlumatın ehtimalıdır."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Həqiqi fərq olmadıqda 1000 təcrübədən təxminən neçəsi p < 0.05 verəcək?",
        "options": [
          {
            "id": "a",
            "text": "0"
          },
          {
            "id": "b",
            "text": "5"
          },
          {
            "id": "c",
            "text": "50"
          },
          {
            "id": "d",
            "text": "500"
          }
        ],
        "correctOptionId": "c",
        "explanation": "Təxminən 5% — yalançı müsbətlər."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "p ≥ 0.05 iki qrupun eyni olduğunu sübut edir.",
        "answer": false,
        "explanation": "Bəlkə nümunə kiçikdir və testin gücü çatmır."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Testin gücünü artırmağın ən birbaşa yolu hansıdır?",
        "options": [
          {
            "id": "a",
            "text": "Hədd 0.05-i 0.01-ə endirmək"
          },
          {
            "id": "b",
            "text": "Nümunə həcmini artırmaq"
          },
          {
            "id": "c",
            "text": "Daha az qrup müqayisə etmək"
          },
          {
            "id": "d",
            "text": "Ortaları yuvarlaqlaşdırmaq"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Güc nümunə həcmi ilə artır; hədd sərtləşdikcə isə azalır."
      }
    ]
  },
  {
    "id": "sq03.quiz.final",
    "title": "Vizual bələdçi, fəsil 3 — yekun test",
    "description": "Fəsil 3: histoqramlar, paylanmalar, qalıqlar, SSR/MSE, R² və p-dəyərlər. Keçid balı: 70%.",
    "chapterId": "sq03",
    "passingScore": 0.7,
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Diskret paylanmada ehtimallar necə tapılır?",
        "options": [
          {
            "id": "a",
            "text": "Əyrinin altındakı sahə ilə"
          },
          {
            "id": "b",
            "text": "Uyğun nəticələrin ehtimallarının cəmi ilə"
          },
          {
            "id": "c",
            "text": "Əyrinin hündürlüyü ilə"
          },
          {
            "id": "d",
            "text": "Ortaya bölməklə"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Diskret paylanmada hər nəticənin öz ehtimalı var."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Almalar μ = 150, σ = 16 normal paylanırsa, təxminən neçə faizi 134–166 q arasındadır?",
        "options": [
          {
            "id": "a",
            "text": "50%"
          },
          {
            "id": "b",
            "text": "68%"
          },
          {
            "id": "c",
            "text": "95%"
          },
          {
            "id": "d",
            "text": "99.7%"
          }
        ],
        "correctOptionId": "b",
        "explanation": "μ ± σ."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "SSR niyə nöqtə sayı fərqli olan məlumatları müqayisə etmək üçün əlverişsizdir?",
        "options": [
          {
            "id": "a",
            "text": "Mənfi ola bilər"
          },
          {
            "id": "b",
            "text": "Nöqtə sayı artdıqca böyüyür"
          },
          {
            "id": "c",
            "text": "Vahidsizdir"
          },
          {
            "id": "d",
            "text": "Həmişə sıfırdır"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Ona görə MSE = SSR / n istifadə olunur."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Hansı ölçü həm nöqtə sayından, həm də vahiddən asılı deyil?",
        "options": [
          {
            "id": "a",
            "text": "SSR"
          },
          {
            "id": "b",
            "text": "MSE"
          },
          {
            "id": "c",
            "text": "R²"
          },
          {
            "id": "d",
            "text": "Qalıqların cəmi"
          }
        ],
        "correctOptionId": "c",
        "explanation": "R² iki SSR-in nisbətidir."
      },
      {
        "id": "q5",
        "type": "true-false",
        "prompt": "Bir xüsusiyyətli xətti reqressiyada R² korrelyasiya əmsalının kvadratına bərabərdir.",
        "answer": true,
        "explanation": "R² = r²."
      },
      {
        "id": "q6",
        "type": "multiple-choice",
        "prompt": "p-dəyər haqqında hansılar doğrudur?",
        "options": [
          {
            "id": "a",
            "text": "Sıfır fərziyyə doğru olduqda bərabər paylanır"
          },
          {
            "id": "b",
            "text": "Effektin böyüklüyünü ölçür"
          },
          {
            "id": "c",
            "text": "Nümunə böyüdükcə eyni effekt üçün kiçilir"
          },
          {
            "id": "d",
            "text": "Sıfır fərziyyənin ehtimalıdır"
          }
        ],
        "correctOptionIds": [
          "a",
          "c"
        ],
        "explanation": "p-dəyər effekt böyüklüyü və ya fərziyyənin ehtimalı deyil."
      },
      {
        "id": "q7",
        "type": "single-choice",
        "prompt": "20 müstəqil test aparılır, heç birində həqiqi effekt yoxdur. Təxminən neçəsi p < 0.05 verəcək?",
        "options": [
          {
            "id": "a",
            "text": "0"
          },
          {
            "id": "b",
            "text": "1"
          },
          {
            "id": "c",
            "text": "5"
          },
          {
            "id": "d",
            "text": "10"
          }
        ],
        "correctOptionId": "b",
        "explanation": "20 × 0.05 = 1 — çoxlu test problemi."
      },
      {
        "id": "q8",
        "type": "single-choice",
        "prompt": "Qalıqların kvadratlaşdırılmasının səbəbi hansı DEYİL?",
        "options": [
          {
            "id": "a",
            "text": "Səhvlər bir-birini yeməsin"
          },
          {
            "id": "b",
            "text": "Böyük səhvlər daha ağır cəzalansın"
          },
          {
            "id": "c",
            "text": "Hamar törəmə alınsın"
          },
          {
            "id": "d",
            "text": "Proqnozlar həmişə müsbət olsun"
          }
        ],
        "correctOptionId": "d",
        "explanation": "Kvadratlaşdırma proqnozlara deyil, qalıqlara tətbiq olunur."
      }
    ]
  }
];
