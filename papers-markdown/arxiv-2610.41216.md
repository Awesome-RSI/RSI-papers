---
title: "TinyAstral: Transferring Self-Evolving Harnesses to Tiny Generalist Manipulation Agents"
nickname: "TinyAstral"
authors:
- "Kehong Gong"
- "Xiaoxu Zheng"
- "Guanli Hou"
- "Seunghun Lee"
- "Mengqi Guo"
- "Runjia Tan"
- "Zhengyu Wen"
- "Qi Wang"
- "Xiaoyu He"
- "Mingyuan Zhang"
- "Michael Bi Mi"
institutions:
- "Huawei Technologies Co., Ltd"
- "Huawei Noah Research Institute"
- "Independent Researcher"
- "Huawei Technologies Co., Ltd 2Huawei Noah Research Institute 3Independent Researcher ∗Corresponding author H1 H7 H16 H * harness evolution (H1 → H * ) 0 20 40"
- "RoboTwin-50 success (%) +21.6 pp distill +30.2 teacher +26.6 untrained 4B 33.4 14.6 41.2 63.6 / 62.8 Teacher (180B) DeepSeek-V4.1 Qwen3.5-4B, untrained TinyAstral-4B Astra 0-shot 53.2 (c) Six benchmarks RoboTwin-50 Guava LIBERO-PRO SimplerEnv Google VM SimplerEnv WidowX VLABench Axis max, clockwise from top: 80/100/90/80/100/50 TinyAstral-4B TinyAstral-0.8B same constraints extra advantage / other protocol 62.8 93.6 78.3 66.6 88.5 41.2 GPT-6 Astra PyRUA-4B GPT-5.4 Guava-4B GPT-6 Sol Guava-4B PyRUA-4B SoFar best VLA π0-FAST (b) RSI keeps improving (a) Harness RSI Paired A/B Propose edit rules & budget Accept Read trajectories ~180B Frozen teacher Teacher traces + Offline real-robot Dataset Distill Tiny student (0.8B–4B) Figure 1.TinyAstral transfers harness evolution gains to tiny robot agents.(a) With teacher weights frozen, RSI improves the harness; we then freeze the final harness, collect teacher trajectories, and distill small students. (b) Harness evolution improves the teacher and other frozen planners. Students trained separately at four harness versions each approach their corresponding teacher. (c) Final students on training and unseen benchmarks. Solid/dashed lines: 4B/0.8B students; filled/hollow points: comparisons under the same constraints versus additional advantages or different protocols (Tab. 2). Axes are scaled independently."
year: 2026
published_at: "2026-10-30T03:53:42Z"
updated_at: "2026-11-12T16:03:26Z"
collection_added_at: "2026-12-03"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Robot agents built on vision-language models depend on both the planner and its harness: the tools, feedback, memory, and recovery logic around it. Can improvements to a large teacher's harness be carried into a compact agent with lower inference compute cost? We present TinyAstral, a two-stage approach. We first freeze an open-weight teacher and improve its harness through recursive self-improvement (RSI): frontier LLM agents read the teacher's trajectories and propose harness edits, and each edit is accepted only if it passes a paired statistical test. We then freeze the final harness, collect teacher trajectories with reasoning and failure recovery, and distill a small student that replaces the teacher in the same harness. On RoboTwin, harness evolution raises the teacher's success from 33.4% to 63.6%; the final 4B student reaches 62.8%. Across four harness versions, distilled 4B students score close to their corresponding teachers, and later versions yield stronger students, showing that harness evolution gains carry into compact models. The harness gains also transfer to other frozen planners without retraining. On identical episodes, the final 4B student outperforms open 4B agents, the open 27B harness-RSI model SenseNova-RoboRSI, and our own teacher model placed in three competitors' harnesses. It stays close to its teacher on all three training benchmarks, and on three benchmarks never used for RSI or training it scores close to a 552B planner running the same harness. On the measured deployment episodes, it uses about one fifth of its teacher's accelerator time. Project page: https://garfield-kh.github.io/TinyAstral/"
summary: "Evolves the manipulation harness around a frozen open-weight VLM teacher and then distills the teacher into tiny students: frontier LLM agents classify failures in teacher trajectories and write tools, honest tool returns, perception fixes, failure handling, and per-task end-state notes; each candidate must fire through logged triggers, pass a parent-equivalence code audit, and win a pre-registered paired statistical A/B test on selection seeds; the teacher's reasoning and recovery trajectories, collected through the frozen final harness and mixed with offline real-robot supervision, then train 0.8B–4B students deployed in the same harness."
doi: "10.48550/arXiv.2610.41216"
url: "https://arxiv.org/abs/2610.41216v2"
pdf: "https://arxiv.org/pdf/2610.41216v2"
research_directions:
- "Robotics"
- "Computer Vision and Pattern Recognition"
research_keywords:
- "Large Language Models"
- "Reasoning"
- "Self-Evolving Models"
- "Multimodal Learning"
- "AI Agents"
arxiv_categories:
- "cs.RO"
- "cs.CV"
arxiv_id: "2610.41216"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Memory"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  - "Tree"
  selection:
  - "Artifact validation"
  - "Benchmark score"
  - "Combined metrics"
  updater:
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
  - "LLM-as-a-judge"
  - "Other"
  frequency:
  - "Batch"
  scope:
  - "General"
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

围绕冻结的开放权重 VLM 教师模型演化机器人操作 Harness，再将教师蒸馏到小模型：前沿 LLM Agent 对教师轨迹中的失败归类，编写新工具与原语、如实报告测量结果的工具返回、感知修复、失败处理逻辑和逐任务终态说明；每个候选改动须通过带日志标记的显式触发、确认未触发时与父版本逐步一致的代码审计，以及在选择种子上预注册的配对统计 A/B 检验后才被接受；最终 Harness 冻结后，教师经其采集含推理与失败恢复分支的轨迹，与离线真机监督数据一起训练部署在同一 Harness 中的 0.8B–4B 学生模型。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
