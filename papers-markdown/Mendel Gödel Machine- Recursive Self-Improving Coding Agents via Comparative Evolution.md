---
title: "Mendel Gödel Machine: Recursive Self-Improving Coding Agents via Comparative Evolution"
authors:
- "Changzhi Liu"
- "Yilun Liu"
- "Sikuan Yan"
- "Volker Tresp"
- "Yunpu Ma"
year: 2026
published_at: "2026-08-07T16:46:44Z"
updated_at: "2026-08-07T16:46:44Z"
abstract: |-
  Self-improving coding agents that iteratively rewrite their own source code have demonstrated impressive performance on coding tasks. However, existing solutions generally derive self-modification from a single failure trajectory at a time, overlooking rich comparative signals available in the agent's expanding archive of past attempts. According to Mendelian principles of controlled inheritance, we introduce Mendel Gödel Machine (MGM). In addition to the general single-trajectory clonal mutation, MGM includes two new types of self-modification that better utilizes evidences accumulated: the reaction-norm mutation edits an agent based on its trajectories on multiple tasks simultaneously, and the cross-lineage hybridization edits an agent using the trajectory of a reference agent from another lineage on the same task. Under an additive fitness landscape model, we prove theoretically and demonstrate via controlled surrogate simulation that the new strategies facilitate a faster and better convergence over single-trajectory baselines. Experiments on SWE-bench and Polyglot confirm MGM's consistent improvement in performance, efficiency, and generalizability.
arxiv_id: "2608.07645"
doi: "10.48550/arXiv.2608.07645"
url: "https://arxiv.org/abs/2608.07645v1"
pdf: "https://arxiv.org/pdf/2608.07645v1"
github:
- "https://github.com/RealLcz/MGM"
- "https://github.com/jennyzzt/dgm"
research_directions:
- "Artificial Intelligence"
- "Machine Learning"
- "Evolutionary Algorithms and Applications"
research_keywords:
- "Self-Evolving Models"
- "comparative evolution"
- "Mendelian inheritance"
- "polyglots"
- "clonal mutations"
- "self-modification"
- "SWE-bench"
- "fitness landscape"
arxiv_categories:
- "cs.AI"
- "cs.LG"
citation_count: 24
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:47:38Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:47:30Z"
warnings:
- "未识别到机构；该论文可能未使用编号机构格式，且外部数据库无机构数据"
nickname: "Mendel Gödel Machine"
institutions:
- "University of Electronic Science and Technology of China"
- "Ludwig Maximilian University of Munich"
- "Munich Center for Machine Learning"
collection_added_at: "2026-08-31"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Improves coding-agent descendants using evidence from several tasks or from another lineage, adding reaction-norm mutation
  and cross-lineage hybridization to archive search.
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
  - "Combined metrics"
  updater:
  - "Joint"
  source:
  - "Benchmark"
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
