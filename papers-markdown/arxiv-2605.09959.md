---
title: "G-Zero: Self-Play for Open-Ended Generation from Zero Data"
nickname: "G-Zero"
authors:
- "Chengsong Huang"
- "Haolin Liu"
- "Tong Zheng"
- "Runpeng Dai"
- "Langlin Huang"
- "Jinyuan Li"
- "Zongxia Li"
- "Zhepei Wei"
- "Yu Meng"
- "Jiaxin Huang"
institutions:
- "Washington University in St. Louis"
- "University of Virginia"
- "University of Maryland"
- "University of North Carolina at Chapel Hill"
- "Washington University in St. Louis 2University of Virginia"
- "University of Maryland 4University of North Carolina at Chapel Hill"
year: 2026
published_at: "2026-05-11T04:12:34Z"
updated_at: "2026-05-11T04:12:34Z"
collection_added_at: "2026-09-20"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Self-evolving LLMs excel in verifiable domains but struggle in open-ended tasks, where reliance on proxy LLM judges introduces capability bottlenecks and reward hacking. To overcome this, we introduce G-Zero, a verifier-free, co-evolutionary framework for autonomous self-improvement. Our core innovation is Hint-$δ$, an intrinsic reward that quantifies the predictive shift between a Generator model's unassisted response and its response conditioned on a self-generated hint. Using this signal, a Proposer model is trained via GRPO to continuously target the Generator's blind spots by synthesizing challenging queries and informative hints. The Generator is concurrently optimized via DPO to internalize these hint-guided improvements. Theoretically, we prove a best-iterate suboptimality guarantee for an idealized standard-DPO version of G-Zero, provided that the Proposer induces sufficient exploration coverage and the data filteration keeps pseudo-label score noise low. By deriving supervision entirely from internal distributional dynamics, G-Zero bypasses the capability ceilings of external judges, providing a scalable, robust pathway for continuous LLM self-evolution across unverifiable domains."
summary: "Co-evolves a Proposer and a Generator for open-ended generation: the Proposer is trained with GRPO to find queries and hints on which the Generator's hint-conditioned response shifts most, and the Generator is trained with DPO to internalize the hints, with no external judge."
doi: "10.48550/arXiv.2605.09959"
url: "https://arxiv.org/abs/2605.09959v1"
pdf: "https://arxiv.org/pdf/2605.09959v1"
research_directions:
- "Machine Learning"
- "Artificial Intelligence"
- "Natural Language Processing"
- "Emerging Technologies"
research_keywords:
- "Large Language Models"
- "Reinforcement Learning"
- "Self-Evolving Models"
- "Zero-Data Training"
- "Parameter-Efficient Fine-Tuning"
arxiv_categories:
- "cs.LG"
- "cs.AI"
- "cs.CL"
- "cs.ET"
arxiv_id: "2605.09959"
github:
- "https://github.com/Chengsong-Huang/G-Zero"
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
  - "LLM feedback"
  feedback:
  - "Score"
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

面向开放式生成的 Proposer 与 Generator 协同演化：Proposer 通过 GRPO 学习寻找能让 Generator 在提示条件下回答变化最大的问题和提示，Generator 通过 DPO 内化这些提示带来的改进，全程不依赖外部评判模型。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
