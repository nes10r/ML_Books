import type { ChapterModule } from "@/content/types";
import { chapter12CodeExamples, chapter12Media } from "./assets";
import { chapter12 } from "./chapter";
import { chapter12Exercises } from "./exercises";
import { chapter12Quizzes } from "./quizzes";

export const chapter12Module: ChapterModule = {
  chapter: chapter12,
  quizzes: chapter12Quizzes,
  exercises: chapter12Exercises,
  codeExamples: chapter12CodeExamples,
  media: chapter12Media,
};
