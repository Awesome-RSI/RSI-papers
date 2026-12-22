---
title: "VideoRSI: Verifiable Self-Improvement for Code-to-Video Generation"
authors:
- "Cheng Chen"
- "Yi Tan"
- "Tianrun Chen"
- "Qi Guo"
- "Xinyao Liao"
- "Deyi Ji"
- "Qi Zhu"
- "Lanyun Zhu"
- "Keyu Wen"
- "Zhenshan Tan"
- "Guosheng Lin"
- "Fayao Liu"
institutions:
- "Nanyang Technological University 2Institute of Advanced Intelligence and Computing, A*STAR"
- "Nanjing University of Information Science and Technology 4Zhejiang University 5Moxin Technology"
- "Inner Mongolia University 7University of Science and Technology of China 8Tongji University 9Fudan University Figure 1.\
  \ Final videos generated from program proxies, four frames per row. After self-improvement, VideoRSI builds more plausible\
  \ scenes. Rows 1–2: the Base director (Qwen3.8-27B) shows the classic bicycle-wheel clipping, which VideoRSI avoids. Rows\
  \ 3–5: Base builds wrong walls and its camera fails to sweep around the gallery and then look into the rear room; VideoRSI\
  \ follows this move, and more closely than GPT-6.1 Sol (Extra-High Reasoning)."
year: 2026
published_at: "2026-11-27T19:00:03Z"
updated_at: "2026-11-27T19:00:03Z"
abstract: |-
  Executable environments let coding agents improve themselves; the key is reliable program verification. In code-to-video generation, an LLM director writes a 3D scene program that a video model renders realistically. Coupling geometry, physics, motion and camera, this complex visual task is hard to verify. To make it verifiable for self-improvement, we ask what to verify and how. We observe that the generator treats the proxy as a hard 4D constraint and the prompt as a soft appearance prior: program-level 4D errors pass irreversibly into the video, yet stay invisible to VLM judges on 2D frames. We therefore verify at the program level: VideoRSI executes each program and maintains a unified 4D state of objects and camera, on which all spatiotemporal constraints are checked. As a non-compensatory filter, the verifier drives self-improvement at two levels: rejection-sampling fine-tuning on verified self-generated trajectories updates the weights, and verifier-gated harness evolution refines the workflow. The resulting Qwen3.8-27B director yields much better videos with equally rich scenes, approaching frontier closed-source models (GPT-6.1). Project page: https://steller-chen.github.io/VideoRSI/
arxiv_id: "2611.38151"
doi: "10.48550/arXiv.2611.38151"
url: "https://arxiv.org/abs/2611.38151v1"
pdf: "https://arxiv.org/pdf/2611.38151v1"
research_directions:
- "Computer Vision and Pattern Recognition"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
arxiv_categories:
- "cs.CV"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:59:17Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "VideoRSI"
collection_added_at: "2026-12-04"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Executes Three.js scene programs in a headless browser to maintain a unified 4D state of object bounding boxes, screen projections,
  and camera poses, checking geometric plausibility, camera control, motion readability, and spatial grounding as non-compensatory
  per-dimension gates before ranking task fidelity to drive both rejection-sampling weight fine-tuning and verifier-gated
  harness evolution.
rsi_taxonomy:
  artifact:
  - "Parametric"
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "Artifact validation"
  - "Instance result"
  - "Benchmark score"
  - "Combined metrics"
  updater:
  - "Self"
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
