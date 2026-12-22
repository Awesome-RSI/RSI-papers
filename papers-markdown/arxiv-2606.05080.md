---
title: "AutoLab: Can Frontier Models Solve Long-Horizon Auto Research and Engineering Tasks?"
nickname: "AutoLab"
authors:
- "Zhangchen Xu"
- "Junda Chen"
- "Yue Huang"
- "Dongfu Jiang"
- "Jiefeng Chen"
- "Hang Hua"
- "Zijian Wu"
- "Zheyuan Liu"
- "Zexue He"
- "Lichi Li"
- "Shizhe Diao"
- "Jiaxin Pei"
- "Jinsung Yoon"
- "Hao Zhang"
- "Mengdi Wang"
- "Radha Poovendran"
- "Misha Sra"
- "Alex Pentland"
- "Zichen Chen"
institutions:
- "University of Washington"
- "Stanford University"
- "University of California, Santa Barbara"
- "University of California, San Diego"
- "University of Notre Dame"
- "Princeton University"
- "National University of Singapore"
- "University of Waterloo"
- "Massachusetts Institute of Technology"
- "NVIDIA"
- "Bake AI"
- "Google"
- "MIT–IBM Watson AI Lab"
- "Independent Researcher"
- "University of Washington 2Stanford University 3UCSB 4UCSD 5University of Notre Dame"
- "Princeton University 7NUS 8University of Waterloo 9MIT 10NVIDIA 11Bake AI 12Google"
- "MIT-IBM Computing Research Lab 14Independent Researcher ∗Equal contribution. ✉ Corresponding author."
year: 2026
published_at: "2026-06-03T16:36:54Z"
updated_at: "2026-06-03T16:36:54Z"
collection_added_at: "2026-08-19"
abstract: "Scientific and engineering progress is fundamentally a long-horizon iterative process: proposing changes, running experiments, measuring outcomes, and continuously refining artifacts. Yet existing benchmarks for frontier models primarily evaluate either single-turn responses or short-horizon agent trajectories, failing to capture the challenges of sustained iterative improvement over extended time horizons. To address this gap, we introduce AutoLab, a new benchmark for ultra long-horizon closed-loop optimization. AutoLab consists of 36 realistic, expert-curated tasks spanning four diverse domains: system optimization, puzzle & challenge, model development, and CUDA kernel optimization. Each task begins with a correct but deliberately suboptimal baseline and challenges agents to improve it within a strict wall-clock budget. Evaluating 17 state-of-the-art models reveals the dominant predictor of success is not the quality of an agent's initial attempt, but its persistence in repeatedly benchmarking, editing, and incorporating empirical feedback. While claude-opus-4.6 exhibits strong long-horizon optimization capabilities, most frontier models, including several proprietary ones, either terminate prematurely or exhaust their budgets with minimal progress. These results underscore the importance of time awareness and persistent iteration in autonomous agents. We open-source the full benchmark, evaluation harness, and task artifacts, to accelerate research toward truly capable long-horizon agents."
doi: "10.48550/arXiv.2606.05080"
url: "https://arxiv.org/abs/2606.05080v1"
pdf: "https://arxiv.org/pdf/2606.05080v1"
tags:
- "Research Automation"
research_directions:
- "Artificial Intelligence"
- "Machine Learning"
arxiv_categories:
- "cs.AI"
- "cs.LG"
arxiv_id: "2606.05080"
citation_count: 2
citation_source: "awesome-rsi / Semantic Scholar"
github:
- "https://github.com/harbor-framework/harbor"
- "https://github.com/MoonshotAI/Kimi-K2.5"
- "https://github.com/badlogic/pi-mono"
- "https://github.com/autolabhq/autolab"
- "https://github.com/karpathy/autoresearch"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Other artifact"
  mode:
  - "Online"
  - "Repeated / iterative"
collection_metadata:
  collection: "awesome-rsi"
  type: "benchmark"
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and that budget is used up ($0.0006 remaining; resets at midnight UTC). Use your own key instead: add ?api_key=YOUR_"
---

## 摘要

科学和工程进步本质上是长程迭代过程：提出修改、运行实验、衡量结果，再持续改进产物。现有前沿模型基准多集中在单轮回答或短程智能体轨迹，难以覆盖长时间持续迭代的挑战。AutoLab 是一个面向超长程闭环优化的新基准，包含 36 个由专家整理的真实任务，覆盖系统优化、谜题与挑战、模型开发和 CUDA 内核优化四个领域。每项任务从一个正确但故意未优化的基线开始，要求智能体在严格的实际时间预算内完成改进。对 17 个先进模型的评测显示，成功的主要预测因素并不是首次尝试的质量，而是能否持续运行基准、修改方案并吸收实证反馈。Claude Opus 4.6 表现出较强的长程优化能力，但多数前沿模型——包括多个闭源模型——要么过早结束，要么耗尽预算却进展很少。结果强调了时间意识和持续迭代对自主智能体的重要性。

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
