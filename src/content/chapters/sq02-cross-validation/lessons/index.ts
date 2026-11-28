import type { LessonLoader } from "@/content/types";

export const sqChapter02LessonLoaders: Record<string, LessonLoader> = {
  "sq02.why-cv": () => import("./niye-carpaz-yoxlama.mdx"),
  "sq02.k-fold": () => import("./k-qat.mdx"),
  "sq02.loo-tuning": () => import("./loo-ve-hiperparametr.mdx"),
};
