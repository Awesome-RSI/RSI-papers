---
title: "SimSkill: A Self-Evolving LLM Agent for Skill and Knowledge Accumulation in Traffic Simulation"
authors:
- "Qi Liu"
- "Qinzheng Wang"
- "Can Li"
- "Yiming Bie"
- "Wanjing Ma"
year: 2026
published_at: "2026-09-03T12:23:56Z"
updated_at: "2026-09-11T01:33:19Z"
abstract: |-
  Cumulative culture enables humans to preserve, reuse, and extend knowledge and skills across experiences and generations. Inspired by this principle, we introduce \textit{SimSkill}, a self-evolving agent built around the Simulation of Urban MObility (SUMO) traffic simulator. SimSkill continually identifies capability gaps, generates and solves environment-grounded tasks, verifies solutions through an action--critic loop, and consolidates experience into episodic, procedural, and semantic memory. Through autonomous exploration, it builds a library of reusable skills and knowledge spanning major stages of the traffic-simulation workflow. We evaluate SimSkill on two held-out benchmarks across three backbone LLMs, with each result independently verified. It improves verified success by up to 25 percentage points, and ablations show complementary contributions from procedural and semantic memory. Its benefits remain backbone- and budget-dependent, as memory does not improve every model or uniformly reduce inference cost. More broadly, SimSkill illustrates a natural-language-centered design paradigm for LLM-based agent systems. Its high-level control logic, operating principles, and accumulated knowledge are expressed in natural language, while an LLM integrates them with executable tools and code to realize precise and reproducible execution. All code and experimental data are publicly available at https://github.com/qiliuchn/SimSkill-V1.
arxiv_id: "2609.03753"
doi: "10.48550/arXiv.2609.03753"
url: "https://arxiv.org/abs/2609.03753v3"
pdf: "https://arxiv.org/pdf/2609.03753v3"
github:
- "https://github.com/qiliuchn/SimSkill-V1"
- "https://github.com/karpathy/442a6bf555914893e9891c11519de94f"
- "https://github.com/multica-ai/andrej-karpathy-skills"
research_directions:
- "Artificial Intelligence"
- "Multiagent Systems"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "AI Agents"
- "Parameter-Efficient Fine-Tuning"
- "Large language model agents"
- "self-evolving AI systems"
- "continual learning"
- "agent"
arxiv_categories:
- "cs.AI"
- "cs.MA"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:49:46Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
- "未识别到机构；该论文可能未使用编号机构格式，且外部数据库无机构数据"
nickname: "SimSkill"
institutions:
- "Jilin University"
- "Tongji University"
collection_added_at: "2026-09-30"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Explores traffic-simulation tasks through an action–critic loop and consolidates completed episodes into reusable code skills
  and linked knowledge pages.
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
  - "Sequential"
  selection:
  - "Artifact validation"
  - "Instance result"
  updater:
  - "Teacher"
  source:
  - "Environment"
  - "Executable verifier"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-score"
  - "LLM-as-a-judge"
  - "Other"
  frequency:
  - "Trajectory"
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
