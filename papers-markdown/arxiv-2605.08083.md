---
title: "LLMs Improving LLMs: Agentic Discovery for Test-Time Scaling"
nickname: "AutoTTS"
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
- "University of Maryland"
- "University of Virginia"
- "Washington University in St. Louis"
- "University of North Carolina at Chapel Hill"
- "Google"
- "Meta"
- "UMD"
- "UV A"
- "WUSTL"
- "UNC"
year: 2026
published_at: "2026-05-08T17:59:40Z"
updated_at: "2026-05-12T03:46:05Z"
collection_added_at: "2026-09-20"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Test-time scaling (TTS) has become an effective approach for improving large language model performance by allocating additional computation during inference. However, existing TTS strategies are largely hand-crafted: researchers manually design reasoning patterns and tune heuristics by intuition, leaving much of the computation-allocation space unexplored. We propose an environment-driven framework, AutoTTS, that changes what researchers design: from individual TTS heuristics to environments where TTS strategies can be discovered automatically. The key to AutoTTS lies in environment construction: the discovery environment must make the control space tractable and provide cheap, frequent feedback for TTS search. As a concrete instantiation, we formulate width--depth TTS as controller synthesis over pre-collected reasoning trajectories and probe signals, where controllers decide when to branch, continue, probe, prune, or stop and can be evaluated cheaply without repeated LLM calls. We further introduce beta parameterization to make the search tractable and fine-grained execution trace feedback to improve discovery efficiency by helping the agent diagnose why a TTS program fails. Experiments on mathematical reasoning benchmarks show that the discovered strategies improve the overall accuracy--cost tradeoff over strong manually designed baselines. The discovered strategies generalize to held-out benchmarks and model scales, while the entire discovery costs only $39.9 and 160 minutes. Our data, and code will be open-source at https://github.com/zhengkid/AutoTTS."
summary: "An LLM agent discovers test-time scaling controllers for other LLMs inside an environment built from pre-collected reasoning trajectories and probe signals, using execution-trace feedback to revise controller programs that then transfer to held-out benchmarks and model scales."
doi: "10.48550/arXiv.2605.08083"
url: "https://arxiv.org/abs/2605.08083v2"
pdf: "https://arxiv.org/pdf/2605.08083v2"
research_directions:
- "Natural Language Processing"
research_keywords:
- "Large Language Models"
- "Reasoning"
arxiv_categories:
- "cs.CL"
arxiv_id: "2605.08083"
github:
- "https://github.com/zhengkid/AutoTTS"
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

让 LLM 智能体在由预先采集的推理轨迹和探测信号构成的环境中，为其他 LLM 自动发现测试时扩展控制器，并利用执行轨迹反馈修改控制程序，发现的策略可迁移到未见基准和其他模型规模。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
