import type { LessonLoader } from "@/content/types";

export const chapter09LessonLoaders: Record<string, LessonLoader> = {
  "ch09.neurons": () => import("./artificial-neurons.mdx"),
  "ch09.backprop": () => import("./mlp-and-backpropagation.mdx"),
  "ch09.regression-mlp": () => import("./regression-mlp.mdx"),
  "ch09.classification-mlp": () => import("./classification-mlp.mdx"),
  "ch09.hyperparameters": () => import("./hyperparameter-tuning.mdx"),
};
