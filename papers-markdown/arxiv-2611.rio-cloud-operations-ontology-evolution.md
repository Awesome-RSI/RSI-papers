---
title: "RIO: Recursively Self-Improving Cloud Operations Agent via Evolving Its Ontology"
nickname: "RIO"
authors:
- "Yin Wu"
- "Yijing Liu"
- "Zhengxuan Zhang"
- "Tianfu Wang"
- "Zhuowen Liang"
- "Zechao Chen"
- "Xing Mou"
- "Yi Yang"
- "Pei Shi"
- "Bin Wen"
- "Honghuai Xiong"
- "Yuyu Luo"
- "Hui Xiong"
- "Nan Tang"
institutions:
- "Hong Kong University of Science and Technology (Guangzhou)"
- "Huawei Cloud"
year: 2026
published_at: "2026-11-24T00:00:00Z"
collection_added_at: "2026-11-27"
venue: "alphaXiv preprint"
publication_status: "preprint"
abstract: "Cloud operators resolve incidents through cross-source investigations over independently built CMDBs, alarm services, and metrics stores. On 298 investigations in Huawei Cloud, a standard ReAct agent answers only 41.6% correctly and returns well-formed yet wrong answers on 38.3%. No single source records how entities correspond across systems, and queries with wrong joins, misnamed indexes, or truncated pages still return valid responses without errors. Manuals and hand-built semantic layers are incomplete and costly to maintain, while unverified memories of past agent runs cannot distinguish broken queries from empty data. We present RIO, a deployed cloud operations agent that achieves recursive self-improvement by evolving an executable ontology verified against live sources. Rather than issuing unverified queries, RIO either answers via deterministic execution over verified ontology items or abstains and names missing items. Our key insight is that verified items act as calibrated instruments for probing new candidates, so the set of testable candidates grows as verified knowledge accumulates. RIO admits a candidate only when a falsifiable probe fails to refute it, restricts validity to the verified population, and selectively revalidates items that depend on a revised item. Across six rounds of production use in Huawei Cloud’s management plane, RIO raises held-out accuracy from 58.1% to 83.9% (versus 69.8% for the strongest self-learning baseline) and cuts wrong answers from 24.5% to 5.4% (7× lower than ReAct). We release RIO and a benchmark built on real production configuration data at https://github.com/yinwu01/RIO."
summary: "Evolves an executable ontology for cross-source cloud investigations: the solver answers only through deterministic plans over verified items or abstains and names the missing item, a candidate item is admitted only when a falsifiable live probe fails to refute it, verified items become instruments for probing later candidates, and revising an item revalidates only its dependents."
url: "https://arxiv.org/abs/2611.rio-cloud-operations-ontology-evolution"
pdf: "https://www.alphaxiv.org/abs/2611.rio-cloud-operations-ontology-evolution"
arxiv_id: "2611.rio-cloud-operations-ontology-evolution"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
  mode:
  - "Offline"
  - "Offline → Online"
  topology:
  - "Sequential"
  selection:
  - "Artifact validation"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
  - "Executable verifier"
  - "Human"
  feedback:
  - "Non-score"
  - "Other"
  frequency:
  - "Event"
  - "Batch"
  scope:
  - "Specialized"
collection_metadata:
  collection: "awesome-rsi"
  type: "method"
metadata_sources:
- "awesome-rsi"
extracted_at: "2026-12-21T06:28:49Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and that budget is used up ($0.0006 remaining; resets at midnight UTC). Use your own key instead: add ?api_key=YOUR_"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

为跨数据源的云运维调查演进可执行本体：求解器只通过已验证条目上的确定性计划作答，否则放弃作答并指出缺失的条目；候选条目只有在可证伪的实时探针未能反驳时才被接纳，已验证条目作为检验后续候选的依据，条目被修订后只重验依赖它的条目。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
