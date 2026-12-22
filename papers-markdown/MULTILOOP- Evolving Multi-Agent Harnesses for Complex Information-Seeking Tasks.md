---
title: "MULTILOOP: Evolving Multi-Agent Harnesses for Complex Information-Seeking Tasks"
authors:
- "Daniela Gottesman"
- "Gal Yona"
- "Ori Ram"
- "Zorik Gekhman"
- "Jonathan Herzig"
- "Mor Geva"
- "Roee Aharoni"
institutions:
- "Tel Aviv University 2Google Research"
year: 2026
published_at: "2026-11-11T17:34:12Z"
updated_at: "2026-11-11T17:34:12Z"
abstract: |-
  The performance of LLM-based agents depends not only on the underlying model but also on the harness: the prompts, tools, and orchestration logic around it. Recent works automate harness optimization with coding agents that analyze execution traces, diagnose failures, and edit the harness code; however, those focused on single-agent systems. Multi-agent harnesses are harder to optimize as fixing them requires changing how agents interact in addition to how each behaves. We study whether automated harness optimization can diagnose and repair failures in multi-agent systems through a case study on complex information-seeking tasks from DeepSearchQA [Gupta et al., 2026]. We apply MULTILOOP, a simple optimization loop in which a coding agent iteratively analyzes, evaluates and edits the harness. With only 10 training samples, the evolved harness improves accuracy by 4.6% over the base harness and by 3.2% over the best single-agent system. However, a taxonomy of failure modes before and after optimization shows that the orchestration failures that characterize multi-agent systems largely persist. Our findings motivate harness optimization methods that encourage structural changes to how agents delegate tasks and share information.
arxiv_id: "2611.15754"
doi: "10.48550/arXiv.2611.15754"
url: "https://arxiv.org/abs/2611.15754v1"
pdf: "https://arxiv.org/pdf/2611.15754v1"
github:
- "https://github.com/langchain-ai/langgraph"
research_directions:
- "Multiagent Systems"
research_keywords:
- "Large Language Models"
- "Multi-Agent Systems"
arxiv_categories:
- "cs.MA"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:57:26Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "MULTILOOP"
collection_added_at: "2026-11-23"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Iteratively optimizes an orchestrator–subagent information-seeking harness on a small set of challenging training queries:
  each round converts orchestrator and subagent rollouts into structured Markdown traces, a coding-agent optimizer inspects
  the full history of versions, scores, and traces to edit prompts and tool code, and the version with the highest training
  accuracy is selected for held-out evaluation.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Graph"
  selection:
  - "Artifact validation"
  - "Benchmark score"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
  - "Executable verifier"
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
