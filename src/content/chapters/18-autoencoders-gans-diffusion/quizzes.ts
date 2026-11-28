import type { z } from "zod";
import type { quizSchema } from "@/lib/schemas";

export const chapter18Quizzes: z.input<typeof quizSchema>[] = [
  {
    "id": "ch18.quiz.autoencoders",
    "title": "Bilik yoxlaması: Avtokodlayıcılar",
    "description": "Təsvirlər və anomaliyalar.",
    "chapterId": "ch18",
    "lessonId": "ch18.autoencoders",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Avtokodlayıcı niyə girişi sadəcə kopyalamağı öyrənmir?",
        "options": [
          {
            "id": "a",
            "text": "Darboğaz (və ya başqa məhdudiyyət) onu məlumatın ən vacib xüsusiyyətlərini saxlamağa məcbur edir"
          },
          {
            "id": "b",
            "text": "Çünki itki yoxdur"
          },
          {
            "id": "c",
            "text": "Çünki dekodlayıcı yoxdur"
          }
        ],
        "correctOptionId": "a",
        "explanation": "64 piksel 8 ədədə sıxılanda yalnız ən vacib məlumat qalır."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Aktivasiyasız avtokodlayıcı MSE ilə öyrədildikdə nəyə ekvivalentdir?",
        "options": [
          {
            "id": "a",
            "text": "PCA (eyni alt fəza)"
          },
          {
            "id": "b",
            "text": "k-means"
          },
          {
            "id": "c",
            "text": "Logistik reqressiya"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Skriptdə alt fəzalar arasında orta kosinus 0.941, xətalar 0.0252 vs 0.0245 idi."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "Avtokodlayıcı ilə anomaliya aşkarlanmasında əsas fikir: model normal məlumatı yaxşı, qeyri-adi məlumatı pis bərpa edir.",
        "answer": true,
        "explanation": "90° döndərilmiş rəqəmlər üçün ROC AUC 1.000 oldu."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Çoxqatlı avtokodlayıcının xətti avtokodlayıcıdan üstünlüyü nədir?",
        "options": [
          {
            "id": "a",
            "text": "Qeyri-xətti asılılıqları tutur — eyni darboğazda daha kiçik bərpa xətası"
          },
          {
            "id": "b",
            "text": "Daha az parametr"
          },
          {
            "id": "c",
            "text": "Təlim tələb etmir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "0.0213 vs 0.0252."
      }
    ]
  },
  {
    "id": "ch18.quiz.variants",
    "title": "Bilik yoxlaması: Avtokodlayıcı variantları",
    "description": "Küy, seyrəklik, konvolyusiya.",
    "chapterId": "ch18",
    "lessonId": "ch18.variants",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Küy təmizləyən avtokodlayıcının girişi və hədəfi nədir?",
        "options": [
          {
            "id": "a",
            "text": "Giriş — küylü şəkil, hədəf — təmiz şəkil"
          },
          {
            "id": "b",
            "text": "Hər ikisi küylü"
          },
          {
            "id": "c",
            "text": "Giriş təmiz, hədəf küylü"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Model küyü deyil, məlumatın quruluşunu öyrənir."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "ℓ₁ cəzası seyrək avtokodlayıcıda nəyi dəyişdi?",
        "options": [
          {
            "id": "a",
            "text": "Aktiv gizli neyronların payını 0.91-dən 0.16-ya endirdi"
          },
          {
            "id": "b",
            "text": "Neyronların sayını artırdı"
          },
          {
            "id": "c",
            "text": "Heç nəyi"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bərpa xətası bir az artdı (0.0017 → 0.0075)."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "Konvolyusiyalı avtokodlayıcı tam bağlıdan 12 dəfə az parametrlə yaxın bərpa xətası verdi.",
        "answer": true,
        "explanation": "1 993 vs 24 928 parametr, MSE 0.0062 vs 0.0052."
      }
    ]
  },
  {
    "id": "ch18.quiz.vae",
    "title": "Bilik yoxlaması: VAE",
    "description": "Ehtimal modeli və generasiya.",
    "chapterId": "ch18",
    "lessonId": "ch18.vae",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "VAE-nin kodlayıcısı nə qaytarır?",
        "options": [
          {
            "id": "a",
            "text": "Gizli kodun paylanmasının parametrlərini (μ və log σ²)"
          },
          {
            "id": "b",
            "text": "Tək bir kod"
          },
          {
            "id": "c",
            "text": "Şəklin sinfini"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Kod bu paylanmadan götürülür."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Yenidən parametrləşdirmə hiyləsi nə üçündür?",
        "options": [
          {
            "id": "a",
            "text": "Nümunə götürməni diferensiallanan etmək üçün: z = μ + σ·ε"
          },
          {
            "id": "b",
            "text": "Modeli kiçiltmək üçün"
          },
          {
            "id": "c",
            "text": "KL-i hesablamaq üçün"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Təsadüfilik ε-yə köçürülür, μ və σ-ya qradiyent axır."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "VAE itkisindəki KL həddi nə edir?",
        "options": [
          {
            "id": "a",
            "text": "Gizli paylanmanı N(0, I)-yə yaxın saxlayır ki, oradan nümunə götürmək mənalı olsun"
          },
          {
            "id": "b",
            "text": "Bərpanı yaxşılaşdırır"
          },
          {
            "id": "c",
            "text": "Öyrənmə sürətini dəyişir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Gizli fəza “boşluqsuz” və hamar olur."
      },
      {
        "id": "q4",
        "type": "true-false",
        "prompt": "Öyrədilmiş VAE ilə N(0, I)-dən götürülmüş istənilən kod rəqəmə bənzəyən şəkil verir.",
        "answer": true,
        "explanation": "Skriptdəki 4 nümunə və 0 → 1 interpolyasiyası bunu göstərir."
      }
    ]
  },
  {
    "id": "ch18.quiz.gan",
    "title": "Bilik yoxlaması: GAN-lar",
    "description": "Oyun və çətinliklər.",
    "chapterId": "ch18",
    "lessonId": "ch18.gan",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "GAN-da generator nəyə öyrədilir?",
        "options": [
          {
            "id": "a",
            "text": "Diskriminatoru aldatmağa — onun saxta nümunələri real saymasına"
          },
          {
            "id": "b",
            "text": "Real nümunələri təsnif etməyə"
          },
          {
            "id": "c",
            "text": "Şəkilləri sıxmağa"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Diskriminator isə real və saxta nümunələri ayırmağa öyrədilir."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Rejim çöküşü nədir?",
        "options": [
          {
            "id": "a",
            "text": "Generatorun yalnız bir və ya bir neçə növ nümunə yaradıb müxtəlifliyi itirməsi"
          },
          {
            "id": "b",
            "text": "Diskriminatorun dağılması"
          },
          {
            "id": "c",
            "text": "Öyrənmə sürətinin sıfıra enməsi"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Generator diskriminatoru aldadan bir “hiylə” tapıb onu təkrarlayır."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "“Doymayan” generator itkisi (log D(G(z))-nin maksimumu) təlimin əvvəlində qradiyentlərin itməsinin qarşısını alır.",
        "answer": true,
        "explanation": "Orijinal minimaks itkisi diskriminator əmin olanda qradiyent vermir."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "8 Qauss halqasında üç toxumla öyrədilən GAN 4000 addımdan sonra:",
        "options": [
          {
            "id": "a",
            "text": "Hər üç halda 8 rejimin hamısını əhatə etdi, keyfiyyətli nümunələr 88–92%"
          },
          {
            "id": "b",
            "text": "Hər dəfə bir rejimə çökdü"
          },
          {
            "id": "c",
            "text": "Heç bir rejimi tapmadı"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bu sadə məsələdə Adam(β₁ = 0.5) ilə təlim sabit idi; təlimin əvvəlində isə rejimlərin sayı dəyişirdi."
      }
    ]
  },
  {
    "id": "ch18.quiz.diffusion",
    "title": "Bilik yoxlaması: Diffuziya",
    "description": "DDPM və nümunə götürmə.",
    "chapterId": "ch18",
    "lessonId": "ch18.diffusion",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "DDPM-də şəbəkə nəyi proqnozlaşdırmağa öyrədilir?",
        "options": [
          {
            "id": "a",
            "text": "Küylü nümunəyə əlavə olunmuş küyü (ε)"
          },
          {
            "id": "b",
            "text": "Təmiz şəkli birbaşa"
          },
          {
            "id": "c",
            "text": "Sinfi"
          }
        ],
        "correctOptionId": "a",
        "explanation": "İtki — proqnozlaşdırılan və həqiqi küy arasında MSE."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "İrəli prosesin xüsusiyyəti nədir?",
        "options": [
          {
            "id": "a",
            "text": "İstənilən t üçün x_t birbaşa bir addımda hesablanır: √ᾱ·x₀ + √(1 − ᾱ)·ε"
          },
          {
            "id": "b",
            "text": "Öyrədilməlidir"
          },
          {
            "id": "c",
            "text": "Yalnız ardıcıl hesablanır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bu, təlimi səmərəli edir: təsadüfi t seçilir."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "Gizli diffuziya (Stable Diffusion) diffuziyanı avtokodlayıcının kiçik gizli fəzasında aparır.",
        "answer": true,
        "explanation": "Hesablama kəskin azalır."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Təsnifatçısız istiqamətləndirmənin gücünü artırmaq nəyə gətirir?",
        "options": [
          {
            "id": "a",
            "text": "Şəkil mətnə daha sadiq olur, lakin müxtəliflik azalır"
          },
          {
            "id": "b",
            "text": "Generasiya sürətlənir"
          },
          {
            "id": "c",
            "text": "Model kiçilir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Şərtli və şərtsiz proqnozların fərqi gücləndirilir."
      }
    ]
  },
  {
    "id": "ch18.quiz.final",
    "title": "Fəsil 18 — yekun test",
    "description": "Avtokodlayıcılar, GAN-lar və diffuziya modelləri. Keçid balı: 70%.",
    "chapterId": "ch18",
    "passingScore": 0.7,
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Avtokodlayıcının dekodlayıcısı nə edir?",
        "options": [
          {
            "id": "a",
            "text": "Gizli təsvirdən girişi bərpa edir"
          },
          {
            "id": "b",
            "text": "Girişi təsnif edir"
          },
          {
            "id": "c",
            "text": "Küy əlavə edir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Kodlayıcı isə girişi gizli təsvirə sıxır."
      },
      {
        "id": "q2",
        "type": "multiple-choice",
        "prompt": "Hansılar generativ modellərdir?",
        "options": [
          {
            "id": "a",
            "text": "VAE"
          },
          {
            "id": "b",
            "text": "GAN"
          },
          {
            "id": "c",
            "text": "Diffuziya modeli"
          },
          {
            "id": "d",
            "text": "Adi (deterministik) avtokodlayıcı"
          }
        ],
        "correctOptionIds": [
          "a",
          "b",
          "c"
        ],
        "explanation": "Adi avtokodlayıcının gizli fəzası nümunə götürmək üçün “hamar” deyil."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "VAE-nin gizli fəzasından nümunə götürmək niyə mənalıdır, adi avtokodlayıcınınkından isə yox?",
        "options": [
          {
            "id": "a",
            "text": "KL cəzası gizli paylanmanı N(0, I)-yə yaxın və boşluqsuz edir"
          },
          {
            "id": "b",
            "text": "VAE daha böyükdür"
          },
          {
            "id": "c",
            "text": "Adi avtokodlayıcının gizli fəzası yoxdur"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Adi avtokodlayıcıda kodlar arasındakı boşluqlar mənasız şəkillər verə bilər."
      },
      {
        "id": "q4",
        "type": "true-false",
        "prompt": "GAN-ın diskriminatoru təlimdən sonra generasiya üçün istifadə olunur.",
        "answer": false,
        "explanation": "Generasiya üçün yalnız generator lazımdır; diskriminator təlimdə “müəllim” rolunu oynayır."
      },
      {
        "id": "q5",
        "type": "single-choice",
        "prompt": "Küy təmizləyən avtokodlayıcı ilə diffuziya modeli arasındakı əlaqə:",
        "options": [
          {
            "id": "a",
            "text": "Diffuziya modeli bütün küy səviyyələrində küy təmizləməyi öyrənən şəbəkədir"
          },
          {
            "id": "b",
            "text": "Heç bir əlaqə yoxdur"
          },
          {
            "id": "c",
            "text": "Diffuziya modeli GAN-dır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Geri proses bu təmizləməni addım-addım tətbiq edir."
      },
      {
        "id": "q6",
        "type": "single-choice",
        "prompt": "2D DDPM nümunələrinin 95%-i məlumata yaxın idi, təmiz küyün isə 38%-i. Bu nəyi göstərir?",
        "options": [
          {
            "id": "a",
            "text": "Model küydən məlumatın paylanmasını bərpa etməyi öyrənib"
          },
          {
            "id": "b",
            "text": "Model təlim dəstini əzbərləyib"
          },
          {
            "id": "c",
            "text": "Küy cədvəli səhvdir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Nümunələrin 54%-i yuxarı “ayda” idi — hər iki rejim əhatə olunub."
      },
      {
        "id": "q7",
        "type": "single-choice",
        "prompt": "Diffuziya modellərinin GAN-lara nisbətən əsas çatışmazlığı:",
        "options": [
          {
            "id": "a",
            "text": "Nümunə götürmə çoxlu addım tələb edir, ona görə yavaşdır"
          },
          {
            "id": "b",
            "text": "Rejim çöküşü"
          },
          {
            "id": "c",
            "text": "Təlimi qeyri-sabitdir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "DDIM, distillyasiya və axın uyğunlaşdırması kimi üsullar addımların sayını azaldır."
      },
      {
        "id": "q8",
        "type": "true-false",
        "prompt": "Stable Diffusion-da mətn U-Net-ə çarpaz diqqət vasitəsilə təsir edir.",
        "answer": true,
        "explanation": "Mətn kodlayıcısının (məs. CLIP) çıxışları çarpaz diqqətdə açar və qiymət olur."
      },
      {
        "id": "q9",
        "type": "single-choice",
        "prompt": "Seyrək avtokodlayıcıların müasir maraqlı tətbiqi:",
        "options": [
          {
            "id": "a",
            "text": "Böyük dil modellərinin daxili təsvirlərini təfsir oluna bilən əlamətlərə ayırmaq"
          },
          {
            "id": "b",
            "text": "Şəkilləri sıxmaq"
          },
          {
            "id": "c",
            "text": "Mətn tərcüməsi"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Hər seyrək əlamət çox vaxt konkret anlayışa uyğun gəlir (mexanistik təfsir)."
      },
      {
        "id": "q10",
        "type": "single-choice",
        "prompt": "VAE-nin bərpa itkisi 20.78, KL 3.28 nat/şəkil oldu. KL-in çəkisini (β) artırmaq nəyə gətirər?",
        "options": [
          {
            "id": "a",
            "text": "Gizli fəza daha nizamlı, bərpa isə daha bulanıq olar"
          },
          {
            "id": "b",
            "text": "Bərpa yaxşılaşar"
          },
          {
            "id": "c",
            "text": "Heç nə dəyişməz"
          }
        ],
        "correctOptionId": "a",
        "explanation": "β-VAE-də bu kompromis açıq şəkildə idarə olunur."
      }
    ]
  }
];
