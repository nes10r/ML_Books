import type { ChapterModule } from "@/content/types";
import { chapter14CodeExamples, chapter14Media } from "./assets";
import { chapter14 } from "./chapter";
import { chapter14Exercises } from "./exercises";
import { chapter14Quizzes } from "./quizzes";

export const chapter14Module: ChapterModule = {
  chapter: chapter14,
  quizzes: chapter14Quizzes,
  exercises: chapter14Exercises,
  codeExamples: chapter14CodeExamples,
  media: chapter14Media,
};
