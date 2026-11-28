import type { ChapterModule } from "@/content/types";
import { sqChapter02CodeExamples, sqChapter02Media } from "./assets";
import { sqChapter02 } from "./chapter";
import { sqChapter02Exercises } from "./exercises";
import { sqChapter02Quizzes } from "./quizzes";

export const sqChapter02Module: ChapterModule = {
  chapter: sqChapter02,
  quizzes: sqChapter02Quizzes,
  exercises: sqChapter02Exercises,
  codeExamples: sqChapter02CodeExamples,
  media: sqChapter02Media,
};
