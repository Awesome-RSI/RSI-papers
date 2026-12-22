---
title: "HarnessPAI: An Evolving Harness for Physical AI"
nickname: "HarnessPAI"
authors:
- "Xin Wang"
- "Wenhao Wu"
- "Menghao Zhang"
- "Zhi Wang"
- "Kun Shao"
- "Jian Luan"
- "Yang Li"
- "Qing Li"
- "Shangding Gu"
- "Huichi Zhou"
- "Shuqing Shi"
- "Fei Ni"
- "Shuo Lu"
- "Weicheng Meng"
- "Kang Li"
- "Jin Wu"
- "Kang Zhao"
- "Shangmin Guo"
- "Gen Li"
- "Yongqiang Tang"
- "Zhizhong Zhang"
- "Yuan Xie"
- "Heng Qu"
institutions:
- "Xiaomi"
- "Tsinghua University"
- "Nanjing University"
- "Shanghai Jiao Tong University"
- "East China Normal University"
- "University College London"
- "King's College London"
- "Imperial College London"
- "Institute of Automation, Chinese Academy of Sciences"
- "Shanghai Innovation Institute"
- "University of Oxford"
- "University of Edinburgh"
- "Nanyang Technological University"
year: 2026
published_at: "2026-09-24T07:40:00Z"
updated_at: "2026-10-21T03:58:49Z"
collection_added_at: "2026-09-30"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Physical AI aims to build embodied agents that perceive the world, understand and reason about it, and decide how to act. Yet the field has focused primarily on the last component: the action model that maps observations to low-level controls. The prevailing training recipe can erode the perceptual and reasoning capabilities needed for robust behavior, leaving even strong action models vulnerable to scene perturbations and long-horizon tasks. We introduce HarnessPAI, a model- and embodiment-agnostic Harness framework for Physical AI that treats code as the executable and evolvable interface that organizes the underlying action primitive. The framework separates two timescales: within a rollout, it executes open-loop at the program level, with a fixed program guiding and checking execution; across rollouts, it evolves closed-loop, using execution feedback to revise the program and distill failures into reusable skills. Across desktop robot arms, household robots, a robot vacuum, and a legged walking agent, HarnessPAI demonstrates consistent improvements against baselines. Beyond the harness, the converged program also acts as a low-cost, reliable source of expert data: it generates training data for fine-tuning VLA and WAM models on tasks where it is hard for these models to obtain successful trajectories on their own. Our results suggest that the frontier of Physical AI depends not only on stronger action models, but also on executable harnesses that integrate perception, task understanding and reasoning, and action execution into a unified, verifiable, and feedback-driven system. Website: https://darwin-agent.github.io/HarnessPAI"
summary: "Revises robot execution programs from rollout videos and diagnostics, validates repairs across development scenes, and stores successful repairs as reusable skills."
doi: "10.48550/arXiv.2609.29166"
url: "https://arxiv.org/abs/2609.29166v2"
pdf: "https://arxiv.org/pdf/2609.29166v2"
research_directions:
- "Robotics"
- "Artificial Intelligence"
research_keywords:
- "Reasoning"
arxiv_categories:
- "cs.RO"
- "cs.AI"
arxiv_id: "2609.29166"
github:
- "https://github.com/mmints/vacusim"
- "https://github.com/pollen-robotics/microduck_rl"
- "https://github.com/RLWRLD/RLDX-1"
- "https://github.com/worldAgents-c/world_"
- "https://github.com/worldAgents-c/world_dreamer_server-robocasa365-multi_task"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "Artifact validation"
  - "Benchmark score"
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

依据机器人执行视频和诊断修改程序，在开发场景中验证修复，并把成功修复经验积累为可复用 Skill。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
