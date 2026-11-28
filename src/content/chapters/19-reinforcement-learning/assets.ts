import type { z } from "zod";
import type { codeExampleSchema, mediaAssetSchema } from "@/lib/schemas";

const dir = "chapters/19-reinforcement-learning/code";

/** Expected outputs were produced with Python 3.11, PyTorch 2.12 (CPU), NumPy; Gymnasium tələb olunmur (cartpole_env.py). */
export const chapter19CodeExamples: z.input<typeof codeExampleSchema>[] = [
  {
    id: "ch19.code.env",
    title: "Ortaq modul: cartpole_env.py",
    description: "Gymnasium-un CartPole-v1 mühitinin eyni fizikası və reset/step interfeysi ilə kiçik implementasiya və epizod oynayan köməkçi funksiya. Digər skriptlərlə eyni qovluqda saxlayın.",
    language: "python",
    file: `${dir}/cartpole_env.py`,
    chapterId: "ch19",
    lessonId: "ch19.intro",
    libraries: ["numpy"],
  },
  {
    id: "ch19.code.basics",
    title: "Sadə siyasətlər və qaytarımlar",
    description: "Təsadüfi və iki əl ilə yazılmış siyasətin 100 epizodda qiymətləndirilməsi, endirimli qaytarımlar və onların normallaşdırılması.",
    language: "python",
    file: `${dir}/rl_basics.py`,
    expectedOutput: `Müşahidə (x, ẋ, θ, θ̇): [0.0344, 0.0258, -0.0079, -0.0241] | hərəkətlər: 0 = sola, 1 = sağa itələ
Siyasət “təsadüfi”: 100 epizodda orta mükafat =   23.2, min = 9, maks = 73
Siyasət “θ-ya görə (çubuq hansı tərəfə əyilibsə, ora)”: 100 epizodda orta mükafat =   43.0, min = 25, maks = 68
Siyasət “θ + θ̇-yə görə (əyilmə + sürət)”: 100 epizodda orta mükafat =  500.0, min = 500, maks = 500

Mükafatlar [10, 0, -50] → endirimli qaytarımlar:
  γ = 0.0: [10.0, 0.0, -50.0]
  γ = 0.8: [-22.0, -40.0, -50.0]
  γ = 0.95: [-35.1, -47.5, -50.0]
γ = 0.95 ilə uzaq mükafatın “yarı ömrü” ≈ 14 addım; γ = 0.99 ilə ≈ 69 addım
İki epizodun qaytarımları normallaşdırıldıqdan sonra: [[-0.28, -0.87, -1.19], [1.27, 1.07]]`,
    chapterId: "ch19",
    lessonId: "ch19.intro",
    libraries: ["numpy"],
  },
  {
    id: "ch19.code.reinforce",
    title: "REINFORCE",
    description: "Neyron şəbəkə siyasəti, epizodların oynanması, normallaşdırılmış qaytarımlarla siyasət qradiyenti və 50 yeni epizodda yoxlama.",
    language: "python",
    file: `${dir}/reinforce_cartpole.py`,
    expectedOutput: `iterasiya  1 ( 10 epizod): orta epizod uzunluğu =   20.5
iterasiya 10 (100 epizod): orta epizod uzunluğu =   41.2
iterasiya 20 (200 epizod): orta epizod uzunluğu =   60.9
iterasiya 40 (400 epizod): orta epizod uzunluğu =  289.3
iterasiya 60 (600 epizod): orta epizod uzunluğu =  472.6
iterasiya 80 (800 epizod): orta epizod uzunluğu =  480.5

Öyrədilmiş siyasət (acgöz, 50 yeni epizod): orta = 500.0, maks. mümkün = 500`,
    chapterId: "ch19",
    lessonId: "ch19.pg",
    libraries: ["torch"],
  },
  {
    id: "ch19.code.qlearn",
    title: "Dəyər iterasiyası və Q-öyrənmə",
    description: "Sürüşkən 4×4 buzlu göl, Bellman tənliyi ilə dəyər iterasiyası, ε = 0, 0.1, 0.5 ilə Q-öyrənmə; uğur payı və endirimli qaytarımın müqayisəsi.",
    language: "python",
    file: `${dir}/q_learning_grid.py`,
    expectedOutput: `Dəyər iterasiyası 40 iterasiyada yığıldı. Başlanğıcın optimal dəyəri V*(S) = 0.531
Optimal siyasət: ↓→↓← | ↓H↓H | →↓↓H | H→→G

Optimal siyasət (4000 epizod): hədəfə çatır 72.9%, orta endirimli qaytarım = 0.526
Q-öyrənmə, ε = 0.0: təlimdə uğur 0.0%, acgöz siyasət: hədəfə çatır 0.0%, qaytarım 0.000, optimal siyasətlə eyni hərəkət: 6/16 xana, |Q − Q*| maks = 0.970
Q-öyrənmə, ε = 0.1: təlimdə uğur 47.7%, acgöz siyasət: hədəfə çatır 75.7%, qaytarım 0.525, optimal siyasətlə eyni hərəkət: 14/16 xana, |Q − Q*| maks = 0.456
Q-öyrənmə, ε = 0.5: təlimdə uğur 20.4%, acgöz siyasət: hədəfə çatır 80.2%, qaytarım 0.403, optimal siyasətlə eyni hərəkət: 15/16 xana, |Q − Q*| maks = 0.146`,
    chapterId: "ch19",
    lessonId: "ch19.mdp",
    libraries: ["numpy"],
  },
  {
    id: "ch19.code.dqn",
    title: "CartPole üçün DQN",
    description: "Təcrübə buferi, hədəf şəbəkə, Huber itkisi, xətti azalan ε və öyrədilmiş Q-şəbəkənin yoxlanması.",
    language: "python",
    file: `${dir}/dqn_cartpole.py`,
    expectedOutput: `addım  5000 (ε = 0.50, 180 epizod): son 10 epizodun orta uzunluğu =   39.3
addım 10000 (ε = 0.05, 221 epizod): son 10 epizodun orta uzunluğu =  191.7
addım 15000 (ε = 0.05, 258 epizod): son 10 epizodun orta uzunluğu =  103.3
addım 20000 (ε = 0.05, 311 epizod): son 10 epizodun orta uzunluğu =  129.4
addım 25000 (ε = 0.05, 354 epizod): son 10 epizodun orta uzunluğu =  103.4

Öyrədilmiş Q-şəbəkə (acgöz, 50 yeni epizod): orta = 115.2, min = 101
Başlanğıc vəziyyətin Q-qiymətləri ≈ [40.2, 40.4] (nəzəri maksimum ≈ 1 / (1 − γ) = 100)`,
    chapterId: "ch19",
    lessonId: "ch19.dqn",
    libraries: ["torch"],
  },
  {
    id: "ch19.code.a2c",
    title: "A2C",
    description: "Ortaq gövdəli aktyor–tənqidçi, n addımlıq üstünlük, entropiya bonusu və öyrədilmiş aktyorun yoxlanması.",
    language: "python",
    file: `${dir}/actor_critic.py`,
    expectedOutput: `yeniləmə  100 ( 3200 addım, 87 epizod): son 10 epizodun orta uzunluğu =   29.2
yeniləmə  300 ( 9600 addım, 178 epizod): son 10 epizodun orta uzunluğu =  132.7
yeniləmə  600 (19200 addım, 275 epizod): son 10 epizodun orta uzunluğu =  174.3
yeniləmə  900 (28800 addım, 379 epizod): son 10 epizodun orta uzunluğu =  126.8
yeniləmə 1200 (38400 addım, 579 epizod): son 10 epizodun orta uzunluğu =  183.7

Öyrədilmiş aktyor (acgöz, 50 yeni epizod): orta = 159.9
Tənqidçinin başlanğıc vəziyyət üçün qiyməti V(s₀) ≈ 84.7`,
    chapterId: "ch19",
    lessonId: "ch19.ac",
    libraries: ["torch"],
  },
];

export const chapter19Media: z.input<typeof mediaAssetSchema>[] = [
  {
    id: "ch19.media.rl-loop",
    type: "image",
    title: "Agent–mühit dövrü və alqoritm ailələri",
    src: "/media/ch19/rl-loop.svg",
    alt: "Solda dövr: agent siyasət π(a|s) ilə hərəkət aₜ seçir, mühit yeni vəziyyət sₜ₊₁ və mükafat rₜ₊₁ qaytarır; məqsəd endirimli qaytarımın maksimumudur. Sağda üç ailə: dəyərə əsaslanan (dəyər iterasiyası, Q-öyrənmə, DQN), siyasətə əsaslanan (siyasət axtarışı, REINFORCE) və onların birləşməsi olan aktyor–tənqidçi (A2C, PPO, SAC).",
    width: 960,
    height: 420,
    caption: "Agent hərəkət edir, mühit vəziyyət və mükafat qaytarır. Alqoritmlər ya dəyərləri, ya siyasəti, ya da hər ikisini öyrənir.",
    credit: "Platforma üçün orijinal diaqram",
    license: "CC BY 4.0",
    chapterId: "ch19",
  },
];
