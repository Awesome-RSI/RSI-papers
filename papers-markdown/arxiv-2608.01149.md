---
title: "PATH-Bench: Path-Dependent Evaluation of Lifelong Agents"
nickname: "PATH-Bench"
authors:
- "Xidong Yang"
- "Xingyi Zhang"
- "Wenhao Li"
- "Wenyan Liu"
- "Junjie Sheng"
- "Yun Hua"
- "Wei Yin"
- "Tao Fang"
- "Chuyun Shen"
- "Xiangfeng Wang"
institutions:
- "East China Normal University"
- "Tongji University"
- "Ant Group"
- "Independent Researcher"
- "Shanghai Jiao Tong University"
- "Bank of Communications"
- "Shanghai University of International Business and Economics"
- "Shenzhen Loop Area Institute"
year: 2026
published_at: "2026-08-02T11:00:04Z"
updated_at: "2026-11-21T03:50:58Z"
collection_added_at: "2026-08-19"
abstract: "Lifelong LLM agents increasingly adapt through external learning states that store past interactions as retrievable memories or reusable skills, yet existing benchmarks rarely account for how the path of accumulated experience shapes what agents transfer and retain. In this work, we establish PATH-Bench, a benchmark for path-dependent evaluation of lifelong agents. PATH-Bench estimates directed task relationships via multi-model in-context learning, constructs probe-centered sequences with controlled helpful and interfering histories, and repeatedly evaluates probe tasks to measure average performance, forward transfer, backward transfer, and forgetting. We evaluate eight representative agents on single-turn code generation and multi-turn tool-use tasks under positive- and negative-dominant histories. Benchmark results show that experience utility depends jointly on how experience is represented and on the task's interaction structure, that strong transfer does not ensure retention, and that later experience can reshape gains acquired earlier in the learning path. Based on these findings, we propose Selective Experience Use (SEU), an agent harness that regulates how path-accumulated experience influences each new task, admitting helpful items while filtering out potential interference. SEU consistently reduces forgetting while improving forward transfer in the majority of settings. The PATH-Bench provides both a controlled evaluation framework and actionable guidance for designing more selective and robust lifelong agents. The benchmark data and evaluation code are available at https://github.com/Xidong-Yang/Pathbench."
doi: "10.48550/arXiv.2608.01149"
url: "https://arxiv.org/abs/2608.01149v2"
pdf: "https://arxiv.org/pdf/2608.01149v2"
tags:
- "Continual Learning"
- "Self-Evolution"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Large Language Models"
- "AI Agents"
arxiv_categories:
- "cs.AI"
arxiv_id: "2608.01149"
citation_count: 0
citation_source: "awesome-rsi / Semantic Scholar"
github:
- "https://github.com/Xidong-Yang/Pathbench"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Skill"
  - "Memory"
  mode:
  - "Online"
  - "Streaming"
collection_metadata:
  collection: "awesome-rsi"
  type: "benchmark"
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and that budget is used up ($0.0006 remaining; resets at midnight UTC). Use your own key instead: add ?api_key=YOUR_"
---

## 摘要

终身学习智能体越来越依赖外部学习状态，将过去交互保存为可检索记忆或可复用技能，但现有基准很少考虑经验积累路径会如何影响迁移与保留。PATH-Bench 用于评测终身智能体的路径依赖性：它通过多模型上下文学习估计有方向的任务关系，构造以探测任务为中心、包含可控有益历史和干扰历史的任务序列，并反复评测探测任务，以衡量平均表现、前向迁移、后向迁移和遗忘。研究在单轮代码生成和多轮工具使用任务上评测 8 种代表性智能体，并分别设置以正向或负向经验为主的历史。结果表明，经验价值同时取决于经验表示方式与任务的交互结构；迁移能力强并不意味着能够长期保留；学习路径中后出现的经验还可能重塑先前获得的增益。基于这些发现，作者提出选择性经验使用（SEU）Harness，根据新任务筛入有帮助的经验、过滤潜在干扰。SEU 在大多数设置中既减少遗忘，也改善前向迁移。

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
