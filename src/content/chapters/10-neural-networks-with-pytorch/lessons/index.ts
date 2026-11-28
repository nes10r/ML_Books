import type { LessonLoader } from "@/content/types";

export const chapter10LessonLoaders: Record<string, LessonLoader> = {
  "ch10.tensors": () => import("./pytorch-tensors.mdx"),
  "ch10.autograd": () => import("./autograd.mdx"),
  "ch10.linear-regression": () => import("./linear-regression-pytorch.mdx"),
  "ch10.mlp": () => import("./mlp-and-dataloaders.mdx"),
  "ch10.image-classifier": () => import("./image-classifier.mdx"),
};
