---
title: "Memp: Exploring Agent Procedural Memory"
nickname: "Memp"
authors:
- "Runnan Fang"
- "Yuan Liang"
- "Xiaobin Wang"
- "Jialong Wu"
- "Shuofei Qiao"
- "Pengjun Xie"
- "Fei Huang"
- "Huajun Chen"
- "Ningyu Zhang"
institutions:
- "Zhejiang University"
- "Alibaba Group"
- "State Key Laboratory for Novel Software Technology, Nanjing University"
year: 2025
published_at: "2025-08-08T16:20:56Z"
updated_at: "2026-04-15T17:21:59Z"
collection_added_at: "2026-08-31"
venue: "Findings of ACL 2026"
publication_status: "accepted"
abstract: "Large Language Models (LLMs) based agents excel at diverse tasks, yet they suffer from brittle procedural memory that is manually engineered or entangled in static parameters. In this work, we investigate strategies to endow agents with a learnable, updatable, and lifelong procedural memory. We propose Memp that distills past agent trajectories into both fine-grained, step-by-step instructions and higher-level, script-like abstractions, and explore the impact of different strategies for Build, Retrieval, and Update of procedural memory. Coupled with a dynamic regimen that continuously updates, corrects, and deprecates its contents, this repository evolves in lockstep with new experience. Empirical evaluation on TravelPlanner and ALFWorld shows that as the memory repository is refined, agents achieve steadily higher success rates and greater efficiency on analogous tasks. Moreover, procedural memory built from a stronger model retains its value: migrating the procedural memory to a weaker model can also yield substantial performance gains. Code is available at https://github.com/zjunlp/MemP."
summary: "Distills trajectories into step-level instructions and script-like procedures, then continuously adds, corrects, and deprecates entries as experience accumulates."
doi: "10.48550/arXiv.2508.06433"
url: "https://arxiv.org/abs/2508.06433v4"
pdf: "https://arxiv.org/pdf/2508.06433v4"
research_directions:
- "Natural Language Processing"
- "Artificial Intelligence"
- "Machine Learning"
- "Multiagent Systems"
research_keywords:
- "Large Language Models"
arxiv_categories:
- "cs.CL"
- "cs.AI"
- "cs.LG"
- "cs.MA"
arxiv_id: "2508.06433"
github:
- "https://github.com/zjunlp/MemP"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Offline → Online"
  topology:
  - "Sequential"
  selection:
  - "Instance result"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
  feedback:
  - "Non-score"
  - "Other"
  frequency:
  - "Trajectory"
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

把历史轨迹蒸馏为细粒度步骤说明和脚本式流程，并随着经验积累持续新增、纠错和淘汰程序记忆。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
