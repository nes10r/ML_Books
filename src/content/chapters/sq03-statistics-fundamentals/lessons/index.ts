import type { LessonLoader } from "@/content/types";

export const sqChapter03LessonLoaders: Record<string, LessonLoader> = {
  "sq03.histograms": () => import("./histoqramlar.mdx"),
  "sq03.distributions": () => import("./ehtimal-paylanmalari.mdx"),
  "sq03.residuals": () => import("./modeller-ve-qaliqlar.mdx"),
  "sq03.r-squared": () => import("./r-kvadrat.mdx"),
  "sq03.p-values": () => import("./p-deyerler.mdx"),
};
