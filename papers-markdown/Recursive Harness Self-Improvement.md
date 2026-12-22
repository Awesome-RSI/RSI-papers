---
title: "Recursive Harness Self-Improvement"
authors:
- "Hyunin Lee"
- "Jinglue Xu"
- "Jeffrey Seely"
- "Donghyun Lee"
- "Matei Zaharia"
- "Yujin Tang"
institutions:
- "Sakana AI"
- "UC Berkeley Under model–harness co-evolution, harnesses are not merely inference-time scaffolds but data- generating components\
  \ whose execution traces can shape future foundation models. This motivates harness-in-the-looplearning: optimizing harnesses\
  \ for both immediate agent performance and the quality of traces used for future model training. However, continually updating\
  \ provider-built scaffolds is costly and labor-intensive. We therefore investigate whether optimizing user-constructed harnesses\
  \ in a task-specific manner can improve execution-trace quality while remaining computa- tionally lightweight and requiring\
  \ only a few update iterations. To this end, we introduceRecursive Harness Self-Improvement(RHI), which represents the harness\
  \ as a prompt-level specification of the agent loop and iteratively refines it using pairwise feedback over its own revision\
  \ history. Across 30 synthetic machine-learning research tasks spanning quantitative finance, robotics, and pharmacy, a\
  \ few RHI iterations suffice to substantially raise the performance ceiling of low-reasoning-effort agents, exceeding the\
  \ corresponding maximum-reasoning-effort setting while reducing inference cost by up to 60%. We show that these gains arise\
  \ primarily from improved task-specific context management through more effective inter-agent information flow rather than\
  \ longer reasoning traces. Finally, we formalize this behavior as an information-theoretic hypothesis for RHI’s implicit\
  \ optimization objective, suggesting RHI as a practical algorithm for continual learning within the paradigm of model–harness\
  \ co-evolution. high [0] [1] [2] [3] [4] 0 10 20 30win over 30 tasks sonnet-4.6 vs max high [0] [1] [2] opus-4.7 vs xhigh\
  \ high [0] [1] [2] opus-4.7 vs max 0 1 2 Normalized cost high [0] [1] [2] 0 10 20 30win over 30 tasks opus-4.8 vs xhigh\
  \ high [0] [1] [2] opus-4.8 vs max high [0] [1] [2] opus-4.8 vs ultracode 0 1 2 Normalized cost PERFORMANCE high+RHI wins\
  \ xhigh/max/ultracode wins + ties COST high+RHI xhigh/max/ultracode RHI iterations Figure 1| Few-shot RHI raises the performance\
  \ plateaus of test-time scaling.Across30 synthetic ML research tasks,high-reasoningsonnet-4.6,opus-4.7, andopus-4.8 agents\
  \ with RHI-improved harnesses achieve higher pairwise win counts than evaluated test-time scaling baselines selected fromxhigh,\
  \ max, andultracode. Bars report mean wins over two LLM judges and three seeds. A crown () marks mean wins above19.5out\
  \ of30. ∗Work initiated and done during an internship at Sakana AI. Corresponding author:hyunin@sakana.ai arXiv:2607.15524v1\
  \ [cs.LG] 17 Jul 2026"
year: 2026
published_at: "2026-07-17T00:21:19Z"
updated_at: "2026-07-17T00:21:19Z"
abstract: |-
  Under model--harness co-evolution, harnesses are not merely inference-time scaffolds but data-generating components whose execution traces can shape future foundation models. This motivates harness-in-the-loop learning: optimizing harnesses for both immediate agent performance and the quality of traces used for future model training. However, continually updating provider-built scaffolds is costly and labor-intensive. We therefore investigate whether optimizing user-constructed harnesses in a task-specific manner can improve execution-trace quality while remaining computationally lightweight and requiring only a few update iterations. To this end, we introduce Recursive Harness Self-Improvement (RHI), which represents the harness as a prompt-level specification of the agent loop and iteratively refines it using pairwise feedback over its own revision history. Across 30 synthetic machine-learning research tasks spanning quantitative finance, robotics, and pharmacy, a few RHI iterations suffice to substantially raise the performance ceiling of low-reasoning-effort agents, exceeding the corresponding maximum-reasoning-effort setting while reducing inference cost by up to 60%. We show that these gains arise primarily from improved task-specific context management through more effective inter-agent information flow rather than longer reasoning traces. Finally, we formalize this behavior as an information-theoretic hypothesis for RHI's implicit optimization objective, suggesting RHI as a practical algorithm for continual learning within the paradigm of model--harness co-evolution.
arxiv_id: "2607.15524"
doi: "10.48550/arXiv.2607.15524"
url: "https://arxiv.org/abs/2607.15524v1"
pdf: "https://arxiv.org/pdf/2607.15524v1"
github:
- "https://github.com/openai/swarm"
- "https://github.com/ARISE-Initiative/robosuite"
research_directions:
- "Machine Learning"
- "Artificial Intelligence"
- "AI-based Problem Solving and Planning"
research_keywords:
- "Reasoning"
- "Self-Evolving Models"
- "context management"
- "continual learning"
arxiv_categories:
- "cs.LG"
- "cs.AI"
citation_count: 75
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:46:17Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:46:08Z"
nickname: "RHI"
collection_added_at: "2026-09-07"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Represents an agent loop as a prompt-level harness and repeatedly revises it using pairwise feedback accumulated across
  consecutive versions.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "Benchmark score"
  updater:
  - "Teacher"
  source:
  - "Benchmark"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Non-binary"
  - "Non-score"
  - "LLM-as-a-judge"
  frequency:
  - "Batch"
  scope:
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
