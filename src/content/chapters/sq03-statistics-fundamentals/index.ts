import type { ChapterModule } from "@/content/types";
import { sqChapter03CodeExamples, sqChapter03Media } from "./assets";
import { sqChapter03 } from "./chapter";
import { sqChapter03Exercises } from "./exercises";
import { sqChapter03Quizzes } from "./quizzes";

export const sqChapter03Module: ChapterModule = {
  chapter: sqChapter03,
  quizzes: sqChapter03Quizzes,
  exercises: sqChapter03Exercises,
  codeExamples: sqChapter03CodeExamples,
  media: sqChapter03Media,
};
