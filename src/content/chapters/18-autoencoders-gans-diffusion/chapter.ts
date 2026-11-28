import type { ChapterInput } from "@/lib/schemas";

export const chapter18: ChapterInput = {
  "id": "ch18",
  "slug": "autoencoders-gans-diffusion",
  "number": 18,
  "partId": "part-2",
  "title": "Avtokodlayıcılar, GAN-lar və diffuziya modelləri",
  "description": "Səmərəli təsvirlər: xətti və çoxqatlı avtokodlayıcılar, anomaliya aşkarlanması, küy təmizləyən, seyrək və konvolyusiyalı avtokodlayıcılar; variasiyalı avtokodlayıcılar və generasiya; GAN-lar və onların təlimindəki çətinliklər; diffuziya modelləri (DDPM, gizli diffuziya, istiqamətləndirmə).",
  "estimatedDuration": 280,
  "difficulty": "advanced",
  "status": "published",
  "bookReference": {
    "chapter": 18,
    "originalTitle": "Autoencoders, GANs, and Diffusion Models"
  },
  "tags": [
    "autoencoder",
    "VAE",
    "GAN",
    "diffusion"
  ],
  "prerequisites": [
    {
      "kind": "chapter",
      "chapterId": "ch17"
    }
  ],
  "learningObjectives": [
    {
      "id": "ch18.obj.ae",
      "text": "Avtokodlayıcıları təsvir öyrənməsi, sıxılma və anomaliya aşkarlanması üçün tətbiq etmək",
      "level": "apply"
    },
    {
      "id": "ch18.obj.vae",
      "text": "VAE-nin ehtimal modelini, yenidən parametrləşdirməni və KL itkisini izah etmək",
      "level": "understand"
    },
    {
      "id": "ch18.obj.gan",
      "text": "GAN təliminin dinamikasını və tipik problemlərini (rejim çöküşü, qeyri-sabitlik) təhlil etmək",
      "level": "analyze"
    },
    {
      "id": "ch18.obj.diffusion",
      "text": "Diffuziya modellərinin irəli və geri prosesini və təlim məqsədini izah edib kiçik model öyrətmək",
      "level": "apply"
    }
  ],
  "mediaReferences": [
    "ch18.media.generative-families"
  ],
  "interactiveDemoReferences": [
    "ae-bottleneck",
    "gan-1d",
    "diffusion-2d"
  ],
  "githubReferences": [],
  "quizIds": [
    "ch18.quiz.final"
  ],
  "lessons": [
    {
      "id": "ch18.autoencoders",
      "slug": "autoencoders",
      "title": "Avtokodlayıcılar və səmərəli təsvirlər",
      "description": "Kodlayıcı, darboğaz və dekodlayıcı; xətti avtokodlayıcı və PCA; çoxqatlı avtokodlayıcılar, bərpa xətası ilə anomaliya aşkarlanması, öncədən öyrətmə.",
      "type": "visual-simulation",
      "estimatedDuration": 55,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "autoencoder",
        "PCA",
        "anomaly"
      ],
      "prerequisites": [
        {
          "kind": "chapter",
          "chapterId": "ch17"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch18.autoencoders.obj1",
          "text": "Xətti avtokodlayıcı ilə PCA arasındakı əlaqəni izah etmək",
          "level": "understand"
        },
        {
          "id": "ch18.autoencoders.obj2",
          "text": "Bərpa xətası ilə anomaliyaları aşkar etmək",
          "level": "apply"
        }
      ],
      "sections": [
        {
          "id": "representations",
          "title": "Səmərəli təsvirlər",
          "kind": "concept"
        },
        {
          "id": "pca-link",
          "title": "Xətti avtokodlayıcı və PCA",
          "kind": "math"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: darboğaz",
          "kind": "visualization"
        },
        {
          "id": "stacked",
          "title": "Çoxqatlı avtokodlayıcılar və tətbiqləri",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: avtokodlayıcılar",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "autoencoder",
        "latent-space",
        "stacked-autoencoder",
        "pca",
        "anomaly-detection"
      ],
      "mediaReferences": [
        "ch18.media.generative-families"
      ],
      "interactiveDemoReferences": [
        "ae-bottleneck"
      ],
      "codeExampleIds": [
        "ch18.code.data",
        "ch18.code.ae"
      ],
      "quizId": "ch18.quiz.autoencoders",
      "exerciseIds": [
        "ch18.ex.ae-pretrain"
      ],
      "resourceIds": [
        "res.pytorch-docs"
      ]
    },
    {
      "id": "ch18.variants",
      "slug": "denoising-sparse-autoencoders",
      "title": "Küy təmizləyən, seyrək və konvolyusiyalı avtokodlayıcılar",
      "description": "Avtokodlayıcını sadəcə kopyalamaqdan çəkindirən məhdudiyyətlər: küy, seyrəklik, konvolyusiyalar və çəkilərin bölüşdürülməsi.",
      "type": "code-lab",
      "estimatedDuration": 40,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "denoising",
        "sparsity",
        "conv AE"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch18.autoencoders"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch18.variants.obj1",
          "text": "Küy təmizləyən və seyrək avtokodlayıcı öyrətmək",
          "level": "apply"
        },
        {
          "id": "ch18.variants.obj2",
          "text": "Fərqli məhdudiyyətlərin öyrənilən təsvirlərə təsirini müqayisə etmək",
          "level": "analyze"
        }
      ],
      "sections": [
        {
          "id": "denoising",
          "title": "Küy təmizləyən avtokodlayıcılar",
          "kind": "concept"
        },
        {
          "id": "sparse",
          "title": "Seyrək avtokodlayıcılar",
          "kind": "math"
        },
        {
          "id": "conv",
          "title": "Konvolyusiyalı avtokodlayıcılar",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: üç variant",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "denoising-autoencoder",
        "sparse-autoencoder",
        "transposed-convolution"
      ],
      "codeExampleIds": [
        "ch18.code.variants"
      ],
      "quizId": "ch18.quiz.variants",
      "exerciseIds": [
        "ch18.ex.masking-ae"
      ],
      "resourceIds": [
        "res.pytorch-docs"
      ]
    },
    {
      "id": "ch18.vae",
      "slug": "variational-autoencoders",
      "title": "Variasiyalı avtokodlayıcılar",
      "description": "Ehtimal modeli kimi VAE, yenidən parametrləşdirmə hiyləsi, bərpa + KL itkisi, yeni nümunələrin generasiyası, gizli fəzada interpolyasiya və diskret VAE.",
      "type": "math",
      "estimatedDuration": 55,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "VAE",
        "ELBO",
        "KL"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch18.variants"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch18.vae.obj1",
          "text": "VAE itkisini (bərpa + KL) çıxarıb implementasiya etmək",
          "level": "apply"
        },
        {
          "id": "ch18.vae.obj2",
          "text": "Gizli fəzadan nümunə götürərək yeni məlumat yaratmaq",
          "level": "apply"
        }
      ],
      "sections": [
        {
          "id": "idea",
          "title": "Generativ avtokodlayıcı",
          "kind": "concept"
        },
        {
          "id": "loss",
          "title": "VAE-nin itkisi",
          "kind": "math"
        },
        {
          "id": "generation",
          "title": "Generasiya və interpolyasiya",
          "kind": "concept"
        },
        {
          "id": "discrete",
          "title": "Diskret VAE",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: rəqəmlər üçün VAE",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "generative-model",
        "variational-autoencoder",
        "reparameterization-trick",
        "kl-divergence",
        "latent-space"
      ],
      "codeExampleIds": [
        "ch18.code.vae"
      ],
      "quizId": "ch18.quiz.vae",
      "exerciseIds": [
        "ch18.ex.beta-vae"
      ],
      "resourceIds": [
        "res.vae-paper"
      ]
    },
    {
      "id": "ch18.gan",
      "slug": "gans",
      "title": "Generativ çəkişmə şəbəkələri",
      "description": "Generator və diskriminatorun oyunu, minimaks itkisi, təlimin çətinlikləri (rejim çöküşü, qeyri-sabitlik) və həll yolları: DCGAN, WGAN, StyleGAN.",
      "type": "visual-simulation",
      "estimatedDuration": 60,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "GAN",
        "mode collapse",
        "DCGAN"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch18.vae"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch18.gan.obj1",
          "text": "GAN təlim dövrünü yazmaq",
          "level": "apply"
        },
        {
          "id": "ch18.gan.obj2",
          "text": "Rejim çöküşünü və qeyri-sabitliyi tanımaq və azaltmaq",
          "level": "analyze"
        }
      ],
      "sections": [
        {
          "id": "game",
          "title": "Generator və diskriminator",
          "kind": "math"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: 1D GAN",
          "kind": "visualization"
        },
        {
          "id": "difficulties",
          "title": "GAN təliminin çətinlikləri",
          "kind": "concept"
        },
        {
          "id": "architectures",
          "title": "DCGAN, WGAN, StyleGAN",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: 8 Qauss halqası",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "gan",
        "generator",
        "discriminator",
        "mode-collapse"
      ],
      "interactiveDemoReferences": [
        "gan-1d"
      ],
      "codeExampleIds": [
        "ch18.code.gan"
      ],
      "quizId": "ch18.quiz.gan",
      "exerciseIds": [
        "ch18.ex.gan-collapse"
      ],
      "resourceIds": [
        "res.gan-paper"
      ]
    },
    {
      "id": "ch18.diffusion",
      "slug": "diffusion-models",
      "title": "Diffuziya modelləri",
      "description": "İrəli küyləndirmə prosesi, küyün proqnozlaşdırılması (DDPM), geri nümunə götürmə, gizli diffuziya, mətnlə idarə və təsnifatçısız istiqamətləndirmə.",
      "type": "visual-simulation",
      "estimatedDuration": 70,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "DDPM",
        "Stable Diffusion",
        "guidance"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch18.gan"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch18.diffusion.obj1",
          "text": "DDPM-in təlim məqsədini və nümunə götürmə alqoritmini izah etmək",
          "level": "understand"
        },
        {
          "id": "ch18.diffusion.obj2",
          "text": "Kiçik diffuziya modeli öyrədib nümunələr yaratmaq",
          "level": "apply"
        }
      ],
      "sections": [
        {
          "id": "forward",
          "title": "İrəli proses",
          "kind": "math"
        },
        {
          "id": "training",
          "title": "Küyü proqnozlaşdırmağı öyrənmək",
          "kind": "math"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: 2D diffuziya",
          "kind": "visualization"
        },
        {
          "id": "sampling",
          "title": "Geri nümunə götürmə və sürətli üsullar",
          "kind": "concept"
        },
        {
          "id": "text-to-image",
          "title": "Gizli diffuziya və mətnlə idarə",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: 2D DDPM",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "diffusion-model",
        "ddpm",
        "latent-diffusion",
        "classifier-free-guidance",
        "u-net"
      ],
      "interactiveDemoReferences": [
        "diffusion-2d"
      ],
      "codeExampleIds": [
        "ch18.code.diffusion"
      ],
      "quizId": "ch18.quiz.diffusion",
      "exerciseIds": [
        "ch18.ex.ddpm-digits"
      ],
      "resourceIds": [
        "res.ddpm-paper",
        "res.hf-diffusers"
      ]
    }
  ]
};
