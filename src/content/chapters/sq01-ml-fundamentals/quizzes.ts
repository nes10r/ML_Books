import type { z } from "zod";
import type { quizSchema } from "@/lib/schemas";

export const sqChapter01Quizzes: z.input<typeof quizSchema>[] = [
  {
    "id": "sq01.quiz.what-is-ml",
    "title": "Bilik yoxlaması: Proqnoz və təsnifat",
    "description": "Reqressiya, təsnifat və model anlayışları.",
    "chapterId": "sq01",
    "lessonId": "sq01.what-is-ml",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Hansı məsələ reqressiyadır?",
        "options": [
          {
            "id": "a",
            "text": "Məktubun spam olub-olmadığını müəyyən etmək"
          },
          {
            "id": "b",
            "text": "Sabahkı maksimum temperaturu proqnozlaşdırmaq"
          },
          {
            "id": "c",
            "text": "Şəkildəki heyvanın növünü tanımaq"
          },
          {
            "id": "d",
            "text": "Tələbənin keçib-keçməyəcəyini proqnozlaşdırmaq"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Temperatur ədəddir — reqressiya. Qalanları kateqoriya seçimidir."
      },
      {
        "id": "q2",
        "type": "true-false",
        "prompt": "Eyni məlumat üzərində həm reqressiya, həm də təsnifat məsələsi qurmaq olar.",
        "answer": true,
        "explanation": "Bal (ədəd) və keçid (kateqoriya) eyni tələbə məlumatından proqnozlaşdırılır."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "Öyrənilmiş xətt: bal ≈ 32.87 + 9.07 × saat. 2 saat oxuyan tələbə üçün proqnoz təxminən nədir?",
        "options": [
          {
            "id": "a",
            "text": "41.9"
          },
          {
            "id": "b",
            "text": "51.0"
          },
          {
            "id": "c",
            "text": "65.7"
          },
          {
            "id": "d",
            "text": "18.1"
          }
        ],
        "correctOptionId": "b",
        "explanation": "32.87 + 9.07 × 2 = 51.01."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Təsnifat qaydası “saat > 2.75 → keçər” 10 tələbədən 9-nu düz təsnif edir. Bu nəyi göstərir?",
        "options": [
          {
            "id": "a",
            "text": "Model səhvdir və atılmalıdır"
          },
          {
            "id": "b",
            "text": "Real məlumat səs-küylüdür, sadə model hər nöqtəni düz ayıra bilmir"
          },
          {
            "id": "c",
            "text": "Daha çox hədd əlavə etsək, həmişə 10/10 olmalıdır"
          },
          {
            "id": "d",
            "text": "Təsnifat reqressiyadan pisdir"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Bir tələbə daha çox oxuyub kəsilib; heç bir tək hədd onu düz ayıra bilmir — bu, normaldır."
      }
    ]
  },
  {
    "id": "sq01.quiz.train-test",
    "title": "Bilik yoxlaması: Təlim və test",
    "description": "Modelləri görmədikləri məlumatla qiymətləndirmək.",
    "chapterId": "sq01",
    "lessonId": "sq01.train-test",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Modeli niyə test dəstində qiymətləndiririk?",
        "options": [
          {
            "id": "a",
            "text": "Test dəsti daha böyükdür"
          },
          {
            "id": "b",
            "text": "Model yeni məlumatda necə işləyəcəyini bilmək üçün"
          },
          {
            "id": "c",
            "text": "Təlim xətasını hesablamaq mümkün deyil"
          },
          {
            "id": "d",
            "text": "Test dəsti modeli daha sürətli öyrədir"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Test nöqtələrini model görməyib, ona görə onlar yeni məlumatı təqlid edir."
      },
      {
        "id": "q2",
        "type": "true-false",
        "prompt": "Polinomun dərəcəsi artdıqca təlim SSR heç vaxt artmır.",
        "answer": true,
        "explanation": "Daha çevik model əvvəlki modeli də təsvir edə bilər, ona görə təlim xətası ya azalır, ya dəyişmir."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "Qıvrım xəttin təlim SSR-i 0, test SSR-i 1527-dir. Bu nədir?",
        "options": [
          {
            "id": "a",
            "text": "Zəif uyğunlaşma"
          },
          {
            "id": "b",
            "text": "Həddən artıq uyğunlaşma"
          },
          {
            "id": "c",
            "text": "Mükəmməl model"
          },
          {
            "id": "d",
            "text": "Test dəstində səhv"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Model təlim nöqtələrini əzbərləyib, yeni nöqtələrdə isə vəhşicəsinə səhv edir."
      },
      {
        "id": "q4",
        "type": "multiple-choice",
        "prompt": "SSR haqqında hansılar doğrudur?",
        "options": [
          {
            "id": "a",
            "text": "Qalıqların kvadratlarının cəmidir"
          },
          {
            "id": "b",
            "text": "Nə qədər kiçikdirsə, uyğunluq bir o qədər yaxşıdır"
          },
          {
            "id": "c",
            "text": "Mənfi ola bilər"
          },
          {
            "id": "d",
            "text": "Böyük səhvləri kiçiklərdən daha çox cəzalandırır"
          }
        ],
        "correctOptionIds": [
          "a",
          "b",
          "d"
        ],
        "explanation": "Kvadratlar mənfi olmadığı üçün SSR ≥ 0; kvadrat böyük səhvləri daha ağır cəzalandırır."
      }
    ]
  },
  {
    "id": "sq01.quiz.data-types",
    "title": "Bilik yoxlaması: Dəyişənlər və məlumat növləri",
    "description": "Xüsusiyyət, hədəf və məlumat növləri.",
    "chapterId": "sq01",
    "lessonId": "sq01.data-types",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Ev qiymətini sahəyə və otaq sayına görə proqnozlaşdırırıq. Asılı dəyişən hansıdır?",
        "options": [
          {
            "id": "a",
            "text": "Sahə"
          },
          {
            "id": "b",
            "text": "Otaq sayı"
          },
          {
            "id": "c",
            "text": "Qiymət"
          },
          {
            "id": "d",
            "text": "Hamısı"
          }
        ],
        "correctOptionId": "c",
        "explanation": "Proqnozlaşdırdığımız qiymətdir."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "“Bir ayda kitabxanaya gəliş sayı” hansı məlumat növüdür?",
        "options": [
          {
            "id": "a",
            "text": "Kəsilməz"
          },
          {
            "id": "b",
            "text": "Diskret"
          },
          {
            "id": "c",
            "text": "Kateqorial"
          },
          {
            "id": "d",
            "text": "Heç biri"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Sayılır və yalnız tam qiymətlər alır."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "Hansı kəsilməz məlumatdır?",
        "options": [
          {
            "id": "a",
            "text": "Ailədəki uşaq sayı"
          },
          {
            "id": "b",
            "text": "Qan qrupu"
          },
          {
            "id": "c",
            "text": "Qaçış vaxtı (saniyə)"
          },
          {
            "id": "d",
            "text": "Telefonun markası"
          }
        ],
        "correctOptionId": "c",
        "explanation": "Vaxt ölçülür və istənilən aralıq qiyməti ala bilər."
      },
      {
        "id": "q4",
        "type": "true-false",
        "prompt": "Fakültələri 1, 2, 3 ilə nömrələyib modelə vermək həmişə təhlükəsizdir.",
        "answer": false,
        "explanation": "Model nömrələr arasında olmayan sıra və məsafə “görə” bilər; adətən hər kateqoriya üçün 0/1 sütunu yaradılır."
      }
    ]
  },
  {
    "id": "sq01.quiz.bias-variance",
    "title": "Bilik yoxlaması: Yanlılıq və dispersiya",
    "description": "Zəif və həddən artıq uyğunlaşmanın səbəbləri.",
    "chapterId": "sq01",
    "lessonId": "sq01.bias-variance",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Fərqli təlim dəstlərində öyrədilmiş modellər bir-birindən çox fərqlənir. Bu nəyin əlamətidir?",
        "options": [
          {
            "id": "a",
            "text": "Yüksək yanlılıq"
          },
          {
            "id": "b",
            "text": "Yüksək dispersiya"
          },
          {
            "id": "c",
            "text": "Kiçik səs-küy"
          },
          {
            "id": "d",
            "text": "Zəif uyğunlaşma"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Təlim dəstinə həssaslıq dispersiyadır."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Təlim xətası 0.9, test xətası 0.95, hər ikisi qəbuledilməz dərəcədə böyükdür. Nə etməli?",
        "options": [
          {
            "id": "a",
            "text": "Daha çox məlumat toplamaq"
          },
          {
            "id": "b",
            "text": "Daha çevik model və ya yeni xüsusiyyətlər"
          },
          {
            "id": "c",
            "text": "Requlyarizasiyanı gücləndirmək"
          },
          {
            "id": "d",
            "text": "Test dəstini kiçiltmək"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Bu, yüksək yanlılıqdır; daha çox məlumat sadə modeli əyməyəcək."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "Səs-küy hissəsini daha yaxşı model seçməklə aradan qaldırmaq olar.",
        "answer": false,
        "explanation": "Səs-küy məlumatın özündədir və heç bir modeldən asılı deyil."
      },
      {
        "id": "q4",
        "type": "multiple-choice",
        "prompt": "Yüksək dispersiyanı hansılar azalda bilər?",
        "options": [
          {
            "id": "a",
            "text": "Daha çox təlim məlumatı"
          },
          {
            "id": "b",
            "text": "Daha sadə model"
          },
          {
            "id": "c",
            "text": "Requlyarizasiya"
          },
          {
            "id": "d",
            "text": "Polinomun dərəcəsini artırmaq"
          }
        ],
        "correctOptionIds": [
          "a",
          "b",
          "c"
        ],
        "explanation": "Dərəcəni artırmaq dispersiyanı daha da böyüdür."
      }
    ]
  },
  {
    "id": "sq01.quiz.final",
    "title": "Vizual bələdçi, fəsil 1 — yekun test",
    "description": "Fəsil 1-in əsas anlayışları: məsələ növləri, təlim/test, məlumat növləri, yanlılıq və dispersiya. Keçid balı: 70%.",
    "chapterId": "sq01",
    "passingScore": 0.7,
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Müştərinin növbəti ay xidmətdən imtina edib-etməyəcəyini proqnozlaşdırmaq hansı məsələdir?",
        "options": [
          {
            "id": "a",
            "text": "Reqressiya"
          },
          {
            "id": "b",
            "text": "Təsnifat"
          },
          {
            "id": "c",
            "text": "Klasterləşmə"
          },
          {
            "id": "d",
            "text": "Heç biri"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Cavab iki kateqoriyadan biridir."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Modelin həqiqi keyfiyyəti haqqında ən etibarlı məlumatı nə verir?",
        "options": [
          {
            "id": "a",
            "text": "Təlim SSR"
          },
          {
            "id": "b",
            "text": "Görmədiyi test məlumatındakı xəta"
          },
          {
            "id": "c",
            "text": "Parametrlərin sayı"
          },
          {
            "id": "d",
            "text": "Qrafikin gözəlliyi"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Yeni məlumatda performans əsas məqsəddir."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "Təlim xətası sıfır olan model həmişə ən yaxşı modeldir.",
        "answer": false,
        "explanation": "Çox vaxt bu, həddən artıq uyğunlaşmanın əlamətidir."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Pomidor məlumatında ən kiçik test SSR hansı modeldə alındı?",
        "options": [
          {
            "id": "a",
            "text": "Düz xətt"
          },
          {
            "id": "b",
            "text": "Dərəcə 2–3 əyri"
          },
          {
            "id": "c",
            "text": "Dərəcə 8"
          },
          {
            "id": "d",
            "text": "Dərəcə 11"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Test SSR 0.92 və 0.915 — əlaqənin həqiqi formasına uyğun yumşaq əyri."
      },
      {
        "id": "q5",
        "type": "single-choice",
        "prompt": "Temperatur (°C) hansı məlumat növüdür?",
        "options": [
          {
            "id": "a",
            "text": "Diskret"
          },
          {
            "id": "b",
            "text": "Kəsilməz"
          },
          {
            "id": "c",
            "text": "Kateqorial"
          },
          {
            "id": "d",
            "text": "İkili"
          }
        ],
        "correctOptionId": "b",
        "explanation": "Ölçülür və istənilən aralıq qiyməti ala bilər."
      },
      {
        "id": "q6",
        "type": "multiple-choice",
        "prompt": "Düz xəttin əyri əlaqəyə uyğunlaşdırılması haqqında hansılar doğrudur?",
        "options": [
          {
            "id": "a",
            "text": "Yanlılığı böyükdür"
          },
          {
            "id": "b",
            "text": "Dispersiyası kiçikdir"
          },
          {
            "id": "c",
            "text": "Daha çox məlumat problemi həll edər"
          },
          {
            "id": "d",
            "text": "Həm təlim, həm test xətası böyük olur"
          }
        ],
        "correctOptionIds": [
          "a",
          "b",
          "d"
        ],
        "explanation": "Daha çox məlumat xətti əyməyəcək."
      },
      {
        "id": "q7",
        "type": "single-choice",
        "prompt": "Gözlənilən test xətası hansı üç hissədən ibarətdir?",
        "options": [
          {
            "id": "a",
            "text": "Yanlılıq², dispersiya, səs-küy"
          },
          {
            "id": "b",
            "text": "SSR, MSE, R²"
          },
          {
            "id": "c",
            "text": "Təlim, test, yoxlama"
          },
          {
            "id": "d",
            "text": "Meyl, kəsişmə, qalıq"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bu, yanlılıq–dispersiya ayrılışıdır."
      },
      {
        "id": "q8",
        "type": "true-false",
        "prompt": "Xüsusiyyətlər statistikada asılı olmayan dəyişənlər adlanır.",
        "answer": true,
        "explanation": "Hədəf isə asılı dəyişəndir."
      }
    ]
  }
];
