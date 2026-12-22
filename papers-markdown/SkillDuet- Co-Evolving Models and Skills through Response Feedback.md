---
title: "SkillDuet: Co-Evolving Models and Skills through Response Feedback"
authors:
- "Xingguang Ji"
- "Ziqiang Dong"
- "Yubo Zhang"
- "Xi Leng"
- "Ninghua Yan"
- "Yang Yang"
- "Guanjun Jiang"
year: 2026
published_at: "2026-11-09T09:23:26Z"
updated_at: "2026-11-12T07:04:21Z"
abstract: |-
  During reinforcement learning, experience can be both internalized in LLM parameters and retained externally as reusable textual skills. Parameter updates alter the model's behavior and the interaction experience from which new skills are extracted. These skills, in turn, guide the model's subsequent interactions and parameter updates. As the model's capabilities evolve, previously beneficial skills may become redundant or detrimental. We present SkillDuet, a framework that coordinates parameter updates and skill evolution through model response feedback. Skills extracted from on-policy trajectories guide parameter updates through OPD at every step. A response-based score, Strength, ranks candidate skills by the magnitude of the shift they induce in the current model's responses, and the highest-scoring skills are periodically consolidated into a persistent global skill set (Global). The updated model and Global jointly guide subsequent interactions, generating experience for further parameter and skill updates. With Qwen3-4B, SkillDuet achieves success rates of 98.57% on ALFWorld and 92.97% on WebShop, exceeding the matched SEED-API baseline by 2.86 and 5.47 percentage points, respectively. Ablations show that response-based skill selection and Global consolidation improve task performance. Further experiments show that the benefits of retained skills depend on both their content and their compatibility with the model. SkillDuet provides a concrete mechanism for model-skill co-evolution and skill-level recursive self-improvement.
arxiv_id: "2611.12109"
doi: "10.48550/arXiv.2611.12109"
url: "https://arxiv.org/abs/2611.12109v2"
pdf: "https://arxiv.org/pdf/2611.12109v2"
research_directions:
- "Artificial Intelligence"
- "Machine Learning"
research_keywords:
- "Large Language Models"
- "Reinforcement Learning"
- "Self-Evolving Models"
- "self-evolving agents"
- "skill evolution"
- "on-policy distillation"
- "skill internalization"
- "skill consol-"
arxiv_categories:
- "cs.AI"
- "cs.LG"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:56:47Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
- "未识别到机构；该论文可能未使用编号机构格式，且外部数据库无机构数据"
nickname: "SkillDuet"
institutions:
- "Alibaba Group"
collection_added_at: "2026-11-13"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Co-evolves policy parameters and a persistent global skill set during RL: an external analyzer extracts local skills from
  on-policy trajectories for token-level on-policy distillation at every step, while candidate skills are ranked by the log-probability
  shift they induce on held-out responses and the top half over each ten-step window are synthesized into the global skills
  used in later rollouts.
rsi_taxonomy:
  artifact:
  - "Parametric"
  - "Non-parametric"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "Artifact validation"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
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
