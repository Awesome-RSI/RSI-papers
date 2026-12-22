---
title: "HarnessOpt-Bench: Evaluating LLMs at Harness Optimization"
authors:
- "Varun Ursekar"
- "Apaar Shanker"
- "Yash Maurya"
- "Shehab Yasser"
- "Vijay S. Kalmath"
- "Veronica Chatrath"
- "Yuan Xue"
year: 2026
published_at: "2026-08-06T17:21:05Z"
updated_at: "2026-11-30T19:53:45Z"
abstract: |-
  As LLMs are increasingly deployed within agentic systems, their capabilities depend not only on the model weights but also on the harness: the prompts, tools, control flow, memory, and orchestration code surrounding them. This makes automated harness optimization, the improvement of a harness by an AI system, both a route to better AI systems and a demanding capability in its own right. We introduce HarnessOpt-Bench, a benchmark for end-to-end harness optimization under expensive and stochastic evaluation. HarnessOpt-Bench provides a sandboxed environment in which an optimizer, an LLM in a coding harness, iteratively edits and evaluates a target agent's harness within a fixed budget, then submits a final candidate that is scored by normalized gain over the baseline on a held-out test partition. We evaluate 5 frontier LLMs as optimizers under two shared and their native coding harnesses across 4 downstream tasks, with 3 runs per condition. Of the 10 model pairs, 7 differ clearly, and these differences hold when the final candidates are run with two unseen target models. Native coding harnesses give no consistent advantage. Gains depend on the task and on the starting harness's strength. These results establish harness optimization as measurable and discriminative, with space for improvement. Code is available at https://github.com/scaleapi/vero/tree/main.
arxiv_id: "2608.06301"
doi: "10.48550/arXiv.2608.06301"
url: "https://arxiv.org/abs/2608.06301v2"
pdf: "https://arxiv.org/pdf/2608.06301v2"
github:
- "https://github.com/scaleapi/vero"
research_directions:
- "Artificial Intelligence"
- "Natural Language Processing"
- "Machine Learning"
- "Software Engineering Research"
research_keywords:
- "Large Language Models"
- "agentic systems"
- "benchmark"
- "LLM agents"
- "tool orchestration"
- "iterative optimization"
- "prompt engineering"
arxiv_categories:
- "cs.AI"
- "cs.CL"
- "cs.LG"
citation_count: 24
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:47:24Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:47:19Z"
warnings:
- "未识别到机构；该论文可能未使用编号机构格式，且外部数据库无机构数据"
nickname: "HarnessOpt-Bench"
institutions:
- "Scale AI"
collection_added_at: "2026-08-19"
tags:
- "Harness Optimization"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  mode:
  - "Offline"
collection_metadata:
  collection: "awesome-rsi"
  type: "benchmark"
---

## 摘要

随着大语言模型越来越多地部署在智能体系统中，能力不仅取决于模型权重，也取决于围绕模型的 Harness，包括提示词、工具、控制流、记忆和编排代码。自动化 Harness 优化指 AI 系统在评测引导下迭代改进 Harness，它既是提升 AI 系统的重要路径，也是对 AI 自身能力的严格考验。HarnessOpt-Bench 为高成本且具有随机性的端到端 Harness 优化提供统一评测协议。优化器由大语言模型与编码 Harness 组成，它会获得目标智能体的初始 Harness、带评分的评测反馈和固定评测预算，并通过编辑 Harness 提交最终候选版本。最终得分取决于候选方案相对初始版本在不可访问的留出测试集上取得的归一化增益。可信执行环境负责隔离评测边界、计量资源消耗，并保存候选版本以供审计。研究在 4 个下游任务上，以共享编码 Harness 和模型原生 Harness 两种设置评测了 5 个前沿模型，共完成 111 次有效运行。结果表明，优化器模型之间的差异大于其所使用的编码 Harness；原生 Harness 并不总是更强；不同任务和初始条件下的增益差异显著。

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
