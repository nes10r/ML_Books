import type { z } from "zod";
import type { codeExampleSchema, mediaAssetSchema } from "@/lib/schemas";

const dir = "chapters/18-autoencoders-gans-diffusion/code";

/** Expected outputs were produced with Python 3.11, PyTorch 2.12 (CPU), scikit-learn 1.8. */
export const chapter18CodeExamples: z.input<typeof codeExampleSchema>[] = [
  {
    id: "ch18.code.data",
    title: "Ortaq modul: digits_data.py",
    description: "Düzləşdirilmiş 8×8 rəqəmlər, ümumi təlim funksiyası və rəqəmləri mətn kimi göstərən köməkçi. Digər skriptlərlə eyni qovluqda saxlayın.",
    language: "python",
    file: `${dir}/digits_data.py`,
    chapterId: "ch18",
    lessonId: "ch18.autoencoders",
    libraries: ["torch", "scikit-learn"],
  },
  {
    id: "ch18.code.ae",
    title: "Avtokodlayıcı, PCA və anomaliyalar",
    description: "PCA, xətti və çoxqatlı avtokodlayıcının bərpa xətası, alt fəzaların müqayisəsi və döndərilmiş/küylü şəkillər üçün ROC AUC.",
    language: "python",
    file: `${dir}/autoencoders.py`,
    expectedOutput: `Test bərpa xətası (MSE), gizli ölçü 8:
  PCA (8 komponent)                 = 0.0245
  xətti avtokodlayıcı (64 → 8 → 64)   = 0.0252
  çoxqatlı avtokodlayıcı (64-32-8-32-64, ReLU) = 0.0213
  xətti avtokodlayıcının alt fəzası ilə PCA alt fəzası arasında orta kosinus = 0.941 (1 = eyni fəza)
Anomaliya: 90° döndərilmiş rəqəmlər orta xəta 0.2086 (normal: 0.0213), ROC AUC = 1.000
Anomaliya: təsadüfi küy             orta xəta 0.0789 (normal: 0.0213), ROC AUC = 0.997`,
    chapterId: "ch18",
    lessonId: "ch18.autoencoders",
    libraries: ["torch", "scikit-learn"],
  },
  {
    id: "ch18.code.variants",
    title: "Küy təmizləyən, seyrək, konvolyusiyalı",
    description: "σ = 0.3 küyün təmizlənməsi, ℓ₁ cəzası ilə seyrəklik, konvolyusiyalı və tam bağlı avtokodlayıcının müqayisəsi.",
    language: "python",
    file: `${dir}/denoising_sparse.py`,
    expectedOutput: `Küylü test şəkilləri (σ = 0.3): küylü giriş ilə təmiz şəkil arasında MSE = 0.0529
  adi avtokodlayıcının çıxışı  = 0.0385
  küy təmizləyən avtokodlayıcı  = 0.0206
Seyrək avtokodlayıcı, L1 = 0: aktiv gizli neyronların payı = 0.91, MSE = 0.0017
Seyrək avtokodlayıcı, L1 = 0.001: aktiv gizli neyronların payı = 0.16, MSE = 0.0075
Konvolyusiyalı avtokodlayıcı (1,993 parametr): MSE = 0.0062, tam bağlı (24,928 parametr): 0.0052`,
    chapterId: "ch18",
    lessonId: "ch18.variants",
    libraries: ["torch", "scikit-learn"],
  },
  {
    id: "ch18.code.vae",
    title: "VAE",
    description: "4 ölçülü gizli fəzalı VAE, bərpa və KL itkiləri, N(0, I)-dən yeni rəqəmlər və 0 → 1 interpolyasiyası (mətn şəklində).",
    language: "python",
    file: `${dir}/vae.py`,
    expectedOutput: `dövr   1: test bərpa itkisi = 34.20, KL = 0.91 (nat/şəkil)
dövr  50: test bərpa itkisi = 21.77, KL = 2.80 (nat/şəkil)
dövr 200: test bərpa itkisi = 20.78, KL = 3.28 (nat/şəkil)
Gizli kodların ortası ≈ -0.00, std ≈ 0.90; hər ölçü üzrə KL: [0.91, 0.65, 0.82, 0.91]

N(0, I)-dən götürülmüş 4 gizli kodun dekodlanması:
      ··####++             ++++               ++##··             ++##      
      ##++++##··           ####             ####++++           ··##++··    
      ##····++           ++####             ++····++           ##++  ··    
      ++++##··           ++####             ++++##··           ##····++    
      ··++##++           ++####             ++####··         ··##++++++    
      ····++++           ++####             ++++··++         ··##++++##    
      ··++++++           ··####··           ++++++++··         ++++##++    
      ··##++               ++##++             ####++             ++##··    

Gizli fəzada “0”-dan “1”-ə interpolyasiya:
      ··##++               ##++               ++++··           ··##++··           ··##++··    
      ####++++           ####++++           ++##++··           ####++··           ####++··    
      ##    ##           ##··  ++           ##··  ··           ##++····           ####++      
    ··##    ++··       ··##··  ++         ··##++····           ##++++             ####++      
    ··++    ++++       ··##····++··         ####++++           ####++             ++##++      
      ##    ++++         ##    ++··         ##····++··         ++++++··           ++##++      
      ##++··##           ##++··##··         ++++++++··         ++++++··           ++##++      
      ··####··             ####++             ####··           ··##++··           ··##++`,
    chapterId: "ch18",
    lessonId: "ch18.vae",
    libraries: ["torch", "scikit-learn"],
  },
  {
    id: "ch18.code.gan",
    title: "8 Qauss halqasında GAN",
    description: "MLP generator və diskriminator, doymayan itki, üç toxumda rejimlərin əhatəsi və nümunələrin keyfiyyəti.",
    language: "python",
    file: `${dir}/gan.py`,
    expectedOutput: `8 Qauss halqası (radius 2): generasiya edilmiş 2000 nöqtədən neçə rejim əhatə olunur, nə qədəri keyfiyyətlidir
Toxum 0: addım 500: 6/8 rejim, keyfiyyətli 31%; addım 1000: 8/8 rejim, keyfiyyətli 65%; addım 2000: 8/8 rejim, keyfiyyətli 80%; addım 4000: 8/8 rejim, keyfiyyətli 92%
Toxum 1: addım 500: 7/8 rejim, keyfiyyətli 42%; addım 1000: 6/8 rejim, keyfiyyətli 54%; addım 2000: 8/8 rejim, keyfiyyətli 83%; addım 4000: 8/8 rejim, keyfiyyətli 90%
Toxum 2: addım 500: 7/8 rejim, keyfiyyətli 46%; addım 1000: 8/8 rejim, keyfiyyətli 70%; addım 2000: 8/8 rejim, keyfiyyətli 83%; addım 4000: 8/8 rejim, keyfiyyətli 88%`,
    chapterId: "ch18",
    lessonId: "ch18.gan",
    libraries: ["torch"],
  },
  {
    id: "ch18.code.diffusion",
    title: "2D DDPM",
    description: "Xətti küy cədvəli, vaxt yerləşdirməli küy proqnozlaşdıran MLP, geri nümunə götürmə və nümunələrin məlumata yaxınlığı.",
    language: "python",
    file: `${dir}/diffusion.py`,
    expectedOutput: `İrəli proses: ᾱ_1 = 0.9999, ᾱ_50 = 0.534, ᾱ_100 = 0.0782 (t = 100-də siqnalın əmsalı √ᾱ = 0.280, küyünkü √(1 − ᾱ) = 0.960)
addım  200: küy proqnozu itkisi (son 200 addımın ortası) = 0.554
addım 1000: küy proqnozu itkisi (son 200 addımın ortası) = 0.475
addım 6000: küy proqnozu itkisi (son 200 addımın ortası) = 0.449

Məlumata yaxın nöqtələrin payı (ən yaxın təlim nöqtəsinə < 0.1): təmiz küy = 0.38, diffuziya nümunələri = 0.95
Nümunələrin 54%-i yuxarı yarıda (məlumatda: 50%) — hər iki “ay” əhatə olunur`,
    chapterId: "ch18",
    lessonId: "ch18.diffusion",
    libraries: ["torch", "scikit-learn"],
  },
];

export const chapter18Media: z.input<typeof mediaAssetSchema>[] = [
  {
    id: "ch18.media.generative-families",
    type: "image",
    title: "Generativ modellərin üç ailəsi",
    src: "/media/ch18/generative-families.svg",
    alt: "Üç sxem: VAE — kodlayıcı x-i gizli paylanmaya (μ, σ) çevirir, z nümunəsi dekodlayıcı ilə x̂-ə çevrilir; GAN — generator küydən saxta nümunə yaradır, diskriminator real və saxta nümunələri ayırır; diffuziya — x₀-a addım-addım küy əlavə olunur (irəli), şəbəkə küyü addım-addım çıxarır (geri).",
    width: 960,
    height: 420,
    caption: "VAE ehtimal modelidir, GAN iki şəbəkənin oyunudur, diffuziya isə küyü addım-addım təmizləməyi öyrənir.",
    credit: "Platforma üçün orijinal diaqram",
    license: "CC BY 4.0",
    chapterId: "ch18",
  },
];
