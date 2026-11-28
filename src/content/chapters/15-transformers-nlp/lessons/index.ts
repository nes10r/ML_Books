import type { LessonLoader } from "@/content/types";

export const chapter15LessonLoaders: Record<string, LessonLoader> = {
  "ch15.transformer": () => import("./transformer-architecture.mdx"),
  "ch15.translation": () => import("./transformer-translation.mdx"),
  "ch15.encoder-only": () => import("./bert.mdx"),
  "ch15.decoder-only": () => import("./gpt-and-llms.mdx"),
  "ch15.chatbots": () => import("./chatbots.mdx"),
};
