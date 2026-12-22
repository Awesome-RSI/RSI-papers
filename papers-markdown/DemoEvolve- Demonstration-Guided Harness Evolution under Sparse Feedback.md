---
title: "DemoEvolve: Demonstration-Guided Harness Evolution under Sparse Feedback"
authors:
- "Lirong Che"
- "Yuzhe yang"
- "Peiwen lin"
- "Xu Cao"
- "Chuang wang"
- "Xueqian wang"
- "Jian su"
institutions:
- "Tsinghua University 2AgiBot"
year: 2026
published_at: "2026-05-23T12:10:52Z"
updated_at: "2026-09-29T06:48:27Z"
abstract: |-
  Harness evolution enables frozen language model agents to adapt to unfamiliar tasks by modifying the external programs that govern their behavior. For long-horizon tasks, each rollout is costly, and a limited interaction budget may yield few examples of effective behavior. Sparse, delayed feedback also makes it difficult for a coding agent to diagnose failures and determine which modifications will improve performance. We present DemoEvolve, which uses human demonstrations to guide harness evolution under limited interaction budgets. The coding agent examines demonstrations alongside its own rollout history, extracts strategies and the conditions under which they apply, and turns them into reusable harness components. We compare demonstration guidance with self-rollout evolution and augmentation with retrieved textual knowledge under the same evolution procedure and agent interaction budget. On held-out seeds, DemoEvolve improves mean capped final-round progress from 16.83 to 20.00 in Balatro and mean floor reached from 18.17 to 28.83 in Slay the Spire 2, compared with the respective base harnesses. These results suggest that demonstrations can help harness evolution make better use of limited interaction experience by providing concrete guidance for diagnosis and modification.
arxiv_id: "2605.24539"
doi: "10.48550/arXiv.2605.24539"
url: "https://arxiv.org/abs/2605.24539v2"
pdf: "https://arxiv.org/pdf/2605.24539v2"
github:
- "https://github.com/CharTyr/STS2-Agent"
- "https://github.com/coder/balatrobot"
- "https://github.com/coder/balatrollm"
research_directions:
- "Artificial Intelligence"
- "Evolutionary Algorithms and Applications"
research_keywords:
- "sparse feedback"
- "human demonstrations"
- "coding agents"
- "game-playing agents"
- "knowledge improvement"
arxiv_categories:
- "cs.AI"
citation_count: 12
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:43:54Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:43:41Z"
nickname: "DemoEvolve"
collection_added_at: "2026-09-07"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Uses competent human trajectories as references so a coding proposer can diagnose sparse, noisy failures and produce more
  stable harness edits in long-horizon environments.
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
  - "Benchmark score"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
  - "Human"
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
