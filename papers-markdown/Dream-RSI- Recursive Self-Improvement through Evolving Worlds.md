---
title: "Dream-RSI: Recursive Self-Improvement through Evolving Worlds"
authors:
- "Tong Zheng"
- "Xidong Wu"
- "Zheng Zhang"
- "Zhankui He"
- "Chaoyi Zhang"
- "Benjamin Coleman"
- "Ruoqiao Wei"
- "Di Bai"
- "Haolin Liu"
- "Rui Liu"
- "Xue Wang"
- "Yue Zhuan"
- "Wang-Cheng Kang"
- "Renkai Xiang"
- "Heng Huang"
- "Xinwu Cheng"
- "Yunsong Guo"
institutions:
- "Google"
- "University of Maryland, College Park"
- "Google Deepmind"
- "University of Virginia Recursive self-improvement is becoming essential for autonomous AI agents, whose progress depends\
  \ on discovering high-value solutions across complex domains. Effective exploration drives this process, yet managing and\
  \ improving exploration strategies remains a major bottleneck. Current systems face a fundamental dilemma: fixed strategies\
  \ fail to adapt as search spaces scale, while online policy optimization must navigate vast meta-search spaces under delayed,\
  \ expensive feedback from long- horizon rollouts. We introduceDream-RSI, a framework for scalable, recursively self-improving\
  \ exploration. A lightweight orchestration layer makes exploration explicit and programmable while leaving the underlying\
  \ base agent unchanged. Our key insight is that accumulated discovery history can act as a replay simulator over the realized\
  \ search space. By dreaming within this simulator built from historical discovery trees,Dream-RSIobtains immediate, low-cost\
  \ off-policy feedback to evaluate and refine exploration policies without repeated, expensive online evaluation. The improved\
  \ policy is then redeployed online to drive further discovery, continuously expanding the simulator pool in a self-improving\
  \ loop. Across 9 tasks in 4 domains,Dream-RSIachieves competitive quality and improves discovery efficiency in several settings.\
  \ /github github.com/zhengkid/Dream-RSI| /gl⌢be dream-rsi.com 1. Introduction Recursive self-improvement (RSI) has emerged\
  \ as an ambitious goal for autonomous AI systems (Liu et al., 2026c). A common mechanism underlying RSI is an iterative\
  \ loop wherein agents propose candidate solutions, evaluate outcomes, and fold the resulting feedback into subsequent iterations.\
  \ Such loops have driven substantial progress across algorithm design (Novikov et al., 2025; Romera- Paredes et al., 2024),\
  \ open-ended mathematical optimization (Anthropic, 2026; Georgiev et al., 2025), systems design (Cao et al., 2026; Jaber\
  \ and Jaber, 2026), and agent self-improvement (Lee et al., 2026; Zhang et al., 2026b,c; Zheng et al., 2026a). As agents\
  \ grow stronger and self-improvement targets grow harder, discovery demands long-horizon exploration over vast search spaces,\
  \ often spanning thousands of proposal-evaluation cycles (OpenAI, 2026; Ye et al., 2026). At this scale, orchestrating exploration\
  \ becomes critical (Zheng et al., 2026b): poor exploration wastes computation and time, sharply limiting the efficiency\
  \ and scalability of RSI. Existing approaches largely rely on manually designed exploration strategies that stay fixed throughout\
  \ discovery (Du et al., 2026; Jiang et al., 2026; Novikov et al., 2025; Yan et al., 2026b; Ye et al., 2026). Such strategies\
  \ cannot learn from accumulated experience and may repeatedly spend computation on unproductive search directions. Recent\
  \ work therefore attempts to optimize exploration policies online (Liu et al., 2026a), but this faces two fundamental bottlenecks.\
  \ First, meta-level feedback is delayed and expensive. Unlike evaluating a single candidate, assessing an exploration policy\
  \ requires observing how it shapes discovery over many proposal–evaluation cycles. Second, the meta-policy space is vast,\
  \ so many alternatives must be tried before a good one is found. Corresponding author( s): xidongwu@google.com, zzhangx@google.com\
  \ ©2026 Google. All rights reserved arXiv:2609.14858v2 [cs.CL] 6 Oct 2026"
year: 2026
published_at: "2026-09-14T00:10:47Z"
updated_at: "2026-10-06T09:37:58Z"
abstract: |-
  Recursive self-improvement is becoming essential for autonomous AI agents, whose progress depends on discovering high-value solutions across complex domains. Effective exploration drives this process, yet managing and improving exploration strategies remains a major bottleneck. Current systems face a fundamental dilemma: fixed strategies fail to adapt as search spaces scale, while online policy optimization must navigate vast meta-search spaces under delayed, expensive feedback from long-horizon rollouts. We introduce \textsc{Dream-RSI}, a framework for scalable, recursively self-improving exploration. A lightweight orchestration layer makes exploration explicit and programmable while leaving the underlying base agent unchanged. Our key insight is that accumulated discovery history can act as a replay simulator over the realized search space. By dreaming within this simulator built from historical discovery trees, \textsc{Dream-RSI} obtains immediate, low-cost off-policy feedback to evaluate and refine exploration policies without repeated, expensive online evaluation. The improved policy is then redeployed online to drive further discovery, continuously expanding the simulator pool in a self-improving loop. Across 9 tasks in 4 domains, \textsc{Dream-RSI} achieves competitive quality and improves discovery efficiency in several settings.
arxiv_id: "2609.14858"
doi: "10.48550/arXiv.2609.14858"
url: "https://arxiv.org/abs/2609.14858v2"
pdf: "https://arxiv.org/pdf/2609.14858v2"
github:
- "https://github.com/zhengkid/Dream-RSI|"
- "https://github.com/zhengkid/Dream-RSI"
- "https://github.com/algorithmicsuperintelligence/openevolve"
research_directions:
- "Natural Language Processing"
research_keywords:
- "Self-Evolving Models"
- "AI Agents"
- "Parameter-Efficient Fine-Tuning"
arxiv_categories:
- "cs.CL"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:50:44Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "Dream-RSI"
collection_added_at: "2026-09-15"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Replays recorded discovery trees to evaluate and revise exploration-policy code cheaply, then redeploys the selected policy
  to guide fresh searches and expand the history available for improvement.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Memory"
  mode:
  - "Online"
  topology:
  - "Sequential"
  selection:
  - "Combined metrics"
  updater:
  - "Teacher"
  source:
  - "Benchmark"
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
