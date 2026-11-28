import type { z } from "zod";
import type { exerciseSchema } from "@/lib/schemas";

export const chapter12Exercises: z.input<typeof exerciseSchema>[] = [
  {
    "id": "ch12.ex.custom-filters",
    "title": "Filtrləri öyrənmək",
    "prompt": "cnn_digits.py-dəki CNN-in birinci Conv qatının 16 filtrini (3×3) şəkil kimi göstərin. Sonra bir neçə test şəkli üçün bu qatın əlamət xəritələrini çəkin. Hansı filtrlər kənar detektoruna bənzəyir?",
    "kind": "coding",
    "difficulty": "intermediate",
    "estimatedDuration": 30,
    "chapterId": "ch12",
    "lessonId": "ch12.convolution"
  },
  {
    "id": "ch12.ex.augment",
    "title": "Augmentasiya təcrübəsi",
    "prompt": "cnn_digits.py-də augmentasiyalı modeli 30 əvəzinə 80 dövr öyrədin və ±1 sürüşmə ilə yanaşı kiçik fırlanmalar (torchvision.transforms.v2.RandomAffine) əlavə edin. Adi və sürüşdürülmüş testlərdə nəticə necə dəyişir?",
    "kind": "research",
    "difficulty": "intermediate",
    "estimatedDuration": 35,
    "chapterId": "ch12",
    "lessonId": "ch12.pooling-cnn"
  },
  {
    "id": "ch12.ex.transfer-resnet",
    "title": "Öncədən öyrədilmiş ResNet ilə köçürmə",
    "prompt": "İnternet varsa: torchvision.models.resnet18(weights=\"DEFAULT\") yükləyin, son qatı 10 sinifli yeni qatla əvəz edin və CIFAR-10-un 2 000 şəkilli alt dəstində (a) yalnız son qatı, (b) son blok + son qatı öyrədin. Sıfırdan öyrədilmiş eyni ResNet-18 ilə müqayisə edin.",
    "kind": "research",
    "difficulty": "advanced",
    "estimatedDuration": 60,
    "chapterId": "ch12",
    "lessonId": "ch12.architectures"
  },
  {
    "id": "ch12.ex.giou",
    "title": "IoU itkisi",
    "prompt": "localization.py-də qutu itkisini MSE əvəzinə 1 − IoU (torchvision.ops.generalized_box_iou_loss) ilə əvəz edin. Orta IoU və IoU ≥ 0.7 olan payı müqayisə edin. Niyə IoU itkisi qutunun ölçüsünə daha həssasdır?",
    "kind": "coding",
    "difficulty": "advanced",
    "estimatedDuration": 40,
    "chapterId": "ch12",
    "lessonId": "ch12.detection"
  },
  {
    "id": "ch12.ex.dice",
    "title": "Dice itkisi və balanssız siniflər",
    "prompt": "segmentation.py-də çarpaz entropiyaya Dice itkisi əlavə edin (1 − 2|A∩B| / (|A| + |B|), hər sinif üçün yumşaq versiya). Qısa yolsuz modelin dairələr üzrə IoU-su yaxşılaşırmı? Nəticəni sinif balanssızlığı ilə izah edin.",
    "kind": "coding",
    "difficulty": "advanced",
    "estimatedDuration": 40,
    "chapterId": "ch12",
    "lessonId": "ch12.segmentation"
  }
];
