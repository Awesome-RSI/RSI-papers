---
title: "R-Zero: Self-Evolving Reasoning LLM from Zero Data"
nickname: "R-Zero"
authors:
- "Chengsong Huang"
- "Wenhao Yu"
- "Xiaoyang Wang"
- "Hongming Zhang"
- "Zongxia Li"
- "Ruosen Li"
- "Jiaxin Huang"
- "Haitao Mi"
- "Dong Yu"
institutions:
- "Tencent AI Seattle Lab"
- "Washington University in St. Louis"
- "University of Maryland, College Park"
- "The University of Texas at Dallas"
year: 2026
published_at: "2025-08-07T03:38:16Z"
updated_at: "2026-02-13T18:53:32Z"
collection_added_at: "2026-09-20"
venue: "ICLR 2026"
publication_status: "accepted"
abstract: "Self-evolving Large Language Models (LLMs) offer a scalable path toward superintelligence by autonomously generating, refining, and learning from their own experiences. However, existing methods for training such models still rely heavily on vast human curated tasks and labels, typically via fine-tuning or reinforcement learning, which poses a fundamental bottleneck to advancing AI systems toward capabilities beyond human intelligence. To overcome this limitation, we introduceR-Zero, a fully autonomous framework that generates its own training data from scratch. Starting from a single base LLM,R-Zeroinitializes two independent models with distinct roles – aChallengerand aSolver. These models are optimizedseparatelyandco-evolvethrough interaction: the Challenger is rewarded for proposing tasks near the edge of the Solver’s capability, and the Solver is rewarded for solving increasingly challenging tasks posed by the Challenger. This process yields a targeted, self-improving curriculum without any pre-existing tasks and labels. Empirically,R-Zerosubstantially improves reasoning capability across different backbone LLMs, e.g., boosting the Qwen3-4B-Base by +6.49 on math reasoning benchmarks, and +7.54 on general-domain reasoning benchmarks. Code:https://github.com/Chengsong-Huang/R-Zero. Figure 1: (Left):R-Zeroemploys a co-evolutionary loop between Challenger and Solver. (Right): R-Zeroachieves strong benchmark gains without any pre-existing tasks or human labels."
summary: "Initializes a Challenger and a Solver from one base model; the Challenger is rewarded for questions at the edge of the Solver's ability and the Solver trains on majority-vote pseudo-labels, so the curriculum tracks the Solver across rounds without any external data."
doi: "https://doi.org/10.48550/arxiv.2508.05004"
url: "https://arxiv.org/abs/2508.05004v4"
pdf: "https://arxiv.org/pdf/2508.05004v4"
research_directions:
- "Topic Modeling"
- "Machine Learning"
- "Artificial Intelligence"
- "Natural Language Processing"
research_keywords:
- "Large Language Models"
- "Reasoning"
- "Reinforcement Learning"
- "Self-Evolving Models"
- "Zero-Data Training"
- "reasoning benchmarks"
- "mathematical reasoning"
- "LLM-as-a-judge"
- "task generation"
arxiv_categories:
- "cs.LG"
- "cs.AI"
- "cs.CL"
arxiv_id: "2508.05004"
citation_count: 350
citation_source: "OpenAlex"
citation_checked_at: "2026-12-21T06:24:57Z"
github:
- "https://github.com/Chengsong-Huang/R-Zero"
rsi_taxonomy:
  artifact:
  - "Parametric"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "No validation"
  updater:
  - "Joint"
  source:
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  frequency:
  - "Batch"
  scope:
  - "General"
collection_metadata:
  collection: "awesome-rsi"
  type: "method"
metadata_sources:
- "pdf"
- "openalex"
- "arxiv"
- "awesome-rsi"
extracted_at: "2026-12-21T06:24:52Z"
warnings:
- "arXiv 元数据获取失败：arXiv 未返回 2508.05004v4 的论文信息"
- "未识别到机构；该论文可能未使用编号机构格式，且外部数据库无机构数据"
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and that budget is used up ($0.0006 remaining; resets at midnight UTC). Use your own key instead: add ?api_key=YOUR_"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

从同一基座模型初始化 Challenger 与 Solver：Challenger 因提出处于 Solver 能力边界的问题而获得奖励，Solver 用多数投票伪标签训练，课程随轮次跟随 Solver 的能力变化，全程不依赖外部数据。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
