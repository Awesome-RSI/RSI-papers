---
title: "ECG-RSI: Recursive Self-Improvement through Targeted Electrocardiogram Waveform Evolution"
authors:
- "Xiaoliang Wang"
- "Zhuo Chen"
- "Chuanyang Zheng"
- "Jiangwei Lao"
- "Quanbin Wang"
- "Honglin Lin"
- "Jiajia Liu"
- "Zhihong Lu"
- "Hao Jin"
- "Jian Wang"
- "Jinjie Gu"
- "Lijun Wu"
institutions:
- "Zhejiang University"
- "Ant Group, AFu Team"
- "Shanghai Artificial Intelligence Laboratory"
- "Shanghai Jiao Tong University"
year: 2026
nickname: "ECG-RSI"
published_at: "2026-10-13T04:50:27Z"
updated_at: "2026-12-04T01:18:46Z"
collection_added_at: "2026-12-14"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: |-
  Electrocardiogram (ECG) models need supervision that targets evolving weaknesses and remains faithful to waveform evidence. We introduce Electrocardiogram Recursive Self-Improvement (ECG-RSI), a framework combining verified waveform synthesis with feedback-guided intervention search. Signal remeasurement verifies waveform edits; construction errors guide generator repair, while learner errors guide training interventions evaluated on a separate selection set. Experiments across seven ECG benchmarks demonstrate the effectiveness of ECG-RSI and its robustness to the choice of base model, including Qwen3.5-35B-A3B and Ling-3.0-flash-VL-124B. Across the retained trajectory, the preferred supervision shifts from direct reinforcement to confusion-focused contrasts. The selected interventions improve both base models, with diminishing external gains over successive rounds. ECG-RSI links learner feedback to controlled waveform contrasts and adaptive supervision.
summary: >-
  Improves ECG learners across rounds by turning their measured errors into targeted, waveform-verified training examples:
  construction failures revise editing operators and reusable generation skills, while separate feedback and selection sets
  guide same-parent training branches and promote the best eligible model for the next round.
arxiv_id: "2610.17718"
doi: "10.48550/arXiv.2610.17718"
url: "https://arxiv.org/abs/2610.17718v3"
pdf: "https://arxiv.org/pdf/2610.17718v3"
github:
- "https://github.com/pork-pay/ECG-RSI"
research_directions:
- "Artificial Intelligence"
- "Machine Learning"
- "Signal Processing"
- "q-bio.QM"
research_keywords:
- "Self-Evolving Models"
arxiv_categories:
- "cs.AI"
- "cs.LG"
- "eess.SP"
- "q-bio.QM"
rsi_taxonomy:
  artifact:
  - "Parametric"
  mode:
  - "Offline"
  topology:
  - "Tree"
  selection:
  - "Benchmark score"
  - "Combined metrics"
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
  - "Ground truth"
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
