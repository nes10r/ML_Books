import type { ChapterModule } from "@/content/types";
import { chapter16CodeExamples, chapter16Media } from "./assets";
import { chapter16 } from "./chapter";
import { chapter16Exercises } from "./exercises";
import { chapter16Quizzes } from "./quizzes";

export const chapter16Module: ChapterModule = {
  chapter: chapter16,
  quizzes: chapter16Quizzes,
  exercises: chapter16Exercises,
  codeExamples: chapter16CodeExamples,
  media: chapter16Media,
};
