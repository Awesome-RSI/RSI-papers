---
title: "VisPlay: Self-Evolving Vision-Language Models from Images"
nickname: "VisPlay"
authors:
- "Yicheng He"
- "Chengsong Huang"
- "Zongxia Li"
- "Jiaxin Huang"
- "Yonghui Yang"
institutions:
- "University of Illinois Urbana-Champaign"
- "Washington University in St. Louis"
- "University of Maryland"
- "National University of Singapore"
- "University of Illinois Urbana-Champaign 2Washington University in St. Louis"
- "University of Maryland 4National University of Singapore"
year: 2025
published_at: "2025-11-19T17:55:15Z"
updated_at: "2025-11-20T12:43:54Z"
collection_added_at: "2026-09-20"
venue: "CVPR 2026"
publication_status: "accepted"
abstract: "Reinforcement learning (RL) provides a principled framework for improving Vision-Language Models (VLMs) on complex reasoning tasks. However, existing RL approaches often rely on human-annotated labels or task-specific heuristics to define verifiable rewards, both of which are costly and difficult to scale. We introduce VisPlay, a self-evolving RL framework that enables VLMs to autonomously improve their reasoning abilities using large amounts of unlabeled image data. Starting from a single base VLM, VisPlay assigns the model into two interacting roles: an Image-Conditioned Questioner that formulates challenging yet answerable visual questions, and a Multimodal Reasoner that generates silver responses. These roles are jointly trained with Group Relative Policy Optimization (GRPO), which incorporates diversity and difficulty rewards to balance the complexity of generated questions with the quality of the silver answers. VisPlay scales efficiently across two model families. When trained on Qwen2.5-VL and MiMo-VL, VisPlay achieves consistent improvements in visual reasoning, compositional generalization, and hallucination reduction across eight benchmarks, including MM-Vet and MMMU, demonstrating a scalable path toward self-evolving multimodal intelligence. The project page is available at https://bruno686.github.io/VisPlay/"
summary: "Assigns one base VLM the roles of an image-conditioned Questioner and a multimodal Reasoner, jointly trained with GRPO using diversity and difficulty rewards, so the model improves visual reasoning from unlabeled images alone."
doi: "10.48550/arXiv.2511.15661"
url: "https://arxiv.org/abs/2511.15661v2"
pdf: "https://arxiv.org/pdf/2511.15661v2"
research_directions:
- "Computer Vision and Pattern Recognition"
- "Artificial Intelligence"
- "Natural Language Processing"
- "Machine Learning"
research_keywords:
- "Reasoning"
- "Reinforcement Learning"
- "Self-Evolving Models"
- "Multimodal Learning"
- "AI Safety"
arxiv_categories:
- "cs.CV"
- "cs.AI"
- "cs.CL"
- "cs.LG"
arxiv_id: "2511.15661"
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
  - "Binary"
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

让同一基座 VLM 分别扮演基于图像提问的 Questioner 和多模态 Reasoner，用带多样性与难度奖励的 GRPO 联合训练，仅凭无标注图像持续提升视觉推理能力。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
