---
title: "Learning from Revision Consequences: Hindsight Meta-Experience Distillation for Self-Improving Agents"
nickname: "HMED"
authors:
- "Qianhan Feng"
- "Zhongzhen Huang"
- "Yakun Zhu"
- "Xiaofan Zhang"
- "Qi Dou"
institutions:
- "The Chinese University of Hong Kong"
- "Shanghai Jiao Tong University"
- "Shanghai Innovation Institute"
year: 2026
published_at: "2026-10-06T08:43:43Z"
updated_at: "2026-10-06T08:43:43Z"
collection_added_at: "2026-10-12"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "As agents continuously improve by generating and revising Skills, the process that discovers and refines those Skills becomes a learnable object in its own right. Task-Skills directly act on task execution, whereas Meta-Skills govern how agents discover and improve future Skills; their value therefore emerges through the subsequent search processes they induce. Existing approaches improve Meta-Skills from observed raw Skill-search trajectories and branch outcomes. However, branch performance entangles the effects of the initial discovery state and the Meta-Skill revision that generated the search process, making it difficult to characterize what a particular revision actually changed, and pushing updates toward revisions that benefit from favorable states rather than those that improve the process. We introduce HMED (Hindsight Meta-Experience Distillation), a mechanism for constructing Meta-Experience for self-improving agents. HMED revisits the completed event from which a revision originates and re-executes the incumbent and revised Meta-Skills from the same restored discovery state, so that the changes associated with the revision can be observed under a shared condition. Each comparison is distilled into a Meta-Experience, a structured record that can be reused by future updates, so that even revisions that are not ultimately retained still contribute a learning signal. Across three interactive agent benchmarks and both open-source and closed-source models, HMED consistently improves Skill discovery performance over strong baselines, shifting Meta-Skill learning beyond branch outcomes toward the consequences of changing the improvement process."
summary: "Replays skill discovery under old and revised Meta-Skills from matched states, retaining useful revisions and recording their consequences to guide later updates."
doi: "10.48550/arXiv.2610.07979"
url: "https://arxiv.org/abs/2610.07979v1"
pdf: "https://arxiv.org/pdf/2610.07979v1"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Self-Evolving Models"
arxiv_categories:
- "cs.AI"
arxiv_id: "2610.07979"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Graph"
  selection:
  - "Artifact validation"
  - "Benchmark score"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
  - "Non-score"
  - "Other"
  frequency:
  - "Batch"
  scope:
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

从相同状态分别运行修改前后的 Meta-Skill，比较技能搜索结果，保留有效修改，并把修改产生的影响记录为经验，指导后续更新。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
