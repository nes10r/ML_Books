import type { z } from "zod";
import type { quizSchema } from "@/lib/schemas";

export const sqChapter02Quizzes: z.input<typeof quizSchema>[] = [
  {
    "id": "sq02.quiz.why-cv",
    "title": "Bilik yoxlaması: Niyə çarpaz yoxlama",
    "description": "Tək bölgünün məhdudiyyətləri.",
    "chapterId": "sq02",
    "lessonId": "sq02.why-cv",
    "questions": [
      {
        "id": "q1",
        "type": "true-false",
        "prompt": "Eyni modelin test xətası məlumatın necə bölünməsindən asılı olaraq xeyli dəyişə bilər.",
        "answer": true,
        "explanation": "Kiçik test dəstində bir neçə şanslı və ya şanssız nöqtə ortanı xeyli dəyişir."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "100 təsadüfi bölgüdən 10-da düz xətt əyridən yaxşı göründü. Bu nə deməkdir?",
        "options": [
          {
            "id": "a",
            "text": "Düz xətt əslində daha yaxşıdır"
          },
          {
            "id": "b",
            "text": "Tək bölgü ilə model seçmək səhvə gətirib çıxara bilər"
          },
          {
            "id": "c",
            "text": "Əyri həddən artıq uyğunlaşıb"
          },
          {
            "id": "d",
            "text": "Məlumat səhvdir"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Əksər bölgülərdə əyri qalibdir; 10%-də isə şans yanlış nəticə verir."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "Test dəstini böyütməyin mənfi tərəfi nədir?",
        "options": [
          {
            "id": "a",
            "text": "Hesablama yavaşlayır"
          },
          {
            "id": "b",
            "text": "Təlim üçün az məlumat qalır"
          },
          {
            "id": "c",
            "text": "Test xətası həmişə artır"
          },
          {
            "id": "d",
            "text": "Heç bir mənfi tərəfi yoxdur"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Məlumat sabitdirsə, test üçün ayrılan hər nöqtə təlimdən götürülür."
      }
    ]
  },
  {
    "id": "sq02.quiz.k-fold",
    "title": "Bilik yoxlaması: k-qat çarpaz yoxlama",
    "description": "Prosedur və k-nın seçimi.",
    "chapterId": "sq02",
    "lessonId": "sq02.k-fold",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "5-qat çarpaz yoxlamada model neçə dəfə öyrədilir?",
        "options": [
          {
            "id": "a",
            "text": "1"
          },
          {
            "id": "b",
            "text": "4"
          },
          {
            "id": "c",
            "text": "5"
          },
          {
            "id": "d",
            "text": "Nöqtə sayı qədər"
          }
        ],
        "correctOptionId": "c",
        "explanation": "Hər qat bir dəfə test olur — 5 tur, 5 öyrətmə."
      },
      {
        "id": "q2",
        "type": "true-false",
        "prompt": "k-qat çarpaz yoxlamada hər nöqtə düz bir dəfə test olunur.",
        "answer": true,
        "explanation": "Qatlar nöqtələri üst-üstə düşmədən bölür."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "Qat xətaları 0.2, 0.4, 0.1, 0.1-dir. Çarpaz yoxlama balı nədir?",
        "options": [
          {
            "id": "a",
            "text": "0.1"
          },
          {
            "id": "b",
            "text": "0.2"
          },
          {
            "id": "c",
            "text": "0.4"
          },
          {
            "id": "d",
            "text": "0.8"
          }
        ],
        "correctOptionId": "b",
        "explanation": "(0.2 + 0.4 + 0.1 + 0.1) / 4 = 0.2."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Standartlaşdırmanın orta və standart kənarlaşması harada hesablanmalıdır?",
        "options": [
          {
            "id": "a",
            "text": "Bütün məlumatda bir dəfə"
          },
          {
            "id": "b",
            "text": "Hər turda yalnız təlim qatlarında"
          },
          {
            "id": "c",
            "text": "Yalnız test qatında"
          },
          {
            "id": "d",
            "text": "Fərqi yoxdur"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Əks halda test məlumatı haqqında informasiya modelə sızır."
      }
    ]
  },
  {
    "id": "sq02.quiz.loo-tuning",
    "title": "Bilik yoxlaması: LOO və hiperparametrlər",
    "description": "Hiperparametrlərin düzgün seçimi.",
    "chapterId": "sq02",
    "lessonId": "sq02.loo-tuning",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Hansı hiperparametrdir?",
        "options": [
          {
            "id": "a",
            "text": "Xəttin meyli"
          },
          {
            "id": "b",
            "text": "Polinomun dərəcəsi"
          },
          {
            "id": "c",
            "text": "Polinomun əmsalları"
          },
          {
            "id": "d",
            "text": "Kəsişmə"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Dərəcə öyrənmədən əvvəl seçilir; qalanları məlumatdan öyrənilir."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "100 nöqtədə LOO zamanı model neçə dəfə öyrədilir?",
        "options": [
          {
            "id": "a",
            "text": "1"
          },
          {
            "id": "b",
            "text": "10"
          },
          {
            "id": "c",
            "text": "99"
          },
          {
            "id": "d",
            "text": "100"
          }
        ],
        "correctOptionId": "d",
        "explanation": "Hər nöqtə bir dəfə kənarda qalır."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "Hiperparametri test dəstindəki xətaya görə seçmək düzgün təcrübədir.",
        "answer": false,
        "explanation": "Onda test dəsti seçimə qatılır və yekun qiymətləndirmə optimist olur."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Dərəcə 2, 3 və 4-ün CV xətaları 0.100, 0.102, 0.103-dür. Hansını seçmək məqsədəuyğundur?",
        "options": [
          {
            "id": "a",
            "text": "2"
          },
          {
            "id": "b",
            "text": "3"
          },
          {
            "id": "c",
            "text": "4"
          },
          {
            "id": "d",
            "text": "Hamısını"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Xətalar demək olar ki, eynidir; sadə model daha az dispersiyalıdır."
      }
    ]
  },
  {
    "id": "sq02.quiz.final",
    "title": "Vizual bələdçi, fəsil 2 — yekun test",
    "description": "Fəsil 2: bölgünün şansı, k-qat və LOO çarpaz yoxlama, hiperparametr seçimi. Keçid balı: 70%.",
    "chapterId": "sq02",
    "passingScore": 0.7,
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Çarpaz yoxlamanın əsas məqsədi nədir?",
        "options": [
          {
            "id": "a",
            "text": "Modeli daha sürətli öyrətmək"
          },
          {
            "id": "b",
            "text": "Yeni məlumatdakı xətanı bir bölgünün şansından asılı olmadan təxmin etmək"
          },
          {
            "id": "c",
            "text": "Təlim xətasını sıfıra endirmək"
          },
          {
            "id": "d",
            "text": "Xüsusiyyət sayını azaltmaq"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Çoxlu bölgünün ortası daha etibarlıdır."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "10-qat çarpaz yoxlamada hər turda məlumatın hansı hissəsi təlimə gedir?",
        "options": [
          {
            "id": "a",
            "text": "10%"
          },
          {
            "id": "b",
            "text": "50%"
          },
          {
            "id": "c",
            "text": "90%"
          },
          {
            "id": "d",
            "text": "100%"
          }
        ],
        "correctOptionId": "c",
        "explanation": "1 qat test, 9 qat təlim."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "LOO zamanı nəticə qarışdırma toxumundan (seed) asılı deyil.",
        "answer": true,
        "explanation": "Hər nöqtə bir dəfə kənarda qalır; təsadüfi bölgü yoxdur."
      },
      {
        "id": "q4",
        "type": "multiple-choice",
        "prompt": "Böyük k-nın xüsusiyyətləri hansılardır?",
        "options": [
          {
            "id": "a",
            "text": "Hər turda daha çox təlim məlumatı"
          },
          {
            "id": "b",
            "text": "Daha çox hesablama"
          },
          {
            "id": "c",
            "text": "Daha pessimist xəta təxmini"
          },
          {
            "id": "d",
            "text": "Daha az öyrətmə"
          }
        ],
        "correctOptionIds": [
          "a",
          "b"
        ],
        "explanation": "Böyük k-da təxmin pessimist deyil və öyrətmə sayı artır."
      },
      {
        "id": "q5",
        "type": "single-choice",
        "prompt": "Təlim xətası niyə hiperparametr seçimi üçün yararsızdır?",
        "options": [
          {
            "id": "a",
            "text": "Onu hesablamaq çətindir"
          },
          {
            "id": "b",
            "text": "Həmişə ən çevik modelə üstünlük verir"
          },
          {
            "id": "c",
            "text": "Həmişə sıfırdır"
          },
          {
            "id": "d",
            "text": "Mənfi ola bilər"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Çeviklik artdıqca təlim xətası azalır."
      },
      {
        "id": "q6",
        "type": "single-choice",
        "prompt": "Hiperparametr seçildikdən sonra nə edilir?",
        "options": [
          {
            "id": "a",
            "text": "Ən yaxşı qatın modeli istifadə olunur"
          },
          {
            "id": "b",
            "text": "Model bütün təlim məlumatında yenidən öyrədilir"
          },
          {
            "id": "c",
            "text": "Çarpaz yoxlama yenidən edilir"
          },
          {
            "id": "d",
            "text": "Test dəsti təlimə əlavə olunub təkrar seçim edilir"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Seçilmiş hiperparametrlə bütün məlumatdan maksimum istifadə edilir."
      },
      {
        "id": "q7",
        "type": "true-false",
        "prompt": "Çarpaz yoxlama şansın təsirini tamamilə aradan qaldırır.",
        "answer": false,
        "explanation": "Azaldır, amma qarışdırmadan asılılıq qalır; ona görə bəzən təkrarlanan k-qat istifadə olunur."
      }
    ]
  }
];
