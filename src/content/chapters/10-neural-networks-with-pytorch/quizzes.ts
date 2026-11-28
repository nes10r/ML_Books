import type { z } from "zod";
import type { quizSchema } from "@/lib/schemas";

export const chapter10Quizzes: z.input<typeof quizSchema>[] = [
  {
    "id": "ch10.quiz.tensors",
    "title": "Bilik yoxlaması: Tensorlar",
    "description": "Formalar və yayımlama.",
    "chapterId": "ch10",
    "lessonId": "ch10.tensors",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "(2, 3) formalı tensora (3,) formalı vektor əlavə olunur. Nəticənin forması?",
        "options": [
          {
            "id": "a",
            "text": "(2, 3)"
          },
          {
            "id": "b",
            "text": "(3, 2)"
          },
          {
            "id": "c",
            "text": "Xəta"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Formalar sağdan müqayisə olunur: 3 = 3, çatışmayan ölçü 1 sayılır və 2-yə uzadılır."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "(2, 3) + (2,) nə verir?",
        "options": [
          {
            "id": "a",
            "text": "Xəta: son ölçülər 3 və 2 uyğun deyil"
          },
          {
            "id": "b",
            "text": "(2, 3)"
          },
          {
            "id": "c",
            "text": "(2, 2)"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Sətirlərə vektor əlavə etmək üçün (2, 1) formasından istifadə edin: v.unsqueeze(1) və ya v[:, None]."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "torch.from_numpy(a) massivin surətini çıxarır.",
        "answer": false,
        "explanation": "Yaddaşı bölüşür: a dəyişsə, tensor da dəyişir. torch.tensor(a) isə surətdir."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "NumPy massivindən yaradılan tensor çox vaxt float64 olur. Modellər üçün adətən nə edilir?",
        "options": [
          {
            "id": "a",
            "text": "float32-yə çevrilir"
          },
          {
            "id": "b",
            "text": "float64 saxlanılır"
          },
          {
            "id": "c",
            "text": "int64-ə çevrilir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "float32 iki dəfə az yaddaş tutur, GPU-da çox sürətlidir və neyron şəbəkələr üçün kifayət qədər dəqiqdir."
      }
    ]
  },
  {
    "id": "ch10.quiz.autograd",
    "title": "Bilik yoxlaması: Autograd",
    "description": "Qradiyentlər.",
    "chapterId": "ch10",
    "lessonId": "ch10.autograd",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "f(x) = x² + 3x üçün x = 5 nöqtəsində f.backward() çağırıldı. x.grad nədir?",
        "options": [
          {
            "id": "a",
            "text": "13"
          },
          {
            "id": "b",
            "text": "40"
          },
          {
            "id": "c",
            "text": "10"
          }
        ],
        "correctOptionId": "a",
        "explanation": "f′(x) = 2x + 3 = 13."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "backward() iki dəfə ard-arda (sıfırlamadan) çağırıldı. x.grad nə olur?",
        "options": [
          {
            "id": "a",
            "text": "26 — qradiyentlər toplanır"
          },
          {
            "id": "b",
            "text": "13"
          },
          {
            "id": "c",
            "text": "0"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Hər iterasiyada optimizer.zero_grad() çağırmaq lazımdır."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "Parametrləri əl ilə yeniləyəndə (w -= lr * w.grad) niyə torch.no_grad() lazımdır?",
        "options": [
          {
            "id": "a",
            "text": "Yeniləmə əməliyyatı hesablama qrafına yazılmasın deyə"
          },
          {
            "id": "b",
            "text": "Sürəti artırmaq üçün"
          },
          {
            "id": "c",
            "text": "Qradiyenti iki dəfə hesablamaq üçün"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Əks halda yeniləmə də qrafın bir hissəsi olar və requires_grad olan yarpaq tensoru yerində dəyişmək xəta verər."
      },
      {
        "id": "q4",
        "type": "true-false",
        "prompt": "PyTorch hesablama qrafını hər irəli keçiddə yenidən qurur (dinamik qraf).",
        "answer": true,
        "explanation": "Bu, Python-un if/for operatorlarını modeldə sərbəst işlətməyə imkan verir."
      }
    ]
  },
  {
    "id": "ch10.quiz.linear-regression",
    "title": "Bilik yoxlaması: Təlim dövrü",
    "description": "Beş addım.",
    "chapterId": "ch10",
    "lessonId": "ch10.linear-regression",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Standart təlim dövrünün düzgün ardıcıllığı hansıdır?",
        "options": [
          {
            "id": "a",
            "text": "irəli keçid → itki → backward() → step() → zero_grad()"
          },
          {
            "id": "b",
            "text": "step() → backward() → itki"
          },
          {
            "id": "c",
            "text": "zero_grad() → step() → backward()"
          }
        ],
        "correctOptionId": "a",
        "explanation": "zero_grad() dövrün sonunda və ya backward()-dan əvvəl çağırıla bilər. Əsas odur ki, hər iterasiyada çağırılsın."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Əl ilə autograd, nn.Linear və sklearn normal tənliyi eyni RMSE-ni (44.79) verdi. Bu nə deməkdir?",
        "options": [
          {
            "id": "a",
            "text": "Hər üçü eyni xətti modeli tapıb: qradiyent enmə optimal həllə yığılıb"
          },
          {
            "id": "b",
            "text": "Təsadüfdür"
          },
          {
            "id": "c",
            "text": "PyTorch sklearn-dən istifadə edir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Xətti reqressiyanın itkisi qabarıqdır, yeganə minimumu var."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "model.parameters() modelin bütün öyrənilən parametrlərini optimizatora ötürür.",
        "answer": true,
        "explanation": "nn.Linear(8, 1) üçün bunlar 1×8 çəki matrisi və 1 sürüşmədir."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Təlim dövründə öyrənmə sürəti 1-dən böyük olanda (standartlaşdırılmış x, MSE) itki artmağa başladı. Səbəb?",
        "options": [
          {
            "id": "a",
            "text": "Addımlar minimumdan o tərəfə tullanır və dağılır"
          },
          {
            "id": "b",
            "text": "Qradiyentlər sıfırdır"
          },
          {
            "id": "c",
            "text": "Model çox mürəkkəbdir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bu məsələdə itki səthinin əyriliyi 2-dir, ona görə dayanıqlıq həddi η = 2/2 = 1-dir."
      }
    ]
  },
  {
    "id": "ch10.quiz.mlp",
    "title": "Bilik yoxlaması: MLP və DataLoader",
    "description": "Mini-paketlər və modullar.",
    "chapterId": "ch10",
    "lessonId": "ch10.mlp",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "DataLoader(dataset, batch_size=32, shuffle=True) nə edir?",
        "options": [
          {
            "id": "a",
            "text": "Hər dövrdə məlumatı qarışdırıb 32-lik paketlərlə verir"
          },
          {
            "id": "b",
            "text": "Məlumatı GPU-ya köçürür"
          },
          {
            "id": "c",
            "text": "Modeli öyrədir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bizim nümunədə təlim dəstində 1 632 nümunə var: 32-lik paketlərlə dövrdə 51 paket."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Qiymətləndirmədən əvvəl niyə model.eval() və torch.no_grad() çağırılır?",
        "options": [
          {
            "id": "a",
            "text": "eval() Dropout/BatchNorm-u test rejiminə keçirir, no_grad() qraf qurmur"
          },
          {
            "id": "b",
            "text": "Model daha dəqiq olur"
          },
          {
            "id": "c",
            "text": "Məcburi deyil, sadəcə adətdir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Unutsanız, Dropout olan modellər test zamanı da neyronları söndürər."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "Wide & Deep kimi qeyri-ardıcıl modeli nn.Sequential ilə yazmaq olmur, nn.Module alt sinfi lazımdır.",
        "answer": true,
        "explanation": "forward() metodunda torch.cat ilə iki yolu birləşdiririk."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Xüsusi modulda qatları harada yaratmaq lazımdır?",
        "options": [
          {
            "id": "a",
            "text": "__init__ metodunda, atribut kimi"
          },
          {
            "id": "b",
            "text": "Hər forward() çağırışında"
          },
          {
            "id": "c",
            "text": "Modulun xaricində"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Atribut kimi təyin olunan qatların parametrləri avtomatik qeydiyyata alınır."
      }
    ]
  },
  {
    "id": "ch10.quiz.image-classifier",
    "title": "Bilik yoxlaması: Şəkil təsnifatçısı",
    "description": "Təsnifat və saxlama.",
    "chapterId": "ch10",
    "lessonId": "ch10.image-classifier",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "nn.CrossEntropyLoss modelin çıxışından nə gözləyir?",
        "options": [
          {
            "id": "a",
            "text": "Logitlər (softmax-sız xam ballar)"
          },
          {
            "id": "b",
            "text": "Ehtimallar"
          },
          {
            "id": "c",
            "text": "Sinif indeksləri"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Softmax itkinin daxilində, ədədi cəhətdən dayanıqlı formada hesablanır."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Model saxlamaq üçün tövsiyə olunan üsul hansıdır?",
        "options": [
          {
            "id": "a",
            "text": "state_dict + arxitekturanı yenidən quran kod"
          },
          {
            "id": "b",
            "text": "Bütün obyekti pickle ilə"
          },
          {
            "id": "c",
            "text": "Yalnız optimizatoru"
          }
        ],
        "correctOptionId": "a",
        "explanation": "state_dict daha dayanıqlıdır və torch.load(..., weights_only=True) ilə təhlükəsiz yüklənir."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "torch.load etibarsız mənbədən gələn faylı weights_only=False ilə yükləyəndə ixtiyari kod icra edə bilər.",
        "answer": true,
        "explanation": "Pickle formatı kod icrasına imkan verir. Naməlum faylları yalnız weights_only=True ilə yükləyin."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Təsadüfi axtarışda lr = 0.0445 olan sınaq validasiyada cəmi 0.323 verdi. Ən ehtimal səbəb:",
        "options": [
          {
            "id": "a",
            "text": "Adam üçün öyrənmə sürəti çox böyükdür və təlim qeyri-sabitdir"
          },
          {
            "id": "b",
            "text": "Model çox kiçikdir"
          },
          {
            "id": "c",
            "text": "Məlumat azdır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Ən yaxşı sınaqlarda lr 0.001–0.004 ətrafında idi."
      }
    ]
  },
  {
    "id": "ch10.quiz.final",
    "title": "Fəsil 10 — yekun test",
    "description": "PyTorch-un əsasları. Keçid balı: 70%.",
    "chapterId": "ch10",
    "passingScore": 0.7,
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Tensor ilə NumPy massivinin əsas fərqləri hansılardır?",
        "options": [
          {
            "id": "a",
            "text": "Tensor GPU-da işləyə və qradiyentləri izləyə bilir"
          },
          {
            "id": "b",
            "text": "Tensor yalnız tam ədədləri saxlayır"
          },
          {
            "id": "c",
            "text": "Fərq yoxdur"
          }
        ],
        "correctOptionId": "a",
        "explanation": "API-lər çox oxşardır, NumPy ilə çevrilmə asandır."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "(4, 1) + (1, 5) nəticəsinin forması:",
        "options": [
          {
            "id": "a",
            "text": "(4, 5)"
          },
          {
            "id": "b",
            "text": "(4, 1)"
          },
          {
            "id": "c",
            "text": "Xəta"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Hər iki ölçü 1 olan tərəfdən uzadılır."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "x.grad yalnız requires_grad=True olan yarpaq tensorlar üçün doldurulur.",
        "answer": true,
        "explanation": "Aralıq tensorların qradiyenti lazım olsa, retain_grad() çağırılır."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "optimizer.zero_grad() unudulsa nə baş verir?",
        "options": [
          {
            "id": "a",
            "text": "Qradiyentlər iterasiyadan-iterasiyaya toplanır və addımlar səhv olur"
          },
          {
            "id": "b",
            "text": "Model öyrənmir"
          },
          {
            "id": "c",
            "text": "Xəta verilir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bəzən bu davranış qəsdən istifadə olunur (qradiyent toplama ilə böyük effektiv paket)."
      },
      {
        "id": "q5",
        "type": "multiple-choice",
        "prompt": "Təlim dövrünə hansılar aiddir?",
        "options": [
          {
            "id": "a",
            "text": "model(X_batch)"
          },
          {
            "id": "b",
            "text": "loss.backward()"
          },
          {
            "id": "c",
            "text": "optimizer.step()"
          },
          {
            "id": "d",
            "text": "torch.save()"
          }
        ],
        "correctOptionIds": [
          "a",
          "b",
          "c"
        ],
        "explanation": "torch.save təlimdən sonra və ya yoxlama nöqtələrində (checkpoint) istifadə olunur."
      },
      {
        "id": "q6",
        "type": "single-choice",
        "prompt": "PyTorch-da ardıcıl MLP 38.16, sklearn MLP isə 38.4 min AZN RMSE verdi. Nəticə:",
        "options": [
          {
            "id": "a",
            "text": "Eyni arxitektura təxminən eyni nəticə verir — kitabxana deyil, model vacibdir"
          },
          {
            "id": "b",
            "text": "PyTorch həmişə daha dəqiqdir"
          },
          {
            "id": "c",
            "text": "sklearn səhv işləyir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Fərq təsadüfi başlanğıc və optimizator detallarındandır."
      },
      {
        "id": "q7",
        "type": "single-choice",
        "prompt": "Şəkillər PyTorch-da adətən hansı formada saxlanılır?",
        "options": [
          {
            "id": "a",
            "text": "(N, C, H, W): nümunə, kanal, hündürlük, en"
          },
          {
            "id": "b",
            "text": "(H, W, C, N)"
          },
          {
            "id": "c",
            "text": "(N, H·W)"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Rəqəmlər üçün (N, 1, 8, 8). Tam bağlı qatdan əvvəl nn.Flatten() düzləşdirir."
      },
      {
        "id": "q8",
        "type": "true-false",
        "prompt": "Dropout təlim və test zamanı eyni cür işləyir.",
        "answer": false,
        "explanation": "Təlimdə neyronları təsadüfi söndürür, model.eval() rejimində isə söndürmür."
      },
      {
        "id": "q9",
        "type": "single-choice",
        "prompt": "Optuna sadə təsadüfi axtarışdan nə ilə üstündür?",
        "options": [
          {
            "id": "a",
            "text": "Əvvəlki sınaqlardan öyrənib perspektivli bölgələri daha çox yoxlayır və zəif sınaqları erkən dayandırır"
          },
          {
            "id": "b",
            "text": "Daha az kod tələb edir"
          },
          {
            "id": "c",
            "text": "GPU tələb etmir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "TPE alqoritmi və pruning sayəsində."
      },
      {
        "id": "q10",
        "type": "single-choice",
        "prompt": "torch.compile() nə edir?",
        "options": [
          {
            "id": "a",
            "text": "Modelin hesablama qrafını tutub optimallaşdırılmış kod yaradır"
          },
          {
            "id": "b",
            "text": "Modeli C++-a tərcümə edib saxlayır"
          },
          {
            "id": "c",
            "text": "Modeli kiçildir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "İlk çağırış yavaşdır (kompilyasiya), sonrakılar sürətli olur."
      }
    ]
  }
];
