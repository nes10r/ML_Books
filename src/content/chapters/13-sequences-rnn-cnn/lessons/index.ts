import type { LessonLoader } from "@/content/types";

export const chapter13LessonLoaders: Record<string, LessonLoader> = {
  "ch13.recurrent": () => import("./recurrent-neurons.mdx"),
  "ch13.time-series": () => import("./time-series-forecasting.mdx"),
  "ch13.rnn-forecasting": () => import("./rnn-forecasting.mdx"),
  "ch13.multi-step": () => import("./multi-step-forecasting.mdx"),
  "ch13.long-sequences": () => import("./long-sequences.mdx"),
};
