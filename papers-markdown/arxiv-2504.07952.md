---
title: "Dynamic Cheatsheet: Test-Time Learning with Adaptive Memory"
nickname: "Dynamic Cheatsheet"
authors:
- "Mirac Suzgun"
- "Mert Yuksekgonul"
- "Federico Bianchi"
- "Dan Jurafsky"
- "James Zou"
institutions:
- "Stanford University"
- "Together AI"
year: 2025
published_at: "2025-04-10T17:57:33Z"
updated_at: "2025-04-10T17:57:33Z"
collection_added_at: "2026-09-15"
venue: "EACL 2026"
publication_status: "accepted"
abstract: "Despite their impressive performance on complex tasks, current language models (LMs) typically operate in a vacuum: Each input query is processed separately, without retaining insights from previous attempts. Here, we present Dynamic Cheatsheet (DC), a lightweight framework that endows a black-box LM with a persistent, evolving memory. Rather than repeatedly re-discovering or re-committing the same solutions and mistakes, DC enables models to store and reuse accumulated strategies, code snippets, and general problem-solving insights at inference time. This test-time learning enhances performance substantially across a range of tasks without needing explicit ground-truth labels or human feedback. Leveraging DC, Claude 3.5 Sonnet's accuracy more than doubled on AIME math exams once it began retaining algebraic insights across questions. Similarly, GPT-4o's success rate on Game of 24 increased from 10% to 99% after the model discovered and reused a Python-based solution. In tasks prone to arithmetic mistakes, such as balancing equations, DC enabled GPT-4o and Claude to reach near-perfect accuracy by recalling previously validated code, whereas their baselines stagnated around 50%. Beyond arithmetic challenges, DC yields notable accuracy gains on knowledge-demanding tasks. Claude achieved a 9% improvement in GPQA-Diamond and an 8% boost on MMLU-Pro problems. Crucially, DC's memory is self-curated, focusing on concise, transferable snippets rather than entire transcript. Unlike finetuning or static retrieval methods, DC adapts LMs' problem-solving skills on the fly, without modifying their underlying parameters. Overall, our findings present DC as a promising approach for augmenting LMs with persistent memory, bridging the divide between isolated inference events and the cumulative, experience-driven learning characteristic of human cognition."
summary: "Maintains a self-curated cheatsheet of strategies and code snippets across queries, updating memory from past attempts so later problems can reuse the accumulated experience."
url: "https://arxiv.org/abs/2504.07952v1"
pdf: "https://arxiv.org/pdf/2504.07952v1"
research_directions:
- "Machine Learning"
- "Natural Language Processing"
research_keywords:
- "Machine Learning"
- "ICML"
arxiv_categories:
- "cs.LG"
- "cs.CL"
arxiv_id: "2504.07952"
github:
- "https://github.com/suzgunmirac/dynamic-cheatsheet"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Online"
  topology:
  - "Sequential"
  selection:
  - "No validation"
  updater:
  - "Teacher"
  source:
  - "LLM feedback"
  feedback:
  - "Non-score"
  - "Other"
  frequency:
  - "Trajectory"
  scope:
  - "General"
  - "Specialized"
collection_metadata:
  collection: "awesome-rsi"
  type: "method"
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

跨问题维护并更新一份包含策略和代码片段的经验小抄，从既往尝试中整理经验，供后续问题复用。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
