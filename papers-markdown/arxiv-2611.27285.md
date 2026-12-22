---
title: "SIR-Agent: Skill-Augmented Image Restoration Agent with Recursive Self-Improvement"
nickname: "SIR-Agent"
authors:
- "Yijian Wang"
- "Qingsen Yan"
- "Weiyu Zhou"
- "Mingde Zhang"
- "Axi Niu"
- "Haokui Zhang"
- "Jiantao Zhou"
institutions:
- "Northwestern Polytechnical University"
- "Shenzhen Research Institute of Northwestern Polytechnical University"
- "University of Macau"
year: 2026
published_at: "2026-11-20T08:24:50Z"
updated_at: "2026-11-20T08:24:50Z"
collection_added_at: "2026-11-26"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Agents for Image Restoration (IR) aim to leverage Multimodal Large Language Models (MLLMs) to autonomously perceive image degradation and invoke IR tools. However, existing IR agents typically rely on fine-tuning MLLM parameters to adapt to new IR tasks, leading to catastrophic forgetting of IR knowledge. To address this limitation, we propose a skill-augmented IR agent, dubbed SIR-Agent, that maintains IR knowledge in a scalable skill library and uses Recursive Self-Improvement (RSI) to facilitate efficient skill-library evolution. Specifically, we design a Chain Feedback-driven Skill Revision (CFSR) to evolve the skill library. The CFSR analyzes restoration chains to identify and revise weak operations in existing skills. The compatibility of a revised skill with known tasks decides if it replaces the original skill or is appended independently. Furthermore, to advance CFSR's skill-library evolution, we present an RSI-driven skill meta-learning mechanism, which identifies CFSR's inefficient operations and autonomously refines its revision strategy. Extensive experiments across 14 IR benchmarks, covering 6 single-degradation and 8 mixed-degradation scenarios, demonstrate SIR-Agent's superior IR performance. Further evaluation on 7 unseen tasks validates SIR-Agent's generalization to new IR tasks."
summary: "Maintains an image-restoration skill library with Chain Feedback-driven Skill Revision (CFSR) and RSI-driven skill meta-learning: CFSR inspects intermediate images along the restoration chain to localize weak steps, tests replacement tools on the same intermediate image, and replays historical images associated with the skill to either replace it in place when mean quality improves within a regression-rate bound or branch a new entry with narrower applicability conditions, while meta-learning refines CFSR's own revision rules from revision trajectories."
doi: "10.48550/arXiv.2611.27285"
url: "https://arxiv.org/abs/2611.27285v1"
pdf: "https://arxiv.org/pdf/2611.27285v1"
research_directions:
- "Computer Vision and Pattern Recognition"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "Multimodal Learning"
arxiv_categories:
- "cs.CV"
arxiv_id: "2611.27285"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Skill"
  mode:
  - "Offline → Online"
  topology:
  - "Sequential"
  - "Tree"
  selection:
  - "Instance result"
  - "Benchmark score"
  - "Combined metrics"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Benchmark"
  - "Environment"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Non-binary"
  - "Non-score"
  - "LLM-as-a-judge"
  - "Other"
  frequency:
  - "Trajectory"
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

通过链式反馈驱动技能修订（CFSR）与 RSI 技能元学习维护图像修复技能库：CFSR 检查修复链各步输出的中间图像以定位薄弱步骤，在同一中间图上实测候选替换工具，并在该技能关联的历史图像上回放，满足平均画质提升且退化比例不超标时原地替换原技能，否则为新技能标注更细适用条件后分支新增入库；同时元学习根据修订轨迹优化 CFSR 自身的修订规则。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
