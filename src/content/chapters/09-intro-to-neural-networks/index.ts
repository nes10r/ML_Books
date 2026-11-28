import type { ChapterModule } from "@/content/types";
import { chapter09CodeExamples, chapter09Media } from "./assets";
import { chapter09 } from "./chapter";
import { chapter09Exercises } from "./exercises";
import { chapter09Quizzes } from "./quizzes";

export const chapter09Module: ChapterModule = {
  chapter: chapter09,
  quizzes: chapter09Quizzes,
  exercises: chapter09Exercises,
  codeExamples: chapter09CodeExamples,
  media: chapter09Media,
};
