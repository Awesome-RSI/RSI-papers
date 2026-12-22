---
title: "EvoGroup: A Self-Evolving Harness for Group Agents in Shared Contexts"
nickname: "EvoGroup"
authors:
- "Xinyi Xu"
- "Xiaoyang Li"
- "Yucheng Feng"
- "Wenqing Chen"
- "Youliang Yuan"
- "Wei Shi"
- "Rongxiang Weng"
- "Zibin Zheng"
institutions:
- "Sun Yat-sen University"
- "Meituan"
- "Longcat Team, Meituan Inc."
year: 2026
published_at: "2026-11-02T19:39:06Z"
updated_at: "2026-12-07T09:39:44Z"
collection_added_at: "2026-11-05"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "With the rise of Group Agent such as Claude Tag, agents increasingly serve as digital workers for long-term team collaboration. These agents operate over shared contexts that continuously accumulate through multi-user interactions. However, existing agent memory systems are mainly designed for individual users and struggle to capture group-level knowledge in shared contexts, including group relationships and collaboratively formed knowledge. Manual memory strategies further limit adaptation to diverse and evolving shared contexts. To this end, we propose \\textbf{EvoGroup (EvoG)}, a self-evolving harness for group agents that starts from a minimal six-tool cold start and adapts through interaction with shared context. EvoG uses confidence and task outcomes to select informative trajectories, while also eliciting self-reflections on uncertainty in low-confidence cases. The analysis agent then examines selected trajectories through adaptive progressive disclosure, followed by bucketed analysis to synthesize high-level findings that guide the evolve agent in revising the Harness. Empirically, pass@1 on held-out split of EverMemBench improves from 71.07\\% to 89.58\\%, surpassing both self-evolving memory and human-designed harnesses, including Claude Code (85.83\\%). To evaluate generalization, we freeze the evolved harness and evaluate it on the unseen GroupMemBench, where, with GPT-5.5, it demonstrates effective generalization and outperforms both memory baselines and human-designed harnesses."
summary: "Evolves a group-chat agent's memory harness from a six-tool cold start: confidence and answer outcomes select trajectories, an analysis agent inspects them on demand and aggregates findings by query type, and an evolve agent revises memory representations, tools, execution checks, and policies."
doi: "10.48550/arXiv.2611.03868"
url: "https://arxiv.org/abs/2611.03868v2"
pdf: "https://arxiv.org/pdf/2611.03868v2"
research_directions:
- "Natural Language Processing"
research_keywords:
- "Self-Evolving Models"
arxiv_categories:
- "cs.CL"
arxiv_id: "2611.03868"
citation_count: 1
citation_source: "Semantic Scholar"
citation_checked_at: "2026-12-11T05:45:54Z"
github:
- "https://github.com/BigggFatttRabittt/EvoGroup"
- "https://github.com/anthropics/claude-code"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "Artifact validation"
  - "Benchmark score"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-score"
  - "Other"
  frequency:
  - "Batch"
  scope:
  - "Specialized"
collection_metadata:
  collection: "awesome-rsi"
  type: "method"
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "semantic_scholar"
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and that budget is used up ($0.0006 remaining; resets at midnight UTC). Use your own key instead: add ?api_key=YOUR_"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

从只有六个基础工具的冷启动出发，演化群聊智能体的记忆 Harness：按置信度和答题结果挑选轨迹，分析智能体按需查看轨迹并按问题类型汇总发现，再由演化智能体修改记忆表示、工具、执行检查和调用策略。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
