---
title: "HarnessBank: Semantic Gene-Bank Search with Gated Verification for Agent-Harness Self-Evolution"
authors:
- "Xiaotian Luo"
- "Dizhan Xue"
- "Fengxingyu Wang"
- "Chuanrui Hu"
- "Yafeng Deng"
institutions:
- "EverMind AI 2Shanda Group {xiaotian.luo, dizhan.xue, ethan.wang}@evermind.ai, {chuanrui.hu, dengyafeng}@shanda.com"
year: 2026
published_at: "2026-07-15T10:26:26Z"
updated_at: "2026-07-30T08:41:14Z"
abstract: |-
  Large Language Models (LLMs) have enabled capable agents across diverse applications. Beyond the foundation model, the performance of an agent is governed by the surrounding agent harness, including prompts, tools, control loops, etc. Automatically evolving this harness offers a promising pathway to agent improvement, yet existing approaches typically rely on greedy candidate selection and noisy self-generated feedback, rendering their gains susceptible to search collapse, task-specific overfitting, and poor verifiability. To tackle these challenges, we introduce HarnessBank, a trustworthy agent-harness self-evolution framework that pairs a task agent with a separate evolver agent for iterative failure diagnosis, harness generation, and evolution verification. HarnessBank maintains a Harness Gene Bank composed of high-performing harnesses of different semantic coordinates. Those harnesses are reinvented, recombined, screened, and selected during the self-evolution procedure. Moreover, we propose a Gated Harness Screening mechanism to efficiently filter high-quality harnesses and reduce the cost of evaluating numerous offspring harnesses. Across seven agent benchmarks, HarnessBank produces consistent performance improvements from 5.1% to 15.4%. Cross-model experiments further verify that the improvements come from the model-specific self-evolving process, instead of a universally optimal harness. Our code will be publicly available upon acceptance.
arxiv_id: "2607.13683"
doi: "10.48550/arXiv.2607.13683"
url: "https://arxiv.org/abs/2607.13683v2"
pdf: "https://arxiv.org/pdf/2607.13683v2"
research_directions:
- "Natural Language Processing"
- "Evolutionary Algorithms and Applications"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "LLM agents"
- "fault diagnosis"
- "overfitting"
arxiv_categories:
- "cs.CL"
citation_count: 44
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:46:08Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:46:03Z"
nickname: "HarnessBank"
collection_added_at: "2026-09-07"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Maintains a semantically diverse bank of high-performing harnesses, reinvents or recombines their mechanisms, and admits
  offspring only after gated verification.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  mode:
  - "Offline"
  topology:
  - "Graph"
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
  - "LLM-as-a-judge"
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
