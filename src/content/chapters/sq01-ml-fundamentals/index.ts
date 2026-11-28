import type { ChapterModule } from "@/content/types";
import { sqChapter01CodeExamples, sqChapter01Media } from "./assets";
import { sqChapter01 } from "./chapter";
import { sqChapter01Exercises } from "./exercises";
import { sqChapter01Quizzes } from "./quizzes";

export const sqChapter01Module: ChapterModule = {
  chapter: sqChapter01,
  quizzes: sqChapter01Quizzes,
  exercises: sqChapter01Exercises,
  codeExamples: sqChapter01CodeExamples,
  media: sqChapter01Media,
};
