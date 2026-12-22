---
title: "Group-Evolving Agents: Open-Ended Self-Improvement via Experience Sharing"
authors:
- "Zhaotian Weng"
- "Antonis Antoniades"
- "Deepak Nathani"
- "Zhen Zhang"
- "Xiao Pu"
- "Xin Eric Wang"
year: 2026
published_at: "2026-02-04T18:29:36Z"
updated_at: "2026-02-04T18:29:36Z"
abstract: |-
  Open-ended self-improving agents can autonomously modify their own structural designs to advance their capabilities and overcome the limits of pre-defined architectures, thus reducing reliance on human intervention. We introduce Group-Evolving Agents (GEA), a new paradigm for open-ended self-improvements, which treats a group of agents as the fundamental evolutionary unit, enabling explicit experience sharing and reuse within the group throughout evolution. Unlike existing open-ended self-evolving paradigms that adopt tree-structured evolution, GEA overcomes the limitation of inefficient utilization of exploratory diversity caused by isolated evolutionary branches. We evaluate GEA on challenging coding benchmarks, where it significantly outperforms state-of-the-art self-evolving methods (71.0% vs. 56.7% on SWE-bench Verified, 88.3% vs. 68.3% on Polyglot) and matches or exceeds top human-designed agent frameworks (71.8% and 52.0% on two benchmarks, respectively). Analysis reveals that GEA more effectively converts early-stage exploratory diversity into sustained, long-term progress, achieving stronger performance under the same number of evolved agents. Furthermore, GEA exhibits consistent transferability across different coding models and greater robustness, fixing framework-level bugs in 1.4 iterations on average, versus 5 for self-evolving methods.
arxiv_id: "2602.04837"
doi: "10.48550/arXiv.2602.04837"
url: "https://arxiv.org/abs/2602.04837v1"
pdf: "https://arxiv.org/pdf/2602.04837v1"
github:
- "https://github.com/mariushobbhahn/SWEBench-verified-mini"
- "https://github.com/Aider-AI/aider"
research_directions:
- "Artificial Intelligence"
- "Evolutionary Algorithms and Applications"
research_keywords:
- "Self-Evolving Models"
- "Parameter-Efficient Fine-Tuning"
- "polyglots"
- "experience sharing"
- "SWE-bench"
arxiv_categories:
- "cs.AI"
citation_count: 60
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:41:38Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:41:31Z"
warnings:
- "未识别到机构；该论文可能未使用编号机构格式，且外部数据库无机构数据"
nickname: "GEA"
institutions:
- "University of California, Santa Barbara"
collection_added_at: "2026-09-15"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Pools code changes, execution traces, and outcomes across a group of archived agents, then uses the shared evidence to evolve
  each member’s harness.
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
  - "Joint"
  source:
  - "Benchmark"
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
  - "General"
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
