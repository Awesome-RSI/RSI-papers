---
title: "VideoRSI: Verifiable Self-Improvement for Code-to-Video Generation"
nickname: "VideoRSI"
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
- "Nanyang Technological University"
- "Institute of Advanced Intelligence and Computing, A*STAR"
- "Nanjing University of Information Science and Technology"
- "Zhejiang University"
- "Moxin Technology"
- "Inner Mongolia University"
- "University of Science and Technology of China"
- "Tongji University"
- "Fudan University"
- "Nanyang Technological University 2Institute of Advanced Intelligence and Computing, A*STAR"
- "Nanjing University of Information Science and Technology 4Zhejiang University 5Moxin Technology"
- "Inner Mongolia University 7University of Science and Technology of China 8Tongji University 9Fudan University Figure 1. Final videos generated from program proxies, four frames per row. After self-improvement, VideoRSI builds more plausible scenes. Rows 1–2: the Base director (Qwen3.8-27B) shows the classic bicycle-wheel clipping, which VideoRSI avoids. Rows 3–5: Base builds wrong walls and its camera fails to sweep around the gallery and then look into the rear room; VideoRSI follows this move, and more closely than GPT-6.1 Sol (Extra-High Reasoning)."
year: 2026
published_at: "2026-11-27T19:00:03Z"
updated_at: "2026-11-27T19:00:03Z"
collection_added_at: "2026-12-04"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Executable environments let coding agents improve themselves; the key is reliable program verification. In code-to-video generation, an LLM director writes a 3D scene program that a video model renders realistically. Coupling geometry, physics, motion and camera, this complex visual task is hard to verify. To make it verifiable for self-improvement, we ask what to verify and how. We observe that the generator treats the proxy as a hard 4D constraint and the prompt as a soft appearance prior: program-level 4D errors pass irreversibly into the video, yet stay invisible to VLM judges on 2D frames. We therefore verify at the program level: VideoRSI executes each program and maintains a unified 4D state of objects and camera, on which all spatiotemporal constraints are checked. As a non-compensatory filter, the verifier drives self-improvement at two levels: rejection-sampling fine-tuning on verified self-generated trajectories updates the weights, and verifier-gated harness evolution refines the workflow. The resulting Qwen3.8-27B director yields much better videos with equally rich scenes, approaching frontier closed-source models (GPT-6.1). Project page: https://steller-chen.github.io/VideoRSI/"
summary: "Executes Three.js scene programs in a headless browser to maintain a unified 4D state of object bounding boxes, screen projections, and camera poses, checking geometric plausibility, camera control, motion readability, and spatial grounding as non-compensatory per-dimension gates before ranking task fidelity to drive both rejection-sampling weight fine-tuning and verifier-gated harness evolution."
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
arxiv_id: "2611.38151"
citation_count: 0
citation_source: "Semantic Scholar"
citation_checked_at: "2026-12-11T05:38:02Z"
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
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "semantic_scholar"
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and that budget is used up ($0.0006 remaining; resets at midnight UTC). Use your own key instead: add ?api_key=YOUR_"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

在无头浏览器中运行 Three.js 3D 场景程序以维护物体包围盒、屏幕投影与相机位姿的统一 4D 状态，从几何合理性、相机控制、运动可读性与空间落地四个维度执行逐项硬性门控后再做任务保真度成对比较，先通过拒绝采样微调更新导演模型权重，再在保证几何质量与交付稳定性不退化的门控下演化外部 Harness。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
