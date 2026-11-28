import type { ChapterInput } from "@/lib/schemas";

export const chapter19: ChapterInput = {
  "id": "ch19",
  "slug": "reinforcement-learning",
  "number": 19,
  "partId": "part-2",
  "title": "Gücləndirməli öyrənmə",
  "description": "Agent, mühit, mükafat və siyasət; siyasət axtarışı və siyasət qradiyentləri (REINFORCE); Markov qərar prosesləri, Bellman tənliyi, dəyər iterasiyası və Q-öyrənmə; kəşfiyyat–istifadə dilemması; dərin Q-öyrənmə (DQN); aktyor–tənqidçi, PPO və RLHF.",
  "estimatedDuration": 280,
  "difficulty": "advanced",
  "status": "published",
  "bookReference": {
    "chapter": 19,
    "originalTitle": "Reinforcement Learning"
  },
  "tags": [
    "RL",
    "policy gradient",
    "Q-learning",
    "DQN",
    "PPO"
  ],
  "prerequisites": [
    {
      "kind": "chapter",
      "chapterId": "ch18"
    }
  ],
  "learningObjectives": [
    {
      "id": "ch19.obj.setup",
      "text": "Gücləndirməli öyrənmə məsələsini agent, mühit, mükafat, siyasət və qaytarım anlayışları ilə ifadə etmək",
      "level": "understand"
    },
    {
      "id": "ch19.obj.pg",
      "text": "Siyasət qradiyenti teoremini izah edib REINFORCE ilə siyasət öyrətmək",
      "level": "apply"
    },
    {
      "id": "ch19.obj.q",
      "text": "MDP-ni Bellman tənliyi ilə təhlil edib dəyər iterasiyası və Q-öyrənmə tətbiq etmək",
      "level": "apply"
    },
    {
      "id": "ch19.obj.modern",
      "text": "DQN, aktyor–tənqidçi və PPO üsullarını müqayisə edib RLHF ilə əlaqələndirmək",
      "level": "analyze"
    }
  ],
  "mediaReferences": [
    "ch19.media.rl-loop"
  ],
  "interactiveDemoReferences": [
    "cartpole-policy",
    "gridworld-qlearning",
    "bandit-exploration"
  ],
  "githubReferences": [],
  "quizIds": [
    "ch19.quiz.final"
  ],
  "lessons": [
    {
      "id": "ch19.intro",
      "slug": "policy-search",
      "title": "Gücləndirməli öyrənməyə giriş və siyasət axtarışı",
      "description": "Agent, mühit, mükafat və siyasət; endirimli qaytarım və töhfə təyini problemi; Gymnasium interfeysi, CartPole və sadə siyasət axtarışı.",
      "type": "visual-simulation",
      "estimatedDuration": 50,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "agent",
        "reward",
        "CartPole"
      ],
      "prerequisites": [
        {
          "kind": "chapter",
          "chapterId": "ch18"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch19.intro.obj1",
          "text": "RL məsələsinin komponentlərini və endirimli qaytarımı izah etmək",
          "level": "understand"
        },
        {
          "id": "ch19.intro.obj2",
          "text": "Sadə siyasətləri mühitdə qiymətləndirib müqayisə etmək",
          "level": "apply"
        }
      ],
      "sections": [
        {
          "id": "rl-setup",
          "title": "Agent, mühit və mükafat",
          "kind": "concept"
        },
        {
          "id": "rewards",
          "title": "Qaytarım və endirim",
          "kind": "math"
        },
        {
          "id": "environments",
          "title": "Gymnasium və CartPole",
          "kind": "concept"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: CartPole siyasətləri",
          "kind": "visualization"
        },
        {
          "id": "python",
          "title": "Python: mühit və sadə siyasətlər",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "reinforcement-learning",
        "agent",
        "environment",
        "policy",
        "reward",
        "return",
        "discount-factor",
        "credit-assignment"
      ],
      "mediaReferences": [
        "ch19.media.rl-loop"
      ],
      "interactiveDemoReferences": [
        "cartpole-policy"
      ],
      "codeExampleIds": [
        "ch19.code.env",
        "ch19.code.basics"
      ],
      "quizId": "ch19.quiz.intro",
      "exerciseIds": [
        "ch19.ex.random-search"
      ],
      "resourceIds": [
        "res.gymnasium",
        "res.sutton-barto"
      ]
    },
    {
      "id": "ch19.pg",
      "slug": "policy-gradients",
      "title": "Siyasət qradiyentləri: REINFORCE",
      "description": "Stoxastik siyasət, siyasət qradiyenti teoremi, dispersiya və baza xətti, REINFORCE alqoritmi və onun neyron şəbəkə ilə implementasiyası.",
      "type": "math",
      "estimatedDuration": 55,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "policy gradient",
        "REINFORCE"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch19.intro"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch19.pg.obj1",
          "text": "Siyasət qradiyenti teoremini və log-ehtimal hiyləsini izah etmək",
          "level": "understand"
        },
        {
          "id": "ch19.pg.obj2",
          "text": "REINFORCE ilə CartPole siyasəti öyrətmək",
          "level": "apply"
        }
      ],
      "sections": [
        {
          "id": "idea",
          "title": "Siyasəti birbaşa optimallaşdırmaq",
          "kind": "concept"
        },
        {
          "id": "theorem",
          "title": "Siyasət qradiyenti teoremi",
          "kind": "math"
        },
        {
          "id": "algorithm",
          "title": "REINFORCE alqoritmi",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: REINFORCE",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "policy-gradient",
        "reinforce",
        "policy",
        "return"
      ],
      "codeExampleIds": [
        "ch19.code.reinforce"
      ],
      "quizId": "ch19.quiz.pg",
      "exerciseIds": [
        "ch19.ex.reinforce-baseline"
      ],
      "resourceIds": [
        "res.spinning-up"
      ]
    },
    {
      "id": "ch19.mdp",
      "slug": "mdp-q-learning",
      "title": "Markov qərar prosesləri və Q-öyrənmə",
      "description": "MDP, Bellman optimallıq tənliyi, dəyər iterasiyası, Q-dəyərlər, zaman fərqi öyrənməsi və Q-öyrənmə; kəşfiyyat–istifadə dilemması: ε-acgöz və UCB.",
      "type": "visual-simulation",
      "estimatedDuration": 65,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "MDP",
        "Bellman",
        "Q-learning",
        "bandits"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch19.pg"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch19.mdp.obj1",
          "text": "Bellman tənliyini yazıb dəyər iterasiyası ilə həll etmək",
          "level": "apply"
        },
        {
          "id": "ch19.mdp.obj2",
          "text": "Q-öyrənmədə kəşfiyyatın rolunu təhlil etmək",
          "level": "analyze"
        }
      ],
      "sections": [
        {
          "id": "mdp",
          "title": "Markov qərar prosesləri",
          "kind": "concept"
        },
        {
          "id": "bellman",
          "title": "Bellman tənliyi və dəyər iterasiyası",
          "kind": "math"
        },
        {
          "id": "td-q-learning",
          "title": "Zaman fərqi və Q-öyrənmə",
          "kind": "math"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: buzlu göl",
          "kind": "visualization"
        },
        {
          "id": "exploration",
          "title": "Kəşfiyyat və istifadə",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: dəyər iterasiyası və Q-öyrənmə",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "markov-decision-process",
        "bellman-equation",
        "value-iteration",
        "q-value",
        "temporal-difference",
        "q-learning",
        "exploration-exploitation",
        "epsilon-greedy",
        "multi-armed-bandit",
        "upper-confidence-bound"
      ],
      "interactiveDemoReferences": [
        "gridworld-qlearning",
        "bandit-exploration"
      ],
      "codeExampleIds": [
        "ch19.code.qlearn"
      ],
      "quizId": "ch19.quiz.mdp",
      "exerciseIds": [
        "ch19.ex.sarsa"
      ],
      "resourceIds": [
        "res.sutton-barto"
      ]
    },
    {
      "id": "ch19.dqn",
      "slug": "deep-q-learning",
      "title": "Dərin Q-öyrənmə",
      "description": "Q-funksiyasının neyron şəbəkə ilə yaxınlaşdırılması, təcrübə təkrarı, hədəf şəbəkə, Huber itkisi; Double DQN, prioritetli təkrar, Dueling DQN və Rainbow.",
      "type": "code-lab",
      "estimatedDuration": 50,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "DQN",
        "replay buffer",
        "target network"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch19.mdp"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch19.dqn.obj1",
          "text": "DQN-in sabitləşdirmə üsullarını izah etmək",
          "level": "understand"
        },
        {
          "id": "ch19.dqn.obj2",
          "text": "CartPole üçün DQN implementasiya etmək",
          "level": "apply"
        }
      ],
      "sections": [
        {
          "id": "approximation",
          "title": "Cədvəldən neyron şəbəkəyə",
          "kind": "concept"
        },
        {
          "id": "dqn",
          "title": "DQN: təcrübə təkrarı və hədəf şəbəkə",
          "kind": "math"
        },
        {
          "id": "variants",
          "title": "DQN-in təkmilləşdirmələri",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: CartPole üçün DQN",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "deep-q-network",
        "replay-buffer",
        "target-network",
        "double-dqn",
        "q-learning"
      ],
      "codeExampleIds": [
        "ch19.code.dqn"
      ],
      "quizId": "ch19.quiz.dqn",
      "exerciseIds": [
        "ch19.ex.double-dqn"
      ],
      "resourceIds": [
        "res.dqn-paper",
        "res.stable-baselines3"
      ]
    },
    {
      "id": "ch19.ac",
      "slug": "actor-critic-ppo",
      "title": "Aktyor–tənqidçi, PPO və müasir RL",
      "description": "Üstünlük funksiyası, A2C, entropiya bonusu, PPO-nun kəsilmiş məqsəd funksiyası, müasir alqoritmlərin xəritəsi (SAC, AlphaZero, MuZero, oflayn RL) və RLHF.",
      "type": "theory",
      "estimatedDuration": 60,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "actor-critic",
        "PPO",
        "RLHF"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch19.dqn"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch19.ac.obj1",
          "text": "Aktyor–tənqidçi və PPO-nun itki funksiyalarını izah etmək",
          "level": "understand"
        },
        {
          "id": "ch19.ac.obj2",
          "text": "RL alqoritmlərini məsələyə görə seçmək və RLHF ilə əlaqələndirmək",
          "level": "evaluate"
        }
      ],
      "sections": [
        {
          "id": "actor-critic",
          "title": "Aktyor və tənqidçi",
          "kind": "math"
        },
        {
          "id": "ppo",
          "title": "Proksimal siyasət optimallaşdırması",
          "kind": "math"
        },
        {
          "id": "landscape",
          "title": "Müasir RL-in xəritəsi",
          "kind": "concept"
        },
        {
          "id": "rlhf",
          "title": "RL və dil modelləri",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: A2C",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "actor-critic",
        "advantage",
        "ppo",
        "policy-gradient",
        "rlhf"
      ],
      "codeExampleIds": [
        "ch19.code.a2c"
      ],
      "quizId": "ch19.quiz.ac",
      "exerciseIds": [
        "ch19.ex.ppo-clip"
      ],
      "resourceIds": [
        "res.ppo-paper",
        "res.stable-baselines3",
        "res.spinning-up"
      ]
    }
  ]
};
