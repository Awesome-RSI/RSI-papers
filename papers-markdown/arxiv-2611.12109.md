---
title: "SkillDuet: Co-Evolving Models and Skills through Response Feedback"
nickname: "SkillDuet"
authors:
- "Xingguang Ji"
- "Ziqiang Dong"
- "Yubo Zhang"
- "Xi Leng"
- "Ninghua Yan"
- "Yang Yang"
- "Guanjun Jiang"
institutions:
- "Alibaba Group"
year: 2026
published_at: "2026-11-09T09:23:26Z"
updated_at: "2026-11-12T07:04:21Z"
collection_added_at: "2026-11-13"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "During reinforcement learning, experience can be both internalized in LLM parameters and retained externally as reusable textual skills. Parameter updates alter the model's behavior and the interaction experience from which new skills are extracted. These skills, in turn, guide the model's subsequent interactions and parameter updates. As the model's capabilities evolve, previously beneficial skills may become redundant or detrimental. We present SkillDuet, a framework that coordinates parameter updates and skill evolution through model response feedback. Skills extracted from on-policy trajectories guide parameter updates through OPD at every step. A response-based score, Strength, ranks candidate skills by the magnitude of the shift they induce in the current model's responses, and the highest-scoring skills are periodically consolidated into a persistent global skill set (Global). The updated model and Global jointly guide subsequent interactions, generating experience for further parameter and skill updates. With Qwen3-4B, SkillDuet achieves success rates of 98.57% on ALFWorld and 92.97% on WebShop, exceeding the matched SEED-API baseline by 2.86 and 5.47 percentage points, respectively. Ablations show that response-based skill selection and Global consolidation improve task performance. Further experiments show that the benefits of retained skills depend on both their content and their compatibility with the model. SkillDuet provides a concrete mechanism for model-skill co-evolution and skill-level recursive self-improvement."
summary: "Co-evolves policy parameters and a persistent global skill set during RL: an external analyzer extracts local skills from on-policy trajectories for token-level on-policy distillation at every step, while candidate skills are ranked by the log-probability shift they induce on held-out responses and the top half over each ten-step window are synthesized into the global skills used in later rollouts."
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
arxiv_id: "2611.12109"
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
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

在强化学习过程中协同演化模型参数与持久化的全局技能集：外部分析器从在策略轨迹中提取局部技能，每步通过策略内蒸馏指导参数更新；同时按候选技能在留出轨迹响应上引起的对数概率变化幅度排序，每十步将得分最高的一半整合进全局技能集，用于指导后续交互。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
