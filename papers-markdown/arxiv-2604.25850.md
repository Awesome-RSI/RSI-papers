---
title: "Agentic Harness Engineering: Observability-Driven Automatic Evolution of Coding-Agent Harnesses"
nickname: "AHE"
authors:
- "Jiahang Lin"
- "Shichun Liu"
- "Chengjun Pan"
- "Lizhi Lin"
- "Shihan Dou"
- "Zhiheng Xi"
- "Xuanjing Huang"
- "Hang Yan"
- "Zhenhua Han"
- "Tao Gui"
- "Yu-Gang Jiang"
institutions:
- "Fudan University"
- "Peking University"
- "Shanghai Qiji Zhifeng Co., Ltd"
- "Fudan University 2Peking University"
- "Shanghai Qiji Zhifeng Co., Ltd 4Shanghai Innovation Institute /githubchina-qijizhifeng/agentic-harness-engineering"
year: 2026
published_at: "2026-04-28T16:55:02Z"
updated_at: "2026-11-22T15:42:10Z"
collection_added_at: "2026-09-07"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Harnesses are now central to coding-agent performance, mediating how models interact with tools and execution environments. Yet harness engineering remains a manual craft, because automating it faces a heterogeneous action space across editable components, voluminous trajectories that bury actionable signal, and edits whose effect is hard to attribute. We introduce Agentic Harness Engineering (AHE), a closed loop that addresses these challenges through three matched observability pillars: (1) component observability gives every editable harness component a file-level representation so the action space is explicit and revertible; (2) experience observability distills millions of raw trajectory tokens into a layered, drill-down evidence corpus that an evolving agent can actually consume; and (3) decision observability pairs every edit with a self-declared prediction, later verified against the next round's task-level outcomes. Together, these pillars turn every edit into a falsifiable contract, so harness evolution proceeds autonomously without collapsing into trial-and-error. Empirically, ten AHE iterations lift pass@1 on Terminal-Bench 2 from 69.7% to 77.0%, surpassing the human-designed harness Codex-CLI (71.9%) and the self-evolving baselines ACE and TF-GRPO. The frozen harness transfers without re-evolution: on SWE-bench-verified it tops aggregate success at 12% fewer tokens than the seed, and on Terminal-Bench 2 it yields +5.1 to +10.1pp cross-family gains across three alternate model families, indicating the evolved components encode general engineering experience rather than benchmark-specific tuning. Ablations localize the gain to tools, middleware, and long-term memory rather than the system prompt, suggesting factual harness structure transfers while prose-level strategy does not."
summary: "Distills batches of coding-agent trajectories into layered diagnostics, edits file-level harness components, and uses next-round task outcomes to verify or roll back each predicted change."
doi: "10.48550/arXiv.2604.25850"
url: "https://arxiv.org/abs/2604.25850v5"
pdf: "https://arxiv.org/pdf/2604.25850v5"
research_directions:
- "Natural Language Processing"
- "Software Engineering"
research_keywords:
- "Reinforcement Learning"
- "Self-Evolving Models"
arxiv_categories:
- "cs.CL"
- "cs.SE"
arxiv_id: "2604.25850"
citation_count: 211
citation_source: "Semantic Scholar"
citation_checked_at: "2026-12-11T06:05:47Z"
github:
- "https://github.com/anthropics/claude-code"
- "https://github.com/nex-agi/NexAU"
- "https://github.com/china-qijizhifeng/agentic-harness-engineering"
- "https://github.com/anomalyco/opencode"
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
  - "Benchmark"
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
  - "General"
collection_metadata:
  collection: "awesome-rsi"
  type: "method"
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "semantic_scholar"
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and that budget is used up ($0.0006 remaining; resets at midnight UTC). Use your own key instead: add ?api_key=YOUR_"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

把成批的编程智能体轨迹提炼为分层诊断，修改文件级 Harness 组件，再用下一轮任务结果验证或撤销每项预期改动。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
