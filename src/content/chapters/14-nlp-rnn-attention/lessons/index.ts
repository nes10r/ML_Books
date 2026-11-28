import type { LessonLoader } from "@/content/types";

export const chapter14LessonLoaders: Record<string, LessonLoader> = {
  "ch14.char-rnn": () => import("./char-rnn.mdx"),
  "ch14.tokenization": () => import("./tokenization.mdx"),
  "ch14.sentiment": () => import("./sentiment-analysis.mdx"),
  "ch14.encoder-decoder": () => import("./encoder-decoder.mdx"),
  "ch14.attention": () => import("./attention-mechanisms.mdx"),
};
