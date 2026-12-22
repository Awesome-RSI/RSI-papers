---
title: "TRACE: A Self-Evolving Skill Bank for Consistent, Limit-Aware LLM Agents"
authors:
- "Wenhao Wu"
- "Menghao Zhang"
- "Xin Wang"
- "Zhi Wang"
- "Kun Shao"
- "Jian Luan"
institutions:
- "Xiaomi Inc. 2Nanjing University 3Tsinghua University"
year: 2026
published_at: "2026-08-24T04:36:03Z"
updated_at: "2026-09-03T03:17:19Z"
abstract: |-
  Reliable deployment of LLM agents in user-facing products depends not on raw task-solving ability but on consistency and limit-awareness: behaving the same way across repeated trials, and recognizing when a request cannot, or cannot yet, be safely fulfilled. CAR-bench exposes this reliability gap in the domain of in-car assistants: an LLM-simulated user issues incomplete or ambiguous requests, requiring the agent to resolve uncertainty through multi-turn dialogue and tool use while strictly adhering to domain policies. Even frontier models show a substantial gap between what they can solve at least once (Pass@3) and what they solve consistently across trials (Pass^k). We bridge this gap with TRACE (TRAjectory-Contrastive Evolution), which iteratively improves a skill-based agent's behavioral knowledge without modifying model weights. This knowledge is organized as a Skill Bank of modular, retrievable skills, each encoding a self-contained set of tool-use rules and behavioral guidelines. TRACE evolves this bank through an agentic self-evolution loop: after each evaluation round, it groups trajectories by the skills invoked and refines each skill by contrasting successful and failed behaviors. The updated bank then guides subsequent rounds, while during deployment the Actor performs state-conditioned skill orchestration at every turn. On GPT-5.5, TRACE improves consistency (Pass^3) by 34.6 points, from 59.9% to 94.5%, while shrinking the gap between potential and reliable performance to just 4.0 points. On the official hidden set, TRACE achieved first place using GPT-5.6-Sol, attaining a Pass^3 score of 70%-a 40% relative improvement over the baseline. These results show that TRACE converts high model potential into stable, consistent performance gain. Project homepage: https://darwin-agent.github.io/Car-bench-TRACE.
arxiv_id: "2608.22793"
doi: "10.48550/arXiv.2608.22793"
url: "https://arxiv.org/abs/2608.22793v2"
pdf: "https://arxiv.org/pdf/2608.22793v2"
research_directions:
- "Natural Language Processing"
- "Artificial Intelligence"
- "Speech and dialogue systems"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "AI Agents"
- "Tool Use"
- "LLM agents"
- "multi-turn dialogue"
- "self-evolving agents"
- "consistency"
- "agent reliability"
arxiv_categories:
- "cs.CL"
- "cs.AI"
citation_count: 3
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:48:27Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:48:22Z"
nickname: "TRACE"
collection_added_at: "2026-08-31"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Groups trajectories by invoked skills and contrasts successful with failed behavior after each evaluation round to rewrite
  a reusable behavioral skill bank.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Skill"
  mode:
  - "Offline → Online"
  topology:
  - "Sequential"
  selection:
  - "Benchmark score"
  updater:
  - "Teacher"
  source:
  - "Benchmark"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-score"
  - "Other"
  frequency:
  - "Batch"
  scope:
  - "Specialized"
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
