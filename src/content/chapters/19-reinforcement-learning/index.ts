import type { ChapterModule } from "@/content/types";
import { chapter19CodeExamples, chapter19Media } from "./assets";
import { chapter19 } from "./chapter";
import { chapter19Exercises } from "./exercises";
import { chapter19Quizzes } from "./quizzes";

export const chapter19Module: ChapterModule = {
  chapter: chapter19,
  quizzes: chapter19Quizzes,
  exercises: chapter19Exercises,
  codeExamples: chapter19CodeExamples,
  media: chapter19Media,
};
