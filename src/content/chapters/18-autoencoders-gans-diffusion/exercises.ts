import type { z } from "zod";
import type { exerciseSchema } from "@/lib/schemas";

export const chapter18Exercises: z.input<typeof exerciseSchema>[] = [
  {
    "id": "ch18.ex.ae-pretrain",
    "title": "Avtokodlayıcı ilə öncədən öyrətmə",
    "prompt": "autoencoders.py-dəki çoxqatlı avtokodlayıcının kodlayıcısını götürün və onun üzərində 10 sinifli təsnifatçı qurun. Yalnız 50 etiketli şəkillə (a) kodlayıcı dondurulmuş, (b) incə tənzimlənən və (c) sıfırdan öyrədilmiş eyni şəbəkəni müqayisə edin.",
    "kind": "coding",
    "difficulty": "intermediate",
    "estimatedDuration": 40,
    "chapterId": "ch18",
    "lessonId": "ch18.autoencoders"
  },
  {
    "id": "ch18.ex.masking-ae",
    "title": "Silinmiş piksellərin bərpası",
    "prompt": "denoising_sparse.py-də Qauss küyü əvəzinə şəkillərin təsadüfi 4×4 hissəsini silin (sıfırlayın). Model silinmiş hissəni bərpa edə bilirmi? Bu tapşırıq MAE (Fəsil 16) ilə necə əlaqəlidir?",
    "kind": "coding",
    "difficulty": "intermediate",
    "estimatedDuration": 35,
    "chapterId": "ch18",
    "lessonId": "ch18.variants"
  },
  {
    "id": "ch18.ex.beta-vae",
    "title": "β-VAE",
    "prompt": "vae.py-də itkini bərpa + β·KL edin və β = 0.1, 1, 4 üçün bərpa itkisini, KL-i və generasiya edilmiş nümunələrin keyfiyyətini müqayisə edin. Gizli fəzanın 2 ölçüsünü qrafikdə rəqəmlərin rəngi ilə göstərin.",
    "kind": "research",
    "difficulty": "advanced",
    "estimatedDuration": 45,
    "chapterId": "ch18",
    "lessonId": "ch18.vae"
  },
  {
    "id": "ch18.ex.gan-collapse",
    "title": "Rejim çöküşünü yaradın",
    "prompt": "gan.py-də Adam-ın β₁-ni 0.9 edin, öyrənmə sürətini 1e-2-yə qaldırın və diskriminatoru generatordan 5 dəfə tez-tez yeniləyin. Rejimlərin sayı və keyfiyyət necə dəyişir? Sonra WGAN-GP itkisini sınayın.",
    "kind": "research",
    "difficulty": "advanced",
    "estimatedDuration": 50,
    "chapterId": "ch18",
    "lessonId": "ch18.gan"
  },
  {
    "id": "ch18.ex.ddpm-digits",
    "title": "Rəqəmlər üçün DDPM",
    "prompt": "diffusion.py-ni 8×8 rəqəmlərə uyğunlaşdırın (64 ölçülü giriş, daha böyük MLP və ya kiçik U-Net). 16 nümunə yaradıb digits_data.ascii_digit ilə göstərin. Sonra sinfi şərt kimi əlavə edin və təsnifatçısız istiqamətləndirmə ilə istədiyiniz rəqəmi yaradın.",
    "kind": "coding",
    "difficulty": "advanced",
    "estimatedDuration": 60,
    "chapterId": "ch18",
    "lessonId": "ch18.diffusion"
  }
];
