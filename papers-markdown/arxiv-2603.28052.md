---
title: "Meta-Harness: End-to-End Optimization of Model Harnesses"
nickname: "Meta-Harness"
authors:
- "Yoonho Lee"
- "Roshen Nair"
- "Qizheng Zhang"
- "Kangwook Lee"
- "Omar Khattab"
- "Chelsea Finn"
institutions:
- "Stanford University"
- "KRAFTON"
- "Massachusetts Institute of Technology"
year: 2026
published_at: "2026-03-30T05:33:50Z"
updated_at: "2026-03-30T05:33:50Z"
collection_added_at: "2026-09-07"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "The performance of large language model (LLM) systems depends not only on model weights, but also on their harness: the code that determines what information to store, retrieve, and present to the model. Yet harnesses are still designed largely by hand, and existing text optimizers are poorly matched to this setting because they compress feedback too aggressively. We introduce Meta-Harness, an outer-loop system that searches over harness code for LLM applications. It uses an agentic proposer that accesses the source code, scores, and execution traces of all prior candidates through a filesystem. On online text classification, Meta-Harness improves over a state-of-the-art context management system by 7.7 points while using 4x fewer context tokens. On retrieval-augmented math reasoning, a single discovered harness improves accuracy on 200 IMO-level problems by 4.7 points on average across five held-out models. On agentic coding, discovered harnesses surpass the best hand-engineered baselines on TerminalBench-2. Together, these results show that richer access to prior experience can enable automated harness engineering."
summary: "Lets an agentic proposer inspect the code, scores, and execution traces of all prior candidates through a filesystem, then search for better task-specific harness code."
doi: "10.48550/arXiv.2603.28052"
url: "https://arxiv.org/abs/2603.28052v1"
pdf: "https://arxiv.org/pdf/2603.28052v1"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Large Language Models"
- "Reasoning"
- "Retrieval-Augmented Generation"
arxiv_categories:
- "cs.AI"
arxiv_id: "2603.28052"
github:
- "https://github.com/stanford-iris-lab/meta-harness-tbench2-artifact"
- "https://github.com/agentskills/agentskills"
- "https://github.com/langchain-ai/langchain"
- "https://github.com/algorithmicsuperintelligence/openevolve"
- "https://github.com/krafton-ai/kira"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Memory"
  mode:
  - "Offline"
  topology:
  - "Graph"
  selection:
  - "Combined metrics"
  updater:
  - "Teacher"
  source:
  - "Benchmark"
  - "Executable verifier"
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

让 Agentic Proposer 通过文件系统查看所有历史候选方案的代码、分数和执行轨迹，再搜索表现更好的任务专用 Harness 代码。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
