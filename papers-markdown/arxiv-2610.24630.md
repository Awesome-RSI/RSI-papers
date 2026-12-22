---
title: "Selm: Self-Evolving Library Management for Multi-Skill Agent Optimization"
nickname: "Selm"
authors:
- "Mengxi Hu"
- "Yuxuan Hu"
- "Jinbo Su"
- "Ke Wang"
- "Honghao Shi"
- "Wenli Wu"
- "Cuiping Li"
- "Hong Chen"
- "Jing Zhang"
institutions:
- "Renmin University of China"
- "Beijing Academy of Artificial Intelligence"
- "School of Information, Renmin University of China, Beijing, China"
- "Key Laboratory of Data Engineering and Knowledge Engineering, Beijing, China"
- "Engineering Research Center of Database and Business Intelligence, Beijing, China"
- "Beijing Key Laboratory of Intelligent Database Systems and Applications, Beijing, China"
- "Beijing Academy of Artificial Intelligence, Beijing, China"
year: 2026
published_at: "2026-10-17T11:07:02Z"
updated_at: "2026-10-17T11:07:02Z"
collection_added_at: "2026-11-08"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Large language model (LLM) agents increasingly use skills as a lightweight way to acquire task-specific knowledge. Recent work enables skills to evolve from task trajectories. However, these methods often lack systematic management of evolved skills, making it difficult for agents to reuse and accumulate skills across domains, thus limiting performance on subsequent tasks.To reliably accumulate, reuse, and maintain useful skills across tasks, we present SELM (Self-Evolving Library Management), a framework that formulates skill evolution as library-level management. SELM jointly manages skill retrieval, updating, and lifecycle by maintaining skill confidence and utility signals. It introduces utility-aware retrieval to select useful skills, a Map-Reduce framework to generate targeted updates from task-specific experience, and lifecycle controls to retain or remove skills based on their effectiveness. These mechanisms enable the skill library to continuously accumulate useful experience while preserving and pruning skills across tasks, improving agent performance on complex tasks across diverse domains. We evaluate SELM on four agent benchmarks covering diverse tasks and execution environments, and SELM consistently outperforms in most settings."
summary: "Manages a frozen agent's skill library with per-skill utility and confidence: skills are retrieved by relevance and past utility, an optimizer analyzes trajectories per task category and writes add, edit, vote, and delete operations, a candidate library is kept only if its selection-split score improves, and low-utility or low-confidence skills are retired."
doi: "10.48550/arXiv.2610.24630"
url: "https://arxiv.org/abs/2610.24630v1"
pdf: "https://arxiv.org/pdf/2610.24630v1"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
arxiv_categories:
- "cs.AI"
arxiv_id: "2610.24630"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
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
  - "Executable verifier"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
  - "Non-score"
  - "Other"
  frequency:
  - "Batch"
  scope:
  - "General"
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

为冻结智能体的技能库记录每个技能的效用和置信度：按相关性和历史效用检索技能，优化器按任务类别分析轨迹，写出新增、编辑、投票和删除操作；候选技能库只有在选择集得分提高时才会保留，效用或置信度过低的技能会被淘汰。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
