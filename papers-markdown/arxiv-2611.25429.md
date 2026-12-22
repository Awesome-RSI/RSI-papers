---
title: "Evolve Where It Matters: Coverage-Guided Self-Evolution of Agent Skills"
nickname: "SkillPlumber"
authors:
- "Boyin Tan"
- "Jiadong Zhang"
- "Xiaosong Ma"
- "Chun Jason Xue"
- "Xiaowei Huang"
- "Youcheng Sun"
institutions:
- "Mohamed bin Zayed University of Artificial Intelligence"
- "University of Liverpool"
- "Mohamed bin Zayed University of Artificial Intelligence 2University of Liverpool {boyin.tan, jiadong.zhang, xiaosong.ma, jason.xue, youcheng.sun}@mbzuai.ac.ae"
year: 2026
published_at: "2026-11-19T03:11:24Z"
updated_at: "2026-11-19T03:11:24Z"
collection_added_at: "2026-11-27"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Agent skills package procedural knowledge as natural-language instructions, and a skill helps only when its instructions are correct and properly followed by the agent. Self-evolving agents revise their own skills from the runs they make, but existing methods judge each run as a whole, by its outcome or by where it went wrong, and cannot tell whether a failure comes from a wrong instruction or from one the agent did not follow. Instruction-level coverage was introduced to test skills and labels each instruction of a run as follow, not-follow, or not covered, which separates these causes. We leverage it for skill self-evolution with SkillPlumber, a framework in which an agent evolves its own skills where coverage shows they fall short. A persistent root cause analysis agent turns each label into a revision question and checks each revision against the next run, while a maintainer distills investigations across tasks into a shared strategy library. Across three benchmarks and three executors, SkillPlumber solves 64.7% to 70.5% of the tasks, 25.6 to 30.4 percentage points higher than the initial skill and 8.7 to 14.0 percentage points higher than the strongest baseline, and removing coverage reduces recovered failures by 20.8% on SkillsBench with GPT-5.5."
summary: "Guides skill self-evolution with instruction-level coverage that labels each skill instruction after a run as follow, not-follow, or not covered without seeing the verifier outcome: a persistent root-cause analysis (RCA) agent turns these labels into targeted revision questions, reviews its prior hypothesis against the next fresh execution, and can revisit earlier versions or retract ineffective edits while a cross-task maintainer distills investigative strategies."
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
arxiv_id: "2611.25429"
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

利用指令级覆盖率引导技能自演化：裁判模型在不看验证器结果的情况下将技能中的每条指令标注为已遵循（follow）、未遵循（not-follow）或未触发（not covered），持久化的根因分析（RCA）智能体据此区分“指令有误”与“指令未被遵循”以定向修订技能，在下一轮全新执行后复核假设并可回看历史版本撤回无效修改，同时由跨任务维护器提炼共享排查策略。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
