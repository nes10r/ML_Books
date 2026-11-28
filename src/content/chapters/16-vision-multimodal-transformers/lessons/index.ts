import type { LessonLoader } from "@/content/types";

export const chapter16LessonLoaders: Record<string, LessonLoader> = {
  "ch16.vit": () => import("./vision-transformer.mdx"),
  "ch16.efficient": () => import("./deit-swin-detr.mdx"),
  "ch16.self-supervised": () => import("./self-supervised-vision.mdx"),
  "ch16.clip": () => import("./clip-multimodal.mdx"),
  "ch16.multimodal": () => import("./multimodal-models.mdx"),
};
