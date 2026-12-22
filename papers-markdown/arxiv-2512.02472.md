---
title: "Guided Self-Evolving LLMs with Minimal Human Supervision"
nickname: "R-Few"
authors:
- "Wenhao Yu"
- "Zhenwen Liang"
- "Chengsong Huang"
- "Kishan Panaganti"
- "Tianqing Fang"
- "Haitao Mi"
- "Dong Yu"
institutions:
- "Tencent AI Seattle Lab"
- "Washington University in St. Louis"
- "Tencent AI Lab in Seattle"
year: 2025
published_at: "2025-12-02T07:06:11Z"
updated_at: "2025-12-02T07:06:11Z"
collection_added_at: "2026-09-20"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "AI self-evolution has long been envisioned as a path toward superintelligence, where models autonomously acquire, refine, and internalize knowledge from their own learning experiences. Yet in practice, unguided self-evolving systems often plateau quickly or even degrade as training progresses. These failures arise from issues such as concept drift, diversity collapse, and mis-evolution, as models reinforce their own biases and converge toward low-entropy behaviors. To enable models to self-evolve in a stable and controllable manner while minimizing reliance on human supervision, we introduce R-Few, a guided Self-Play Challenger-Solver framework that incorporates lightweight human oversight through in-context grounding and mixed training. At each iteration, the Challenger samples a small set of human-labeled examples to guide synthetic question generation, while the Solver jointly trains on human and synthetic examples under an online, difficulty-based curriculum. Across math and general reasoning benchmarks, R-Few achieves consistent and iterative improvements. For example, Qwen3-8B-Base improves by +3.0 points over R-Zero on math tasks and achieves performance on par with General-Reasoner, despite the latter being trained on 20 times more human data. Ablation studies confirm the complementary contributions of grounded challenger training and curriculum-based solver training, and further analysis shows that R-Few mitigates drift, yielding more stable and controllable co-evolutionary dynamics."
summary: "Guides Challenger–Solver self-play with lightweight human oversight: the Challenger samples a few human-labeled examples to ground question generation, and the Solver trains on mixed human and synthetic data under an online difficulty-based curriculum, which mitigates drift and diversity collapse."
doi: "10.48550/arXiv.2512.02472"
url: "https://arxiv.org/abs/2512.02472v1"
pdf: "https://arxiv.org/pdf/2512.02472v1"
research_directions:
- "Artificial Intelligence"
- "Natural Language Processing"
- "Machine Learning"
research_keywords:
- "Large Language Models"
- "Reasoning"
- "Self-Evolving Models"
arxiv_categories:
- "cs.AI"
- "cs.CL"
- "cs.LG"
arxiv_id: "2512.02472"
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
  - "Joint"
  source:
  - "Train/dev set"
  - "LLM feedback"
  - "Human"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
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

用少量人工监督引导 Challenger–Solver 自博弈：Challenger 抽取少量人工标注样例来约束出题，Solver 在人工与合成数据混合的在线难度课程上训练，从而缓解概念漂移和多样性坍缩。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
