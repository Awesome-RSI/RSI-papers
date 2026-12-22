---
title: "VERSE: Verified Self-Evolving Optimizer for Agent Harnesses"
authors:
- "Zekai Wang"
- "Yingqiang Ge"
- "Zekun Wang"
- "Hai Wang"
- "Yuhui Xu"
- "Joshua Frandsen"
- "Shancong Fu"
- "Ashia C. Wilson"
- "Chandan K. Reddy"
institutions:
- "MIT 2Amazon"
year: 2026
published_at: "2026-10-02T00:16:30Z"
updated_at: "2026-10-02T00:16:30Z"
abstract: |-
  Harness evolution improves an LLM agent's prompts, tools, and workflow, while the optimizer's own tools and procedures often remain fixed. We study whether an optimizer can improve another agent more effectively by also improving how it diagnoses failures, develops edits, and tests their effects. Two observations guide our design. In a controlled study, optimizer self-evolution fails to improve performance without execution-based verification, but achieves the best result of that study when verification is available. Across five executors, self-evolving optimizers build their own tools for failure analysis, verification, training audits, and workflow control. Motivated by these findings, we introduce VERSE, a Verified Self-Evolving optimizer for agent harnesses. VERSE lets the optimizer test draft edits, replay failures, and perturb suspected steps before submission, while tracking fixes and regressions across rounds. Using this feedback, the optimizer revises both the executor harness and its own prompts, skills, tools, hooks, and notes, while the weights of the optimizer and executor models stay fixed. Under a shared protocol with disjoint training, validation, and test tasks, VERSE improves all four evaluated harness optimizers on held-out SWE-rebench tasks and newer out-of-distribution tasks in five languages. Its best validation-selected harness reaches 42.3% and 37.7% accuracy, respectively, against 39.2% and 29.3% for the strongest baselines. Code is available at https://github.com/wzekai/VERSE.
arxiv_id: "2610.02616"
doi: "10.48550/arXiv.2610.02616"
url: "https://arxiv.org/abs/2610.02616v1"
pdf: "https://arxiv.org/pdf/2610.02616v1"
github:
- "https://github.com/wzekai/VERSE"
- "https://github.com/wzekai/VERSEcontains"
research_directions:
- "Artificial Intelligence"
- "Natural Language Processing"
- "Machine Learning"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "AI Agents"
arxiv_categories:
- "cs.AI"
- "cs.CL"
- "cs.LG"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:53:41Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "VERSE"
collection_added_at: "2026-10-28"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Lets a harness optimizer verify draft edits, replay failures, and track regressions while revising both the executor harness
  and its own tools and procedures; selects the final executor on separate validation tasks.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  mode:
  - "Offline"
  topology:
  - "Graph"
  selection:
  - "Artifact validation"
  - "Benchmark score"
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
