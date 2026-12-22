---
title: "ForeDreamer: A Self-Evolving Dual-Agent Memory Architecture for Future Event Prediction"
authors:
- "Linhao Zhong"
- "Zongze Du"
- "Linyu Wu"
- "Yu Bo"
- "Hourong Li"
- "Chenchen Jing"
- "Hao Chen"
- "Yuling Xi"
- "Chunhua Shen"
institutions:
- "Zhejiang University, State Lab of CAD & CG 2Ant Group"
- "National University of Singapore 4Zhejiang University of Technology"
- "Ant Group (China)"
- "Zhejiang University"
- "National University of Singapore"
- "Zhejiang University of Technology"
year: 2026
published_at: "2026-08-21T09:38:27Z"
updated_at: "2026-08-24T06:50:36Z"
abstract: |-
  Open-web future event prediction requires agents to distill reliable signals from noisy, redundant, and incomplete evidence. Existing retrieval/memory mechanisms directly feed retrieved information to agents or rely on simple memory functions such as storing and reusing prior information for prediction, leaving them insufficient for open-web forecasting. We propose to transform raw web evidence into structured memory before prediction, enabling agents to reason over distilled, question-specific evidence rather than noisy retrieval results. This paper presents ForeDreamer, a self-evolving dual-agent framework for managing memory over open-web evidence. ForeDreamer separates factual memory, a question-specific evidence state for the current forecast, from experiential memory, persistent agent experience accumulated across forecasting episodes. It uses a main agent for search and prediction, and a memory-processing subagent to convert search results into factual memory with dedicated tools. ForeDreamer further evolves experiential memory through two tracks, improving both forecasting decisions and factual-memory construction. Experiments on Prophet Arena and FutureX demonstrate the effectiveness of ForeDreamer. Project page: https://zhongzero.github.io/ForeDreamer
arxiv_id: "2608.20920"
doi: "10.48550/arXiv.2608.20920"
url: "https://arxiv.org/abs/2608.20920v2"
pdf: "https://arxiv.org/pdf/2608.20920v2"
research_directions:
- "Natural Language Processing"
- "Information Retrieval and Search Behavior"
research_keywords:
- "Self-Evolving Models"
- "future event prediction"
- "factual memory"
- "episodic memory"
- "self-evolving agents"
- "memory architecture"
- "structured memory"
arxiv_categories:
- "cs.CL"
citation_count: 1
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:48:22Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:48:17Z"
nickname: "ForeDreamer"
collection_added_at: "2026-09-30"
venue: "Findings of EMNLP 2026"
publication_status: "accepted"
summary: >-
  Evolves forecasting lessons and evidence-processing instructions and tools, validating updates and reusing existing tools
  across procedural branches.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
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
