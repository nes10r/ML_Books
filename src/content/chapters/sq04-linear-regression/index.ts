import type { ChapterModule } from "@/content/types";
import { sqChapter04CodeExamples, sqChapter04Media } from "./assets";
import { sqChapter04 } from "./chapter";
import { sqChapter04Exercises } from "./exercises";
import { sqChapter04Quizzes } from "./quizzes";

export const sqChapter04Module: ChapterModule = {
  chapter: sqChapter04,
  quizzes: sqChapter04Quizzes,
  exercises: sqChapter04Exercises,
  codeExamples: sqChapter04CodeExamples,
  media: sqChapter04Media,
};
