---
title: "Huxley-Gödel Machine: Human-Level Coding Agent Development by an Approximation of the Optimal Self-Improving Machine"
nickname: "HGM"
authors:
- "Wenyi Wang"
- "Piotr Piękos"
- "Li Nanbo"
- "Firas Laakom"
- "Yimeng Chen"
- "Mateusz Ostaszewski"
- "Mingchen Zhuge"
- "Jürgen Schmidhuber"
institutions:
- "King Abdullah University of Science and Technology (KAUST)"
year: 2025
published_at: "2025-10-24T16:19:41Z"
updated_at: "2025-10-29T13:57:25Z"
collection_added_at: "2026-09-22"
venue: "ICLR 2026 Oral"
publication_status: "accepted"
abstract: "Recent studies operationalize self-improvement through coding agents that edit their own codebases. They grow a tree of self-modifications through expansion strategies that favor higher software engineering benchmark performance, assuming that this implies more promising subsequent self-modifications. However, we identify a mismatch between the agent's self-improvement potential (metaproductivity) and its coding benchmark performance, namely the Metaproductivity-Performance Mismatch. Inspired by Huxley's concept of clade, we propose a metric ($\\mathrm{CMP}$) that aggregates the benchmark performances of the descendants of an agent as an indicator of its potential for self-improvement. We show that, in our self-improving coding agent development setting, access to the true $\\mathrm{CMP}$ is sufficient to simulate how the Gödel Machine would behave under certain assumptions. We introduce the Huxley-Gödel Machine (HGM), which, by estimating $\\mathrm{CMP}$ and using it as guidance, searches the tree of self-modifications. On SWE-bench Verified and Polyglot, HGM outperforms prior self-improving coding agent development methods while using fewer allocated CPU hours. Last but not least, HGM demonstrates strong transfer to other coding datasets and large language models. The agent optimized by HGM on SWE-bench Verified with GPT-5-mini and evaluated on SWE-bench Lite with GPT-5 achieves human-level performance, matching the best officially checked results of human-engineered coding agents. Our code is publicly available at https://github.com/metauto-ai/HGM."
summary: "Uses descendant performance to estimate a coding agent's self-improvement potential, guiding which archived agents rewrite themselves and which receive further evaluation."
doi: "10.48550/arXiv.2510.21614"
url: "https://arxiv.org/abs/2510.21614v3"
pdf: "https://arxiv.org/pdf/2510.21614v3"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
arxiv_categories:
- "cs.AI"
arxiv_id: "2510.21614"
github:
- "https://github.com/metauto-ai/HGM"
- "https://github.com/intel/auto-round"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  mode:
  - "Offline"
  topology:
  - "Tree"
  selection:
  - "Artifact validation"
  - "Benchmark score"
  updater:
  - "Joint"
  source:
  - "Benchmark"
  - "Executable verifier"
  - "LLM-generated tests"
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

根据后代版本的表现估计编码智能体的自我改进潜力，据此选择哪些历史版本继续修改自身代码、哪些版本值得追加评测。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
