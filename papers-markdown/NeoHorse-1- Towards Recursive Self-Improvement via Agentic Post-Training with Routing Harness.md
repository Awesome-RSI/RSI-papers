---
title: "NeoHorse-1: Towards Recursive Self-Improvement via Agentic Post-Training with Routing Harness"
authors:
- "NeoHorse Team"
- "Guoliang Cao"
- "Guohao Dai"
- "Tianyu Guo"
- "Kai Han"
- "Hailin Hu"
- "Zihan Jiang"
- "Xiang Kuang"
- "Boxun Li"
- "Yulong Li"
- "Zehua Pei"
- "Yuchuan Tian"
- "Jiamin Wang"
- "Yu Wang"
- "Yunhe Wang"
- "Yihong Wu"
- "Haiyang Xu"
- "Shuo Zhang"
- "Hang Zhou"
- "Siyang Cheng"
- "Jiayu Fan"
- "Wei He"
- "Qingrui Jiao"
- "Hongguang Li"
- "Zhiyuan Li"
- "Runke Liu"
- "Xi Liu"
- "Xinchen Liu"
- "Sinno Jialin Pan"
- "Yi Ren"
- "Liuyang Song"
- "Chenyu Wang"
- "Bei Yu"
- "Quanlu Zhang"
- "Xiangyu Zhang"
- "Mengyu Zheng"
- "Yingjie Zong"
year: 2026
published_at: "2026-09-08T03:14:54Z"
updated_at: "2026-10-14T13:51:20Z"
abstract: |-
  Recursive self-improvement (RSI) requires a concrete mechanism through which an AI system observes its capabilities and converts that evidence into the next round of learning. We present NeoHorse-1, a family of agent-native models developed to explore this path through agentic post-training. Our system combines a heterogeneous model pool with intelligent routing, recording the predicted capability demand, selected service tier, and subsequent interaction for each user turn. These records are converted into training examples that preserve interleaved reasoning, tool calls, and harness context, and are admitted through structural validation, six-dimensional semantic evaluation, and subscene-level labeling. Routing signals organize supervised fine-tuning into a three-stage curriculum and extend to routing-guided on-policy distillation, where a teacher supervises student-generated responses under the same progression. Capability-guided allocation then converts evaluation feedback into the next training mixture, closing an evaluation-selection-update loop in which what the system learns to do shapes what it learns from next. Across eleven benchmarks covering harness-based agents, tool use, coding, and instruction following, post-training raises the macro-average from 58.94 to 64.87 at 4B and from 65.60 to 69.04 at 9B, substantially narrowing the aggregate gap between the post-trained 4B model and the 9B base model. We further adapt NeoHorse-1-4B into NeoHorse-Jev-4B, a prefill-only model that returns structured decisions and probabilities for agent workflows. NeoHorse-1 provides an initial prototype of this feedback-driven process and a path toward harness-mediated RSI across successive iterations.
arxiv_id: "2609.08183"
doi: "10.48550/arXiv.2609.08183"
url: "https://arxiv.org/abs/2609.08183v2"
pdf: "https://arxiv.org/pdf/2609.08183v2"
github:
- "https://github.com/TokenRhythm/NeoHorse"
- "https://github.com/fstandhartinger/jev"
- "https://github.com/jaredpalmer/kev"
- "https://github.com/pinchbench/skill"
- "https://github.com/SKYLENAGE-AI/QwenClawBench"
- "https://github.com/bespokelabsai/nimble"
- "https://github.com/fstandhartinger/jevbench"
- "https://github.com/QwenLM/Qwen3"
research_directions:
- "Natural Language Processing"
research_keywords:
- "Reasoning"
- "Self-Evolving Models"
- "Tool Use"
arxiv_categories:
- "cs.CL"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:50:03Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
- "未识别到机构；该论文可能未使用编号机构格式，且外部数据库无机构数据"
nickname: "NeoHorse-1"
institutions:
- "TokenRhythm Technologies"
- "Infinigence AI"
- "Tsinghua University"
- "Peking University"
- "The Chinese University of Hong Kong"
- "Visionplus Capital"
- "WX Capital"
- "Alibaba Group"
collection_added_at: "2026-09-22"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Uses routing and verification signals to organize agent experience for post-training, then reallocates the next training
  mixture according to the updated model's capability gaps.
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
  - "Train/dev set"
  - "Environment"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Non-binary"
  - "Non-score"
  - "Ground truth"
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
