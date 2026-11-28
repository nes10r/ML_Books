/**
 * Single registration point for all course content.
 *
 * To add a chapter: create `chapters/NN-slug/`, export a ChapterModule and
 * append it to `authoredChapters`. Its planned placeholder (same id) is
 * dropped automatically.
 */
import { chapter01Module } from "./chapters/01-machine-learning-landscape";
import { chapter02Module } from "./chapters/02-end-to-end-project";
import { chapter03Module } from "./chapters/03-classification";
import { chapter04Module } from "./chapters/04-training-models";
import { chapter05Module } from "./chapters/05-decision-trees";
import { chapter06Module } from "./chapters/06-ensemble-learning";
import { chapter07Module } from "./chapters/07-dimensionality-reduction";
import { chapter08Module } from "./chapters/08-unsupervised-learning";
import { chapter09Module } from "./chapters/09-intro-to-neural-networks";
import { chapter10Module } from "./chapters/10-neural-networks-with-pytorch";
import { chapter11Module } from "./chapters/11-training-deep-networks";
import { chapter12Module } from "./chapters/12-computer-vision-cnn";
import { chapter13Module } from "./chapters/13-sequences-rnn-cnn";
import { chapter14Module } from "./chapters/14-nlp-rnn-attention";
import { chapter15Module } from "./chapters/15-transformers-nlp";
import { chapter16Module } from "./chapters/16-vision-multimodal-transformers";
import { chapter17Module } from "./chapters/17-speeding-up-transformers";
import { chapter18Module } from "./chapters/18-autoencoders-gans-diffusion";
import { chapter19Module } from "./chapters/19-reinforcement-learning";
import { sqChapter01Module } from "./chapters/sq01-ml-fundamentals";
import { sqChapter02Module } from "./chapters/sq02-cross-validation";
import { sqChapter03Module } from "./chapters/sq03-statistics-fundamentals";
import { sqChapter04Module } from "./chapters/sq04-linear-regression";
import { sqChapter05Module } from "./chapters/sq05-gradient-descent";
import { plannedChapters } from "./chapters/planned";
import { course } from "./course";
import { datasets } from "./datasets";
import { demos } from "./demos";
import { glossary } from "./glossary";
import { resources } from "./resources";
import type { ChapterModule } from "./types";

const authoredChapters: ChapterModule[] = [chapter01Module, chapter02Module, chapter03Module, chapter04Module, chapter05Module, chapter06Module, chapter07Module, chapter08Module, chapter09Module, chapter10Module, chapter11Module, chapter12Module, chapter13Module, chapter14Module, chapter15Module, chapter16Module, chapter17Module, chapter18Module, chapter19Module, sqChapter01Module, sqChapter02Module, sqChapter03Module, sqChapter04Module, sqChapter05Module];

const authoredIds = new Set(authoredChapters.map((m) => m.chapter.id));

export const chapterModules: ChapterModule[] = [
  ...authoredChapters,
  ...plannedChapters.filter((c) => !authoredIds.has(c.id)).map((chapter) => ({ chapter })),
];

export const rawContent = {
  course,
  chapterModules,
  demos,
  datasets,
  glossary,
  resources,
};
export type RawContent = typeof rawContent;
