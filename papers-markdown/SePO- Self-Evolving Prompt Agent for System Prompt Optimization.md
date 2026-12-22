---
title: "SePO: Self-Evolving Prompt Agent for System Prompt Optimization"
authors:
- "Wangcheng Tao"
- "Han Wu"
- "Weng-Fai Wong"
year: 2026
published_at: "2026-06-03T05:20:30Z"
updated_at: "2026-06-03T05:20:30Z"
abstract: |-
  System prompt optimization improves agent behavior without modifying the underlying model, yielding human-readable, model-agnostic instructions. Existing methods build a prompt agent that refines task agents' system prompts, yet leave the prompt agent's own system prompt hand-engineered and fixed. We propose Self-Evolving Prompt Optimization (SePO), which treats the prompt agent's own system prompt as an optimization target alongside task agents' system prompts. SePO adopts a self-referential design. A single prompt agent improves both task agents' system prompts and its own under an open-ended evolutionary search that maintains an archive of candidate prompts as stepping stones. Training proceeds in two stages: pre-training evolves the prompt agent on a multi-task pool, and fine-tuning then applies it to a target task. Across five benchmarks spanning math (AIME'25), abstract reasoning (ARC-AGI-1), graduate-level science (GPQA), code generation (MBPP), and logic puzzles (Sudoku), SePO consistently outperforms Manual-CoT, TextGrad, and MetaSPO, improving the average accuracy by 4.49 points compared to Manual-CoT. The prompt optimization skill from pre-training also generalizes to tasks beyond the pre-training mixture, rather than memorizing per-task prompts.
arxiv_id: "2606.04465"
doi: "10.48550/arXiv.2606.04465"
url: "https://arxiv.org/abs/2606.04465v1"
pdf: "https://arxiv.org/pdf/2606.04465v1"
github:
- "https://github.com/taowangcheng/SePO"
research_directions:
- "Natural Language Processing"
- "Artificial Intelligence"
- "Topic Modeling"
research_keywords:
- "Reasoning"
- "Self-Evolving Models"
- "evolutionary search"
- "multi-task pre-training"
- "chain-of-thought prompting"
- "fine-tuning"
- "large language models"
arxiv_categories:
- "cs.CL"
- "cs.AI"
citation_count: 10
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:44:40Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:44:35Z"
warnings:
- "未识别到机构；该论文可能未使用编号机构格式，且外部数据库无机构数据"
nickname: "SePO"
institutions:
- "National University of Singapore"
- "City University of Hong Kong"
collection_added_at: "2026-09-07"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Evolves a prompt agent's own system prompt on a multi-task pool, then uses that improved prompt optimizer to evolve task-agent
  prompts for target tasks.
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
