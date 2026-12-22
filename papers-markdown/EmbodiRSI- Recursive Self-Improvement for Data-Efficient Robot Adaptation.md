---
title: "EmbodiRSI: Recursive Self-Improvement for Data-Efficient Robot Adaptation"
authors:
- "Haoran Lang"
- "Haotao Lu"
- "Shiyu Sang"
- "Haoyang Luo"
- "Guo Chen"
- "Qun Li"
- "Jingyi Yu"
- "Ye Shi"
- "Jingya Wang"
institutions:
- "ShanghaiTech University 2InstAdapt EmbodiRSI Project Page {langhr2025,luht2025,sangshy2025,luohy12024,chenguo2024"
year: 2026
published_at: "2026-09-30T03:54:53Z"
updated_at: "2026-10-29T03:27:11Z"
abstract: |-
  Adapting robot manipulation policies to new tasks and environments remains highly data-intensive, while the data needed for further improvement depends on the policy's current capabilities and failure modes. We introduce EmbodiRSI, an agentic system for recursive self-improvement (RSI) in a real-to-sim-to-real setting, where task-specific simulations are constructed from target deployment scenarios and used as low-cost environments for iterative policy improvement before transfer back to the physical world. EmbodiRSI uses policy execution feedback to guide subsequent experience acquisition and policy updates. Two complementary mechanisms close this loop: Collaborative Error Correction generates agent-assisted corrective trajectories from policy-reached states, while Adaptive Data Collection directs expert demonstration generation toward the current policy's weaknesses. The task-specific simulation serves as a reusable workspace for policy warm-up, repeatable evaluation, failure diagnosis, and targeted data generation across successive RSI rounds. Across three tabletop environments and 14 subtasks, EmbodiRSI increases scene-balanced autonomous simulation success from 50.4% to 83.5% over two RSI updates. With 400 adaptive simulated trajectories and only ten real-world refinement trajectories per subtask, EmbodiRSI achieves 83.1% scene-balanced autonomous real-world success, compared with 75.0% for adaptation using 200 real-world demonstrations per subtask. These results demonstrate that feedback-driven recursive improvement in deployment-specific simulations can enable data-efficient adaptation of embodied policies to physical environments.
arxiv_id: "2609.38905"
doi: "10.48550/arXiv.2609.38905"
url: "https://arxiv.org/abs/2609.38905v4"
pdf: "https://arxiv.org/pdf/2609.38905v4"
research_directions:
- "Robotics"
research_keywords:
- "Self-Evolving Models"
arxiv_categories:
- "cs.RO"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:53:22Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "EmbodiRSI"
collection_added_at: "2026-11-28"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Improves robot policies across scheduled simulation-training rounds. Agent-guided corrections recover from learner-reached
  states, and failure attribution redirects demonstration sampling. Accumulated trajectories train each successor policy before
  physical refinement and autonomous evaluation.
rsi_taxonomy:
  artifact:
  - "Parametric"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "No validation"
  updater:
  - "Teacher"
  source:
  - "Environment"
  - "Executable verifier"
  - "LLM feedback"
  - "Human"
  feedback:
  - "Score"
  - "Binary"
  - "Non-score"
  - "Ground truth"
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
