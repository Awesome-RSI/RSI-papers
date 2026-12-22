---
title: "Escher-Loop: Mutual Evolution by Closed-Loop Self-Referential Optimization"
nickname: "Escher-Loop"
authors:
- "Ziyang Liu"
- "Xinyan Guo"
- "Xuchen Wei"
- "Han Hao"
- "Liu Yang"
institutions:
- "Shenzhen X-Institute"
- "Soochow University"
- "Shenzhen Loop Area Institute"
- "Tsinghua University"
- "National University of Singapore"
year: 2026
published_at: "2026-04-25T23:46:08Z"
updated_at: "2026-05-27T06:16:59Z"
collection_added_at: "2026-08-31"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "While recent autonomous agents demonstrate impressive capabilities, they predominantly rely on manually scripted workflows and handcrafted heuristics, inherently limiting their potential for open-ended improvement. To address this, we propose Escher-Loop, a fully closed-loop framework that operationalizes the mutual evolution of two distinct populations: Task Agents that solve concrete problems, and Optimizer Agents that recursively refine both the task agents and themselves. To sustain this self-referential evolution, we propose a dynamic benchmarking mechanism that seamlessly reuses the empirical scores of newly generated task agents as relative win-loss signals to update optimizers' scores. This mechanism leverages the evolution of task agents as an inherent signal to drive the evaluation and refinement of optimizers without additional overhead. Empirical evaluations on mathematical optimization problems demonstrate that Escher-Loop effectively pushes past the performance ceilings of static baselines, achieving the highest absolute peak performance across all evaluated tasks under matched compute. Remarkably, we observe that the optimizer agents dynamically adapt their strategies to match the shifting demands of high-performing task agents, which explains the system's continuous improvement and superior late-stage performance."
summary: "Maintains populations of task agents and optimizer agents; optimizers revise task programs and themselves while task-agent scores provide the signal for optimizer evolution."
doi: "10.48550/arXiv.2604.23472"
url: "https://arxiv.org/abs/2604.23472v2"
pdf: "https://arxiv.org/pdf/2604.23472v2"
research_directions:
- "Artificial Intelligence"
arxiv_categories:
- "cs.AI"
arxiv_id: "2604.23472"
github:
- "https://github.com/scaling-group/escher-loop"
- "https://github.com/algorithmicsuperintelligence/openevolve"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  mode:
  - "Offline"
  topology:
  - "Graph"
  selection:
  - "Benchmark score"
  updater:
  - "Teacher"
  source:
  - "Benchmark"
  feedback:
  - "Score"
  - "Non-binary"
  frequency:
  - "Batch"
  scope:
  - "General"
collection_metadata:
  collection: "awesome-rsi"
  type: "method"
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

同时维护任务智能体与优化器智能体两个群体；优化器既修改任务程序也修改自身，而任务智能体的得分又反过来驱动优化器演化。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
