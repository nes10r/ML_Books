import type { z } from "zod";
import type { codeExampleSchema, mediaAssetSchema } from "@/lib/schemas";

const dir = "chapters/14-nlp-rnn-attention/code";

/** Expected outputs were produced with Python 3.11, PyTorch 2.12 (CPU), scikit-learn 1.8. */
export const chapter14CodeExamples: z.input<typeof codeExampleSchema>[] = [
  {
    id: "ch14.code.corpus",
    title: "Ortaq modul: corpus.py",
    description: "Platformanın Fəsil 1–8 dərslərini işarələmədən təmizləyib Azərbaycan dilli korpus yaradır. Skript platformanın qovluq quruluşunda işlədilməlidir.",
    language: "python",
    file: `${dir}/corpus.py`,
    chapterId: "ch14",
    lessonId: "ch14.char-rnn",
    libraries: [],
  },
  {
    id: "ch14.code.char",
    title: "Char-RNN",
    description: "Embedding + GRU dil modeli, yoxlama nöqtələri ilə təlim, çaşqınlıq və üç temperaturla generasiya.",
    language: "python",
    file: `${dir}/char_rnn.py`,
    expectedOutput: `Korpus: 173,900 simvol, lüğət: 58 simvol; təlim 156,510, validasiya 17,390
Müqayisə: təsadüfi təxmin çaşqınlığı = 58, simvol tezliklərinə görə = 26.8
Təlimdən əvvəl: validasiya itkisi = 4.071
addım  250: təlim itkisi = 1.587, validasiya itkisi = 1.701, çaşqınlıq = 5.48
addım  500: təlim itkisi = 1.390, validasiya itkisi = 1.571, çaşqınlıq = 4.81
addım  750: təlim itkisi = 1.260, validasiya itkisi = 1.561, çaşqınlıq = 4.76
addım 1000: təlim itkisi = 1.214, validasiya itkisi = 1.575, çaşqınlıq = 4.83
addım 1250: təlim itkisi = 1.207, validasiya itkisi = 1.585, çaşqınlıq = 4.88
addım 1500: təlim itkisi = 1.189, validasiya itkisi = 1.590, çaşqınlıq = 4.90
addım 1750: təlim itkisi = 1.184, validasiya itkisi = 1.600, çaşqınlıq = 4.95
addım 2000: təlim itkisi = 1.171, validasiya itkisi = 1.587, çaşqınlıq = 4.89
Ən yaxşı validasiya çaşqınlığı = 4.76

T = 0.2: maşın öyrənməsi daha yaxşı olaraq dəsti azaltmaq olar ki, həmişə bir neçə aldır. bu, daha çox ağac təlim dəstində bir neçə addım olar ki, həmişə bir az dəyişir. bunun üçün yaln

T = 0.8: maşın öyrənməsi boşluqlar çox qarılınğa (məsələn. sgd nimə entropiya fərqli model növbəti dəqiqliyi ilə seçin. 2. hər ən yaxşı bölgü saran səsvermə xətası tanılır. məsələn yox 

T = 1.5: maşın öyrənməsi boşleshlor-də. qəzlən a am.fambo. deyənin 32) 2–22? 165  y, dır. praktivdə ndən şəqlil ml-dən bütün dərsc nümunələrnə xərc f, amdabablarn : xəşarlayın. esdiyrə`,
    chapterId: "ch14",
    lessonId: "ch14.char-rnn",
    libraries: ["torch"],
  },
  {
    id: "ch14.code.tok",
    title: "Sıfırdan BPE",
    description: "Söz lüğəti və OOV, BPE birləşmələrinin öyrənilməsi, yeni sözlərin tokenləşdirilməsi və sıxılma.",
    language: "python",
    file: `${dir}/tokenization.py`,
    expectedOutput: `Sözlər: təlimdə 4,912 fərqli söz; validasiyadakı sözlərin 18.8%-i lüğətdə yoxdur (OOV)
İlk 12 birləşmə: l+ə, l+a, i+n, i+r, ▁+m, d+ə, ▁+b, ▁+s, y+a, d+a, ▁+a, ı+r
BPE lüğəti: 44 baza simvol + 600 birləşmə = 644 token
  öyrənmə            → ▁öyrənmə
  modellərin         → ▁model lərin
  transformerlərdən  → ▁t ra n s f or m er lər dən
  çatbotlarımızla    → ▁ç at b o t ları mı z la

Validasiyanın ilk 2000 sözü: simvollarla 13,442 token, BPE ilə 4,945 token (2.7 dəfə qısa), sözlərlə 2,000 token (lakin OOV problemi ilə)`,
    chapterId: "ch14",
    lessonId: "ch14.tokenization",
    libraries: [],
  },
  {
    id: "ch14.code.sentiment",
    title: "Sentiment: söz çantası vs GRU",
    description: "İnkar və “amma” olan sintetik rəylərdə logistik reqressiya (unigram, bigram), birtərəfli və ikitərəfli GRU.",
    language: "python",
    file: `${dir}/sentiment.py`,
    expectedOutput: `Nümunələr:
  “xidmət olduqca əla idi” → müsbət
  “musiqi yaxşı idi” → müsbət
  “xidmət olduqca yaxşı idi” → müsbət

Söz çantası + logistik reqressiya: test = 0.533; söz cütləri (bigram) ilə: 0.731
Birtərəfli GRU: test = 1.000 (20,130 parametr)
İkitərəfli GRU: test = 1.000 (39,074 parametr)
  “yemək pis deyildi” → P(müsbət) = 0.999
  “otaq gözəl idi, amma işçilər bərbad idi” → P(müsbət) = 0.000
  “qiymət zəif idi, amma kofe çox əla idi” → P(müsbət) = 1.000`,
    chapterId: "ch14",
    lessonId: "ch14.sentiment",
    libraries: ["torch", "scikit-learn"],
  },
  {
    id: "ch14.code.dates",
    title: "Ortaq modul: dates_data.py",
    description: "Sözlə yazılmış tarixlərin generatoru, simvol lüğətləri, müəllim məcburiyyəti ilə təlim və tam uyğunluq metriki.",
    language: "python",
    file: `${dir}/dates_data.py`,
    chapterId: "ch14",
    lessonId: "ch14.encoder-decoder",
    libraries: ["torch"],
  },
  {
    id: "ch14.code.seq2seq",
    title: "Diqqətsiz kodlayıcı–dekodlayıcı",
    description: "GRU kodlayıcı və dekodlayıcı, acgöz dekodlama, şüa axtarışı və daha böyük model ilə müqayisə.",
    language: "python",
    file: `${dir}/seq2seq_dates.py`,
    expectedOutput: `Nümunə: iyirmi səkkiz oktyabr min doqquz yüz altmış yeddi → 1967-10-28
Diqqətsiz kodlayıcı–dekodlayıcı (127,598 parametr):
  acgöz dekodlama:      tam uyğunluq = 0.362
  şüa axtarışı (k = 3): tam uyğunluq = 0.357 (ilk 300 test nümunəsi)
  eyni 300 nümunədə acgöz: 0.357
Daha böyük diqqətsiz model (284,990 parametr): acgöz tam uyğunluq = 0.954
  uzun girişlər (≥ 40 simvol): 0.962; qısa girişlər (< 30 simvol): 0.984
  “üç fevral min doqquz yüz əlli yeddi” → 1957-04-03 (düzgün: 1957-02-03)
  “iyirmi dörd mart min doqquz yüz doxsan altı” → 1996-03-28 (düzgün: 1996-03-24)
  “doqquz may iki min otuz beş” → 2035-05-09 (düzgün: 2035-05-09)`,
    chapterId: "ch14",
    lessonId: "ch14.encoder-decoder",
    libraries: ["torch"],
  },
  {
    id: "ch14.code.attention",
    title: "Diqqətli kodlayıcı–dekodlayıcı",
    description: "İkitərəfli kodlayıcı, Luong diqqəti, uzun və qısa girişlər üzrə dəqiqlik və diqqət çəkilərinin təfsiri.",
    language: "python",
    file: `${dir}/attention_dates.py`,
    expectedOutput: `Diqqətli kodlayıcı–dekodlayıcı (259,054 parametr): tam uyğunluq = 1.000 (diqqətsiz model: 0.362)
  uzun girişlər (≥ 40 simvol, 238): 1.000; qısa girişlər (< 30 simvol, 257): 1.000

“on beş mart iki min iyirmi dörd” → 2024-03-15
Hər çıxış simvolu üçün ən çox diqqət yetirilən giriş hissəsi:
  '2' ← …i min i… (çəki 1.00)
  '0' ← …i min i… (çəki 1.00)
  '2' ← …in iyir… (çəki 1.00)
  '4' ← …dörd… (çəki 1.00)
  '-' ← …iki min… (çəki 0.50)
  '0' ← …rt iki … (çəki 1.00)
  '3' ← …mart ik… (çəki 1.00)
  '-' ← …iki min… (çəki 1.00)
  '1' ← …ş mart … (çəki 1.00)
  '5' ← …n beş m… (çəki 1.00)`,
    chapterId: "ch14",
    lessonId: "ch14.attention",
    libraries: ["torch"],
  },
];

export const chapter14Media: z.input<typeof mediaAssetSchema>[] = [
  {
    id: "ch14.media.encoder-decoder-attention",
    type: "image",
    title: "Diqqət mexanizmli kodlayıcı–dekodlayıcı",
    src: "/media/ch14/encoder-decoder-attention.svg",
    alt: "Solda kodlayıcı giriş sözlərini oxuyur və hər söz üçün çıxış vektoru saxlayır. Sağda dekodlayıcı hər addımda bütün kodlayıcı çıxışlarına diqqət çəkiləri hesablayır, onların çəkili ortasını (kontekst) alır və növbəti simvolu proqnozlaşdırır. Diqqətsiz variantda isə bütün cümlə tək vektora sıxılır.",
    width: 960,
    height: 420,
    caption: "Diqqətsiz modeldə bütün cümlə bir vektordan keçir (darboğaz); diqqətli modeldə dekodlayıcı hər addımda girişin lazımi hissəsinə birbaşa baxır.",
    credit: "Platforma üçün orijinal diaqram",
    license: "CC BY 4.0",
    chapterId: "ch14",
  },
];
