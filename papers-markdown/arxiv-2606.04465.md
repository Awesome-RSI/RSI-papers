---
title: "SePO: Self-Evolving Prompt Agent for System Prompt Optimization"
nickname: "SePO"
authors:
- "Wangcheng Tao"
- "Han Wu"
- "Weng-Fai Wong"
institutions:
- "National University of Singapore"
- "City University of Hong Kong"
year: 2026
published_at: "2026-06-03T05:20:30Z"
updated_at: "2026-06-03T05:20:30Z"
collection_added_at: "2026-09-07"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "System prompt optimization improves agent behavior without modifying the underlying model, yielding human-readable, model-agnostic instructions. Existing methods build a prompt agent that refines task agents' system prompts, yet leave the prompt agent's own system prompt hand-engineered and fixed. We propose Self-Evolving Prompt Optimization (SePO), which treats the prompt agent's own system prompt as an optimization target alongside task agents' system prompts. SePO adopts a self-referential design. A single prompt agent improves both task agents' system prompts and its own under an open-ended evolutionary search that maintains an archive of candidate prompts as stepping stones. Training proceeds in two stages: pre-training evolves the prompt agent on a multi-task pool, and fine-tuning then applies it to a target task. Across five benchmarks spanning math (AIME'25), abstract reasoning (ARC-AGI-1), graduate-level science (GPQA), code generation (MBPP), and logic puzzles (Sudoku), SePO consistently outperforms Manual-CoT, TextGrad, and MetaSPO, improving the average accuracy by 4.49 points compared to Manual-CoT. The prompt optimization skill from pre-training also generalizes to tasks beyond the pre-training mixture, rather than memorizing per-task prompts."
summary: "Evolves a prompt agent's own system prompt on a multi-task pool, then uses that improved prompt optimizer to evolve task-agent prompts for target tasks."
doi: "10.48550/arXiv.2606.04465"
url: "https://arxiv.org/abs/2606.04465v1"
pdf: "https://arxiv.org/pdf/2606.04465v1"
research_directions:
- "Natural Language Processing"
- "Artificial Intelligence"
research_keywords:
- "Reasoning"
- "Self-Evolving Models"
arxiv_categories:
- "cs.CL"
- "cs.AI"
arxiv_id: "2606.04465"
github:
- "https://github.com/taowangcheng/SePO"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  mode:
  - "Offline"
  topology:
  - "Tree"
  selection:
  - "Benchmark score"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Executable verifier"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
  frequency:
  - "Batch"
  scope:
  - "General"
  - "Specialized"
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

先在多任务池上进化 Prompt Agent 自己的系统提示词，再用改进后的提示词优化器为目标任务进化 Task Agent 的提示词。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
