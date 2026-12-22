---
title: "EvoAlloc: A Self-Evolving Resource Allocation Agent for Efficient Program Evolution"
authors:
- "Yanning Dai"
- "Yuhui Wang"
- "Nanbo Li"
- "Wenyi Wang"
- "Jürgen Schmidhuber"
year: 2026
published_at: "2026-10-08T14:57:35Z"
updated_at: "2026-10-08T14:57:35Z"
abstract: |-
  LLM-based program evolution relies on evaluation feedback to guide the iterative search for high-performing programs. However, evaluation is often computationally expensive, making it essential to allocate limited resources to candidates that can most effectively advance the search. Existing LLM-based methods typically rely on fixed allocation strategies throughout the search, potentially wasting resources on low-value candidates while overlooking promising ones. We propose EvoAlloc, a self-evolving resource-allocation agent that learns from search experience to revise its strategy for allocating computational resources across candidates. EvoAlloc periodically consolidates prior search and allocation outcomes into reusable experience, which informs subsequent strategy revisions. It further uses a counterfactual exploration mechanism to occasionally evaluate candidates denied resources by the allocator, revealing their outcomes to enrich its experience for future strategy updates. Across coding and agent-harness optimization benchmarks, EvoAlloc requires 59-82% fewer full evaluations and 61-89% fewer total LLM tokens to reach baseline-level performance. Moreover, under the same full-evaluation budget, EvoAlloc achieves 8.7-12.0% higher final performance.
arxiv_id: "2610.12086"
doi: "10.48550/arXiv.2610.12086"
url: "https://arxiv.org/abs/2610.12086v1"
pdf: "https://arxiv.org/pdf/2610.12086v1"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "Parameter-Efficient Fine-Tuning"
arxiv_categories:
- "cs.AI"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:54:15Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
- "未识别到机构；该论文可能未使用编号机构格式，且外部数据库无机构数据"
nickname: "EvoAlloc"
institutions:
- "King Abdullah University of Science and Technology"
- "Sakana AI"
collection_added_at: "2026-10-28"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Improves a resource-allocation agent's strategy from search outcomes, including occasional evaluations of rejected candidates,
  and tests revised strategies against the incumbent before adoption.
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
  - "Combined metrics"
  updater:
  - "Self"
  source:
  - "Benchmark"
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
