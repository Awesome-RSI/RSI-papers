---
title: "EvoMemBench: Benchmarking Agent Memory from a Self-Evolving Perspective"
authors:
- "Yuyao Wang"
- "Zhongjian Zhang"
- "Mo Chi"
- "Kaichi Yu"
- "Yuhan Li"
- "Miao Peng"
- "Bing Tong"
- "Chen Zhang"
- "Yan Zhou"
- "Jia Li"
institutions:
- "Hong Kong University of Science and Technology (Guangzhou)"
- "Createlink Technology"
- "Beijing University of Posts and Telecommunications"
- "Beijing Institute of Technology ✉Primary contact:jialee@hkust-gz.edu.cn"
year: 2026
published_at: "2026-05-18T13:54:38Z"
updated_at: "2026-10-30T08:21:19Z"
abstract: |-
  Recent benchmarks for Large Language Model (LLM) agents mainly evaluate reasoning, planning, and execution. However, memory is also essential for agents, as it enables them to store, update, and retrieve information over time. This ability remains under-evaluated, largely because existing benchmarks do not provide a systematic way to assess memory mechanisms. In this paper, we study agent memory from a self-evolving perspective and introduce EvoMemBench, a unified benchmark organized along two axes: memory scope (in-episode vs. cross-episode) and memory content (knowledge-oriented vs. execution-oriented). We compare 15 representative memory methods with strong long-context baselines under a standardized protocol. Results show that current memory systems are still far from a general solution: long-context baselines remain highly competitive, memory helps most when the current context is insufficient or tasks are difficult, and no single memory form works consistently across all settings. Retrieval-based methods remain strong for knowledge-intensive settings, whereas procedural and long-term memory methods are more effective for execution-oriented tasks when their stored experience matches the task structure. We hope EvoMemBench facilitates future research on more effective memory systems for LLM-based agents. Our dataset and code are available at https://github.com/DSAIL-Memory/EvoMemBench.
arxiv_id: "2605.18421"
doi: "10.48550/arXiv.2605.18421"
url: "https://arxiv.org/abs/2605.18421v3"
pdf: "https://arxiv.org/pdf/2605.18421v3"
github:
- "https://github.com/DSAIL-Memory/EvoMemBench"
research_directions:
- "Natural Language Processing"
- "Artificial Intelligence"
- "Machine Learning"
- "AI-based Problem Solving and Planning"
research_keywords:
- "Large Language Models"
- "Reasoning"
- "Self-Evolving Models"
- "procedural memory"
- "LLM agents"
- "agent memory"
- "memory content"
- "long-term memory"
- "benchmarking"
- "long-context LLMs"
arxiv_categories:
- "cs.CL"
- "cs.AI"
- "cs.LG"
citation_count: 37
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:43:36Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:43:31Z"
nickname: "EvoMemBench"
collection_added_at: "2026-08-19"
tags:
- "Memory"
- "Self-Evolution"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
  mode:
  - "Online"
  - "Streaming"
collection_metadata:
  collection: "awesome-rsi"
  type: "benchmark"
---

## 摘要

现有大语言模型智能体基准主要评测推理、规划和执行，但同样关键的记忆能力仍缺少系统评估。EvoMemBench 从自我演化视角研究智能体记忆，并沿两个维度组织统一基准：记忆范围分为 episode 内与跨 episode，记忆内容分为知识型与执行型。研究在统一协议下比较 15 种代表性记忆方法和强长上下文基线。结果显示，当前记忆系统距离通用方案仍很远：长上下文基线依然非常有竞争力；只有当现有上下文不足或任务较难时，记忆的帮助才最明显；也没有任何一种记忆形式能在所有设置中稳定奏效。在知识密集型场景中，基于检索的方法仍然强势；而在保存经验与任务结构相匹配时，流程记忆和长期记忆更适合执行型任务。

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
