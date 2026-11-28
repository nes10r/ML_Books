import type { z } from "zod";
import type { codeExampleSchema, mediaAssetSchema } from "@/lib/schemas";

const dir = "chapters/17-speeding-up-transformers/code";

/** Expected outputs were produced with Python 3.11, PyTorch 2.12 (CPU), scikit-learn 1.8; vaxt ölçmələri kompüterdən asılıdır. */
export const chapter17CodeExamples: z.input<typeof codeExampleSchema>[] = [
  {
    id: "ch17.code.memory",
    title: "Yaddaş, FLOP-lar və formatlar",
    description: "Model ölçülərinə görə yaddaş, Adam ilə təlim yaddaşı, 6·N·D qaydası, fp32/fp16/bf16 diapazonu, daşma, itkinin miqyaslanması və bf16 akkumulyatoru.",
    language: "python",
    file: `${dir}/memory_precision.py`,
    expectedOutput: `Modelin çəkiləri üçün yaddaş (yalnız proqnoz):
  parametr     fp32     bf16     int8     int4
    0.125B     0.5G     0.2G     0.1G     0.1G
        1B     3.7G     1.9G     0.9G     0.5G
        7B    26.1G    13.0G     6.5G     3.3G
       70B   260.8G   130.4G    65.2G    32.6G

7B modelin təlimi (qarışıq dəqiqlik + Adam, aktivasiyalarsız): 104 GB
Təlimin hesablaması ≈ 6·N·D = 6 · 7e9 · 2e12 = 8.4e+22 FLOP → 1000 TFLOP/s sürətlə (40% səmərə) 2431 GPU-gün

Ədəd formatları:
  float32  : bit = 32, maks = 3.4e+38, ən kiçik normal = 1.18e-38, eps (1-dən sonrakı addım) = 1.19e-07
  float16  : bit = 16, maks = 6.55e+04, ən kiçik normal = 6.1e-05, eps (1-dən sonrakı addım) = 0.000977
  bfloat16 : bit = 16, maks = 3.39e+38, ən kiçik normal = 1.18e-38, eps (1-dən sonrakı addım) = 0.00781

70000, π, 1e-8 → fp16: [inf, 3.140625, 0.0] | bf16: [70144.0, 3.140625, 0.0]
Kiçik qradiyentlər fp16-da: [5.960464477539063e-08, 1.0013580322265625e-05, 0.0020008087158203125]
İtki 65536 dəfə miqyaslananda: [3.000604920089245e-08, 9.998679161071777e-06, 0.0020008087158203125] (geri bölündükdən sonra)

0.1-i 1000 dəfə toplamaq: fp32 akkumulyator = 99.9990, bf16 akkumulyator = 32.0 (addım 0.1 cari cəmin eps-indən kiçik olanda toplama “dayanır”)`,
    chapterId: "ch17",
    lessonId: "ch17.budget",
    libraries: ["torch"],
  },
  {
    id: "ch17.code.quant",
    title: "Kvantlaşdırma",
    description: "Absmax və sıfır nöqtəli int8, qruplarla int4, aykırı qiymət, MLP-nin 8/4/3/2 bitlik çəkiləri və PyTorch dinamik int8.",
    language: "python",
    file: `${dir}/quantization.py`,
    expectedOutput: `Təsadüfi çəki matrisi (256×256), nisbi xəta ‖Ŵ − W‖ / ‖W‖:
  int8 absmax = 0.0104, int8 sıfır nöqtəli = 0.0101
  int4 bütöv matris = 0.1880, int4 64-lük qruplarla = 0.1074
Bir aykırı qiymətlə (1.0): int8 bütöv matris = 0.1115 (10 dəfə pisləşdi), int8 64-lük qruplarla = 0.0067 (aykırı qiymət yalnız öz qrupunu korlayır)
MLP çəkiləri 8 bit (absmax): test = 0.982 (fp32: 0.982)
MLP çəkiləri 4 bit (64-lük qruplar): test = 0.980 (fp32: 0.982)
MLP çəkiləri 3 bit (64-lük qruplar): test = 0.978 (fp32: 0.982)
MLP çəkiləri 2 bit (64-lük qruplar): test = 0.889 (fp32: 0.982)

PyTorch dinamik int8 kvantlaşdırma: test = 0.982, fayl ölçüsü 1179 KB → 302 KB`,
    chapterId: "ch17",
    lessonId: "ch17.quantization",
    libraries: ["torch", "scikit-learn"],
  },
  {
    id: "ch17.code.kv",
    title: "KV-keş, onlayn softmax, GQA",
    description: "Keşli və keşsiz generasiya (eyni çıxış), diqqət skorlarının sayı, KV-keşin ölçüsü, bloklarla softmax və MHA/GQA/MQA müqayisəsi.",
    language: "python",
    file: `${dir}/kv_cache.py`,
    expectedOutput: `Keşsiz   : 200 token 1.61 s
KV-keşlə : 200 token 0.78 s
Hər iki üsul eyni tokenləri yaradır: True
Diqqət skorlarının sayı (bir qat, bir baş): keşsiz ≈ Σ t² = 3,381,100, keşlə ≈ Σ t = 23,300
KV-keşin ölçüsü (bu model, 216 token, bf16): 432 KB; 7B model (32 qat, d=4096), 4096 token: 2.0 GB

Onlayn (bloklarla) softmax-diqqət = adi diqqət: True
MHA   : K/V başları = 32, diqqət parametrləri =  67.1 M, bir qatın KV-keşi (4096 token) =    64 MB
GQA-8 : K/V başları =  8, diqqət parametrləri =  41.9 M, bir qatın KV-keşi (4096 token) =    16 MB
MQA   : K/V başları =  1, diqqət parametrləri =  34.6 M, bir qatın KV-keşi (4096 token) =     2 MB`,
    chapterId: "ch17",
    lessonId: "ch17.attention",
    libraries: ["torch"],
  },
  {
    id: "ch17.code.small",
    title: "Distillyasiya, LoRA, budama",
    description: "Müəllim–tələbə distillyasiyası (etiketli və etiketsiz), r = 4 və 16 olan LoRA ilə tam incə tənzimləmənin müqayisəsi, maqnituda görə budama.",
    language: "python",
    file: `${dir}/distill_lora_prune.py`,
    expectedOutput: `Müəllim: 301,066 parametr, test = 0.971
Tələbə (2,410 parametr, 200 etiket): adi təlim = 0.891, distillyasiya = 0.824
Tələbə, müəllimin 898 etiketsiz şəkil üzrə proqnozları ilə: 0.945

Yeni tapşırıq (tərsinə çevrilmiş şəkillər): müəllim olduğu kimi = 0.003
LoRA (r =  4): öyrədilən parametr = 8,488 / 309,554 (2.7%), test = 0.721
LoRA (r = 16): öyrədilən parametr = 33,952 / 335,018 (10.1%), test = 0.781
Tam incə tənzimləmə: öyrədilən parametr = 301,066, test = 0.976

Budama (müəllim, ən kiçik |w| sıfırlanır, yenidən öyrətmədən):
  çəkilərin 50%-i sıfır: test = 0.972
  çəkilərin 80%-i sıfır: test = 0.887
  çəkilərin 90%-i sıfır: test = 0.701
  çəkilərin 95%-i sıfır: test = 0.485`,
    chapterId: "ch17",
    lessonId: "ch17.smaller",
    libraries: ["torch", "scikit-learn"],
  },
  {
    id: "ch17.code.spec",
    title: "Spekulyativ dekodlama",
    description: "Qaralama və hədəf modelləri ilə qəbul/rədd alqoritmi, böyük modelin çağırışına düşən token sayı və paylanmanın yoxlanması.",
    language: "python",
    file: `${dir}/speculative.py`,
    expectedOutput: `k = 1: böyük modelin bir çağırışına orta hesabla 1.88 token
k = 2: böyük modelin bir çağırışına orta hesabla 2.67 token
k = 4: böyük modelin bir çağırışına orta hesabla 4.01 token
k = 8: böyük modelin bir çağırışına orta hesabla 5.85 token

k = 4, 200,003 token: empirik keçid ehtimalları ilə böyük modelin cədvəli arasında maks. fərq = 0.012; qaralama modelinin cədvəli ilə böyük modelinki arasında = 0.433`,
    chapterId: "ch17",
    lessonId: "ch17.scaling",
    libraries: ["torch"],
  },
];

export const chapter17Media: z.input<typeof mediaAssetSchema>[] = [
  {
    id: "ch17.media.efficiency-map",
    type: "image",
    title: "Transformerləri sürətləndirmə üsullarının xəritəsi",
    src: "/media/ch17/efficiency-map.svg",
    alt: "Dörd blok: “Daha az bit” (qarışıq dəqiqlik, kvantlaşdırma), “Daha ağıllı diqqət” (KV-keş, FlashAttention, GQA), “Daha kiçik model” (distillyasiya, budama, LoRA) və “Daha çox avadanlıq, daha yaxşı istifadə” (paralel təlim, paketləmə, spekulyativ dekodlama). Hər blokda üsulun əsasən nəyə — yaddaşa, sürətə və ya hər ikisinə — qənaət etdiyi göstərilib.",
    width: 960,
    height: 400,
    caption: "Üsullar bir-birini tamamlayır: real sistemlərdə adətən hamısı birlikdə istifadə olunur.",
    credit: "Platforma üçün orijinal diaqram",
    license: "CC BY 4.0",
    chapterId: "ch17",
  },
];
