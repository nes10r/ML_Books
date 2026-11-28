import type { LessonLoader } from "@/content/types";

export const sqChapter01LessonLoaders: Record<string, LessonLoader> = {
  "sq01.what-is-ml": () => import("./ml-nedir.mdx"),
  "sq01.train-test": () => import("./telim-ve-test.mdx"),
  "sq01.data-types": () => import("./deyisenler-ve-melumat-novleri.mdx"),
  "sq01.bias-variance": () => import("./yanliliq-ve-dispersiya.mdx"),
};
