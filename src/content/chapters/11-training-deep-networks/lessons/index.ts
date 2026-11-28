import type { LessonLoader } from "@/content/types";

export const chapter11LessonLoaders: Record<string, LessonLoader> = {
  "ch11.vanishing-gradients": () => import("./vanishing-gradients.mdx"),
  "ch11.normalization": () => import("./batch-normalization.mdx"),
  "ch11.transfer": () => import("./transfer-learning.mdx"),
  "ch11.optimizers": () => import("./optimizers-and-schedules.mdx"),
  "ch11.regularization": () => import("./regularization-dnn.mdx"),
};
