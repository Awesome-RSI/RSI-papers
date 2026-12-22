---
title: "VeRO: A Harness for Agents to Optimize Agents"
authors:
- "Varun Ursekar"
- "Apaar Shanker"
- "Veronica Chatrath"
- "Yuan Xue"
- "Samuel Marc Denton"
year: 2026
published_at: "2026-02-25T23:40:22Z"
updated_at: "2026-06-02T16:57:10Z"
venue: "Proceedings of the 43rd International Conference on Machine Learning, PMLR 306:122980-123012, 2026"
abstract: |-
  An important emerging application of coding agents is agent harness optimization: the iterative improvement of a target agent by editing and evaluating its code. Despite its relevance, the community lacks a systematic understanding of coding agent performance on this task. Harness optimization differs from conventional software engineering: agent harnesses interleave deterministic code with stochastic LLM completions, requiring structured capture of both intermediate execution traces and downstream outcomes. To address these challenges, we introduce (1) VeRO (Versioning, Rewards, and Observations), an outer harness that provides versioned snapshots, budget-controlled evaluation, and structured execution traces of target harnesses, and (2) VeRO-Bench, a benchmark suite of target agents and tasks with reference evaluation procedures. Using VeRO, we conduct an empirical study comparing optimizers across tasks and analyzing which modifications reliably improve target agent harnesses. We release VeRO to support research on agent optimization as a core capability for coding agents. Code is available at https://github.com/scaleapi/vero.
arxiv_id: "2602.22480"
doi: "10.48550/arXiv.2602.22480"
url: "https://arxiv.org/abs/2602.22480v4"
pdf: "https://arxiv.org/pdf/2602.22480v4"
github:
- "https://github.com/scaleapi/vero"
- "https://github.com/krafton-ai/kira"
research_directions:
- "Artificial Intelligence"
- "Natural Language Processing"
- "Machine Learning"
- "Software Engineering Research"
research_keywords:
- "Large Language Models"
- "coding agents"
- "version control"
- "benchmark suite"
- "execution traces"
arxiv_categories:
- "cs.AI"
- "cs.CL"
- "cs.LG"
citation_count: 30
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:41:45Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:41:38Z"
warnings:
- "未识别到机构；该论文可能未使用编号机构格式，且外部数据库无机构数据"
nickname: "VeRO"
institutions:
- "Scale AI"
collection_added_at: "2026-09-07"
tags:
- "Harness Optimization"
- "Self-Evolution"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  mode:
  - "Offline"
collection_metadata:
  collection: "awesome-rsi"
  type: "benchmark"
---

## 摘要

编程智能体的一项新兴应用是 Agent Harness 优化，即通过编辑和评测目标智能体的代码来持续改进它。Harness 优化不同于常规软件工程：Agent Harness 把确定性代码与随机的大语言模型生成交织在一起，因此既要记录中间执行轨迹，也要追踪最终任务结果。为此，本文提出 VeRO（Versioning, Rewards, and Observations），一个为目标 Harness 提供版本快照、受预算约束的评测和结构化执行轨迹的外层 Harness；同时提出 VeRO-Bench，提供一组目标智能体、任务和参考评测流程。作者利用 VeRO 比较不同优化器在多类任务上的表现，并分析哪些修改能够可靠地改善目标 Agent Harness。VeRO 为把智能体优化作为编程智能体的一项核心能力进行系统研究提供了统一基础设施与基准。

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
