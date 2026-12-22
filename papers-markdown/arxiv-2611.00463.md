---
title: "Exo: An Architecture for Self-Improving Systems at Runtime"
nickname: "Exo"
authors:
- "Alexander Krentsel"
- "Sylvia Ratnasamy"
- "Ion Stoica"
- "Martin Casado"
- "Ankur Goyal"
institutions:
- "University of California, Berkeley"
- "Andreessen Horowitz"
- "Braintrust"
- "University of California, Berkeley 2Andreessen Horowitz 3Braintrust"
year: 2026
published_at: "2026-10-30T23:31:22Z"
updated_at: "2026-10-30T23:31:22Z"
collection_added_at: "2026-11-05"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Agent harnesses govern how language models act in an environment; designing their policies by hand is difficult, while automated techniques require representative datasets and costly executions. We present Exo, an agent runtime architecture for safe learning during ongoing work that collapses the optimization loop into task execution, allowing agents to revise both their harness and their strategies for further improvement. A minimal protected mechanism layer preserves execution history and governs policy activation while the harness evolves through inspectable code changes. On long-running objectives in an open-world game, Exo reduces model cost by 12-53% relative to Codex and Pi in standalone runs and 45-82% in transfer runs, while matching task completion rates. Compared with the same starting policy without the ability to edit policy, Exo reduces held-out model cost by 35-61% on AppWorld and SREGym with comparable correctness, cutting AppWorld's mean task time by 13% and SREGym's median diagnosis time by 35%. On Continual Learning Bench coding tasks, model cost including learning falls by 14%, with both policies resolving every issue."
summary: "Lets a running agent edit its own harness code during ongoing work, including the procedure for its further self-improvement; a protected layer keeps append-only history and activates a revised executor only after a guardian check, with rollback."
doi: "10.48550/arXiv.2611.00463"
url: "https://arxiv.org/abs/2611.00463v1"
pdf: "https://arxiv.org/pdf/2611.00463v1"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Self-Evolving Models"
arxiv_categories:
- "cs.AI"
arxiv_id: "2611.00463"
github:
- "https://github.com/MaxBittker/rs-sdk"
- "https://github.com/deepseek-ai/deep"
- "https://github.com/NousResearch/hermes-agent"
- "https://github.com/openai/codex"
- "https://github.com/deepseek-ai/deepseek-harness"
- "https://github.com/exoharness/exo"
- "https://github.com/earendil-works/pi"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Online"
  topology:
  - "Sequential"
  selection:
  - "Artifact validation"
  updater:
  - "Self"
  source:
  - "Train/dev set"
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
  - "Event"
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

让运行中的智能体在执行任务的同时修改自己的 Harness 代码，包括继续自我改进的流程；受保护的机制层保留只追加的执行历史，修改后的版本须通过守护检查才会启用，并可回滚。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
