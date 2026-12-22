---
title: "HarnessMinusMinus: A Technical Report on Efficient Agent Harnesses"
nickname: "HarnessMM"
authors:
- "Yuhua Jiang"
- "Chang Xu"
- "Feifei Gao"
- "Li Zhao"
institutions:
- "Tsinghua University"
- "Microsoft Research Asia"
- "Tsinghua University 2Microsoft Research Asia (MSRA)"
year: 2026
published_at: "2026-10-23T15:47:47Z"
updated_at: "2026-11-28T04:24:01Z"
collection_added_at: "2026-11-08"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Agent harnesses often invoke reasoning after each tool result, even when earlier calls have already determined subsequent actions. We introduce HarnessMinusMinus (HarnessMM), a framework centered on Executable Decision Graphs (EDGs). An EDG binds resolved native actions and literal arguments to causal dependencies and public execution guards. This representation preserves decisions across tool transitions and lets later feedback determine their readiness without regenerating their content. Within an EDG, Guarded Decision Reuse (GDR) preserves the graph and activates eligible nodes; Certified Callback Substitution (CCS) executes them through the native tool interface and records omission of the corresponding reasoning callbacks. Recursive self-improvement (RSI) uses training feedback to refine the rules that construct and execute these graphs, with validation selecting the deployment configuration. Actor weights stay fixed, and new semantic decisions return control to the original reasoning model. This technical report consolidates the graph framework, implementations, and studies across coding, tool-based, and visual-agent settings. On HumanEval, HarnessMM preserves Codex success at 90.82% while reducing Tokens/task (k) from 66.72 to 47.02 (29.54% saving). For DeepSeek Harness, success improves from 71.43% to 85.71% while Tokens/task (k) decrease from 96.28 to 11.62 (87.93% saving). An MBPP ablation shows 26.91% lower cost than single-use graphs and 19.52% lower cost than retained callbacks. The report also summarizes the HarnessMM-V visual-agent study and documents optimization overhead and execution time where measured. Code is available at https://github.com/microsoft/HarnessMinusMinus."
summary: "Cuts repeated reasoning calls by executing actions an earlier call already fixed once tool receipts satisfy their guards, and refines the surrounding harness's instructions, rule slots, and context settings from training results and token usage, keeping a candidate only if validation shows preserved quality at lower token cost."
doi: "10.48550/arXiv.2610.32813"
url: "https://arxiv.org/abs/2610.32813v3"
pdf: "https://arxiv.org/pdf/2610.32813v3"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Reasoning"
- "Self-Evolving Models"
arxiv_categories:
- "cs.AI"
arxiv_id: "2610.32813"
github:
- "https://github.com/microsoft/HarnessMinusMinus"
- "https://github.com/deepseek-ai/deepseek-harness"
- "https://github.com/openai/codex"
- "https://github.com/tsinghua-fib-lab/Auto"
- "https://github.com/harbor-framework/terminal-bench-2"
- "https://github.com/tsinghua-fib-lab/AutoSOTA"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "Artifact validation"
  - "Combined metrics"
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

在工具回执满足守卫条件时直接执行先前推理调用已确定的动作，省去重复的推理调用；并根据训练集上的任务结果和 token 消耗修改外围 Harness 的指令、规则槽位和上下文设置，只有在验证集上保持质量且降低 token 开销的候选才会保留。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
