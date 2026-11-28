import { chapter01LessonLoaders } from "./chapters/01-machine-learning-landscape/lessons";
import { chapter02LessonLoaders } from "./chapters/02-end-to-end-project/lessons";
import { chapter03LessonLoaders } from "./chapters/03-classification/lessons";
import { chapter04LessonLoaders } from "./chapters/04-training-models/lessons";
import { chapter05LessonLoaders } from "./chapters/05-decision-trees/lessons";
import { chapter06LessonLoaders } from "./chapters/06-ensemble-learning/lessons";
import { chapter07LessonLoaders } from "./chapters/07-dimensionality-reduction/lessons";
import { chapter08LessonLoaders } from "./chapters/08-unsupervised-learning/lessons";
import { chapter09LessonLoaders } from "./chapters/09-intro-to-neural-networks/lessons";
import { chapter10LessonLoaders } from "./chapters/10-neural-networks-with-pytorch/lessons";
import { chapter11LessonLoaders } from "./chapters/11-training-deep-networks/lessons";
import { chapter12LessonLoaders } from "./chapters/12-computer-vision-cnn/lessons";
import { chapter13LessonLoaders } from "./chapters/13-sequences-rnn-cnn/lessons";
import { chapter14LessonLoaders } from "./chapters/14-nlp-rnn-attention/lessons";
import { chapter15LessonLoaders } from "./chapters/15-transformers-nlp/lessons";
import { chapter16LessonLoaders } from "./chapters/16-vision-multimodal-transformers/lessons";
import { chapter17LessonLoaders } from "./chapters/17-speeding-up-transformers/lessons";
import { chapter18LessonLoaders } from "./chapters/18-autoencoders-gans-diffusion/lessons";
import { chapter19LessonLoaders } from "./chapters/19-reinforcement-learning/lessons";
import { sqChapter01LessonLoaders } from "./chapters/sq01-ml-fundamentals/lessons";
import { sqChapter02LessonLoaders } from "./chapters/sq02-cross-validation/lessons";
import { sqChapter03LessonLoaders } from "./chapters/sq03-statistics-fundamentals/lessons";
import { sqChapter04LessonLoaders } from "./chapters/sq04-linear-regression/lessons";
import { sqChapter05LessonLoaders } from "./chapters/sq05-gradient-descent/lessons";
import type { LessonLoader } from "./types";

export const lessonLoaders: Record<string, LessonLoader> = {
  ...chapter01LessonLoaders,
  ...chapter02LessonLoaders,
  ...chapter03LessonLoaders,
  ...chapter04LessonLoaders,
  ...chapter05LessonLoaders,
  ...chapter06LessonLoaders,
  ...chapter07LessonLoaders,
  ...chapter08LessonLoaders,
  ...chapter09LessonLoaders,
  ...chapter10LessonLoaders,
  ...chapter11LessonLoaders,
  ...chapter12LessonLoaders,
  ...chapter13LessonLoaders,
  ...chapter14LessonLoaders,
  ...chapter15LessonLoaders,
  ...chapter16LessonLoaders,
  ...chapter17LessonLoaders,
  ...chapter18LessonLoaders,
  ...chapter19LessonLoaders,
  ...sqChapter01LessonLoaders,
  ...sqChapter02LessonLoaders,
  ...sqChapter03LessonLoaders,
  ...sqChapter04LessonLoaders,
  ...sqChapter05LessonLoaders,
};
