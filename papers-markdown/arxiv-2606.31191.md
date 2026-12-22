---
title: "ISM:Self-Improving Strategy Memory for Continual Mathematical Reasoning"
nickname: "ISM"
authors:
- "Prakhar Dixit"
- "Tim Oates"
institutions:
- "University of Maryland, Baltimore County"
year: 2026
published_at: "2026-06-30T06:21:08Z"
updated_at: "2026-07-02T03:46:54Z"
collection_added_at: "2026-09-15"
venue: "ICML 2026 AI for Math Workshop"
publication_status: "accepted"
abstract: "We propose Intelligent Schema Memory (ISM), a self-evolving memory-augmented system that improves mathematical reasoning for a frozen LLM under continual learning with hard episodic resets. ISM maintains a compact, self-refined bank of strategy schemas learned from both successful and failed episodes, with symbolic tools that check intermediate steps and certify answers. Without updating model parameters, ISM outperforms passive, retrieval, and reflection baselines on MATH-Hard and OlympiadBench, using 64% and 86% fewer schemas respectively than the strongest passive baseline. These results show that small, actively maintained, and verified strategy memories can support reliable continual mathematical reasoning under strict episodic isolation. The codebase is available at https://github.com/pdx97/ISM ."
summary: "Maintains a verified bank of mathematical strategies, using successes and failures to revise, merge, reinforce, and prune memories across isolated task episodes."
doi: "10.48550/arXiv.2606.31191"
url: "https://arxiv.org/abs/2606.31191v3"
pdf: "https://arxiv.org/pdf/2606.31191v3"
research_directions:
- "Machine Learning"
research_keywords:
- "Large Language Models"
- "Reasoning"
- "Self-Evolving Models"
arxiv_categories:
- "cs.LG"
arxiv_id: "2606.31191"
github:
- "https://github.com/pdx97/ISM"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Memory"
  - "Skill"
  mode:
  - "Online"
  topology:
  - "Sequential"
  selection:
  - "Artifact validation"
  - "Instance result"
  updater:
  - "Teacher"
  source:
  - "Benchmark"
  - "Executable verifier"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-score"
  - "Other"
  frequency:
  - "Trajectory"
  - "Batch"
  scope:
  - "Specialized"
collection_metadata:
  collection: "awesome-rsi"
  type: "method"
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

维护经过验证的数学策略库，根据成功与失败持续修订、合并、强化或删除记忆，让不同任务之间通过显式策略积累经验。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
