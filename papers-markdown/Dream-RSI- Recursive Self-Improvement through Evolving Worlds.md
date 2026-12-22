---
title: "Dream-RSI: Recursive Self-Improvement through Evolving Worlds"
authors:
- "Tong Zheng"
- "Xidong Wu"
- "Zheng Zhang"
- "Zhankui He"
- "Chaoyi Zhang"
- "Benjamin Coleman"
- "Ruoqiao Wei"
- "Di Bai"
- "Haolin Liu"
- "Rui Liu"
- "Xue Wang"
- "Yue Zhuan"
- "Wang-Cheng Kang"
- "Renkai Xiang"
- "Heng Huang"
- "Xinwu Cheng"
- "Yunsong Guo"
institutions:
- "Google"
- "University of Maryland, College Park"
- "Google DeepMind"
- "University of Virginia"
year: 2026
nickname: "Dream-RSI"
published_at: "2026-09-14T00:10:47Z"
updated_at: "2026-10-06T09:37:58Z"
collection_added_at: "2026-09-15"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: |-
  Recursive self-improvement is becoming essential for autonomous AI agents, whose progress depends on discovering high-value solutions across complex domains. Effective exploration drives this process, yet managing and improving exploration strategies remains a major bottleneck. Current systems face a fundamental dilemma: fixed strategies fail to adapt as search spaces scale, while online policy optimization must navigate vast meta-search spaces under delayed, expensive feedback from long-horizon rollouts. We introduce \textsc{Dream-RSI}, a framework for scalable, recursively self-improving exploration. A lightweight orchestration layer makes exploration explicit and programmable while leaving the underlying base agent unchanged. Our key insight is that accumulated discovery history can act as a replay simulator over the realized search space. By dreaming within this simulator built from historical discovery trees, \textsc{Dream-RSI} obtains immediate, low-cost off-policy feedback to evaluate and refine exploration policies without repeated, expensive online evaluation. The improved policy is then redeployed online to drive further discovery, continuously expanding the simulator pool in a self-improving loop. Across 9 tasks in 4 domains, \textsc{Dream-RSI} achieves competitive quality and improves discovery efficiency in several settings.
summary: >-
  Replays recorded discovery trees to evaluate and revise exploration-policy code cheaply, then redeploys the selected policy
  to guide fresh searches and expand the history available for improvement.
arxiv_id: "2609.14858"
doi: "10.48550/arXiv.2609.14858"
url: "https://arxiv.org/abs/2609.14858v2"
pdf: "https://arxiv.org/pdf/2609.14858v2"
github:
- "https://github.com/zhengkid/Dream-RSI|"
- "https://github.com/zhengkid/Dream-RSI"
- "https://github.com/algorithmicsuperintelligence/openevolve"
research_directions:
- "Natural Language Processing"
research_keywords:
- "Self-Evolving Models"
- "AI Agents"
- "Parameter-Efficient Fine-Tuning"
arxiv_categories:
- "cs.CL"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Memory"
  mode:
  - "Online"
  topology:
  - "Sequential"
  selection:
  - "Combined metrics"
  updater:
  - "Teacher"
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
  repository: "https://github.com/Awesome-RSI/awesome-rsi"
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T10:58:18Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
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
