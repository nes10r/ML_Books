import type { z } from "zod";
import type { quizSchema } from "@/lib/schemas";

export const chapter11Quizzes: z.input<typeof quizSchema>[] = [
  {
    "id": "ch11.quiz.vanishing-gradients",
    "title": "Bilik yoxlaması: Qradiyentlər",
    "description": "Başlanğıc və aktivasiyalar.",
    "chapterId": "ch11",
    "lessonId": "ch11.vanishing-gradients",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "20 qatlı sigmoid şəbəkədə (Glorot) birinci qatın qradiyent norması 1.3·10⁻¹⁴, sonuncunun 0.12 çıxdı. Bu nə deməkdir?",
        "options": [
          {
            "id": "a",
            "text": "Aşağı qatlar demək olar ki, öyrənmir — qradiyentlər yox olur"
          },
          {
            "id": "b",
            "text": "Şəbəkə yaxşı öyrənir"
          },
          {
            "id": "c",
            "text": "Qradiyentlər partlayır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Sigmoidin törəməsi ən çox 0.25-dir; hər qatda vurulduqca qradiyent sönür."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "ReLU qatları üçün hansı başlanğıc üsulu nəzərdə tutulub?",
        "options": [
          {
            "id": "a",
            "text": "He: Var(w) = 2 / fan_in"
          },
          {
            "id": "b",
            "text": "Glorot: Var(w) = 2 / (fan_in + fan_out)"
          },
          {
            "id": "c",
            "text": "N(0, 1)"
          }
        ],
        "correctOptionId": "a",
        "explanation": "ReLU neyronların yarısını sıfırlayır, ona görə dispersiyanı ikiqat artırmaq lazımdır."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "ReLU + N(0, 1) çəkilərlə 20 qatlı şəbəkədə aktivasiyalar 10¹⁶ tərtibinə çatdı və qradiyentlər sonsuzluq oldu.",
        "answer": true,
        "explanation": "Hər qat siqnalı təxminən √(fan_in) dəfə gücləndirir — qradiyentlər partlayır."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Transformerlərdə ən çox hansı aktivasiya istifadə olunur?",
        "options": [
          {
            "id": "a",
            "text": "GELU"
          },
          {
            "id": "b",
            "text": "Sigmoid"
          },
          {
            "id": "c",
            "text": "Pilləli funksiya"
          }
        ],
        "correctOptionId": "a",
        "explanation": "GELU ReLU-nun hamar variantıdır. Swish/SiLU da geniş yayılıb."
      },
      {
        "id": "q5",
        "type": "single-choice",
        "prompt": "“Ölü ReLU” problemi nədir?",
        "options": [
          {
            "id": "a",
            "text": "Neyronun çəkili cəmi həmişə mənfi olur, çıxışı və qradiyenti sıfır qalır"
          },
          {
            "id": "b",
            "text": "Neyron həmişə 1 qaytarır"
          },
          {
            "id": "c",
            "text": "Qradiyent partlayır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Leaky ReLU, ELU və s. mənfi tərəfdə də qradiyent saxlayır."
      }
    ]
  },
  {
    "id": "ch11.quiz.normalization",
    "title": "Bilik yoxlaması: Normallaşdırma",
    "description": "BatchNorm və LayerNorm.",
    "chapterId": "ch11",
    "lessonId": "ch11.normalization",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "BatchNorm təlim zamanı hansı statistikadan istifadə edir?",
        "options": [
          {
            "id": "a",
            "text": "Cari mini-paketin ortası və dispersiyası"
          },
          {
            "id": "b",
            "text": "Bütün təlim dəstinin statistikası"
          },
          {
            "id": "c",
            "text": "Heç bir statistikadan"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Testdə isə təlim zamanı toplanan hərəkətli ortalar (running_mean/var) istifadə olunur."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "8 qatlı sigmoid şəbəkə normallaşdırmasız öyrənmədi (test 0.101), BatchNorm ilə 0.858 oldu. BatchNorm nə edir?",
        "options": [
          {
            "id": "a",
            "text": "Hər qatın girişlərini normallaşdırıb sigmoidin doymayan bölgəsində saxlayır"
          },
          {
            "id": "b",
            "text": "Şəbəkəni kiçildir"
          },
          {
            "id": "c",
            "text": "Öyrənmə sürətini azaldır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bundan başqa, γ və β ilə hər qat optimal miqyası və sürüşməni özü öyrənir."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "LayerNorm paket ölçüsündən asılı deyil, ona görə RNN və transformerlərdə üstünlük verilir.",
        "answer": true,
        "explanation": "Hər nümunə öz əlamətləri üzrə normallaşdırılır."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "clip_grad_norm_(params, max_norm=1.0) qradiyentlə nə edir?",
        "options": [
          {
            "id": "a",
            "text": "Norması 1-dən böyükdürsə, qradiyent vektorunu istiqamətini saxlamaqla 1-ə qədər kiçildir"
          },
          {
            "id": "b",
            "text": "Hər komponenti ayrıca [-1, 1]-ə kəsir"
          },
          {
            "id": "c",
            "text": "Qradiyenti sıfırlayır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Nümunədə norma 200.96-dan 1.00-a endi, istiqamət eyni qaldı."
      }
    ]
  },
  {
    "id": "ch11.quiz.transfer",
    "title": "Bilik yoxlaması: Köçürmə öyrənməsi",
    "description": "Qatları yenidən istifadə etmək.",
    "chapterId": "ch11",
    "lessonId": "ch11.transfer",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "PyTorch-da qatı necə dondurmaq olar?",
        "options": [
          {
            "id": "a",
            "text": "Parametrlərinin requires_grad = False etmək"
          },
          {
            "id": "b",
            "text": "model.eval() çağırmaq"
          },
          {
            "id": "c",
            "text": "Öyrənmə sürətini artırmaq"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Optimizatora da yalnız öyrədiləcək parametrləri vermək yaxşı təcrübədir."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Cüt/tək tapşırığında 50 etiketlə: sıfırdan 0.871, dondurulmuş qatlarla 0.916. Niyə köçürmə kömək etdi?",
        "options": [
          {
            "id": "a",
            "text": "A modeli rəqəmləri tanımağı öyrənib, cüt/tək üçün lazım olan əlamətlər artıq hazırdır"
          },
          {
            "id": "b",
            "text": "Daha çox parametr var"
          },
          {
            "id": "c",
            "text": "Təsadüfdür"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Tapşırıqlar oxşardır və eyni əlamətlərə əsaslanır."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "0–7 rəqəmlərində öyrədilmiş qatlar 8/9 tapşırığında nəticəni 0.931-dən 0.701-ə endirdi. Bu hadisə necə adlanır?",
        "options": [
          {
            "id": "a",
            "text": "Mənfi köçürmə"
          },
          {
            "id": "b",
            "text": "Erkən dayandırma"
          },
          {
            "id": "c",
            "text": "Overfitting"
          }
        ],
        "correctOptionId": "a",
        "explanation": "A modelinin yuxarı qatları 8 və 9-u ayırmağa lazım olan əlamətləri “atıb” — onlar A üçün lazım deyildi."
      },
      {
        "id": "q4",
        "type": "true-false",
        "prompt": "İncə tənzimləmədə adətən kiçik öyrənmə sürəti istifadə olunur ki, öyrənilmiş əlamətlər dağılmasın.",
        "answer": true,
        "explanation": "Nümunədə 1e-4 (əsas təlimdə 1e-3)."
      }
    ]
  },
  {
    "id": "ch11.quiz.optimizers",
    "title": "Bilik yoxlaması: Optimizatorlar",
    "description": "Momentum, Adam və cədvəllər.",
    "chapterId": "ch11",
    "lessonId": "ch11.optimizers",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Momentum optimallaşdırması nə edir?",
        "options": [
          {
            "id": "a",
            "text": "Keçmiş qradiyentlərin hərəkətli cəmini saxlayır və onunla addım atır"
          },
          {
            "id": "b",
            "text": "Hər parametrin öyrənmə sürətini ayrıca dəyişir"
          },
          {
            "id": "c",
            "text": "Qradiyenti kəsir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Yastı istiqamətlərdə sürət toplanır; uzunsov dərədə SGD-dən 4 dəfə tez yığıldı (37 vs 143 addım)."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "AdaGrad-ın dərin şəbəkələrdə əsas problemi nədir?",
        "options": [
          {
            "id": "a",
            "text": "Qradiyent kvadratlarının cəmi daim artdığından öyrənmə sürəti çox tez sönür"
          },
          {
            "id": "b",
            "text": "Çox yaddaş tələb edir"
          },
          {
            "id": "c",
            "text": "Momentum yoxdur"
          }
        ],
        "correctOptionId": "a",
        "explanation": "RMSProp yalnız son qradiyentlərin eksponensial ortasından istifadə edərək bunu düzəldir."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "Adam hansı ideyaları birləşdirir?",
        "options": [
          {
            "id": "a",
            "text": "Momentum (birinci moment) və RMSProp (ikinci moment)"
          },
          {
            "id": "b",
            "text": "SGD və Newton üsulu"
          },
          {
            "id": "c",
            "text": "Dropout və BatchNorm"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Üstəlik, ilk addımlarda sıfıra yönəlmə üçün sürüşmə düzəlişi (bias correction) edir."
      },
      {
        "id": "q4",
        "type": "true-false",
        "prompt": "AdamW-da çəki azalması qradiyentə əlavə olunmur, ayrıca tətbiq edilir.",
        "answer": true,
        "explanation": "Adam + L2 itkisi adaptiv miqyaslama səbəbindən requlyarlaşdırmanı zəiflədir; AdamW bunu düzəldir."
      },
      {
        "id": "q5",
        "type": "single-choice",
        "prompt": "Öyrənmə sürətinin isinməsi (warmup) nə üçündür?",
        "options": [
          {
            "id": "a",
            "text": "Təlimin əvvəlində böyük, qeyri-sabit addımların qarşısını almaq"
          },
          {
            "id": "b",
            "text": "Təlimin sonunu sürətləndirmək"
          },
          {
            "id": "c",
            "text": "Overfitting-i azaltmaq"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Xüsusən böyük paketlər və transformerlər üçün vacibdir."
      }
    ]
  },
  {
    "id": "ch11.quiz.regularization",
    "title": "Bilik yoxlaması: Requlyarlaşdırma",
    "description": "Dropout və digərləri.",
    "chapterId": "ch11",
    "lessonId": "ch11.regularization",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Dropout test zamanı necə işləyir (model.eval())?",
        "options": [
          {
            "id": "a",
            "text": "Neyronlar söndürülmür; PyTorch təlim zamanı 1/(1−p) miqyaslaması etdiyindən əlavə düzəliş lazım deyil"
          },
          {
            "id": "b",
            "text": "Təlimdəki kimi neyronları söndürür"
          },
          {
            "id": "c",
            "text": "Çəkiləri sıfırlayır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bu, “inverted dropout”dur."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "MC dropout nədir?",
        "options": [
          {
            "id": "a",
            "text": "Test zamanı dropout-u aktiv saxlayıb çoxlu proqnozun ortasını və yayılmasını hesablamaq"
          },
          {
            "id": "b",
            "text": "Dropout dərəcəsini təsadüfi seçmək"
          },
          {
            "id": "c",
            "text": "Dropout-suz təlim"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Nümunədə səhv proqnozların orta əminliyi 0.538, düzgünlərinki 0.774 idi."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "Küylü etiketlərlə max-norm (r = 0.5) testdə 0.758-dən 0.836-ya qalxdı, təlim dəqiqliyi isə 1.000-dən 0.858-ə düşdü. Bunu necə şərh etmək olar?",
        "options": [
          {
            "id": "a",
            "text": "Model küylü etiketləri əzbərləmir, ona görə daha yaxşı ümumiləşdirir"
          },
          {
            "id": "b",
            "text": "Model underfit olub"
          },
          {
            "id": "c",
            "text": "Max-norm təlimi pozub"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Etiketlərin ~25%-i səhv idi; 100% təlim dəqiqliyi küyün əzbərlənməsi demək idi."
      },
      {
        "id": "q4",
        "type": "true-false",
        "prompt": "SGD üçün çəki azalması ℓ₂ requlyarlaşdırmasına ekvivalentdir, Adam üçün isə deyil.",
        "answer": true,
        "explanation": "Ona görə Adam ilə AdamW istifadə olunur."
      }
    ]
  },
  {
    "id": "ch11.quiz.final",
    "title": "Fəsil 11 — yekun test",
    "description": "Dərin şəbəkələrin təlimi. Keçid balı: 70%.",
    "chapterId": "ch11",
    "passingScore": 0.7,
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Glorot başlanğıcının məqsədi nədir?",
        "options": [
          {
            "id": "a",
            "text": "Hər qatın çıxışlarının və qradiyentlərinin dispersiyasını təxminən sabit saxlamaq"
          },
          {
            "id": "b",
            "text": "Çəkiləri sıfırdan başlatmaq"
          },
          {
            "id": "c",
            "text": "Təlimi yavaşlatmaq"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Var(w) = 2 / (fan_in + fan_out)."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "10 qatlı şəbəkənin rəqəmlər üzrə təlimində hansı kombinasiya ən pis nəticə verdi?",
        "options": [
          {
            "id": "a",
            "text": "sigmoid + Glorot (0.100)"
          },
          {
            "id": "b",
            "text": "ReLU + He (0.944)"
          },
          {
            "id": "c",
            "text": "SELU + LeCun (0.960)"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Qradiyentlər yox olduğu üçün şəbəkə öyrənmədi."
      },
      {
        "id": "q3",
        "type": "multiple-choice",
        "prompt": "Hansılar qradiyentlərin yox olmasına qarşı kömək edir?",
        "options": [
          {
            "id": "a",
            "text": "He/Glorot başlanğıcı"
          },
          {
            "id": "b",
            "text": "ReLU ailəsindən aktivasiyalar"
          },
          {
            "id": "c",
            "text": "Batch Normalization"
          },
          {
            "id": "d",
            "text": "Daha çox sigmoid qatı"
          }
        ],
        "correctOptionIds": [
          "a",
          "b",
          "c"
        ],
        "explanation": "Sürüşmə (residual) bağlantıları da kömək edir (Fəsil 12)."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "BatchNorm qatının neçə öyrənilən parametr vektoru var?",
        "options": [
          {
            "id": "a",
            "text": "İki: γ (miqyas) və β (sürüşmə)"
          },
          {
            "id": "b",
            "text": "Heç biri"
          },
          {
            "id": "c",
            "text": "Dörd: γ, β, orta və dispersiya"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Hərəkətli orta və dispersiya parametr deyil, buferdir — onlar qradiyentlə öyrənilmir."
      },
      {
        "id": "q5",
        "type": "true-false",
        "prompt": "Köçürmə öyrənməsi həmişə nəticəni yaxşılaşdırır.",
        "answer": false,
        "explanation": "Fərqli tapşırıqda mənfi köçürmə gördük: 0.931 → 0.701."
      },
      {
        "id": "q6",
        "type": "single-choice",
        "prompt": "Uzunsov dərədə ən az addımla yığılanlardan biri Nesterov oldu (13 addım), SGD isə 143 addım tələb etdi. Səbəb:",
        "options": [
          {
            "id": "a",
            "text": "Momentum yastı istiqamətdə sürət toplayır, Nesterov isə qabaqdakı nöqtənin qradiyentinə baxaraq salınımı azaldır"
          },
          {
            "id": "b",
            "text": "Nesterov daha böyük öyrənmə sürəti istifadə etdi"
          },
          {
            "id": "c",
            "text": "SGD səhv yazılıb"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Hamısı eyni η = 0.2 ilə işlədi."
      },
      {
        "id": "q7",
        "type": "single-choice",
        "prompt": "20 dövrlük təlimdə eksponensial cədvəl ən yaxşı test nəticəsini (0.980) verdi, sabit η isə 0.972. Bu fərqi necə şərh etmək olar?",
        "options": [
          {
            "id": "a",
            "text": "Sonda kiçik addımlar minimum ətrafında incə tənzimləməyə imkan verir"
          },
          {
            "id": "b",
            "text": "Eksponensial cədvəl həmişə ən yaxşısıdır"
          },
          {
            "id": "c",
            "text": "Sabit η səhvdir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Fərq kiçikdir; digər cədvəllər də yaxşıdır. Ən yaxşı cədvəl tapşırıqdan asılıdır."
      },
      {
        "id": "q8",
        "type": "single-choice",
        "prompt": "1cycle cədvəli maks. η = 0.2 ilə 0.096, maks. η = 0.1 ilə isə 0.976 test dəqiqliyi verdi. Nəticə:",
        "options": [
          {
            "id": "a",
            "text": "Maksimal öyrənmə sürəti 1cycle-da da vacib hiperparametrdir"
          },
          {
            "id": "b",
            "text": "1cycle işləmir"
          },
          {
            "id": "c",
            "text": "Momentum lazım deyil"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Maksimal η-nı öyrənmə sürəti axtarışı ilə tapmaq tövsiyə olunur."
      },
      {
        "id": "q9",
        "type": "true-false",
        "prompt": "Dropout təlim dəqiqliyini adətən aşağı salır, lakin test dəqiqliyini yüksəldə bilər.",
        "answer": true,
        "explanation": "Bu, requlyarlaşdırmanın məqsədidir: təlim dəstinə daha az uyğunlaşmaq, yeni məlumata daha yaxşı ümumiləşmək."
      },
      {
        "id": "q10",
        "type": "single-choice",
        "prompt": "Dərin şəbəkə üçün yaxşı defolt konfiqurasiya hansıdır?",
        "options": [
          {
            "id": "a",
            "text": "He başlanğıcı + ReLU/GELU, AdamW, isinmə ilə kosinus cədvəli, erkən dayandırma"
          },
          {
            "id": "b",
            "text": "Sigmoid + N(0, 1), SGD, sabit η"
          },
          {
            "id": "c",
            "text": "Glorot + sigmoid, AdaGrad"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bu, başlanğıc nöqtəsidir — tapşırığa görə tənzimlənir."
      }
    ]
  }
];
