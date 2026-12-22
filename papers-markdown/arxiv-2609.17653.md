---
title: "Reflect, Revise, Reuse: Training-Free Skill Evolution for GUI Agents"
nickname: "EvoSkill-GUI"
authors:
- "Bofan Chen"
- "Boxuan Zhang"
- "Fei Tang"
- "Zhengxi Lu"
- "Yong Du"
- "Tongbo Chen"
- "Weiming Lu"
- "Jun Xiao"
- "Yueting Zhuang"
- "Yongliang Shen"
institutions:
- "Zhejiang University"
- "University of Electronic Science and Technology of China"
- "Zhejiang University 2UESTC"
year: 2026
published_at: "2026-09-15T17:24:06Z"
updated_at: "2026-09-15T17:24:06Z"
collection_added_at: "2026-09-22"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "GUI agents execute long-horizon tasks on dynamic graphical user interfaces, where pop-ups, delayed loads, and relocated widgets routinely invalidate plans fixed before execution. Recent agent-skill frameworks encapsulate reusable procedural knowledge to mitigate this, yet existing skill designs are largely developed without targeting GUI execution dynamics and treat skills as static artifacts produced before deployment rather than living procedural knowledge that improves through it. We argue that what GUI agents need is not better static skills, but skills that can be revised from execution feedback at deployment time, without additional training. We propose \\textbf{EvoSkill-GUI}, a training-free framework in which each skill is a structured multi-file package containing retrieval metadata, executable plans, backup localization, failure-recovery rules, accessibility utilities, and failure cases. EvoSkill-GUI operates through a \\textbf{\\emph{reflect-revise-reuse}} loop: the executor performs instant in-rollout revisions, an isolated critic diagnoses failed trajectories under strict information isolation, and the executor edits specific skill files through a restricted tool interface. Across MobileWorld, AndroidWorld, and OSWorld, three mainstream GUI benchmarks spanning mobile and desktop platforms, EvoSkill-GUI consistently improves multiple base models without any training, with maximum gains of $+16.2\\%$, $+6.0\\%$, and $+10.5\\%$ respectively, and evolved skill libraries continue to benefit related tasks rather than being rebuilt from scratch. Our code is available at https://github.com/ZJU-REAL/EvoSkill-GUI."
summary: "Revises reusable GUI skill packages during execution and after trajectory-level critique, storing improved procedures and recovery experience for similar later tasks."
doi: "10.48550/arXiv.2609.17653"
url: "https://arxiv.org/abs/2609.17653v1"
pdf: "https://arxiv.org/pdf/2609.17653v1"
research_directions:
- "Machine Learning"
- "Artificial Intelligence"
arxiv_categories:
- "cs.LG"
- "cs.AI"
arxiv_id: "2609.17653"
github:
- "https://github.com/ZJU-REAL/EvoSkill-GUI"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Online"
  topology:
  - "Sequential"
  selection:
  - "Instance result"
  updater:
  - "Self"
  source:
  - "Environment"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-score"
  - "LLM-as-a-judge"
  - "Other"
  frequency:
  - "Event"
  - "Trajectory"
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

在 GUI 执行过程中以及完整轨迹复盘后修改可复用 Skill 包，将改进后的操作流程和故障恢复经验留给后续相似任务。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
