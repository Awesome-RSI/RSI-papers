---
title: "DIVE: Unlocking Self-Improvement in Frozen Language Models Through Diversity-Driven Skill Evolution"
authors:
- "Siheng Xiong"
- "Ali Payani"
- "Oguzhan Gungordu"
- "Faramarz Fekri"
institutions:
- "Georgia Institute of Technology 2Cisco Research"
year: 2026
published_at: "2026-08-12T18:06:41Z"
updated_at: "2026-08-12T18:06:41Z"
abstract: |-
  Large language models (LLMs) cannot retain post-deployment experience without parameter updates. We introduce DIVE, a diversity-driven framework that enables frozen LLMs to improve by evolving persistent natural-language skills from task experience and verifier feedback. These skills encode reusable reasoning procedures, verification strategies, common failure modes, and output constraints and are both executed and revised by the same underlying model without access to a teacher model. Since natural-language skill evolution is a stochastic, non-convex search process, optimizing a single skill trajectory can overfit to sampled experience or converge to a suboptimal solution. DIVE mitigates this optimization variance by independently evolving multiple skill populations from bootstrapped experience, adaptively refining them through diverse transformations, and jointly selecting a complementary set of skills. Across six mathematical and logical reasoning tasks and multiple model families, DIVE consistently outperforms existing reasoning methods, prompt-optimization approaches, skill-development frameworks, and memory-based baselines. It achieves rapid self-improvement from accumulated experience, obtaining substantially larger performance gains with fewer rollouts than parameter-based methods such as SFT and GRPO, and prompt optimization with GEPA. Further, the resulting skills transfer across model scales and families, enabling smaller models such as GPT-5-nano to match or outperform larger counterparts, i.e., GPT-5, under conventional prompting. These results establish diversity-driven skill evolution as an effective, interpretable, and parameter-free approach to LLM self-improvement.
arxiv_id: "2608.12486"
doi: "10.48550/arXiv.2608.12486"
url: "https://arxiv.org/abs/2608.12486v1"
pdf: "https://arxiv.org/pdf/2608.12486v1"
github:
- "https://github.com/project-numina/aimo-progress-"
research_directions:
- "Natural Language Processing"
- "Topic Modeling"
research_keywords:
- "Large Language Models"
- "Reasoning"
- "Reinforcement Learning"
- "Self-Evolving Models"
- "logical reasoning"
- "frozen large language models"
- "skill evolution"
- "mathematical reasoning"
- "skill variety"
- "skill selection"
- "parameter-free learning"
arxiv_categories:
- "cs.CL"
citation_count: 11
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:47:56Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:47:50Z"
nickname: "DIVE"
collection_added_at: "2026-09-15"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Evolves diverse skill populations with a frozen model, combines skills across parents, and adapts the operators that generate
  new skills using measured utility.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Graph"
  selection:
  - "Benchmark score"
  updater:
  - "Self"
  source:
  - "Train/dev set"
  - "Executable verifier"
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
