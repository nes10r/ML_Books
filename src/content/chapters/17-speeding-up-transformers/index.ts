import type { ChapterModule } from "@/content/types";
import { chapter17CodeExamples, chapter17Media } from "./assets";
import { chapter17 } from "./chapter";
import { chapter17Exercises } from "./exercises";
import { chapter17Quizzes } from "./quizzes";

export const chapter17Module: ChapterModule = {
  chapter: chapter17,
  quizzes: chapter17Quizzes,
  exercises: chapter17Exercises,
  codeExamples: chapter17CodeExamples,
  media: chapter17Media,
};
