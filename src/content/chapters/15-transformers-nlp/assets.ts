import type { z } from "zod";
import type { codeExampleSchema, mediaAssetSchema } from "@/lib/schemas";

const dir = "chapters/15-transformers-nlp/code";

/** Expected outputs were produced with Python 3.11, PyTorch 2.12 (CPU), scikit-learn 1.8. */
export const chapter15CodeExamples: z.input<typeof codeExampleSchema>[] = [
  {
    id: "ch15.code.attention",
    title: "Diqqət sıfırdan",
    description: "Miqyaslanmış skalyar hasil diqqəti, səbəbli maska, çoxbaşlı diqqət (nn.MultiheadAttention ilə yoxlama), sinusoidal mövqe kodları, kodlayıcı qatının parametrləri.",
    language: "python",
    file: `${dir}/attention_from_scratch.py`,
    expectedOutput: `Öz implementasiyamız F.scaled_dot_product_attention ilə eynidir: True
Səbəbli maska ilə diqqət çəkiləri (sətir = sorğu, sütun = açar):
 tensor([[1.0000, 0.0000, 0.0000, 0.0000],
        [0.2700, 0.7300, 0.0000, 0.0000],
        [0.0100, 0.0100, 0.9800, 0.0000],
        [0.1700, 0.2300, 0.0100, 0.5800]])

Çoxbaşlı diqqət: nn.MultiheadAttention ilə eyni nəticə: True | parametr = 1088 (4 × (16·16 + 16))

Sinusoidal mövqe kodları: 30-cu mövqe ilə 30+k mövqelərinin oxşarlığı, k = 0, 1, 2, 5, 10, 30: [1.0, 0.966, 0.884, 0.734, 0.658, 0.533]
Eyni məsafə fərqli yerdə: oxşarlıq(10, 15) = 0.734 | oxşarlıq(60, 65) = 0.734 (yalnız məsafədən asılıdır)

Orijinal transformerin bir kodlayıcı qatı (d=512, 8 baş, FFN=2048): 3,152,384 parametr (diqqət 1,050,624 + FFN 2,099,712 + 2 LayerNorm 2,048)`,
    chapterId: "ch15",
    lessonId: "ch15.transformer",
    libraries: ["torch"],
  },
  {
    id: "ch15.code.dates",
    title: "Ortaq modul: dates_data.py",
    description: "Fəsil 14-dəki tarix çevirmə tapşırığının generatoru və təlim köməkçiləri (eyni fayl).",
    language: "python",
    file: `${dir}/dates_data.py`,
    chapterId: "ch15",
    lessonId: "ch15.translation",
    libraries: ["torch"],
  },
  {
    id: "ch15.code.transformer",
    title: "Tarix çevirən transformer",
    description: "nn.Transformer, sinusoidal mövqe kodları, doldurma və səbəbli maskalar, acgöz dekodlama.",
    language: "python",
    file: `${dir}/transformer_dates.py`,
    expectedOutput: `Transformer (2 kodlayıcı + 2 dekodlayıcı qatı, d = 64, 4 baş): 237,390 parametr
  tam uyğunluq = 0.965  (Fəsil 14: diqqətsiz RNN 0.362, diqqətli RNN 1.000)
  “üç fevral min doqquz yüz əlli yeddi” → 1957-02-03 (düzgün: 1957-02-03)
  “iyirmi dörd mart min doqquz yüz doxsan altı” → 1996-03-24 (düzgün: 1996-03-24)
  “doqquz may iki min otuz beş” → 2035-05-09 (düzgün: 2035-05-09)`,
    chapterId: "ch15",
    lessonId: "ch15.translation",
    libraries: ["torch"],
  },
  {
    id: "ch15.code.corpus",
    title: "Ortaq modul: corpus.py",
    description: "Platformanın Fəsil 1–8 dərslərindən təmizlənmiş Azərbaycan dilli korpus (Fəsil 14-dəki eyni fayl).",
    language: "python",
    file: `${dir}/corpus.py`,
    chapterId: "ch15",
    lessonId: "ch15.decoder-only",
    libraries: [],
  },
  {
    id: "ch15.code.bert",
    title: "Kiçik BERT: maskalanmış dil modeli",
    description: "80/10/10 maskalama, ikitərəfli transformer kodlayıcısı və maskalanmış söz proqnozu.",
    language: "python",
    file: `${dir}/bert_mlm.py`,
    expectedOutput: `2,387 cümlə, lüğət 1,457 söz (≥ 3 dəfə rast gəlinən)
Nümunə: [CLS] ən çox rast [UNK] tapşırıq [UNK] bunlardır
Maskalanmış: [CLS] [MASK] çox rast [UNK] tapşırıq [UNK] bunlardır

Validasiya: maskalanmış sözlərin düzgün proqnozu = 0.114 (həmişə “və” deyən model: 0.038)
  “model təlim [MASK] üzərində öyrədilir” → dəsti (0.21), şəkilləri (0.06), nümunəsi (0.04)
  “qərar [MASK] dərinliyi requlyarlaşdırma üçün vacibdir” → ağacı (0.68), ki (0.02), dev (0.02)
  “test dəstində [MASK] qiymətləndiririk” → ümumiləşdirmə (0.14), aşağı (0.09), test (0.04)`,
    chapterId: "ch15",
    lessonId: "ch15.encoder-only",
    libraries: ["torch"],
  },
  {
    id: "ch15.code.gpt",
    title: "Kiçik GPT",
    description: "Pre-LN dekodlayıcı blokları, səbəbli maska, çəki bölüşdürülməsi, AdamW + 1cycle, acgöz/temperatur/top-k/top-p generasiya.",
    language: "python",
    file: `${dir}/mini_gpt.py`,
    expectedOutput: `MiniGPT: 817,152 parametr, kontekst 128 simvol, 4 blok × 4 baş
addım  500: təlim itkisi = 2.577, validasiya çaşqınlığı = 14.27
addım 1000: təlim itkisi = 2.180, validasiya çaşqınlığı = 8.86
addım 1500: təlim itkisi = 2.050, validasiya çaşqınlığı = 7.27
addım 2000: təlim itkisi = 1.926, validasiya çaşqınlığı = 7.08
Ən yaxşı validasiya çaşqınlığı = 7.08 (Fəsil 14, char-RNN: 4.76)

acgöz (T → 0): neyron şəbəkə bir və sadüfi məlumat isə də də bir və də dəstini modelir. bir və də də bir və də bir və bir və də də də bir də də məkilərir və birini mə biqiqiqiqiqi

T = 0.8: neyron şəbəkə bir eynidir. “qarılın yaxmatı bo. deyə sonaq. ayrıq olması, model növbətin nümüqlərini modən proqnonenin öyüktələrin si bu bə adırıqlaran tələşlərəyin

top-k = 10: neyron şəbəkə başa saldan yaxşırlan yaxmaq. boşman satmaq. saylarılmar. həmişərini tardılndən sayınlarla tiparılı hər köhndə bu, ağı var əd adıcıqlaran tapaylarıman

top-p = 0.9: neyron şəbəkə başa saldan (modellən yaxında başmadır (model ayrıq olsasiyadır. praktardıq. modeliril modən proqnone əsa düzəsilin əsirlamə dahırıqlarlə radaşlərə nə`,
    chapterId: "ch15",
    lessonId: "ch15.decoder-only",
    libraries: ["torch"],
  },
  {
    id: "ch15.code.chat",
    title: "Söhbət şablonu, DPO və RAG",
    description: "Sadə söhbət şablonu, SFT itki maskası, kiçik DPO təcrübəsi və söz/simvol TF-IDF ilə axtarış.",
    language: "python",
    file: `${dir}/chat_alignment.py`,
    expectedOutput: `Söhbət şablonu:
<|system|>
Sən maşın öyrənməsi üzrə köməkçisən.<|end|>
<|user|>
Overfitting nədir?<|end|>
<|assistant|>

SFT etiketləri: 12 sorğu tokeni maskalanır, 5 cavab tokeni öyrədilir
DPO addım   0: itki = 0.693, P(üstün) = 0.250, P(rədd) = 0.250, istinaddan KL = 0.000
DPO addım  20: itki = 0.270, P(üstün) = 0.583, P(rədd) = 0.056, istinaddan KL = 0.292
DPO addım 100: itki = 0.064, P(üstün) = 0.880, P(rədd) = 0.004, istinaddan KL = 0.921

— söz TF-IDF:
  “təlim dəstini əzbərləyən model yeni məlumatda pis işləyir” → [0.28] küyün standart kənarlaşması 1.5 c-dir. dərinliyi 4 olan ağacın test xətası bu həddə çox yaxındır. mə…
  “klasterlərin sayını seçmək üçün silhouette balından istifadə” → [0.27] öyrənmə sürəti hər ağacın töhfəsini azaldır. bu, dır. kiçik ilə daha çox ağac lazımdır, lakin model …
  “təsadüfi meşə ağacları necə müxtəlif edir” → [0.18] ən sadə ansambl belədir: bir neçə fərqli təsnifatçı öyrədilir (logistik reqressiya, k-nn, svm, təsad…

— simvol 3–5-qram TF-IDF:
  “təlim dəstini əzbərləyən model yeni məlumatda pis işləyir” → [0.34] qərar ağacı təlim məlumatında mükəmməldir : xəta sıfırdır. bu, şübhə yaratmalıdır. ağac məhdudlaşdır…
  “klasterlərin sayını seçmək üçün silhouette balından istifadə” → [0.24] yeni nöqtə üçün proqnoz sadədir: ən yaxın mərkəzin klasteri. bu, sərt klasterləşdirmədir. yumşaq var…
  “təsadüfi meşə ağacları necə müxtəlif edir” → [0.25] qərar ağaclarından ibarət bagging ansamblıdır. ağaclar adətən tam böyüdülür və hər biri təlim dəstin…

299 abzas indeksləndi; ən uyğun abzaslar dil modelinin sorğusuna “kontekst” kimi əlavə olunur.`,
    chapterId: "ch15",
    lessonId: "ch15.chatbots",
    libraries: ["torch", "numpy", "scikit-learn"],
  },
];

export const chapter15Media: z.input<typeof mediaAssetSchema>[] = [
  {
    id: "ch15.media.transformer",
    type: "image",
    title: "Transformer arxitekturası",
    src: "/media/ch15/transformer-architecture.svg",
    alt: "Solda N dəfə təkrarlanan kodlayıcı bloku: çoxbaşlı özünə diqqət və tam bağlı qat, hər biri “topla + LayerNorm” ilə. Sağda dekodlayıcı bloku: maskalı özünə diqqət, kodlayıcı çıxışlarına çarpaz diqqət və tam bağlı qat. Hər iki tərəfdə altda yerləşdirmə + mövqe kodu, dekodlayıcının üstündə xətti qat və softmax.",
    width: 960,
    height: 460,
    caption: "Orijinal kodlayıcı–dekodlayıcı transformer; BERT yalnız sol hissədən, GPT isə çarpaz diqqətsiz sağ hissədən ibarətdir.",
    credit: "Platforma üçün orijinal diaqram",
    license: "CC BY 4.0",
    chapterId: "ch15",
  },
];
