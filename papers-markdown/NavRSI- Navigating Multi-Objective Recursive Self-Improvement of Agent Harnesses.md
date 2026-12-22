---
title: "NavRSI: Navigating Multi-Objective Recursive Self-Improvement of Agent Harnesses"
authors:
- "Chengzhi Liu"
- "Zhuo Liu"
- "Yichen Guo"
- "Yanqing Liu"
- "Yuxiang Lai"
- "Zhen Zhang"
- "Xin Yu"
- "Yuzhe Yang"
- "Xin Eric Wang"
institutions:
- "Select a parentand target objectives 2Propose harness edits 3Evaluate candidate harnesses Update frontier and NavSkill\
  \ Targets weak objectivesUses the frontier each round Figure1. Multi-objective harness optimization paradigms.(A) Fixed-weight\
  \ search may overlook weak objectives. (B) Post-hoc Pareto selection lacks search guidance. (C) NavRSI uses the evolving\
  \ frontier to select optimization directions and NavSkill to guide harness edits in each round. Large language model (LLM)\
  \ agents have demon- strated strong capabilities in planning, reasoning, and tool use (Yao et al., 2023), enabling complex\
  \ tasks in software engineering (Jimenez et al., 2024, Yang et al., 2024b), command-line environments (Mer- rill et al.,\
  \ 2026), and real-world interactive work- flows (Chen et al., 2026). Beyond the backbone model, agent performance depends\
  \ critically on the agent harness(Yang et al., 2024b, Anthropic, 2025, Lee et al., 2026), which manages execution contexts,\
  \ tool interactions, and termination. Agent recursive self-improvement (RSI) automates harness optimiza- tion through iterative\
  \ modifications guided by execu- tion feedback, without updating model weights (Lee et al., 2026, Li et al., 2026b, Pan\
  \ et al., 2026). In practice, however, harness optimization must balance multiple competing objectives, including task utility,\
  \ arXiv:2612.25663v1 [cs.AI] 16 Dec 2026"
year: 2026
published_at: "2026-12-16T00:13:04Z"
updated_at: "2026-12-16T00:13:04Z"
abstract: |-
  Automated harness optimization is a central research direction in the recursive self-improvement (RSI) of large language model (LLM) agents, aiming to improve agent capabilities through iterative harness modifications without updating model weights. In practice, however, Agent RSI must balance multiple competing objectives, including task utility, safety, token consumption, and tool-call cost. This raises two fundamental questions: (1) Can existing Agent RSI identify the right optimization direction? (2) Once the direction is identified, can it effectively modify the harness to achieve reliable multi-objective gains? To address these questions, we propose \textbf{NavRSI}, a closed-loop framework for multi-objective Agent RSI. The framework uses the evolving Pareto frontier to dynamically guide search, improving underperforming objectives while exploring under-covered trade-off regions. We further introduce \textbf{NavSkill}, a lightweight, evolving skill base that distills per-objective experience from previous successes and failures to guide targeted hook modifications while preserving previous gains. Experiments across four agent benchmarks and five backbone models under matched optimization token budgets demonstrate that our approach outperforms representative baselines in both best-harness overall score and Pareto frontier hypervolume, while exhibiting strong cross-benchmark generalization and robustness to alternative proposers and agent harnesses.
arxiv_id: "2612.25663"
doi: "10.48550/arXiv.2612.25663"
url: "https://arxiv.org/abs/2612.25663v1"
pdf: "https://arxiv.org/pdf/2612.25663v1"
github:
- "https://github.com/UCSB-AI/harnessopt"
research_directions:
- "Artificial Intelligence"
- "Natural Language Processing"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
arxiv_categories:
- "cs.AI"
- "cs.CL"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T10:00:08Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "NavRSI"
collection_added_at: "2026-12-17"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Uses the evolving Pareto frontier to choose underperforming objectives or sparsely covered trade-off regions as search directions,
  maintains a teacher-side natural-language NavSkill base distilled from prior successes and failures to guide targeted edits
  to five harness hooks, screens candidates with pilot evaluations before full multi-objective evaluation, and freezes the
  final validation frontier for held-out testing.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  mode:
  - "Offline"
  topology:
  - "Graph"
  selection:
  - "Artifact validation"
  - "Combined metrics"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
  - "Executable verifier"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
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
