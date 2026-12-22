---
title: "Meta-Harness: End-to-End Optimization of Model Harnesses"
authors:
- "Yoonho Lee"
- "Roshen Nair"
- "Qizheng Zhang"
- "Kangwook Lee"
- "Omar Khattab"
- "Chelsea Finn"
year: 2026
published_at: "2026-03-30T05:33:50Z"
updated_at: "2026-03-30T05:33:50Z"
abstract: |-
  The performance of large language model (LLM) systems depends not only on model weights, but also on their harness: the code that determines what information to store, retrieve, and present to the model. Yet harnesses are still designed largely by hand, and existing text optimizers are poorly matched to this setting because they compress feedback too aggressively. We introduce Meta-Harness, an outer-loop system that searches over harness code for LLM applications. It uses an agentic proposer that accesses the source code, scores, and execution traces of all prior candidates through a filesystem. On online text classification, Meta-Harness improves over a state-of-the-art context management system by 7.7 points while using 4x fewer context tokens. On retrieval-augmented math reasoning, a single discovered harness improves accuracy on 200 IMO-level problems by 4.7 points on average across five held-out models. On agentic coding, discovered harnesses surpass the best hand-engineered baselines on TerminalBench-2. Together, these results show that richer access to prior experience can enable automated harness engineering.
arxiv_id: "2603.28052"
doi: "10.48550/arXiv.2603.28052"
url: "https://arxiv.org/abs/2603.28052v1"
pdf: "https://arxiv.org/pdf/2603.28052v1"
github:
- "https://github.com/stanford-iris-lab/meta-harness-tbench2-artifact"
- "https://github.com/agentskills/agentskills"
- "https://github.com/langchain-ai/langchain"
- "https://github.com/algorithmicsuperintelligence/openevolve"
- "https://github.com/krafton-ai/kira"
research_directions:
- "Artificial Intelligence"
- "Software Engineering Research"
research_keywords:
- "Large Language Models"
- "Reasoning"
- "Retrieval-Augmented Generation"
- "agentic coding"
- "context management"
- "code search"
arxiv_categories:
- "cs.AI"
citation_count: 575
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:42:15Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:42:09Z"
warnings:
- "未识别到机构；该论文可能未使用编号机构格式，且外部数据库无机构数据"
nickname: "Meta-Harness"
institutions:
- "Stanford University"
- "KRAFTON"
- "Massachusetts Institute of Technology"
collection_added_at: "2026-09-07"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Lets an agentic proposer inspect the code, scores, and execution traces of all prior candidates through a filesystem, then
  search for better task-specific harness code.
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
