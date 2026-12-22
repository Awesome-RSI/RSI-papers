---
title: "Hyperagents"
nickname: "Hyperagents"
authors:
- "Jenny Zhang"
- "Bingchen Zhao"
- "Wannan Yang"
- "Jakob Foerster"
- "Jeff Clune"
- "Minqi Jiang"
- "Sam Devlin"
- "Tatiana Shavrina"
institutions:
- "University of British Columbia"
- "Vector Institute"
- "University of Edinburgh"
- "New York University"
- "FAIR at Meta"
- "Meta Superintelligence Labs"
- "Canada CIFAR AI Chair"
year: 2026
published_at: "2026-03-19T20:50:08Z"
updated_at: "2026-11-01T21:28:39Z"
collection_added_at: "2026-09-15"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Self-improving AI systems aim to reduce reliance on human engineering by learning to improve their own learning and problem-solving processes. Existing approaches to self-improvement rely on fixed, handcrafted meta-level mechanisms, fundamentally limiting how fast such systems can improve. The Darwin Gödel Machine (DGM) demonstrates open-ended self-improvement in coding by repeatedly generating and evaluating self-modified variants. Because both evaluation and self-modification are coding tasks, gains in coding ability can translate into gains in self-improvement ability. However, this alignment does not generally hold beyond coding domains. We introduce \\textbf{hyperagents}, self-referential agents that integrate a task agent (which solves the target task) and a meta agent (which modifies itself and the task agent) into a single editable program. Crucially, the meta-level modification procedure is itself editable, enabling metacognitive self-modification, improving not only the task-solving behavior, but also the mechanism that generates future improvements. We instantiate this framework by extending DGM to create DGM-Hyperagents (DGM-H), eliminating the assumption of domain-specific alignment between task performance and self-modification skill to potentially support self-accelerating progress on any computable task. Across diverse domains, the DGM-H improves performance over time and outperforms baselines without self-improvement or open-ended exploration, as well as prior self-improving systems. Furthermore, the DGM-H improves the process by which it generates new agents (e.g., persistent memory, performance tracking), and these meta-level improvements transfer across domains and accumulate across runs. DGM-Hyperagents offer a glimpse of open-ended AI systems that do not merely search for better solutions, but continually improve their search for how to improve."
summary: "Makes both the task agent and its meta-agent editable, allowing archived agents to improve task-solving code and the procedure used to generate later modifications."
doi: "10.48550/arXiv.2603.19461"
url: "https://arxiv.org/abs/2603.19461v2"
pdf: "https://arxiv.org/pdf/2603.19461v2"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Self-Evolving Models"
- "Parameter-Efficient Fine-Tuning"
- "AI Safety"
arxiv_categories:
- "cs.AI"
arxiv_id: "2603.19461"
github:
- "https://github.com/facebookresearch/Hyperagents"
- "https://github.com/Genesis-Embodied-AI/Genesis"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Memory"
  mode:
  - "Offline"
  topology:
  - "Graph"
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

把任务 Agent 和负责修改它的 Meta-Agent 放进同一个可编辑程序，让历史版本既能改进解题代码，也能修改生成后续改进的方法。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
