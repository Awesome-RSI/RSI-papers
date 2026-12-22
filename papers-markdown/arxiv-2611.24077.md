---
title: "AeroRSI: Recursive Self-Improvement for Aerial Vision-Language Navigation"
nickname: "AeroRSI"
authors:
- "Shiwei Wu"
- "Yuwen Pan"
- "Zhi Li"
- "Yaowen Li"
- "Yan Zhou"
- "Xuemiao Xu"
- "Yu Liu"
institutions:
- "Tsinghua University"
- "Foshan University"
- "South China University of Technology"
- "SIGS, Tsinghua University 2Department of Electronic Engineering, Tsinghua University"
- "Foshan University 4South China University of Technology †Corresponding author Project code:https://github.com/starsholic/AeroRSI Figure 1.Recursive self-improvement with self-verified repairs.(a) In roundk,π k fails at A and judges its own candidate repairs. From the state before A, each candidate from its sampled actions or rule-based proposals is continued byπ k, and only those it completes are kept. (b) After learning these repairs,π k+1 avoids A and reaches B, a failure concealed by the earlier one at A, where the next round verifies new repairs. (c) Test success rate on TravelUA V; the dashed line is the previous state of the art [1] from the same supervised policy."
year: 2026
published_at: "2026-11-18T09:07:04Z"
updated_at: "2026-11-18T09:07:04Z"
collection_added_at: "2026-11-23"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Vision-language-action (VLA) models enable unmanned aerial vehicles (UAVs) to follow natural-language instructions, yet still fail frequently in closed-loop flight. Correcting these failures requires repairs, i.e., actions that avoid them at the states the policy itself reaches, which human pilots cannot label at scale and rule-based planners cannot supply reliably. In this paper, we present AeroRSI, a recursive self-improvement framework in which an aerial navigation policy iteratively learns from its own failures. Our key insight is that a failing policy should judge its own repairs by flying on from them. Judged in this way, its sampled actions and even rule-based proposals that hurt it when imitated directly become reliable supervision. Moreover, an episode terminates at its first failure, concealing subsequent failures until the earlier ones are repaired. AeroRSI thus renews its supervision in every round, anchoring the failures of the current policy, verifying repairs by its continuation, and distilling them while keeping its behavior elsewhere. On TravelUAV, three rounds raise the success rate of a supervised 2B-parameter policy from 46.4% to 67.5% and reduce collisions by half, surpassing the previous state of the art by 10.6 points from the same initialization without extra human labels or inference cost. Code and models are available at https://github.com/starsholic/AeroRSI."
summary: "Proposes a recursive self-improvement framework where an aerial navigation policy iteratively learns from its own failures by judging its own repairs through continued flight. Each round anchors the failures of the current policy with Adaptive Failure Anchoring, verifies candidate repairs by letting the policy fly on from them with Continuation-Verified Repair, and distills the verified repairs into the next policy with Retentive Repair Learning while keeping its behavior elsewhere. On TravelUAV, three rounds raise the success rate of a supervised 2B-parameter policy from 46.4% to 67.5% and reduce collisions by half, surpassing the previous state of the art by 10.6 points from the same initialization without extra human labels or inference cost."
doi: "10.48550/arXiv.2611.24077"
url: "https://arxiv.org/abs/2611.24077v1"
pdf: "https://arxiv.org/pdf/2611.24077v1"
research_directions:
- "Computer Vision and Pattern Recognition"
- "Artificial Intelligence"
- "Robotics"
research_keywords:
- "Self-Evolving Models"
- "Multimodal Learning"
arxiv_categories:
- "cs.CV"
- "cs.AI"
- "cs.RO"
arxiv_id: "2611.24077"
github:
- "https://github.com/starsholic/AeroRSI"
rsi_taxonomy:
  artifact:
  - "Parametric"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "No validation"
  updater:
  - "Self"
  source:
  - "Train/dev set"
  - "Environment"
  - "Executable verifier"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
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

提出递归自我改进框架：空中导航策略通过让策略自身从候选修复动作继续飞行来评判修复质量，从而从自身失败中迭代学习。每轮用自适应失败锚定捕获当前策略的失败状态，用延续验证修复让策略飞完候选动作来验证修复，用保留式修复学习将验证通过的修复蒸馏到下一轮策略同时保持其他行为不变。在 TravelUAV 上，三轮将 2B 参数监督策略的成功率从 46.4% 提升至 67.5%，碰撞减半，从同一初始化超越先前最优方法 10.6 个百分点，无需额外人工标注或推理成本。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
