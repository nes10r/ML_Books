import type { z } from "zod";
import type { quizSchema } from "@/lib/schemas";

export const sqChapter04Quizzes: z.input<typeof quizSchema>[] = [
  {
    "id": "sq04.quiz.least-squares",
    "title": "Bilik yoxlaması: Ən kiçik kvadratlar",
    "description": "Xəttin tapılması.",
    "chapterId": "sq04",
    "lessonId": "sq04.least-squares",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Ən kiçik kvadratlar xətti hansı kəmiyyəti minimallaşdırır?",
        "options": [
          {
            "id": "a",
            "text": "Qalıqların cəmi"
          },
          {
            "id": "b",
            "text": "Qalıqların kvadratları cəmi"
          },
          {
            "id": "c",
            "text": "Perpendikulyar məsafələrin cəmi"
          },
          {
            "id": "d",
            "text": "Nöqtə sayı"
          }
        ],
        "correctOptionId": "b",
        "explanation": "SSR — şaquli qalıqların kvadratları cəmi."
      },
      {
        "id": "q2",
        "type": "true-false",
        "prompt": "Ən kiçik kvadratlar xətti həmişə (x̄, ȳ) nöqtəsindən keçir.",
        "answer": true,
        "explanation": "Kəsişmə üzrə törəmənin sıfırlanmasından b = ȳ − m·x̄ alınır."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "Sxy = 40, Sxx = 8, x̄ = 2, ȳ = 15. Kəsişmə nədir?",
        "options": [
          {
            "id": "a",
            "text": "5"
          },
          {
            "id": "b",
            "text": "10"
          },
          {
            "id": "c",
            "text": "15"
          },
          {
            "id": "d",
            "text": "25"
          }
        ],
        "correctOptionId": "a",
        "explanation": "m = 40/8 = 5; b = 15 − 5·2 = 5."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "SSR əyrisinin minimumunda toxunan xəttin meyli nədir?",
        "options": [
          {
            "id": "a",
            "text": "Ən böyükdür"
          },
          {
            "id": "b",
            "text": "Sıfırdır"
          },
          {
            "id": "c",
            "text": "Mənfidir"
          },
          {
            "id": "d",
            "text": "Bir"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Minimumda törəmə sıfırdır."
      }
    ]
  },
  {
    "id": "sq04.quiz.significance",
    "title": "Bilik yoxlaması: R² və p-dəyər",
    "description": "Gücü və etibarlılığı ayırmaq.",
    "chapterId": "sq04",
    "lessonId": "sq04.significance",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "3 nöqtədə R² = 0.89, p = 0.21. Ən düzgün nəticə hansıdır?",
        "options": [
          {
            "id": "a",
            "text": "Əlaqə güclü və etibarlıdır"
          },
          {
            "id": "b",
            "text": "Əlaqə güclü görünür, amma təsadüfi ola bilər"
          },
          {
            "id": "c",
            "text": "Əlaqə yoxdur"
          },
          {
            "id": "d",
            "text": "R² səhv hesablanıb"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Az nöqtədə böyük R² asanlıqla təsadüfən yaranır."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Düz xəttin F statistikasının məxrəcində qalıq dəyişkənlik nəyə bölünür?",
        "options": [
          {
            "id": "a",
            "text": "n"
          },
          {
            "id": "b",
            "text": "n − 1"
          },
          {
            "id": "c",
            "text": "n − 2"
          },
          {
            "id": "d",
            "text": "2"
          }
        ],
        "correctOptionId": "c",
        "explanation": "Düz xəttin 2 parametri var: sərbəstlik dərəcəsi n − 2."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "R² eyni olan iki reqressiyadan nöqtə sayı çox olanın p-dəyəri adətən kiçikdir.",
        "answer": true,
        "explanation": "Daha çox nöqtə daha çox sərbəstlik dərəcəsi və daha böyük F deməkdir."
      }
    ]
  },
  {
    "id": "sq04.quiz.multiple",
    "title": "Bilik yoxlaması: Çoxlu reqressiya",
    "description": "Bir neçə xüsusiyyət və düzəldilmiş R².",
    "chapterId": "sq04",
    "lessonId": "sq04.multiple",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Modelə tamamilə təsadüfi xüsusiyyət əlavə olunur. R²-a nə olur?",
        "options": [
          {
            "id": "a",
            "text": "Azalır"
          },
          {
            "id": "b",
            "text": "Azalmır (artır və ya eyni qalır)"
          },
          {
            "id": "c",
            "text": "Sıfır olur"
          },
          {
            "id": "d",
            "text": "Mənfi olur"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Ən kiçik kvadratlar əmsalı sıfıra yaxın seçə bilər; R² heç vaxt azalmır."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Faydasız xüsusiyyət əlavə edildikdə hansı göstərici adətən azalır?",
        "options": [
          {
            "id": "a",
            "text": "R²"
          },
          {
            "id": "b",
            "text": "Düzəldilmiş R²"
          },
          {
            "id": "c",
            "text": "SS(orta)"
          },
          {
            "id": "d",
            "text": "Nöqtə sayı"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Düzəldilmiş R² parametr sayına görə cəzalandırır."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "Təkbaşına zəif xüsusiyyət digər xüsusiyyətlərlə birlikdə modeli əhəmiyyətli dərəcədə yaxşılaşdıra bilər.",
        "answer": true,
        "explanation": "Yuxu saatı: təkbaşına R² = 0.07, dərs saatı ilə birlikdə 0.80 → 0.88."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Əmsal 2.39·yuxu necə şərh olunur?",
        "options": [
          {
            "id": "a",
            "text": "Yuxu balın 2.39%-ni izah edir"
          },
          {
            "id": "b",
            "text": "Dərs saatı sabit qalmaq şərtilə, hər əlavə saat yuxu ~2.4 bal qazandırır"
          },
          {
            "id": "c",
            "text": "Yuxu balı 2.39 dəfə artırır"
          },
          {
            "id": "d",
            "text": "Yuxu ilə bal arasında korrelyasiya 2.39-dur"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Çoxlu reqressiyada əmsal digər xüsusiyyətlər sabit qalmaq şərtilə təsirdir."
      }
    ]
  },
  {
    "id": "sq04.quiz.final",
    "title": "Vizual bələdçi, fəsil 4 — yekun test",
    "description": "Fəsil 4: ən kiçik kvadratlar, R², F statistikası, p-dəyər və çoxlu reqressiya. Keçid balı: 70%.",
    "chapterId": "sq04",
    "passingScore": 0.7,
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Meyl üçün qapalı düstur hansıdır?",
        "options": [
          {
            "id": "a",
            "text": "ȳ / x̄"
          },
          {
            "id": "b",
            "text": "Sxy / Sxx"
          },
          {
            "id": "c",
            "text": "Sxx / Sxy"
          },
          {
            "id": "d",
            "text": "SSR / n"
          }
        ],
        "correctOptionId": "b",
        "explanation": "m = Σ(x − x̄)(y − ȳ) / Σ(x − x̄)²."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Qalıqlar hansı istiqamətdə ölçülür?",
        "options": [
          {
            "id": "a",
            "text": "Üfüqi"
          },
          {
            "id": "b",
            "text": "Şaquli"
          },
          {
            "id": "c",
            "text": "Xəttə perpendikulyar"
          },
          {
            "id": "d",
            "text": "İstənilən"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Biz x-ə görə y-i proqnozlaşdırırıq."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "İki nöqtədən keçən xəttin R²-ı həmişə 1-dir.",
        "answer": true,
        "explanation": "Xətt hər iki nöqtədən dəqiq keçir; buna görə R² kiçik nümunədə aldadıcıdır."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "SS(orta) = 100, SS(xətt) = 20, n = 10. F nədir?",
        "options": [
          {
            "id": "a",
            "text": "4"
          },
          {
            "id": "b",
            "text": "32"
          },
          {
            "id": "c",
            "text": "80"
          },
          {
            "id": "d",
            "text": "5"
          }
        ],
        "correctOptionId": "b",
        "explanation": "(100 − 20)/1 ÷ (20/8) = 80 / 2.5 = 32."
      },
      {
        "id": "q5",
        "type": "multiple-choice",
        "prompt": "Hansılar doğrudur?",
        "options": [
          {
            "id": "a",
            "text": "R² əlaqənin gücünü ölçür"
          },
          {
            "id": "b",
            "text": "p-dəyər əlaqənin təsadüfi olub-olmamasını yoxlayır"
          },
          {
            "id": "c",
            "text": "Kiçik p həmişə böyük R² deməkdir"
          },
          {
            "id": "d",
            "text": "Böyük nümunədə zəif əlaqə də kiçik p verə bilər"
          }
        ],
        "correctOptionIds": [
          "a",
          "b",
          "d"
        ],
        "explanation": "Böyük nümunədə kiçik R²-lı əlaqə də 'əhəmiyyətli' ola bilər."
      },
      {
        "id": "q6",
        "type": "single-choice",
        "prompt": "n = 20, p = 3, R² = 0.88. Düzəldilmiş R² təxminən nədir?",
        "options": [
          {
            "id": "a",
            "text": "0.88"
          },
          {
            "id": "b",
            "text": "0.86"
          },
          {
            "id": "c",
            "text": "0.95"
          },
          {
            "id": "d",
            "text": "0.70"
          }
        ],
        "correctOptionId": "b",
        "explanation": "1 − 0.12 · 19/16 ≈ 0.8575."
      },
      {
        "id": "q7",
        "type": "true-false",
        "prompt": "Çoxlu reqressiyada xüsusiyyət sayını artırmaq həmişə test xətasını azaldır.",
        "answer": false,
        "explanation": "Faydasız xüsusiyyətlər həddən artıq uyğunlaşmaya səbəb ola bilər."
      }
    ]
  }
];
