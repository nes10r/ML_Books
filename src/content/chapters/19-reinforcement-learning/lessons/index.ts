import type { LessonLoader } from "@/content/types";

export const chapter19LessonLoaders: Record<string, LessonLoader> = {
  "ch19.intro": () => import("./policy-search.mdx"),
  "ch19.pg": () => import("./policy-gradients.mdx"),
  "ch19.mdp": () => import("./mdp-q-learning.mdx"),
  "ch19.dqn": () => import("./deep-q-learning.mdx"),
  "ch19.ac": () => import("./actor-critic-ppo.mdx"),
};
