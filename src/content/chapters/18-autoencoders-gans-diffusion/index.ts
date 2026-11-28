import type { ChapterModule } from "@/content/types";
import { chapter18CodeExamples, chapter18Media } from "./assets";
import { chapter18 } from "./chapter";
import { chapter18Exercises } from "./exercises";
import { chapter18Quizzes } from "./quizzes";

export const chapter18Module: ChapterModule = {
  chapter: chapter18,
  quizzes: chapter18Quizzes,
  exercises: chapter18Exercises,
  codeExamples: chapter18CodeExamples,
  media: chapter18Media,
};
