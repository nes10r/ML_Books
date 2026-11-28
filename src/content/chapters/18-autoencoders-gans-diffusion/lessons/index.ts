import type { LessonLoader } from "@/content/types";

export const chapter18LessonLoaders: Record<string, LessonLoader> = {
  "ch18.autoencoders": () => import("./autoencoders.mdx"),
  "ch18.variants": () => import("./denoising-sparse-autoencoders.mdx"),
  "ch18.vae": () => import("./variational-autoencoders.mdx"),
  "ch18.gan": () => import("./gans.mdx"),
  "ch18.diffusion": () => import("./diffusion-models.mdx"),
};
