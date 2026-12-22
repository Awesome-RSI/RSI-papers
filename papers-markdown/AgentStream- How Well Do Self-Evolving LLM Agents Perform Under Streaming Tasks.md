---
title: "AgentStream: How Well Do Self-Evolving LLM Agents Perform Under Streaming Tasks?"
authors:
- "Dong Yan"
- "Jian Liang"
- "Dapeng Hu"
- "Ran He"
- "Nicholas Jing Yuan"
- "Qi Zhang"
- "Tieniu Tan"
institutions:
- "University of Chinese Academy of Sciences"
- "Microsoft"
- "Institute of Automation, Chinese Academy of Sciences"
- "Nanjing University"
- "School of Artificial Intelligence, University of Chinese Academy of Sciences2 Microsoft"
year: 2026
nickname: "AgentStream"
published_at: "2026-07-31T17:50:08Z"
updated_at: "2026-09-27T07:16:51Z"
collection_added_at: "2026-08-19"
abstract: |-
  Large language model (LLM) agents can self-evolve by continually improving from their own accumulated experience. However, existing studies predominantly adopt independent evaluation. Consequently, the behavior of self-evolving agents in realistic streaming settings, where agents adapt to diverse and complex task streams, remains poorly understood. To address this gap, we introduce AgentStream, a unified framework that evaluates self-evolving agents spanning diverse evolution components by organizing agentic benchmarks into a configurable task stream and instantiating the \texttt{Isolated}, \texttt{Sequential}, and \texttt{Interleaved} streaming scenarios at test time, which progressively vary the scope and domain composition of the stream. Over these scenarios, we combinatorially evaluate five representative self-evolving methods across three frontier foundation models, disentangling how model capability, method architecture, and streaming scenario jointly shape self-evolution. Our results show that self-evolution reliability varies across streaming scenarios, the benefit of self-evolution is gated by model capability and is non-monotonic in model strength, and no single method dominates across models and scenarios. These findings offer concrete guidance for selecting self-evolving methods across models and streaming scenarios. Overall, we advocate that self-evolving agents should be evaluated under realistic task streams rather than isolated single-task settings.
arxiv_id: "2608.00155"
doi: "10.48550/arXiv.2608.00155"
url: "https://arxiv.org/abs/2608.00155v2"
pdf: "https://arxiv.org/pdf/2608.00155v2"
github:
- "https://github.com/microsoft/Sico"
- "https://github.com/BerriAI/litellm"
tags:
- "Self-Evolution"
- "Continual Learning"
research_directions:
- "Artificial Intelligence"
- "Machine Learning"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "AI Agents"
arxiv_categories:
- "cs.AI"
- "cs.LG"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Skill"
  - "Memory"
  mode:
  - "Online"
  - "Random order"
  - "Streaming"
citation_count: 0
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

大语言模型智能体可以通过持续利用自身积累的经验实现自我演化，但现有研究大多采用彼此独立的任务评测，因此我们对真实流式场景中的行为仍缺少了解。AgentStream 把不同智能体基准组织成可配置任务流，并在测试时构造隔离、顺序和交错三种流式场景，逐步改变任务流的范围与领域组成，从而统一评测采用不同演化组件的自我演化智能体。研究组合评测了 5 种代表性自我演化方法和 3 个前沿基础模型，以区分模型能力、方法架构和流式场景对自我演化的共同影响。结果显示，自我演化的可靠性会随流式场景改变；收益受到模型能力限制，但不会随模型变强而单调增长；也没有一种方法能在所有模型和场景上占优。作者据此主张，自我演化智能体应在真实任务流中评测，而不是只看彼此隔离的单任务表现。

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
