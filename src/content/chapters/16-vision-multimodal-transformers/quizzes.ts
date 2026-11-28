import type { z } from "zod";
import type { quizSchema } from "@/lib/schemas";

export const chapter16Quizzes: z.input<typeof quizSchema>[] = [
  {
    "id": "ch16.quiz.vit",
    "title": "Bilik yoxlaması: ViT",
    "description": "Yamaqlar və induktiv meyl.",
    "chapterId": "ch16",
    "lessonId": "ch16.vit",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "224×224 şəkil 16×16 yamaqlara bölünəndə ViT-in ardıcıllığı neçə tokendən ibarətdir?",
        "options": [
          {
            "id": "a",
            "text": "197 (196 yamaq + [CLS])"
          },
          {
            "id": "b",
            "text": "224"
          },
          {
            "id": "c",
            "text": "16"
          }
        ],
        "correctOptionId": "a",
        "explanation": "(224/16)² = 196."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Yamaq yerləşdirməsi hansı qata ekvivalentdir?",
        "options": [
          {
            "id": "a",
            "text": "Nüvəsi və addımı yamaq ölçüsünə bərabər konvolyusiya"
          },
          {
            "id": "b",
            "text": "Maks-pooling"
          },
          {
            "id": "c",
            "text": "LayerNorm"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Skriptdə unfold + Linear ilə Conv2d(k=2, s=2) eyni nəticəni verdi."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "Kiçik ViT bütün təlim dəstində 0.822, CNN 0.969 verdi. Əsas səbəb:",
        "options": [
          {
            "id": "a",
            "text": "ViT-in lokallıq və yerdəyişməyə dözümlülük kimi induktiv meylləri yoxdur, onları məlumatdan öyrənməlidir"
          },
          {
            "id": "b",
            "text": "ViT-in parametri azdır"
          },
          {
            "id": "c",
            "text": "ViT səhv yazılıb"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Böyük məlumatda (yüz milyonlarla şəkil) ViT CNN-i üstələyir."
      },
      {
        "id": "q4",
        "type": "true-false",
        "prompt": "ViT-də mövqe yerləşdirmələri olmasa, model yamaqların yerini bilməz.",
        "answer": true,
        "explanation": "Özünə diqqət sıraya görə dəyişməzdir (Fəsil 15)."
      }
    ]
  },
  {
    "id": "ch16.quiz.efficient",
    "title": "Bilik yoxlaması: DeiT, Swin, DETR",
    "description": "Səmərəli görmə transformerləri.",
    "chapterId": "ch16",
    "lessonId": "ch16.efficient",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "DeiT ViT-i ImageNet-də (əlavə məlumatsız) necə uğurla öyrətdi?",
        "options": [
          {
            "id": "a",
            "text": "Güclü augmentasiya, requlyarlaşdırma və CNN müəllimdən distillyasiya ilə"
          },
          {
            "id": "b",
            "text": "Daha çox qatla"
          },
          {
            "id": "c",
            "text": "Yamaqsız"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Distillyasiya tokeni müəllimin proqnozunu təqlid edir."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "56×56 token üçün 7×7 pəncərəli diqqət qlobal diqqətdən neçə dəfə az skalyar hasil tələb edir?",
        "options": [
          {
            "id": "a",
            "text": "64"
          },
          {
            "id": "b",
            "text": "7"
          },
          {
            "id": "c",
            "text": "2"
          }
        ],
        "correctOptionId": "a",
        "explanation": "3136 / 49 = 64."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "Swin-də pəncərələr niyə növbəti qatda sürüşdürülür?",
        "options": [
          {
            "id": "a",
            "text": "Qonşu pəncərələr arasında məlumat axını olsun deyə"
          },
          {
            "id": "b",
            "text": "Hesablamanı artırmaq üçün"
          },
          {
            "id": "c",
            "text": "Augmentasiya üçün"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Sürüşmə olmasa, pəncərələr bir-birindən təcrid olunmuş qalardı."
      },
      {
        "id": "q4",
        "type": "true-false",
        "prompt": "DETR NMS tələb etmir, çünki hər həqiqi obyekt Macar alqoritmi ilə yalnız bir sorğuya uyğunlaşdırılır.",
        "answer": true,
        "explanation": "Qalan sorğular “obyekt yoxdur” sinfinə öyrədilir."
      }
    ]
  },
  {
    "id": "ch16.quiz.self-supervised",
    "title": "Bilik yoxlaması: DINO və MAE",
    "description": "Etiketsiz öyrənmə.",
    "chapterId": "ch16",
    "lessonId": "ch16.self-supervised",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "MAE nəyi öyrənir?",
        "options": [
          {
            "id": "a",
            "text": "Gizlədilmiş yamaqları görünən yamaqlardan bərpa etməyi"
          },
          {
            "id": "b",
            "text": "Sinifləri"
          },
          {
            "id": "c",
            "text": "Mətnləri"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Yamaqların 75%-i gizlədilir; kodlayıcı yalnız görünən 25%-i emal edir."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "50 etiketli şəkillə xətti yoxlamada təsadüfi kodlayıcı 0.251, MAE kodlayıcısı 0.656 verdi. Nəticə:",
        "options": [
          {
            "id": "a",
            "text": "Etiketsiz öncədən öyrətmə faydalı təsvirlər öyrədib"
          },
          {
            "id": "b",
            "text": "MAE təlim dəstini əzbərləyib"
          },
          {
            "id": "c",
            "text": "Fərq təsadüfidir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "300 etiketlə fərq 0.338 → 0.802."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "DINO-da müəllim şəbəkə tələbənin çəkilərinin hərəkətli ortasıdır.",
        "answer": true,
        "explanation": "Etiketsiz “öz-özünə distillyasiya”."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Xətti yoxlama (linear probe) nə ölçür?",
        "options": [
          {
            "id": "a",
            "text": "Dondurulmuş kodlayıcının təsvirlərinin xətti təsnifatçı üçün nə qədər faydalı olduğunu"
          },
          {
            "id": "b",
            "text": "Kodlayıcının sürətini"
          },
          {
            "id": "c",
            "text": "Bərpa xətasını"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Öz-özünə nəzarətli üsulları müqayisə etməyin standart yolu."
      }
    ]
  },
  {
    "id": "ch16.quiz.clip",
    "title": "Bilik yoxlaması: CLIP",
    "description": "Kontrastiv öyrənmə.",
    "chapterId": "ch16",
    "lessonId": "ch16.clip",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "CLIP-in itkisi nəyi təşviq edir?",
        "options": [
          {
            "id": "a",
            "text": "Uyğun şəkil–mətn cütlərinin oxşarlığını artırmağı, paketdəki digər cütlərinkini azaltmağı"
          },
          {
            "id": "b",
            "text": "Şəkildən mətn yaratmağı"
          },
          {
            "id": "c",
            "text": "Pikselləri bərpa etməyi"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Simmetrik InfoNCE: sətirlər və sütunlar üzrə çarpaz entropiya."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "Kiçik CLIP heç bir sinif başlığı öyrədilmədən 98.7% sıfır-nümunəli dəqiqlik verdi. Necə?",
        "options": [
          {
            "id": "a",
            "text": "Hər şəkil “şəkildə X rəqəmi görünür” mətnlərinin ən oxşarına təyin edildi"
          },
          {
            "id": "b",
            "text": "Gizli etiketlərlə öyrədildi"
          },
          {
            "id": "c",
            "text": "Test dəsti təlimdə idi"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Test şablonu təlimdə görünməmişdi."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "Kontrastiv itki paketdə eyni sinifdən bir neçə nümunə olduqda sıfıra enə bilmir.",
        "answer": true,
        "explanation": "Skriptdə orta itki ~1.96-da dayandı, nəzəri minimum təxminən ln 6.4 = 1.86-dır."
      },
      {
        "id": "q4",
        "type": "single-choice",
        "prompt": "Temperatur (miqyas) parametri nəyi idarə edir?",
        "options": [
          {
            "id": "a",
            "text": "Oxşarlıqların softmax-dan əvvəl nə qədər kəskinləşdirildiyini"
          },
          {
            "id": "b",
            "text": "Öyrənmə sürətini"
          },
          {
            "id": "c",
            "text": "Şəklin ölçüsünü"
          }
        ],
        "correctOptionId": "a",
        "explanation": "CLIP-də öyrənilir."
      }
    ]
  },
  {
    "id": "ch16.quiz.multimodal",
    "title": "Bilik yoxlaması: Multimodal modellər",
    "description": "Generasiya və dialoq.",
    "chapterId": "ch16",
    "lessonId": "ch16.multimodal",
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "Perceiver uzun girişləri necə səmərəli emal edir?",
        "options": [
          {
            "id": "a",
            "text": "Kiçik gizli massiv girişə çarpaz diqqət yetirir, dəyər giriş uzunluğu ilə xətti artır"
          },
          {
            "id": "b",
            "text": "Girişi qısaldır"
          },
          {
            "id": "c",
            "text": "RNN istifadə edir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Özünə diqqət isə gizli massiv daxilində aparılır."
      },
      {
        "id": "q2",
        "type": "single-choice",
        "prompt": "BLIP-2 dondurulmuş şəkil kodlayıcısını dondurulmuş dil modelinə necə bağlayır?",
        "options": [
          {
            "id": "a",
            "text": "Kiçik öyrənilən körpü (Q-Former) ilə"
          },
          {
            "id": "b",
            "text": "Bütün modeli yenidən öyrətməklə"
          },
          {
            "id": "c",
            "text": "Şəkli mətnə çevirməklə"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Yalnız körpü öyrədilir — səmərəlidir."
      },
      {
        "id": "q3",
        "type": "true-false",
        "prompt": "Flamingo dil modelinin qatları arasına şəkil əlamətlərinə çarpaz diqqət qatları əlavə edir.",
        "answer": true,
        "explanation": "Dil modelinin çəkiləri dondurulur."
      }
    ]
  },
  {
    "id": "ch16.quiz.final",
    "title": "Fəsil 16 — yekun test",
    "description": "Görmə və multimodal transformerlər. Keçid balı: 70%.",
    "chapterId": "ch16",
    "passingScore": 0.7,
    "questions": [
      {
        "id": "q1",
        "type": "single-choice",
        "prompt": "ViT-də sinif proqnozu hansı tokenin çıxışından alınır?",
        "options": [
          {
            "id": "a",
            "text": "[CLS]"
          },
          {
            "id": "b",
            "text": "Son yamaq"
          },
          {
            "id": "c",
            "text": "Bütün yamaqların cəmi (həmişə)"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Bəzi variantlar yamaqların ortasını da istifadə edir."
      },
      {
        "id": "q2",
        "type": "multiple-choice",
        "prompt": "Hansılar ViT-ə az məlumatla kömək edir?",
        "options": [
          {
            "id": "a",
            "text": "Güclü augmentasiya və requlyarlaşdırma"
          },
          {
            "id": "b",
            "text": "CNN müəllimdən distillyasiya"
          },
          {
            "id": "c",
            "text": "Böyük etiketsiz məlumatda öz-özünə nəzarətli öncədən öyrətmə"
          },
          {
            "id": "d",
            "text": "Mövqe yerləşdirmələrini silmək"
          }
        ],
        "correctOptionIds": [
          "a",
          "b",
          "c"
        ],
        "explanation": "DeiT, DINO, MAE məhz bunları edir."
      },
      {
        "id": "q3",
        "type": "single-choice",
        "prompt": "Swin-in ierarxik quruluşu nəyə imkan verir?",
        "options": [
          {
            "id": "a",
            "text": "CNN kimi çoxmiqyaslı əlamət xəritələri — aşkarlama və seqmentasiya üçün"
          },
          {
            "id": "b",
            "text": "Daha uzun mətnləri emal etməyə"
          },
          {
            "id": "c",
            "text": "Parametrləri sıfırlamağa"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Yamaqların birləşdirilməsi ölçünü yarıya endirir, kanalları artırır."
      },
      {
        "id": "q4",
        "type": "true-false",
        "prompt": "MAE-də kodlayıcı maska tokenlərini də emal edir.",
        "answer": false,
        "explanation": "Kodlayıcı yalnız görünən yamaqları emal edir — bu, təlimi xeyli sürətləndirir."
      },
      {
        "id": "q5",
        "type": "single-choice",
        "prompt": "Kiçik ViT 300 etiketli şəkillə 0.580, CNN 0.827 verdi. Bu, hansı ideyanı təsdiqləyir?",
        "options": [
          {
            "id": "a",
            "text": "İnduktiv meyllər az məlumatda vacibdir"
          },
          {
            "id": "b",
            "text": "ViT həmişə pisdir"
          },
          {
            "id": "c",
            "text": "CNN-in parametri çoxdur"
          }
        ],
        "correctOptionId": "a",
        "explanation": "ViT-in parametri əslində daha çox idi."
      },
      {
        "id": "q6",
        "type": "single-choice",
        "prompt": "CLIP ilə şəkil axtarışı necə aparılır?",
        "options": [
          {
            "id": "a",
            "text": "Sorğu mətnin yerləşdirməsi ilə bütün şəkillərin yerləşdirmələrinin kosinus oxşarlığına görə"
          },
          {
            "id": "b",
            "text": "Şəkillərin adlarına görə"
          },
          {
            "id": "c",
            "text": "Piksel müqayisəsi ilə"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Skriptdə “yeddi” sorğusunun ilk 8 nəticəsinin hamısı 7 idi."
      },
      {
        "id": "q7",
        "type": "single-choice",
        "prompt": "DALL·E-nin ilk versiyası şəkil yaratmaq üçün nədən istifadə edirdi?",
        "options": [
          {
            "id": "a",
            "text": "Şəkli diskret tokenlərə çevirən avtokodlayıcı + mətn və şəkil tokenlərini ardıcıl proqnozlaşdıran transformer"
          },
          {
            "id": "b",
            "text": "GAN"
          },
          {
            "id": "c",
            "text": "Yalnız CLIP"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Sonrakı versiyalar diffuziya modellərinə keçdi (Fəsil 18)."
      },
      {
        "id": "q8",
        "type": "true-false",
        "prompt": "Görmə–dil modelləri şəkil əlamətlərini dil modelinin giriş tokenlərinə bənzər formaya çevirir.",
        "answer": true,
        "explanation": "Məsələn, LLaVA proyeksiya qatı ilə şəkil yamaqlarını “vizual tokenlərə” çevirir."
      },
      {
        "id": "q9",
        "type": "single-choice",
        "prompt": "DETR obyekt sorğularının sayı 100-dürsə, şəkildə 3 obyekt olduqda nə baş verir?",
        "options": [
          {
            "id": "a",
            "text": "3 sorğu obyektlərlə uyğunlaşdırılır, qalan 97-si “obyekt yoxdur” proqnozlaşdırmağa öyrədilir"
          },
          {
            "id": "b",
            "text": "100 qutu çıxır"
          },
          {
            "id": "c",
            "text": "NMS 97 qutunu silir"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Uyğunlaşdırma Macar alqoritmi ilə."
      },
      {
        "id": "q10",
        "type": "single-choice",
        "prompt": "Pəncərəli diqqətin dəyəri tokenlərin sayı ilə necə artır?",
        "options": [
          {
            "id": "a",
            "text": "Xətti"
          },
          {
            "id": "b",
            "text": "Kvadratik"
          },
          {
            "id": "c",
            "text": "Kubik"
          }
        ],
        "correctOptionId": "a",
        "explanation": "Qlobal diqqət kvadratikdir."
      }
    ]
  }
];
