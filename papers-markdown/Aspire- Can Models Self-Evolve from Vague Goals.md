---
title: "Aspire: Can Models Self-Evolve from Vague Goals?"
authors:
- "Yuhao Wu"
- "Jingyuan Zhang"
- "Jiajun Shi"
- "Yuxuan Zhang"
- "Xinping Lei"
- "Junting Zhou"
- "Zexuan Wang"
- "Yuchen Wu"
- "Huan Zhou"
- "Duo Wang"
- "Yinzhu Piao"
- "Yongchang Peng"
- "Yunfeng Shi"
- "Jin Chen"
- "Zuo Wang"
- "Jinkai Liu"
- "Jiaheng Liu"
- "Wenxuan Zhang"
- "Shen Yan"
- "Wenhao Huang"
- "Ge Zhang"
institutions:
- "ByteDance Seed"
- "Singapore University of Technology and Design"
- "M-A-P"
- "TokenWave.AI Full author list in Contributions"
year: 2026
published_at: "2026-08-31T17:14:59Z"
updated_at: "2026-08-31T17:14:59Z"
abstract: |-
  Many important forms of human learning begin with a vague goal, such as "become a better physicist" or "improve at research." Learners must interpret the goal, identify capability gaps, decide how to learn, and determine whether they have actually improved. In contrast, existing work on LLM self-evolution typically begins with tasks and evaluation metrics specified by humans, reducing self-evolution to optimizing an explicit objective rather than deciding what and how to learn. We introduce ASPIRE, a benchmark for vague-goal-driven self-evolution. ASPIRE provides only a natural-language capability goal while downstream evaluation tasks remain hidden. The agent must operationalize the goal by choosing data and update methods, constructing training and validation signals, and deciding when to evaluate. ASPIRE supports both model-weight and agent-harness evolution in a unified interactive environment and evaluates the resulting systems on a hidden, expert-authored set of 520 items spanning six goals. Our experiments show that vague goals redirect search effort toward goal interpretation. Current agents routinely complete training and harness-editing loops, but weight-level gains remain sparse and unstable, and the strongest evolved harness remains below the engineered Qwen-Agent reference. Agents often train on mismatched data and trust narrow self-evaluations, so local gains fail to transfer to hidden evaluation and continued search and training can erase earlier improvements.
arxiv_id: "2608.31111"
doi: "10.48550/arXiv.2608.31111"
url: "https://arxiv.org/abs/2608.31111v1"
pdf: "https://arxiv.org/pdf/2608.31111v1"
research_directions:
- "Natural Language Processing"
research_keywords:
- "Large Language Models"
arxiv_categories:
- "cs.CL"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:49:10Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "Aspire"
collection_added_at: "2026-09-22"
tags:
- "Self-Evolution"
- "Harness Optimization"
- "Research Automation"
rsi_taxonomy:
  artifact:
  - "Parametric"
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Memory"
  mode:
  - "Online"
  - "Repeated / iterative"
  - "Offline"
citation_count: 1
citation_source: "awesome-rsi / Semantic Scholar"
collection_metadata:
  collection: "awesome-rsi"
  type: "benchmark"
---

## 摘要

摘要概述：Aspire 评测智能体能否把模糊的能力目标转化为自行选择的数据、学习目标、验证流程以及模型或 Harness 更新。核心隐藏评测集包含专家编写的 520 个条目，覆盖六类目标。参数进化与 Harness 进化分别评测，每轮内部负责决策的模型保持不变。最终提交模式在提交前不返回评测分数；自适应反馈模式允许有限次数查询总体得分，但不暴露题目、标准答案和单题结果。基准记录候选版本关系与资源开销，并区分评测得分最高的候选和按预设规则最终保留的产物。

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
