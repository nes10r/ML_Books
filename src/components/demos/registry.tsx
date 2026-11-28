"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { DemoErrorBoundary } from "./demo-error-boundary";
import { DemoLoading } from "./demo-loading";

/**
 * Demo ID → lazily loaded client component. Each demo is code-split so a
 * lesson only downloads the simulations it actually embeds.
 * IDs must match `content/demos.ts` (enforced by tests).
 */
export const demoComponents = {
  "supervision-types": dynamic(() => import("./supervision-types-demo"), { loading: DemoLoading }),
  "online-learning": dynamic(() => import("./online-learning-demo"), { loading: DemoLoading }),
  "model-vs-instance": dynamic(() => import("./model-vs-instance-demo"), { loading: DemoLoading }),
  "overfitting-polynomial": dynamic(() => import("./overfitting-demo"), { loading: DemoLoading }),
  "stratified-split": dynamic(() => import("./stratified-split-demo"), { loading: DemoLoading }),
  "correlation-explorer": dynamic(() => import("./correlation-explorer-demo"), { loading: DemoLoading }),
  "feature-scaling": dynamic(() => import("./feature-scaling-demo"), { loading: DemoLoading }),
  "grid-search": dynamic(() => import("./grid-search-demo"), { loading: DemoLoading }),
  "threshold-explorer": dynamic(() => import("./threshold-explorer-demo"), { loading: DemoLoading }),
  "roc-compare": dynamic(() => import("./roc-compare-demo"), { loading: DemoLoading }),
  "digit-draw": dynamic(() => import("./digit-draw-demo"), { loading: DemoLoading }),
  "confusion-explorer": dynamic(() => import("./confusion-explorer-demo"), { loading: DemoLoading }),
  "gradient-descent": dynamic(() => import("./gradient-descent-demo"), { loading: DemoLoading }),
  "gd-variants": dynamic(() => import("./gd-variants-demo"), { loading: DemoLoading }),
  "learning-curves": dynamic(() => import("./learning-curves-demo"), { loading: DemoLoading }),
  "regularization-paths": dynamic(() => import("./regularization-paths-demo"), { loading: DemoLoading }),
  "logistic-boundary": dynamic(() => import("./logistic-boundary-demo"), { loading: DemoLoading }),
  "tree-builder": dynamic(() => import("./tree-builder-demo"), { loading: DemoLoading }),
  "split-finder": dynamic(() => import("./split-finder-demo"), { loading: DemoLoading }),
  "tree-regularization": dynamic(() => import("./tree-regularization-demo"), { loading: DemoLoading }),
  "regression-tree": dynamic(() => import("./regression-tree-demo"), { loading: DemoLoading }),
  "tree-instability": dynamic(() => import("./tree-instability-demo"), { loading: DemoLoading }),
  "voting-wisdom": dynamic(() => import("./voting-wisdom-demo"), { loading: DemoLoading }),
  "bagging-forest": dynamic(() => import("./bagging-forest-demo"), { loading: DemoLoading }),
  "gradient-boosting": dynamic(() => import("./gradient-boosting-demo"), { loading: DemoLoading }),
  "curse-dimensionality": dynamic(() => import("./curse-dimensionality-demo"), { loading: DemoLoading }),
  "pca-projection": dynamic(() => import("./pca-projection-demo"), { loading: DemoLoading }),
  "pca-compression": dynamic(() => import("./pca-compression-demo"), { loading: DemoLoading }),
  "kmeans-steps": dynamic(() => import("./kmeans-steps-demo"), { loading: DemoLoading }),
  "kmeans-elbow": dynamic(() => import("./kmeans-elbow-demo"), { loading: DemoLoading }),
  "dbscan": dynamic(() => import("./dbscan-demo"), { loading: DemoLoading }),
  "gmm-anomaly": dynamic(() => import("./gmm-anomaly-demo"), { loading: DemoLoading }),
  "perceptron": dynamic(() => import("./perceptron-demo"), { loading: DemoLoading }),
  "backprop": dynamic(() => import("./backprop-demo"), { loading: DemoLoading }),
  "nn-playground": dynamic(() => import("./nn-playground-demo"), { loading: DemoLoading }),
  "tensor-broadcasting": dynamic(() => import("./tensor-broadcasting-demo"), { loading: DemoLoading }),
  "autograd-graph": dynamic(() => import("./autograd-graph-demo"), { loading: DemoLoading }),
  "training-loop": dynamic(() => import("./training-loop-demo"), { loading: DemoLoading }),
  "gradient-flow": dynamic(() => import("./gradient-flow-demo"), { loading: DemoLoading }),
  "optimizer-race": dynamic(() => import("./optimizer-race-demo"), { loading: DemoLoading }),
  "lr-schedules": dynamic(() => import("./lr-schedules-demo"), { loading: DemoLoading }),
  "mc-dropout": dynamic(() => import("./mc-dropout-demo"), { loading: DemoLoading }),
  "conv-explorer": dynamic(() => import("./conv-explorer-demo"), { loading: DemoLoading }),
  "cnn-shapes": dynamic(() => import("./cnn-shapes-demo"), { loading: DemoLoading }),
  "iou-nms": dynamic(() => import("./iou-nms-demo"), { loading: DemoLoading }),
  "rnn-unroll": dynamic(() => import("./rnn-unroll-demo"), { loading: DemoLoading }),
  "forecasting-baselines": dynamic(() => import("./forecasting-baselines-demo"), { loading: DemoLoading }),
  "lstm-cell": dynamic(() => import("./lstm-cell-demo"), { loading: DemoLoading }),
  "bpe-tokenizer": dynamic(() => import("./bpe-tokenizer-demo"), { loading: DemoLoading }),
  "beam-search": dynamic(() => import("./beam-search-demo"), { loading: DemoLoading }),
  "attention-explorer": dynamic(() => import("./attention-explorer-demo"), { loading: DemoLoading }),
  "self-attention": dynamic(() => import("./self-attention-demo"), { loading: DemoLoading }),
  "positional-encoding": dynamic(() => import("./positional-encoding-demo"), { loading: DemoLoading }),
  "sampling-strategies": dynamic(() => import("./sampling-strategies-demo"), { loading: DemoLoading }),
  "patch-explorer": dynamic(() => import("./patch-explorer-demo"), { loading: DemoLoading }),
  "window-attention": dynamic(() => import("./window-attention-demo"), { loading: DemoLoading }),
  "contrastive-loss": dynamic(() => import("./contrastive-loss-demo"), { loading: DemoLoading }),
  "number-formats": dynamic(() => import("./number-formats-demo"), { loading: DemoLoading }),
  "quantization": dynamic(() => import("./quantization-demo"), { loading: DemoLoading }),
  "kv-cache": dynamic(() => import("./kv-cache-demo"), { loading: DemoLoading }),
  "ae-bottleneck": dynamic(() => import("./ae-bottleneck-demo"), { loading: DemoLoading }),
  "gan-1d": dynamic(() => import("./gan-1d-demo"), { loading: DemoLoading }),
  "diffusion-2d": dynamic(() => import("./diffusion-2d-demo"), { loading: DemoLoading }),
  "cartpole-policy": dynamic(() => import("./cartpole-policy-demo"), { loading: DemoLoading }),
  "gridworld-qlearning": dynamic(() => import("./gridworld-qlearning-demo"), { loading: DemoLoading }),
  "bandit-exploration": dynamic(() => import("./bandit-exploration-demo"), { loading: DemoLoading }),
  "sq-prediction-classification": dynamic(() => import("./sq-prediction-classification-demo"), { loading: DemoLoading }),
  "sq-line-vs-squiggle": dynamic(() => import("./sq-line-vs-squiggle-demo"), { loading: DemoLoading }),
  "sq-variable-types": dynamic(() => import("./sq-variable-types-demo"), { loading: DemoLoading }),
  "sq-bias-variance": dynamic(() => import("./sq-bias-variance-demo"), { loading: DemoLoading }),
  "sq-split-luck": dynamic(() => import("./sq-split-luck-demo"), { loading: DemoLoading }),
  "sq-kfold-visual": dynamic(() => import("./sq-kfold-visual-demo"), { loading: DemoLoading }),
  "sq-cv-tuning": dynamic(() => import("./sq-cv-tuning-demo"), { loading: DemoLoading }),
  "sq-histogram-bins": dynamic(() => import("./sq-histogram-bins-demo"), { loading: DemoLoading }),
  "sq-distribution-explorer": dynamic(() => import("./sq-distribution-explorer-demo"), { loading: DemoLoading }),
  "sq-residual-squares": dynamic(() => import("./sq-residual-squares-demo"), { loading: DemoLoading }),
  "sq-r-squared": dynamic(() => import("./sq-r-squared-demo"), { loading: DemoLoading }),
  "sq-pvalue-simulator": dynamic(() => import("./sq-pvalue-simulator-demo"), { loading: DemoLoading }),
  "sq-ssr-landscape": dynamic(() => import("./sq-ssr-landscape-demo"), { loading: DemoLoading }),
  "sq-regression-significance": dynamic(() => import("./sq-regression-significance-demo"), { loading: DemoLoading }),
  "sq-multiple-regression": dynamic(() => import("./sq-multiple-regression-demo"), { loading: DemoLoading }),
  "sq-gd-intercept": dynamic(() => import("./sq-gd-intercept-demo"), { loading: DemoLoading }),
  "sq-gd-two-params": dynamic(() => import("./sq-gd-two-params-demo"), { loading: DemoLoading }),
  "sq-sgd-compare": dynamic(() => import("./sq-sgd-compare-demo"), { loading: DemoLoading }),
} satisfies Record<string, ComponentType>;

export type DemoId = keyof typeof demoComponents;
export const registeredDemoIds = Object.keys(demoComponents) as DemoId[];

export function DemoRenderer({ id }: { id: string }) {
  const Component = (demoComponents as Record<string, ComponentType | undefined>)[id];
  if (!Component) {
    throw new Error(`Demo komponenti qeydiyyatda deyil: '${id}'`);
  }
  return (
    <DemoErrorBoundary>
      <Component />
    </DemoErrorBoundary>
  );
}
