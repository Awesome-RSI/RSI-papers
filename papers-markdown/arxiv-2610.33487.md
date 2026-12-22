---
title: "ReSight: Task-Driven Self-Improving Memory for Embodied Agents"
nickname: "ReSight"
authors:
- "Lirong Che"
- "Yang Chen"
- "Yimeng Su"
- "Daqi Liu"
- "Zhenyu Huang"
- "Jiong Wang"
- "Yuzhe Yang"
- "Xu Cao"
- "Chuang Wang"
- "Jian Su"
- "Xueqian Wang"
institutions:
- "Tsinghua University"
- "AGIBOT"
- "Nanjing University"
- "Nanyang Technological University"
- "Tsinghua University 2AGIBOT"
- "Nanjing University 4Nanyang Technological University 1 2 w/o EDM w/ EDM Navigate to the 4th object that you interacted with yesterday. 1 2 GT Where is the yellow police call pole？ w/o EDM I found 0 matching phone booths I found 2 distinct phone booths w/ EDM How many booths like this did you see? GOAT-core"
year: 2026
published_at: "2026-10-24T06:32:18Z"
updated_at: "2026-10-24T06:32:18Z"
collection_added_at: "2026-11-28"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Robots can use historical observations to answer spatiotemporal queries in familiar environments, but the presence of relevant evidence does not imply that existing tools support the operations a task requires. We introduce ReSight, a task-driven self-improving memory system for embodied agents that expands the capabilities for processing and accessing historical observations as task demands arise. ReSight retains keyframes and their spatiotemporal associations, separating observation evidence from extensible derived fields so that stored observations can be reprocessed for new needs. An execution agent and a coding agent share this memory through different interfaces: the former calls registered tools within a bounded online budget, while the latter uses a programmable workspace and a larger exploration budget to inspect evidence, write programs, and acquire models as needed. To realize capability expansion in ReSight, we develop Explore-Distill-Mount (EDM), which identifies capability gaps from execution and exploration records without task reference answers and converts exploration-derived solutions into reusable memory builders, query tools, and skills, extending memory representations and access capabilities as needed. Experiments on three public benchmarks demonstrate effective base memory access and capability expansion. With the execution model and online budget held fixed within each benchmark, EDM reduces mean position error on OC-NaVQA from 33.10 m to 24.72 m and improves high-level success on FindingDory from 38.3% to 63.8%. With the tools and skill frozen, success still improves by 28.3 percentage points on FindingDory episodes excluded from exploration and distillation. Experiments on real robot patrol memories further demonstrate reuse of these capabilities for subsequent queries and new memories, with fewer online tool calls on average."
summary: "Uses a coding agent to turn execution difficulties and exploratory programs into reusable memory builders, query tools, and skills. Mounted extensions enrich retained visual observations and support later embodied queries with a fixed execution model and online budget."
doi: "10.48550/arXiv.2610.33487"
url: "https://arxiv.org/abs/2610.33487v1"
pdf: "https://arxiv.org/pdf/2610.33487v1"
research_directions:
- "Robotics"
- "Computer Vision and Pattern Recognition"
research_keywords:
- "Self-Evolving Models"
- "Parameter-Efficient Fine-Tuning"
arxiv_categories:
- "cs.RO"
- "cs.CV"
arxiv_id: "2610.33487"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Online"
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "No validation"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
  - "LLM feedback"
  feedback:
  - "Non-score"
  - "LLM-as-a-judge"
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
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and that budget is used up ($0.0006 remaining; resets at midnight UTC). Use your own key instead: add ?api_key=YOUR_"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

由编码 Agent 根据执行困难与探索程序生成可复用的记忆构建器、查询工具和技能，挂载后扩展历史视觉观测的可访问字段，在保持执行模型和在线预算一致的条件下支持后续具身查询。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
