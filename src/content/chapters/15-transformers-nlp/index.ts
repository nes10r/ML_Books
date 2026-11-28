import type { ChapterModule } from "@/content/types";
import { chapter15CodeExamples, chapter15Media } from "./assets";
import { chapter15 } from "./chapter";
import { chapter15Exercises } from "./exercises";
import { chapter15Quizzes } from "./quizzes";

export const chapter15Module: ChapterModule = {
  chapter: chapter15,
  quizzes: chapter15Quizzes,
  exercises: chapter15Exercises,
  codeExamples: chapter15CodeExamples,
  media: chapter15Media,
};
