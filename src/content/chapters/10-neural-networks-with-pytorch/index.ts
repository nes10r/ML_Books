import type { ChapterModule } from "@/content/types";
import { chapter10CodeExamples, chapter10Media } from "./assets";
import { chapter10 } from "./chapter";
import { chapter10Exercises } from "./exercises";
import { chapter10Quizzes } from "./quizzes";

export const chapter10Module: ChapterModule = {
  chapter: chapter10,
  quizzes: chapter10Quizzes,
  exercises: chapter10Exercises,
  codeExamples: chapter10CodeExamples,
  media: chapter10Media,
};
