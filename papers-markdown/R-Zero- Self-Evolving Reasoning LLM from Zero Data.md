---
title: "R-Zero: Self-Evolving Reasoning LLM from Zero Data"
authors:
- "Chengsong Huang"
- "Wenhao Yu"
- "Xiaoyang Wang"
- "Hongming Zhang"
- "Zongxia Li"
- "Ruosen Li"
- "Jiaxin Huang"
- "Haitao Mi"
- "Dong Yu"
institutions:
- "Tencent AI Seattle Lab"
- "Washington University in St. Louis"
- "University of Maryland, College Park"
- "The University of Texas at Dallas"
year: 2025
published_at: "2025-08-07T03:38:16Z"
updated_at: "2026-02-13T18:53:32Z"
abstract: |-
  Self-evolving Large Language Models (LLMs) offer a scalable path toward super-intelligence by autonomously generating, refining, and learning from their own experiences. However, existing methods for training such models still rely heavily on vast human-curated tasks and labels, typically via fine-tuning or reinforcement learning, which poses a fundamental bottleneck to advancing AI systems toward capabilities beyond human intelligence. To overcome this limitation, we introduce R-Zero, a fully autonomous framework that generates its own training data from scratch. Starting from a single base LLM, R-Zero initializes two independent models with distinct roles, a Challenger and a Solver. These models are optimized separately and co-evolve through interaction: the Challenger is rewarded for proposing tasks near the edge of the Solver capability, and the Solver is rewarded for solving increasingly challenging tasks posed by the Challenger. This process yields a targeted, self-improving curriculum without any pre-existing tasks and labels. Empirically, R-Zero substantially improves reasoning capability across different backbone LLMs, e.g., boosting the Qwen3-4B-Base by +6.49 on math-reasoning benchmarks and +7.54 on general-domain reasoning benchmarks.
arxiv_id: "2508.05004"
doi: "10.48550/arXiv.2508.05004"
url: "https://arxiv.org/abs/2508.05004v4"
pdf: "https://arxiv.org/pdf/2508.05004v4"
github:
- "https://github.com/Chengsong-Huang/R-Zero"
research_directions:
- "Machine Learning"
- "Artificial Intelligence"
- "Natural Language Processing"
- "Topic Modeling"
research_keywords:
- "Large Language Models"
- "Reasoning"
- "Reinforcement Learning"
- "Self-Evolving Models"
- "Zero-Data Training"
- "reasoning benchmarks"
- "mathematical reasoning"
- "LLM-as-a-judge"
- "task generation"
arxiv_categories:
- "cs.LG"
- "cs.AI"
- "cs.CL"
citation_count: 352
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:40:15Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:40:10Z"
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
