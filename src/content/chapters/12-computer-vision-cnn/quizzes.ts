import type { z } from "zod";
import type { quizSchema } from "@/lib/schemas";

export const chapter12Quizzes: z.input<typeof quizSchema>[] = [
  {
    "id": "ch12.quiz.convolution",
    "title": "Bilik yoxlaması: Konvolyusiya",
    "description": "Filtrlər və formalar.",
    "chapterId": "ch12",
    "lessonId": "ch12.convolution",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "8×8 girişə 3×3 filtr, addım 2, doldurma 1 tətbiq olunur. Çıxış ölçüsü?",
        "options": [
          {
            "id": "a",
            "text": "4×4"
          },
          {
            "id": "b",
            "text": "6×6"
          },
          {
            "id": "c",
            "text": "8×8"
          }
        ],
        "correctOptionId": "a",
        "explanation": "⌊(8 + 2 − 3)/2⌋ + 1 = 4."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "32×32×3 şəkildən 32 əlamət xəritəsi çıxaran 3×3 Conv2d-nin neçə parametri var?",
        "options": [
          {
            "id": "a",
            "text": "896"
          },
          {
            "id": "b",
            "text": "100 milyon"
          },
          {
            "id": "c",
            "text": "288"
          }
        ],
        "correctOptionId": "a",
        "explanation": "(3·3·3 + 1)·32 = 896. Eyni çıxışlı tam bağlı qatda ~100 milyon olardı."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "Konvolyusiya qatının parametr sayı girişin eni və hündürlüyündən asılı deyil.",
        "answer": true,
        "explanation": "Eyni filtr bütün mövqelərdə istifadə olunur (çəkilərin bölüşdürülməsi)."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Şaquli kənar filtri “0” rəqəmində orta |cavab| 1.366, üfüqi filtr 0.564 verdi. Bu nə deməkdir?",
        "options": [
          {
            "id": "a",
            "text": "Bu şəkildə şaquli kənarlar daha çoxdur"
          },
          {
            "id": "b",
            "text": "Üfüqi filtr səhvdir"
          },
          {
            "id": "c",
            "text": "Şəkil boşdur"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Filtr öz naxışına oxşayan yerlərdə güclü cavab verir."
      }
    ]
  },
  {
    "id": "ch12.quiz.pooling-cnn",
    "title": "Bilik yoxlaması: Pooling və CNN",
    "description": "Pooling və invariantlıq.",
    "chapterId": "ch12",
    "lessonId": "ch12.pooling-cnn",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "[[1, 3], [4, 6]] pəncərəsinə 2×2 maks-pooling tətbiq olunur. Nəticə?",
        "options": [
          {
            "id": "a",
            "text": "6"
          },
          {
            "id": "b",
            "text": "3.5"
          },
          {
            "id": "c",
            "text": "1"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Maks-pooling ən böyük qiyməti götürür, orta pooling isə 3.5 verərdi."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Xətt 2×2 pəncərə daxilində 1 piksel sürüşəndə MaxPool çıxışı dəyişmədi, 2 piksel sürüşəndə isə 4 qiymət dəyişdi. Nəticə:",
        "options": [
          {
            "id": "a",
            "text": "Pooling yalnız qismən yerdəyişmə invariantlığı verir"
          },
          {
            "id": "b",
            "text": "Pooling tam invariantdır"
          },
          {
            "id": "c",
            "text": "Pooling heç bir invariantlıq vermir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Daha böyük invariantlıq üçün çoxlu pooling qatları və augmentasiya lazımdır."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "Test şəkilləri 1 piksel sürüşdürüldükdə MLP-nin dəqiqliyi 0.984-dən 0.500-ə, CNN-inki isə 0.987-dən 0.953-ə düşdü. Niyə CNN daha dayanıqlıdır?",
        "options": [
          {
            "id": "a",
            "text": "Filtrlər hər mövqedə eyni naxışı axtarır, pooling isə dəqiq yeri “unudur”"
          },
          {
            "id": "b",
            "text": "CNN-in parametri çoxdur"
          },
          {
            "id": "c",
            "text": "CNN daha uzun öyrədilib"
          }
        ],
        "correctOptionId": "a",
        "explanation": "MLP isə hər pikseli ayrıca əlamət kimi öyrənir."
      },
      {
        "id": "q4",
        "type": "true-false",
        "prompt": "Qlobal orta pooling hər əlamət xəritəsini bir ədədə endirir və tam bağlı qatın parametr sayını kəskin azaldır.",
        "answer": true,
        "explanation": "Müasir CNN-lər Flatten + böyük Dense əvəzinə bunu istifadə edir."
      }
    ]
  },
  {
    "id": "ch12.quiz.architectures",
    "title": "Bilik yoxlaması: Arxitekturalar",
    "description": "ResNet və digərləri.",
    "chapterId": "ch12",
    "lessonId": "ch12.architectures",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Qalıq bağlantısının (skip connection) çıxışı nədir?",
        "options": [
          {
            "id": "a",
            "text": "F(x) + x"
          },
          {
            "id": "b",
            "text": "F(x) · x"
          },
          {
            "id": "c",
            "text": "F(F(x))"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Blok yalnız girişdən “fərqi” öyrənir; qradiyent qısa yolla birbaşa axır."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Depthwise ayrıla bilən 3×3 konvolyusiya (128→256) adi konvolyusiyadan neçə dəfə az parametrlidir (nümunədə)?",
        "options": [
          {
            "id": "a",
            "text": "8.7"
          },
          {
            "id": "b",
            "text": "2"
          },
          {
            "id": "c",
            "text": "100"
          }
        ],
        "correctOptionId": "a",
        "explanation": "294 912 vs 33 920."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "SE (Squeeze-and-Excitation) bloku nə edir?",
        "options": [
          {
            "id": "a",
            "text": "Kanalların əhəmiyyətini öyrənib əlamət xəritələrini yenidən çəkiləndirir"
          },
          {
            "id": "b",
            "text": "Şəkli kiçildir"
          },
          {
            "id": "c",
            "text": "Yeni kanallar yaradır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Qlobal orta pooling → kiçik MLP → sigmoid → kanal çəkiləri."
      },
      {
        "id": "q4",
        "type": "true-false",
        "prompt": "Öncədən öyrədilmiş modeli istifadə edərkən şəkilləri modelin öyrədildiyi kimi ön emal etmək (ölçü, normallaşdırma) lazımdır.",
        "answer": true,
        "explanation": "TorchVision-da weights.transforms() bunu verir."
      },
      {
        "id": "q5",
        "type": "single-choice",
        "prompt": "Təlim zamanı GPU yaddaşını ən çox nə tutur?",
        "options": [
          {
            "id": "a",
            "text": "Geriyə yayılma üçün saxlanılan aralıq aktivasiyalar"
          },
          {
            "id": "b",
            "text": "Modelin kodu"
          },
          {
            "id": "c",
            "text": "Optimizatorun öyrənmə sürəti"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Ona görə təlim proqnozdan qat-qat çox yaddaş tələb edir; paket ölçüsünü kiçiltmək kömək edir."
      }
    ]
  },
  {
    "id": "ch12.quiz.detection",
    "title": "Bilik yoxlaması: Aşkarlama",
    "description": "IoU, NMS, detektorlar.",
    "chapterId": "ch12",
    "lessonId": "ch12.detection",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Təsnifat + lokalizasiya modelinin itkisi necə qurulur?",
        "options": [
          {
            "id": "a",
            "text": "Çarpaz entropiya (sinif) + MSE və ya IoU itkisi (qutu), çəkili cəm"
          },
          {
            "id": "b",
            "text": "Yalnız çarpaz entropiya"
          },
          {
            "id": "c",
            "text": "Yalnız MSE"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Nümunədə: cross_entropy + 5 · mse."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "[10, 10, 50, 50] və [12, 8, 52, 48] qutularının IoU-su 0.822-dir. NMS IoU həddi 0.85 olarsa, zəif qutu silinirmi?",
        "options": [
          {
            "id": "a",
            "text": "Xeyr, IoU həddən kiçikdir"
          },
          {
            "id": "b",
            "text": "Bəli"
          },
          {
            "id": "c",
            "text": "NMS IoU-dan istifadə etmir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Ona görə 0.85 həddində bütün 6 qutu saxlanıldı — eyni obyektə bir neçə qutu qaldı."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "YOLO kimi bir-mərhələli detektorlar adətən iki-mərhələli (Faster R-CNN) detektorlardan sürətlidir.",
        "answer": true,
        "explanation": "Bütün qutular bir keçiddə proqnozlaşdırılır."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "mAP@0.5 nə deməkdir?",
        "options": [
          {
            "id": "a",
            "text": "IoU ≥ 0.5 olan proqnozlar düzgün sayılmaqla siniflər üzrə orta AP"
          },
          {
            "id": "b",
            "text": "Dəqiqliyin yarısı"
          },
          {
            "id": "c",
            "text": "0.5 əminlik həddində dəqiqlik"
          }
        ],
        "correctOptionId": "a",
        "explanation": "COCO metriki isə IoU 0.5–0.95 aralığında ortalanır."
      }
    ]
  },
  {
    "id": "ch12.quiz.segmentation",
    "title": "Bilik yoxlaması: Seqmentasiya",
    "description": "FCN və U-Net.",
    "chapterId": "ch12",
    "lessonId": "ch12.segmentation",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Semantik və nüsxə seqmentasiyasının fərqi nədir?",
        "options": [
          {
            "id": "a",
            "text": "Nüsxə seqmentasiyası eyni sinfin fərqli obyektlərini də ayırır"
          },
          {
            "id": "b",
            "text": "Fərq yoxdur"
          },
          {
            "id": "c",
            "text": "Semantik seqmentasiya qutu verir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Semantik seqmentasiyada bütün maşınlar eyni “maşın” sinfidir."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "ConvTranspose2d(k=2, s=2) 8×8 xəritəni hansı ölçüyə çevirir?",
        "options": [
          {
            "id": "a",
            "text": "16×16"
          },
          {
            "id": "b",
            "text": "4×4"
          },
          {
            "id": "c",
            "text": "8×8"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Transpozisiyalı konvolyusiya yuxarı-seçmə edir."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "Qısa yolsuz kodlayıcı–dekodlayıcı mIoU 0.543, U-Net isə 0.924 verdi. Qısa yollar nə verir?",
        "options": [
          {
            "id": "a",
            "text": "Kodlayıcının dəqiq fəza detallarını dekodlayıcıya ötürür"
          },
          {
            "id": "b",
            "text": "Parametrləri azaldır"
          },
          {
            "id": "c",
            "text": "Təlimi yavaşladır"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Xüsusən dairələrin kənarları (IoU 0.106 → 0.873) bərpa olundu."
      },
      {
        "id": "q4",
        "type": "true-false",
        "prompt": "Piksel dəqiqliyi seqmentasiya üçün yanıltıcı ola bilər, çünki fon piksellərinin payı çox böyükdür.",
        "answer": true,
        "explanation": "Qısa yolsuz modelin piksel dəqiqliyi 0.932 idi, dairələr üzrə IoU isə cəmi 0.106."
      }
    ]
  },
  {
    "id": "ch12.quiz.final",
    "title": "Fəsil 12 — yekun test",
    "description": "Kompüter görməsi və CNN-lər. Keçid balı: 70%.",
    "chapterId": "ch12",
    "passingScore": 0.7,
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "CNN-in tam bağlı şəbəkədən əsas üstünlükləri hansılardır?",
        "options": [
          {
            "id": "a",
            "text": "Lokal bağlantılar və çəkilərin bölüşdürülməsi: daha az parametr və yerdəyişməyə dözümlülük"
          },
          {
            "id": "b",
            "text": "Daha çox parametr"
          },
          {
            "id": "c",
            "text": "Şəkilləri düzləşdirmək"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Konvolyusiya qatı eyni filtri bütün mövqelərdə tətbiq edir."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Hər Conv qatından sonra pooling və filtr sayının ikiqat artırılması nəyə xidmət edir?",
        "options": [
          {
            "id": "a",
            "text": "Fəza ölçüsü kiçildikcə əlamətlərin sayını artırmaq, hesablamanı balanslaşdırmaq"
          },
          {
            "id": "b",
            "text": "Şəkli böyütmək"
          },
          {
            "id": "c",
            "text": "Parametrləri sıfırlamaq"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Klassik nümunə: 64 → 128 → 256 → 512 filtr."
      },
      {
        "id": "q3",
        "type": "multiple-choice",
        "prompt": "Hansılar qalıq bağlantılarının üstünlükləridir?",
        "options": [
          {
            "id": "a",
            "text": "Qradiyent qısa yolla birbaşa axır"
          },
          {
            "id": "b",
            "text": "Blok başlanğıcda eynilik funksiyasına yaxındır"
          },
          {
            "id": "c",
            "text": "Yüzlərlə qatlı şəbəkələrin təlimi mümkün olur"
          },
          {
            "id": "d",
            "text": "Parametr sayı sıfıra enir"
          }
        ],
        "correctOptionIds": [
          "a",
          "b",
          "c"
        ],
        "explanation": "ResNet-152 bu sayədə öyrədilə bildi."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Öz ResNet-34 implementasiyamızın parametr sayı TorchVision-unkı ilə eyni çıxdı (21 797 672). Bu nəyi təsdiqləyir?",
        "options": [
          {
            "id": "a",
            "text": "Arxitektura düzgün qurulub"
          },
          {
            "id": "b",
            "text": "Çəkilər yüklənib"
          },
          {
            "id": "c",
            "text": "Model öyrədilib"
          }
        ],
        "correctOptionId": "a",
        "explanation": "weights=None ilə yalnız quruluş yaradılır, yükləmə olmur."
      },
      {
        "id": "q5",
        "type": "true-false",
        "prompt": "Lokalizasiya modelinin qutu çıxışında sigmoid istifadəsi koordinatları 0–1 aralığında saxlayır.",
        "answer": true,
        "explanation": "Hədəflər də şəklin ölçüsünə bölünərək normallaşdırılıb."
      },
      {
        "id": "q6",
        "type": "single-choice",
        "prompt": "NMS IoU həddi çox aşağı seçilərsə nə baş verə bilər?",
        "options": [
          {
            "id": "a",
            "text": "Bir-birinə yaxın fərqli obyektlərin qutuları da silinə bilər"
          },
          {
            "id": "b",
            "text": "Daha çox təkrar qutu qalar"
          },
          {
            "id": "c",
            "text": "Heç nə dəyişməz"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Çox yüksək hədd isə eyni obyektə bir neçə qutu saxlayır."
      },
      {
        "id": "q7",
        "type": "single-choice",
        "prompt": "Augmentasiya (±1 piksel) sürüşdürülmüş testdə dəqiqliyi 0.953-dən 0.964-ə qaldırdı, adi testdə isə 0.987-dən 0.967-yə endirdi. Bunu necə şərh etmək olar?",
        "options": [
          {
            "id": "a",
            "text": "Augmentasiya dayanıqlılıq verir, lakin bu qısa təlimdə adi şəkillərdə bir az dəqiqlik itirildi"
          },
          {
            "id": "b",
            "text": "Augmentasiya həmişə zərərlidir"
          },
          {
            "id": "c",
            "text": "Nəticələr təsadüfdür"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Daha uzun təlim və daha zəngin augmentasiya ilə bu kompromis dəyişə bilər — təcrübə ilə yoxlayın."
      },
      {
        "id": "q8",
        "type": "single-choice",
        "prompt": "Seqmentasiya şəbəkəsinin son qatı adətən necədir?",
        "options": [
          {
            "id": "a",
            "text": "1×1 konvolyusiya: hər piksel üçün sinif balları"
          },
          {
            "id": "b",
            "text": "Böyük tam bağlı qat"
          },
          {
            "id": "c",
            "text": "Maks-pooling"
          }
        ],
        "correctOptionId": "a",
        "explanation": "İtki — hər piksel üzrə çarpaz entropiya."
      },
      {
        "id": "q9",
        "type": "single-choice",
        "prompt": "Mövcud öncədən öyrədilmiş modeli az məlumatlı yeni şəkil tapşırığına uyğunlaşdırmağın tipik yolu:",
        "options": [
          {
            "id": "a",
            "text": "Başlığı dəyişib əvvəlcə yalnız onu, sonra yuxarı qatları kiçik η ilə öyrətmək"
          },
          {
            "id": "b",
            "text": "Bütün modeli sıfırdan öyrətmək"
          },
          {
            "id": "c",
            "text": "Modeli olduğu kimi istifadə etmək"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Fəsil 11-dəki köçürmə öyrənməsi; şəkillərdə aşağı qatların əlamətləri çox ümumidir."
      },
      {
        "id": "q10",
        "type": "true-false",
        "prompt": "Tam konvolyusiya şəbəkəsi istənilən ölçülü girişi qəbul edə bilir.",
        "answer": true,
        "explanation": "Tam bağlı qat olmadığından giriş ölçüsünə bağlı forma məhdudiyyəti yoxdur."
      }
    ]
  }
];
