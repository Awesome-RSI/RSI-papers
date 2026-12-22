---
title: "TransHarness: From Benchmark Overfitting to Transferable Harness Evolution"
authors:
- "Tianze Xia"
- "Zimo Wang"
- "Heng Tong"
- "Zhaoxiang Liu"
- "Shiguo Lian"
- "Fan Huang"
- "Wenyu Liu"
- "Yunchao Wei"
- "Xinggang Wang"
year: 2026
published_at: "2026-11-25T04:15:25Z"
updated_at: "2026-12-14T14:34:54Z"
abstract: |-
  Harness evolution offers a path to improving coding agents without updating model weights. However, existing methods can overfit their evolution benchmarks, producing gains that fail to carry over to new tasks. To address this challenge, we introduce Transferable Harness Evolution (TransHarness), which evolves harness intervention policies from same-task success-failure contrasts. These policies couple execution-context triggers with diagnostic guidance, enabling task-dependent checks and corrections beyond the source executions. Cross-task replay and independent semantic selection retain policies that intervene selectively and ground corrections in current-task evidence rather than source-specific solutions. We further curate an independent evolution set for cross-distribution transfer and conduct a cross-benchmark evaluation covering multiple strong models and a range of lightweight and mature harnesses. Experiments show that, with only 300 source trajectories from outside the test distribution, TransHarness further improves strong agents across distinct target benchmarks, demonstrating transferable harness evolution beyond benchmark overfitting. Specifically, TransHarness achieves state-of-the-art scores of 76.4% on DeepSWE v1.1 and 95.5% on Terminal-Bench 2.1, surpassing the strongest baseline model, GPT-6 Astra, by 2.4 and 5.6 percentage points, respectively.
arxiv_id: "2611.33757"
doi: "10.48550/arXiv.2611.33757"
url: "https://arxiv.org/abs/2611.33757v3"
pdf: "https://arxiv.org/pdf/2611.33757v3"
github:
- "https://github.com/QwenLM/qwen-code"
- "https://github.com/deepseek-ai/deepseek-harness"
research_directions:
- "Artificial Intelligence"
arxiv_categories:
- "cs.AI"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:58:49Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
- "未识别到机构；该论文可能未使用编号机构格式，且外部数据库无机构数据"
nickname: "TransHarness"
institutions:
- "Huazhong University of Science and Technology"
- "Unicom Data Intelligence, China Unicom"
- "Xiamen University"
- "Beijing Jiaotong University"
collection_added_at: "2026-11-30"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Evolves transferable harness intervention policies from same-task success–failure contrasts on an independent source task
  set: each policy pairs an executable runtime-context trigger with diagnostic reassessment guidance, and candidates must
  pass authoring review, archived cross-task trajectory replay checks with a failure-preferential activation gate, and three
  independent semantic generalization criteria before being composed and frozen for target benchmarks.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "Artifact validation"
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
