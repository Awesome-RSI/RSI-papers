---
title: "SEEK: Skill-Routed Evaluation with Evolvable Knowledge for Industrial Search"
nickname: "SEEK"
authors:
- "Zhongxin Huang"
- "Songyang Li"
- "Renzhe Zhou"
- "Feiran Zhu"
- "Chenglei Dai"
- "Zhen Xiao"
- "Xuanping Li"
- "Jingwei Zhuo"
institutions:
- "Peking University"
- "Kuaishou Technology"
year: 2026
published_at: "2026-09-24T13:39:14Z"
updated_at: "2026-09-24T13:39:14Z"
collection_added_at: "2026-09-30"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Search quality evaluation provides essential supervision and diagnostic signals for the development and iteration of industrial search systems. Although large language models (LLMs) offer a scalable alternative to manual assessment, reliable automatic evaluation remains challenging: users experience search results at the page level, while the applicable evaluation criteria are multi-dimensional and continuously evolving. Packing all evaluation criteria into a unified prompt introduces irrelevant context and potential criterion interference, whereas internalizing them through post-training tightly couples rule updates with costly model retraining cycles. To address these issues, we propose Skill-routed Evaluation with Evolvable Knowledge (SEEK). Specifically, SEEK externalizes specific search evaluation criteria into a skill bank, dynamically routes relevant skills for each query-result list pair, and employs a task-adapted listwise evaluator to produce page-level judgments and failure mode attribution. A two-stage training pipeline teaches the evaluator to align evaluation criteria with human preferences, while a replay-gated skill bank allows recurring evaluation knowledge gaps to be incorporated without model retraining. Experiments on industrial short-video search show that SEEK improves listwise quality evaluation accuracy and achieves significant progress in attribution diagnosis. SEEK has been deployed at Kuaishou, a short-video platform with over 400 million daily active users, significantly improving the scale and quality of online search evaluation."
summary: "Uses reviewed search-evaluation errors to revise a skill bank, accepting changes only when they improve new cases without degrading historical replay performance."
doi: "10.48550/arXiv.2609.29803"
url: "https://arxiv.org/abs/2609.29803v1"
pdf: "https://arxiv.org/pdf/2609.29803v1"
research_directions:
- "Information Retrieval"
- "Artificial Intelligence"
research_keywords:
- "Large Language Models"
- "Search Evaluation"
- "Listwise Modeling"
- "LLM-as-a-Judge"
- "Self-Evolving Skills"
- "Self-Evolving"
arxiv_categories:
- "cs.IR"
- "cs.AI"
arxiv_id: "2609.29803"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Skill"
  mode:
  - "Online"
  topology:
  - "Sequential"
  selection:
  - "Benchmark score"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Human"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Non-binary"
  - "Non-score"
  - "Ground truth"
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

根据人工复核的搜索评价错误修订 Skill 库，仅在新样本上改善且历史回放表现未明显退化时接受修改。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
