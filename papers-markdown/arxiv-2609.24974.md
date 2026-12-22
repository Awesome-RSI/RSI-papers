---
title: "Harness-Zero: Harness Distillation via Agent-as-Harness"
nickname: "Harness-Zero"
authors:
- "Haoran Ye"
- "Yuxing Lu"
- "Haonan Dong"
- "Zhaochen Su"
- "Guojie Song"
institutions:
- "Peking University"
- "Google"
- "The Hong Kong University of Science and Technology"
- "State Key Laboratory of General Artificial Intelligence, School of Intelligence Science and Technology, Peking University"
- "College of Future Technology, Peking University"
year: 2026
published_at: "2026-09-21T17:55:20Z"
updated_at: "2026-11-18T19:20:46Z"
collection_added_at: "2026-09-30"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Agent harnesses, the external systems that mediate model-environment interaction, can substantially improve agent performance, but their gains remain tied to the harness at deployment. Because the best harness varies across domains, instances, and models, a general-purpose agent must either settle for a suboptimal shared harness or route among an ever-growing set of specialized ones. We therefore study agent harness distillation: using a domain- or instance-optimized harness as training-time guidance and transferring the behaviors it induces into model weights, so that its gains survive under a single fixed target harness. The challenge is that the two harnesses differ in action space and available information, so guidance from the optimized harness cannot serve directly as supervision for the target one. We introduce Harness-Zero, which enables harness distillation through agent-as-harness. Guided by the optimized harness, a harnessing agent corrects student responses before execution in the target harness's action space, turning harness guidance into training demonstrations. Fine-tuning on the resulting trajectories internalizes harness-induced behavior into the model, so the specialized harness can be removed at deployment. Our experiments spanning knowledge work, tool use, and science domains show that: (1) For frontier LLMs using the same evolved harness, agent-as-harness outperforms code-as-harness. (2) With the specialized harness removed at deployment, Harness-Zero improves the base model's macro-average task success from 23.3% to 44.3%, even exceeding the 41.7% it reaches with that harness still attached, while reducing inference token usage by 27%-86%. (3) Harness-Zero recovers harness-induced behaviors absent from the base model, with 82.3% average recovery across 28 patterns in the three domains."
summary: "Evolves a shared domain harness from recurring failures, then uses a harnessing agent to turn its guidance into reviewed trajectories for distillation into a standalone student."
doi: "10.48550/arXiv.2609.24974"
url: "https://arxiv.org/abs/2609.24974v2"
pdf: "https://arxiv.org/pdf/2609.24974v2"
research_directions:
- "Artificial Intelligence"
- "Natural Language Processing"
- "Neural and Evolutionary Computing"
research_keywords:
- "Large Language Models"
- "Tool Use"
- "LLM agents"
- "agent harness"
- "harness evolution"
- "harness distillation"
- "agent-as-harness"
- "fine-tuning"
arxiv_categories:
- "cs.AI"
- "cs.CL"
- "cs.NE"
arxiv_id: "2609.24974"
github:
- "https://github.com/metaevo-ai/harness-zero"
- "https://github.com/anomalyco/opencode"
- "https://github.com/earendil-works/pi"
- "https://github.com/harbor-framework/harbor"
- "https://github.com/langchain-ai/deepagents"
- "https://github.com/MoonshotAI/kimi-code"
- "https://github.com/openai/codex"
- "https://github.com/SWE-agent/mini-swe-agent"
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
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and that budget is used up ($0.0006 remaining; resets at midnight UTC). Use your own key instead: add ?api_key=YOUR_"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

根据反复出现的失败改进领域共享 Harness，再由审核智能体将其指导转为修正后的执行轨迹，通过蒸馏让学生在移除专用 Harness 后保留相关能力。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
