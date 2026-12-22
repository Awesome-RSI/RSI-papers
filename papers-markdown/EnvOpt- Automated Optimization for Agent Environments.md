---
title: "EnvOpt: Automated Optimization for Agent Environments"
authors:
- "Mingxuan Li"
- "Huanzhi Mao"
- "Qiuyang Mang"
- "Hanchen Li"
- "Joseph E. Gonzalez"
- "Alex Dimakis"
institutions:
- "University of California, Berkeley 2University of Chicago 3Bespoke Labs"
year: 2026
published_at: "2026-11-05T03:16:52Z"
updated_at: "2026-11-05T03:16:52Z"
abstract: |-
  An LLM agent's cost and success depend on its model, its harness, and its environment. In addition to the widely studied directions of parameter tuning and harness optimization, we propose the third direction: optimization over stationary environments. Agents are often deployed in rich environments shared by many tasks, such as a company's Slack workspace or a complex collection of data sources, documents or tickets. We call these environments stationary environments. We introduce EnvOpt, a method for automated end-to-end optimization of stationary environments for any given model and harness, using real or synthetic tasks without needing any graders or reference answers. On AutomationBench, EnvOpt reduces the cost of Claude Haiku 4.5 by 72.7% and raises its pass rate by 14.34%. The same environment transfers to Opus 5, cutting its cost by 68.1% with a 1.34% gain. Added on top of Meta-Harness's optimized harness for Haiku 4.5, it lowers cost by a further 83.4% and adds 11.17% accuracy over Meta-Harness alone. Across 5 benchmarks, EnvOpt significantly reduces the cost of agents while improving or maintaining pass rate, and is transferable to different models and different harnesses. We also discuss common successful and rejected environment optimization strategies during automated optimization. More broadly, our results show that how information is represented to an agent shapes both its cost and its success, making the environment worth optimizing in addition to the parameters and the harness.
arxiv_id: "2611.07372"
doi: "10.48550/arXiv.2611.07372"
url: "https://arxiv.org/abs/2611.07372v1"
pdf: "https://arxiv.org/pdf/2611.07372v1"
github:
- "https://github.com/itea1001/EnvOpt"
- "https://github.com/Snowflake-Labs/data-eng-bench"
research_directions:
- "Artificial Intelligence"
- "Natural Language Processing"
research_keywords:
- "Large Language Models"
- "AI Agents"
arxiv_categories:
- "cs.AI"
- "cs.CL"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:56:33Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "EnvOpt"
collection_added_at: "2026-11-11"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Has a separate research agent restructure a shared task environment for a fixed target agent, adding cheat sheets, file
  indexes, databases, converted files, and retrieval programs from the target's traces on training batches; edits are kept
  when they cut cost while answers appear preserved, and evolution stops once validation cost or pass rate worsens.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Memory"
  - "Skill"
  - "Other artifact"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "Combined metrics"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
  - "LLM feedback"
  feedback:
  - "Score"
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
