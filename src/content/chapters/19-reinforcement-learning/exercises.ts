import type { z } from "zod";
import type { exerciseSchema } from "@/lib/schemas";

export const chapter19Exercises: z.input<typeof exerciseSchema>[] = [
  {
    "id": "ch19.ex.random-search",
    "title": "Siyasət axtarışı",
    "prompt": "rl_basics.py-də P(sağa) = σ(w·s) xətti siyasəti üçün təsadüfi axtarış yazın: 200 təsadüfi w vektoru sınayın, hər birini 10 epizodda qiymətləndirin və ən yaxşısını saxlayın. Sonra sadə genetik alqoritm (ən yaxşı 20-ni saxla, kiçik küylə mutasiya et) ilə müqayisə edin.",
    "kind": "coding",
    "difficulty": "intermediate",
    "estimatedDuration": 40,
    "chapterId": "ch19",
    "lessonId": "ch19.intro"
  },
  {
    "id": "ch19.ex.reinforce-baseline",
    "title": "Baza xəttinin təsiri",
    "prompt": "reinforce_cartpole.py-də (a) normallaşdırmasız qaytarımlar, (b) yalnız ortanı çıxmaq və (c) tam normallaşdırma variantlarını 3 toxumla müqayisə edin. Hansı variantda təlim daha sürətli və sabitdir? Nəticələri qrafikdə göstərin.",
    "kind": "research",
    "difficulty": "intermediate",
    "estimatedDuration": 45,
    "chapterId": "ch19",
    "lessonId": "ch19.pg"
  },
  {
    "id": "ch19.ex.sarsa",
    "title": "SARSA və Q-öyrənmə",
    "prompt": "q_learning_grid.py-yə SARSA alqoritmini əlavə edin (hədəf r + γ·Q(s′, a′), burada a′ — agentin real seçdiyi hərəkət). ε = 0.3 ilə öyrənilmiş siyasətləri müqayisə edin: hansı alqoritm çuxurlardan daha uzaq yollar seçir və niyə?",
    "kind": "coding",
    "difficulty": "intermediate",
    "estimatedDuration": 40,
    "chapterId": "ch19",
    "lessonId": "ch19.mdp"
  },
  {
    "id": "ch19.ex.double-dqn",
    "title": "Double DQN və toxumlar",
    "prompt": "dqn_cartpole.py-ni Double DQN-ə çevirin (hərəkəti q_net ilə seçin, target_net ilə qiymətləndirin). Hər iki variantı 3 toxumla işlədib acgöz siyasətin orta nəticəsini və başlanğıc vəziyyətin Q-qiymətini müqayisə edin. Q-qiymətləri nəzəri maksimumu (100) aşırmı?",
    "kind": "research",
    "difficulty": "advanced",
    "estimatedDuration": 50,
    "chapterId": "ch19",
    "lessonId": "ch19.dqn"
  },
  {
    "id": "ch19.ex.ppo-clip",
    "title": "A2C-dən PPO-ya",
    "prompt": "actor_critic.py-ni PPO-ya çevirin: 512 addımlıq təcrübə toplayın, köhnə log-ehtimalları saxlayın və hər parti üzərində 4 epoxa kəsilmiş (ε = 0.2) itki ilə öyrədin. Nəticəni A2C ilə 3 toxumda müqayisə edin. Gymnasium quraşdırılıbsa, Stable-Baselines3-ün PPO-su ilə də yoxlayın.",
    "kind": "coding",
    "difficulty": "advanced",
    "estimatedDuration": 60,
    "chapterId": "ch19",
    "lessonId": "ch19.ac"
  }
];
