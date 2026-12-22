---
title: "RoboRSI: Stable, efficient, and reusable robot self-evolution in complex real-world environments"
authors:
- "Zimo Wen"
- "Yijin Chen"
- "Yuxuan Cao"
- "Wendi Chen"
- "Yanwen Zou"
- "Wenye Yu"
- "Fuhang Kuang"
- "Han Xue"
- "Jun Lv"
- "Chuan Wen"
- "Cewu Lu"
year: 2026
published_at: "2026-10-08T17:55:12Z"
updated_at: "2026-10-08T17:55:12Z"
abstract: |-
  A generalist robot should not only perform diverse tasks but also improve through experience, turning what it learns during execution into capabilities that later tasks can reuse. Robot agents that act through code can already repair programs from execution feedback, yet it remains a central challenge to organize this experience around the task structure that gives it meaning, so that each repair is attributed to the responsible capability, supported by execution evidence, and validated before it is reused. We introduce RoboRSI, a robot self-improvement system built on Top-Down Skill Refinement (TSR). TSR decomposes tasks into compound, atomic, and base skills with scoped responsibilities and explicit input--output contracts, attributes each execution outcome to the responsible branch, and confines revision to that branch. Building upon this structure, a Manager, Planner, Engineer, and Reviewer coordinate planning, execution, diagnosis, and the validated release of new skills, while people steer the process through objectives and corrections; stable skill sequences are further consolidated into reusable compound skills. On a mobile manipulator, RoboRSI develops multi-object household cleanup over 104 rounds. In simulation, it achieves the highest success rate on LIBERO, LIBERO-PRO, LIBERO-Plus, and RoboTwin, exceeding the strongest baseline by 2.7 to 11.0 percentage points.
arxiv_id: "2610.12424"
doi: "10.48550/arXiv.2610.12424"
url: "https://arxiv.org/abs/2610.12424v1"
pdf: "https://arxiv.org/pdf/2610.12424v1"
github:
- "https://github.com/nssmd/RoboRSI"
research_directions:
- "Robotics"
- "Artificial Intelligence"
research_keywords:
- "Self-Evolving Models"
- "Robot self-improvement"
- "code as policy"
- "multi-agent systems"
- "skill learning"
- "mobile manipula-"
arxiv_categories:
- "cs.RO"
- "cs.AI"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:54:21Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
- "未识别到机构；该论文可能未使用编号机构格式，且外部数据库无机构数据"
nickname: "RoboRSI"
institutions:
- "Noematrix Lab"
collection_added_at: "2026-10-28"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Organizes robot capabilities into scoped skills, diagnoses failures along the execution path, and validates local code and
  guidance updates before releasing reusable skills for later tasks.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Online"
  topology:
  - "Sequential"
  selection:
  - "Artifact validation"
  - "Instance result"
  updater:
  - "Joint"
  source:
  - "Environment"
  - "Executable verifier"
  - "LLM feedback"
  - "Human"
  feedback:
  - "Score"
  - "Binary"
  - "Non-score"
  - "LLM-as-a-judge"
  - "Other"
  frequency:
  - "Event"
  - "Trajectory"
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
