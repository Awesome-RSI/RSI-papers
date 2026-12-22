---
title: "ModularRSI: Modular and Generalizable Recursive Harness Self-Improvement"
authors:
- "Siwei Wu"
- "Jincheng Ren"
- "Yizhi Li"
- "Haau-Sing Li"
- "Chengran Yang"
- "Xudong Ma"
- "Yuxuan Zhang"
- "Weicheng Gu"
- "Jian Yang"
- "Riza Batista-Navarro"
- "Chuanyi Zhang"
- "Xianglong Liu"
- "Ming Zhou"
- "Bryan Dai"
- "Chenghua Lin"
institutions:
- "Beihang University"
- "University of Manchester"
- "IQuest Research"
- "M-A-P"
- "Langboat"
- "Hohai University"
year: 2026
published_at: "2026-09-14T00:10:45Z"
updated_at: "2026-10-09T22:22:09Z"
abstract: |-
  Recent work extends recursive self-improvement (RSI) to agent harnesses for long-horizon coding and terminal tasks, enabling agents to improve execution mechanisms from experience. However, generalizable harness RSI remains challenging. First, evolving harnesses on evaluation benchmarks or their subsets makes it difficult to distinguish reusable improvements from benchmark-specific adaptation. Second, single-trajectory updates can conflate systematic harness deficiencies with instance-specific reasoning and solution details, producing modifications that transfer poorly to unseen tasks. Third, localizing recurring behavioral deficiencies within monolithic harnesses is difficult, while whole-harness optimization can entangle unrelated mechanisms and complicate attribution and validation. We propose ModularRSI, a benchmark-disjoint, contrastive, and modular framework for generalizable harness evolution. ModularRSI contrasts successful and failed trajectories for the same task and aggregates evidence across tasks to identify recurring behavioral deficiencies. It decomposes the evolvable harness into five functional modules: Agent Loop, Tool Use, Observation Management, Context Management, and Task Completion Detection. Each module evolves independently within a restricted modification scope, followed by an integration stage that combines the evolved modules into a unified harness and resolves potential conflicts. To support benchmark-disjoint evolution, we curate 2,000 executable evolution tasks from external sources that are disjoint from downstream evaluation benchmarks. Experiments on TB2.0 and SWE-Bench Verified show consistent improvements on unseen in-domain and cross-domain tasks, with the evolved harness also transferring across different foundation models.
arxiv_id: "2609.14857"
doi: "10.48550/arXiv.2609.14857"
url: "https://arxiv.org/abs/2609.14857v2"
pdf: "https://arxiv.org/pdf/2609.14857v2"
github:
- "https://github.com/IQuestLab/ModularRSI"
research_directions:
- "Natural Language Processing"
research_keywords:
- "Reasoning"
- "Self-Evolving Models"
- "Tool Use"
arxiv_categories:
- "cs.CL"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:50:40Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "ModularRSI"
collection_added_at: "2026-09-22"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Separately evolves five harness modules from execution experience, checks candidate patches for validity, and integrates
  the retained modules into a general-purpose agent.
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
  - "Artifact validation"
  updater:
  - "Self"
  source:
  - "Train/dev set"
  - "Environment"
  - "Executable verifier"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-score"
  - "Other"
  frequency:
  - "Batch"
  scope:
  - "General"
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
