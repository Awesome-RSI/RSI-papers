---
title: "EvolveNet: Collaborative Harness Evolution for Agent Self-Improvement"
authors:
- "Jun Nie"
- "Yonggang Zhang"
- "Qianshu Cai"
- "Yiu-ming Cheung"
- "Xinmei Tian"
- "Bo Han"
institutions:
- "Hong Kong Baptist University"
- "University of Science and Technology of China"
- "The Hong Kong University of Science and Technology"
year: 2026
published_at: "2026-08-05T15:37:18Z"
updated_at: "2026-11-04T09:05:00Z"
abstract: |-
  An LLM agent can acquire persistent improvements by evolving its harness---the executable program governing model calls, tool use, verification, and recovery---without updating model weights. When the same harness serves users with different workloads, isolated evolution limits the sharing of useful discoveries, while centralized adaptation can introduce conflicting task-specific changes. We introduce EvolveNet, a framework for collaborative harness evolution that connects local specialization with shared capability accumulation. Clients evolve the same broadcast harness on their local workloads in parallel, and a server composes their adaptations into an updated shared program. Redistribution makes accepted discoveries available to all clients, allowing subsequent local evolution to build on improvements accumulated across the collaboration. EvolveNet supports this process through evidence-guided, scope-typed program aggregation and behavioral validation. Our theoretical analysis provides sufficient conditions for retaining and combining complementary improvements despite program interactions. Experiments across five settings show improved shared-harness performance, with ablation and behavioral analyses supporting the contribution of composition beyond specialist selection alone.
arxiv_id: "2608.04968"
doi: "10.48550/arXiv.2608.04968"
url: "https://arxiv.org/abs/2608.04968v3"
pdf: "https://arxiv.org/pdf/2608.04968v3"
github:
- "https://github.com/junnie00/EvolveNet"
- "https://github.com/openclaw/openclaw"
- "https://github.com/SWE-bench/SWE-bench"
research_directions:
- "Machine Learning"
- "Evolutionary Algorithms and Applications"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "AI Agents"
- "Tool Use"
- "LLM agents"
- "program composition"
- "behavioral validation"
- "collaborative evolution"
arxiv_categories:
- "cs.LG"
citation_count: 14
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:47:09Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:47:05Z"
nickname: "EvolveNet"
collection_added_at: "2026-09-15"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Evolves a shared harness on separate local workloads, combines evidence-backed changes with explicit scopes, and checks
  regressions before broadcasting the next version.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  mode:
  - "Offline"
  topology:
  - "Graph"
  selection:
  - "Benchmark score"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Executable verifier"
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
