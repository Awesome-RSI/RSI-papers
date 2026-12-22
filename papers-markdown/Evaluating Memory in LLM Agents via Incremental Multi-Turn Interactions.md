---
title: "Evaluating Memory in LLM Agents via Incremental Multi-Turn Interactions"
authors:
- "Yuanzhe Hu"
- "Yu Wang"
- "Julian McAuley"
year: 2025
published_at: "2025-07-07T17:59:54Z"
updated_at: "2026-06-28T17:25:01Z"
abstract: |-
  Recent benchmarks for Large Language Model (LLM) agents primarily focus on evaluating reasoning, planning, and execution capabilities, while another critical component-memory, encompassing how agents memorize, update, and retrieve long-term information-is under-evaluated due to the lack of benchmarks. We term agents with memory mechanisms as memory agents. In this paper, based on classic theories from memory science and cognitive science, we identify four core competencies essential for memory agents: accurate retrieval, test-time learning, long-range understanding, and selective forgetting. Existing benchmarks either rely on limited context lengths or are tailored for static, long-context settings like book-based QA, which do not reflect the interactive, multi-turn nature of memory agents that incrementally accumulate information. Moreover, no existing benchmarks cover all four competencies. We introduce MemoryAgentBench, a new benchmark specifically designed for memory agents. Our benchmark transforms existing long-context datasets and incorporates newly constructed datasets into a multi-turn format, effectively simulating the incremental information processing characteristic of memory agents. By carefully selecting and curating datasets, our benchmark provides comprehensive coverage of the four core memory competencies outlined above, thereby offering a systematic and challenging testbed for assessing memory quality. We evaluate a diverse set of memory agents, ranging from simple context-based and retrieval-augmented generation (RAG) systems to advanced agents with external memory modules and tool integration. Empirical results reveal that current methods fall short of mastering all four competencies, underscoring the need for further research into comprehensive memory mechanisms for LLM agents.
arxiv_id: "2507.05257"
doi: "10.48550/arXiv.2507.05257"
url: "https://arxiv.org/abs/2507.05257v4"
pdf: "https://arxiv.org/pdf/2507.05257v4"
github:
- "https://github.com/camel-ai/owl"
- "https://github.com/kingjulio8238/Memary"
- "https://github.com/memodb-io/memobase"
- "https://github.com/browser-use/browser-use"
- "https://github.com/HUST-AI-HYZ/MemoryAgentBench"
research_directions:
- "Natural Language Processing"
- "Artificial Intelligence"
- "Topic Modeling"
research_keywords:
- "Large Language Models"
- "Reasoning"
- "Retrieval-Augmented Generation"
- "AI Agents"
- "selective forgetting"
- "memory agents"
- "LLM agents"
- "multi-turn interaction"
- "long-term memory"
- "tool integration"
- "benchmark"
arxiv_categories:
- "cs.CL"
- "cs.AI"
citation_count: 475
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:40:01Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:39:55Z"
warnings:
- "未识别到机构；该论文可能未使用编号机构格式，且外部数据库无机构数据"
nickname: "MemoryAgentBench"
institutions:
- "University of California, San Diego"
collection_added_at: "2026-08-19"
tags:
- "Memory"
- "Continual Learning"
- "Self-Evolution"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
  mode:
  - "Offline"
collection_metadata:
  collection: "awesome-rsi"
  type: "benchmark"
---

## 摘要

现有大语言模型智能体基准主要评测推理、规划和执行，而记忆——即智能体如何记住、更新和检索长期信息——由于缺少合适基准而评估不足。本文依据记忆科学和认知科学理论，总结出记忆智能体的四项核心能力：准确检索、测试时学习、长程理解和选择性遗忘。已有基准要么上下文长度有限，要么为书籍问答等静态长上下文场景设计，不能体现记忆智能体在多轮交互中逐步积累信息的特点，也没有任何基准同时覆盖上述四项能力。MemoryAgentBench 将已有长上下文数据集和新构建的数据集转换为多轮形式，模拟增量信息处理过程，并通过精心选择的数据全面覆盖四项记忆能力。研究评测了从简单上下文与 RAG 系统，到集成外部记忆模块和工具的多类记忆智能体。结果表明，当前方法都无法同时掌握全部四项能力，仍需要更完整的智能体记忆机制。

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
