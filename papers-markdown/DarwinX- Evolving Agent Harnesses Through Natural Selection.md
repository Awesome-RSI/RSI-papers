---
title: "DarwinX: Evolving Agent Harnesses Through Natural Selection"
authors:
- "Yifan Zhang"
- "Yutong Dai"
- "Juntao Tan"
- "Luyu Yang"
- "Rishi Mullur"
- "Thai Hoang"
- "Zhiyuan Hu"
- "James Zhu"
- "Phil Mui"
- "Silvio Savarese"
- "Ran Xu"
- "Zeyuan Chen"
institutions:
- "Salesforce AI Research 2Salesforce Agentforce ◦First authors *Core authors †Senior authors"
year: 2026
published_at: "2026-07-31T05:34:02Z"
updated_at: "2026-07-31T05:34:02Z"
abstract: |-
  An LLM agent's capability depends not only on model weights but on its harness: prompts, tools, skills, and control flow. Self-improvement loops already edit harnesses, yet single-lineage search is path-dependent and local wins often regress other tasks. We introduce DarwinX, which treats self-evolution as selection over a population of harnesses with the model frozen: a preserve-and-extend contract admits only variants that extend coverage without regressing, an archive keeps alternative lineages for recombination, and failure-, teacher-, and self-derived evidence share one edit interface. Fitness comes from each benchmark's own verifier: no gold solutions, no hand-picked winners. Across four benchmarks that progressively separate the evolution signal from the test, one loop adds about 17 points on average: Terminal-Bench 2.1 rises +7.7 to 83.2% on a matched base and to the verified frontier at 84.7% on a stronger one; TerminalWorld's held-out split reaches 68.3%, ahead of every off-the-shelf agent; WebArena-Infinity real-task pass@1 rises from 43.5% to 93.0% audit-clean; and a Terminal-Bench 2.1 harness transfers unchanged to SWE-bench Verified. What evolves is general agent competence, not benchmark-specific patches, so it survives changes of task, verifier, and base model. A frozen model need not be a fixed agent: harness selection turns evaluation compute into durable capability.
arxiv_id: "2608.07545"
doi: "10.48550/arXiv.2608.07545"
url: "https://arxiv.org/abs/2608.07545v1"
pdf: "https://arxiv.org/pdf/2608.07545v1"
github:
- "https://github.com/browser-use/browsercode"
research_directions:
- "Neural and Evolutionary Computing"
- "Artificial Intelligence"
- "Machine Learning"
- "Software Engineering"
- "Evolutionary Algorithms and Applications"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "AI Agents"
- "SWE-bench Verified"
- "self-evolution"
- "recombination"
arxiv_categories:
- "cs.NE"
- "cs.AI"
- "cs.LG"
- "cs.SE"
citation_count: 27
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:47:30Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:47:24Z"
nickname: "DarwinX"
collection_added_at: "2026-09-15"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Branches and recombines harness versions, retaining complementary capabilities while using repeated evaluation and regression
  checks to control noisy improvements.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Graph"
  selection:
  - "Combined metrics"
  updater:
  - "Teacher"
  source:
  - "Benchmark"
  - "Executable verifier"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
  - "Non-score"
  - "LLM-as-a-judge"
  - "Other"
  frequency:
  - "Batch"
  scope:
  - "General"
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
