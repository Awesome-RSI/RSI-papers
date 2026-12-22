---
title: "NeoHorse-1: Towards Recursive Self-Improvement via Agentic Post-Training with Routing Harness"
nickname: "NeoHorse-1"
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
institutions:
- "TokenRhythm Technologies"
- "Infinigence AI"
- "Tsinghua University"
- "Peking University"
- "The Chinese University of Hong Kong"
- "Visionplus Capital"
- "WX Capital"
- "Alibaba Group"
year: 2026
published_at: "2026-09-08T03:14:54Z"
updated_at: "2026-10-14T13:51:20Z"
collection_added_at: "2026-09-22"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Recursive self-improvement (RSI) requires a concrete mechanism through which an AI system observes its capabilities and converts that evidence into the next round of learning. We present NeoHorse-1, a family of agent-native models developed to explore this path through agentic post-training. Our system combines a heterogeneous model pool with intelligent routing, recording the predicted capability demand, selected service tier, and subsequent interaction for each user turn. These records are converted into training examples that preserve interleaved reasoning, tool calls, and harness context, and are admitted through structural validation, six-dimensional semantic evaluation, and subscene-level labeling. Routing signals organize supervised fine-tuning into a three-stage curriculum and extend to routing-guided on-policy distillation, where a teacher supervises student-generated responses under the same progression. Capability-guided allocation then converts evaluation feedback into the next training mixture, closing an evaluation-selection-update loop in which what the system learns to do shapes what it learns from next. Across eleven benchmarks covering harness-based agents, tool use, coding, and instruction following, post-training raises the macro-average from 58.94 to 64.87 at 4B and from 65.60 to 69.04 at 9B, substantially narrowing the aggregate gap between the post-trained 4B model and the 9B base model. We further adapt NeoHorse-1-4B into NeoHorse-Jev-4B, a prefill-only model that returns structured decisions and probabilities for agent workflows. NeoHorse-1 provides an initial prototype of this feedback-driven process and a path toward harness-mediated RSI across successive iterations."
summary: "Uses routing and verification signals to organize agent experience for post-training, then reallocates the next training mixture according to the updated model's capability gaps."
doi: "10.48550/arXiv.2609.08183"
url: "https://arxiv.org/abs/2609.08183v2"
pdf: "https://arxiv.org/pdf/2609.08183v2"
research_directions:
- "Natural Language Processing"
research_keywords:
- "Reasoning"
- "Self-Evolving Models"
- "Tool Use"
arxiv_categories:
- "cs.CL"
arxiv_id: "2609.08183"
github:
- "https://github.com/TokenRhythm/NeoHorse"
- "https://github.com/fstandhartinger/jev"
- "https://github.com/jaredpalmer/kev"
- "https://github.com/pinchbench/skill"
- "https://github.com/SKYLENAGE-AI/QwenClawBench"
- "https://github.com/bespokelabsai/nimble"
- "https://github.com/fstandhartinger/jevbench"
- "https://github.com/QwenLM/Qwen3"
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
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

利用路由和验证信号整理智能体经验用于后训练，再根据更新后模型的能力短板调整下一轮训练数据配比，形成评估、选数与参数更新的闭环。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
