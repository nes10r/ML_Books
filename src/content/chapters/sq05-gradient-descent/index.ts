import type { ChapterModule } from "@/content/types";
import { sqChapter05CodeExamples, sqChapter05Media } from "./assets";
import { sqChapter05 } from "./chapter";
import { sqChapter05Exercises } from "./exercises";
import { sqChapter05Quizzes } from "./quizzes";

export const sqChapter05Module: ChapterModule = {
  chapter: sqChapter05,
  quizzes: sqChapter05Quizzes,
  exercises: sqChapter05Exercises,
  codeExamples: sqChapter05CodeExamples,
  media: sqChapter05Media,
};
