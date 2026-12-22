---
title: "From Failed Trajectories to Reliable LLM Agents: Diagnosing and Repairing Harness Flaws"
nickname: "HarnessFix"
authors:
- "Mengzhuo Chen"
- "Junjie Wang"
- "Zhe Liu"
- "Yawen Wang"
- "Haiming Zheng"
- "Qing Wang"
institutions:
- "State Key Laboratory of Complex System Modeling and Simulation Technology"
- "Institute of Software, Chinese Academy of Sciences"
- "University of Chinese Academy of Sciences"
- "Tianjin University"
- "State Key Laboratory of Complex System Modeling and Simulation Technology, Beijing, China"
- "Institute of Software, Chinese Academy of Sciences, Beijing, China"
- "University of Chinese Academy of Sciences, Beijing, China"
- "School of Computer Science and Technology, Tianjin University, Tianjin, China"
year: 2026
published_at: "2026-06-04T15:58:30Z"
updated_at: "2026-07-02T04:35:01Z"
collection_added_at: "2026-09-07"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "LLM agents increasingly rely on agent harness: the runtime infrastructure around the base model that defines execution environments, tool interfaces, context, lifecycle orchestration, observability, verification, and governance. Existing self-improving agents and automatic harness evolution methods mainly improve agents through runtime supervision, prompt optimization, workflow search, or harness modification based on final outcomes. However, they often fail to diagnose where the responsible evidence lies in failed trajectories and which harness implementation mechanism causes the unreliable behavior, resulting in broad, indirect, or poorly scoped changes. This paper proposes HarnessFix, a trace-grounded and diagnosis-driven framework for repairing agent harnesses. HarnessFix compiles raw execution traces and harness artifacts into a Harness-aware Trace Intermediate Representation (HTIR), which normalizes fragmented trajectory evidence, captures step-level data-flow and control-flow relations, and aligns runtime steps with the harness artifacts that shape their behavior. It then attributes failures to responsible steps and harness artifacts, and consolidates recurring diagnoses into repair-oriented flaw records. Finally, HarnessFix maps these records to scoped repair operators, generates patches under flaw-specific repair specifications, and accepts them through regression-aware validation. We evaluate HarnessFix on four popular benchmarks, and results show that it improves the performance over the initial harnesses by 6.3% to 18.4%, significantly outperforming human-designed and self-evolution baselines. HarnessFix highlights the value of treating failed trajectories not only as feedback signals, but also as structured evidence for diagnosing and repairing the harness mechanisms behind agent failures."
summary: "Compiles failed trajectories into a harness-aware representation, attributes failures to responsible steps and components, and applies scoped patches under regression-aware validation."
doi: "10.48550/arXiv.2606.06324"
url: "https://arxiv.org/abs/2606.06324v2"
pdf: "https://arxiv.org/pdf/2606.06324v2"
research_directions:
- "Software Engineering"
- "Multiagent Systems"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "AI Agents"
- "LLM agents"
- "harness engineering"
- "trace analysis"
arxiv_categories:
- "cs.SE"
- "cs.MA"
arxiv_id: "2606.06324"
github:
- "https://github.com/SkyworkAI/DeepResearchAgent"
- "https://github.com/harbor-framework/harbor"
- "https://github.com/SWE-agent/mini-swe-agent"
- "https://github.com/cuga-project/cuga-agent"
- "https://github.com/anomalyco/opencode"
- "https://github.com/HarnessFix/HarnessFix"
- "https://github.com/MiroMindAI/MiroFlow"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Memory"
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

把失败轨迹编译为 Harness 感知的中间表示，将故障归因到具体步骤和组件，再生成局部补丁并通过回归验证决定是否保留。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
