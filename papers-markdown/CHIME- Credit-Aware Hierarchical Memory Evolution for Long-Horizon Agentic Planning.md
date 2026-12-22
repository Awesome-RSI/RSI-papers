---
title: "CHIME: Credit-Aware Hierarchical Memory Evolution for Long-Horizon Agentic Planning"
authors:
- "Yongshi Ye"
- "Tian Lan"
- "Feihu Jiang"
- "Muyang Ye"
- "Bin Zhu"
- "Qianghuai Jia"
- "Longyue Wang"
- "Zhao Xu"
- "Weihua Luo"
- "Xiaodong Shi"
institutions:
- "Xiamen University"
- "Zhejiang University"
- "Alibaba Group"
- "Institute of Artificial Intelligence, Xiamen University"
- "Key Laboratory of Digital Protection and Intelligent Processing of Intangible Cultural Heritage of Fujian and Taiwan (Xiamen\
  \ University), Ministry of Culture and Tourism"
year: 2026
nickname: "CHIME"
published_at: "2026-09-02T03:59:21Z"
updated_at: "2026-09-02T03:59:21Z"
collection_added_at: "2026-09-20"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: |-
  Planning is a central capability that enables agents to decompose complex long-horizon tasks into manageable steps. Test-time search and training-based methods improve planning but incur high inference costs or require expensive training data. Self-evolving memory instead accumulates reusable experience from agent interaction outcomes into an external memory bank, so planning capability keeps improving at inference time without parameter updates. However, existing self-evolving memory methods share an inherent credit assignment problem: they rely on final task outcomes as feedback, but such outcomes conflate plan quality with execution errors and environmental factors, so the accumulated planning experience is often biased and noisy. To address this problem, we propose Credit-Aware Hierarchical Memory Evolution (CHIME), a self-evolving memory framework that maintains a separate planning bank and execution bank and follows an attribute-before-memorize principle: CHIME first attributes each task outcome to the plan, the execution, both, or neither, and then updates only the corresponding memory bank. Extensive experiments on four long-horizon agent benchmarks show that CHIME consistently outperforms state-of-the-art training-based and self-evolving memory baselines. Further analyses reveal several interesting findings. For example, CHIME accumulates effective memory with far fewer items. In addition, the learned memory values faithfully reflect downstream utility: high-quality planning memories are more valuable than execution memories. Finally, the accumulated memory effectively transfers across backbone models. Code will be released at https://github.com/ATH-MaaS/Marco-DeepResearch.
summary: >-
  Separates planning and execution memories, attributes task outcomes before storing experience, and updates the relevant
  bank to guide later tasks without changing model weights.
arxiv_id: "2609.02074"
doi: "10.48550/arXiv.2609.02074"
url: "https://arxiv.org/abs/2609.02074v1"
pdf: "https://arxiv.org/pdf/2609.02074v1"
github:
- "https://github.com/ATH-MaaS/Marco-DeepResearch"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Self-Evolving Models"
arxiv_categories:
- "cs.AI"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
  mode:
  - "Online"
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "Instance result"
  updater:
  - "Self"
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
  - "Other"
  frequency:
  - "Trajectory"
  scope:
  - "Specialized"
collection_metadata:
  collection: "awesome-rsi"
  type: "method"
  repository: "https://github.com/Awesome-RSI/awesome-rsi"
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T10:58:18Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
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
