---
title: "ForeDreamer: A Self-Evolving Dual-Agent Memory Architecture for Future Event Prediction"
nickname: "ForeDreamer"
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
- "Zhejiang University"
- "Ant Group"
- "National University of Singapore"
- "Zhejiang University of Technology"
- "Zhejiang University, State Lab of CAD & CG 2Ant Group"
- "National University of Singapore 4Zhejiang University of Technology"
year: 2026
published_at: "2026-08-21T09:38:27Z"
updated_at: "2026-08-24T06:50:36Z"
collection_added_at: "2026-09-30"
venue: "Findings of EMNLP 2026"
publication_status: "accepted"
abstract: "Open-web future event prediction requires agents to distill reliable signals from noisy, redundant, and incomplete evidence. Existing retrieval/memory mechanisms directly feed retrieved information to agents or rely on simple memory functions such as storing and reusing prior information for prediction, leaving them insufficient for open-web forecasting. We propose to transform raw web evidence into structured memory before prediction, enabling agents to reason over distilled, question-specific evidence rather than noisy retrieval results. This paper presents ForeDreamer, a self-evolving dual-agent framework for managing memory over open-web evidence. ForeDreamer separates factual memory, a question-specific evidence state for the current forecast, from experiential memory, persistent agent experience accumulated across forecasting episodes. It uses a main agent for search and prediction, and a memory-processing subagent to convert search results into factual memory with dedicated tools. ForeDreamer further evolves experiential memory through two tracks, improving both forecasting decisions and factual-memory construction. Experiments on Prophet Arena and FutureX demonstrate the effectiveness of ForeDreamer. Project page: https://zhongzero.github.io/ForeDreamer"
summary: "Evolves forecasting lessons and evidence-processing instructions and tools, validating updates and reusing existing tools across procedural branches."
doi: "10.48550/arXiv.2608.20920"
url: "https://arxiv.org/abs/2608.20920v2"
pdf: "https://arxiv.org/pdf/2608.20920v2"
research_directions:
- "Natural Language Processing"
research_keywords:
- "Self-Evolving Models"
arxiv_categories:
- "cs.CL"
arxiv_id: "2608.20920"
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

分别更新预测经验与证据处理流程、工具，通过验证筛选修改，并跨流程分支复用工具，帮助后续事件预测。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
