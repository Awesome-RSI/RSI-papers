---
title: "COBRA-Skills: Contextual Bandit-Guided Evolution for Agent Skill Optimization"
nickname: "COBRA-Skills"
authors:
- "Pingchen Lu"
- "Xiangyi Wang"
- "Xiang Li"
- "Jie Mao"
- "Zikun Qu"
- "Junfeng Luo"
- "Yao Shu"
- "Bryan Kian Hsiang Low"
- "Zhongxiang Dai"
institutions:
- "The Chinese University of Hong Kong, Shenzhen"
- "Tianjin University"
- "The Hong Kong University of Science and Technology (Guangzhou)"
- "National University of Singapore"
- "Tianjin University 3The Hong Kong University of Science and Technology (Guangzhou)"
year: 2026
published_at: "2026-09-10T15:12:24Z"
updated_at: "2026-09-10T15:12:24Z"
collection_added_at: "2026-09-22"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Large language model (LLM) agents can benefit from reusable skills distilled from prior task experience, yet existing skill optimization methods often rely on costly execution-based evaluation and substantial task data. We introduce \\textbf{COBRA-Skills}, an efficient framework that formulates skill optimization as budgeted sequential optimization over a dynamically evolving candidate space. COBRA-Skills couples contextual-bandit-guided prioritization with evidence-grounded skill evolution, selectively allocating evaluations to promising or informative candidates while continually refining the skill population from execution feedback. Across six heterogeneous agent benchmarks and three target models, COBRA-Skills consistently achieves the strongest average performance among compared methods, while reducing optimization cost by 55--58\\% relative to SkillOpt and using only 50 unique optimization examples per benchmark. Further analyses show that COBRA-Skills remains robust to changes in the agent harness and performs effectively when the target model itself is used for skill generation and refinement."
summary: "Uses a contextual bandit to allocate skill evaluations, then evolves a population through pruning, mutation, and crossover using observed task rewards."
doi: "10.48550/arXiv.2609.11682"
url: "https://arxiv.org/abs/2609.11682v1"
pdf: "https://arxiv.org/pdf/2609.11682v1"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Large Language Models"
arxiv_categories:
- "cs.AI"
arxiv_id: "2609.11682"
github:
- "https://github.com/Jerry-LuP/COBRA-Skills"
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
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
  - "LLM feedback"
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
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and that budget is used up ($0.0006 remaining; resets at midnight UTC). Use your own key instead: add ?api_key=YOUR_"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

用上下文 Bandit 分配 Skill 的评测预算，再依据实际任务奖励进行筛选、变异和交叉组合，持续优化 Skill 候选群体。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
