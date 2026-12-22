---
title: "When Rules Learn: A Self-Evolving Agent for Legal Case Retrieval"
nickname: "When Rules Learn"
authors:
- "Mingxu Tao"
- "Jiawei Hu"
- "Xian Zhou"
- "Wenpeng Hu"
- "Jiajun Cheng"
- "Yunbo Cao"
- "Zhunchen Luo"
- "Guotong Geng"
institutions:
- "Center of Information Research, Academy of Military Sciences"
- "Discipline and Technology Research Center for Large Model Intelligence Applications"
- "Hebei University of Engineering"
- "Center of Information Research, AMS"
year: 2026
published_at: "2026-06-15T19:09:31Z"
updated_at: "2026-06-15T19:09:31Z"
collection_added_at: "2026-08-31"
venue: "ACL 2026"
publication_status: "accepted"
abstract: "Legal case retrieval remains challenging due to the complexity of legal language and the need for precise lexical alignment between queries and relevant cases. Although dense retrieval models have achieved notable progress, empirical studies show that BM25 continues to serve as a strong baseline in this domain. It motivates us to propose a self-evolving framework for rule-driven query rewriting that enhances BM25 without any parameter training. The framework equips an LLM-based agent with an automatic evaluation environment, enabling it to iteratively create rewriting rules, plan validation experiments over rule combinations, and eliminate ineffective rules based on historical feedbacks. We evaluate our method on the Chinese legal case retrieval benchmark LeCaRD-v2. Experimental results demonstrate that the proposed framework outperforms non-evolutionary baselines, including human-designed rules and greedy rule selection, particularly when powered by a highcapacity core LLM. We also conduct detailed analyses to investigate the mechanisms underlying self-evolution. Our findings reveal that LLM's capabilities to leverage previous experimental results and its intrinsic knowledge of rule elimination play critical roles in refining the rule set via self-evolution."
summary: "An agent creates query-rewriting rules, plans experiments over rule combinations, and removes rules that fail to improve legal retrieval metrics."
doi: "10.48550/arXiv.2606.17220"
url: "https://arxiv.org/abs/2606.17220v1"
pdf: "https://arxiv.org/pdf/2606.17220v1"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "AI Safety"
arxiv_categories:
- "cs.AI"
arxiv_id: "2606.17220"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "Benchmark score"
  updater:
  - "Self"
  source:
  - "Train/dev set"
  - "Executable verifier"
  feedback:
  - "Score"
  - "Non-binary"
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

智能体自行生成查询改写规则、规划规则组合实验，并依据法律案例检索指标淘汰没有效果的规则。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
