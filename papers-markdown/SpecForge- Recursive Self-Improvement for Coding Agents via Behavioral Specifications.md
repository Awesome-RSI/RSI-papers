---
title: "SpecForge: Recursive Self-Improvement for Coding Agents via Behavioral Specifications"
authors:
- "Yutong Cheng"
- "Haifeng Chen"
- "Peng Gao"
- "Wei Cheng"
institutions:
- "Virginia Tech 2NEC Laboratories America"
year: 2026
published_at: "2026-10-11T15:46:22Z"
updated_at: "2026-10-11T15:46:22Z"
abstract: |-
  Coding agents based on frozen language models can improve their performance by refining the external context they rely on, without updating model weights. We study recursive self-improvement through behavioral specifications: natural-language code documentation that describes the behavior of program entities and guides agents in generating correct code. We formulate a self-improvement loop in which an agent generates code from its current specifications, evaluates it with execution-verified tests, and refines the specifications based on observed failures. The improved specifications then guide subsequent generation, progressively improving the agent's understanding of the codebase. However, recursive refinement is challenging because program entities are interdependent. Improving the specification of one entity can inadvertently degrade the correctness of others, a phenomenon we call output coupling. This creates a whack-a-mole effect in which local improvements cause regressions elsewhere, preventing consistent progress. We introduce SpecForge, a multi-frontier tree search framework that addresses this challenge with three mechanisms: (i) Pareto-guided state selection preserves complementary specification states and prevents premature commitment; (ii) dependency-constrained entity selection prioritizes callee-before-caller refinement; and (iii) error-diversified expansion explores multiple refinements using different subsets of test failures. On DevEval+, SpecForge achieves the best performance across five backbone models, including a 94.9% solve rate with Claude-4.5-Sonnet and a 5.7-percentage-point average improvement over the strongest baseline. The improved specifications also make the agent better at tasks outside the loop: they transfer to cross-language translation and to new-feature implementation, where they outperform the benchmark-provided requirement documents.
arxiv_id: "2610.15708"
doi: "10.48550/arXiv.2610.15708"
url: "https://arxiv.org/abs/2610.15708v1"
pdf: "https://arxiv.org/pdf/2610.15708v1"
github:
- "https://github.com/ccsnow127/SpecForge"
research_directions:
- "Artificial Intelligence"
- "Software Engineering"
research_keywords:
- "Self-Evolving Models"
arxiv_categories:
- "cs.AI"
- "cs.SE"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:54:47Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "SpecForge"
collection_added_at: "2026-11-05"
venue: "NeurIPS 2026"
publication_status: "accepted"
summary: >-
  Refines the natural-language behavioral specifications of a codebase's functions and classes from failing tests of code
  regenerated from them, with a multi-frontier tree search that keeps Pareto-complementary states, refines callees before
  callers, and expands each step from different subsets of failing tests.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  mode:
  - "Offline"
  topology:
  - "Tree"
  selection:
  - "Benchmark score"
  updater:
  - "Teacher"
  source:
  - "Executable verifier"
  - "LLM-generated tests"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
  - "Non-score"
  - "Ground truth"
  - "Other"
  frequency:
  - "Trajectory"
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
