---
title: "EvoDisco: Strategy Discovery for Evolving Agent Memory"
nickname: "EvoDisco"
authors:
- "Mingyang Liu"
- "Qingcan Kang"
- "Shixiong Kai"
- "Kaichao Liang"
- "Xiaojin Fu"
- "Tao Zhong"
- "Linqi Song"
institutions:
- "City University of Hong Kong"
- "Huawei Technologies"
- "Huawei Technologies Ltd."
year: 2026
published_at: "2026-11-17T02:37:56Z"
updated_at: "2026-11-17T02:37:56Z"
collection_added_at: "2026-11-22"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Large language model agents accumulate experience in memory, and how that memory evolves during interaction is as important as what it stores. Recent methods update memory online, yet both the operators that transform memory and the rules that select them remain fixed by design. We propose EvoDisco, which formulates agent memory evolution as evolutionary strategy discovery: the agent must discover which operator to apply, when to apply it, and how to instantiate it, rather than rewriting memory under a static operator schedule. A learnable policy conditions on the current memory state and recent task history, then selects and instantiates one of four semantic operators---Abstract, Refine, Bridge, and Reframe---which respectively compress related memories, decompose overloaded entries, connect weakly linked experiences, and reorganize retrieved reasoning chains. The policy is updated with a bi-level fitness. An inner signal scores each transformation using a retrieval-quality improvement regularized by memory complexity. An outer signal scores strategic efficacy over a window of past decisions, combining historical operator-utility regret, utility-prediction error, and selection diversity. Under a one-pass online plus frozen-transfer protocol on ALFWorld, WebShop, and LifelongAgentBench (OS and DB), EvoDisco improves over strong memory baselines including MemP and MemRL. The largest gains are on ALFWorld ($+8.8$ online / $+12.9$ frozen-transfer points over MemP; $+16.4$ / $+17.9$ over MemRL). Ablations attribute these gains to both fitness levels and the operator library."
summary: "Formulates agent memory evolution as strategy discovery over a multi-relational memory graph: when triggered during an online task stream, a learnable policy conditions on graph statistics, retrieval behavior, recent outcomes, and structural deficiencies to select and instantiate one of four cognitive operators (Abstract, Refine, Bridge, and Reframe), retaining edits without rollback while training the policy with immediate retrieval-versus-complexity utility and window-level strategic efficacy."
doi: "10.48550/arXiv.2611.22102"
url: "https://arxiv.org/abs/2611.22102v1"
pdf: "https://arxiv.org/pdf/2611.22102v1"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Large Language Models"
- "Reasoning"
- "Agent memory"
- "Strategy discovery"
- "Large language model agents"
- "Evolutionary learning"
arxiv_categories:
- "cs.AI"
arxiv_id: "2611.22102"
citation_count: 0
citation_source: "Semantic Scholar"
citation_checked_at: "2026-12-11T05:42:34Z"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Online"
  topology:
  - "Sequential"
  selection:
  - "No validation"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
  - "Non-score"
  - "Other"
  frequency:
  - "Event"
  - "Trajectory"
  - "Batch"
  scope:
  - "Specialized"
collection_metadata:
  collection: "awesome-rsi"
  type: "method"
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "semantic_scholar"
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and that budget is used up ($0.0006 remaining; resets at midnight UTC). Use your own key instead: add ?api_key=YOUR_"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

将智能体记忆演化建模为多关系记忆图上的策略发现：在连续在线任务流中触发整理时，可学习策略结合图结构统计、检索表现、近期结果与结构缺陷，从归纳（Abstract）、拆分（Refine）、连接（Bridge）和关系重构（Reframe）四类认知算子中选择并实例化编辑操作；每次图修改直接保留而不回滚，同时利用检索增益与结构复杂度构成的即时效用及滑动窗口策略效能更新选择策略。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
