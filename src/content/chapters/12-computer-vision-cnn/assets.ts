import type { z } from "zod";
import type { codeExampleSchema, mediaAssetSchema } from "@/lib/schemas";

const dir = "chapters/12-computer-vision-cnn/code";

/** Expected outputs were produced with Python 3.11, PyTorch 2.12 (CPU), TorchVision 0.27, scikit-learn 1.8. */
export const chapter12CodeExamples: z.input<typeof codeExampleSchema>[] = [
  {
    id: "ch12.code.conv",
    title: "Konvolyusiyanın əsasları",
    description: "Əl ilə konvolyusiya və F.conv2d, kənar filtrləri, çıxış forması düsturu, Conv2d və tam bağlı qatın parametrləri.",
    language: "python",
    file: `${dir}/conv_basics.py`,
    expectedOutput: `Əl ilə və F.conv2d eynidir: True | çıxış forması: (6, 6)
Şaquli kənar filtri (yuvarlaqlaşdırılmış):
 tensor([[-2.1000, -1.7000,  0.9000,  0.2000,  0.4000,  1.7000],
        [-2.5000, -0.6000,  1.9000, -1.1000, -0.7000,  2.1000],
        [-2.2000,  0.6000,  2.2000, -1.6000, -1.5000,  1.8000],
        [-1.9000,  0.8000,  1.9000, -1.8000, -1.4000,  1.8000],
        [-2.1000,  0.4000,  1.4000, -1.8000, -0.2000,  2.1000],
        [-1.9000, -0.8000,  0.6000, -0.4000,  0.9000,  1.5000]])
Orta |cavab|: şaquli filtr = 1.366, üfüqi filtr = 0.564

Çıxış forması: (H + 2p − k) / s + 1
  k=3, s=1, p=0: 8×8 → 6×6
  k=3, s=1, p=1: 8×8 → 8×8
  k=3, s=2, p=1: 8×8 → 4×4
  k=5, s=1, p=2: 8×8 → 8×8
  k=2, s=2, p=0: 8×8 → 4×4

32×32×3 şəkil → 32 xəritə: Conv2d parametri = 896, eyni çıxışlı tam bağlı qat = 100,696,064
Conv2d çəki forması (çıxış, giriş, h, w): (32, 3, 3, 3)`,
    chapterId: "ch12",
    lessonId: "ch12.convolution",
    libraries: ["torch", "scikit-learn"],
  },
  {
    id: "ch12.code.pooling",
    title: "Pooling",
    description: "Maks və orta pooling, pəncərə daxilində və sərhəddən keçən yerdəyişmə, qlobal orta pooling.",
    language: "python",
    file: `${dir}/pooling.py`,
    expectedOutput: `Giriş:
 tensor([[1., 3., 2., 1.],
        [4., 6., 5., 0.],
        [7., 2., 9., 8.],
        [1., 0., 3., 4.]])
MaxPool2d(2):
 tensor([[6., 5.],
        [7., 9.]])
AvgPool2d(2):
 tensor([[3.5000, 2.0000],
        [2.5000, 6.0000]])
1 piksel sağa: dəyişən piksellər =  8 / 64, dəyişən MaxPool çıxışları = 0 / 16
2 piksel sağa: dəyişən piksellər =  8 / 64, dəyişən MaxPool çıxışları = 4 / 16

Qlobal orta pooling: (2, 64, 7, 7) → (2, 64, 1, 1) → flatten → (2, 64)`,
    chapterId: "ch12",
    lessonId: "ch12.pooling-cnn",
    libraries: ["torch"],
  },
  {
    id: "ch12.code.cnn",
    title: "Rəqəmlər üçün CNN və MLP",
    description: "Kiçik CNN və MLP: parametrlər, dəqiqlik, sürüşdürülmüş şəkillərə dözümlülük və augmentasiya.",
    language: "python",
    file: `${dir}/cnn_digits.py`,
    expectedOutput: `MLP                : parametr = 26,122, test = 0.984, 1 piksel sürüşdürülmüş test = 0.500
CNN                : parametr = 23,946, test = 0.987, 1 piksel sürüşdürülmüş test = 0.953
CNN + augmentasiya : parametr = 23,946, test = 0.967, 1 piksel sürüşdürülmüş test = 0.964`,
    chapterId: "ch12",
    lessonId: "ch12.pooling-cnn",
    libraries: ["torch", "scikit-learn"],
  },
  {
    id: "ch12.code.arch",
    title: "ResNet-34, depthwise konvolyusiya, SE",
    description: "Qalıq bloku ilə ResNet-34, TorchVision modellərinin ölçüləri, depthwise ayrıla bilən konvolyusiya və SE bloku.",
    language: "python",
    file: `${dir}/architectures.py`,
    expectedOutput: `Öz ResNet-34: 21,797,672 parametr, çıxış (1, 1000)
torchvision resnet34 (çəkisiz): 21,797,672 parametr
Giriş blokundan sonra forma: (1, 64, 56, 56) (224 → 56: addım 2 + maks-pooling 2)

TorchVision modelləri (weights=None — yükləmə tələb etmir):
  resnet18            :   11.7 M parametr
  resnet50            :   25.6 M parametr
  mobilenet_v3_small  :    2.5 M parametr
  efficientnet_b0     :    5.3 M parametr
  convnext_tiny       :   28.6 M parametr

3×3 konvolyusiya 128→256: adi = 294,912, depthwise ayrıla bilən = 33,920 (8.7 dəfə az)
SE bloku (256 kanal, r=16): 8,464 parametr, forma dəyişmir: (2, 256, 14, 14)`,
    chapterId: "ch12",
    lessonId: "ch12.architectures",
    libraries: ["torch", "torchvision"],
  },
  {
    id: "ch12.code.loc",
    title: "Lokalizasiya, IoU və NMS",
    description: "Sintetik şəkillərdə sinif + qutu proqnozlaşdıran CNN; torchvision.ops ilə IoU və NMS.",
    language: "python",
    file: `${dir}/localization.py`,
    expectedOutput: `Təsnifat dəqiqliyi = 1.000, orta IoU = 0.837, IoU ≥ 0.5 olan payı = 0.995

IoU(qutu 0, qutu 1) = 0.822 | IoU(qutu 0, qutu 3) = 0.0
NMS (IoU həddi 0.5): saxlanılan qutular = [3, 0, 5]
NMS (IoU həddi 0.7): saxlanılan qutular = [3, 0, 2, 5]
NMS (IoU həddi 0.85): saxlanılan qutular = [3, 0, 1, 2, 4, 5]`,
    chapterId: "ch12",
    lessonId: "ch12.detection",
    libraries: ["torch", "torchvision"],
  },
  {
    id: "ch12.code.seg",
    title: "Kiçik U-Net",
    description: "Transpozisiyalı konvolyusiya, qısa yollu və qısa yolsuz kodlayıcı–dekodlayıcı, piksel dəqiqliyi və mIoU.",
    language: "python",
    file: `${dir}/segmentation.py`,
    expectedOutput: `ConvTranspose2d(k=2, s=2): (1, 8, 8, 8) → (1, 4, 16, 16)
ConvTranspose2d(k=3, s=2, p=1, op=1): (1, 8, 8, 8) → (1, 4, 16, 16)
kodlayıcı–dekodlayıcı (qısa yolsuz) : piksel dəqiqliyi = 0.932, IoU fon/kvadrat/dairə = [0.988, 0.535, 0.106], mIoU = 0.543
U-Net (qısa yollarla)               : piksel dəqiqliyi = 0.991, IoU fon/kvadrat/dairə = [0.998, 0.901, 0.873], mIoU = 0.924`,
    chapterId: "ch12",
    lessonId: "ch12.segmentation",
    libraries: ["torch"],
  },
];

export const chapter12Media: z.input<typeof mediaAssetSchema>[] = [
  {
    id: "ch12.media.cnn-architecture",
    type: "image",
    title: "Tipik CNN arxitekturası",
    src: "/media/ch12/cnn-architecture.svg",
    alt: "Soldan sağa: giriş şəkli, iki konvolyusiya və pooling bloku — hər blokda əlamət xəritələri kiçilir, sayı isə artır — sonra qlobal orta pooling, tam bağlı qat və softmax çıxışı. Aşağıda aşağı qatların kənarları, yuxarı qatların isə mürəkkəb formaları tanıdığı göstərilib.",
    width: 960,
    height: 400,
    caption: "Fəza ölçüsü kiçilir, kanalların (əlamətlərin) sayı artır: şəbəkə pikselləri tədricən mənaya çevirir.",
    credit: "Platforma üçün orijinal diaqram",
    license: "CC BY 4.0",
    chapterId: "ch12",
  },
];
