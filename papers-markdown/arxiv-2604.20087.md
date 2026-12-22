---
title: "SkillLearnBench: Benchmarking Continual Learning Methods for Agent Skill Generation on Real-World Tasks"
nickname: "SkillLearnBench"
authors:
- "Shanshan Zhong"
- "Yi Lu"
- "Jingjie Ning"
- "Yibing Wan"
- "Lihan Feng"
- "Yuyi Ao"
- "Leonardo F. R. Ribeiro"
- "Markus Dreyer"
- "Sean Ammirati"
- "Chenyan Xiong"
institutions:
- "Carnegie Mellon University"
- "Amazon AGI"
- "Amazon AGI {szhong2, yilu4, jening, yibingwa, elainefe, yuyia}@cs.cmu.edu, {mddreyer, leonribe}@amazon.com"
year: 2026
published_at: "2026-04-22T01:07:37Z"
updated_at: "2026-04-22T01:07:37Z"
collection_added_at: "2026-08-19"
abstract: "Skills have become the de facto way to enable LLM agents to perform complex real-world tasks with customized instructions, workflows, and tools, but how to learn them automatically and effectively remains unclear. We introduce SkillLearnBench, the first benchmark for evaluating continual skill learning methods, comprising 20 verified, skill-dependent tasks across 15 sub-domains derived from a real-world skill taxonomy , evaluated at three levels: skill quality, execution trajectory, and task outcome. Using this benchmark, we evaluate recent continual learning techniques, those leveraging one-shot, self/teacher feedback, and skill creator to generate skills from agent experiences. We find that all continual learning methods improve over the no-skill baseline, yet consistent gains remain elusive: no method leads across all tasks and LLMs, and scaling to stronger LLMs does not reliably help. Continual learning improves tasks with clear, reusable workflows but struggles on open-ended tasks, and using stronger LLM backbones does not consistently produce better skills. Our analysis also revealed that multiple iterations in continual learning facilitate genuine improvement via external feedback, whereas self-feedback alone induces recursive drift. Our data and code are open-source at https://github.com/cxcscmu/SkillLearnBench to enable further studies of automatic skill generation and continual learning techniques."
doi: "10.48550/arXiv.2604.20087"
url: "https://arxiv.org/abs/2604.20087v1"
pdf: "https://arxiv.org/pdf/2604.20087v1"
tags:
- "Skill Learning"
- "Continual Learning"
research_directions:
- "Natural Language Processing"
- "Machine Learning"
research_keywords:
- "Large Language Models"
- "AI Agents"
arxiv_categories:
- "cs.CL"
- "cs.LG"
arxiv_id: "2604.20087"
citation_count: 28
citation_source: "awesome-rsi / Semantic Scholar"
github:
- "https://github.com/cxcscmu/SkillLearnBench"
- "https://github.com/anthropics/skills"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Skill"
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

技能已成为大语言模型智能体借助定制指令、工作流和工具完成复杂现实任务的常见方式，但如何自动、高效地学习技能仍不清楚。SkillLearnBench 是首个持续技能学习评测基准，包含从真实技能分类体系中抽取、经核验且依赖技能的 20 项任务，覆盖 15 个子领域，并从技能质量、执行轨迹和任务结果三个层面评测。作者比较了近期多种持续学习技术，包括通过单次示例、自我反馈、教师反馈和技能创建器从智能体经验中生成技能的方法。所有方法都优于无技能基线，但没有一种方法能在所有任务和模型上领先；换用更强的大语言模型也不一定有帮助。持续学习更适合流程清晰、可复用的任务，在开放式任务上仍较困难。多轮持续学习可以借助外部反馈带来真正改进，而只依赖自我反馈则会导致递归漂移。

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
