---
title: "Self-Improvement Memory Enables Continual Recursive Self-Improvement"
authors:
- "Xin Yu"
- "Fei Xia"
- "Jiaqi Pan"
- "Youbao Tang"
- "Chengzhi Liu"
- "Adams Yu"
- "Sicong Jiang"
- "Yanfei Chen"
- "Lingzhou Xue"
- "Ting Yu"
institutions:
- "Google Cloud AI"
- "Google DeepMind"
- "Google Cloud AI Research"
- "The Pennsylvania State University"
- "Held-out score68.41 With SIM 84.75 Without SIM 73.42 Figure 1 | Continual improvement beyond direct transfer.(a) CRSI carries\
  \ the evolved harness and SIM into target RSI across data or models. SIM guides reuse and revision. (b) Both conditions\
  \ con- tinue RSI from the same Opus-evolved harness on Gemini’s workspace tasks; arrows join measured endpoints with matched\
  \ rounds and candidates. 1. Introduction An LLM agent depends on both its policy model and the harness that manages context,\
  \ tools, and execution. Improving the harness can raise performance without updating model weights"
year: 2026
published_at: "2026-11-13T19:08:56Z"
updated_at: "2026-11-29T17:52:07Z"
abstract: |-
  Harness optimization is often studied with a fixed policy model and benchmark. When either changes, the optimizer must decide which parts of an evolved harness to reuse or revise, but the harness alone may not explain why earlier edits were made or how they performed. In this work, we study Continual Recursive Self-Improvement (CRSI), a setting for continuing existing harness-optimization methods across compatible benchmarks or policy models. We propose Self-Improvement Memory (SIM) for the harness optimizer, rather than the task-solving policy. SIM groups edits by recurring harness problem and records their rationale, predicted and observed outcomes, and evaluation context. New attempts extend this history as optimization continues. In our experiments across four domains, SIM achieves higher final scores than harness-only and root-cause-only continuation in cross-dataset and pairwise cross-model comparisons. Across ten independent source runs in coding, paired continuations with SIM improve final scores by an average of 2.36 points over harness-only continuation ($p=0.003$).
arxiv_id: "2611.18856"
doi: "10.48550/arXiv.2611.18856"
url: "https://arxiv.org/abs/2611.18856v2"
pdf: "https://arxiv.org/pdf/2611.18856v2"
github:
- "https://github.com/harveyai/harvey-labs"
research_directions:
- "Machine Learning"
- "Artificial Intelligence"
research_keywords:
- "Self-Evolving Models"
- "Recursive self-improvement"
- "agent har-"
arxiv_categories:
- "cs.LG"
- "cs.AI"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:57:30Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "SIM"
collection_added_at: "2026-11-18"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Gives the harness optimizer a persistent memory that groups edits by the recurring harness problem they address and records
  each attempt's rationale, predicted and observed outcomes, and evaluation context; proposer and selector both read the entire
  memory, so optimization can continue from an evolved harness onto a new benchmark or policy model while retaining why earlier
  edits were made.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Memory"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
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
