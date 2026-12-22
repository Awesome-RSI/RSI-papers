---
title: "SkillBridge: Cost-Aware Diagnosis and Repair of Cross-OS Compatibility Defects in Agent Skills"
authors:
- "Anjie Xu"
- "Zixing Wang"
- "Yifeng Cai"
- "Leye Wang"
institutions:
- "Key Lab of High Confidence Software Technologies (Peking University), Ministry of Education, China"
- "School of Computer Science, Peking University, Beijing, China"
- "Zhongguancun Academy, Beijing, China"
- "School of Computer Science, Northwestern Polytechnical University, Xi’an, China"
year: 2026
published_at: "2026-11-19T15:30:28Z"
updated_at: "2026-11-19T15:30:28Z"
abstract: |-
  LLM agents increasingly reuse executable capabilities through skills, but a skill that works on one OS may fail on another because OS assumptions are spread across guide text, scripts, metadata, install contracts, and local entrypoints. Diagnosing such failures by running every skill on every OS is expensive: many executions spend model tokens, runner time, and review effort before revealing whether the failure is truly OS-related. We present SkillBridge, a contract-based workflow with three stages: static analysis, dynamic validation, and repair. SkillBridge first screens 3,270 skill-target-OS cases, covering 1,090 skills across Linux, macOS, and Windows, to find OS-sensitive contract evidence. It then runs dynamic tasks and root-cause review on selected cases to confirm whether a failure is caused by an OS assumption, and repairs the contract field that caused the failure, such as guide text, package scripts, dependencies, or platform declarations. Repair raises the reviewer-judged target-task pass rate from 30.6% to 38.4%, a gain of 7.8 percentage points. A retrospective Linux/macOS budget analysis further shows the efficiency effect: SkillBridge reaches 38 confirmed OS issues with 185 dynamic validations, where uniform random selection would require about 865 validations in expectation.
arxiv_id: "2611.26256"
doi: "10.48550/arXiv.2611.26256"
url: "https://arxiv.org/abs/2611.26256v1"
pdf: "https://arxiv.org/pdf/2611.26256v1"
github:
- "https://github.com/TankTechnology/SkillBridge"
research_directions:
- "Software Engineering"
- "Artificial Intelligence"
research_keywords:
- "Large Language Models"
- "AI Agents"
- "agent skills"
- "cross-platform compatibility"
- "static"
arxiv_categories:
- "cs.SE"
- "cs.AI"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:58:14Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "SkillBridge"
collection_added_at: "2026-11-23"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Treats each skill package as a five-part contract (guide text, package surface, metadata, install contract, and OS assumptions),
  uses static contract rules to prioritize skill–OS pairs for budgeted dynamic validation, and coordinates separate Issue,
  Dev, and Review agents to attribute failures across Linux, macOS, and Windows, patch the localized contract field, and verify
  repairs via target-OS task replay.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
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
  - "Benchmark"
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
  - "Trajectory"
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
