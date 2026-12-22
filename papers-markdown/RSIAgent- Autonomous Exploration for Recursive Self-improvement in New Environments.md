---
title: "RSIAgent: Autonomous Exploration for Recursive Self-improvement in New Environments"
authors:
- "Sibo Zhu"
- "Shicheng Fan"
- "Xinyue Wang"
- "Wenyi Wu"
- "Kun Zhou"
- "Biwei Huang"
institutions:
- "Aether AI"
- "University of California San Diego"
- "University of Illinois Chicago"
year: 2026
published_at: "2026-09-14T10:46:40Z"
updated_at: "2026-09-18T21:46:52Z"
abstract: |-
  Digital agents must often adapt to new environments whose interfaces, tools, and failure modes are not fully captured by pretrained models. We introduce \textbf{RSIAgent}, a training-free multi-agent framework for recursive self-improvement through autonomous memory construction. RSIAgent coordinates curriculum, actor, and verifier agents to continually explore the environment, validate outcomes, and retain environment-specific knowledge, including reusable causal relationships between actions, conditions, and consequences. It further adopts a \textbf{broad-then-deep} exploration strategy, combining parallel broad recursive self-exploration for discovering diverse environment structures with focused deep self-exploration for uncovering hard cases, hidden constraints, boundary conditions, and previously unknown causal dependencies. The resulting memory is frozen and can be directly reused for downstream tasks without updating model parameters. Experiments on OSWorld-v2 and Agent's Last Exam show that RSIAgent substantially improves strong open-source models, enabling Kimi-K3 and GLM-5.3 to outperform frontier closed-source models including GPT-6.
arxiv_id: "2609.15364"
doi: "10.48550/arXiv.2609.15364"
url: "https://arxiv.org/abs/2609.15364v2"
pdf: "https://arxiv.org/pdf/2609.15364v2"
github:
- "https://github.com/AetherLabsAI/RSIAgent"
- "https://github.com/rdi-berkeley/agents-last-exam"
research_directions:
- "Artificial Intelligence"
- "Natural Language Processing"
- "Computer Vision and Pattern Recognition"
research_keywords:
- "Self-Evolving Models"
- "Multi-Agent Systems"
- "Parameter-Efficient Fine-Tuning"
- "Recursive Self-Improvement"
- "Digital Agents"
- "Broad & Deep Self-Exploration"
- "Agentic Causal Discovery"
arxiv_categories:
- "cs.AI"
- "cs.CL"
- "cs.CV"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:50:50Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "RSIAgent"
collection_added_at: "2026-09-22"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Explores unfamiliar environments with curriculum, actor, and verifier roles, updates reusable memory from verified experience,
  and freezes that memory for downstream execution.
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
  - "Instance result"
  updater:
  - "Self"
  source:
  - "Environment"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-score"
  - "LLM-as-a-judge"
  - "Other"
  frequency:
  - "Trajectory"
  - "Batch"
  scope:
  - "Specialized"
collection_metadata:
  collection: "awesome-rsi"
  type: "method"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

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
