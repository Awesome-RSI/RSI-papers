---
title: "HyperSkill: Self-Evolving LLM Agents via Hypergraph-Structured Skill Memory"
authors:
- "Ruiyao Xu"
- "Tiankai Yang"
- "Wei-Chieh Huang"
institutions:
- "Northwestern University"
- "University of Southern California"
- "University of Illinois at Chicago"
year: 2026
published_at: "2026-08-17T05:10:27Z"
updated_at: "2026-08-17T05:10:27Z"
abstract: |-
  As agentic tasks grow in complexity, LLM agents increasingly rely on experiential memory to reuse procedural knowledge across tasks. Effective memory design must jointly address what to store, how memory is structured and retrieved, and how memory evolves. Existing systems tackle each only partially: they store trajectories, insights, or workflows as isolated entries, discarding compositional relationships among subtasks and reusable skills; retrieve by flat embedding similarity that ignores relational signals; and maintain memory without leveraging its relational structure. We propose HyperSkill, a hypergraph-based memory framework that jointly improves all three. HyperSkill represents memory as a hypergraph with two node types, subtask steps and reusable skills, where each hyperedge links the subtasks and skills from a single trajectory. Dual-path retrieval queries both subtask and trajectory levels, ranking skills by co-occurrence across retrieved trajectories. Periodic structure-informed maintenance prunes low-utility nodes and merges redundant skills via quality-weighted propagation. Across xBench, GAIA, and WebWalkerQA with GPT-4o and Qwen3-30B-A3B, HyperSkill outperforms ten memory baselines, yielding gains of up to +11.51 on GAIA and +11.18 on WebWalkerQA.
arxiv_id: "2608.16114"
doi: "10.48550/arXiv.2608.16114"
url: "https://arxiv.org/abs/2608.16114v1"
pdf: "https://arxiv.org/pdf/2608.16114v1"
github:
- "https://github.com/rux001/HyperSkill"
research_directions:
- "Natural Language Processing"
- "AI-based Problem Solving and Planning"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "AI Agents"
- "LLM agents"
- "memory retrieval"
- "skill reuse"
- "memory maintenance"
arxiv_categories:
- "cs.CL"
citation_count: 15
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:48:06Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:48:00Z"
nickname: "HyperSkill"
collection_added_at: "2026-08-31"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Represents subtasks and reusable skills in a trajectory hypergraph, retrieves along two structural paths, and periodically
  prunes or merges skills using observed utility.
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
  - "Instance result"
  updater:
  - "Teacher"
  source:
  - "Environment"
  - "LLM feedback"
  feedback:
  - "Score"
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
