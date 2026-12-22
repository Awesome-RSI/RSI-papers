---
title: "P^2O: Joint Policy and Prompt Optimization"
authors:
- "Xinyu Lu"
- "Kaiqi Zhang"
- "Jinglin Yang"
- "Boxi Cao"
- "Yaojie Lu"
- "Hongyu Lin"
- "Min He"
- "Xianpei Han"
- "Le Sun"
institutions:
- "Chinese Information Processing Laboratory, Institute of Software, Chinese Academy of Sciences"
- "University of Chinese Academy of Sciences"
- "Institute of Information Engineering, Chinese Academy of Sciences"
- "School of Cyber Security, University of Chinese Academy of Sciences"
- "National Computer Network Emergency Response Technical Team/Coordination Center of China"
year: 2026
published_at: "2026-03-23T12:08:47Z"
updated_at: "2026-12-18T08:14:31Z"
abstract: |-
  Reinforcement Learning with Verifiable Rewards (RLVR) enhances Large Language Model (LLM) reasoning but suffers from advantage collapse: when all rollouts of a query receive identical rewards, the group variance vanishes, most damagingly on hard samples, where scaling rollout budgets yields little. We introduce Joint Policy and Prompt Optimization (P$^2$O) to mitigate this collapse by alternating continuous policy updates with discrete prompt evolution. P$^2$O mines hard samples with a success-rate threshold, evolves reasoning prompts for them with GEPA, and internalizes the elicited trajectories via context distillation, which optimizes each trajectory under the original query and thus removes inference-time prompting, with a Context Ratio Mask (CRM) filtering out extreme likelihood ratios. P$^2$O restores critical advantage signals and surpasses the GRPO baseline by up to 7.9 points in average accuracy on six held-out benchmarks across all training datasets and backbones, while also outperforming DAPO and other baselines. The gains are especially pronounced on hard benchmarks, reaching up to 14.7 points above GRPO on average across AIME24 and AIME25. Our findings expose the limits of standard exploration in sparse-reward environments, illuminating the potential of unifying evolutionary algorithms with reinforcement learning. This integration of discrete semantic search and continuous parameter updates provides a self-reinforcing framework that facilitates more effective LLM alignment.
arxiv_id: "2603.21877"
doi: "10.48550/arXiv.2603.21877"
url: "https://arxiv.org/abs/2603.21877v5"
pdf: "https://arxiv.org/pdf/2603.21877v5"
github:
- "https://github.com/zlkqz/P2O"
- "https://github.com/QwenLM/Qwen2.5-Math"
research_directions:
- "Machine Learning"
- "Artificial Intelligence"
- "Reinforcement Learning in Robotics"
research_keywords:
- "Large Language Models"
- "Reasoning"
- "Reinforcement Learning"
- "Parameter-Efficient Fine-Tuning"
- "AI Safety"
- "reinforcement learning with verifiable rewards"
- "LLM alignment"
- "large language model reasoning"
- "prompt optimization"
- "evolutionary algorithms"
- "hard sample mining"
- "GEPA"
arxiv_categories:
- "cs.LG"
- "cs.AI"
citation_count: 7
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:42:09Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:42:04Z"
nickname: "P²O"
collection_added_at: "2026-09-02"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  A self-improvement loop that alternates policy and prompt optimization: evolved prompts give policy learning better exploration
  templates, while the improving policy supplies increasingly difficult, high-value seeds for the next prompt round; prompt-induced
  gains are distilled into the model parameters.
rsi_taxonomy:
  artifact:
  - "Parametric"
  - "Non-parametric"
  - "Context"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "Benchmark score"
  updater:
  - "Self"
  source:
  - "Benchmark"
  - "Executable verifier"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-score"
  - "Ground truth"
  - "Other"
  frequency:
  - "Batch"
  scope:
  - "General"
  - "Specialized"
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
