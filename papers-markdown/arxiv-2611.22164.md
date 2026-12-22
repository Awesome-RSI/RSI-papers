---
title: "HandRSI: Recursive Self-Improvement for Hand Pose Estimation"
nickname: "HandRSI"
authors:
- "Zhekai Wang"
- "Luqing Luo"
- "Wenhao Yao"
- "Junjie Lu"
- "Huanan Zhu"
- "Feifei Gao"
- "Yuhua Jiang"
institutions:
- "LivSyn Robotics"
- "South China University of Technology"
- "University of Technology Sydney"
- "University of Science and Technology Beijing"
- "Tsinghua University"
- "LivSyn Robotics 2South China University of Technology 3University of Technology Sydney"
- "University of Science and Technology Beijing 5Tsinghua University Code:github.com/GinKenneth/Hand_RSIWeights:huggingface.co/HandRSI/HandRSI Figure 1.HandRSI at a glance. Left:HandRSI’s predictions on frames of the sealed HOT3D and ARCTIC tests under occlusion, interaction and fast motion; below, the MANO hands of each top frame from a novel view.Center:coding agents refine the inference harness and distill it into the estimator in nested feedback loops; Lite, Medium and Heavy systems are selected after the loop.Right: HandRSI against ACE-Ego-Hand [45] and the strongest re-run baselines on the sealed HOT3D and ARCTIC tests; each axis scores a method relative to the best one (100%)."
year: 2026
published_at: "2026-11-17T03:55:44Z"
updated_at: "2026-11-17T03:55:44Z"
collection_added_at: "2026-11-18"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Egocentric 3D hand pose estimators still miss hands at the image border, misplace occluded hands and jitter. Such failures are usually fixed by hand-written inference refinements and by fine-tuning, two interdependent steps that are tuned separately. We present HandRSI, a recursive self-improvement framework for a hand pose system that consists of a video estimator and its executable inference harness. In each round, coding agents refine the harness, and a change is accepted only if it improves a composite of all ten benchmark metrics on held-out data without significantly regressing any of them. The accepted harness then guides the estimator through selective distillation, which supervises hand presence and temporal consistency on frames without ground truth, while ground truth supervises pose. Since the updated estimator may change which refinements remain useful, the harness is re-validated on it. Starting from the released ACE-Ego-Hand model, five rounds reduce MPJPE-p by 35% on HOT3D and 11% on ARCTIC and roughly halve jitter. On HOT3D, HandRSI's MPJPE-p is 16% lower than that of ACE-Ego-Hand fine-tuned on the same ground truth. Under a unified protocol, it outperforms nine re-run published methods on all ten metrics of both benchmarks. Hypervolume selection on the accuracy-speed front yields Lite, Medium and Heavy systems running at 20.7 to 41.1 FPS. This report gives the full method, every stage of every round and the complete protocol. Code, evaluator, harnesses and weights are public."
summary: "Alternates three loops over one benchmark: eight coding agents write executable inference-harness modules that are accepted only when a ten-metric composite gains without any metric regressing significantly, the accepted harness then distills hand presence and temporal consistency into the estimator on frames without ground truth, and the harness is re-validated on the updated network before a reflection step plans the next round."
doi: "10.48550/arXiv.2611.22164"
url: "https://arxiv.org/abs/2611.22164v1"
pdf: "https://arxiv.org/pdf/2611.22164v1"
research_directions:
- "Computer Vision and Pattern Recognition"
research_keywords:
- "Self-Evolving Models"
arxiv_categories:
- "cs.CV"
arxiv_id: "2611.22164"
github:
- "https://github.com/GinKenneth/Hand_RSIWeights:huggingface.co"
- "https://github.com/GinKenneth/Hand_RSI"
rsi_taxonomy:
  artifact:
  - "Parametric"
  - "Non-parametric"
  - "Harness code"
  mode:
  - "Offline"
  topology:
  - "Graph"
  selection:
  - "Combined metrics"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Executable verifier"
  feedback:
  - "Score"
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

在同一个 benchmark 上交替运行三个循环：八路编码 Agent 编写可执行的推理 Harness 模块，只有十项指标的综合增益达标且没有任何单项显著退化时才被接受；被接受的 Harness 随后在无真值帧上把手的可见性与时序一致性蒸馏进估计网络；再针对更新后的网络重新验证该 Harness，并由反思环节规划下一轮。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
