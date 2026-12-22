---
title: "Agent^2 RL-Bench: Can LLM Agents Engineer Agentic RL Post-Training?"
authors:
- "Wanyi Chen"
- "Xiao Yang"
- "Xu Yang"
- "Tianming Sha"
- "Qizheng Li"
- "Zhuo Wang"
- "Bowen Xian"
- "Fang Kong"
- "Weiqing Liu"
- "Jiang Bian"
institutions:
- "Soochow University"
- "Microsoft Research Asia"
- "Peking University"
- "Stony Brook University"
- "University of Chicago"
- "The University of Chicago"
- "School of Computer Science and Technology, Soochow University"
- "Jiangsu Key Lab of Language Computing, Suzhou 215123, China"
year: 2026
nickname: "Agent² RL-Bench"
published_at: "2026-04-12T09:35:27Z"
updated_at: "2026-11-19T15:29:28Z"
collection_added_at: "2026-08-19"
abstract: |-
  We introduce Agent^2 RL-Bench, a compact diagnostic benchmark for evaluating agentic RL post-training, which tests whether LLM agents can autonomously design, implement, debug, and execute post-training pipelines that improve foundation models. RL post-training increasingly drives model alignment and specialization, yet existing benchmarks are largely static, rewarding supervised fine-tuning or script generation without assessing an agent's ability to close an interactive RL loop. Agent^2 RL-Bench provides a unified agent-facing interface: each run starts from an isolated workspace containing a base model, task data, instructions, and a grading API, and agents must iterate within a fixed budget by training models and submitting artifacts for evaluation. The benchmark spans six tasks across three levels, from static rule-based training to judge-based optimization and closed-loop online RL with trajectory collection. Two diagnostic skills, namely runtime recording and post-hoc summarization, enable structured analysis of agent behavior, facilitating smooth and effective iteration of the benchmark's evaluation framework. Across five agent systems and six driver LLMs, agents show intelligent behavior but clear limitations: one RL-oriented run improves ALFWorld from 4.85 to 93.28 via SFT warm-up and GRPO with online rollouts, yet DeepSearchQA remains difficult, most successful routes rely on supervised pipelines, and interactive outcomes show large differences across agent stacks. Overall, Agent2 RL-Bench shows that current agents can sometimes engineer online RL, but stable agent-driven RL post-training remains rare under fixed budgets. It also demonstrates that our benchmark provides a strong and effective evaluation framework for future research in this direction. Code is available at https://github.com/microsoft/RD-Agent.
arxiv_id: "2604.10547"
doi: "10.48550/arXiv.2604.10547"
url: "https://arxiv.org/abs/2604.10547v3"
pdf: "https://arxiv.org/pdf/2604.10547v3"
github:
- "https://github.com/microsoft/RD-Agent"
tags:
- "Post-Training & RL"
- "Research Automation"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Large Language Models"
- "Reinforcement Learning"
- "AI Agents"
- "AI Safety"
arxiv_categories:
- "cs.AI"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Other artifact"
  mode:
  - "Online"
  - "Repeated / iterative"
citation_count: 1
citation_source: "awesome-rsi / Semantic Scholar"
collection_metadata:
  collection: "awesome-rsi"
  type: "benchmark"
  repository: "https://github.com/Awesome-RSI/awesome-rsi"
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T10:58:18Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
---

## 摘要

Agent² RL-Bench 是一个紧凑的诊断基准，用于评测智能体驱动的强化学习后训练：大语言模型智能体能否自主设计、实现、调试并执行后训练流水线，从而改进基础模型。现有基准大多是静态的，只奖励监督微调或脚本生成，无法判断智能体能否闭合交互式强化学习循环。每次运行都从隔离工作区开始，工作区中包含基础模型、任务数据、说明和评分 API；智能体必须在固定预算内迭代训练模型，并提交产物评测。基准覆盖三个层级的六项任务，从静态规则训练延伸到基于评审模型的优化，以及带轨迹采集的在线闭环强化学习。对 5 种智能体系统和 6 个驱动模型的评测表明，智能体已能表现出一定研究能力，但限制仍然明显：有一次面向强化学习的运行通过 SFT 热身和带在线 rollout 的 GRPO，将 ALFWorld 从 4.85 提升到 93.28；但 DeepSearchQA 依然困难，多数成功路线依赖监督训练，不同智能体技术栈的单次结果差异也很大。稳定的智能体自主强化学习后训练仍很少见。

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
