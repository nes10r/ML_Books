import type { LessonLoader } from "@/content/types";

export const chapter17LessonLoaders: Record<string, LessonLoader> = {
  "ch17.budget": () => import("./memory-and-compute.mdx"),
  "ch17.quantization": () => import("./quantization.mdx"),
  "ch17.attention": () => import("./efficient-attention.mdx"),
  "ch17.smaller": () => import("./smaller-models.mdx"),
  "ch17.scaling": () => import("./training-and-serving.mdx"),
};
