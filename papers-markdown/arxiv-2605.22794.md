---
title: "MOSS: Self-Evolution through Source-Level Rewriting in Autonomous Agent Systems"
nickname: "MOSS"
authors:
- "Qianshu Cai"
- "Yonggang Zhang"
- "Xianzhang Jia"
- "Huajiang Zheng"
- "Wei Xue"
- "Jun Song"
- "Xinmei Tian"
- "Yike Guo"
institutions:
- "University of Science and Technology of China"
- "Hong Kong Generative AI Research & Development Center"
- "Hong Kong University of Science and Technology"
- "Hong Kong Baptist University"
- "The Hong Kong University of Science and Technology"
year: 2026
published_at: "2026-05-21T17:48:33Z"
updated_at: "2026-05-23T13:08:16Z"
collection_added_at: "2026-09-15"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Autonomous agentic systems are largely static after deployment: they do not learn from user interactions, and recurring failures persist until the next human-driven update ships a fix. Self-evolving agents have emerged in response, but all confine evolution to text-mutable artifacts -- skill files, prompt configurations, memory schemas, workflow graphs -- and leave the agent harness untouched. Since routing, hook ordering, state invariants, and dispatch live in code rather than in any text artifact, an entire class of structural failure is physically unreachable from the text layer. We argue that source-level adaptation is a fundamentally more general medium: it is Turing-complete, a strict superset of every text-mutable scope, takes effect deterministically rather than through base-model compliance, and does not erode under long-context drift. We present MOSS, a system that performs self-rewriting at the source level on production agentic substrates. Each evolution is anchored to an automatically curated batch of production-failure evidence and proceeds through a deterministic multi-stage pipeline; code modification is delegated to a pluggable external coding-agent CLI while MOSS retains stage ordering and verdicts. Candidates are verified by replaying the batch against the candidate image in ephemeral trial workers, then promoted via user-consent-gated, in-place container swap with health-probe-gated rollback. On OpenClaw, MOSS lifts a four-task mean grader score from 0.25 to 0.61 in a single cycle without human intervention."
summary: "Turns deployment failures into source-code revisions, tests rebuilt agents on captured tasks, and promotes fixes through consent and health-check gates."
doi: "10.48550/arXiv.2605.22794"
url: "https://arxiv.org/abs/2605.22794v2"
pdf: "https://arxiv.org/pdf/2605.22794v2"
research_directions:
- "Artificial Intelligence"
- "Machine Learning"
research_keywords:
- "Self-Evolving Models"
arxiv_categories:
- "cs.AI"
- "cs.LG"
arxiv_id: "2605.22794"
github:
- "https://github.com/hkgai-official/Moss"
- "https://github.com/Hmbown/DeepSeek-TUI"
- "https://github.com/NousResearch/hermes-agent"
- "https://github.com/NousResearch/hermes-agent-self-evolution"
- "https://github.com/openai/codex"
- "https://github.com/openclaw/openclaw"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  mode:
  - "Online"
  topology:
  - "Sequential"
  selection:
  - "Artifact validation"
  - "Combined metrics"
  updater:
  - "Teacher"
  source:
  - "Environment"
  - "Executable verifier"
  - "LLM feedback"
  - "Human"
  feedback:
  - "Score"
  - "Non-binary"
  - "Non-score"
  - "LLM-as-a-judge"
  - "Other"
  frequency:
  - "Batch"
  scope:
  - "General"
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

根据部署中的失败修改 Agent 源码，重建后回放相关任务，再通过用户确认和健康检查将修复应用到后续运行。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
