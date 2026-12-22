---
title: "Teaching the Harness: Student-Aware Skill Transfer for LLM Agents"
nickname: "SAT"
authors:
- "Chang Liu"
- "Bo Wu"
institutions:
- "Colorado School of Mines"
year: 2026
published_at: "2026-11-09T19:23:42Z"
updated_at: "2026-11-09T19:23:42Z"
collection_added_at: "2026-11-16"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Effective teaching requires reasoning about the learner as well as the task, a capacity that Theory of Mind describes as inferring another agent's latent state from its behavior. We ask whether a stronger LLM teaches a fixed student better when it applies this principle. The student is an LLM agent acting through a harness that fixes its tools, context, and action budget, so a procedure that helps one model can exhaust the budget of another. We introduce Student-Aware Teaching (SAT). The teacher builds a learner model that pairs an empirical profile with hypotheses about the student's limitations, tests these hypotheses with diagnostic probes, and writes reusable skills for the diagnosed failures. A skill enters the library only after it raises success on matched development tasks. With Claude-Sonnet-5 teaching DeepSeek-V4-Flash, SAT reaches 86.46% task success across four primary runs, leading both a profile-free teacher with the same framework (81.04%) and the untaught student (75.00%) in each run. Removing the analytical learner model lowers both prediction and success, and under misleading learner profiles none of the 48 candidate skills passes admission. When DeepSeek-V4-Flash and Gemini-3.8-Flash exchange libraries, each performs better with its own. Saved libraries keep average gains of up to 11.1 points after the teacher leaves. The benefit depends on a student that can follow instructions and a deployment route that delivers them."
summary: "Pairs a stronger teacher model with a fixed student and harness: across teaching rounds, the teacher maintains an empirical profile and analytical hypotheses about the student's execution limits, tests hypotheses with controlled diagnostic probes that vary task properties such as inventory size, and proposes category-scoped advisory skills that enter the library only when they improve average verifier success on matched development tasks."
doi: "10.48550/arXiv.2611.13144"
url: "https://arxiv.org/abs/2611.13144v1"
pdf: "https://arxiv.org/pdf/2611.13144v1"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Large Language Models"
- "Reasoning"
- "AI Agents"
- "LLM agents"
- "Agent skills"
- "Machine teaching"
- "Theory of mind"
- "Agent harnesses"
arxiv_categories:
- "cs.AI"
arxiv_id: "2611.13144"
github:
- "https://github.com/anthropics/claude-code"
- "https://github.com/earendil-works/pi"
- "https://github.com/openai/codex"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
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
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

由更强的教师模型面向固定的学生模型与 Harness 开展多轮教学：教师维护学生执行表现的经验画像与关于执行限制的分析假设，通过改变库存规模等任务属性的受控诊断探测检验假设，并针对具体任务类别编写建议性技能，候选技能仅在匹配开发任务上的平均验证通过率高于无技能基线时入库。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
