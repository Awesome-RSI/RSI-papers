---
title: "LLMs Improving LLMs: Agentic Discovery for Test-Time Scaling"
authors:
- "Tong Zheng"
- "Haolin Liu"
- "Chengsong Huang"
- "Huiwen Bao"
- "Sheng Zhang"
- "Rui Liu"
- "Runpeng Dai"
- "Ruibo Chen"
- "Chenxi Liu"
- "Tianyi Xiong"
- "Xidong Wu"
- "Hongming Zhang"
- "Heng Huang"
institutions:
- "UMD"
- "UV A"
- "WUSTL"
- "UNC"
- "Google"
- "Meta"
year: 2026
published_at: "2026-05-08T17:59:40Z"
updated_at: "2026-05-12T03:46:05Z"
abstract: |-
  Test-time scaling (TTS) has become an effective approach for improving large language model performance by allocating additional computation during inference. However, existing TTS strategies are largely hand-crafted: researchers manually design reasoning patterns and tune heuristics by intuition, leaving much of the computation-allocation space unexplored. We propose an environment-driven framework, AutoTTS, that changes what researchers design: from individual TTS heuristics to environments where TTS strategies can be discovered automatically. The key to AutoTTS lies in environment construction: the discovery environment must make the control space tractable and provide cheap, frequent feedback for TTS search. As a concrete instantiation, we formulate width--depth TTS as controller synthesis over pre-collected reasoning trajectories and probe signals, where controllers decide when to branch, continue, probe, prune, or stop and can be evaluated cheaply without repeated LLM calls. We further introduce beta parameterization to make the search tractable and fine-grained execution trace feedback to improve discovery efficiency by helping the agent diagnose why a TTS program fails. Experiments on mathematical reasoning benchmarks show that the discovered strategies improve the overall accuracy--cost tradeoff over strong manually designed baselines. The discovered strategies generalize to held-out benchmarks and model scales, while the entire discovery costs only $39.9 and 160 minutes. Our data, and code will be open-source at https://github.com/zhengkid/AutoTTS.
arxiv_id: "2605.08083"
doi: "10.48550/arXiv.2605.08083"
url: "https://arxiv.org/abs/2605.08083v2"
pdf: "https://arxiv.org/pdf/2605.08083v2"
github:
- "https://github.com/zhengkid/AutoTTS"
research_directions:
- "Natural Language Processing"
- "Natural Language Processing Techniques"
research_keywords:
- "Large Language Models"
- "Reasoning"
- "test-time scaling"
- "mathematical reasoning"
- "controller synthesis"
- "reasoning paths"
- "probe signal"
arxiv_categories:
- "cs.CL"
citation_count: 15
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:43:08Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:43:03Z"
nickname: "AutoTTS"
collection_added_at: "2026-09-20"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  An LLM agent discovers test-time scaling controllers for other LLMs inside an environment built from pre-collected reasoning
  trajectories and probe signals, using execution-trace feedback to revise controller programs that then transfer to held-out
  benchmarks and model scales.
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
  - "Combined metrics"
  - "Benchmark score"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Executable verifier"
  feedback:
  - "Score"
  - "Non-binary"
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
