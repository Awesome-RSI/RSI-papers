---
title: "MM-Zero: Self-Evolving Multi-Model Vision Language Models From Zero Data"
nickname: "MM-Zero"
authors:
- "Zongxia Li"
- "Hongyang Du"
- "Chengsong Huang"
- "Xiyang Wu"
- "Lantao Yu"
- "Yicheng He"
- "Jing Xie"
- "Xiaomin Wu"
- "Zhichao Liu"
- "Jiarui Zhang"
- "Fuxiao Liu"
institutions:
- "University of Maryland"
- "Brown University"
- "Washington University in St. Louis"
- "Adobe"
- "University of Illinois Urbana-Champaign"
- "University of Southern California"
- "NVIDIA"
- "University of Maryland2Brown University 3Washington University in St. Louis"
- "Adobe 5University of Illinois Urbana-Champaign"
- "University of Southern California7NVIDIA"
year: 2026
published_at: "2026-03-10T05:23:26Z"
updated_at: "2026-03-10T05:23:26Z"
collection_added_at: "2026-09-20"
venue: "EMNLP 2026"
publication_status: "accepted"
abstract: "Self-evolving has emerged as a key paradigm for improving foundational models such as Large Language Models (LLMs) and Vision Language Models (VLMs) with minimal human intervention. While recent approaches have demonstrated that LLM agents can self-evolve from scratch with little to no data, VLMs introduce an additional visual modality that typically requires at least some seed data, such as images, to bootstrap the self-evolution process. In this work, we present Multi-model Multimodal Zero (MM-Zero), the first RL-based framework to achieve zero-data self-evolution for VLM reasoning. Moving beyond prior dual-role (Proposer and Solver) setups, MM-Zero introduces a multi-role self-evolving training framework comprising three specialized roles: a Proposer that generates abstract visual concepts and formulates questions; a Coder that translates these concepts into executable code (e.g., Python, SVG) to render visual images; and a Solver that performs multimodal reasoning over the generated visual content. All three roles are initialized from the same base model and trained using Group Relative Policy Optimization (GRPO), with carefully designed reward mechanisms that integrate execution feedback, visual verification, and difficulty balancing. Our experiments show that MM-Zero improves VLM reasoning performance across a wide range of multimodal benchmarks. MM-Zero establishes a scalable path toward self-evolving multi-model systems for multimodal models, extending the frontier of self-improvement beyond the conventional two-model paradigm."
summary: "Trains Proposer, Coder, and Solver roles from one base VLM with GRPO: the Proposer poses visual concepts and questions, the Coder renders them into images as executable code, and the Solver reasons over them, so multimodal training data is generated from zero seed images."
doi: "10.48550/arXiv.2603.09206"
url: "https://arxiv.org/abs/2603.09206v1"
pdf: "https://arxiv.org/pdf/2603.09206v1"
research_directions:
- "Computer Vision and Pattern Recognition"
- "Machine Learning"
research_keywords:
- "Large Language Models"
- "Reasoning"
- "Reinforcement Learning"
- "Self-Evolving Models"
- "Zero-Data Training"
- "Multimodal Learning"
- "AI Agents"
- "Vision-Language Models"
- "Self-Evolution"
arxiv_categories:
- "cs.CV"
- "cs.LG"
arxiv_id: "2603.09206"
github:
- "https://github.com/zli12321/MM-Zero"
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
  - "Executable verifier"
  - "LLM feedback"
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

从同一基座 VLM 训练 Proposer、Coder、Solver 三个角色：Proposer 生成视觉概念和问题，Coder 将其转为可执行代码渲染成图像，Solver 在生成的图像上推理，从零种子图像出发自行生产多模态训练数据。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
