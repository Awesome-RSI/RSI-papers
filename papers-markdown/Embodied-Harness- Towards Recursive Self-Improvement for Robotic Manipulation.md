---
title: "Embodied-Harness: Towards Recursive Self-Improvement for Robotic Manipulation"
authors:
- "Zhenxuan Fan"
- "Zhuoya Wang"
- "Yuqian Yuan"
- "Wenqiao Zhang"
- "Juncheng Li"
- "Jun Xiao"
- "Siliang Tang"
- "Yueting Zhuang"
institutions:
- "Zhejiang University"
- "Huazhong University of Science and Technology"
year: 2026
published_at: "2026-11-20T14:55:07Z"
updated_at: "2026-11-23T03:37:11Z"
abstract: |-
  Vision-language model (VLM)-based agents offer a promising approach to robotic manipulation, yet remain limited by inadequate memory organization, uncertain failure attribution, and limited reuse of execution experience. We propose Embodied-Harness, a dual-agent framework that improves manipulation by refining the execution harness without updating model parameters. The Actor interacts with the environment through a robot-control interface, while the Reflector converts execution evidence into reusable operational guidance. Hierarchical Memory Architecture maintains short-term execution context and long-term experiential knowledge to support execution and reflection. Evidence-based Experience Reflection grounds failure diagnosis in observed interactions, while Recursive Harness Self-Improvement refines operational guidance across successive attempts. Experiments on RoboTwin 2.0, RoboSPA, and RMBench demonstrate the effectiveness of Embodied-Harness in generalization under environmental variations, spatial reasoning, long-horizon planning, and memory-dependent manipulation. Our method achieves success rates of 82.4%, 76.7%, and 94.4% on the three benchmarks, respectively. Real-world evaluation further yields an average success rate of 96.7% across three manipulation tasks. These results highlight the potential of Embodied-Harness to improve robotic manipulation through experience-driven harness self-improvement.
arxiv_id: "2611.27689"
doi: "10.48550/arXiv.2611.27689"
url: "https://arxiv.org/abs/2611.27689v2"
pdf: "https://arxiv.org/pdf/2611.27689v2"
research_directions:
- "Robotics"
- "Artificial Intelligence"
- "Computer Vision and Pattern Recognition"
- "Multiagent Systems"
research_keywords:
- "Reasoning"
- "Self-Evolving Models"
- "Multimodal Learning"
arxiv_categories:
- "cs.RO"
- "cs.AI"
- "cs.CV"
- "cs.MA"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:58:38Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "Embodied-Harness"
collection_added_at: "2026-11-23"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Presents a dual-agent framework for robotic manipulation where a frozen Actor executes tasks and a frozen Reflector converts
  execution evidence into reusable operational guidance, without updating model parameters. A Hierarchical Memory Architecture
  maintains short-term execution context and long-term experiential knowledge across attempts, while Evidence-based Experience
  Reflection grounds failure diagnosis in observed interactions. Recursive Harness Self-Improvement refines the operational
  guidance across successive rounds, raising success rates from 59.2% to 82.4% on RoboTwin 2.0 C2R, 78.2% to 94.0% on RoboSPA-Spatial,
  43.0% to 59.5% on RoboSPA-Long, and 71.7% to 94.4% on RMBench, with real-world tasks reaching 96.7%.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
  mode:
  - "Online"
  topology:
  - "Sequential"
  selection:
  - "No validation"
  updater:
  - "Teacher"
  source:
  - "Benchmark"
  - "Environment"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-score"
  - "LLM-as-a-judge"
  - "Other"
  frequency:
  - "Trajectory"
  scope:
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
