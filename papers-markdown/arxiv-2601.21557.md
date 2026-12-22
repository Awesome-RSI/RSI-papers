---
title: "Meta Context Engineering via Agentic Skill Evolution"
nickname: "MCE"
authors:
- "Haoran Ye"
- "Xuning He"
- "Vincent Arak"
- "Haonan Dong"
- "Guojie Song"
institutions:
- "Peking University"
- "State Key Laboratory of General Artificial Intelligence, School of Intelligence Science and Technology, Peking University"
- "School of Electronics Engineering and Computer Science, Peking University"
year: 2026
published_at: "2026-01-29T11:22:02Z"
updated_at: "2026-02-11T05:40:08Z"
collection_added_at: "2026-09-30"
venue: "ICML 2026"
publication_status: "accepted"
abstract: "The operational efficacy of large language models relies heavily on their inference-time context. This has established Context Engineering (CE) as a formal discipline for optimizing these inputs. Current CE methods rely on manually crafted harnesses, such as rigid generation-reflection workflows and predefined context schemas. They impose structural biases and restrict context optimization to a narrow, intuition-bound design space. To address this, we introduce Meta Context Engineering (MCE), a bi-level framework that supersedes static CE heuristics by co-evolving CE skills and context artifacts. In MCE iterations, a meta-level agent refines engineering skills via agentic crossover, a deliberative search over the history of skills, their executions, and evaluations. A base-level agent executes these skills, learns from training rollouts, and optimizes context as flexible files and code. We evaluate MCE across five disparate domains under offline and online settings. MCE demonstrates consistent performance gains, achieving 5.6--53.8% relative improvement over state-of-the-art agentic CE methods (mean of 16.9%), while maintaining superior context adaptability, transferability, and efficiency in both context usage and training."
summary: "A meta-agent combines historical context-engineering skills, while a base agent applies them to revise reusable context files and retrieval code from task feedback; validation selects the best context."
doi: "10.48550/arXiv.2601.21557"
url: "https://arxiv.org/abs/2601.21557v2"
pdf: "https://arxiv.org/pdf/2601.21557v2"
research_directions:
- "Artificial Intelligence"
- "Neural and Evolutionary Computing"
research_keywords:
- "Large Language Models"
- "Meta Context Engineering"
- "Agents"
- "Skill Evolution"
- "Self-Improvement"
arxiv_categories:
- "cs.AI"
- "cs.NE"
arxiv_id: "2601.21557"
github:
- "https://github.com/metaevo-ai/meta-context-engineering"
- "https://github.com/ace-agent/ace"
- "https://github.com/langchain-ai/deep"
- "https://github.com/open-compass/LawBench"
- "https://github.com/anthropics/skills"
- "https://github.com/langchain-ai/deepagents"
- "https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Offline"
  - "Online"
  topology:
  - "Graph"
  - "Sequential"
  selection:
  - "Artifact validation"
  - "Benchmark score"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Benchmark"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
  - "Non-score"
  - "Ground truth"
  - "Other"
  frequency:
  - "Batch"
  - "Trajectory"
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

元智能体参考并组合历史上下文工程 Skill，基础智能体依据任务反馈更新可复用的上下文文件和检索代码，再通过验证集选择表现更好的上下文。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
