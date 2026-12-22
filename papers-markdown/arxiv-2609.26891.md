---
title: "Harness as a Language: A Minimalist Agent Framework With Maximal Expressivity"
nickname: "JAZ"
authors:
- "Zhening Li"
- "Joshua Liu"
- "Mateja Vukelic"
- "Nicole Shen"
- "Supriya Lall"
- "Amitayush Thakur"
- "Alex Zhang"
- "Omar Khattab"
- "Jonathan Light"
- "Armando Solar-Lezama"
institutions:
- "Massachusetts Institute of Technology"
- "MIT CSAIL 2Independent Researcher 0 20 40 60 80 100 cost per run (USD) 20 40 60 80pass rate (far recall, %) better cheaper StuLife long-horizon no memory system has memory system 20 40 60 80 100 120 cost per run (USD) 45 50 65 70 75 pass rate (%) better cheaper AppWorld self-improvement no meta-harness has meta-harness JAZ invoke (ours) Letta/MemGPT ACE CodeAct+subagents CodeAct"
year: 2026
published_at: "2026-09-22T18:00:08Z"
updated_at: "2026-11-26T09:18:17Z"
collection_added_at: "2026-09-30"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Modern language-model agents are built around the agent loop: the LLM is placed in an environment exposing a set of tools, and the LLM has full control over the workflow by alternating between tool calls and observing their output. However, certain capabilities such as long-term memory and self-improvement currently require specialized systems beyond the agent loop itself. We built an LLM agent framework, JAZ, to explore the extent to which a minimal harness that is little more than the agent loop itself can accomplish tasks these specialized systems are built for. JAZ exposes a single LLM-based primitive `invoke` and provides a set of built-in hooks that allow the programmer to apply constraints and perform monitoring. Generalizing existing code-mode agent loops, `invoke` is the simplest loop that satisfies two defining properties: (1) the LLM can write arbitrary executable code that can include recursive calls to `invoke`; (2) all inputs to `invoke` and the LLM's interaction history with the code environment are variables in the code environment, i.e., everything visible to the LLM can be accessed programmatically. We motivate our design from first principles, viewing `invoke` as a language primitive representing a function whose implementation is provided at runtime by an LLM every time it is called. To validate the design of our core `invoke` primitive, we evaluate `invoke` - with only prompting, no manually designed tools, harness, or external systems (e.g., memory or the file system) - on workflows traditionally implemented through specialized harnesses. On long-horizon workflows requiring recall far beyond the context window, JAZ `invoke` outperforms Letta/MemGPT at a fraction of its cost on the recall-heavy portion of StuLife. On continual self-improvement, JAZ `invoke` matches ACE at a fraction of its cost on AppWorld."
summary: "Lets a meta-agent revise a solver's prompts and executable skills from task feedback, while a programmable context interface also supports long-horizon memory."
doi: "10.48550/arXiv.2609.26891"
url: "https://arxiv.org/abs/2609.26891v3"
pdf: "https://arxiv.org/pdf/2609.26891v3"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "AI Agents"
arxiv_categories:
- "cs.AI"
arxiv_id: "2609.26891"
github:
- "https://github.com/jaz-lang/jaz"
- "https://github.com/jaz-lang/jaz-evals"
- "https://github.com/langchain-ai/langchain"
- "https://github.com/anthropics/claude-code"
- "https://github.com/SWE-agent/mini-swe-agent"
- "https://github.com/pydantic/pydantic-ai"
- "https://github.com/stanfordnlp/dspy"
- "https://github.com/ace-agent/ace-appworld"
- "https://github.com/ace-agent/ace"
- "https://github.com/huggingface/smolagents"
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
  - "No validation"
  updater:
  - "Teacher"
  source:
  - "Benchmark"
  - "Environment"
  - "Executable verifier"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
  - "Non-score"
  - "Other"
  frequency:
  - "Trajectory"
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

让元智能体依据任务反馈修订执行智能体的 Prompt 和可执行 Skill，并通过可编程上下文接口支持长程记忆。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
