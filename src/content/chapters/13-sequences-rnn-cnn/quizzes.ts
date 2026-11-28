import type { z } from "zod";
import type { quizSchema } from "@/lib/schemas";

export const chapter13Quizzes: z.input<typeof quizSchema>[] = [
  {
    "id": "ch13.quiz.recurrent",
    "title": "Bilik yoxlaması: Rekurrent neyronlar",
    "description": "RNN-in əsasları.",
    "chapterId": "ch13",
    "lessonId": "ch13.recurrent",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Sadə rekurrent neyron t addımında nəyi giriş kimi alır?",
        "options": [
          {
            "id": "a",
            "text": "Cari giriş xₜ və əvvəlki vəziyyət hₜ₋₁"
          },
          {
            "id": "b",
            "text": "Yalnız xₜ"
          },
          {
            "id": "c",
            "text": "Bütün ardıcıllığı birdən"
          }
        ],
        "correctOptionId": "a",
        "explanation": "hₜ = tanh(W_x xₜ + W_h hₜ₋₁ + b)."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Sentiment analizi (mətn → müsbət/mənfi) hansı sxemdir?",
        "options": [
          {
            "id": "a",
            "text": "Ardıcıllıqdan-vektora"
          },
          {
            "id": "b",
            "text": "Vektordan-ardıcıllığa"
          },
          {
            "id": "c",
            "text": "Ardıcıllıqdan-ardıcıllığa"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bütün ardıcıllıq oxunur, yalnız son çıxış istifadə olunur."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "RNN-də eyni çəkilər hər zaman addımında təkrar istifadə olunur.",
        "answer": true,
        "explanation": "Ona görə BPTT-də hər addımın qradiyenti eyni çəkilərə toplanır."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Demoda |w| < 1 olduqda ∂h₂₉/∂h₀ çox kiçik oldu. Bunun nəticəsi:",
        "options": [
          {
            "id": "a",
            "text": "Şəbəkə uzaq keçmişdən öyrənə bilmir"
          },
          {
            "id": "b",
            "text": "Şəbəkə daha sürətli öyrənir"
          },
          {
            "id": "c",
            "text": "Heç bir təsiri yoxdur"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Qısa yaddaş problemi — LSTM/GRU bunun üçündür."
      }
    ]
  },
  {
    "id": "ch13.quiz.time-series",
    "title": "Bilik yoxlaması: Zaman sırası",
    "description": "Əsas modellər və SARIMA.",
    "chapterId": "ch13",
    "lessonId": "ch13.time-series",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Metro sırasında lag 7 avtokorrelyasiyası 0.73, lag 1 isə 0.34-dür. Bu nə deməkdir?",
        "options": [
          {
            "id": "a",
            "text": "Güclü həftəlik mövsümilik var"
          },
          {
            "id": "b",
            "text": "Sıra təsadüfidir"
          },
          {
            "id": "c",
            "text": "Trend yoxdur"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Ona görə “7 gün əvvəlki” proqnoz “dünənki”dən iki dəfə yaxşıdır (31.71 vs 64.42)."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Niyə hər modeli sadəlövh proqnozla müqayisə etmək lazımdır?",
        "options": [
          {
            "id": "a",
            "text": "Mürəkkəb model sadə əsasdan yaxşı deyilsə, faydasızdır"
          },
          {
            "id": "b",
            "text": "Sadəlövh proqnoz həmişə ən yaxşısıdır"
          },
          {
            "id": "c",
            "text": "Metrik hesablamaq üçün"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Zaman sıralarında sadəlövh üsulları qabaqlamaq tez-tez çətindir."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "SARIMA(1,0,1)(1,1,1)₇ modelində “7” nədir?",
        "options": [
          {
            "id": "a",
            "text": "Mövsümi period (həftə)"
          },
          {
            "id": "b",
            "text": "Gecikmə sayı"
          },
          {
            "id": "c",
            "text": "Fərqləndirmə dərəcəsi"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Mövsümi hissə (P, D, Q)ₛ: D = 1 — 7 günlük fərqləndirmə."
      },
      {
        "id": "q4",
        "type": "true-false",
        "prompt": "SARIMA-nın ən böyük xətaları bayram günlərində oldu.",
        "answer": true,
        "explanation": "Bayramlar həftəlik naxışa uyğun gəlmir; onları proqnozlaşdırmaq üçün təqvim əlaməti lazımdır."
      }
    ]
  },
  {
    "id": "ch13.quiz.rnn-forecasting",
    "title": "Bilik yoxlaması: RNN ilə proqnoz",
    "description": "Pəncərələr və modellər.",
    "chapterId": "ch13",
    "lessonId": "ch13.rnn-forecasting",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Zaman sırasını təlim/test dəstinə necə bölmək lazımdır?",
        "options": [
          {
            "id": "a",
            "text": "Zamana görə: əvvəlki dövr təlim, sonrakı test"
          },
          {
            "id": "b",
            "text": "Təsadüfi qarışdırıb"
          },
          {
            "id": "c",
            "text": "Hər həftəni növbə ilə"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Təsadüfi bölgü gələcəyi təlimə sızdırır və nəticəni şişirdir."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Bir rekurrent neyronlu, başlıqsız RNN-in MAE-si (59.5) sadəlövh proqnozdan da pis çıxdı. Əsas səbəb:",
        "options": [
          {
            "id": "a",
            "text": "Çıxış tanh ilə −1…1 aralığına məhdudlaşıb və yaddaş tutumu çox kiçikdir"
          },
          {
            "id": "b",
            "text": "Məlumat azdır"
          },
          {
            "id": "c",
            "text": "Öyrənmə sürəti böyükdür"
          }
        ],
        "correctOptionId": "a",
        "explanation": "32 neyron + Linear başlıq 23.64 verdi."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "Çoxdəyişənli RNN-də MAE 22.21-dən 12.10-a endi. Ən faydalı əlamət hansı idi?",
        "options": [
          {
            "id": "a",
            "text": "Sabahkı bayram əlaməti — gələcəkdə məlum olan təqvim məlumatı"
          },
          {
            "id": "b",
            "text": "Təsadüfi küy"
          },
          {
            "id": "c",
            "text": "Günün tarixi mətn kimi"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bayramlar ən böyük xətaların mənbəyi idi."
      },
      {
        "id": "q4",
        "type": "true-false",
        "prompt": "Dərin RNN-də aralıq RNN qatları bütün addımların çıxışlarını növbəti qata ötürməlidir.",
        "answer": true,
        "explanation": "PyTorch-da nn.RNN(num_layers=2) bunu avtomatik edir."
      }
    ]
  },
  {
    "id": "ch13.quiz.multi-step",
    "title": "Bilik yoxlaması: Çox addımlı proqnoz",
    "description": "Strategiyalar.",
    "chapterId": "ch13",
    "lessonId": "ch13.multi-step",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Təkrarlanan (iterativ) strategiyada niyə xəta üfüqlə sürətlə artır?",
        "options": [
          {
            "id": "a",
            "text": "Hər proqnoz növbəti addımın girişi olur və xətalar toplanır"
          },
          {
            "id": "b",
            "text": "Model daha az parametrlidir"
          },
          {
            "id": "c",
            "text": "Məlumat azdır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "1-ci gün 20.09, 14-cü gün 32.71 — mövsümi sadəlövhdən də pis."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Birbaşa (seq2vec) strategiya nədir?",
        "options": [
          {
            "id": "a",
            "text": "Model bir keçiddə bütün 14 günü proqnozlaşdırır"
          },
          {
            "id": "b",
            "text": "Hər gün üçün ayrı model"
          },
          {
            "id": "c",
            "text": "Yalnız son günü"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Xətalar toplanmır: 14-cü gün 27.22."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "Seq2seq təlimdə itki yalnız son zaman addımının çıxışı üzrə hesablanır.",
        "answer": false,
        "explanation": "Hər addımda gələcək 14 qiymət proqnozlaşdırılır və itki hamısı üzrədir — daha çox qradiyent siqnalı."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Bu məlumatda seq2seq (26.44) birbaşa strategiyadan (26.02) yaxşı çıxmadı. Nəticə:",
        "options": [
          {
            "id": "a",
            "text": "Üsulların üstünlüyü məlumatdan asılıdır — həmişə yoxlayın"
          },
          {
            "id": "b",
            "text": "Seq2seq səhvdir"
          },
          {
            "id": "c",
            "text": "Birbaşa strategiya həmişə ən yaxşısıdır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Fərq kiçikdir; seq2seq çox vaxt təlimi sabitləşdirir, lakin zəmanət yoxdur."
      }
    ]
  },
  {
    "id": "ch13.quiz.long-sequences",
    "title": "Bilik yoxlaması: Uzun ardıcıllıqlar",
    "description": "LSTM, GRU, WaveNet.",
    "chapterId": "ch13",
    "lessonId": "ch13.long-sequences",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "LSTM-də unutma qapısı nə edir?",
        "options": [
          {
            "id": "a",
            "text": "Hüceyrə vəziyyətinin nə qədərinin saxlanılacağını təyin edir"
          },
          {
            "id": "b",
            "text": "Girişi silir"
          },
          {
            "id": "c",
            "text": "Çıxışı ikiqat artırır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "cₜ = fₜ ⊙ cₜ₋₁ + iₜ ⊙ gₜ."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "GRU LSTM-dən nə ilə fərqlənir?",
        "options": [
          {
            "id": "a",
            "text": "İki qapı, ayrıca hüceyrə vəziyyəti yoxdur, daha az parametr"
          },
          {
            "id": "b",
            "text": "Daha çox qapı"
          },
          {
            "id": "c",
            "text": "Qapısızdır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Nümunədə GRU 3 822, LSTM 4 942 parametr."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "Qalıqsız WaveNet 36.37, qalıq bağlantılı isə 26.61 MAE verdi. Səbəb:",
        "options": [
          {
            "id": "a",
            "text": "Qalıq bağlantıları dərin konvolyusiya yığınının təlimini asanlaşdırır"
          },
          {
            "id": "b",
            "text": "Qalıqlı model daha çox parametrlidir"
          },
          {
            "id": "c",
            "text": "Təsadüfdür"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Parametr sayı eynidir (3 966) — ResNet-dəki ideya."
      },
      {
        "id": "q4",
        "type": "true-false",
        "prompt": "Səbəbli konvolyusiya yalnız keçmiş və cari addımlara baxır.",
        "answer": true,
        "explanation": "Yalnız soldan doldurma — gələcək məlumat sızmır."
      }
    ]
  },
  {
    "id": "ch13.quiz.final",
    "title": "Fəsil 13 — yekun test",
    "description": "Ardıcıllıqların emalı. Keçid balı: 70%.",
    "chapterId": "ch13",
    "passingScore": 0.7,
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "RNN-də zaman boyu geriyə yayılma nədir?",
        "options": [
          {
            "id": "a",
            "text": "Şəbəkəni zaman boyu açıb adi geriyə yayılma tətbiq etmək"
          },
          {
            "id": "b",
            "text": "Ardıcıllığı tərsinə çevirmək"
          },
          {
            "id": "c",
            "text": "Hər addımı ayrı öyrətmək"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bölüşdürülən çəkilərin qradiyentləri bütün addımlar üzrə toplanır."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Hansı tapşırıq vektordan-ardıcıllığa sxemidir?",
        "options": [
          {
            "id": "a",
            "text": "Şəkildən mətn təsviri yaratmaq"
          },
          {
            "id": "b",
            "text": "Mətnin sentimenti"
          },
          {
            "id": "c",
            "text": "Zaman sırasının növbəti qiyməti"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Giriş tək vektordur (şəklin əlamətləri), çıxış sözlər ardıcıllığıdır."
      },
      {
        "id": "q3",
        "type": "multiple-choice",
        "prompt": "Metro sırasında hansı komponentlər var?",
        "options": [
          {
            "id": "a",
            "text": "Trend"
          },
          {
            "id": "b",
            "text": "Həftəlik mövsümilik"
          },
          {
            "id": "c",
            "text": "İllik mövsümilik"
          },
          {
            "id": "d",
            "text": "Ağ küy olmayan, avtokorrelyasiyalı küy"
          }
        ],
        "correctOptionIds": [
          "a",
          "b",
          "c",
          "d"
        ],
        "explanation": "Generator hamısını ehtiva edir."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "1 gün qabağa proqnozda ən yaxşı model hansı oldu?",
        "options": [
          {
            "id": "a",
            "text": "Çoxdəyişənli RNN (12.10)"
          },
          {
            "id": "b",
            "text": "SARIMA (21.89)"
          },
          {
            "id": "c",
            "text": "Mövsümi sadəlövh (31.71)"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bayram əlamətləri əsas fərqi yaratdı."
      },
      {
        "id": "q5",
        "type": "true-false",
        "prompt": "Zaman sırası üçün giriş əlamətlərini standartlaşdırarkən orta və std yalnız təlim dövründən hesablanmalıdır.",
        "answer": true,
        "explanation": "Əks halda test dövrünün statistikası təlimə sızar."
      },
      {
        "id": "q6",
        "type": "single-choice",
        "prompt": "LSTM-in sadə RNN-dən əsas üstünlüyü:",
        "options": [
          {
            "id": "a",
            "text": "Qapılar sayəsində məlumatı uzun müddət saxlaya və qradiyenti sönmədən ötürə bilir"
          },
          {
            "id": "b",
            "text": "Daha az parametr"
          },
          {
            "id": "c",
            "text": "Paralel hesablanır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Hüceyrə vəziyyəti boyunca əsasən elementwise vurma və toplama var."
      },
      {
        "id": "q7",
        "type": "single-choice",
        "prompt": "1D konvolyusiyanın (addım 2) GRU-dan əvvəl qoyulmasının faydası:",
        "options": [
          {
            "id": "a",
            "text": "Ardıcıllığı qısaldır və lokal naxışları çıxarır, GRU-nun işini asanlaşdırır"
          },
          {
            "id": "b",
            "text": "Gələcəyi görür"
          },
          {
            "id": "c",
            "text": "Parametrləri sıfırlayır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Conv1D + GRU ən yaxşı nəticəni verdi (24.23)."
      },
      {
        "id": "q8",
        "type": "single-choice",
        "prompt": "WaveNet-də genişlənmə (dilation) 1, 2, 4, …, 64 olan 7 qatın qəbul sahəsi təxminən nə qədərdir?",
        "options": [
          {
            "id": "a",
            "text": "128 addım"
          },
          {
            "id": "b",
            "text": "7 addım"
          },
          {
            "id": "c",
            "text": "14 addım"
          }
        ],
        "correctOptionId": "a",
        "explanation": "1 + (1 + 2 + … + 64) = 128."
      },
      {
        "id": "q9",
        "type": "true-false",
        "prompt": "RNN-lərdə BatchNorm əvəzinə adətən LayerNorm istifadə olunur.",
        "answer": true,
        "explanation": "LayerNorm hər addımda və hər nümunədə ayrıca işləyir, paket statistikası lazım deyil."
      },
      {
        "id": "q10",
        "type": "single-choice",
        "prompt": "14 gün qabağa proqnozda mövsümi sadəlövh üsulu (30.62) nə üçün faydalıdır?",
        "options": [
          {
            "id": "a",
            "text": "Mürəkkəb modellərin həqiqətən fayda verib-vermədiyini yoxlamaq üçün müqayisə nöqtəsidir"
          },
          {
            "id": "b",
            "text": "Ən yaxşı modeldir"
          },
          {
            "id": "c",
            "text": "Təlim tələb edir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Təkrarlanan RNN proqnozu 14-cü gündə ondan pis çıxdı."
      }
    ]
  }
];
