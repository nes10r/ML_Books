import type { z } from "zod";
import type { quizSchema } from "@/lib/schemas";

export const chapter14Quizzes: z.input<typeof quizSchema>[] = [
  {
    "id": "ch14.quiz.char-rnn",
    "title": "Bilik yoxlaması: Dil modeli",
    "description": "Char-RNN və generasiya.",
    "chapterId": "ch14",
    "lessonId": "ch14.char-rnn",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Char-RNN-in təlim nümunəsində hədəf nədir?",
        "options": [
          {
            "id": "a",
            "text": "Giriş ardıcıllığının bir simvol sağa sürüşdürülmüş surəti"
          },
          {
            "id": "b",
            "text": "Ardıcıllığın sinfi"
          },
          {
            "id": "c",
            "text": "Növbəti söz"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Hər mövqedə model növbəti simvolu proqnozlaşdırır."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Temperatur 0.2-dən 1.5-ə qaldırıldıqda mətn necə dəyişdi?",
        "options": [
          {
            "id": "a",
            "text": "Daha müxtəlif, lakin daha çox səhv və mənasız hissə"
          },
          {
            "id": "b",
            "text": "Daha təkrarçı"
          },
          {
            "id": "c",
            "text": "Dəyişmədi"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Böyük T paylanmanı düzləşdirir, kiçik T ən ehtimallı simvolları seçir."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "Modelin validasiya çaşqınlığı 4.76, simvol tezliklərinə görə model isə 26.8 verdi. Bu nə deməkdir?",
        "options": [
          {
            "id": "a",
            "text": "Model orta hesabla ~5 variant arasında tərəddüd edir — kontekstdən çox şey öyrənib"
          },
          {
            "id": "b",
            "text": "Model 4.76% dəqiqdir"
          },
          {
            "id": "c",
            "text": "Model pisdir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Çaşqınlıq = exp(çarpaz entropiya)."
      },
      {
        "id": "q4",
        "type": "true-false",
        "prompt": "nn.Embedding one-hot vektorun tam bağlı qata vurulmasının səmərəli ekvivalentidir.",
        "answer": true,
        "explanation": "Cədvəldən uyğun sətri götürmək eyni nəticəni verir."
      }
    ]
  },
  {
    "id": "ch14.quiz.tokenization",
    "title": "Bilik yoxlaması: Tokenləşdirmə",
    "description": "Səviyyələr və BPE.",
    "chapterId": "ch14",
    "lessonId": "ch14.tokenization",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Söz səviyyəli tokenləşdirmənin əsas problemi nədir (nümunədə validasiya sözlərinin 18.8%-i)?",
        "options": [
          {
            "id": "a",
            "text": "Lüğətdə olmayan (OOV) sözlər"
          },
          {
            "id": "b",
            "text": "Ardıcıllıqlar çox uzundur"
          },
          {
            "id": "c",
            "text": "Lüğət çox kiçikdir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Azərbaycan dili kimi iltisaqi dillərdə şəkilçilər sayəsində söz formaları çox olur."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "BPE hər addımda nə edir?",
        "options": [
          {
            "id": "a",
            "text": "Ən tez-tez rast gəlinən qonşu token cütünü yeni tokenə birləşdirir"
          },
          {
            "id": "b",
            "text": "Ən nadir sözü silir"
          },
          {
            "id": "c",
            "text": "Sözləri əlifba sırası ilə düzür"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Birləşmələr öyrənildiyi sıra ilə yeni mətnə tətbiq olunur."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "BPE ilə korpusda heç vaxt görünməmiş söz də kodlaşdırıla bilir.",
        "answer": true,
        "explanation": "Söz tanış hissələrə, ən pis halda simvollara bölünür (məs. “transformerlərdən” → ▁t ra n s f or m er lər dən)."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Simvollar əvəzinə BPE tokenləri ardıcıllığı 2.7 dəfə qısaltdı. Bunun faydası:",
        "options": [
          {
            "id": "a",
            "text": "Model daha uzun konteksti daha az addımla görür"
          },
          {
            "id": "b",
            "text": "Lüğət kiçilir"
          },
          {
            "id": "c",
            "text": "Təlim lazım olmur"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bunun qarşılığında lüğət böyüyür (44 → 644 token)."
      }
    ]
  },
  {
    "id": "ch14.quiz.sentiment",
    "title": "Bilik yoxlaması: Sentiment analizi",
    "description": "Doldurma və ikitərəfli RNN.",
    "chapterId": "ch14",
    "lessonId": "ch14.sentiment",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Söz çantası modeli niyə yalnız 0.533 dəqiqlik verdi?",
        "options": [
          {
            "id": "a",
            "text": "Söz sırasını görmür: “pis deyildi” ilə “deyildi … pis” eyni görünür"
          },
          {
            "id": "b",
            "text": "Lüğət kiçikdir"
          },
          {
            "id": "c",
            "text": "Məlumat azdır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "İnkar və “amma” sözlərin sırasından asılıdır."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "pack_padded_sequence nəyə lazımdır?",
        "options": [
          {
            "id": "a",
            "text": "RNN-in doldurma tokenlərini emal etməməsi və hər nümunənin son həqiqi addımının vəziyyətini qaytarması üçün"
          },
          {
            "id": "b",
            "text": "Mətni qısaltmaq üçün"
          },
          {
            "id": "c",
            "text": "Lüğəti yaratmaq üçün"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Alternativ: maska ilə son həqiqi mövqeyi götürmək."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "İkitərəfli RNN hər mövqedə həm əvvəlki, həm sonrakı sözləri nəzərə alır.",
        "answer": true,
        "explanation": "İki RNN: biri soldan sağa, digəri sağdan sola; çıxışlar birləşdirilir."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Bu sintetik məlumatda birtərəfli və ikitərəfli GRU hər ikisi 1.000 verdi. Nəticə:",
        "options": [
          {
            "id": "a",
            "text": "Tapşırıq birtərəfli model üçün də kifayət qədər sadədir; ikitərəfli model real, mürəkkəb mətnlərdə daha faydalıdır"
          },
          {
            "id": "b",
            "text": "İkitərəfli RNN faydasızdır"
          },
          {
            "id": "c",
            "text": "Test dəsti səhvdir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "İkitərəfli model iki dəfə çox parametrlidir (39 074 vs 20 130)."
      }
    ]
  },
  {
    "id": "ch14.quiz.encoder-decoder",
    "title": "Bilik yoxlaması: Kodlayıcı–dekodlayıcı",
    "description": "Təlim və dekodlama.",
    "chapterId": "ch14",
    "lessonId": "ch14.encoder-decoder",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Müəllim məcburiyyəti nədir?",
        "options": [
          {
            "id": "a",
            "text": "Təlimdə dekodlayıcıya öz proqnozu deyil, həqiqi əvvəlki token verilir"
          },
          {
            "id": "b",
            "text": "Müəllimin modeli yoxlaması"
          },
          {
            "id": "c",
            "text": "Öyrənmə sürətinin azaldılması"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Təlim sürətli və sabit olur, lakin proqnoz zamanı model öz səhvləri ilə qarşılaşır (exposure bias)."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Acgöz dekodlama niyə ən ehtimallı cümləni tapmaya bilər?",
        "options": [
          {
            "id": "a",
            "text": "Hər addımda yerli ən yaxşı seçimi edir və geri qayıtmır"
          },
          {
            "id": "b",
            "text": "Çox yavaşdır"
          },
          {
            "id": "c",
            "text": "Ehtimalları hesablamır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Demoda “gözəl” (0.5) seçimindən sonra bütöv cümlənin ehtimalı cəmi 0.102 oldu, ən yaxşı cümlə isə 0.288-dir."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "Şüa axtarışı həmişə dəqiqliyi yaxşılaşdırır.",
        "answer": false,
        "explanation": "Tarix modelində fərq yox idi (0.357 vs 0.357): model əmin olanda acgöz seçim artıq ən yaxşıdır."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Diqqətsiz modeldə bütün giriş cümləsi hansı formada dekodlayıcıya ötürülür?",
        "options": [
          {
            "id": "a",
            "text": "Kodlayıcının son gizli vəziyyəti — tək vektor"
          },
          {
            "id": "b",
            "text": "Bütün addımların çıxışları"
          },
          {
            "id": "c",
            "text": "One-hot vektorlar"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bu, darboğazdır: uzun cümlələrdə məlumat itir."
      }
    ]
  },
  {
    "id": "ch14.quiz.attention",
    "title": "Bilik yoxlaması: Diqqət mexanizmi",
    "description": "Çəkilər və kontekst.",
    "chapterId": "ch14",
    "lessonId": "ch14.attention",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Diqqət mexanizmində kontekst vektoru necə hesablanır?",
        "options": [
          {
            "id": "a",
            "text": "Kodlayıcı çıxışlarının diqqət çəkiləri ilə çəkili ortası"
          },
          {
            "id": "b",
            "text": "Son kodlayıcı vəziyyəti"
          },
          {
            "id": "c",
            "text": "Girişin ortası"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Çəkilər softmax ilə alınır, cəmi 1-dir."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Diqqətli model 1.000, eyni ölçüdə diqqətsiz model 0.362, daha böyük diqqətsiz model 0.954 verdi. Düzgün nəticə hansıdır?",
        "options": [
          {
            "id": "a",
            "text": "Diqqət darboğazı aradan qaldırır və daha az parametrlə daha yaxşı nəticə verir"
          },
          {
            "id": "b",
            "text": "Fərq yalnız parametr sayındandır"
          },
          {
            "id": "c",
            "text": "Diqqətsiz model daha yaxşıdır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Diqqətli modelin 259 min, böyük diqqətsiz modelin 285 min parametri var."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "Luong diqqəti balları dekodlayıcının cari çıxışı ilə kodlayıcı çıxışlarının (çəkili) skalyar hasili ilə hesablayır.",
        "answer": true,
        "explanation": "Bahdanau isə kiçik tam bağlı şəbəkə (additiv bal) istifadə edir."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Diqqət matrisində “3” rəqəmi (ay) ən çox “mart” sözünə baxır. Bu nəyi göstərir?",
        "options": [
          {
            "id": "a",
            "text": "Model girişlə çıxış arasındakı uyğunluğu özü öyrənib"
          },
          {
            "id": "b",
            "text": "Model səhv işləyir"
          },
          {
            "id": "c",
            "text": "Diqqət təsadüfidir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Heç kim modelə “ay adı → ay rəqəmi” demədi."
      }
    ]
  },
  {
    "id": "ch14.quiz.final",
    "title": "Fəsil 14 — yekun test",
    "description": "RNN-lər və diqqət mexanizmi ilə NLP. Keçid balı: 70%.",
    "chapterId": "ch14",
    "passingScore": 0.7,
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Dil modeli nə proqnozlaşdırır?",
        "options": [
          {
            "id": "a",
            "text": "Növbəti tokenin ehtimal paylanmasını"
          },
          {
            "id": "b",
            "text": "Mətnin sinfini"
          },
          {
            "id": "c",
            "text": "Mətnin uzunluğunu"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bu paylanmadan nümunə götürərək mətn yaradılır."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Mətn generasiyasında temperatur 0-a yaxın olduqda nə baş verir?",
        "options": [
          {
            "id": "a",
            "text": "Model demək olar ki, həmişə ən ehtimallı tokeni seçir (təkrarçı, proqnozlaşdırıla bilən mətn)"
          },
          {
            "id": "b",
            "text": "Mətn tamamilə təsadüfi olur"
          },
          {
            "id": "c",
            "text": "Generasiya dayanır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "T → 0 acgöz seçimə yaxınlaşır."
      },
      {
        "id": "q3",
        "type": "multiple-choice",
        "prompt": "BPE-nin üstünlükləri hansılardır?",
        "options": [
          {
            "id": "a",
            "text": "Lüğət ölçüsü idarə olunur"
          },
          {
            "id": "b",
            "text": "Naməlum söz problemi yoxdur"
          },
          {
            "id": "c",
            "text": "Tez-tez rast gəlinən sözlər tək tokendir"
          },
          {
            "id": "d",
            "text": "Tokenləşdirmə dildən asılı olaraq əl ilə yazılmalıdır"
          }
        ],
        "correctOptionIds": [
          "a",
          "b",
          "c"
        ],
        "explanation": "Alt-söz tokenləşdirməsi bugünkü dil modellərinin standartıdır."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Paketdə fərqli uzunluqlu cümlələr olduqda nə edilir?",
        "options": [
          {
            "id": "a",
            "text": "Doldurma tokenləri əlavə olunur və maska/paketləmə ilə onlar nəzərə alınmır"
          },
          {
            "id": "b",
            "text": "Uzun cümlələr atılır"
          },
          {
            "id": "c",
            "text": "Hamısı birləşdirilir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Doldurma tokenləri itkiyə və diqqətə təsir etməməlidir."
      },
      {
        "id": "q5",
        "type": "true-false",
        "prompt": "Ardıcıllıqdan-vektora təsnifatda (sentiment) yalnız son addımın vəziyyəti istifadə olunur.",
        "answer": true,
        "explanation": "Və ya bütün addımların ortası/maksimumu; ikitərəfli modeldə hər iki istiqamətin son vəziyyətləri."
      },
      {
        "id": "q6",
        "type": "single-choice",
        "prompt": "Kodlayıcı–dekodlayıcıda dekodlayıcının birinci girişi nədir?",
        "options": [
          {
            "id": "a",
            "text": "Xüsusi başlanğıc tokeni (⟨sos⟩)"
          },
          {
            "id": "b",
            "text": "Hədəfin son simvolu"
          },
          {
            "id": "c",
            "text": "Təsadüfi token"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Generasiya ⟨eos⟩ tokeni çıxana qədər davam edir."
      },
      {
        "id": "q7",
        "type": "single-choice",
        "prompt": "Şüa axtarışında k = 1 nəyə bərabərdir?",
        "options": [
          {
            "id": "a",
            "text": "Acgöz dekodlamaya"
          },
          {
            "id": "b",
            "text": "Bütün variantların yoxlanmasına"
          },
          {
            "id": "c",
            "text": "Təsadüfi nümunə götürməyə"
          }
        ],
        "correctOptionId": "a",
        "explanation": "k böyüdükcə axtarış daha geniş, lakin daha bahalı olur."
      },
      {
        "id": "q8",
        "type": "single-choice",
        "prompt": "Diqqət mexanizminin əsas ideyası:",
        "options": [
          {
            "id": "a",
            "text": "Hər çıxış addımında girişin bütün mövqelərinə baxıb lazımi hissələrə daha çox çəki vermək"
          },
          {
            "id": "b",
            "text": "Girişi qısaltmaq"
          },
          {
            "id": "c",
            "text": "Daha çox qat əlavə etmək"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Diqqət çəkiləri modelin davranışını təfsir etməyə də imkan verir."
      },
      {
        "id": "q9",
        "type": "true-false",
        "prompt": "Diqqət mexanizmi rekurrent şəbəkələrsiz də istifadə oluna bilər.",
        "answer": true,
        "explanation": "Transformer məhz belədir (Fəsil 15)."
      },
      {
        "id": "q10",
        "type": "single-choice",
        "prompt": "Char-RNN təlimində validasiya itkisi müəyyən addımdan sonra artmağa başladı. Düzgün yanaşma:",
        "options": [
          {
            "id": "a",
            "text": "Ən yaxşı validasiya nəticəli yoxlama nöqtəsini saxlamaq (erkən dayandırma) və dropout əlavə etmək"
          },
          {
            "id": "b",
            "text": "Daha uzun öyrətmək"
          },
          {
            "id": "c",
            "text": "Validasiyanı atmaq"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Skript hər 250 addımda yoxlayıb ən yaxşı çəkiləri bərpa edir."
      }
    ]
  }
];
