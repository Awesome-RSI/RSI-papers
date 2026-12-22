---
title: "RSIGym: A Flexible Environment for Recursive Self-Improvement"
authors:
- "Fanqing Meng"
- "Lingxiao Du"
- "Haocheng Lu"
- "Qiguang Chen"
- "Ziqi Zhao"
- "Zijian Wu"
- "Jiayuan Zhuo"
- "Mengkang Hu"
- "Michael Qizhe Shieh"
institutions:
- "Evolvent AI 2National University of Singapore ∗Equal contribution. †Corresponding authors. /githubRSIGym/gl⌢beWebsite"
year: 2026
published_at: "2026-10-07T16:05:15Z"
updated_at: "2026-10-07T16:05:15Z"
abstract: |-
  Recursive self-improvement requires carrying accepted changes into later improvement cycles, while studying agent-proposed changes also requires substantial research infrastructure. Existing settings often leave agents to rebuild routine infrastructure or restrict exploration to individual components. We introduce RSIGym, an agent-native research environment based on Everything as a Service (EaaS). RSIGym exposes training, inference, rollout, evaluation, and sandbox execution through reusable services, with shared budget and permission controls supporting Data, Harness, and Joint improvement tracks. This design enables agents to investigate individual interventions and jointly optimize data, training settings, and execution harnesses within the same environment. We define RSI-Index as the mean fraction of the remaining performance gap closed across five benchmarks covering software engineering, terminal interaction, mathematics, scientific reasoning, and skill-based tasks. Comparing six frontier research models in independent Joint runs, Opus 5 achieves the highest RSI-Index of 0.4809 under a $500 platform-service budget per benchmark run. Its selected systems improve all five benchmarks, raising SWE-bench Verified from 17.67% to 50.33% and AIME from 31.67% to 97.78%. Additional experiments examine DSH-harness refinement, budget variation, and restricted network access, while recorded trajectories reveal how agents diagnose failures and select candidates. We open-source the full RSIGym codebase and results to support reproducibility and further research.
arxiv_id: "2610.10310"
doi: "10.48550/arXiv.2610.10310"
url: "https://arxiv.org/abs/2610.10310v1"
pdf: "https://arxiv.org/pdf/2610.10310v1"
github:
- "https://github.com/BerriAI/litellm"
- "https://github.com/e2b-dev/E2B"
- "https://github.com/evolvent-ai/RSIGym"
research_directions:
- "Machine Learning"
research_keywords:
- "Reasoning"
- "Self-Evolving Models"
- "Parameter-Efficient Fine-Tuning"
arxiv_categories:
- "cs.LG"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:54:11Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "RSIGym"
collection_added_at: "2026-10-12"
tags:
- "Self-Evolution"
- "Harness Optimization"
- "Post-Training & RL"
- "Research Automation"
rsi_taxonomy:
  artifact:
  - "Parametric"
  - "Non-parametric"
  - "Harness code"
  - "Context"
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

递归自我改进要求将已接受的修改沿用到后续改进周期，而研究智能体提出的修改也需要大量研究基础设施。现有设置往往让智能体重复搭建常规基础设施，或将探索限制在单个组件上。我们提出 RSIGym，一个基于一切皆服务（Everything as a Service，EaaS）理念、面向智能体的原生研究环境。RSIGym 将训练、推理、轨迹采样、评测和沙箱执行封装为可复用服务，并通过统一的预算与权限控制，支持数据、Harness 和联合改进三条路线。这一设计使智能体能够在同一环境中研究单项干预，并联合优化数据、训练设置和执行 Harness。我们将 RSI-Index 定义为五个基准上剩余性能差距被缩小的比例的平均值，这些基准覆盖软件工程、终端交互、数学、科学推理和基于技能的任务。在独立的联合改进运行中比较六个前沿研究模型时，每个基准运行的平台服务预算为 500 美元，Opus 5 取得了最高的 RSI-Index，为 0.4809。它选出的系统在五个基准上均有提升，将 SWE-bench Verified 的成绩从 17.67% 提高到 50.33%，将 AIME 的成绩从 31.67% 提高到 97.78%。额外实验考察了 DSH Harness 改进、预算变化及网络访问受限的情况，记录的轨迹则揭示了智能体如何诊断失败和选择候选方案。我们开源了 RSIGym 的完整代码和实验结果，以支持复现与后续研究。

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
