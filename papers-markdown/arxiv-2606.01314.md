---
title: "SkillSmith: Co-Evolving Skills and Tools for Self-Improving Agent Systems"
nickname: "SkillSmith"
authors:
- "Yangbo Wei"
- "Zhen Huang"
- "Shaoqiang Lu"
- "Junhong Qian"
- "Qifan Wang"
- "Chen Wu"
- "Lei He"
institutions:
- "Shanghai Jiao Tong University"
- "Eastern Institute of Technology, Ningbo"
- "University of Science and Technology of China"
- "Southeast University"
- "Ningbo Institute of Digital Twin"
- "Shanghai Jiao Tong University, Shanghai, China"
- "Eastern Institute of Technology, Ningbo, China"
- "University of Science and Technology of China, Hefei, China"
- "Southeast University, Nanjing, China"
- "Ningbo Institute of Digital Twin, Ningbo, China"
year: 2026
published_at: "2026-05-31T16:01:19Z"
updated_at: "2026-12-17T16:01:45Z"
collection_added_at: "2026-08-31"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "LLM agents increasingly store capabilities in external skill and tool libraries. Libraries can grow, but execution must fit a finite context window and improvement consumes a finite iteration budget. We formulate external-policy evolution under these two budgets and introduce SkillSmith. A skill ecosystem allocates context through replicator dynamics, using randomized masking and Bayesian estimation to learn skill effects and interactions. Four typed operations repair tools and move reusable logic across the skill-tool boundary, freeing context for the ecosystem. Conflict-driven learning distills failed proposals into version-scoped nogoods that guide repairs and veto repeated failing proposals. We prove utility ascent for fixed-model continuous dynamics, conditions under which lower context costs expand attainable utility, and the need for synchronized interface migration under persistent exact-match dependencies. Across five Qwen3.5 scales, SkillSmith improves over EvoSkill by up to 10.0 and 9.8 percentage points on OfficeQA and SealQA, respectively, and sustains improvement beyond SkillClaw on WildClawBench. Skills compete for context; tools are how the system makes room."
summary: "Reflects on failures to jointly edit skills and executable tools, validates bundled changes progressively, and records anti-patterns to prevent repeated mistakes."
doi: "10.48550/arXiv.2606.01314"
url: "https://arxiv.org/abs/2606.01314v3"
pdf: "https://arxiv.org/pdf/2606.01314v3"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "AI Agents"
arxiv_categories:
- "cs.AI"
arxiv_id: "2606.01314"
github:
- "https://github.com/InternLM/WildClawBench"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Memory"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Graph"
  selection:
  - "Artifact validation"
  - "Combined metrics"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Executable verifier"
  - "LLM-generated tests"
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
  - "General"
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

根据失败证据联合修改技能与可执行工具，通过逐级测试验证整组改动，并用反模式记忆阻止系统重复已知错误。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
