---
title: "Skill$^{\\infty}$: Recursive Self-Improvement for Agent Skill Optimization"
authors:
- "Wangcheng Tao"
- "Zhanglu Yan"
- "Han Wu"
- "Weng-Fai Wong"
year: 2026
published_at: "2026-10-26T13:37:56Z"
updated_at: "2026-10-26T13:37:56Z"
abstract: |-
  Recursive self-improvement (RSI), in which a system also improves the way it improves, is a long-standing aspiration on the path to AGI. Language agents increasingly store procedural knowledge in reusable skills. Optimizing skills offers a direct way to achieve RSI, because the optimization procedure itself can be encoded as a skill. Existing skill optimizers, however, follow a hand-designed procedure. Even methods that evolve a meta-skill confine it to a fixed pipeline and relearn it for each task. We present Skill$^{\infty}$, which makes skill optimization recursively self-improving: a meta agent follows a meta-skill to optimize task skills and optimizes the meta-skill itself using the same procedure. The optimization is agent-led. The meta agent diagnoses execution traces, proposes candidates, requests independent reviews, and allocates the search budget. The meta-skill defines these steps, allowing self-improvement to rewrite them. This meta-skill is also decoupled from task skills, refined on multiple skill optimization tasks and then reused to optimize task skills across diverse domains. As in deployment, skills at both levels are standard packages loaded through native skill discovery. On 83 SkillsBench tasks, Skill$^{\infty}$ reaches a pass rate of 60.7%, compared with 56.4% for human-curated skills and 54.5% for SkillEvolver.
arxiv_id: "2610.35434"
doi: "10.48550/arXiv.2610.35434"
url: "https://arxiv.org/abs/2610.35434v1"
pdf: "https://arxiv.org/pdf/2610.35434v1"
github:
- "https://github.com/taowangcheng/Skill-Infinity"
- "https://github.com/anomalyco/opencode"
- "https://github.com/anthropics/skills"
- "https://github.com/harbor-framework/harbor"
- "https://github.com/openai/codex"
research_directions:
- "Artificial Intelligence"
- "Natural Language Processing"
research_keywords:
- "Self-Evolving Models"
- "AI Agents"
arxiv_categories:
- "cs.AI"
- "cs.CL"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:55:51Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
- "未识别到机构；该论文可能未使用编号机构格式，且外部数据库无机构数据"
nickname: "Skill∞"
institutions:
- "National University of Singapore"
- "City University of Hong Kong"
collection_added_at: "2026-11-01"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  A meta agent follows a meta-skill to diagnose rollouts, propose and review task-skill revisions, and allocate its search
  budget, then optimizes the meta-skill itself with the same procedure.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Skill"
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
  - "Ground truth"
  - "Other"
  frequency:
  - "Batch"
  scope:
  - "General"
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
