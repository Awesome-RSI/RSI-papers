---
title: "Evo-Bench: Can Language Models Improve Agent Harness?"
nickname: "Evo-Bench"
authors:
- "Lisheng Huang"
- "Chen Yang"
- "Hao Zhou"
- "Huatong Song"
- "Zongchao Chen"
- "Ran Le"
- "Yang Song"
- "Wayne Xin Zhao"
- "Tao Zhang"
institutions:
- "Renmin University of China"
- "BOSS Zhipin"
- "Gaoling School of Artificial Intelligence, Renmin University of China"
- "BOSS Zhipin, Beijing, China"
year: 2026
published_at: "2026-08-10T03:49:28Z"
updated_at: "2026-08-11T02:53:55Z"
collection_added_at: "2026-08-19"
abstract: "Large Language Models (LLMs) have driven rapid progress in autonomous agents, yet standard evaluations remain confined to static task solving. An emerging frontier is harness evolution---the agent's capacity to autonomously optimize its own operating harness. However, systematically benchmarking this capability remains challenging, as existing evaluations fail to isolate harness improvements from base model strength, prevent task-specific overfitting, or capture long-horizon iterative research. To address these challenges, we introduce Evo-Bench, the first benchmark designed to evaluate models' intrinsic harness-evolving capabilities across Search, Office, and General agent domains. To rigorously isolate this capability, Evo-Bench employs a novel harness-guided construction framework: it leverages auxiliary-task evolution to identify tasks genuinely sensitive to framework improvements, followed by sensitivity-aware stratified splitting to ensure robust cross-suite generalization. Extensive evaluations across nine frontier and open-weight models reveal that top models achieve massive absolute gains reaching 16.6 points, closely approaching state-of-the-art human-engineered baselines. Crucially, while autonomous evolution outpeforms artificial harness in General tasks and excels in Search tasks, it struggles in Office tasks that demand highly specific processing workflows. Furthermore, our analysis exposes critical temporal anomalies like early saturation, while demonstrating that the synthesized harnesses act as highly transferable reasoning structures, consistently boosting diverse policy models."
doi: "10.48550/arXiv.2608.09096"
url: "https://arxiv.org/abs/2608.09096v2"
pdf: "https://arxiv.org/pdf/2608.09096v2"
tags:
- "Harness Optimization"
- "Self-Evolution"
research_directions:
- "Natural Language Processing"
research_keywords:
- "Large Language Models"
- "Reasoning"
arxiv_categories:
- "cs.CL"
arxiv_id: "2608.09096"
citation_count: 0
citation_source: "awesome-rsi / Semantic Scholar"
github:
- "https://github.com/MiroMindAI/MiroRL"
- "https://github.com/RUCAIBox/Evo-Bench"
- "https://github.com/ArtificialAnalysis/Stirrup"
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
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and that budget is used up ($0.0006 remaining; resets at midnight UTC). Use your own key instead: add ?api_key=YOUR_"
---

## 摘要

大语言模型推动了自主智能体的快速发展，但传统评测仍局限于静态任务求解。一个新方向是 Harness 演化，即智能体自主优化自身运行框架的能力。现有评测很难将 Harness 改进与基础模型能力区分开，也难以避免针对特定任务过拟合，或覆盖长程迭代研究。为此，本文提出 Evo-Bench，这是首个跨搜索、办公和通用智能体领域评测模型内在 Harness 演化能力的基准。它采用 Harness 引导的构建框架：先通过辅助任务演化找出真正对框架改进敏感的任务，再按敏感度分层划分数据，以检验跨任务集泛化。对 9 个前沿及开放权重模型的实验显示，最强模型可取得最高 16.6 分的绝对增益，接近人工设计 Harness 的当前最佳基线。自主演化在通用任务上优于人工 Harness，在搜索任务上也表现突出，但在需要特定处理流程的办公任务上仍较困难。研究还发现了过早饱和等时间异常，同时表明演化得到的 Harness 能成为可迁移的推理结构，为不同策略模型带来稳定提升。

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
