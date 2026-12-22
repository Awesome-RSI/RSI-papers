---
title: "MESH-Harness: Self-Improving Agent Harnesses via Bandit-Guided Compositional Evolution"
nickname: "MESH-Harness"
authors:
- "Zhiwei Shang"
- "Yu Huo"
- "Mingrong Gong"
- "An Yan"
- "Zikun Qu"
- "Junhao Dong"
- "Bryan Kian Hsiang Low"
- "Chenglin Wu"
- "Zhongxiang Dai"
institutions:
- "The Chinese University of Hong Kong, Shenzhen"
- "The Chinese University of Hong Kong"
- "Nanyang Technological University"
- "Fudan University"
- "National University of Singapore"
- "DeepWisdom"
- "DeepWisdom Correspondence to: Zhongxiang Dai<daizhongxiang@cuhk.edu.cn>"
year: 2026
published_at: "2026-10-04T15:22:23Z"
updated_at: "2026-10-04T15:22:23Z"
collection_added_at: "2026-10-12"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "An agent harness is the code that organizes context, maintains state, and coordinates tool calls for a language model. We study how to improve the harness under a limited evaluation budget while keeping model weights fixed. Our method, MESH-Harness, organizes each harness into functional modules with explicit role-specific interfaces, allowing alternative implementations of each module to be substituted and recombined. It uses shared module representations and full-covariance LinUCB to score candidate combinations based on predicted performance and exploration value. Mixed-start coordinate ascent selects complete configurations for evaluation without enumerating the combinatorial space. Validation traces then guide local code edits, and the resulting candidates are incorporated into fixed-capacity role-specific pools for subsequent recombination. On text tasks, retrieval-augmented mathematical reasoning, code generation, and interactive scientific tasks, MESH-Harness outperforms Meta-Harness by 5.70, 7.01, 2.00, and 5.00 points, respectively, under matched candidate-evaluation budgets. Iterative harness optimization improves MESH-Harness by 5.63-7.79 points over its first-round configurations. For the reported configurations, aggregate test-time cost is 44.2% lower than that of Meta-Harness, while total cost including search is 14.6% lower. These results show that combining module-level design reuse with feedback-driven compositional search can systematically improve agent harnesses while keeping overall optimization cost under control."
summary: "Uses a shared bandit model to select combinations of harness modules, then revises module implementations from execution traces while preserving reusable candidates."
doi: "10.48550/arXiv.2610.05300"
url: "https://arxiv.org/abs/2610.05300v1"
pdf: "https://arxiv.org/pdf/2610.05300v1"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Reasoning"
- "Self-Evolving Models"
- "Retrieval-Augmented Generation"
- "Parameter-Efficient Fine-Tuning"
arxiv_categories:
- "cs.AI"
arxiv_id: "2610.05300"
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
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and that budget is used up ($0.0006 remaining; resets at midnight UTC). Use your own key instead: add ?api_key=YOUR_"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

用共享的 Bandit 模型选择 Harness 模块组合，再根据执行轨迹修改模块实现，复用历史候选，在有限评测预算内持续改进。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
