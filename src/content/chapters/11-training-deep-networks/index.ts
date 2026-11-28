import type { ChapterModule } from "@/content/types";
import { chapter11CodeExamples, chapter11Media } from "./assets";
import { chapter11 } from "./chapter";
import { chapter11Exercises } from "./exercises";
import { chapter11Quizzes } from "./quizzes";

export const chapter11Module: ChapterModule = {
  chapter: chapter11,
  quizzes: chapter11Quizzes,
  exercises: chapter11Exercises,
  codeExamples: chapter11CodeExamples,
  media: chapter11Media,
};
