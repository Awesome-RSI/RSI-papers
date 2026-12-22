---
title: "Evo-Harness: Context-to-Harness Skill Compilation for Self-Evolving Agents"
authors:
- "Tianxin Wei"
- "Zhan Shi"
- "Minhua Lin"
- "Bing He"
- "Zewen Liu"
- "Yisi Sang"
- "Yuanchen Bei"
- "Xuying Ning"
- "Jiaru Zou"
- "Ting-Wei Li"
- "Xiao Lin"
- "Yanjun Zhao"
- "Chi Wang"
- "Benoit Dumoulin"
- "Dakuo Wang"
- "Jingrui He"
- "Hanqing Lu"
institutions:
- "University of Illinois Urbana-Champaign 2Amazon 3The Pennsylvania State University"
- "Emory University 5AG2 AI 6Northeastern University"
- "University of Illinois Urbana-Champaign"
- "Amazon (United States)"
- "Pennsylvania State University"
- "Emory University"
- "AG2 AI"
- "Northeastern University"
year: 2026
published_at: "2026-08-15T06:43:56Z"
updated_at: "2026-08-30T19:47:36Z"
abstract: |-
  Learning from experience is critical for developing capable, self-improving large language model (LLM) agents. Existing methods typically extract knowledge from accumulated trajectories via reflection, memory, rules, or skills. However, agents in realistic environments continuously encounter novel tasks, often offering only a one-shot opportunity to improve. These executions yield rich but highly noisy contexts, entangling broadly useful lessons with task-specific artifacts. Critically, prior works rarely validate their effectiveness on complex real-world tasks or isolate the underlying drivers of improvement. To address these gaps, we formulate online harness learning, where a frozen agent improves by continually updating a structured harness across sequential tasks. This formulation enables a systematic study of key self-improvement factors through our proposed Evo-Harness. At its core, context-to-harness skill compilation distills noisy, single-shot executions into reusable skill harnesses for cross-domain and topic-level adaptation. To demonstrate the efficacy of one-shot skill compilation, we evaluate across five realistic benchmarks (TerminalBench2, SWE-bench, CL-Bench, -bench, WebArena-Infinity). Our extensive analysis demonstrates the effectiveness of Evo-Harness and provides a principled understanding of how LLM agents can effectively learn on the fly. Our code is available at https://github.com/A-EVO-Lab/a-evolve/tree/release/evo-harness.
arxiv_id: "2608.15071"
doi: "10.48550/arXiv.2608.15071"
url: "https://arxiv.org/abs/2608.15071v2"
pdf: "https://arxiv.org/pdf/2608.15071v2"
github:
- "https://github.com/A-EVO-Lab/a-evolve"
research_directions:
- "Artificial Intelligence"
- "Natural Language Processing"
- "AI-based Problem Solving and Planning"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "AI Agents"
- "LLM agents"
- "self-evolving agents"
- "cross-domain adaptation"
- "human development"
arxiv_categories:
- "cs.AI"
- "cs.CL"
citation_count: 45
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:48:00Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:47:56Z"
nickname: "Evo-Harness"
collection_added_at: "2026-08-31"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  After each one-shot task, a solver exposes candidate experience and a separate evolver compiles useful context into structured
  harness skills for later tasks.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Skill"
  mode:
  - "Online"
  topology:
  - "Sequential"
  selection:
  - "Instance result"
  updater:
  - "Joint"
  source:
  - "Train/dev set"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-score"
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
