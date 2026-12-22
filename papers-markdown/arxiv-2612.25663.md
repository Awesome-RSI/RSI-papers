---
title: "NavRSI: Navigating Multi-Objective Recursive Self-Improvement of Agent Harnesses"
nickname: "NavRSI"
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
- "University of California, Santa Barbara"
- "University of California, Santa Cruz"
- "Emory University"
- "University of Pennsylvania"
year: 2026
published_at: "2026-12-16T00:13:04Z"
updated_at: "2026-12-16T00:13:04Z"
collection_added_at: "2026-12-17"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Automated harness optimization is a central research direction in the recursive self-improvement (RSI) of large language model (LLM) agents, aiming to improve agent capabilities through iterative harness modifications without updating model weights. In practice, however, Agent RSI must balance multiple competing objectives, including task utility, safety, token consumption, and tool-call cost. This raises two fundamental questions: (1) Can existing Agent RSI identify the right optimization direction? (2) Once the direction is identified, can it effectively modify the harness to achieve reliable multi-objective gains? To address these questions, we propose \\textbf{NavRSI}, a closed-loop framework for multi-objective Agent RSI. The framework uses the evolving Pareto frontier to dynamically guide search, improving underperforming objectives while exploring under-covered trade-off regions. We further introduce \\textbf{NavSkill}, a lightweight, evolving skill base that distills per-objective experience from previous successes and failures to guide targeted hook modifications while preserving previous gains. Experiments across four agent benchmarks and five backbone models under matched optimization token budgets demonstrate that our approach outperforms representative baselines in both best-harness overall score and Pareto frontier hypervolume, while exhibiting strong cross-benchmark generalization and robustness to alternative proposers and agent harnesses."
summary: "Uses the evolving Pareto frontier to choose underperforming objectives or sparsely covered trade-off regions as search directions, maintains a teacher-side natural-language NavSkill base distilled from prior successes and failures to guide targeted edits to five harness hooks, screens candidates with pilot evaluations before full multi-objective evaluation, and freezes the final validation frontier for held-out testing."
url: "https://arxiv.org/abs/2612.25663v1"
pdf: "https://arxiv.org/pdf/2612.25663v1"
arxiv_categories:
- "cs.AI"
- "cs.CL"
arxiv_id: "2612.25663"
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
metadata_sources:
- "awesome-rsi"
- "arxiv"
extracted_at: "2026-12-21T06:28:49Z"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

利用持续更新的 Pareto 前沿选择表现较弱的优化目标或覆盖不足的权衡区域作为搜索方向，并把历史成功与失败经验蒸馏成教师侧自然语言 NavSkill 技能库以指导五类 Harness Hook 的定向修改；候选先在共享子集上试点筛选再做完整多目标评测，最终在验证前沿上冻结后仅于留出测试集评估一次。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
