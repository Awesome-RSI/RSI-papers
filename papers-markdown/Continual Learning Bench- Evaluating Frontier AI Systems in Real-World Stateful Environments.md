---
title: "Continual Learning Bench: Evaluating Frontier AI Systems in Real-World Stateful Environments"
authors:
- "Parth Asawa"
- "Christopher M. Glaze"
- "Gabriel Orlanski"
- "Ramya Ramakrishnan"
- "Benji Xu"
- "Asim Biswal"
- "Vincent Sunn Chen"
- "Frederic Sala"
- "Matei Zaharia"
- "Joseph E. Gonzalez"
institutions:
- "University of California, Berkeley"
- "Snorkel AI"
- "University of Wisconsin–Madison"
year: 2026
nickname: "CL-Bench"
published_at: "2026-06-04T03:43:28Z"
updated_at: "2026-06-04T03:43:28Z"
collection_added_at: "2026-08-19"
abstract: |-
  Continual learning, the ability of AI systems to improve through sequential experience, has attracted substantial interest, but no high-quality benchmark exists to evaluate it. We introduce Continual Learning Bench (CL-Bench), the first difficult, expert-validated benchmark designed to measure whether LLM-based systems genuinely improve with experience. CL-Bench spans six diverse domains (software engineering, signal processing, disease outbreak forecasting, database querying, strategic game-playing, and demand forecasting), each validated by domain experts and designed so that tasks share a learnable latent structure (codebase layout, disease outbreak dynamics, opponent strategies) that a stateful system can discover online but a stateless one cannot. We evaluate frontier models across several agent architectures, from naive in-context learning (ICL) to dedicated memory systems, introducing a gain metric to isolate learning from prior capabilities. We find that these systems leave headroom for improved continual learning: agents frequently overfit to immediate observations or fail to reuse knowledge across instances, and dedicated memory systems do not fix this -- in fact, naive ICL outperforms systems dedicated to memory management. CL-Bench is the first benchmark to evaluate continual learning across diverse real-world domains with expert-validated tasks and isolate online learning from underlying model capability, showing a need for better continual learning systems.
arxiv_id: "2606.05661"
doi: "10.48550/arXiv.2606.05661"
url: "https://arxiv.org/abs/2606.05661v1"
pdf: "https://arxiv.org/pdf/2606.05661v1"
tags:
- "Continual Learning"
- "Self-Evolution"
research_directions:
- "Artificial Intelligence"
- "Natural Language Processing"
research_keywords:
- "Large Language Models"
arxiv_categories:
- "cs.AI"
- "cs.CL"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
  - "Other artifact"
  mode:
  - "Online"
  - "Streaming"
citation_count: 3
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

持续学习是 AI 系统通过连续经验不断改进的能力，但此前缺少高质量基准。Continual Learning Bench（CL-Bench）是首个由专家验证、专门检验大语言模型系统能否真正从经验中改进的高难度基准。它覆盖软件工程、信号处理、疫情预测、数据库查询、策略游戏和需求预测六个领域。每个领域都由专家验证，任务之间共享可学习的潜在结构，例如代码库布局、疫情传播规律或对手策略；有状态系统可以在线发现这些结构，而无状态系统不能。研究评测了从简单上下文学习到专用记忆系统的多种前沿模型与智能体架构，并提出增益指标以分离学习效果和模型原有能力。结果显示，现有系统仍有很大提升空间：智能体经常对眼前观察过拟合，或无法跨实例复用知识；专门的记忆系统也没有解决问题，甚至不如简单的上下文学习。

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
