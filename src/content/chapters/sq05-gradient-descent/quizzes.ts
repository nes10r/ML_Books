import type { z } from "zod";
import type { quizSchema } from "@/lib/schemas";

export const sqChapter05Quizzes: z.input<typeof quizSchema>[] = [
  {
    "id": "sq05.quiz.intercept",
    "title": "Bilik yoxlaması: Qradiyent enmə: bir parametr",
    "description": "Addım ölçüsü və öyrənmə sürəti.",
    "chapterId": "sq05",
    "lessonId": "sq05.intercept",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Törəmə −8, öyrənmə sürəti 0.1, cari kəsişmə 2. Yeni kəsişmə nədir?",
        "options": [
          {
            "id": "a",
            "text": "1.2"
          },
          {
            "id": "b",
            "text": "2.8"
          },
          {
            "id": "c",
            "text": "10"
          },
          {
            "id": "d",
            "text": "−6"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Addım = −8 × 0.1 = −0.8; yeni = 2 − (−0.8) = 2.8."
      },
      {
        "id": "q2",
        "type": "true-false",
        "prompt": "Öyrənmə sürəti sabit olsa da, minimuma yaxınlaşdıqca addımlar kiçilir.",
        "answer": true,
        "explanation": "Addım törəmə ilə mütənasibdir, törəmə isə minimuma yaxınlaşdıqca kiçilir."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "Öyrənmə sürəti çox böyük olarsa nə baş verə bilər?",
        "options": [
          {
            "id": "a",
            "text": "Alqoritm daha dəqiq olur"
          },
          {
            "id": "b",
            "text": "Hər addım minimumu aşır və alqoritm dağıla bilər"
          },
          {
            "id": "c",
            "text": "Törəmə sıfır olur"
          },
          {
            "id": "d",
            "text": "Heç nə dəyişmir"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Böyük addımlar minimumun o biri tərəfinə, getdikcə daha uzağa atır."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Qradiyent enmə adətən nə vaxt dayanır?",
        "options": [
          {
            "id": "a",
            "text": "SSR sıfır olanda"
          },
          {
            "id": "b",
            "text": "Addım ölçüsü çox kiçik olanda və ya addım limitinə çatanda"
          },
          {
            "id": "c",
            "text": "Törəmə mənfi olanda"
          },
          {
            "id": "d",
            "text": "İlk addımdan sonra"
          }
        ],
        "correctOptionId": "b",
        "explanation": "SSR sıfır olmaya bilər; addım ölçüsü və maksimum addım sayı standart şərtlərdir."
      }
    ]
  },
  {
    "id": "sq05.quiz.chain-rule",
    "title": "Bilik yoxlaması: Zəncir qaydası",
    "description": "SSR-in törəmələri.",
    "chapterId": "sq05",
    "lessonId": "sq05.chain-rule",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "f(x) = x³ funksiyasının törəməsi nədir?",
        "options": [
          {
            "id": "a",
            "text": "3x"
          },
          {
            "id": "b",
            "text": "3x²"
          },
          {
            "id": "c",
            "text": "x²"
          },
          {
            "id": "d",
            "text": "x³/3"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Qüvvət qaydası: n·xⁿ⁻¹."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "SSR₁ = (y − b − m·x)². ∂SSR₁/∂m nədir?",
        "options": [
          {
            "id": "a",
            "text": "2(y − b − m·x)"
          },
          {
            "id": "b",
            "text": "−2(y − b − m·x)"
          },
          {
            "id": "c",
            "text": "−2x(y − b − m·x)"
          },
          {
            "id": "d",
            "text": "−x"
          }
        ],
        "correctOptionId": "c",
        "explanation": "Xarici: 2r; daxili: ∂r/∂m = −x; hasil: −2x·r."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "Zəncir qaydasına görə iç-içə funksiyanın törəməsi pillələrin törəmələrinin cəmidir.",
        "answer": false,
        "explanation": "Hasilidir, cəmi deyil."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Qalıqlar 1, −1, 2 olarsa, ∂SSR/∂b nədir?",
        "options": [
          {
            "id": "a",
            "text": "4"
          },
          {
            "id": "b",
            "text": "−4"
          },
          {
            "id": "c",
            "text": "2"
          },
          {
            "id": "d",
            "text": "−8"
          }
        ],
        "correctOptionId": "b",
        "explanation": "−2 × (1 − 1 + 2) = −4."
      }
    ]
  },
  {
    "id": "sq05.quiz.two-params",
    "title": "Bilik yoxlaması: İki parametr",
    "description": "Qradiyent və SSR səthi.",
    "chapterId": "sq05",
    "lessonId": "sq05.two-params",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Qradiyent hansı istiqaməti göstərir?",
        "options": [
          {
            "id": "a",
            "text": "Ən sürətlə azalma"
          },
          {
            "id": "b",
            "text": "Ən sürətlə artma"
          },
          {
            "id": "c",
            "text": "Minimuma düz istiqamət"
          },
          {
            "id": "d",
            "text": "Təsadüfi istiqamət"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Biz onun əksinə — ən sürətlə enən istiqamətə gedirik."
      },
      {
        "id": "q2",
        "type": "true-false",
        "prompt": "Xətti reqressiyanın SSR səthinin yeganə minimumu var.",
        "answer": true,
        "explanation": "SSR qabarıq funksiyadır."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "Xüsusiyyətlər çox fərqli miqyasdadırsa, qradiyent enməni sürətləndirmək üçün nə etməli?",
        "options": [
          {
            "id": "a",
            "text": "Öyrənmə sürətini çox böyütmək"
          },
          {
            "id": "b",
            "text": "Xüsusiyyətləri standartlaşdırmaq"
          },
          {
            "id": "c",
            "text": "Bir xüsusiyyəti silmək"
          },
          {
            "id": "d",
            "text": "Addım limitini azaltmaq"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Standartlaşdırma səthi dairəviləşdirir."
      }
    ]
  },
  {
    "id": "sq05.quiz.sgd",
    "title": "Bilik yoxlaması: Stoxastik qradiyent enmə",
    "description": "Paket ölçüsünün təsiri.",
    "chapterId": "sq05",
    "lessonId": "sq05.sgd",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Stoxastik qradiyent enmə hər addımda neçə nöqtədən istifadə edir?",
        "options": [
          {
            "id": "a",
            "text": "Hamısından"
          },
          {
            "id": "b",
            "text": "Bir təsadüfi nöqtədən"
          },
          {
            "id": "c",
            "text": "Yarısından"
          },
          {
            "id": "d",
            "text": "İlk nöqtədən"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Ona görə addımlar ucuz, amma küylüdür."
      },
      {
        "id": "q2",
        "type": "multiple-choice",
        "prompt": "Mini-paket qradiyent enmənin xüsusiyyətləri hansılardır?",
        "options": [
          {
            "id": "a",
            "text": "Tam paketdən ucuz addımlar"
          },
          {
            "id": "b",
            "text": "SGD-dən daha az küylü"
          },
          {
            "id": "c",
            "text": "GPU-da səmərəli"
          },
          {
            "id": "d",
            "text": "Həmişə dəqiq minimumda dayanır"
          }
        ],
        "correctOptionIds": [
          "a",
          "b",
          "c"
        ],
        "explanation": "Sabit öyrənmə sürətində minimum ətrafında kiçik titrəmə qalır."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "Bir nöqtənin törəməsi ortalamada bütün məlumatın törəməsinə bərabərdir.",
        "answer": true,
        "explanation": "Ona görə SGD ortalamada düzgün istiqamətdə gedir."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Məlumatın bütün nöqtələrini bir dəfə keçmək necə adlanır?",
        "options": [
          {
            "id": "a",
            "text": "Addım"
          },
          {
            "id": "b",
            "text": "Epoxa"
          },
          {
            "id": "c",
            "text": "Paket"
          },
          {
            "id": "d",
            "text": "Qat"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Bir epoxa — bütün məlumat bir dəfə."
      }
    ]
  },
  {
    "id": "sq05.quiz.final",
    "title": "Vizual bələdçi, fəsil 5 — yekun test",
    "description": "Fəsil 5: qradiyent enmə, zəncir qaydası, öyrənmə sürəti və stoxastik variantlar. Keçid balı: 70%.",
    "chapterId": "sq05",
    "passingScore": 0.7,
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Qradiyent enmənin yeniləmə qaydası hansıdır?",
        "options": [
          {
            "id": "a",
            "text": "yeni = köhnə + törəmə"
          },
          {
            "id": "b",
            "text": "yeni = köhnə − törəmə × öyrənmə sürəti"
          },
          {
            "id": "c",
            "text": "yeni = törəmə × öyrənmə sürəti"
          },
          {
            "id": "d",
            "text": "yeni = köhnə / törəmə"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Törəmənin əksi istiqamətində addım."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Minimumda törəmə nəyə bərabərdir?",
        "options": [
          {
            "id": "a",
            "text": "1"
          },
          {
            "id": "b",
            "text": "0"
          },
          {
            "id": "c",
            "text": "Öyrənmə sürətinə"
          },
          {
            "id": "d",
            "text": "SSR-ə"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Toxunan üfüqidir."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "Qalıqlar 2, 0, 1; x-lər 1, 2, 3. ∂SSR/∂m nədir?",
        "options": [
          {
            "id": "a",
            "text": "−6"
          },
          {
            "id": "b",
            "text": "−10"
          },
          {
            "id": "c",
            "text": "−3"
          },
          {
            "id": "d",
            "text": "10"
          }
        ],
        "correctOptionId": "b",
        "explanation": "−2 × (1·2 + 2·0 + 3·1) = −10."
      },
      {
        "id": "q4",
        "type": "true-false",
        "prompt": "Qradiyent enmə yalnız qapalı həlli olan modellər üçün istifadə olunur.",
        "answer": false,
        "explanation": "Əksinə, onun əsas dəyəri qapalı həlli olmayan modellər üçündür."
      },
      {
        "id": "q5",
        "type": "single-choice",
        "prompt": "y = b − 6α(b − 1) yeniləməsində hansı öyrənmə sürəti dağılmaya səbəb olur?",
        "options": [
          {
            "id": "a",
            "text": "0.05"
          },
          {
            "id": "b",
            "text": "0.1"
          },
          {
            "id": "c",
            "text": "0.3"
          },
          {
            "id": "d",
            "text": "0.4"
          }
        ],
        "correctOptionId": "d",
        "explanation": "|1 − 6α| > 1 olduqda, yəni α > 1/3."
      },
      {
        "id": "q6",
        "type": "multiple-choice",
        "prompt": "Stoxastik qradiyent enmə haqqında hansılar doğrudur?",
        "options": [
          {
            "id": "a",
            "text": "Hər addım ucuzdur"
          },
          {
            "id": "b",
            "text": "Yol zıqzaqlıdır"
          },
          {
            "id": "c",
            "text": "Böyük məlumatda faydalıdır"
          },
          {
            "id": "d",
            "text": "Həmişə tam paketdən dəqiqdir"
          }
        ],
        "correctOptionIds": [
          "a",
          "b",
          "c"
        ],
        "explanation": "Sabit sürətdə SGD minimum ətrafında titrəyir."
      },
      {
        "id": "q7",
        "type": "single-choice",
        "prompt": "Neyron şəbəkələrdə zəncir qaydasının sistemli tətbiqi necə adlanır?",
        "options": [
          {
            "id": "a",
            "text": "İrəli keçid"
          },
          {
            "id": "b",
            "text": "Geri yayılma"
          },
          {
            "id": "c",
            "text": "Çarpaz yoxlama"
          },
          {
            "id": "d",
            "text": "Requlyarizasiya"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Backpropagation."
      }
    ]
  }
];
