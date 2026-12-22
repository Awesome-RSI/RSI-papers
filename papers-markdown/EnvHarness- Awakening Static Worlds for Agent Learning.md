---
title: "EnvHarness: Awakening Static Worlds for Agent Learning"
authors:
- "Chengsong Huang"
- "Zifeng Wang"
- "Rujun Han"
- "Jun Yan"
- "Yanfei Chen"
- "Zoey CuiZhu"
- "Ke Jiang"
- "Peng Xia"
- "Han Yu"
- "Yufan Zhuang"
- "Yifei Ming"
- "Jiaqi Pan"
- "Bhavana Dalvi Mishra"
- "Jiaxin Huang"
- "Burak Gokturk"
- "Tomas Pfister"
- "Chen-Yu Lee"
institutions:
- "Washington University in St. Louis"
- "Google Cloud AI Research"
- "Google Cloud"
- "University of North Carolina at Chapel Hill LLM agents learn by interacting with environments, yet these environments are\
  \ hand-built and static: blind to an agent’s weaknesses, and quickly left behind as it improves. While recent environment\
  \ generation methods attempt to address this, they require domain-specific pipelines, rely on expensive or unreliable verifiers,\
  \ and still produce static environments. To alleviate the engineering burden of rebuild- ing environments from scratch,\
  \ we propose Environment Harness (EnvHarness), a programmable layer of plug-in components that wraps a static environment\
  \ to reshape its behavior without modifying the underlying logic. Operating through standard interfaces,EnvHarnessapplies\
  \ across diverse domains while ensuring every reshaped environment retains its original verifier. To automate this process,\
  \ we introduceEnvRigger, which treats the target policy as a black box, observing its execution trajectories to synthesizeEnvHarnesscomponents\
  \ targeting diagnosed flaws, and validating them via fresh rollouts. Across five benchmarks in four domains,EnvHarnessoutperforms\
  \ both original environments and domain-specific environment generation pipelines, achieving up to a 9.0-point im- provement\
  \ on held-out instances with 9.8% fewer execution steps. Furthermore,EnvHarnessprovides a superior optimization signal for\
  \ reinforcement learning, enabling continuous, targeted co-evolution of the policy and its environment. github.com/google-research/envharness\
  \ www.envharness.com 45 50 55 SWE-bench Verified 47.7 49.9 52.6 OfficeQA 54.2 54.4 56.2 SpreadsheetBench 46.4 45.9 49.1\
  \ Base agent Learn from real envs Learn from EnvHarness envs (ours) 48 51 54 0 100 200 300 Number of environments Resolved\
  \ rate (%) EnvHarness envs (ours) SWE-Lite (real envs) SWE-smith (SOTA scaling) Figure 1| Overall performance.Left:Agents\
  \ learning fromEnvHarnessenvironments consistently outperform those learning from the original environments across software\
  \ engineering and office automation benchmarks, including SWE-bench Verified, OfficeQA, and SpreadsheetBench.Right: On SWE-bench\
  \ Verified, under an identical environment budget,EnvHarnesskeeps improving as environments scale, while real and generated\
  \ environments flatten out. 1. Introduction As LLMs are deployed as autonomous agents, the source of learning shifts from\
  \ curated text data to interactive environments. Whether navigating web pages (Gur et al., 2024), resolving issues in a\
  \ Corresponding author(s): chengsong@wustl.edu, {zifengw, chenyulee}@google.com"
year: 2026
published_at: "2026-08-20T10:42:06Z"
updated_at: "2026-08-20T10:42:06Z"
abstract: |-
  LLM agents learn by interacting with environments, yet these environments are hand-built and static: blind to an agent's weaknesses, and quickly left behind as it improves. While recent environment generation methods attempt to address this, they require domain-specific pipelines, rely on expensive or unreliable verifiers, and still produce static environments. To alleviate the engineering burden of rebuilding environments from scratch, we propose Environment Harness (EnvHarness), a programmable layer of plug-in components that wraps a static environment to reshape its behavior without modifying the underlying logic. Operating through standard interfaces, EnvHarness applies across diverse domains while ensuring every reshaped environment retains its original verifier. To automate this process, we introduce EnvRigger, which treats the target policy as a black box, observing its execution trajectories to synthesize EnvHarness components targeting diagnosed flaws, and validating them via fresh rollouts. Across five benchmarks in four domains, EnvHarness outperforms both original environments and domain-specific environment generation pipelines, achieving up to a 9.0-point improvement on held-out instances with 9.8% fewer execution steps. Furthermore, EnvHarness provides a superior optimization signal for reinforcement learning, enabling continuous, targeted co-evolution of the policy and its environment.
arxiv_id: "2608.19880"
doi: "10.48550/arXiv.2608.19880"
url: "https://arxiv.org/abs/2608.19880v1"
pdf: "https://arxiv.org/pdf/2608.19880v1"
github:
- "https://github.com/google-research/envharness"
research_directions:
- "Artificial Intelligence"
- "Natural Language Processing"
- "Machine Learning"
- "Reinforcement Learning in Robotics"
research_keywords:
- "Large Language Models"
- "Reinforcement Learning"
- "AI Agents"
- "LLM agents"
- "environment generation"
- "static environments"
- "agent learning"
arxiv_categories:
- "cs.AI"
- "cs.CL"
- "cs.LG"
citation_count: 30
citation_source: "OpenAlex"
citation_checked_at: "2026-12-22T09:48:17Z"
metadata_sources:
- "arxiv"
- "pdf"
- "openalex"
extracted_at: "2026-12-22T09:48:10Z"
nickname: "EnvHarness"
collection_added_at: "2026-09-20"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Uses policy trajectories to design and validate environment plug-ins, distills new experience into a reusable skill bank,
  and targets the skill-equipped policy in subsequent rounds; separate experiments also train model weights on the reshaped
  environments.
rsi_taxonomy:
  artifact:
  - "Parametric"
  - "Non-parametric"
  - "Context"
  - "Memory"
  - "Skill"
  - "Other artifact"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "No validation"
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
