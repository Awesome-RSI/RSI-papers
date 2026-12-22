---
title: "Token-Efficient Agent Skill Evolution via Adaptive Experience Selection and Empirical Convergence"
authors:
- "Wenzhe Zhang"
- "Jiaxin Qi"
- "Jiaying Li"
- "Baisheng Lai"
- "Jianqiang Huang"
institutions:
- "Computer Network Information Center (CNIC) of the Chinese Academy of Sciences (CAS)"
- "Dalian University of Technology"
- "Durham University"
year: 2026
published_at: "2026-12-13T12:13:20Z"
updated_at: "2026-12-13T12:13:20Z"
abstract: |-
  Skill evolution effectively enhances foundation model agents by distilling execution feedback from target tasks into reusable operational rules. However, existing optimizers incur substantial token costs as they process training examples over multiple batches or epochs. We trace this overhead to sample redundancy from untargeted, repeated rollouts and process redundancy from continual revision and validation. To address these issues, we propose Skill Evolution with Selection and Empirical Convergence (Skill-SEC), a token-efficient closed-loop framework. Given a training set, Skill-SEC uses the current Skill and repair history to infer uncovered failure modes before execution and prioritize tasks that test them. It accepts edits when execution evidence supports their transferability and triggers termination once fresh-task outcomes under an unchanged Skill reach empirical stability, avoiding recurrent validation. Across four benchmarks and five foundation models, Skill-SEC achieves performance comparable to strong iterative optimizers, with median reductions in evolution token use of $35.7\times$ relative to SkillOpt and $20.7\times$ relative to SkillOpt-Lite.
arxiv_id: "2612.20695"
doi: "10.48550/arXiv.2612.20695"
url: "https://arxiv.org/abs/2612.20695v1"
pdf: "https://arxiv.org/pdf/2612.20695v1"
research_directions:
- "Machine Learning"
- "Artificial Intelligence"
arxiv_categories:
- "cs.LG"
- "cs.AI"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:59:56Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "Skill-SEC"
collection_added_at: "2026-12-16"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Alternates uniform exploration with Skill-conditioned task selection that ranks unexecuted training tasks by falsifiable
  failure hypotheses, repair-pattern failure rates, diversity, and length, applies atomic Skill edits on failures via contrastive
  empty-Skill diagnosis without validation gating, and resets trailing observation windows on each edit until adjacent windows
  stabilize to stop evolution early.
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
  - "No validation"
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
  - "Non-score"
  - "LLM-as-a-judge"
  - "Other"
  frequency:
  - "Event"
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
