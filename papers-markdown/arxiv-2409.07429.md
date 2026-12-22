---
title: "Agent Workflow Memory"
nickname: "AWM"
authors:
- "Zora Zhiruo Wang"
- "Jiayuan Mao"
- "Daniel Fried"
- "Graham Neubig"
institutions:
- "Carnegie Mellon University"
- "Massachusetts Institute of Technology"
year: 2024
published_at: "2024-09-11T17:21:00Z"
updated_at: "2024-09-11T17:21:00Z"
collection_added_at: "2026-08-31"
venue: "ICML 2025"
publication_status: "accepted"
abstract: "Despite the potential of language model-based agents to solve real-world tasks such as web navigation, current methods still struggle with long-horizon tasks with complex action trajectories. In contrast, humans can flexibly solve complex tasks by learning reusable task workflows from past experiences and using them to guide future actions. To build agents that can similarly benefit from this process, we introduce Agent Workflow Memory (AWM), a method for inducing commonly reused routines, i.e., workflows, and selectively providing workflows to the agent to guide subsequent generations. AWM flexibly applies to both offline and online scenarios, where agents induce workflows from training examples beforehand or from test queries on the fly. We experiment on two major web navigation benchmarks -- Mind2Web and WebArena -- that collectively cover 1000+ tasks from 200+ domains across travel, shopping, and social media, among others. AWM substantially improves the baseline results by 24.6% and 51.1% relative success rate on Mind2Web and WebArena while reducing the number of steps taken to solve WebArena tasks successfully. Furthermore, online AWM robustly generalizes in cross-task, website, and domain evaluations, surpassing baselines from 8.9 to 14.0 absolute points as train-test task distribution gaps widen."
summary: "Induces reusable workflows from demonstrations or the agent's own completed web trajectories and retrieves them to guide later tasks."
doi: "10.1145/3571234"
url: "https://arxiv.org/abs/2409.07429v1"
pdf: "https://arxiv.org/pdf/2409.07429v1"
research_directions:
- "Natural Language Processing"
arxiv_categories:
- "cs.CL"
arxiv_id: "2409.07429"
github:
- "https://github.com/zorazrw/agent-workflow-memory"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Memory"
  - "Skill"
  mode:
  - "Online"
  - "Offline"
  - "Offline → Online"
  topology:
  - "Sequential"
  selection:
  - "No validation"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
  feedback:
  - "Non-score"
  - "Ground truth"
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

从示范轨迹或智能体已经完成的网页任务中提炼可复用工作流，并在后续任务中检索这些流程来指导行动。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
