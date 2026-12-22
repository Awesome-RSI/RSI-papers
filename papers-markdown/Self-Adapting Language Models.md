---
title: "Self-Adapting Language Models"
authors:
- "Adam Zweiger"
- "Jyothish Pari"
- "Han Guo"
- "Ekin Akyürek"
- "Yoon Kim"
- "Pulkit Agrawal"
institutions:
- "Massachusetts Institute of Technology"
year: 2025
published_at: "2025-06-12T17:48:13Z"
updated_at: "2025-09-18T16:17:30Z"
abstract: |-
  Large language models (LLMs) are powerful but static; they lack mechanisms to adapt their weights in response to new tasks, knowledge, or examples. We introduce Self-Adapting LLMs (SEAL), a framework that enables LLMs to self-adapt by generating their own finetuning data and update directives. Given a new input, the model produces a self-edit-a generation that may restructure the information in different ways, specify optimization hyperparameters, or invoke tools for data augmentation and gradient-based updates. Through supervised finetuning (SFT), these self-edits result in persistent weight updates, enabling lasting adaptation. To train the model to produce effective self-edits, we use a reinforcement learning loop with the downstream performance of the updated model as the reward signal. Unlike prior approaches that rely on separate adaptation modules or auxiliary networks, SEAL directly uses the model's own generation to control its adaptation process. Experiments on knowledge incorporation and few-shot generalization show that SEAL is a promising step toward language models capable of self-directed adaptation. Our website and code is available at https://jyopari.github.io/posts/seal.
arxiv_id: "2506.10943"
doi: "10.48550/arXiv.2506.10943"
url: "https://arxiv.org/abs/2506.10943v2"
pdf: "https://arxiv.org/pdf/2506.10943v2"
research_directions:
- "Machine Learning"
- "Domain Adaptation and Few-Shot Learning"
research_keywords:
- "Large Language Models"
- "Reinforcement Learning"
- "few-shot generalization"
- "knowledge incorporation"
- "supervised fine-tuning"
- "reinforcement learning from human feedback"
- "data augmentation"
arxiv_categories:
- "cs.LG"
citation_count: 218
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:39:55Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:39:48Z"
nickname: "SEAL"
collection_added_at: "2026-08-31"
venue: "NeurIPS 2025"
publication_status: "accepted"
summary: >-
  The model writes self-edits that specify its own finetuning data and update directives; downstream performance rewards self-edits
  that produce useful weight changes.
rsi_taxonomy:
  artifact:
  - "Parametric"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "Benchmark score"
  updater:
  - "Self"
  source:
  - "Train/dev set"
  feedback:
  - "Score"
  - "Non-binary"
  - "Non-score"
  - "Ground truth"
  frequency:
  - "Batch"
  scope:
  - "General"
collection_metadata:
  collection: "awesome-rsi"
  type: "method"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

由人工或 Agent 后续整理论文解决的问题、核心机制，以及方法如何运行。Paperflow 不自动覆盖。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
