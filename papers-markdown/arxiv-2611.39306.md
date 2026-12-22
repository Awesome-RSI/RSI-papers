---
title: "RecurNav: A Vision-Language Navigation Harness with Recursively Evolving Spatio-temporal Memory"
nickname: "RecurNav"
authors:
- "Zhikai Wang"
- "Yuhang Peng"
- "Jingzhi Huang"
- "Yuhao Wu"
- "Yutong Du"
- "Xiaoji Zheng"
- "Jiaru Zhong"
- "Yi Wang"
- "Jiangtao Gong"
institutions:
- "The Hong Kong Polytechnic University"
- "DeepRobotics"
- "Shanghai Jiao Tong University"
- "Tsinghua University"
- "Shanghai Jiao Tong University 2The Hong Kong Polytechnic University"
- "DeepRobotics 4Tsinghua University"
year: 2026
published_at: "2026-11-29T04:05:55Z"
updated_at: "2026-11-29T04:05:55Z"
collection_added_at: "2026-12-04"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Reliable vision-language navigation requires tracking instruction progress during execution and using past failures to improve subsequent decisions. We present RecurNav, a training-free navigation harness that combines spatio-temporal route memory with recursively evolving experience memory for a frozen vision-language model (VLM). Within an attempt, route memory organizes task progress, visual history, and local geometry around the active subgoal. Together with measured motion, this memory enables the navigator to assess progress and correct its course during waypoint execution. Across attempts, recursive self-improvement (RSI) distills failed trajectories into conditional lessons and reviews them against the same trajectory observations and event records used for distillation. The harness retrieves relevant cases and lessons to guide verification of subgoal completion and stopping. Unresolved routes are retried with the updated memory, and their latest failures inform the next round of distillation and review. With GPT-6.1-sol, RecurNav achieves 76% success on OpenNav-100 and 67% on a 100-route RxR-CE subset, using 37% fewer tokens than MIP Minimal on RxR-CE. With Qwen3.8-27B, experience-guided retries increase cumulative success on OpenNav-100 about 15%."
summary: "Combines subgoal-anchored spatio-temporal route memory with a recursively evolving experience bank for a frozen VLM navigator: within an attempt, route memory retains the subgoal start view and distance-sampled views for mid-move progress checks, while across attempts failed trajectories are distilled into conditional lessons, verified against cited trajectory observations and event IDs, and retrieved to gate subgoal completion and stopping."
doi: "10.48550/arXiv.2611.39306"
url: "https://arxiv.org/abs/2611.39306v1"
pdf: "https://arxiv.org/pdf/2611.39306v1"
research_directions:
- "Robotics"
- "Artificial Intelligence"
research_keywords:
- "Self-Evolving Models"
- "Multimodal Learning"
arxiv_categories:
- "cs.RO"
- "cs.AI"
arxiv_id: "2611.39306"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Online"
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "Artifact validation"
  - "Instance result"
  updater:
  - "Teacher"
  source:
  - "Benchmark"
  - "Environment"
  - "Executable verifier"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-score"
  - "LLM-as-a-judge"
  - "Other"
  frequency:
  - "Step"
  - "Event"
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

为冻结的视觉语言导航模型结合锚定子目标起点的时空路径记忆与递归演进的经验记忆库：单次尝试内保留当前子目标起点画面与按行驶距离采样的沿途画面以支持中途进度核查；跨尝试从失败轨迹中提炼结构化条件经验，经独立模型调用与代码核验所引用的画面及事件编号真实存在后入库，并在后续导航中检索辅助完成门控与停止判断。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
