---
title: "HarnessPro: Recursive Harness Self-Improvement with Pareto Optimization for Performance-Cost Trade-offs"
nickname: "HarnessPro"
authors:
- "Zhuoshi Pan"
- "ZhiYuan Feng"
- "Yukuo Cen"
- "Honglin Lin"
- "Junru Lu"
- "Zhongxia Chen"
- "Shuo Yang"
- "H. Vicky Zhao"
- "Jie Tang"
institutions:
- "Tsinghua University"
- "Z.AI"
- "Shanghai Jiao Tong University"
- "University of Warwick"
- "Kling AI"
- "Tsinghua University 2Z.AI 3Shanghai Jiao Tong University"
- "University of Warwick 5Kling AI ∗Equal contribution. †Corresponding authors."
year: 2026
published_at: "2026-10-19T17:27:38Z"
updated_at: "2026-10-20T06:00:54Z"
collection_added_at: "2026-10-28"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Harness development plays a crucial role in building capable AI agents. Recent approaches improve harnesses through recursive self-improvement (RSI), but their performance gains often come with higher execution costs. We introduce HarnessPro, a label-free method for evolving harnesses to improve task performance while reducing execution cost. In this setting, candidate harnesses are evaluated using LLM-generated tests without access to ground-truth solutions or official tests. Specialized agents diagnose execution trajectories, plan updates with different performance-cost priorities, and implement them as candidate harnesses. Rather than returning a single harness, HarnessPro uses normalized weighted squared-distance selection to provide cost-focused (lite), balanced (medium), and performance-focused (heavy) harnesses for different deployment budgets. Selected harnesses enter the next iteration, where execution feedback guides further updates. Our experiments cover Terminal-Bench 2, SWE-Bench Pro, and ProgramBench, using GPT-5.5 with Codex and GLM-5.2 with Claude Code. Across these benchmarks using GPT-5.5 with Codex, the heavy mode of HarnessPro achieves an average pass-rate gain of 2.0 percentage points and an average per-task cost reduction of 26.1% relative to RHO. This advantage also holds when using GLM-5.2 with Claude Code. Code is available at https://github.com/pzs19/HarnessPro"
summary: "Evolves agent harnesses using fixed LLM-generated tests and trajectory diagnostics, retaining Pareto-efficient candidates for cost-focused, balanced, and performance-focused deployment."
doi: "10.48550/arXiv.2610.26770"
url: "https://arxiv.org/abs/2610.26770v2"
pdf: "https://arxiv.org/pdf/2610.26770v2"
research_directions:
- "Machine Learning"
- "Natural Language Processing"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "AI Agents"
arxiv_categories:
- "cs.LG"
- "cs.CL"
arxiv_id: "2610.26770"
github:
- "https://github.com/rtk-ai/rtk"
- "https://github.com/laude-institute/terminal-bench"
- "https://github.com/pzs19/HarnessPro"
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
  - "Combined metrics"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
  - "Executable verifier"
  - "LLM-generated tests"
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

用固定的 LLM 生成测试和轨迹诊断指导 Harness 修改，按性能与成本筛选 Pareto 候选，保留低成本、均衡和高性能三类版本。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
