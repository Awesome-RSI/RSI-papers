---
title: "Agentic Context Engineering: Evolving Contexts for Self-Improving Language Models"
authors:
- "Qizheng Zhang"
- "Changran Hu"
- "Shubhangi Upasani"
- "Boyuan Ma"
- "Fenglu Hong"
- "Vamsidhar Kamanuru"
- "Jay Rainton"
- "Chen Wu"
- "Mengmeng Ji"
- "Hanchen Li"
- "Urmish Thakker"
- "James Zou"
- "Kunle Olukotun"
institutions:
- "Stanford University 2SambaNova Systems, Inc. 3UC Berkeley"
year: 2025
published_at: "2025-10-06T09:30:18Z"
updated_at: "2026-03-29T09:18:02Z"
abstract: |-
  Large language model (LLM) applications such as agents and domain-specific reasoning increasingly rely on context adaptation: modifying inputs with instructions, strategies, or evidence, rather than weight updates. Prior approaches improve usability but often suffer from brevity bias, which drops domain insights for concise summaries, and from context collapse, where iterative rewriting erodes details over time. We introduce ACE (Agentic Context Engineering), a framework that treats contexts as evolving playbooks that accumulate, refine, and organize strategies through a modular process of generation, reflection, and curation. ACE prevents collapse with structured, incremental updates that preserve detailed knowledge and scale with long-context models. Across agent and domain-specific benchmarks, ACE optimizes contexts both offline (e.g., system prompts) and online (e.g., agent memory), consistently outperforming strong baselines: +10.6% on agents and +8.6% on finance, while significantly reducing adaptation latency and rollout cost. Notably, ACE could adapt effectively without labeled supervision and instead by leveraging natural execution feedback. On the AppWorld leaderboard, ACE matches the top-ranked production-level agent on the overall average and surpasses it on the harder test-challenge split, despite using a smaller open-source model. These results show that comprehensive, evolving contexts enable scalable, efficient, and self-improving LLM systems with low overhead.
arxiv_id: "2510.04618"
doi: "10.48550/arXiv.2510.04618"
url: "https://arxiv.org/abs/2510.04618v3"
pdf: "https://arxiv.org/pdf/2510.04618v3"
github:
- "https://github.com/ace-agent/ace"
- "https://github.com/suzgunmirac/dynamic-cheatsheet"
research_directions:
- "Machine Learning"
- "Artificial Intelligence"
- "Natural Language Processing"
- "Topic Modeling"
research_keywords:
- "Large Language Models"
- "Reasoning"
- "Self-Evolving Models"
- "LLM agents"
- "long-context models"
- "self-improving systems"
- "context collapse"
- "contextual adaptation"
- "domain-specific reasoning"
- "agent memory"
arxiv_categories:
- "cs.LG"
- "cs.AI"
- "cs.CL"
citation_count: 839
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:40:48Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:40:41Z"
nickname: "ACE"
collection_added_at: "2026-09-15"
venue: "ICLR 2026"
publication_status: "accepted"
summary: >-
  Turns execution feedback into incremental updates to a structured playbook, preserving useful strategies while revising
  and deduplicating experience for later tasks.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Offline"
  - "Online"
  topology:
  - "Sequential"
  selection:
  - "No validation"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Benchmark"
  - "Environment"
  - "Executable verifier"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
  - "Non-score"
  - "Ground truth"
  - "LLM-as-a-judge"
  - "Other"
  frequency:
  - "Trajectory"
  - "Batch"
  scope:
  - "General"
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
