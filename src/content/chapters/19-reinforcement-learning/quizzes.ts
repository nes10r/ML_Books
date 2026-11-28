import type { z } from "zod";
import type { quizSchema } from "@/lib/schemas";

export const chapter19Quizzes: z.input<typeof quizSchema>[] = [
  {
    "id": "ch19.quiz.intro",
    "title": "Bilik yoxlaması: Gücləndirməli öyrənməyə giriş",
    "description": "Agent, mükafat, qaytarım.",
    "chapterId": "ch19",
    "lessonId": "ch19.intro",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Gücləndirməli öyrənmə nəzarətli öyrənmədən nə ilə fərqlənir?",
        "options": [
          {
            "id": "a",
            "text": "Düzgün cavablar verilmir; agent hərəkətlərinin nəticəsi olan mükafatlardan öyrənir"
          },
          {
            "id": "b",
            "text": "Məlumat etiketlidir"
          },
          {
            "id": "c",
            "text": "Model yoxdur"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Mükafat gecikə bilər və hansı hərəkətin “xidməti” olduğu məlum deyil."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Endirim əmsalı γ = 0 olduqda agent:",
        "options": [
          {
            "id": "a",
            "text": "Yalnız dərhal gələn mükafatı nəzərə alır"
          },
          {
            "id": "b",
            "text": "Bütün gələcək mükafatları bərabər sayır"
          },
          {
            "id": "c",
            "text": "Heç bir mükafatı nəzərə almır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "γ 1-ə yaxınlaşdıqca agent uzaqgörən olur."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "Qaytarımı sondan əvvələ G_t = r_{t+1} + γ·G_{t+1} rekursiyası ilə hesablamaq olar.",
        "answer": true,
        "explanation": "Skriptdəki discounted() funksiyası məhz belə işləyir."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "CartPole-da “θ + 0.5·θ̇” qaydası 500, yalnız θ-ya baxan qayda isə orta hesabla 43 addım dayandı. Səbəb?",
        "options": [
          {
            "id": "a",
            "text": "Bucaq sürəti dirəyin hara getdiyini göstərir; onu nəzərə almayan qayda gec reaksiya verir və dirək salınır"
          },
          {
            "id": "b",
            "text": "Təsadüf"
          },
          {
            "id": "c",
            "text": "İkinci qayda daha çox parametrə malikdir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Yaxşı siyasət üçün düzgün əlamətlər həlledicidir."
      }
    ]
  },
  {
    "id": "ch19.quiz.pg",
    "title": "Bilik yoxlaması: Siyasət qradiyentləri",
    "description": "REINFORCE.",
    "chapterId": "ch19",
    "lessonId": "ch19.pg",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Siyasət qradiyenti nə edir?",
        "options": [
          {
            "id": "a",
            "text": "Yüksək qaytarım gətirən hərəkətlərin ehtimalını artırır, aşağı qaytarımlılarınkını azaldır"
          },
          {
            "id": "b",
            "text": "Q-cədvəlini doldurur"
          },
          {
            "id": "c",
            "text": "Mühiti diferensiallayır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "∇J = E[Σ ∇log π(a|s)·G]."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "REINFORCE-da qaytarımları niyə normallaşdırırıq?",
        "options": [
          {
            "id": "a",
            "text": "Dispersiyanı azaltmaq üçün: ortadan yaxşı hərəkətlər gücləndirilir, pislər zəiflədilir"
          },
          {
            "id": "b",
            "text": "Mükafatları müsbət etmək üçün"
          },
          {
            "id": "c",
            "text": "Epizodları qısaltmaq üçün"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bu, ən sadə baza xəttidir."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "REINFORCE siyasətə bağlı (on-policy) alqoritmdir: köhnə siyasətlə toplanmış epizodlar yeniləmədən sonra atılır.",
        "answer": true,
        "explanation": "Ona görə o, çoxlu epizod tələb edir."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Siyasət qradiyenti üçün mühitin diferensiallanan olması lazımdırmı?",
        "options": [
          {
            "id": "a",
            "text": "Xeyr — yalnız siyasətin log-ehtimalının qradiyenti lazımdır"
          },
          {
            "id": "b",
            "text": "Bəli, həmişə"
          },
          {
            "id": "c",
            "text": "Yalnız diskret hərəkətlərdə"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Log-ehtimal hiyləsi mühiti “qara qutu” kimi saxlayır."
      }
    ]
  },
  {
    "id": "ch19.quiz.mdp",
    "title": "Bilik yoxlaması: MDP və Q-öyrənmə",
    "description": "Bellman, Q-öyrənmə, kəşfiyyat.",
    "chapterId": "ch19",
    "lessonId": "ch19.mdp",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Markov xüsusiyyəti nədir?",
        "options": [
          {
            "id": "a",
            "text": "Növbəti vəziyyət yalnız indiki vəziyyətdən və hərəkətdən asılıdır"
          },
          {
            "id": "b",
            "text": "Mükafat həmişə müsbətdir"
          },
          {
            "id": "c",
            "text": "Keçidlər deterministikdir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bir kadrlıq Atari ekranı bu xüsusiyyəti ödəmir."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Q-öyrənmənin yeniləməsində hədəf nədir?",
        "options": [
          {
            "id": "a",
            "text": "r + γ·max Q(s′, a′)"
          },
          {
            "id": "b",
            "text": "Epizodun tam qaytarımı"
          },
          {
            "id": "c",
            "text": "Həmişə 1"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bu, zaman fərqi (TD) hədəfidir."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "Q-öyrənmə siyasətdən kənar alqoritmdir: agent kəşfiyyat edərkən də optimal siyasətin Q-dəyərlərini öyrənə bilir.",
        "answer": true,
        "explanation": "Hədəfdə real hərəkət deyil, maksimum götürülür."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Buzlu göldə ε = 0 ilə Q-öyrənmə nə verdi?",
        "options": [
          {
            "id": "a",
            "text": "Hədəfə heç vaxt çatmadı: kəşfiyyat olmadan mükafat tapılmır"
          },
          {
            "id": "b",
            "text": "Optimal siyasəti tapdı"
          },
          {
            "id": "c",
            "text": "Ən yüksək qaytarımı"
          }
        ],
        "correctOptionId": "a",
        "explanation": "ε = 0.1 ilə isə qaytarım optimala bərabər oldu (0.525 vs 0.526)."
      },
      {
        "id": "q5",
        "type": "single-choice",
        "prompt": "UCB az sınanmış hərəkətlərə nə edir?",
        "options": [
          {
            "id": "a",
            "text": "Qeyri-müəyyənlik bonusu c·√(ln t / n) əlavə edir"
          },
          {
            "id": "b",
            "text": "Onları qadağan edir"
          },
          {
            "id": "c",
            "text": "Təsadüfi mükafat verir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "n kiçik olduqca bonus böyükdür."
      }
    ]
  },
  {
    "id": "ch19.quiz.dqn",
    "title": "Bilik yoxlaması: Dərin Q-öyrənmə",
    "description": "DQN və təkmilləşdirmələr.",
    "chapterId": "ch19",
    "lessonId": "ch19.dqn",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Təcrübə təkrarı buferi nə üçündür?",
        "options": [
          {
            "id": "a",
            "text": "Ardıcıl nümunələrin korrelyasiyasını azaltmaq və təcrübədən təkrar istifadə etmək üçün"
          },
          {
            "id": "b",
            "text": "Modeli kiçiltmək üçün"
          },
          {
            "id": "c",
            "text": "Mükafatı artırmaq üçün"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Mini-paketlər buferdən təsadüfi seçilir."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Hədəf şəbəkə hansı problemi həll edir?",
        "options": [
          {
            "id": "a",
            "text": "TD hədəfinin hər addımda dəyişməsini — şəbəkənin “öz quyruğunu qovmasını”"
          },
          {
            "id": "b",
            "text": "Kəşfiyyatın azlığını"
          },
          {
            "id": "c",
            "text": "Böyük hərəkət fəzasını"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Surət yalnız hər N addımda yenilənir."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "Double DQN Q-dəyərlərin sistematik şişirdilməsini azaldır.",
        "answer": true,
        "explanation": "Hərəkət əsas şəbəkə ilə seçilir, hədəf şəbəkə ilə qiymətləndirilir."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Niyə DQN birbaşa kəsilməz hərəkətlər (məs. robot oynağının bucağı) üçün uyğun deyil?",
        "options": [
          {
            "id": "a",
            "text": "max_a Q(s, a) sonsuz hərəkətlər üzrə hesablanmalıdır"
          },
          {
            "id": "b",
            "text": "Neyron şəbəkə kəsilməz ədədləri qəbul etmir"
          },
          {
            "id": "c",
            "text": "Bufer dolur"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bunun üçün DDPG, TD3, SAC kimi aktyor–tənqidçi üsulları var."
      }
    ]
  },
  {
    "id": "ch19.quiz.ac",
    "title": "Bilik yoxlaması: Aktyor–tənqidçi və PPO",
    "description": "Üstünlük, PPO, RLHF.",
    "chapterId": "ch19",
    "lessonId": "ch19.ac",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Aktyor–tənqidçidə tənqidçi nə öyrənir?",
        "options": [
          {
            "id": "a",
            "text": "Vəziyyətin dəyərini V(s)"
          },
          {
            "id": "b",
            "text": "Hərəkətlərin ehtimallarını"
          },
          {
            "id": "c",
            "text": "Mühitin modelini"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Aktyor isə siyasətdir."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Üstünlük A(s, a) nəyi ölçür?",
        "options": [
          {
            "id": "a",
            "text": "Hərəkətin həmin vəziyyətdəki orta davranışdan nə qədər yaxşı olduğunu"
          },
          {
            "id": "b",
            "text": "Epizodun uzunluğunu"
          },
          {
            "id": "c",
            "text": "Siyasətin entropiyasını"
          }
        ],
        "correctOptionId": "a",
        "explanation": "A = Q − V."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "PPO-nun kəsilmiş (clipped) məqsəd funksiyası nəyə xidmət edir?",
        "options": [
          {
            "id": "a",
            "text": "Siyasətin bir yeniləmədə köhnəsindən çox uzaqlaşmasının qarşısını alır"
          },
          {
            "id": "b",
            "text": "Mükafatları kəsir"
          },
          {
            "id": "c",
            "text": "Qradiyenti sıfırlayır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Ehtimal nisbəti [1 − ε, 1 + ε] intervalında saxlanır."
      },
      {
        "id": "q4",
        "type": "true-false",
        "prompt": "RLHF-də dil modeli agent, insan üstünlükləri ilə öyrədilmiş mükafat modeli isə mükafat mənbəyidir.",
        "answer": true,
        "explanation": "Klassik olaraq PPO və ilkin modeldən KL cəzası istifadə olunur."
      }
    ]
  },
  {
    "id": "ch19.quiz.final",
    "title": "Fəsil 19 — yekun test",
    "description": "Gücləndirməli öyrənmə: siyasət qradiyentləri, Q-öyrənmə, DQN, aktyor–tənqidçi və PPO. Keçid balı: 70%.",
    "chapterId": "ch19",
    "passingScore": 0.7,
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Gücləndirməli öyrənmədə agentin məqsədi:",
        "options": [
          {
            "id": "a",
            "text": "Gözlənilən (endirimli) cəm mükafatı maksimuma çatdırmaq"
          },
          {
            "id": "b",
            "text": "Hər addımda ən böyük mükafatı almaq"
          },
          {
            "id": "c",
            "text": "Mühitin modelini öyrənmək"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bəzən gələcək üçün indiki mükafatdan imtina etmək lazımdır."
      },
      {
        "id": "q2",
        "type": "multiple-choice",
        "prompt": "Hansılar dəyərə əsaslanan üsullardır?",
        "options": [
          {
            "id": "a",
            "text": "Dəyər iterasiyası"
          },
          {
            "id": "b",
            "text": "Q-öyrənmə"
          },
          {
            "id": "c",
            "text": "DQN"
          },
          {
            "id": "d",
            "text": "REINFORCE"
          }
        ],
        "correctOptionIds": [
          "a",
          "b",
          "c"
        ],
        "explanation": "REINFORCE siyasət qradiyenti üsuludur."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "Bellman optimallıq tənliyi optimal dəyəri necə ifadə edir?",
        "options": [
          {
            "id": "a",
            "text": "Ən yaxşı hərəkət üçün dərhal mükafat + növbəti vəziyyətin endirimli optimal dəyəri"
          },
          {
            "id": "b",
            "text": "Bütün mükafatların cəmi kimi"
          },
          {
            "id": "c",
            "text": "Təsadüfi siyasətin dəyəri kimi"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Dəyər iterasiyası bu tənliyi təkrar tətbiq edir."
      },
      {
        "id": "q4",
        "type": "true-false",
        "prompt": "Dəyər iterasiyası mühitin keçid ehtimallarını bilmədən işləyə bilər.",
        "answer": false,
        "explanation": "Dəyər iterasiyasına model lazımdır; Q-öyrənmə isə modelsiz işləyir."
      },
      {
        "id": "q5",
        "type": "single-choice",
        "prompt": "Buzlu göldə ε = 0.5 ilə öyrənilmiş siyasət hədəfə optimaldan tez-tez çatdı (80% vs 73%), lakin endirimli qaytarımı aşağı idi (0.403 vs 0.526). Bu nə deməkdir?",
        "options": [
          {
            "id": "a",
            "text": "O, daha uzun, ehtiyatlı yollar seçir; optimal siyasət uğur payını deyil, endirimli qaytarımı maksimuma çatdırır"
          },
          {
            "id": "b",
            "text": "Dəyər iterasiyası səhvdir"
          },
          {
            "id": "c",
            "text": "Qiymətləndirmə xətalıdır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "γ < 1 gecikmiş mükafatı cəzalandırır."
      },
      {
        "id": "q6",
        "type": "single-choice",
        "prompt": "DQN-də təcrübə buferi və hədəf şəbəkə olmadan əsas problem:",
        "options": [
          {
            "id": "a",
            "text": "Təlimin qeyri-sabitliyi"
          },
          {
            "id": "b",
            "text": "Kəşfiyyatın olmaması"
          },
          {
            "id": "c",
            "text": "Çox kiçik model"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Korrelyasiyalı nümunələr və hərəkət edən hədəf."
      },
      {
        "id": "q7",
        "type": "single-choice",
        "prompt": "Aktyor–tənqidçi REINFORCE-dan nə ilə üstündür?",
        "options": [
          {
            "id": "a",
            "text": "Tənqidçinin baza xətti kimi istifadəsi siyasət qradiyentinin dispersiyasını azaldır və epizodun sonunu gözləmək lazım olmur"
          },
          {
            "id": "b",
            "text": "Model tələb etmir"
          },
          {
            "id": "c",
            "text": "Kəşfiyyat tələb etmir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Üstünlük A = Q − V çəki kimi istifadə olunur."
      },
      {
        "id": "q8",
        "type": "true-false",
        "prompt": "Entropiya bonusu siyasətin vaxtından əvvəl deterministik olmasının qarşısını alır.",
        "answer": true,
        "explanation": "Bu, kəşfiyyatı qoruyur."
      },
      {
        "id": "q9",
        "type": "single-choice",
        "prompt": "PPO-nu ən çox istifadə olunan RL alqoritmi edən nədir?",
        "options": [
          {
            "id": "a",
            "text": "Sadəliyi və sabitliyi: kəsilmiş məqsəd böyük, dağıdıcı yeniləmələri əngəlləyir"
          },
          {
            "id": "b",
            "text": "Ən kiçik model olması"
          },
          {
            "id": "c",
            "text": "Model əsaslı olması"
          }
        ],
        "correctOptionId": "a",
        "explanation": "RLHF-də də PPO istifadə olunur."
      },
      {
        "id": "q10",
        "type": "single-choice",
        "prompt": "“Mükafatın sındırılması” (reward hacking) nədir?",
        "options": [
          {
            "id": "a",
            "text": "Agentin mükafat funksiyasını dizaynerin nəzərdə tutmadığı boşluqlarla maksimuma çatdırması"
          },
          {
            "id": "b",
            "text": "Mükafatın itməsi"
          },
          {
            "id": "c",
            "text": "Mükafatın normallaşdırılması"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Mükafatın dizaynı RL-in ən çətin və təhlükəli hissələrindəndir."
      }
    ]
  }
];
