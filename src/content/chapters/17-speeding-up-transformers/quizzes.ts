import type { z } from "zod";
import type { quizSchema } from "@/lib/schemas";

export const chapter17Quizzes: z.input<typeof quizSchema>[] = [
  {
    "id": "ch17.quiz.budget",
    "title": "Bilik yoxlaması: Büdcələr və formatlar",
    "description": "Yaddaş və dəqiqlik.",
    "chapterId": "ch17",
    "lessonId": "ch17.budget",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "7 milyard parametrli model bf16-da təxminən nə qədər yaddaş tutur (yalnız çəkilər)?",
        "options": [
          {
            "id": "a",
            "text": "~13 GB"
          },
          {
            "id": "b",
            "text": "~3 GB"
          },
          {
            "id": "c",
            "text": "~100 GB"
          }
        ],
        "correctOptionId": "a",
        "explanation": "7·10⁹ × 2 bayt ≈ 13 GiB."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Qarışıq dəqiqlikli Adam ilə təlimdə parametr başına təxminən neçə bayt lazımdır (aktivasiyalarsız)?",
        "options": [
          {
            "id": "a",
            "text": "16"
          },
          {
            "id": "b",
            "text": "2"
          },
          {
            "id": "c",
            "text": "4"
          }
        ],
        "correctOptionId": "a",
        "explanation": "bf16 çəkilər və qradiyentlər (2+2) + fp32 əsas çəkilər (4) + Adam-ın m və v-si (4+4)."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "fp16-da 70 000 ədədi necə saxlanılır?",
        "options": [
          {
            "id": "a",
            "text": "Sonsuzluq (daşma) — maksimum 65 504-dür"
          },
          {
            "id": "b",
            "text": "70 000"
          },
          {
            "id": "c",
            "text": "0"
          }
        ],
        "correctOptionId": "a",
        "explanation": "bf16-da isə 70 144 kimi saxlanılır: diapazon böyük, dəqiqlik aşağıdır."
      },
      {
        "id": "q4",
        "type": "true-false",
        "prompt": "bf16 ilə təlimdə adətən itkinin miqyaslanması lazım deyil.",
        "answer": true,
        "explanation": "bf16-nın diapazonu float32 ilə eynidir, kiçik qradiyentlər sıfıra düşmür."
      },
      {
        "id": "q5",
        "type": "single-choice",
        "prompt": "bf16 akkumulyatorunda 0.1-i 1000 dəfə toplamaq 32.0 verdi. Səbəb:",
        "options": [
          {
            "id": "a",
            "text": "Cəm böyüyəndə 0.1 qonşu təsvir olunan ədədlər arasındakı addımın yarısından kiçik olur və yuvarlaqlaşdırılıb itir"
          },
          {
            "id": "b",
            "text": "Daşma"
          },
          {
            "id": "c",
            "text": "Proqram səhvi"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Ona görə akkumulyasiya (məs. matris hasilində) yüksək dəqiqliklə aparılır."
      }
    ]
  },
  {
    "id": "ch17.quiz.quantization",
    "title": "Bilik yoxlaması: Kvantlaşdırma",
    "description": "int8 və int4.",
    "chapterId": "ch17",
    "lessonId": "ch17.quantization",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Absmax kvantlaşdırmada miqyas necə seçilir?",
        "options": [
          {
            "id": "a",
            "text": "Ən böyük mütləq qiymət / (2^(b−1) − 1)"
          },
          {
            "id": "b",
            "text": "Orta qiymət"
          },
          {
            "id": "c",
            "text": "Təsadüfi"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Qiymətlər bölünüb tam ədədə yuvarlaqlaşdırılır."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Bir aykırı qiymət bütöv matrisin int8 xətasını 0.010-dan 0.112-yə qaldırdı. Qruplarla kvantlaşdırma nə edir?",
        "options": [
          {
            "id": "a",
            "text": "Hər qrupa ayrı miqyas verir — aykırı qiymət yalnız öz qrupunu korlayır"
          },
          {
            "id": "b",
            "text": "Aykırı qiyməti silir"
          },
          {
            "id": "c",
            "text": "Bitləri artırır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Qruplarla xəta 0.007 oldu."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "MLP-nin çəkiləri 64-lük qruplarla 4 bitə kvantlaşdırıldıqda test dəqiqliyi demək olar ki, dəyişmədi.",
        "answer": true,
        "explanation": "0.982 → 0.980; 2 bitdə isə 0.889-a düşdü."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "QLoRA nədir?",
        "options": [
          {
            "id": "a",
            "text": "4 bitə kvantlaşdırılmış dondurulmuş model üzərində LoRA ilə incə tənzimləmə"
          },
          {
            "id": "b",
            "text": "Kvantlaşdırmanın tərsi"
          },
          {
            "id": "c",
            "text": "Distillyasiya növü"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Böyük modelləri bir GPU-da incə tənzimləməyə imkan verdi."
      }
    ]
  },
  {
    "id": "ch17.quiz.attention",
    "title": "Bilik yoxlaması: Səmərəli diqqət",
    "description": "KV-keş və FlashAttention.",
    "chapterId": "ch17",
    "lessonId": "ch17.attention",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "KV-keş nəyi yaddaşda saxlayır?",
        "options": [
          {
            "id": "a",
            "text": "Əvvəlki tokenlərin açar və qiymət vektorlarını"
          },
          {
            "id": "b",
            "text": "Bütün diqqət matrisini"
          },
          {
            "id": "c",
            "text": "Modelin çəkilərini"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Səbəbli maska sayəsində onlar dəyişmir."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "200 token generasiyasında diqqət skorlarının sayı keşsiz ~3.4 M, keşlə ~23 min oldu. Niyə?",
        "options": [
          {
            "id": "a",
            "text": "Keşlə hər addımda yalnız yeni sorğu köhnə açarlarla müqayisə olunur — kvadratik əvəzinə xətti"
          },
          {
            "id": "b",
            "text": "Keş modeli kiçildir"
          },
          {
            "id": "c",
            "text": "Təsadüfdür"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Hər iki üsul eyni tokenləri yaratdı."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "FlashAttention təxmini diqqətdir və nəticəni dəyişir.",
        "answer": false,
        "explanation": "Dəqiqdir: onlayn softmax ilə bloklarla hesablayır, nəticə eynidir (skriptdə yoxlanılıb)."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "GQA (8 K/V başı, 32 sorğu başı) KV-keşi MHA-ya nisbətən neçə dəfə azaldır?",
        "options": [
          {
            "id": "a",
            "text": "4"
          },
          {
            "id": "b",
            "text": "32"
          },
          {
            "id": "c",
            "text": "2"
          }
        ],
        "correctOptionId": "a",
        "explanation": "64 MB → 16 MB."
      }
    ]
  },
  {
    "id": "ch17.quiz.smaller",
    "title": "Bilik yoxlaması: Kiçik modellər",
    "description": "Distillyasiya, budama, LoRA.",
    "chapterId": "ch17",
    "lessonId": "ch17.smaller",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "LoRA-da hansı parametrlər öyrədilir?",
        "options": [
          {
            "id": "a",
            "text": "Yalnız kiçik A və B matrisləri; əsas çəkilər dondurulur"
          },
          {
            "id": "b",
            "text": "Bütün çəkilər"
          },
          {
            "id": "c",
            "text": "Yalnız sürüşmələr"
          }
        ],
        "correctOptionId": "a",
        "explanation": "B sıfırdan başlayır, ona görə başlanğıcda model dəyişmir."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Tələbə model 200 etiketlə distillyasiyadan fayda görmədi (0.891 → 0.824), müəllimin 898 etiketsiz şəkil üzrə proqnozları ilə isə 0.945 oldu. Nəticə:",
        "options": [
          {
            "id": "a",
            "text": "Distillyasiyanın əsas gücü müəllimin əlavə (etiketsiz) məlumat üzrə biliyini ötürməkdədir"
          },
          {
            "id": "b",
            "text": "Distillyasiya həmişə zərərlidir"
          },
          {
            "id": "c",
            "text": "Etiketlər lazım deyil"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Az məlumatda T və α-nın tənzimlənməsi də vacibdir."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "Yenidən öyrətmədən çəkilərin 50%-ni budamaq bu modelin dəqiqliyini demək olar ki, dəyişmədi.",
        "answer": true,
        "explanation": "0.971 → 0.972; 95%-də isə 0.485."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Tərsinə çevrilmiş şəkillərdə LoRA (r = 16) 0.781, tam incə tənzimləmə 0.976 verdi. Bunu necə şərh etmək olar?",
        "options": [
          {
            "id": "a",
            "text": "Tapşırıq çox fərqlidir; aşağı ranqlı düzəliş kifayət etmir — LoRA oxşar tapşırıqlarda daha effektivdir"
          },
          {
            "id": "b",
            "text": "LoRA işləmir"
          },
          {
            "id": "c",
            "text": "Tam incə tənzimləmə həmişə lazımdır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "r = 4-dən 16-ya keçid nəticəni 0.721-dən 0.781-ə qaldırdı."
      }
    ]
  },
  {
    "id": "ch17.quiz.scaling",
    "title": "Bilik yoxlaması: Miqyaslanma və xidmət",
    "description": "Paralellik və spekulyativ dekodlama.",
    "chapterId": "ch17",
    "lessonId": "ch17.scaling",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Qradiyentlərin toplanması nə üçündür?",
        "options": [
          {
            "id": "a",
            "text": "Yaddaşa sığmayan böyük effektiv paket ölçüsü almaq üçün"
          },
          {
            "id": "b",
            "text": "Təlimi sürətləndirmək üçün"
          },
          {
            "id": "c",
            "text": "Modeli kiçiltmək üçün"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bir neçə kiçik paketin qradiyentləri toplanıb sonra bir addım atılır."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "FSDP/ZeRO nə edir?",
        "options": [
          {
            "id": "a",
            "text": "Parametrləri, qradiyentləri və optimizator vəziyyətini GPU-lar arasında parçalayır"
          },
          {
            "id": "b",
            "text": "Modeli kvantlaşdırır"
          },
          {
            "id": "c",
            "text": "Paketləri birləşdirir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Hər GPU modelin yalnız bir hissəsini saxlayır."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "Spekulyativ dekodlama böyük modelin çıxış paylanmasını dəyişir.",
        "answer": false,
        "explanation": "Qəbul/rədd qaydası paylanmanı dəqiq saxlayır — skriptdə empirik fərq 0.012 idi."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "k = 4 qaralama tokeni ilə böyük modelin bir çağırışına orta hesabla 4.01 token düşdü. Sürətlənmə nədən asılıdır?",
        "options": [
          {
            "id": "a",
            "text": "Qaralama modelinin böyük modelə nə qədər oxşadığından (qəbul nisbətindən)"
          },
          {
            "id": "b",
            "text": "Yalnız k-dan"
          },
          {
            "id": "c",
            "text": "Paket ölçüsündən"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Oxşar olmayan qaralama tez-tez rədd olunur."
      }
    ]
  },
  {
    "id": "ch17.quiz.final",
    "title": "Fəsil 17 — yekun test",
    "description": "Transformerlərin sürətləndirilməsi. Keçid balı: 70%.",
    "chapterId": "ch17",
    "passingScore": 0.7,
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Generasiya (dekodlama) mərhələsində GPU adətən nə ilə məhdudlaşır?",
        "options": [
          {
            "id": "a",
            "text": "Yaddaş ötürmə sürəti — hər token üçün bütün çəkilər oxunur"
          },
          {
            "id": "b",
            "text": "Hesablama gücü"
          },
          {
            "id": "c",
            "text": "Disk sürəti"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Ona görə kvantlaşdırma və paketləmə dekodlamanı xüsusilə sürətləndirir."
      },
      {
        "id": "q2",
        "type": "multiple-choice",
        "prompt": "Hansılar yaddaşa qənaət edir?",
        "options": [
          {
            "id": "a",
            "text": "Kvantlaşdırma"
          },
          {
            "id": "b",
            "text": "Qradiyent nəzarət nöqtələri"
          },
          {
            "id": "c",
            "text": "GQA (KV-keş üçün)"
          },
          {
            "id": "d",
            "text": "Daha böyük paket ölçüsü"
          }
        ],
        "correctOptionIds": [
          "a",
          "b",
          "c"
        ],
        "explanation": "Böyük paket isə əksinə daha çox aktivasiya yaddaşı tələb edir."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "fp16-ın bf16-dan üstünlüyü:",
        "options": [
          {
            "id": "a",
            "text": "Daha çox mantissa biti — daha yüksək dəqiqlik"
          },
          {
            "id": "b",
            "text": "Daha geniş diapazon"
          },
          {
            "id": "c",
            "text": "Daha az yaddaş"
          }
        ],
        "correctOptionId": "a",
        "explanation": "bf16-nın üstünlüyü isə diapazondur."
      },
      {
        "id": "q4",
        "type": "true-false",
        "prompt": "PyTorch-un dinamik int8 kvantlaşdırması MLP faylını təxminən 4 dəfə kiçiltdi, dəqiqlik dəyişmədi.",
        "answer": true,
        "explanation": "1179 KB → 302 KB, test 0.982."
      },
      {
        "id": "q5",
        "type": "single-choice",
        "prompt": "FlashAttention-ın sürət mənbəyi:",
        "options": [
          {
            "id": "a",
            "text": "Tam diqqət matrisini GPU-nun yavaş yaddaşına yazmadan, sürətli yaddaşda bloklarla hesablamaq"
          },
          {
            "id": "b",
            "text": "Daha az qat"
          },
          {
            "id": "c",
            "text": "Təxmini hesablama"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Onlayn softmax bloklar arasında düzgün normallaşdırmanı təmin edir."
      },
      {
        "id": "q6",
        "type": "single-choice",
        "prompt": "7B modelin (32 qat, d = 4096) 4096 tokenlik KV-keşi bf16-da təxminən nə qədərdir?",
        "options": [
          {
            "id": "a",
            "text": "~2 GB"
          },
          {
            "id": "b",
            "text": "~20 MB"
          },
          {
            "id": "c",
            "text": "~200 GB"
          }
        ],
        "correctOptionId": "a",
        "explanation": "2 (K, V) × 32 × 4096 × 4096 × 2 bayt."
      },
      {
        "id": "q7",
        "type": "single-choice",
        "prompt": "LoRA-nın əsas praktik üstünlüyü:",
        "options": [
          {
            "id": "a",
            "text": "Hər tapşırıq üçün yalnız kiçik adapter saxlanılır, əsas model bölüşdürülür"
          },
          {
            "id": "b",
            "text": "Modeli sürətləndirir"
          },
          {
            "id": "c",
            "text": "Təlim məlumatı lazım deyil"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Adapterlər proqnozdan əvvəl əsas çəkilərə birləşdirilə də bilər."
      },
      {
        "id": "q8",
        "type": "true-false",
        "prompt": "Budamadan sonra yenidən öyrətmə (fine-tuning) adətən itirilmiş dəqiqliyin bir hissəsini bərpa edir.",
        "answer": true,
        "explanation": "Skriptdə yenidən öyrətmə edilmədi — 80% budamada 0.887 qaldı."
      },
      {
        "id": "q9",
        "type": "single-choice",
        "prompt": "Məlumat paralelliyində hər GPU nə edir?",
        "options": [
          {
            "id": "a",
            "text": "Modelin tam surəti ilə məlumatın öz hissəsini emal edir, qradiyentlər ortalanır"
          },
          {
            "id": "b",
            "text": "Modelin bir qatını saxlayır"
          },
          {
            "id": "c",
            "text": "Yalnız proqnoz verir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "PyTorch-da DistributedDataParallel."
      },
      {
        "id": "q10",
        "type": "single-choice",
        "prompt": "Fasiləsiz paketləmə (continuous batching) nəyi yaxşılaşdırır?",
        "options": [
          {
            "id": "a",
            "text": "Bitən sorğuların yerinə dərhal yenilərini əlavə edərək GPU-nun boş qalmasının qarşısını alır"
          },
          {
            "id": "b",
            "text": "Modelin dəqiqliyini"
          },
          {
            "id": "c",
            "text": "Təlim sürətini"
          }
        ],
        "correctOptionId": "a",
        "explanation": "vLLM kimi xidmət mühərrikləri bunu PagedAttention ilə birləşdirir."
      }
    ]
  }
];
