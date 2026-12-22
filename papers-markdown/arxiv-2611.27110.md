---
title: "RemoteEvolver: Expanding Earth Observation Capabilities through Agent Harness Evolution"
nickname: "RemoteEvolver"
authors:
- "Shengxiang Xu"
- "Liang Yao"
- "Shuyi Chen"
- "Yishu Wang"
- "Shimin Di"
- "Fan Liu"
- "Bishun Yao"
- "Hanghui Guo"
- "Xinyu Liu"
- "Chengye Liang"
- "Yuyu Luo"
- "Min-Ling Zhang"
institutions:
- "Southeast University"
- "Hohai University"
- "Hong Kong University of Science and Technology (Guangzhou)"
year: 2026
published_at: "2026-11-20T04:33:45Z"
updated_at: "2026-11-28T06:09:48Z"
collection_added_at: "2026-11-27"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "We are interested in developing a continually self-improving remote sensing agentic system. It should identify and address its capability gaps, retaining the resulting improvements to enhance performance on subsequent tasks. However, existing systems typically rely on fixed toolsets and confine their experience accumulation to re-orchestrating predefined capabilities, constraining both capability expansion and the transfer of improvements across tasks. As the infrastructure for agentic systems, the harness manages tools and workflow knowledge as editable, persistent resources outside the base model. These resources can therefore be updated and reused across tasks without additional post-training. Based on these observations, we propose RemoteEvolver, an external harness for remote sensing agents that drives tool and workflow evolution through execution feedback. With the base model parameters fixed, RemoteEvolver acquires missing specialized tools on demand and distills verified successful execution experience from individual tasks into agent skills that can be reused across tasks. The acquired tools and accumulated skills jointly support planning and execution on subsequent tasks. Experiments on Earth-Bench and OpenEarthAgent-Bench show that RemoteEvolver achieves average accuracy gains of 8.18 and 23.86 percentage points over its initial state when tools are fully available and partially missing. Under the same settings, it also outperforms the state-of-the-art methods by an average of 6.77 and 17.10 percentage points, respectively. The code is publicly available at https://github.com/XuShengXianggg/RemoteEvolver."
summary: "Evolves an external remote-sensing harness around a frozen base model through dynamic toolset expansion and skill library consolidation: when a capability gap arises mid-task, it searches GitHub and HuggingFace for matching pretrained models or code, wraps and iteratively debugs callable adapter interfaces until execution checks pass, and after task verification distills successful workflows into reusable skill.md documents while revising, merging, or deactivating existing skills by historical success rate."
doi: "10.48550/arXiv.2611.27110"
url: "https://arxiv.org/abs/2611.27110v2"
pdf: "https://arxiv.org/pdf/2611.27110v2"
research_directions:
- "Computer Vision and Pattern Recognition"
research_keywords:
- "Self-Evolving Models"
arxiv_categories:
- "cs.CV"
arxiv_id: "2611.27110"
github:
- "https://github.com/XuShengXianggg/RemoteEvolver"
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
  - "Instance result"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
  - "Executable verifier"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
  - "Non-score"
  - "Other"
  frequency:
  - "Event"
  - "Trajectory"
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

围绕冻结基座模型演化遥感智能体的外部 Harness，结合动态工具集扩展与技能库整合：当任务中途遇到能力缺口时，自动检索 GitHub 与 HuggingFace 上的开源代码和预训练模型，编写并迭代修复适配接口直至通过执行检验；任务完成后将验证成功的执行工作流提炼为可复用的 skill.md，并按历史调用成功率修订、合并或停用已有技能。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
