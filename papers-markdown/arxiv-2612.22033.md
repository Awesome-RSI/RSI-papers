---
title: "ExperienceCompiler: Grounding Agent Experience in Verified Instances"
nickname: "ExperienceCompiler"
authors:
- "Hongjun Xu"
- "Jiaxin Bai"
institutions:
- "Hong Kong Baptist University"
year: 2026
published_at: "2026-12-14T11:36:17Z"
updated_at: "2026-12-14T11:36:17Z"
collection_added_at: "2026-12-14"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Agents that solve recurring tasks in stateful environments reuse past work as text rules, retrieved trajectories, or synthesized functions, but a reusable item is rarely kept linked to the executions it came from. Without that link, gains are hard to attribute, revisions break earlier callers, and tools are called outside their scope. We present ExperienceCompiler, which stores each solved request with its initial state, executable trace, and verified final state as an experience instance, and compiles clusters of related instances into parameterized tools that stay linked to their sources. Every revision is replayed against all instances behind a tool, and applicability conditions are derived from the same instances. On WorkBench Revisited, where a strong model builds the library and a weaker model uses it, verified code lifts task success by more than 50 points over prose summaries, and compiled tools match raw-code accuracy with 38.5% to 72.5% fewer completion tokens. Incremental revision reproduces all 47 linked instances in the GLM-5.3 library where matched-budget recompilation reproduces 30. Routing each request by whether it resembles the instances behind a tool reaches 84.9% and 81.3% task success on Qwen3-480B and Qwen2.5-72B, ahead of all 11 external baselines. On tau2-bench retail with DeepSeek-V4-Flash, applicability conditions raise database success from 68.3% to 78.3%."
summary: "Stores each solved task with its initial workspace, executable trace, and verified final state as an experience instance, compiles clusters of related instances into parameterized Python tools that stay linked to all source instances, gates cross-batch tool revisions on signature compatibility and full-cluster sandbox regression replay, and derives nearest-neighbor routing and runtime domain/status guards from the linked instances."
url: "https://arxiv.org/abs/2612.22033v1"
pdf: "https://arxiv.org/pdf/2612.22033v1"
arxiv_categories:
- "cs.CL"
- "cs.AI"
arxiv_id: "2612.22033"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "Artifact validation"
  - "Instance result"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
  - "Executable verifier"
  feedback:
  - "Score"
  - "Binary"
  - "Non-score"
  - "Ground truth"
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
extracted_at: "2026-12-21T06:28:49Z"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

将每个成功求解任务的初始环境状态、可执行轨迹与经验证的最终状态存为经验实例，把相似实例聚类编译为与全部源实例保持关联的参数化工具；跨批次修订时须满足参数签名向后兼容并通过关联实例全集沙盒回归重放，同时由关联实例导出最近邻路由与运行时状态/实体域守卫。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
