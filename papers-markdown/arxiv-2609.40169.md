---
title: "Learning from Research: Toward Lifelong Agent Harness Evolution"
nickname: "ScholarEvolve"
authors:
- "Jingbo Yang"
- "Kwei-Herng Lai"
- "Xiaowen Wang"
- "Yaar Harari"
- "Evgeniy Gabrilovich"
- "Shiyu Chang"
institutions:
- "University of California, Santa Barbara"
- "Microsoft"
- "University of California, Santa Barbara 2Microsoft"
year: 2026
published_at: "2026-09-30T17:00:38Z"
updated_at: "2026-09-30T17:00:38Z"
collection_added_at: "2026-10-12"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Language agents are expected to solve increasingly complex tasks, creating a growing need for continual improvement. One promising approach is to evolve the agent harness, the software that governs tool use, memory management, and task execution, while keeping the underlying language model fixed. Recent methods automate this process by using a meta coding agent to modify the harness based on execution feedback. However, relying on that agent's existing knowledge and observed failures can restrict exploration and make adaptation reactive. Inspired by how human experts learn from the research literature for new solutions, we introduce ScholarEvolve, a framework that automatically draws on state-of-the-art research to guide harness evolution. ScholarEvolve organizes the harness evolution directions into functional modules and uses topic modeling to identify distinct improvement strategies for each module. It implements these strategies and evaluates their combinations to improve task performance. Moreover, the framework is designed to incorporate new publications over time, allowing research advances to drive proactive lifelong evolution. Experiments demonstrate improvements on AppWorld and Tau2-Bench. ScholarEvolve raises Qwen3.5-27B task goal completion from 49.6% to 63.6% on AppWorld Challenge, and raises GPT-5.4-mini pass@1 from 72.7% to 81.9% on Tau2-Bench Telecom."
summary: "Retrieves research to address observed agent weaknesses, implements modular harness changes, and evaluates their combinations before retaining an improved harness."
doi: "10.48550/arXiv.2609.40169"
url: "https://arxiv.org/abs/2609.40169v1"
pdf: "https://arxiv.org/pdf/2609.40169v1"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "AI Agents"
- "Tool Use"
- "Parameter-Efficient Fine-Tuning"
arxiv_categories:
- "cs.AI"
arxiv_id: "2609.40169"
github:
- "https://github.com/UCSB-NLP-Chang/ScholarEvolve"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Memory"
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

针对执行中暴露的不足检索研究论文，将方法实现为 Harness 模块修改，再评测模块组合，保留经验证有效的新版本。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
