import type { LessonLoader } from "@/content/types";

export const chapter12LessonLoaders: Record<string, LessonLoader> = {
  "ch12.convolution": () => import("./convolutional-layers.mdx"),
  "ch12.pooling-cnn": () => import("./pooling-and-cnn.mdx"),
  "ch12.architectures": () => import("./cnn-architectures.mdx"),
  "ch12.detection": () => import("./object-detection.mdx"),
  "ch12.segmentation": () => import("./semantic-segmentation.mdx"),
};
