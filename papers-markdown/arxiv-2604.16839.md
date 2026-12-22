---
title: "HeLa-Mem: Hebbian Learning and Associative Memory for LLM Agents"
nickname: "HeLa-Mem"
authors:
- "Jinchang Zhu"
- "Jindong Li"
- "Cheng Zhang"
- "Jiahong Liu"
- "Menglin Yang"
institutions:
- "Hong Kong University of Science and Technology (Guangzhou)"
- "Jilin University"
- "The Chinese University of Hong Kong"
- "The Hong Kong University of Science and Technology (Guangzhou)"
year: 2026
published_at: "2026-04-18T05:11:18Z"
updated_at: "2026-04-18T05:11:18Z"
collection_added_at: "2026-08-31"
venue: "ACL 2026"
publication_status: "accepted"
abstract: "Long-term memory is a critical challenge for Large Language Model agents, as fixed context windows cannot preserve coherence across extended interactions. Existing memory systems represent conversation history as unstructured embedding vectors, retrieving information through semantic similarity. This paradigm fails to capture the associative structure of human memory, wherein related experiences progressively strengthen interconnections through repeated co-activation. Inspired by cognitive neuroscience, we identify three mechanisms central to biological memory: association, consolidation, and spreading activation, which remain largely absent in current research. To bridge this gap, we propose HeLa-Mem, a bio-inspired memory architecture that models memory as a dynamic graph with Hebbian learning dynamics. HeLa-Mem employs a dual-level organization: (1) an episodic memory graph that evolves through co-activation patterns, and (2) a semantic memory store populated via Hebbian Distillation, wherein a Reflective Agent identifies densely connected memory hubs and distills them into structured, reusable semantic knowledge. This dual-path design leverages both semantic similarity and learned associations, mirroring the episodic-semantic distinction in human cognition. Experiments on LoCoMo demonstrate superior performance across four question categories while using significantly fewer context tokens. Code is available on GitHub: https://github.com/ReinerBRO/HeLa-Mem"
summary: "Uses Hebbian co-activation to evolve an episodic memory graph and periodically distills dense memory hubs into reusable semantic knowledge."
doi: "10.48550/arXiv.2604.16839"
url: "https://arxiv.org/abs/2604.16839v1"
pdf: "https://arxiv.org/pdf/2604.16839v1"
research_directions:
- "Natural Language Processing"
research_keywords:
- "Large Language Models"
- "AI Agents"
arxiv_categories:
- "cs.CL"
arxiv_id: "2604.16839"
github:
- "https://github.com/ReinerBRO/HeLa-Mem"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Memory"
  mode:
  - "Online"
  topology:
  - "Sequential"
  selection:
  - "No validation"
  updater:
  - "Teacher"
  source:
  - "Environment"
  - "LLM feedback"
  feedback:
  - "Non-score"
  - "Other"
  frequency:
  - "Event"
  - "Trajectory"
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

通过 Hebbian 共激活持续调整情景记忆图，再由反思模块把连接密集的记忆枢纽蒸馏为可复用的语义知识。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
