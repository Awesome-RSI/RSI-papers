---
title: "ExperienceCompiler: Grounding Agent Experience in Verified Instances"
authors:
- "Hongjun Xu"
- "Jiaxin Bai"
year: 2026
published_at: "2026-12-14T11:36:17Z"
updated_at: "2026-12-14T11:36:17Z"
abstract: |-
  Agents that solve recurring tasks in stateful environments reuse past work as text rules, retrieved trajectories, or synthesized functions, but a reusable item is rarely kept linked to the executions it came from. Without that link, gains are hard to attribute, revisions break earlier callers, and tools are called outside their scope. We present ExperienceCompiler, which stores each solved request with its initial state, executable trace, and verified final state as an experience instance, and compiles clusters of related instances into parameterized tools that stay linked to their sources. Every revision is replayed against all instances behind a tool, and applicability conditions are derived from the same instances. On WorkBench Revisited, where a strong model builds the library and a weaker model uses it, verified code lifts task success by more than 50 points over prose summaries, and compiled tools match raw-code accuracy with 38.5% to 72.5% fewer completion tokens. Incremental revision reproduces all 47 linked instances in the GLM-5.3 library where matched-budget recompilation reproduces 30. Routing each request by whether it resembles the instances behind a tool reaches 84.9% and 81.3% task success on Qwen3-480B and Qwen2.5-72B, ahead of all 11 external baselines. On tau2-bench retail with DeepSeek-V4-Flash, applicability conditions raise database success from 68.3% to 78.3%.
arxiv_id: "2612.22033"
doi: "10.48550/arXiv.2612.22033"
url: "https://arxiv.org/abs/2612.22033v1"
pdf: "https://arxiv.org/pdf/2612.22033v1"
github:
- "https://github.com/HKBU-KnowComp/ExperienceCompiler"
research_directions:
- "Natural Language Processing"
- "Artificial Intelligence"
arxiv_categories:
- "cs.CL"
- "cs.AI"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T10:00:00Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
- "未识别到机构；该论文可能未使用编号机构格式，且外部数据库无机构数据"
nickname: "ExperienceCompiler"
institutions:
- "Hong Kong Baptist University"
collection_added_at: "2026-12-14"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Stores each solved task with its initial workspace, executable trace, and verified final state as an experience instance,
  compiles clusters of related instances into parameterized Python tools that stay linked to all source instances, gates cross-batch
  tool revisions on signature compatibility and full-cluster sandbox regression replay, and derives nearest-neighbor routing
  and runtime domain/status guards from the linked instances.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "Artifact validation"
  - "Instance result"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
  - "Executable verifier"
  feedback:
  - "Score"
  - "Binary"
  - "Non-score"
  - "Ground truth"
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
