---
title: "TTCS: Test-Time Curriculum Synthesis for Self-Evolving"
nickname: "TTCS"
authors:
- "Chengyi Yang"
- "Zhishang Xiang"
- "Yunbo Tang"
- "Zongpei Teng"
- "Chengsong Huang"
- "Fei Long"
- "Yuhan Liu"
- "Jinsong Su"
institutions:
- "Xiamen University"
- "Washington University in St. Louis"
- "Renmin University of China"
- "Xiamen University 2Key Lab of Digital Protection and Intelligent Processing of Intangible Cultural Heritage of Fujian-Taiwan (XMU), Ministry of Culture and Tourism"
- "Washington University in St. Louis 4Renmin University of China"
year: 2026
published_at: "2026-01-30T06:38:02Z"
updated_at: "2026-10-20T08:25:47Z"
collection_added_at: "2026-09-20"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Test-Time Training offers a promising way to improve the reasoning ability of large language models (LLMs) by adapting the model using only the test questions. However, existing methods struggle with difficult reasoning problems for two reasons: raw test questions are often too difficult to yield high-quality pseudo-labels, and the limited size of test sets makes continuous online updates prone to instability. To address these limitations, we propose TTCS, a co-evolving test-time training framework. Specifically, TTCS initializes two policies from the same pretrained model: a question synthesizer and a reasoning solver. These policies evolve through iterative optimization: the synthesizer generates progressively challenging question variants conditioned on the test questions, creating a structured curriculum tailored to the solver's current capability, while the solver updates itself using self-consistency rewards computed from multiple sampled responses on both original test and synthetic questions. Crucially, the solver's feedback guides the synthesizer to generate questions aligned with the model's current capability, and the generated question variants in turn stabilize the solver's test-time training. Experiments show that TTCS consistently strengthens the reasoning ability on challenging mathematical benchmarks and transfers to general-domain tasks across different LLM backbones, highlighting a scalable path towards dynamically constructing test-time curricula for self-evolving. Our code and implementation details are available at https://github.com/XMUDeepLIT/TTCS."
summary: "Co-evolves a question synthesizer and a solver during test-time training: the synthesizer generates progressively harder variants of the test questions guided by solver feedback, and the solver updates its weights with self-consistency rewards on both original and synthesized questions."
doi: "10.48550/arXiv.2601.22628"
url: "https://arxiv.org/abs/2601.22628v3"
pdf: "https://arxiv.org/pdf/2601.22628v3"
research_directions:
- "Machine Learning"
- "Artificial Intelligence"
- "Natural Language Processing"
research_keywords:
- "Large Language Models"
- "Reasoning"
- "Self-Evolving Models"
arxiv_categories:
- "cs.LG"
- "cs.AI"
- "cs.CL"
arxiv_id: "2601.22628"
github:
- "https://github.com/XMUDeepLIT/TTCS"
rsi_taxonomy:
  artifact:
  - "Parametric"
  mode:
  - "Online"
  topology:
  - "Sequential"
  selection:
  - "No validation"
  updater:
  - "Joint"
  source:
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  frequency:
  - "Batch"
  scope:
  - "Specialized"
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

在测试时训练中让问题合成器与求解器协同演化：合成器依据求解器反馈生成逐步变难的测试题变体，求解器在原题和合成题上用自洽性奖励更新参数。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
