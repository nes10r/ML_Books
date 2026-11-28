import type { z } from "zod";
import type { quizSchema } from "@/lib/schemas";

export const chapter15Quizzes: z.input<typeof quizSchema>[] = [
  {
    "id": "ch15.quiz.transformer",
    "title": "Bilik yoxlaması: Transformer",
    "description": "Diqqət və bloklar.",
    "chapterId": "ch15",
    "lessonId": "ch15.transformer",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Diqqətdə skalyar hasillər niyə √d_k-ya bölünür?",
        "options": [
          {
            "id": "a",
            "text": "Böyük ölçülərdə hasillər böyüyür, softmax doyur və qradiyentlər itir"
          },
          {
            "id": "b",
            "text": "Hesablamanı sürətləndirmək üçün"
          },
          {
            "id": "c",
            "text": "Mövqe məlumatı əlavə etmək üçün"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bölmə balların dispersiyasını təxminən 1-də saxlayır."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Səbəbli maska nə edir?",
        "options": [
          {
            "id": "a",
            "text": "Hər tokenin yalnız özünə və əvvəlki tokenlərə diqqət yetirməsinə imkan verir"
          },
          {
            "id": "b",
            "text": "Doldurma tokenlərini gizlədir"
          },
          {
            "id": "c",
            "text": "Təsadüfi tokenləri maskalayır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Maskalanmış ballar −∞ olur, softmax-dan sonra 0."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "Mövqe kodlaşdırması olmasa, transformer “it insanı dişlədi” ilə “insan iti dişlədi” cümlələrini ayırd edə bilməz.",
        "answer": true,
        "explanation": "Özünə diqqət tokenlərin sırasına görə dəyişməzdir."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Çoxbaşlı diqqətin faydası nədir?",
        "options": [
          {
            "id": "a",
            "text": "Hər baş fərqli əlaqə növünə (sintaksis, məna, məsafə) diqqət yetirə bilir"
          },
          {
            "id": "b",
            "text": "Parametrləri azaldır"
          },
          {
            "id": "c",
            "text": "Mövqe kodlaşdırmasını əvəz edir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Başların çıxışları birləşdirilib W_O ilə proyeksiya olunur."
      },
      {
        "id": "q5",
        "type": "single-choice",
        "prompt": "Orijinal transformerin kodlayıcı qatında parametrlərin çoxu harada idi?",
        "options": [
          {
            "id": "a",
            "text": "Tam bağlı qatda (FFN): 2.1 M / 3.15 M"
          },
          {
            "id": "b",
            "text": "Diqqətdə"
          },
          {
            "id": "c",
            "text": "LayerNorm-da"
          }
        ],
        "correctOptionId": "a",
        "explanation": "FFN d → 4d → d qatlarından ibarətdir."
      }
    ]
  },
  {
    "id": "ch15.quiz.translation",
    "title": "Bilik yoxlaması: Tərcümə transformeri",
    "description": "Maskalar və nəticə.",
    "chapterId": "ch15",
    "lessonId": "ch15.translation",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "nn.Transformer-də dekodlayıcıya hansı maskalar verilir?",
        "options": [
          {
            "id": "a",
            "text": "Səbəbli maska və hədəfin doldurma maskası; kodlayıcı çıxışı üçün mənbənin doldurma maskası"
          },
          {
            "id": "b",
            "text": "Heç bir maska"
          },
          {
            "id": "c",
            "text": "Yalnız səbəbli maska"
          }
        ],
        "correctOptionId": "a",
        "explanation": "memory_key_padding_mask çarpaz diqqətdə doldurma mövqelərini gizlədir."
      },
      {
        "id": "q2",
        "type": "true-false",
        "prompt": "Təlimdə dekodlayıcının bütün mövqeləri paralel hesablanır, proqnozda isə tokenlər bir-bir yaradılır.",
        "answer": true,
        "explanation": "Təlimdə müəllim məcburiyyəti + səbəbli maska; proqnozda hər yeni token girişə əlavə olunur."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "Yerləşdirmələr niyə √d-yə vurulur (orijinal transformerdə)?",
        "options": [
          {
            "id": "a",
            "text": "Mövqe kodları ilə müqayisədə yerləşdirmələrin miqyası çox kiçik olmasın deyə"
          },
          {
            "id": "b",
            "text": "Softmax üçün"
          },
          {
            "id": "c",
            "text": "Parametrləri azaltmaq üçün"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Sinusoidal kodlar ±1 aralığındadır."
      }
    ]
  },
  {
    "id": "ch15.quiz.encoder-only",
    "title": "Bilik yoxlaması: BERT",
    "description": "MLM və incə tənzimləmə.",
    "chapterId": "ch15",
    "lessonId": "ch15.encoder-only",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "BERT-in MLM tapşırığında seçilmiş tokenlərlə nə edilir?",
        "options": [
          {
            "id": "a",
            "text": "80% [MASK], 10% təsadüfi token, 10% dəyişməz"
          },
          {
            "id": "b",
            "text": "Hamısı [MASK]"
          },
          {
            "id": "c",
            "text": "Hamısı silinir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "[MASK] incə tənzimləmədə görünmədiyi üçün qarışıq strategiya istifadə olunur."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Mətn təsnifatı üçün BERT-in hansı çıxışı istifadə olunur?",
        "options": [
          {
            "id": "a",
            "text": "[CLS] tokeninin son vəziyyəti"
          },
          {
            "id": "b",
            "text": "Son tokenin vəziyyəti"
          },
          {
            "id": "c",
            "text": "Bütün tokenlərin cəmi"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Ortalama da işləyir, lakin [CLS] standartdır."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "BERT ikitərəflidir: hər token həm sol, həm sağ konteksti görür.",
        "answer": true,
        "explanation": "Ona görə mətn yaratmaq üçün deyil, anlamaq üçündür."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Kiçik BERT “qərar [MASK] dərinliyi …” cümləsində 0.68 ehtimalla “ağacı” proqnozlaşdırdı. Bu nə göstərir?",
        "options": [
          {
            "id": "a",
            "text": "Model maskanın hər iki tərəfindəki konteksti istifadə edir"
          },
          {
            "id": "b",
            "text": "Model cümləni əzbərləyib"
          },
          {
            "id": "c",
            "text": "Proqnoz təsadüfidir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "“qərar … dərinliyi” birləşməsi “ağacı”nı güclü göstərir."
      }
    ]
  },
  {
    "id": "ch15.quiz.decoder-only",
    "title": "Bilik yoxlaması: GPT və LLM-lər",
    "description": "Generasiya.",
    "chapterId": "ch15",
    "lessonId": "ch15.decoder-only",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "GPT-3 ilə məşhurlaşan “kontekstdə öyrənmə” nədir?",
        "options": [
          {
            "id": "a",
            "text": "Model çəkiləri dəyişmədən sorğudakı nümunələrdən yeni tapşırığı yerinə yetirir"
          },
          {
            "id": "b",
            "text": "Modelin kontekstdə yenidən öyrədilməsi"
          },
          {
            "id": "c",
            "text": "Uzun kontekstin sıxılması"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Zero-shot: yalnız təlimat; few-shot: bir neçə nümunə."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "top-p = 0.9 nə edir?",
        "options": [
          {
            "id": "a",
            "text": "Ehtimalların cəmi 0.9-a çatana qədər ən ehtimallı tokenlərdən nümunə götürür"
          },
          {
            "id": "b",
            "text": "Ən ehtimallı 9 token"
          },
          {
            "id": "c",
            "text": "Temperaturu 0.9 edir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Namizədlərin sayı paylanmanın formasına uyğunlaşır."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "Acgöz dekodlama yaradıcı mətn üçün çox vaxt təkrarçı nəticə verir.",
        "answer": true,
        "explanation": "Kiçik GPT-nin acgöz nəticəsində də təkrarlar görünür."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Kiçik GPT-də çıxış qatının çəkiləri token yerləşdirmələri ilə bölüşdürülüb. Bunun faydası:",
        "options": [
          {
            "id": "a",
            "text": "Parametrlər azalır və giriş/çıxış təsvirləri uyğunlaşır"
          },
          {
            "id": "b",
            "text": "Generasiya sürətlənir"
          },
          {
            "id": "c",
            "text": "Mövqe məlumatı əlavə olunur"
          }
        ],
        "correctOptionId": "a",
        "explanation": "GPT-2 və bir çox model bunu edir (weight tying)."
      }
    ]
  },
  {
    "id": "ch15.quiz.chatbots",
    "title": "Bilik yoxlaması: Çatbotlar",
    "description": "SFT, DPO, RAG.",
    "chapterId": "ch15",
    "lessonId": "ch15.chatbots",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "SFT zamanı itki hansı tokenlər üzrə hesablanır?",
        "options": [
          {
            "id": "a",
            "text": "Yalnız assistentin cavab tokenləri"
          },
          {
            "id": "b",
            "text": "Bütün tokenlər"
          },
          {
            "id": "c",
            "text": "Yalnız sorğu tokenləri"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Sorğu tokenlərinin etiketləri −100 ilə maskalanır."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "DPO RLHF-dən nə ilə fərqlənir?",
        "options": [
          {
            "id": "a",
            "text": "Mükafat modeli və gücləndirmə öyrənməsi olmadan, üstünlük cütləri üzərində birbaşa təsnifat itkisi ilə öyrədir"
          },
          {
            "id": "b",
            "text": "İnsan rəyindən istifadə etmir"
          },
          {
            "id": "c",
            "text": "Daha çox model tələb edir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "β istinad modelindən uzaqlaşmanı idarə edir."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "RAG halüsinasiyalarla mübarizəyə necə kömək edir?",
        "options": [
          {
            "id": "a",
            "text": "Cavabı tapılmış mənbə sənədlərinə əsaslandırır"
          },
          {
            "id": "b",
            "text": "Modeli böyüdür"
          },
          {
            "id": "c",
            "text": "Temperaturu sıfıra endirir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Model mənbələrə istinad da edə bilər."
      },
      {
        "id": "q4",
        "type": "true-false",
        "prompt": "Nümunədə söz səviyyəli TF-IDF Azərbaycan dilli sorğular üçün simvol n-qramlı TF-IDF-dən yaxşı işlədi.",
        "answer": false,
        "explanation": "Əksinə: şəkilçilər səbəbindən söz TF-IDF səhv abzaslar tapdı, simvol n-qramları isə düzgün."
      }
    ]
  },
  {
    "id": "ch15.quiz.final",
    "title": "Fəsil 15 — yekun test",
    "description": "Transformerlər, böyük dil modelləri və çatbotlar. Keçid balı: 70%.",
    "chapterId": "ch15",
    "passingScore": 0.7,
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Transformerin RNN-dən əsas üstünlükləri hansılardır?",
        "options": [
          {
            "id": "a",
            "text": "Paralel emal və uzaq tokenlər arasında birbaşa əlaqə"
          },
          {
            "id": "b",
            "text": "Daha az yaddaş"
          },
          {
            "id": "c",
            "text": "Mövqe məlumatına ehtiyac yoxdur"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Diqqətin hesablaması isə uzunluqla kvadratik artır."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Özünə diqqətdə sorğu (Q), açar (K) və qiymət (V) necə alınır?",
        "options": [
          {
            "id": "a",
            "text": "Eyni tokenlərin öyrənilən matrislərlə proyeksiyaları ilə"
          },
          {
            "id": "b",
            "text": "Təsadüfi seçilir"
          },
          {
            "id": "c",
            "text": "Mövqe kodlarından"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Çarpaz diqqətdə isə K və V kodlayıcıdan gəlir."
      },
      {
        "id": "q3",
        "type": "multiple-choice",
        "prompt": "Transformer blokunda hansılar var?",
        "options": [
          {
            "id": "a",
            "text": "Çoxbaşlı diqqət"
          },
          {
            "id": "b",
            "text": "Tam bağlı qat (FFN)"
          },
          {
            "id": "c",
            "text": "Qalıq bağlantıları və LayerNorm"
          },
          {
            "id": "d",
            "text": "Rekurrent hüceyrə"
          }
        ],
        "correctOptionIds": [
          "a",
          "b",
          "c"
        ],
        "explanation": "Rekurrensiya yoxdur."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "BERT və GPT-nin öncədən öyrətmə tapşırıqları:",
        "options": [
          {
            "id": "a",
            "text": "BERT — maskalanmış tokenləri bərpa etmək; GPT — növbəti tokeni proqnozlaşdırmaq"
          },
          {
            "id": "b",
            "text": "Hər ikisi — tərcümə"
          },
          {
            "id": "c",
            "text": "BERT — növbəti token; GPT — maska"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Ona görə BERT anlama, GPT generasiya üçündür."
      },
      {
        "id": "q5",
        "type": "true-false",
        "prompt": "Sinusoidal mövqe kodlarında iki mövqenin oxşarlığı yalnız onların arasındakı məsafədən asılıdır.",
        "answer": true,
        "explanation": "Skriptdə (10, 15) və (60, 65) eyni oxşarlıq verdi."
      },
      {
        "id": "q6",
        "type": "single-choice",
        "prompt": "Temperatur 1-dən böyük olduqda nə baş verir?",
        "options": [
          {
            "id": "a",
            "text": "Paylanma düzləşir, nadir tokenlərin ehtimalı artır"
          },
          {
            "id": "b",
            "text": "Model daha ehtiyatlı olur"
          },
          {
            "id": "c",
            "text": "Generasiya dayanır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Yaradıcılıq artır, lakin səhvlər də çoxalır."
      },
      {
        "id": "q7",
        "type": "single-choice",
        "prompt": "Baza dil modelini köməkçiyə çevirən mərhələlər hansı ardıcıllıqdadır?",
        "options": [
          {
            "id": "a",
            "text": "Öncədən öyrətmə → SFT → üstünlüklərə uyğunlaşdırma (RLHF/DPO)"
          },
          {
            "id": "b",
            "text": "SFT → öncədən öyrətmə"
          },
          {
            "id": "c",
            "text": "Yalnız RLHF"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bəzən əlavə mərhələlər də var (məs. təhlükəsizlik üzrə öyrətmə)."
      },
      {
        "id": "q8",
        "type": "single-choice",
        "prompt": "Çatbot sistemində MCP nə üçündür?",
        "options": [
          {
            "id": "a",
            "text": "Model tətbiqlərini alətlərə və məlumat mənbələrinə standart üsulla qoşmaq üçün"
          },
          {
            "id": "b",
            "text": "Modeli sıxmaq üçün"
          },
          {
            "id": "c",
            "text": "Tokenləşdirmə üçün"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bir dəfə yazılmış MCP serveri müxtəlif tətbiqlərdə istifadə olunur."
      },
      {
        "id": "q9",
        "type": "true-false",
        "prompt": "Hər model öz söhbət şablonu ilə istifadə olunmalıdır.",
        "answer": true,
        "explanation": "apply_chat_template modelin şablonunu avtomatik tətbiq edir."
      },
      {
        "id": "q10",
        "type": "single-choice",
        "prompt": "DPO təcrübəsində 100 addımdan sonra üstün cavabın ehtimalı 0.25-dən 0.88-ə qalxdı, istinaddan KL isə 0.92 oldu. β-nı artırmaq nəyə gətirər?",
        "options": [
          {
            "id": "a",
            "text": "Model eyni itki üçün daha az uzaqlaşar, çünki fərq daha güclü miqyaslanır"
          },
          {
            "id": "b",
            "text": "Heç nə dəyişməz"
          },
          {
            "id": "c",
            "text": "Model daha çox uzaqlaşar"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Böyük β ilə marja tez böyüyür və itki istinada yaxın vəziyyətdə azalır; kiçik β daha çox dəyişikliyə yol açır."
      }
    ]
  }
];
