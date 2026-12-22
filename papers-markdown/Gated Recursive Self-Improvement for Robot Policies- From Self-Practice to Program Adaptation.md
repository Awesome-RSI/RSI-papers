---
title: "Gated Recursive Self-Improvement for Robot Policies: From Self-Practice to Program Adaptation"
authors:
- "Zeyu Wang"
- "Xian Wang"
- "Yuxuan Li"
- "Pengbin Feng"
- "Yuhang Yao"
- "Shangding Gu"
- "Hongshan Lin"
- "Dangen She"
- "Junjie Wu"
- "Donghan Li"
- "Yuyi Zhi"
- "He Dong"
- "Hao Li"
- "Hongjian Zhang"
- "Zongyi Li"
- "Hanxin Chen"
- "Sitan Liu"
- "Guogeng Li"
- "Yujia Zhang"
- "Tianyu Shi"
year: 2026
published_at: "2026-11-27T04:09:18Z"
updated_at: "2026-12-05T02:22:27Z"
abstract: |-
  We study how a robot policy can keep improving over many rounds of practice with simulator success feedback, without costly new demonstrations. Existing self-training methods can improve policies from such feedback, but repeated practice alone does not guarantee continued progress. Each retained policy generates the next round's experience, while the training program determines how that experience is used; poor updates and ineffective programs can therefore hinder subsequent learning. We present a gated recursive self-improvement (RSI) framework for robot policies, in which a language model adapts the training program from the records of past rounds and a gate retains a candidate policy with its program only if it matches or beats its parent on the same validation placements, redrawn each round. We apply RSI to a 7B OpenVLA-OFT policy on LIBERO-Goal and LIBERO-Spatial, measuring success on 1,000 newly sampled placements per suite that training and selection never use. With a working GRPO program kept fixed, RSI raises success over twelve rounds and ends 7.3 to 8.6 points above the same loop with data from the frozen initial policy. With a behaviour-cloning program that degrades the policy when every update is accepted, the gate keeps success 8.4 to 15.5 points above the ungated loop after six rounds, and program adaptation raises success further. Starting from the same program, RSI also exceeds a tuned GRPO baseline on LIBERO-Goal by 2.2 points after six rounds, using about half the GPU-hours spent tuning and training that baseline. These results suggest judging self-training both by the policy it retains and by whether its training program can still produce useful updates.
arxiv_id: "2611.36868"
doi: "10.48550/arXiv.2611.36868"
url: "https://arxiv.org/abs/2611.36868v2"
pdf: "https://arxiv.org/pdf/2611.36868v2"
research_directions:
- "Robotics"
- "Machine Learning"
research_keywords:
- "Reinforcement Learning"
- "Self-Evolving Models"
arxiv_categories:
- "cs.RO"
- "cs.LG"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:59:02Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
- "未识别到机构；该论文可能未使用编号机构格式，且外部数据库无机构数据"
nickname: "Gated RSI"
institutions:
- "University of California, Los Angeles"
- "Zhejiang University"
- "Georgia Institute of Technology"
- "Amazon"
- "Carnegie Mellon University"
- "University of California, Berkeley"
- "Independent Researcher"
- "Li Auto Inc."
- "University of Pittsburgh"
- "University of California, San Diego"
- "The Chinese University of Hong Kong, Shenzhen"
- "University of Alberta"
- "McGill University"
collection_added_at: "2026-12-03"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Improves a VLA policy over rounds of simulator-labeled self-practice without new demonstrations: each round trains candidates
  from the retained policy for three blocks, each on attempts it collects itself as it learns, under the current training
  program or one that an LLM proposes from earlier rounds' records, and a gate keeps the best candidate with its program only
  if it matches or beats the parent on validation placements redrawn each round.
rsi_taxonomy:
  artifact:
  - "Parametric"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  - "Graph"
  selection:
  - "Artifact validation"
  - "Benchmark score"
  updater:
  - "Self"
  - "Teacher"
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
