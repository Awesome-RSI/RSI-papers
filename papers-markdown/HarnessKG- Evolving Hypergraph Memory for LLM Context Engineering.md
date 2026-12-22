---
title: "HarnessKG: Evolving Hypergraph Memory for LLM Context Engineering"
authors:
- "João Viterbo Vieira"
- "José P. Carvalho"
- "A. Pedro Aguiar"
institutions:
- "Faculty of Engineering, University of Porto, Portugal"
- "SYSTEC-ARISE, University of Porto, Portugal"
year: 2026
published_at: "2026-12-11T18:56:09Z"
updated_at: "2026-12-11T18:56:09Z"
abstract: |-
  Large language models (LLMs) have demonstrated remarkable capabilities, but continue to exhibit structural limitations. They do not inherently learn continuously or maintain persistent memory, and their reasoning can be limited and difficult to audit. The performance of LLM-based systems depends both on model weights and on their harness, the set of mechanisms that determines what information is stored, retrieved, and presented to the model. Context engineering seeks to optimize these inputs at inference time, but harness design still depends heavily on manual decisions. We introduce HarnessKG, a method that improves an LLM's performance by evolving its external memory, structured as a knowledge hypergraph. The system uses an evolutionary loop in which memory candidates are modified, evaluated by the model itself on validation data, and selected only when there is empirical evidence that the change improves performance. In this way, the structure and content of memory themselves become objects of search and optimization. Across medical, chemical, and legal benchmarks, HarnessKG improves accuracy over prompting the frozen model without memory. It achieves the highest observed accuracy on each benchmark among the retrieval methods evaluated and the highest average accuracy among the harness optimization methods evaluated under a shared protocol. The selected knowledge hypergraphs also improve a second frozen model's average accuracy when transferred unchanged. These findings show that task knowledge acquired through experience can be inspected and reused across models.
arxiv_id: "2612.19018"
doi: "10.48550/arXiv.2612.19018"
url: "https://arxiv.org/abs/2612.19018v1"
pdf: "https://arxiv.org/pdf/2612.19018v1"
research_directions:
- "Artificial Intelligence"
- "Machine Learning"
research_keywords:
- "Large Language Models"
- "Reasoning"
arxiv_categories:
- "cs.AI"
- "cs.LG"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:59:52Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "HarnessKG"
collection_added_at: "2026-12-17"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Evolves an external knowledge hypergraph for a frozen executor by compiling builder-authored label cues, training exemplars,
  and confusion-cluster disambiguation rules into n-ary hyperedges, maintaining an instance-frontier archive, recombining
  complementary archive members via label-block crossover, and screening candidates on authoring-fold failures before shrunk
  selection-fold ranking.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
  mode:
  - "Online"
  - "Offline"
  topology:
  - "Sequential"
  - "Graph"
  selection:
  - "Benchmark score"
  - "Combined metrics"
  - "No validation"
  updater:
  - "Teacher"
  source:
  - "Benchmark"
  - "Train/dev set"
  - "Executable verifier"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
  - "Non-score"
  - "Ground truth"
  - "Other"
  frequency:
  - "Trajectory"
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
