---
title: "MemoryBench: A Benchmark for Memory and Continual Learning in LLM Systems"
authors:
- "Qingyao Ai"
- "Yichen Tang"
- "Changyue Wang"
- "Jianming Long"
- "Weihang Su"
- "Yiqun Liu"
year: 2025
published_at: "2025-10-20T08:16:12Z"
updated_at: "2026-06-03T04:15:09Z"
abstract: |-
  Scaling up data, parameters, and test-time computation has been the mainstream methods to improve LLM systems (LLMsys), but their upper bounds are almost reached due to the gradual depletion of high-quality data and marginal gains obtained from larger computational resource consumption. Inspired by the abilities of human and traditional AI systems in learning from practice, constructing memory and continual learning frameworks for LLMsys has become an important and popular research direction in recent literature. Yet, existing benchmarks for LLM memory often focus on evaluating the system on homogeneous reading comprehension tasks with long-form inputs rather than testing their abilities to learn from accumulated user feedback in service time. Therefore, we propose a user feedback simulation framework and a comprehensive benchmark covering multiple domains, languages, and types of tasks to evaluate the continual learning abilities of LLMsys. Experiments show that the effectiveness and efficiency of state-of-the-art baselines are far from satisfying, and we hope this benchmark could pave the way for future studies on LLM memory and optimization algorithms. Website: https://memorybench.thuir.cn Code: https://github.com/THUIR/MemoryBench Data: https://huggingface.co/datasets/THUIR/MemoryBench Data-Full: https://huggingface.co/datasets/THUIR/MemoryBench-Full
arxiv_id: "2510.17281"
doi: "10.48550/arXiv.2510.17281"
url: "https://arxiv.org/abs/2510.17281v7"
pdf: "https://arxiv.org/pdf/2510.17281v7"
github:
- "https://github.com/THUIR/MemoryBench"
research_directions:
- "Machine Learning"
- "Artificial Intelligence"
- "Information Retrieval"
- "Domain Adaptation and Few-Shot Learning"
research_keywords:
- "Large Language Models"
- "continual learning"
- "LLM memory"
- "benchmark"
- "learning from practice"
arxiv_categories:
- "cs.LG"
- "cs.AI"
- "cs.IR"
citation_count: 82
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:40:54Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:40:48Z"
warnings:
- "未识别到机构；该论文可能未使用编号机构格式，且外部数据库无机构数据"
nickname: "MemoryBench"
institutions:
- "Tsinghua University"
collection_added_at: "2026-08-19"
tags:
- "Memory"
- "Continual Learning"
- "Self-Evolution"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Memory"
  mode:
  - "Offline"
collection_metadata:
  collection: "awesome-rsi"
  type: "benchmark"
---

## 摘要

扩大数据、参数和测试时计算一直是提升大语言模型系统的主流方法，但随着高质量数据逐渐耗尽、更多算力带来的边际收益下降，这些路径正在接近上限。受人类和传统 AI“从实践中学习”能力的启发，为大语言模型系统构建记忆与持续学习框架成为重要方向。现有记忆基准却多聚焦长输入下同质化的阅读理解任务，而不是检验系统能否在服务期间从不断积累的用户反馈中学习。MemoryBench 提出用户反馈模拟框架，以及覆盖多个领域、语言和任务类型的综合基准，用于评估大语言模型系统的持续学习能力。实验显示，当前先进基线的效果和效率都远未达到令人满意的水平，说明大语言模型记忆与优化算法仍有很大研究空间。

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
