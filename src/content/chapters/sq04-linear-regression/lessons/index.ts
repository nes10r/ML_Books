import type { LessonLoader } from "@/content/types";

export const sqChapter04LessonLoaders: Record<string, LessonLoader> = {
  "sq04.least-squares": () => import("./en-kicik-kvadratlar.mdx"),
  "sq04.significance": () => import("./r2-ve-p-deyer.mdx"),
  "sq04.multiple": () => import("./coxlu-reqressiya.mdx"),
};
