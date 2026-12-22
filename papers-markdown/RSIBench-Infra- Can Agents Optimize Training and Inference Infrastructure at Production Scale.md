---
title: "RSIBench-Infra: Can Agents Optimize Training and Inference Infrastructure at Production Scale?"
authors:
- "Hanlin Wu"
- "Yifei Wang"
- "Zhicheng Cai"
- "Wenxuan Tan"
- "Jiahao Li"
- "Huan-ang Gao"
- "Wei-Ying Ma"
- "Ya-Qin Zhang"
- "Jingjing Liu"
- "Hao Zhou"
institutions:
- "ByteDance Seed"
- "Institute for AI Industry Research (AIR), Tsinghua University"
- "SIA-Lab of Tsinghua AIR and ByteDance Seed ∗Equal contributions, †Corresponding author:zhouhao@air.tsinghua.edu.cn"
year: 2026
published_at: "2026-11-18T13:29:44Z"
updated_at: "2026-11-22T09:36:14Z"
abstract: |-
  Improving the efficiency of training and inference infrastructure is a practical component of recursive self-improvement. Existing benchmarks for agent-driven optimization largely focus on individual software layers such as kernel, leaving unclear whether agents can deliver end-to-end performance gains under production workloads. We introduce RSIBench-Infra, a benchmark of 20 training and inference tasks spanning diverse model families and modalities, with deployments of up to 32 accelerators on NVIDIA GPUs and Ascend NPUs. Agents start from runnable baselines derived from official recipes and can modify the software stack across engine, kernel, and instruction levels. An OCI image-layer submission protocol captures these changes for reproducible deployment, while independent evaluation measures end-to-end performance under task-specific quality constraints. Across all task results, 66.2% exceed $1.10\times$ validated speedup. These results demonstrate that current agents can improve production-scale training and inference performance, but identifying effective optimization strategies and consistently translating local improvements into end-to-end gains remain challenging.
arxiv_id: "2611.24395"
doi: "10.48550/arXiv.2611.24395"
url: "https://arxiv.org/abs/2611.24395v2"
pdf: "https://arxiv.org/pdf/2611.24395v2"
github:
- "https://github.com/opencontainers/image-spec"
- "https://github.com/ai-dynamo/aisimulate"
- "https://github.com/aiming-lab/RSI-Exam"
- "https://github.com/THUDM/LongBench"
research_directions:
- "Machine Learning"
research_keywords:
- "Self-Evolving Models"
arxiv_categories:
- "cs.LG"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:58:06Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "RSIBench-Infra"
collection_added_at: "2026-11-19"
tags:
- "Research Automation"
- "Self-Evolution"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Other artifact"
  mode:
  - "Online"
  - "Repeated / iterative"
citation_count: 0
citation_source: "awesome-rsi / Semantic Scholar"
collection_metadata:
  collection: "awesome-rsi"
  type: "benchmark"
---

## 摘要

提升训练与推理基础设施的效率，是递归自我改进中一个务实的组成部分。现有面向智能体驱动的优化基准大多聚焦于内核等单一软件层，因此难以判断智能体能否在生产负载下带来端到端性能增益。本文提出 RSIBench-Infra，一个包含 20 项训练与推理任务的基准，覆盖多种模型家族与模态，部署规模最高可达 32 个加速器，横跨 NVIDIA GPU 与昇腾 NPU。智能体从官方配方导出的可运行基线出发，可以跨引擎、内核与指令三个层面修改软件栈。提交协议以 OCI 镜像层捕获这些改动以支持可复现部署，独立评测则在任务特定的质量约束下测量端到端性能。在全部任务结果中，66.2% 超过 1.10 倍的有效加速。这些结果表明，当前智能体已能提升生产规模的训练与推理性能，但要识别有效的优化策略、并把局部改进稳定转化为端到端增益，仍然具有挑战性。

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
