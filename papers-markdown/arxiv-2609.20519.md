---
title: "SoL-Pi: Recursively Scaling Auto-Research Loops for Efficient Agent Harness"
nickname: "SoL-Pi"
authors:
- "Haozhe Liu"
- "Tian Ye"
- "Sensen Gao"
- "Qihang Cao"
- "Yitong Li"
- "Mingchen Zhuge"
- "Duomin Wang"
- "Ruihua Zhang"
- "Ping Luo"
- "Jiawang Bian"
- "Lei Zhu"
- "Ligeng Zhu"
- "Enze Xie"
- "Song Han"
institutions:
- "NVIDIA"
- "NTU"
- "Massachusetts Institute of Technology"
- "NVIDIA 2NTU 3MIT"
year: 2026
published_at: "2026-09-17T14:58:29Z"
updated_at: "2026-09-17T14:58:29Z"
collection_added_at: "2026-09-22"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "As coding agents move from supervised code completion to unattended, around-the-clock exploration, their work expands from isolated predictions into long trajectories of reasoning, tool use, and feedback. Token efficiency therefore becomes important for scaling recursive self-improvement. We take an RSI-inspired approach at the harness layer, scaling auto-research loops across increasingly numerous and diverse environments for harness rollouts. At this scale, the process yields reusable improvements that transfer beyond their development setting, moving automated harness discovery toward production-level outcomes. Four mechanisms survive selection and form SoL-Pi, spanning action execution, context compaction, observation handling, and delegated reading. On the 51-task EdgeBench evaluation, SoL-Pi achieves performance comparable to Pi across GPT-5.6 Sol and Opus 5 while reducing recorded token traffic by 44.7-49.0% and API cost by about one third. In other words, estimated hourly savings are \\$8.75-\\$13.50 relative to native Codex and Claude Code harnesses, and \\$4.36-\\$5.71 relative to Pi."
summary: "Scales parallel research loops over harness changes, validates efficiency gains under capability constraints, and combines retained mechanisms into a lower-cost agent harness."
doi: "10.48550/arXiv.2609.20519"
url: "https://arxiv.org/abs/2609.20519v1"
pdf: "https://arxiv.org/pdf/2609.20519v1"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Reasoning"
- "Self-Evolving Models"
- "Tool Use"
- "Parameter-Efficient Fine-Tuning"
arxiv_categories:
- "cs.AI"
arxiv_id: "2609.20519"
github:
- "https://github.com/karpathy/autoresearch"
- "https://github.com/anthropics/original_"
- "https://github.com/openai/codex"
- "https://github.com/TokenRhythm/opensquilla"
- "https://github.com/can1357/oh-my-pi"
- "https://github.com/anomalyco/opencode"
- "https://github.com/code-yeongyu/oh-my-openagent"
- "https://github.com/earendil-works/pi"
- "https://github.com/anthropics/claude-code"
- "https://github.com/AxiomMath/IMO2026"
- "https://github.com/NVlabs/SoL-Pi"
- "https://github.com/anthropics/original_performance_takehome"
- "https://github.com/ByteDance-Seed/EdgeBench"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  mode:
  - "Offline"
  topology:
  - "Graph"
  selection:
  - "Combined metrics"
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
  - "LLM-as-a-judge"
  - "Other"
  frequency:
  - "Batch"
  scope:
  - "General"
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

并行运行多条 Harness 改进循环，在维持任务能力的约束下验证效率收益，再组合保留的机制，降低智能体的执行成本。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
