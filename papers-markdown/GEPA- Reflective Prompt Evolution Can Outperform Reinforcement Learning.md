---
title: "GEPA: Reflective Prompt Evolution Can Outperform Reinforcement Learning"
authors:
- "Lakshya A Agrawal"
- "Shangyin Tan"
- "Dilara Soylu"
- "Noah Ziems"
- "Rishi Khare"
- "Krista Opsahl-Ong"
- "Arnav Singhvi"
- "Herumb Shandilya"
- "Michael J Ryan"
- "Meng Jiang"
- "Christopher Potts"
- "Koushik Sen"
- "Alexandros G. Dimakis"
- "Ion Stoica"
- "Dan Klein"
- "Matei Zaharia"
- "Omar Khattab"
institutions:
- "UC Berkeley 2Stanford 3BespokeLabs.ai 4Notre Dame 5Databricks 6MIT"
year: 2025
published_at: "2025-07-25T17:42:32Z"
updated_at: "2026-02-14T11:42:30Z"
abstract: |-
  Large language models (LLMs) are increasingly adapted to downstream tasks via reinforcement learning (RL) methods like Group Relative Policy Optimization (GRPO), which often require thousands of rollouts to learn new tasks. We argue that the interpretable nature of language often provides a much richer learning medium for LLMs, compared to policy gradients derived from sparse, scalar rewards. To test this, we introduce GEPA (Genetic-Pareto), a prompt optimizer that thoroughly incorporates natural language reflection to learn high-level rules from trial and error. Given any AI system containing one or more LLM prompts, GEPA samples trajectories (e.g., reasoning, tool calls, and tool outputs) and reflects on them in natural language to diagnose problems, propose and test prompt updates, and combine complementary lessons from the Pareto frontier of its own attempts. As a result of GEPA's design, it can often turn even just a few rollouts into a large quality gain. Across six tasks, GEPA outperforms GRPO by 6% on average and by up to 20%, while using up to 35x fewer rollouts. GEPA also outperforms the leading prompt optimizer, MIPROv2, by over 10% (e.g., +12% accuracy on AIME-2025), and demonstrates promising results as an inference-time search strategy for code optimization. We release our code at https://github.com/gepa-ai/gepa .
arxiv_id: "2507.19457"
doi: "10.48550/arXiv.2507.19457"
url: "https://arxiv.org/abs/2507.19457v2"
pdf: "https://arxiv.org/pdf/2507.19457v2"
github:
- "https://github.com/gepa-ai/gepa"
- "https://github.com/meta-llama/llama-prompt-ops"
- "https://github.com/codelion/openevolve"
research_directions:
- "Natural Language Processing"
- "Artificial Intelligence"
- "Machine Learning"
- "Software Engineering"
- "Topic Modeling"
research_keywords:
- "Large Language Models"
- "Reasoning"
- "Reinforcement Learning"
- "prompt optimization"
- "Pareto front"
- "Group Relative Policy Optimization"
- "program optimization"
- "rollout"
- "interpretability"
- "genetic algorithm"
arxiv_categories:
- "cs.CL"
- "cs.AI"
- "cs.LG"
- "cs.SE"
citation_count: 992
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:40:10Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:40:01Z"
nickname: "GEPA"
collection_added_at: "2026-09-15"
venue: "ICLR 2026 Oral"
publication_status: "accepted"
summary: >-
  Reflects on execution traces and task feedback to revise prompts, then evaluates and recombines complementary candidates
  through Pareto-based search.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  mode:
  - "Offline"
  topology:
  - "Graph"
  selection:
  - "Benchmark score"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Executable verifier"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
  - "Non-score"
  - "Ground truth"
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
