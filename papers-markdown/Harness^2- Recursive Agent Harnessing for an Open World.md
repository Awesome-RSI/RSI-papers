---
title: "Harness^2: Recursive Agent Harnessing for an Open World"
authors:
- "Ruiyao Xu"
- "Yanfei Chen"
- "Zhongying CuiZhu"
- "Bhavana Dalvi Mishra"
- "Yifei Ming"
- "Han Yu"
- "Rujun Han"
- "Chen-Yu Lee"
- "Tomas Pfister"
institutions:
- "Northwestern University"
- "Google Cloud AI Research LLMagents’capabilitiesdependnotonlyontheirunderlyingmodelsbutalsoontheirexecutionharnesses. Recursive\
  \ self-improvement (RSI) offers a promising approach to automatically evolve these harnesses. However, deploying RSI in\
  \ open-world settings still faces two critical challenges. First, open-world tasks are typically unseen during the harness\
  \ design phase and novel at test time, leaving no ground-truth verifiers to reliably guide online harness edits. Second,\
  \ the RSI process remains highly task-specific and fails to generalize to novel scenarios. We introduceHarness2, a plug-and-play,recursive\
  \ agent harnessingframework that addresses these challenges through two connected levels of recursion.Task- level recursionrefines\
  \ the current task’s harness using a contrastive Propose–Probe–Compose step that reliably guides edits without ground-truth\
  \ verifiers, and can be scaled further via parallel or sequential recursion.Harnessing-level recursionthen extracts experience\
  \ from these edits to update a continual improvement harness, enabling the agent to better adapt to future tasks. Across\
  \ three professional benchmarks and four model–harness configurations, a single step consistently improves GLM-5 and Gemini\
  \ 3.5 Flash over their base harnesses, yielding gains of up to 11.5 points on WorkBuddy-Bench, 4.5 points on JobBench, and\
  \ 11.8 percentage points on LAB, with further gains as the task-level recursion budget increases. /githubgithub.com/google-research/harness2/gl⌢beharness2.github.io\
  \ Code Web Office 65 70 75 80"
- "Score (%) 73.4 75.5 80.8 69.9 75.1 78.3 74.0 78.6 83.4 Base harness Meta-Harness Ours (k = 5) +7.4 +8.4 +9.4 1 2 3 4 5\
  \ Scaling budget k 72 75 78 81 Ours Harness Scaling ReasoningBank +4.3 Figure 1| Overall performance.Left:WorkBuddy-Bench\
  \ by domain for Gemini 3.5 Flash under OpenCode.Harness 2 with parallel recursion at\U0001D458=5exceeds the strongest baseline\
  \ in every domain, Meta-Harness, and the number above eachHarness2 bar is its gain over the base harness.Right:on WB-code,Harness\
  \ 2 keeps improving as the budget\U0001D458grows. 1. Introduction An LLM agent’s effectiveness depends not only on its underlying\
  \ model, but also on itsharness: the prompts, memory, skills, tools, and orchestration through which the model performs\
  \ tasks (OpenAI, Corresponding author(s): ruiyaoxu2028@u.northwestern.edu, {yanfeichen, cuizz, chenyulee}@google.com"
year: 2026
published_at: "2026-10-09T18:34:25Z"
updated_at: "2026-10-09T18:34:25Z"
abstract: |-
  LLM agents' capabilities depend not only on their underlying models but also on their execution harnesses. Recursive self-improvement (RSI) offers a promising approach to automatically evolve these harnesses. However, deploying RSI in open-world settings still faces two critical challenges. First, open-world tasks are typically unseen during the harness design phase and novel at test time, leaving no ground-truth verifiers to reliably guide online harness edits. Second, the RSI process remains highly task-specific and fails to generalize to novel scenarios. We introduce Harness^2, a plug-and-play, recursive agent harnessing framework that addresses these challenges through two connected levels of recursion. Task-level recursion refines the current task's harness using a contrastive Propose-Probe-Compose step that reliably guides edits without ground-truth verifiers, and can be scaled further via parallel or sequential recursion. Harnessing-level recursion then extracts experience from these edits to update a continual improvement harness, enabling the agent to better adapt to future tasks. Across three professional benchmarks and four model-harness configurations, a single step consistently improves GLM-5 and Gemini 3.5 Flash over their base harnesses, yielding gains of up to 11.5 points on WorkBuddy-Bench, 4.5 points on JobBench, and 11.8 percentage points on LAB, with further gains as the task-level recursion budget increases.
arxiv_id: "2610.14224"
doi: "10.48550/arXiv.2610.14224"
url: "https://arxiv.org/abs/2610.14224v1"
pdf: "https://arxiv.org/pdf/2610.14224v1"
github:
- "https://github.com/google-research/harness2"
- "https://github.com/openai/codex"
- "https://github.com/sst/opencode"
- "https://github.com/harveyai/harvey-labs"
research_directions:
- "Artificial Intelligence"
- "Natural Language Processing"
- "Machine Learning"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "AI Agents"
arxiv_categories:
- "cs.AI"
- "cs.CL"
- "cs.LG"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:54:34Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "Harness²"
collection_added_at: "2026-11-01"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Refines the agent harness for each new task by probing candidate edits against a reference run without ground-truth verifiers,
  then stores adopted harnesses and lessons in a library that guides later tasks.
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
  - "Graph"
  selection:
  - "Artifact validation"
  - "Instance result"
  updater:
  - "Teacher"
  source:
  - "Environment"
  - "Executable verifier"
  - "LLM feedback"
  feedback:
  - "Non-score"
  - "Other"
  frequency:
  - "Batch"
  scope:
  - "General"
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
