---
title: "ReSkill: Selective Self-Improvement for Robot Manipulation"
authors:
- "Zheng Sun"
- "Zhihao Li"
- "Zhuo Li"
- "Wenrui Liu"
- "Xin Wang"
- "Fei Chen"
institutions:
- "The Chinese University of Hong Kong, Hong Kong SAR, China"
- "Openmind Intelligent Robot Co., Ltd., Wuhu, China"
year: 2026
published_at: "2026-11-07T06:21:09Z"
updated_at: "2026-11-26T07:33:48Z"
abstract: |-
  Self-improvement on compositional manipulation tasks requires deciding what to reuse, where to improve, and which changes to retain. We present ReSkill, a selective self-improvement framework that concentrates revision on capability gaps. A coding agent constructs an object-centric task graph from an instruction and a skill library, then uses node-level execution records to locate failures. At the task level, it revises stage organization, hand-off conditions, and recovery routes; at the skill level, it strengthens perception, motion, manipulation, and verification capabilities that repeatedly fail. Candidate revisions undergo full-task evaluation and paired comparisons before adoption, allowing local changes to accumulate into validated skills and an independently executable policy. The agent participates only during development; the deployed policy calls the retained skills without invoking the agent at run time. On the same development set, average success across ten RoboDojo tasks rises from 30.0% for the initial versions to 86.2% for the final adopted programs; retained programs achieve 83.6% in recorded robustness and model-selection evaluations. Across eight real-world tasks, ReSkill succeeds in 72 of 80 rebuilt-simulation trials and 62 of 80 real-robot trials (77.5%). The median revision changes only three functions, approximately 0.5% of a program, while 39% of task-specific functions in later-added tasks directly reuse existing implementations. These results show how locating local deficiencies, validating candidate changes, and accumulating reusable skills can improve execution of compositional manipulation tasks.
arxiv_id: "2611.10510"
doi: "10.48550/arXiv.2611.10510"
url: "https://arxiv.org/abs/2611.10510v2"
pdf: "https://arxiv.org/pdf/2611.10510v2"
research_directions:
- "Robotics"
research_keywords:
- "Self-Evolving Models"
arxiv_categories:
- "cs.RO"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:56:37Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "ReSkill"
collection_added_at: "2026-12-08"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Builds an object-centric task-graph program over a shared skill library for each compositional manipulation task. During
  development, coding agents use node-level execution records to revise the graph or a repeatedly failing skill, adopt a candidate
  only after full-task scoring and paired comparison with the incumbent on orchestrator-only model-selection layouts, and
  promote validated skills to later tasks; the deployed program is frozen and calls no agent.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Graph"
  selection:
  - "Benchmark score"
  - "Combined metrics"
  updater:
  - "Teacher"
  source:
  - "Benchmark"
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
