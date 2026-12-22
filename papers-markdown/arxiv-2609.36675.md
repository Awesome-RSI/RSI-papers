---
title: "Gödel Forest: Balancing Search Depth and Breadth for Data-Centric Recursive Self-Improvement"
nickname: "Gödel Forest"
authors:
- "Ziqi Zhao"
- "Fanqing Meng"
- "Haocheng Lu"
- "Lingxiao Du"
- "Qiguang Chen"
- "Mengkang Hu"
- "Xiao-Ming Wu"
institutions:
- "Evolvent AI"
- "The Hong Kong Polytechnic University"
- "National University of Singapore"
- "Columbia University"
- "Evolvent AI 2The Hong Kong Polytechnic University"
- "National University of Singapore 4Columbia University ∗Project leader. †Corresponding authors. /gtbhttps://github.com/evolvent-ai/Godel-Forest/g♀bersibench.co"
year: 2026
published_at: "2026-09-29T04:14:48Z"
updated_at: "2026-10-13T03:00:01Z"
collection_added_at: "2026-10-12"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Recursive self-improvement (RSI) aims to achieve compounding gains by having models improve themselves. While most existing RSI systems optimize external agent harnesses or prompts around a frozen base model, data-centric RSI directly updates the model's own parameters by training on agent-generated data. However, because validating data strategies requires expensive model training, existing methods face a fundamental dilemma: a single agent gets trapped in narrow directions and lacks exploration breadth, while naive parallel search or heavy trace sharing sacrifices long-horizon search depth. To address this challenge, we introduce G\"odel Forest, a multi-agent framework that organizes recursive self-improvement as an ensemble of co-evolving search trees. In G\"odel Forest, each agent autonomously grows a persistent tree, deepening, branching, or pruning data strategies based on model feedback to secure depth, while parallel trees explore distinct regions of the data space to expand breadth. Crucially, rather than leaving trees isolated or flooding them with heavy execution logs, a dynamically co-evolving memory connects the forest: agents continuously distill their successes and failures into compact procedural lessons anchored to a global leaderboard. Through this forest ecosystem, a dead-end in one tree instantly warns the whole forest against unpromising paths, while an empirical breakthrough quickly seeds new exploration branches in neighboring trees. Evaluated on RSIBench-Data across six diverse domains, G\"odel Forest outperforms the single-agent baseline by an average of 10.70% while reducing wall-clock time on five tasks. Ablations confirm that co-evolving shared memory yields a +7.00% gain over independent parallel search, demonstrating that collective distillation is key to scalable self-improvement. The code is available at https://github.com/evolvent-ai/Godel-Forest."
summary: "Connects parallel searches for training-data strategies through shared lessons, using candidate models' scores and failure diagnostics to guide new LoRA training runs from the same initial model."
doi: "10.48550/arXiv.2609.36675"
url: "https://arxiv.org/abs/2609.36675v2"
pdf: "https://arxiv.org/pdf/2609.36675v2"
research_directions:
- "Natural Language Processing"
research_keywords:
- "Self-Evolving Models"
- "Multi-Agent Systems"
- "Parameter-Efficient Fine-Tuning"
arxiv_categories:
- "cs.CL"
arxiv_id: "2609.36675"
github:
- "https://github.com/evolvent-ai/Godel-Forest"
- "https://github.com/anthropics/claude-code"
- "https://github.com/openai/codex"
rsi_taxonomy:
  artifact:
  - "Parametric"
  mode:
  - "Offline"
  topology:
  - "Graph"
  selection:
  - "Benchmark score"
  updater:
  - "Teacher"
  source:
  - "Benchmark"
  - "Environment"
  - "Executable verifier"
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

通过共享经验连接多棵训练数据策略搜索树，依据候选模型的得分和失败诊断改进后续方案，每个候选均从同一初始模型进行 LoRA 训练。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
