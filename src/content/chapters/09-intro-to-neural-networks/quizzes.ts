import type { z } from "zod";
import type { quizSchema } from "@/lib/schemas";

export const chapter09Quizzes: z.input<typeof quizSchema>[] = [
  {
    "id": "ch09.quiz.neurons",
    "title": "Bilik yoxlaması: Perseptron",
    "description": "Neyronlar və perseptron.",
    "chapterId": "ch09",
    "lessonId": "ch09.neurons",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Hədd məntiqi vahidi (TLU) [1, 1] çəkiləri və −1.5 sürüşməsi ilə hansı məntiqi əməliyyatı hesablayır?",
        "options": [
          {
            "id": "a",
            "text": "VƏ"
          },
          {
            "id": "b",
            "text": "VƏ YA"
          },
          {
            "id": "c",
            "text": "XOR"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Yalnız hər iki giriş 1 olduqda çəkili cəm 2 − 1.5 = 0.5 ≥ 0 olur."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Perseptronun öyrənmə qaydasında çəki nə vaxt dəyişir?",
        "options": [
          {
            "id": "a",
            "text": "Yalnız nümunə səhv təsnif olunduqda"
          },
          {
            "id": "b",
            "text": "Hər nümunədə"
          },
          {
            "id": "c",
            "text": "Yalnız dövrün sonunda"
          }
        ],
        "correctOptionId": "a",
        "explanation": "w ← w + η(y − ŷ)x: düzgün proqnozda y − ŷ = 0-dır."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "Perseptron XOR funksiyasını öyrənə bilmir, çünki XOR-un sinifləri xətti ayrılmır.",
        "answer": true,
        "explanation": "Heç bir düz xətt (0,1),(1,0) nöqtələrini (0,0),(1,1)-dən ayırmır. Gizli qatlı şəbəkə isə bunu bacarır."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Perseptron logistik reqressiyadan nə ilə fərqlənir?",
        "options": [
          {
            "id": "a",
            "text": "Ehtimal yox, sərt sinif (0/1) qaytarır"
          },
          {
            "id": "b",
            "text": "Daha çox parametri var"
          },
          {
            "id": "c",
            "text": "Qeyri-xətti sərhəd çəkir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Perseptron hədd funksiyasından istifadə edir, ehtimal vermir."
      }
    ]
  },
  {
    "id": "ch09.quiz.backprop",
    "title": "Bilik yoxlaması: Geriyə yayılma",
    "description": "MLP və qradiyentlər.",
    "chapterId": "ch09",
    "lessonId": "ch09.backprop",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Aktivasiya funksiyası olmasaydı, çoxqatlı şəbəkə nəyə çevrilərdi?",
        "options": [
          {
            "id": "a",
            "text": "Tək xətti modelə"
          },
          {
            "id": "b",
            "text": "Qərar ağacına"
          },
          {
            "id": "c",
            "text": "Daha güclü modelə"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Xətti çevrilmələrin kompozisiyası yenə xətti çevrilmədir."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Geriyə yayılma hansı riyazi qaydaya əsaslanır?",
        "options": [
          {
            "id": "a",
            "text": "Zəncir qaydası"
          },
          {
            "id": "b",
            "text": "Bayes teoremi"
          },
          {
            "id": "c",
            "text": "Pifaqor teoremi"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Hər qatın qradiyenti növbəti qatın qradiyenti ilə lokal törəmənin hasilidir."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "Sıfırdan yazılmış şəbəkədə analitik və ədədi qradiyentin ən böyük nisbi fərqi 4.7·10⁻⁸ çıxdı. Bu nə deməkdir?",
        "options": [
          {
            "id": "a",
            "text": "Geriyə yayılma düzgün yazılıb"
          },
          {
            "id": "b",
            "text": "Şəbəkə overfit olub"
          },
          {
            "id": "c",
            "text": "Öyrənmə sürəti çox kiçikdir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Qradiyent yoxlaması (gradient check) implementasiya səhvlərini tapmaq üçündür; ~10⁻⁷ fərq normaldır."
      },
      {
        "id": "q4",
        "type": "true-false",
        "prompt": "Bütün çəkiləri sıfırla başlatmaq olar, çünki geriyə yayılma onları onsuz da öyrədəcək.",
        "answer": false,
        "explanation": "Eyni qatın bütün neyronları eyni qradiyent alır və simmetriya heç vaxt pozulmur. Çəkilər təsadüfi başladılmalıdır."
      },
      {
        "id": "q5",
        "type": "single-choice",
        "prompt": "ReLU-nun sigmoid-ə qarşı əsas üstünlüyü nədir?",
        "options": [
          {
            "id": "a",
            "text": "Müsbət tərəfdə doymur və hesablanması ucuzdur"
          },
          {
            "id": "b",
            "text": "Çıxışı ehtimaldır"
          },
          {
            "id": "c",
            "text": "Həmişə hamardır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Sigmoid böyük |z| üçün doyur və qradiyent itir; ReLU-nun müsbət tərəfdə törəməsi 1-dir."
      }
    ]
  },
  {
    "id": "ch09.quiz.regression-mlp",
    "title": "Bilik yoxlaması: Reqressiya MLP",
    "description": "Çıxış qatı və itki.",
    "chapterId": "ch09",
    "lessonId": "ch09.regression-mlp",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Qiyməti proqnozlaşdıran reqressiya MLP-sinin çıxış qatında adətən hansı aktivasiya olur?",
        "options": [
          {
            "id": "a",
            "text": "Aktivasiya yoxdur (xətti)"
          },
          {
            "id": "b",
            "text": "Softmax"
          },
          {
            "id": "c",
            "text": "Sigmoid"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Çıxış istənilən həqiqi ədəd ola bilməlidir. Müsbətlik lazımdırsa ReLU/softplus istifadə oluna bilər."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Məlumatda çoxlu kənar qiymət olduqda hansı itki daha uyğundur?",
        "options": [
          {
            "id": "a",
            "text": "Huber itkisi"
          },
          {
            "id": "b",
            "text": "MSE"
          },
          {
            "id": "c",
            "text": "Çarpaz entropiya"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Huber böyük xətalarda xətti artır, kənar qiymətlər üstünlük təşkil etmir."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "Miqyaslamasız MLP-nin RMSE-si 38.4-dən 56.2-yə qalxdı. Niyə?",
        "options": [
          {
            "id": "a",
            "text": "Fərqli miqyaslı əlamətlər qradiyent enməsini pis şərtləndirir"
          },
          {
            "id": "b",
            "text": "Şəbəkə çox kiçikdir"
          },
          {
            "id": "c",
            "text": "Məlumat azdır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Neyron şəbəkələr miqyasa çox həssasdır — əlamətləri həmişə standartlaşdırın."
      },
      {
        "id": "q4",
        "type": "true-false",
        "prompt": "MLPRegressor-da early_stopping=True təlim dəstinin bir hissəsini validasiya üçün ayırır.",
        "answer": true,
        "explanation": "Defolt olaraq 10%. Validasiya balı yaxşılaşmayanda təlim dayanır."
      }
    ]
  },
  {
    "id": "ch09.quiz.classification-mlp",
    "title": "Bilik yoxlaması: Təsnifat MLP",
    "description": "Çıxış qatları.",
    "chapterId": "ch09",
    "lessonId": "ch09.classification-mlp",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "10 sinifli rəqəm təsnifatı üçün çıxış qatı necə olmalıdır?",
        "options": [
          {
            "id": "a",
            "text": "10 neyron + softmax"
          },
          {
            "id": "b",
            "text": "1 neyron + sigmoid"
          },
          {
            "id": "c",
            "text": "10 neyron + ReLU"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Softmax ehtimalların cəmini 1 edir; itki — çarpaz entropiya."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Çoxetiketli təsnifatda (“cütdür?” və “≥ 5?”) çıxış qatı necədir?",
        "options": [
          {
            "id": "a",
            "text": "Hər etiket üçün bir sigmoid neyron"
          },
          {
            "id": "b",
            "text": "Softmax"
          },
          {
            "id": "c",
            "text": "Tək neyron"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Etiketlər bir-birini istisna etmir, ona görə hər biri müstəqil ehtimaldır."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "Softmax çıxışlarının cəmi həmişə 1-dir.",
        "answer": true,
        "explanation": "Kodda cəm = 1.000 çıxdı."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Laboratoriyada spiral məlumatı 1 qat × 2 neyronla öyrənilmir. Ən yaxşı addım hansıdır?",
        "options": [
          {
            "id": "a",
            "text": "Qat və/və ya neyron sayını artırmaq"
          },
          {
            "id": "b",
            "text": "Öyrənmə sürətini sıfıra endirmək"
          },
          {
            "id": "c",
            "text": "Test dəstini kiçiltmək"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Kiçik şəbəkənin mürəkkəb sərhəd çəkməyə gücü çatmır (underfitting)."
      }
    ]
  },
  {
    "id": "ch09.quiz.hyperparameters",
    "title": "Bilik yoxlaması: Hiperparametrlər",
    "description": "Praktiki qaydalar.",
    "chapterId": "ch09",
    "lessonId": "ch09.hyperparameters",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "SGD ilə η = 5 itkini dağıtdı, η = 10⁻⁴ isə 30 dövrdə demək olar ki, öyrənmədi. Bu nəyi göstərir?",
        "options": [
          {
            "id": "a",
            "text": "Öyrənmə sürəti ən vacib hiperparametrlərdəndir"
          },
          {
            "id": "b",
            "text": "Paket ölçüsü vacib deyil"
          },
          {
            "id": "c",
            "text": "Şəbəkə çox dərindir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Optimal η adətən dağılma həddinin təxminən yarısıdır."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "“Geniş şalvar” (stretch pants) yanaşması nədir?",
        "options": [
          {
            "id": "a",
            "text": "Lazımından bir qədər böyük şəbəkə götürüb erkən dayandırma və requlyarlaşdırma ilə overfitting-in qarşısını almaq"
          },
          {
            "id": "b",
            "text": "Həmişə ən kiçik şəbəkəni seçmək"
          },
          {
            "id": "c",
            "text": "Hər qatda neyron sayını ikiqat artırmaq"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bu, darboğaz qatların informasiya itirməsinin qarşısını alır."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "Paket ölçüsünü dəyişdikdə öyrənmə sürətini də yenidən tənzimləmək lazımdır.",
        "answer": true,
        "explanation": "Optimal η paket ölçüsündən asılıdır."
      },
      {
        "id": "q4",
        "type": "multiple-choice",
        "prompt": "Dərin şəbəkənin dayaz şəbəkədən üstünlükləri hansılardır?",
        "options": [
          {
            "id": "a",
            "text": "Eyni funksiyanı daha az parametrlə ifadə edə bilir"
          },
          {
            "id": "b",
            "text": "İerarxik əlamətlər öyrənir (aşağı səviyyə → yuxarı səviyyə)"
          },
          {
            "id": "c",
            "text": "Aşağı qatları başqa tapşırıqlara köçürmək olur"
          },
          {
            "id": "d",
            "text": "Həmişə daha sürətli öyrənir"
          }
        ],
        "correctOptionIds": [
          "a",
          "b",
          "c"
        ],
        "explanation": "Dərin şəbəkələrin təlimi isə daha çətindir (Fəsil 11)."
      }
    ]
  },
  {
    "id": "ch09.quiz.final",
    "title": "Fəsil 9 — yekun test",
    "description": "Neyron şəbəkələrin əsasları. Keçid balı: 70%.",
    "chapterId": "ch09",
    "passingScore": 0.7,
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Süni neyron nə hesablayır?",
        "options": [
          {
            "id": "a",
            "text": "Girişlərin çəkili cəmini və ondan aktivasiya funksiyasını"
          },
          {
            "id": "b",
            "text": "Girişlərin maksimumunu"
          },
          {
            "id": "c",
            "text": "Girişlərin median qiymətini"
          }
        ],
        "correctOptionId": "a",
        "explanation": "a = φ(w·x + b)."
      },
      {
        "id": "q2",
        "type": "true-false",
        "prompt": "Perseptronun öyrənmə qaydası məlumat xətti ayrılandırsa, həmişə yığılır.",
        "answer": true,
        "explanation": "Bu, perseptronun yığılma teoremidir."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "Geriyə yayılmanın bir addımı hansı hissələrdən ibarətdir?",
        "options": [
          {
            "id": "a",
            "text": "İrəli keçid → itki → geriyə keçid (qradiyentlər) → qradiyent enmə addımı"
          },
          {
            "id": "b",
            "text": "Yalnız irəli keçid"
          },
          {
            "id": "c",
            "text": "Təsadüfi çəki seçimi"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bu dövr hər mini-paket üçün təkrarlanır."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Sıfırdan yazılmış şəbəkədə ikinci qatın δ-sı necə hesablanır?",
        "options": [
          {
            "id": "a",
            "text": "Növbəti qatın δ-sı çəkilərlə geriyə ötürülür və σ′(z) ilə vurulur"
          },
          {
            "id": "b",
            "text": "Təsadüfi seçilir"
          },
          {
            "id": "c",
            "text": "Girişlərin cəmidir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "δˡ = (Wˡ⁺¹)ᵀ δˡ⁺¹ ⊙ φ′(zˡ)."
      },
      {
        "id": "q5",
        "type": "single-choice",
        "prompt": "İkili təsnifat üçün çıxış neyronunun aktivasiyası:",
        "options": [
          {
            "id": "a",
            "text": "Sigmoid"
          },
          {
            "id": "b",
            "text": "Softmax"
          },
          {
            "id": "c",
            "text": "Xətti"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Sigmoid müsbət sinfin ehtimalını verir."
      },
      {
        "id": "q6",
        "type": "multiple-choice",
        "prompt": "Hansılar aktivasiya funksiyalarıdır?",
        "options": [
          {
            "id": "a",
            "text": "ReLU"
          },
          {
            "id": "b",
            "text": "tanh"
          },
          {
            "id": "c",
            "text": "Sigmoid"
          },
          {
            "id": "d",
            "text": "Çarpaz entropiya"
          }
        ],
        "correctOptionIds": [
          "a",
          "b",
          "c"
        ],
        "explanation": "Çarpaz entropiya itki funksiyasıdır."
      },
      {
        "id": "q7",
        "type": "single-choice",
        "prompt": "Bakı mənzilləri üzrə MLP (38.4) xətti reqressiyadan (44.8 min AZN RMSE) yaxşı çıxdı. Əsas səbəb:",
        "options": [
          {
            "id": "a",
            "text": "MLP əlamətlər arasındakı qeyri-xətti əlaqələri öyrənə bilir"
          },
          {
            "id": "b",
            "text": "MLP-nin parametri azdır"
          },
          {
            "id": "c",
            "text": "Xətti model miqyaslanmayıb"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Məsələn, qiymətin rayon koordinatlarından asılılığı xətti deyil."
      },
      {
        "id": "q8",
        "type": "true-false",
        "prompt": "Neyron şəbəkələr üçün əlamətlərin miqyaslanması vacib deyil.",
        "answer": false,
        "explanation": "Miqyaslamasız MLP-nin xətası təxminən 1.5 dəfə böyük çıxdı."
      },
      {
        "id": "q9",
        "type": "single-choice",
        "prompt": "Öyrənmə sürəti üçün yaxşı başlanğıc strategiyası:",
        "options": [
          {
            "id": "a",
            "text": "Çox kiçikdən çox böyüyə qədər eksponensial artırıb itkiyə baxmaq"
          },
          {
            "id": "b",
            "text": "Həmişə 1 götürmək"
          },
          {
            "id": "c",
            "text": "Təsadüfi seçmək"
          }
        ],
        "correctOptionId": "a",
        "explanation": "İtki qalxmağa başlayan nöqtədən təxminən 10 dəfə kiçik qiymət yaxşı seçimdir."
      },
      {
        "id": "q10",
        "type": "single-choice",
        "prompt": "Təsadüfi axtarışda ən yaxşı model test dəstində 0.980 dəqiqlik verdi. Hansı hiperparametr loguniform paylanmadan seçildi?",
        "options": [
          {
            "id": "a",
            "text": "learning_rate_init və alpha"
          },
          {
            "id": "b",
            "text": "hidden_layer_sizes"
          },
          {
            "id": "c",
            "text": "batch_size"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Miqyası bilinməyən müsbət parametrlər üçün loqarifmik paylanma uyğundur."
      }
    ]
  }
];
