---
title: "Gödel Agent: A Self-Referential Agent Framework for Recursive Self-Improvement"
nickname: "Gödel Agent"
authors:
- "Xunjian Yin"
- "Xinyi Wang"
- "Liangming Pan"
- "Li Lin"
- "Xiaojun Wan"
- "William Yang Wang"
institutions:
- "Peking University"
- "University of California, Santa Barbara"
- "University of Arizona"
year: 2024
published_at: "2024-10-06T10:49:40Z"
updated_at: "2025-05-31T07:33:17Z"
collection_added_at: "2026-08-31"
venue: "ACL 2025"
publication_status: "accepted"
abstract: "The rapid advancement of large language models (LLMs) has significantly enhanced the capabilities of AI-driven agents across various tasks. However, existing agentic systems, whether based on fixed pipeline algorithms or pre-defined meta-learning frameworks, cannot search the whole agent design space due to the restriction of human-designed components, and thus might miss the globally optimal agent design. In this paper, we introduce Gödel Agent, a self-evolving framework inspired by the Gödel machine, enabling agents to recursively improve themselves without relying on predefined routines or fixed optimization algorithms. Gödel Agent leverages LLMs to dynamically modify its own logic and behavior, guided solely by high-level objectives through prompting. Experimental results on mathematical reasoning and complex agent tasks demonstrate that implementation of Gödel Agent can achieve continuous self-improvement, surpassing manually crafted agents in performance, efficiency, and generalizability."
summary: "Lets an agent inspect and rewrite its own executable logic, including the logic used for later self-modification, and empirically selects better descendants."
doi: "10.48550/arXiv.2410.04444"
url: "https://arxiv.org/abs/2410.04444v4"
pdf: "https://arxiv.org/pdf/2410.04444v4"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Large Language Models"
- "Reasoning"
- "Self-Evolving Models"
arxiv_categories:
- "cs.AI"
arxiv_id: "2410.04444"
citation_count: 29
citation_source: "Semantic Scholar"
citation_checked_at: "2026-12-11T06:03:11Z"
github:
- "https://github.com/Arvid-pku/Godel"
- "https://github.com/Arvid-pku/Godel_Agent"
- "https://github.com/openai/simple-evals"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "Benchmark score"
  updater:
  - "Self"
  source:
  - "Benchmark"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Non-binary"
  - "Non-score"
  - "Other"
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
- "semantic_scholar"
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

让智能体读取并重写自己的可执行逻辑，其中也包括后续用于自我修改的逻辑，再通过实证评测选择更好的后代版本。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
