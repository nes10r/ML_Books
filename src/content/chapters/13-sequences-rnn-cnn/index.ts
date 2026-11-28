import type { ChapterModule } from "@/content/types";
import { chapter13CodeExamples, chapter13Media } from "./assets";
import { chapter13 } from "./chapter";
import { chapter13Exercises } from "./exercises";
import { chapter13Quizzes } from "./quizzes";

export const chapter13Module: ChapterModule = {
  chapter: chapter13,
  quizzes: chapter13Quizzes,
  exercises: chapter13Exercises,
  codeExamples: chapter13CodeExamples,
  media: chapter13Media,
};
