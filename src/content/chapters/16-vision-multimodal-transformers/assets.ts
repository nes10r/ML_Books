import type { z } from "zod";
import type { codeExampleSchema, mediaAssetSchema } from "@/lib/schemas";

const dir = "chapters/16-vision-multimodal-transformers/code";

/** Expected outputs were produced with Python 3.11, PyTorch 2.12 (CPU), TorchVision 0.27, SciPy 1.16. */
export const chapter16CodeExamples: z.input<typeof codeExampleSchema>[] = [
  {
    id: "ch16.code.data",
    title: "Ortaq modul: digits_data.py",
    description: "8×8 rəqəmlər (N, 1, 8, 8), dəqiqlik və təlim funksiyası. Digər skriptlərlə eyni qovluqda saxlayın.",
    language: "python",
    file: `${dir}/digits_data.py`,
    chapterId: "ch16",
    lessonId: "ch16.vit",
    libraries: ["torch", "scikit-learn"],
  },
  {
    id: "ch16.code.vit",
    title: "Kiçik ViT və CNN",
    description: "Yamaq yerləşdirməsinin konvolyusiyaya ekvivalentliyi, kiçik ViT və CNN-in bütün və az məlumatla müqayisəsi, ViT-B/16-nın ölçüsü.",
    language: "python",
    file: `${dir}/vit_digits.py`,
    expectedOutput: `8×8 şəkil → 16 yamaq × 4 piksel; unfold + Linear = Conv2d(k=2, s=2): True
CNN              bütün təlim (1347) : test = 0.969, parametr = 56,394
CNN              cəmi 300 şəkil     : test = 0.827, parametr = 56,394
ViT (yamaq 2×2)  bütün təlim (1347) : test = 0.822, parametr = 136,138
ViT (yamaq 2×2)  cəmi 300 şəkil     : test = 0.580, parametr = 136,138

torchvision ViT-B/16 (çəkisiz): 86.6 M parametr; 224×224 şəkil → (224/16)² = 196 yamaq + [CLS] = 197 token`,
    chapterId: "ch16",
    lessonId: "ch16.vit",
    libraries: ["torch", "torchvision", "scikit-learn"],
  },
  {
    id: "ch16.code.efficient",
    title: "Swin, DETR, Perceiver hesablamaları",
    description: "Qlobal və pəncərəli diqqətin dəyəri, yamaqların birləşdirilməsi, DETR-in Macar uyğunlaşdırması, Perceiver-in çarpaz diqqəti.",
    language: "python",
    file: `${dir}/efficient_vision.py`,
    expectedOutput: `Diqqət matrisinin ölçüsü (skalyar hasillərin sayı), d nəzərə alınmadan:
  14×14 =   196 token: qlobal =       38,416, 7×7 pəncərə =     9,604 (4 dəfə az)
  28×28 =   784 token: qlobal =      614,656, 7×7 pəncərə =    38,416 (16 dəfə az)
  56×56 =  3136 token: qlobal =    9,834,496, 7×7 pəncərə =   153,664 (64 dəfə az)

Yamaqların birləşdirilməsi (patch merging): (1, 56, 56, 96) → (1, 28, 28, 384) → xətti qat → (1, 28, 28, 192)
Swin mərhələləri: 56×56×96 → 28×28×192 → 14×14×384 → 7×7×768 (CNN kimi piramida)

DETR uyğunlaşdırması (sorğu → həqiqi obyekt): [(0, 1), (2, 0)]
Uyğun gəlməyən sorğular “obyekt yoxdur” sinfinə öyrədilir: [1, 3] — NMS lazım deyil

Perceiver: 50,000 girişli diqqət → özünə diqqət 2.5e+09 hasil, gizli massivlə çarpaz diqqət 1.3e+07 hasil`,
    chapterId: "ch16",
    lessonId: "ch16.efficient",
    libraries: ["torch", "torchvision", "scipy", "numpy"],
  },
  {
    id: "ch16.code.mae",
    title: "MAE öncədən öyrətmə",
    description: "75% yamaq maskalı avtokodlayıcı, bərpa xətası və 50/300/1347 etiketlə xətti yoxlama.",
    language: "python",
    file: `${dir}/mae_pretraining.py`,
    expectedOutput: `MAE dövr  1: gizlədilmiş 75% yamağın orta bərpa xətası (MSE) = 0.1081
MAE dövr 20: gizlədilmiş 75% yamağın orta bərpa xətası (MSE) = 0.0718
MAE dövr 60: gizlədilmiş 75% yamağın orta bərpa xətası (MSE) = 0.0544
Müqayisə: hər pikseli orta qiymətlə əvəz etmək MSE = 0.1413

Xətti yoxlama (kodlayıcı dondurulub, yalnız xətti təsnifatçı öyrədilir):
    50 etiketli şəkil: təsadüfi kodlayıcı = 0.251, MAE kodlayıcısı = 0.656
   300 etiketli şəkil: təsadüfi kodlayıcı = 0.338, MAE kodlayıcısı = 0.802
  1347 etiketli şəkil: təsadüfi kodlayıcı = 0.387, MAE kodlayıcısı = 0.858`,
    chapterId: "ch16",
    lessonId: "ch16.self-supervised",
    libraries: ["torch", "scikit-learn"],
  },
  {
    id: "ch16.code.clip",
    title: "Rəqəmlər üçün kiçik CLIP",
    description: "CNN şəkil kodlayıcısı + GRU mətn kodlayıcısı, simmetrik InfoNCE, öyrənilən temperatur, sıfır-nümunəli təsnifat və mətn → şəkil axtarışı.",
    language: "python",
    file: `${dir}/clip_digits.py`,
    expectedOutput: `dövr  1: orta kontrastiv itki = 4.184, temperatur miqyası = 7.2
dövr 10: orta kontrastiv itki = 2.033, temperatur miqyası = 8.8
dövr 30: orta kontrastiv itki = 1.961, temperatur miqyası = 10.2
Qeyd: 64-lük paketdə hər rəqəm orta hesabla ~6.4 dəfə olur, şəkil eyni rəqəmin təsvirlərini ayıra bilmir — itkinin minimumu təxminən ln 6.4 = 1.86

Sıfır-nümunəli təsnifat (heç bir sinif başlığı öyrədilmədi, şablon: “şəkildə {} rəqəmi görünür”): test = 0.987
Mətn → şəkil axtarışı: “… rəqəmi görünür” sorğuları üçün ilk 5 nəticənin dəqiqliyi = 1.000
“şəkildə yeddi rəqəmi görünür” → ən oxşar 8 şəklin həqiqi etiketləri: [7, 7, 7, 7, 7, 7, 7, 7]`,
    chapterId: "ch16",
    lessonId: "ch16.clip",
    libraries: ["torch", "scikit-learn"],
  },
];

export const chapter16Media: z.input<typeof mediaAssetSchema>[] = [
  {
    id: "ch16.media.vit-clip",
    type: "image",
    title: "ViT və CLIP",
    src: "/media/ch16/vit-clip.svg",
    alt: "Solda: şəkil 9 yamağa bölünür, yamaqlar xətti qatla vektora çevrilir, [CLS] tokeni və mövqe yerləşdirmələri əlavə olunur və transformer kodlayıcısına verilir. Sağda: CLIP-in şəkil və mətn kodlayıcıları; paketdəki bütün şəkil–mətn cütlərinin oxşarlıq matrisi, diaqonal (uyğun cütlər) vurğulanıb.",
    width: 960,
    height: 420,
    caption: "ViT şəkli “söz” ardıcıllığına çevirir; CLIP şəkil və mətnləri eyni fəzaya yerləşdirir ki, uyğun cütlər yaxın olsun.",
    credit: "Platforma üçün orijinal diaqram",
    license: "CC BY 4.0",
    chapterId: "ch16",
  },
];
