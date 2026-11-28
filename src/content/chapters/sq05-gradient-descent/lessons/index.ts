import type { LessonLoader } from "@/content/types";

export const sqChapter05LessonLoaders: Record<string, LessonLoader> = {
  "sq05.intercept": () => import("./kesisme-addim-addim.mdx"),
  "sq05.chain-rule": () => import("./toreme-ve-zencir-qaydasi.mdx"),
  "sq05.two-params": () => import("./iki-parametr.mdx"),
  "sq05.sgd": () => import("./stoxastik-qradiyent-enme.mdx"),
};
