---
title: "VisPlay: Self-Evolving Vision-Language Models from Images"
authors:
- "Yicheng He"
- "Chengsong Huang"
- "Zongxia Li"
- "Jiaxin Huang"
- "Yonghui Yang"
institutions:
- "University of Illinois Urbana-Champaign 2Washington University in St. Louis"
- "University of Maryland 4National University of Singapore"
- "University of Illinois Urbana-Champaign"
- "Washington University in St. Louis"
- "University of Maryland, College Park"
- "National University of Singapore"
year: 2025
published_at: "2025-11-19T17:55:15Z"
updated_at: "2025-11-20T12:43:54Z"
abstract: |-
  Reinforcement learning (RL) provides a principled framework for improving Vision-Language Models (VLMs) on complex reasoning tasks. However, existing RL approaches often rely on human-annotated labels or task-specific heuristics to define verifiable rewards, both of which are costly and difficult to scale. We introduce VisPlay, a self-evolving RL framework that enables VLMs to autonomously improve their reasoning abilities using large amounts of unlabeled image data. Starting from a single base VLM, VisPlay assigns the model into two interacting roles: an Image-Conditioned Questioner that formulates challenging yet answerable visual questions, and a Multimodal Reasoner that generates silver responses. These roles are jointly trained with Group Relative Policy Optimization (GRPO), which incorporates diversity and difficulty rewards to balance the complexity of generated questions with the quality of the silver answers. VisPlay scales efficiently across two model families. When trained on Qwen2.5-VL and MiMo-VL, VisPlay achieves consistent improvements in visual reasoning, compositional generalization, and hallucination reduction across eight benchmarks, including MM-Vet and MMMU, demonstrating a scalable path toward self-evolving multimodal intelligence. The project page is available at https://bruno686.github.io/VisPlay/
arxiv_id: "2511.15661"
doi: "10.48550/arXiv.2511.15661"
url: "https://arxiv.org/abs/2511.15661v2"
pdf: "https://arxiv.org/pdf/2511.15661v2"
research_directions:
- "Computer Vision and Pattern Recognition"
- "Artificial Intelligence"
- "Natural Language Processing"
- "Machine Learning"
- "Multimodal Machine Learning Applications"
research_keywords:
- "Reasoning"
- "Reinforcement Learning"
- "Self-Evolving Models"
- "Multimodal Learning"
- "AI Safety"
- "compositional generalization"
- "vision-language models"
- "hallucination mitigation"
- "multimodal reasoning"
- "visual reasoning"
- "Group Relative Policy Optimization"
- "visual question generation"
arxiv_categories:
- "cs.CV"
- "cs.AI"
- "cs.CL"
- "cs.LG"
citation_count: 66
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:41:07Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:41:00Z"
nickname: "VisPlay"
collection_added_at: "2026-09-20"
venue: "CVPR 2026"
publication_status: "accepted"
summary: >-
  Assigns one base VLM the roles of an image-conditioned Questioner and a multimodal Reasoner, jointly trained with GRPO using
  diversity and difficulty rewards, so the model improves visual reasoning from unlabeled images alone.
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
