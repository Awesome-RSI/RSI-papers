---
title: "The Red Queen Gödel Machine: Co-Evolving Agents and Their Evaluators"
authors:
- "Alex Iacob"
- "Andrej Jovanović"
- "William F. Shen"
- "Daniel Burkhardt"
- "Meghdad Kurmanji"
- "Nurbek Tastan"
- "Lorenzo Sani"
- "Niccolò Alberto Elia Venanzi"
- "Jiayi Nie"
- "Ambroise Odonnat"
- "Zeyu Cao"
- "Bill Marino"
- "Xinchi Qiu"
- "Rika Antonova"
- "Nicholas D. Lane"
institutions:
- "University of Cambridge 2NVIDIA 3Flower Labs 4MBZUAI 5Inria *Equal contribution."
year: 2026
published_at: "2026-06-24T18:38:26Z"
updated_at: "2026-10-08T10:42:36Z"
abstract: |-
  Self-improving agents are state-of-the-art on agentic coding benchmarks, yet their search methods assume a stationary evaluation criterion. This ignores a central feature of evolution: species adapt as their environments change with them. We introduce the Red Queen Gödel Machine (RQGM), an evolutionary framework for recursive self-improvement under non-stationary utilities. This allows learned evaluators to improve alongside the agents they guide. On DeepSWE, the RQGM improves over its fixed-evaluator baseline by adding a complementary agent-as-a-judge code-review signal: a co-evolved reviewer grades coder patches to guide search. At low reasoning effort, the RQGM coder passes 82.1% of held-out tasks against the baseline's 75.0%, and nearly matches the GPT-6 Astra model at high effort. In scientific paper writing and reviewing, and Olympiad-level proof writing and grading, co-evolved evaluators provide an evaluation criterion. Anchored to human IMO grades, a co-evolved grader writes its own milestone rubric and exceeds static baselines at a 3x lower search cost, driving the prover to the best mean score. Since the RQGM can modify the search objective across epochs, it can regularize the search. For example, the RQGM reduces self-preference bias via an additional adversarial objective to discover reviewers equally stringent on AI and human work. Guided by these calibrated reviewers, co-evolved writers reach 1.78x-1.86x higher acceptance rates than the baseline under an agent-as-a-judge panel. The RQGM enables self-improving systems where agents and evaluators recursively bootstrap each other beyond static evaluation.
arxiv_id: "2606.26294"
doi: "10.48550/arXiv.2606.26294"
url: "https://arxiv.org/abs/2606.26294v3"
pdf: "https://arxiv.org/pdf/2606.26294v3"
github:
- "https://github.com/SWE-agent/mini-swe-agent"
research_directions:
- "Machine Learning"
- "Artificial Intelligence"
- "Multiagent Systems"
- "Neural and Evolutionary Computing"
- "Evolutionary Algorithms and Applications"
research_keywords:
- "Reasoning"
- "Self-Evolving Models"
- "self-improving agents"
- "learned evaluation"
- "multi-agent systems"
- "au-"
- "coevolution"
- "adversarial regularization"
- "proof writing"
- "code review"
- "research paper writing"
- "search cost reduction"
arxiv_categories:
- "cs.LG"
- "cs.AI"
- "cs.MA"
- "cs.NE"
citation_count: 72
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:45:37Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:45:31Z"
nickname: "Red Queen Gödel Machine"
collection_added_at: "2026-08-31"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Extends archive-based self-improvement so the agent and its utility or evaluator can both evolve, while preserving stable
  selection within each evaluation epoch.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  mode:
  - "Offline"
  topology:
  - "Tree"
  selection:
  - "Combined metrics"
  updater:
  - "Teacher"
  source:
  - "Benchmark"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Non-binary"
  - "Non-score"
  - "LLM-as-a-judge"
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
