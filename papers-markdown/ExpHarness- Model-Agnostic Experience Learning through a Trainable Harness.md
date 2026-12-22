---
title: "ExpHarness: Model-Agnostic Experience Learning through a Trainable Harness"
authors:
- "Tao Feng"
- "Chongrui Ye"
- "Fangxu Yu"
- "Tianyang Luo"
- "Jingjun Xu"
- "Xueqiang Xu"
- "Haozhen Zhang"
- "Weizhi Zhang"
- "Zijie Lei"
- "Zhigang Hua"
- "Yan Xie"
- "Shuang Yang"
- "Jiaxuan You"
institutions:
- "University of Illinois Urbana-Champaign"
- "University of Maryland"
- "Harvard University"
- "Nanyang Technological University"
- "University of Illinois Chicago"
- "Meta Monetization AI"
year: 2026
published_at: "2026-05-29T01:04:41Z"
updated_at: "2026-10-04T04:56:17Z"
abstract: |-
  Large language model (LLM) agents increasingly operate within a harness, the scaffolding that determines what enters the executor's context, yet the experience they accumulate across tasks rarely flows back into this harness. Existing approaches include executor fine-tuning and external memory retrieval, but combining task-adaptive retrieval with experience reuse across frozen executors remains challenging. To this end, we introduce ExpHarness, a learnable experience harness that improves frozen and replaceable LLM executors without modifying their parameters. Specifically, ExpHarness distills trajectories into reusable skills and failure lessons within a self-evolving experience graph, and trains a lightweight retrieval copilot that decides, per task, how broadly to explore the graph and how strongly to favor historically useful experiences over merely similar ones. The copilot is optimized with reinforcement learning from a utility-grounded reward combining the with/without-experience score difference and an absolute-performance term; the same reward updates the graph during training. Extensive experiments on ExpSuite, spanning 10 static benchmarks and 2 agentic environments, show that ExpHarness improves over the strongest baseline by 12.1% and 4.5% on static tasks and by 21.4% and 12.7% on agentic tasks with the smaller and larger executors, respectively, while reducing interaction steps by up to 21.6%. Transfer experiments further examine reuse of the learned harness across executors of different scales and reasoning capabilities, with joint graph and copilot transfer performing closest to target-specific training among the evaluated transfer variants.
arxiv_id: "2605.30712"
doi: "10.48550/arXiv.2605.30712"
url: "https://arxiv.org/abs/2605.30712v2"
pdf: "https://arxiv.org/pdf/2605.30712v2"
github:
- "https://github.com/ulab-uiuc/ExpHarness"
research_directions:
- "Natural Language Processing"
- "AI-based Problem Solving and Planning"
research_keywords:
- "Large Language Models"
- "Reasoning"
- "Reinforcement Learning"
- "Self-Evolving Models"
- "LLM agents"
- "experience reuse"
- "transfer learning"
arxiv_categories:
- "cs.CL"
citation_count: 11
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:44:10Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:44:05Z"
nickname: "ExpGraph"
collection_added_at: "2026-09-15"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Converts task histories into a maintained experience graph and learns retrieval from measured gains over no-memory runs,
  while leaving the task executor frozen.
rsi_taxonomy:
  artifact:
  - "Parametric"
  - "Non-parametric"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "Instance result"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
  - "Executable verifier"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
  - "Non-score"
  - "Other"
  frequency:
  - "Trajectory"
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
