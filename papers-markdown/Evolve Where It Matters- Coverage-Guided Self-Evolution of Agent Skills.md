---
title: "Evolve Where It Matters: Coverage-Guided Self-Evolution of Agent Skills"
authors:
- "Boyin Tan"
- "Jiadong Zhang"
- "Xiaosong Ma"
- "Chun Jason Xue"
- "Xiaowei Huang"
- "Youcheng Sun"
institutions:
- "Mohamed bin Zayed University of Artificial Intelligence 2University of Liverpool {boyin.tan, jiadong.zhang, xiaosong.ma,\
  \ jason.xue, youcheng.sun}@mbzuai.ac.ae"
year: 2026
published_at: "2026-11-19T03:11:24Z"
updated_at: "2026-11-19T03:11:24Z"
abstract: |-
  Agent skills package procedural knowledge as natural-language instructions, and a skill helps only when its instructions are correct and properly followed by the agent. Self-evolving agents revise their own skills from the runs they make, but existing methods judge each run as a whole, by its outcome or by where it went wrong, and cannot tell whether a failure comes from a wrong instruction or from one the agent did not follow. Instruction-level coverage was introduced to test skills and labels each instruction of a run as follow, not-follow, or not covered, which separates these causes. We leverage it for skill self-evolution with SkillPlumber, a framework in which an agent evolves its own skills where coverage shows they fall short. A persistent root cause analysis agent turns each label into a revision question and checks each revision against the next run, while a maintainer distills investigations across tasks into a shared strategy library. Across three benchmarks and three executors, SkillPlumber solves 64.7% to 70.5% of the tasks, 25.6 to 30.4 percentage points higher than the initial skill and 8.7 to 14.0 percentage points higher than the strongest baseline, and removing coverage reduces recovered failures by 20.8% on SkillsBench with GPT-5.5.
arxiv_id: "2611.25429"
doi: "10.48550/arXiv.2611.25429"
url: "https://arxiv.org/abs/2611.25429v1"
pdf: "https://arxiv.org/pdf/2611.25429v1"
research_directions:
- "Natural Language Processing"
- "Artificial Intelligence"
research_keywords:
- "Self-Evolving Models"
arxiv_categories:
- "cs.CL"
- "cs.AI"
citation_count: 0
citation_source: "Semantic Scholar"
citation_checked_at: "2026-12-22T09:58:14Z"
metadata_sources:
- "arxiv"
- "pdf"
- "semantic_scholar"
extracted_at: "2026-12-22T09:58:10Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
nickname: "SkillPlumber"
collection_added_at: "2026-11-27"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Guides skill self-evolution with instruction-level coverage that labels each skill instruction after a run as follow, not-follow,
  or not covered without seeing the verifier outcome: a persistent root-cause analysis (RCA) agent turns these labels into
  targeted revision questions, reviews its prior hypothesis against the next fresh execution, and can revisit earlier versions
  or retract ineffective edits while a cross-task maintainer distills investigative strategies.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Skill"
  mode:
  - "Online"
  - "Offline"
  topology:
  - "Sequential"
  - "Graph"
  selection:
  - "Instance result"
  updater:
  - "Teacher"
  source:
  - "Benchmark"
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
  - "Trajectory"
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
