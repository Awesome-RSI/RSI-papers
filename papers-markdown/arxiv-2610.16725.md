---
title: "Trace-to-Architecture: Capability Bottleneck Diagnosis for Harness Revision"
nickname: "T2A"
authors:
- "Wenfeng Wang"
- "Jianrui Shi"
- "Mingang Guo"
- "Jiayuan Ma"
- "Yuqi Lu"
- "Jiajun Sun"
- "Guojiang Zhao"
- "Jing Li"
institutions:
- "University of Pennsylvania"
- "Harbin Institute of Technology, Shenzhen"
- "DP Technology"
- "University of Pennsylvania, Philadelphia, USA"
- "Harbin Institute of Technology, Shenzhen, China"
- "DP Technology, Beijing, China"
year: 2026
published_at: "2026-10-12T12:56:13Z"
updated_at: "2026-10-12T12:56:13Z"
collection_added_at: "2026-11-05"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Improving an LLM agent requires knowing what to change when it fails. Similar failures can require different fixes, and resolving one problem can expose another. We introduce Trace-to-Architecture (T2A), a framework that uses execution trajectories to determine what to change in an agent's harness and when those changes apply. A development agent diagnoses failures using execution evidence from successful and failed tasks, revises the corresponding harness components, and then checks whether target tasks improve, selected successful tasks remain successful, and the edits are actually triggered. New execution evidence guides subsequent diagnosis and revision. Across ALFWorld, ScienceWorld, and AppWorld, T2A achieves the highest aggregate score for all three evaluated task agents, exceeding their respective strongest baselines by 6.2--30.3 points. We also integrate T2A's diagnosis and validation procedures into Meta-Harness, improving the resulting harnesses' mean ScienceWorld score by 21.6 points from the same starting harness."
summary: "Has a separate development agent diagnose capability bottlenecks by comparing successful and failed execution traces, then revise the task agent's harness, accepting an edit only when target tasks improve, protected successes hold, and execution records show the edit was triggered."
doi: "10.48550/arXiv.2610.16725"
url: "https://arxiv.org/abs/2610.16725v1"
pdf: "https://arxiv.org/pdf/2610.16725v1"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Large Language Models"
- "AI Agents"
arxiv_categories:
- "cs.AI"
arxiv_id: "2610.16725"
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
  - "Benchmark score"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
  - "Executable verifier"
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

由独立的开发智能体对比成功与失败的执行轨迹，诊断能力瓶颈并修改任务智能体的 Harness；只有目标任务改进、受保护的成功任务不回退，并且执行记录证明修改确实被触发时，才接受这次修改。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
