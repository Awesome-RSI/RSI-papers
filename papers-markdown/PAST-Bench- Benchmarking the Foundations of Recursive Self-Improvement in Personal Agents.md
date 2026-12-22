---
title: "PAST-Bench: Benchmarking the Foundations of Recursive Self-Improvement in Personal Agents"
authors:
- "Shuhan Xue"
- "Zixin Ding"
- "Yichen Shen"
- "Yinjie Wang"
- "Zhenfei Yin"
- "Yingcheng Wu"
- "Yuxin Chen"
- "Mengdi Wang"
- "Ling Yang"
year: 2026
published_at: "2026-08-04T17:58:05Z"
updated_at: "2026-08-04T17:58:05Z"
abstract: |-
  Recursive self-improvement requires agents to turn accumulated experience into better future behavior. Personal AI agents offer a concrete setting for studying this capability because they retain preferences, task histories, tool routines, and learned skills across sessions. Yet whether retained experience actually improves them over time has not been systematically tested. We introduce PAST-Bench, a benchmark designed to isolate this question. Each agent runs through ordered sequences of fresh-session tasks under matched conditions that turn retained experience on and off. It spans 26 scenarios and 204 episodes across memory, procedural reuse, information gathering, and update. We report both later-task gains and whether those gains follow the intended save, retrieve, and update pathway. Across seven base models and four agent frameworks, improvement is real but uneven across capabilities. Agents with the same headline gain can differ markedly in whether that gain is supported by evidence of the intended pathway. Guided by these findings, we develop Hermes+, which extends Hermes with five targeted interventions across stages of the agent loop. Hermes+ raises the average gain from retained experience and provides clearer pathway evidence, with its strongest improvement on tasks requiring outdated state to be replaced, although the effect remains capability- and model-dependent. Together, PAST-Bench and Hermes+ provide an evaluation and diagnostic foundation for studying how persistent agents can progress from retaining experience to systematically improving through it. Code: https://github.com/Gen-Verse/PAST-Bench
arxiv_id: "2608.04003"
doi: "10.48550/arXiv.2608.04003"
url: "https://arxiv.org/abs/2608.04003v1"
pdf: "https://arxiv.org/pdf/2608.04003v1"
github:
- "https://github.com/Gen-Verse/PAST-Bench"
- "https://github.com/agent0ai/agent-zero"
- "https://github.com/zeroclaw-labs/zeroclaw"
- "https://github.com/HKUDS/nanobot"
- "https://github.com/NousResearch/hermes-agent"
- "https://github.com/openclaw/openclaw"
research_directions:
- "Natural Language Processing"
- "AI-based Problem Solving and Planning"
research_keywords:
- "Self-Evolving Models"
- "AI Agents"
- "recursive self-improvement"
- "personal AI agents"
- "Hermes"
- "memory retention"
- "agent evaluation benchmarks"
arxiv_categories:
- "cs.CL"
citation_count: 30
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:47:05Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:46:58Z"
warnings:
- "未识别到机构；该论文可能未使用编号机构格式，且外部数据库无机构数据"
nickname: "PAST-Bench"
institutions:
- "Princeton University"
collection_added_at: "2026-08-19"
tags:
- "Self-Evolution"
- "Memory"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Skill"
  - "Memory"
  mode:
  - "Online"
  - "Repeated / iterative"
collection_metadata:
  collection: "awesome-rsi"
  type: "benchmark"
---

## 摘要

递归自我改进要求智能体把积累的经验转化为更好的未来行为。个人 AI 智能体会跨会话保留偏好、任务历史、工具使用习惯和已学技能，因此为研究这一能力提供了具体场景，但保留经验是否真能让它们持续变好，还缺少系统检验。PAST-Bench 通过匹配条件下开启或关闭经验保留，让智能体依次完成一系列全新会话任务，从而隔离经验带来的效果。基准覆盖记忆、流程复用、信息收集与信息更新四类能力，共包含 26 个场景和 204 个 episode；既报告后续任务增益，也检验增益是否确实沿预期的保存、检索和更新路径产生。对 7 个基础模型和 4 个智能体框架的评测显示，改进确实存在，但不同能力上的表现并不均衡；即使总体增益相同，背后的预期路径证据也可能相差很大。基于这些发现，作者提出 Hermes+，在智能体循环的不同阶段加入 5 项针对性干预。Hermes+ 提高了保留经验的平均增益，也提供了更清晰的路径证据，尤其擅长需要替换过时状态的任务，但效果仍受能力类型和模型影响。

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
