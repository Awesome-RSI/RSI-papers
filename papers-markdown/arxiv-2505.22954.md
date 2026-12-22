---
title: "Darwin Godel Machine: Open-Ended Evolution of Self-Improving Agents"
nickname: "DGM"
authors:
- "Jenny Zhang"
- "Shengran Hu"
- "Cong Lu"
- "Robert Lange"
- "Jeff Clune"
institutions:
- "University of British Columbia"
- "Vector Institute"
- "Sakana AI"
- "Canada CIFAR AI Chair"
- "University of British Columbia 2Vector Institute 3Sakana AI 4Canada CIFAR AI Chair"
year: 2025
published_at: "2025-05-29T00:26:15Z"
updated_at: "2026-03-12T23:47:40Z"
collection_added_at: "2026-08-31"
venue: "ICLR 2026"
publication_status: "accepted"
abstract: "Today's AI systems have human-designed, fixed architectures and cannot autonomously and continuously improve themselves. The advance of AI could itself be automated. If done safely, that would accelerate AI development and allow us to reap its benefits much sooner. Meta-learning can automate the discovery of novel algorithms, but is limited by first-order improvements and the human design of a suitable search space. The Gödel machine proposed a theoretical alternative: a self-improving AI that repeatedly modifies itself in a provably beneficial manner. Unfortunately, proving that most changes are net beneficial is impossible in practice. We introduce the Darwin Gödel Machine (DGM), a self-improving system that iteratively modifies its own code (thereby also improving its ability to modify its own codebase) and empirically validates each change using coding benchmarks. Inspired by Darwinian evolution and open-endedness research, the DGM maintains an archive of generated coding agents. It grows the archive by sampling an agent from it and using a foundation model to create a new, interesting, version of the sampled agent. This open-ended exploration forms a growing tree of diverse, high-quality agents and allows the parallel exploration of many different paths through the search space. Empirically, the DGM automatically improves its coding capabilities (e.g., better code editing tools, long-context window management, peer-review mechanisms), increasing performance on SWE-bench from 20.0% to 50.0%, and on Polyglot from 14.2% to 30.7%. Furthermore, the DGM significantly outperforms baselines without self-improvement or open-ended exploration. All experiments were done with safety precautions (e.g., sandboxing, human oversight). The DGM is a significant step toward self-improving AI, capable of gathering its own stepping stones along paths that unfold into endless innovation."
summary: "Maintains an archive of coding-agent versions, samples parents, rewrites their harness code, and keeps empirically useful descendants as stepping stones for later evolution."
doi: "10.48550/arXiv.2505.22954"
url: "https://arxiv.org/abs/2505.22954v3"
pdf: "https://arxiv.org/pdf/2505.22954v3"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Self-Evolving Models"
- "Parameter-Efficient Fine-Tuning"
arxiv_categories:
- "cs.AI"
arxiv_id: "2505.22954"
github:
- "https://github.com/jennyzzt/dgm"
- "https://github.com/mariushobbhahn/SWEBench-verified-mini"
- "https://github.com/Aider-AI/aider"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  mode:
  - "Offline"
  topology:
  - "Tree"
  selection:
  - "Combined metrics"
  updater:
  - "Joint"
  source:
  - "Benchmark"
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

维护多个编程智能体版本，从档案中选择父代并重写其 Harness 代码，再把经实证验证的后代作为后续演化的踏脚石。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
