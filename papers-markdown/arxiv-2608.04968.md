---
title: "EvolveNet: Collaborative Harness Evolution for Agent Self-Improvement"
nickname: "EvolveNet"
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
- "Hong Kong University of Science and Technology"
- "The Hong Kong University of Science and Technology"
year: 2026
published_at: "2026-08-05T15:37:18Z"
updated_at: "2026-11-04T09:05:00Z"
collection_added_at: "2026-09-15"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "An LLM agent can acquire persistent improvements by evolving its harness---the executable program governing model calls, tool use, verification, and recovery---without updating model weights. When the same harness serves users with different workloads, isolated evolution limits the sharing of useful discoveries, while centralized adaptation can introduce conflicting task-specific changes. We introduce EvolveNet, a framework for collaborative harness evolution that connects local specialization with shared capability accumulation. Clients evolve the same broadcast harness on their local workloads in parallel, and a server composes their adaptations into an updated shared program. Redistribution makes accepted discoveries available to all clients, allowing subsequent local evolution to build on improvements accumulated across the collaboration. EvolveNet supports this process through evidence-guided, scope-typed program aggregation and behavioral validation. Our theoretical analysis provides sufficient conditions for retaining and combining complementary improvements despite program interactions. Experiments across five settings show improved shared-harness performance, with ablation and behavioral analyses supporting the contribution of composition beyond specialist selection alone."
summary: "Evolves a shared harness on separate local workloads, combines evidence-backed changes with explicit scopes, and checks regressions before broadcasting the next version."
doi: "10.48550/arXiv.2608.04968"
url: "https://arxiv.org/abs/2608.04968v3"
pdf: "https://arxiv.org/pdf/2608.04968v3"
research_directions:
- "Machine Learning"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "AI Agents"
- "Tool Use"
arxiv_categories:
- "cs.LG"
arxiv_id: "2608.04968"
github:
- "https://github.com/junnie00/EvolveNet"
- "https://github.com/openclaw/openclaw"
- "https://github.com/SWE-bench/SWE-bench"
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

让多个节点在各自的任务上改进同一 Harness，再按适用范围整合有证据支持的修改，通过回归检查后发布下一版。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
