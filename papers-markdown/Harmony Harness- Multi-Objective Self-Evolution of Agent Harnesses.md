---
title: "Harmony Harness: Multi-Objective Self-Evolution of Agent Harnesses"
authors:
- "Weichen Yu"
- "Lesly Miculicich"
- "Bhavana Dalvi Mishra"
- "Jiefeng Chen"
- "Shuo Li"
- "Matt Fredrikson"
- "Tomas Pfister"
- "Long T. Le"
institutions:
- "The Pareto frontier is the set of non-dominated solutions for which no objective can be improved without degrading at least\
  \ one other objective. Corresponding author(s): wyu3@andrew.cmu.edu, lmiculicich@google.com, and longtle@google.com"
- "Carnegie Mellon University"
- "Google DeepMind Recent work on self-evolving LLM agents treats the agent harness as an optimization target that can be\
  \ iteratively improved through execution feedback. Existing approaches, however, largely optimize a single objective and\
  \ evolve the harness as a monolithic artifact, limiting their ability to handle competing goals and to separate transferable\
  \ design from environment-specific adaptation. We introduceHarmony Harness, a framework formulti-objective, compositional\
  \ harness evolution.Harmony Harness formulates harness evolution as a multi-objective optimization problem and uses decomposition-based\
  \ evolutionary search to maintain solutions across different regions of the Pareto frontier, avoiding reliance on a hand-designed\
  \ structural diversity metric for repository-scale harnesses. In parallel, we introduce factorized evolution operators that\
  \ separately refine general-purpose harness mechanisms and benchmark-specific adaptations, together with a dynamic composition\
  \ workflow that integrates them at inference time. Across SecRepoBench and BaxBench,Harmony Harnessconsistently outperforms\
  \ strong harness-evolution baselines, with gains exceeding 10% on both benchmarks. Our results show that explicitly modeling\
  \ both objective trade-offs and harness structure yields substantially stronger and more transferable agent evolution than\
  \ existing single-objective, monolithic approaches. 1. Introduction A deployed LLM agent wraps a base model in aharness:\
  \ the system prompt, tool set, agent loop, verification gates, and orchestration that collectively determine how underlying\
  \ capabilities translate into task outcomes. Recent work onself-evolving harnessesallows agents to iteratively modify this\
  \ infrastructure from execution feedback (Hu et al., 2025a; Zhuge et al., 2024; Zhang et al., 2026b; Robeyns et al., 2025;\
  \ Zhang et al., 2026a; Qiu et al., 2025; Lee et al., 2026). Existing approaches, however, optimize solely around asingle\
  \ scalar objective, such as pass rate on a benchmark.Harness self-evolution undermultipleobjectives, in particular withsafetytreated\
  \ as an independent axis rather than folded into the success signal, remains unaddressed. Extending harness self-evolution\
  \ from a single objective to multiple objectives is not as simple as adding another reward signal. The challenge arises\
  \ fromthe structure of the Pareto frontier and the possibility of genuine trade-offs between objectives. Consider functionality\
  \ and safety. At first glance, the two appear aligned: a stronger coding agent should ideally produce code that both passes\
  \ its tests and resists exploitation. Yet this alignment need not hold throughout the space of possible harnesses. A harness\
  \ may improve pass rate by relaxing a verification gate, for example, or improve security by rejecting behaviors that are\
  \ nevertheless required for functional correctness. Once such conflicts emerge, the evolution procedure must explicitly\
  \ determine how they should be resolved. Existing formulations handle such tensions poorly: linear scalarization provably\
  \ misses non-convex Paretoregions1 regardlessofweightchoices, and, evenwherethefrontierisconvex, itwilltradeapoint of one\
  \ objective for a cheaper point of the other; delegating trade-offs to the agent leaves compromises"
year: 2026
published_at: "2026-10-10T20:06:59Z"
updated_at: "2026-10-10T20:06:59Z"
abstract: |-
  Recent work on self-evolving LLM agents treats the agent harness as an optimization target that can be iteratively improved through execution feedback. Existing approaches, however, largely optimize a single objective and evolve the harness as a monolithic artifact, limiting their ability to handle competing goals and to separate transferable design from environment-specific adaptation. We introduce Harmony Harness, a framework for multi-objective, compositional harness evolution. Harmony Harness formulates harness evolution as a multi-objective optimization problem and uses decomposition-based evolutionary search to maintain solutions across different regions of the Pareto frontier, avoiding reliance on a hand-designed structural diversity metric for repository-scale harnesses. In parallel, we introduce factorized evolution operators that separately refine general-purpose harness mechanisms and benchmark-specific adaptations, together with a dynamic composition workflow that integrates them at inference time. Across SecRepoBench and BaxBench, Harmony Harness consistently outperforms strong harness-evolution baselines, with gains exceeding 10% on both benchmarks. Our results show that explicitly modeling both objective trade-offs and harness structure yields substantially stronger and more transferable agent evolution than existing single-objective, monolithic approaches.
arxiv_id: "2610.15150"
doi: "10.48550/arXiv.2610.15150"
url: "https://arxiv.org/abs/2610.15150v1"
pdf: "https://arxiv.org/pdf/2610.15150v1"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "AI Agents"
arxiv_categories:
- "cs.AI"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:54:42Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "Harmony Harness"
collection_added_at: "2026-11-08"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Evolves a coding agent's repository harness for functionality and security by splitting the trade-off into weighted subproblems
  that each keep an incumbent; a proposer diagnoses the parent's failures and edits tools, skills, or control logic in a general
  or benchmark-specific scope, and children that pass smoke tests replace neighboring incumbents they beat.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Tree"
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
