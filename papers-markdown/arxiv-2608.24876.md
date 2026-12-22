---
title: "Recursive Experiential-Working Memory Evolution for Long-Horizon Agent Harnesses"
nickname: "Recuris"
authors:
- "Zhaochen Yu"
- "Yingcheng Wu"
- "Zhenfei Yin"
- "Kaiyuan Chen"
- "Zhe Zhao"
- "Mengdi Wang"
- "Shuicheng Yan"
- "Ling Yang"
institutions:
- "National University of Singapore"
- "Stanford University"
- "University of Oxford"
- "Princeton University"
- "NUS 2Stanford University 3University of Oxford 4Princeton University https://github.com/Gen-Verse/Recuris Recursive self-improvement (RSI) remains hard in long-horizon tasks, where growing histories obscure the task state and misalign skill invocation. We introduceRecuris, a recursive Experiential– Working Memory architecture for long-horizon agent harnesses, in which Working Memory tracks task progress and guides skill selection from Experiential Memory, grounding skill use in current needs rather than the full history. This coupling also turns execution into structured evidence that localizes failures to specific memory components. Across tasks, a fixed Meta-Agent turns that evidence into localized, validation-gated updates to Skill Memory that reshape execution and yield new evidence, forming abounded recursive memory-evolution loop. Across four long-horizon benchmarks and ten models, Recuris improves task success in 35 of the 37 completed model–benchmark pairs, carrying frontier models to SOTA-level task success: on𝜏2-Bench it adds+17.8 points toGPT-5.6 Soland +15.6 toClaude Opus 5, taking Opus 5 to87.9%, and+16.6/+13.5points on Qwen3.6-27B/35B on SkillFlow. The advantage widens as the interaction horizon grows, to+32.2points on the longest tasks, and common long-horizon failures fall by up to80%. These results position recursively evolving memory as a scalable foundation for RSI, enabling agents to continuously transform accumulated experience into increasingly effective long-horizon behavior. 0 25 50 75 100 Task success on that row's benchmark (%) FRONTIER MODELS τ2-Retail Doubao-2.0-Pro GPT-5.6 Sol Claude Opus 5 SkillFlow Doubao-2.0-Pro τ2-Airline GPT-5.6 Sol OPEN-WEIGHT MODELS SkillFlow Qwen3.6-27B Qwen3.6-35B τ2-Retail Granite-4.1-3B GPT-OSS-20B Qwen3.6-27B agent alone + Recuris (avg@4) Gain Performance from 3B to Frontier Models 58.1 81.4 +23.3 58.3 76.1 +17.8 72.4 87.9 +15.6 34.6 51.4 +16.8 79.0 86.0 +7.0 42.2 58.7 +16.6 35.3 48.8 +13.5 9.7 23.0 +13.4 50.6 60.8 +10.2 62.8 71.2 +8.3 ≤ 15 15–18 18–21 21–24 24–31 >31 median turns to complete 0 25 50 75 100Task Success (%) +12.5 +20.0 +27.9 +28.7 +25.7 +32.2 Long-Horizon Performance longer tasks, larger gains Halluc. completion Omitted writes Zero-write episodes Wrong 1st tool call Error cascades Missed reads 0 25 50 75 100 Failure Rate (agent alone = 100) ↓ 86% ↓ 80% ↓ 62% ↓ 44% ↓ 24% ↓ 20% Failure-Mode Reduction Cut by 20–86% Figure 1| Recuris improves task success from 3B open-weight models to frontier models. Performance across (i) task success (%), (ii) task success by episode length, and (iii) six long-horizon failure modes, each rescaled so the agent alone=100, where a bar at 20 is an80%reduction."
year: 2026
published_at: "2026-08-25T17:56:35Z"
updated_at: "2026-08-25T17:56:35Z"
collection_added_at: "2026-08-31"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Recursive self-improvement (RSI) remains hard in long-horizon tasks, where growing histories obscure the task state and misalign skill invocation. We introduce Recuris, a recursive Experiential-Working Memory architecture for long-horizon agent harnesses, in which Working Memory tracks task progress and guides skill selection from Experiential Memory, grounding skill use in current needs rather than the full history. This coupling also turns execution into structured evidence that localizes failures to specific memory components. Across tasks, a fixed Meta-Agent turns that evidence into localized, validation-gated updates to Skill Memory that reshape execution and yield new evidence, forming a bounded recursive memory-evolution loop. Across four long-horizon benchmarks and ten models, Recuris improves task success in 35 of the 37 completed model-benchmark pairs, carrying frontier models to SOTA-level task success: on tau-bench it adds +17.8 points to GPT-5.6 Sol and +15.6 to Claude Opus 5, taking Opus 5 to 87.9%, and +16.6/+13.5 points on Qwen3.6-27B/35B on SkillFlow. The advantage widens as the interaction horizon grows, to +32.2 points on the longest tasks, and common long-horizon failures fall by up to 80%. These results position recursively evolving memory as a scalable foundation for RSI, enabling agents to continuously transform accumulated experience into increasingly effective long-horizon behavior. Code: https://github.com/Gen-Verse/Recuris"
summary: "Couples working and experiential memory so long-horizon execution localizes memory failures, then lets a fixed meta-agent make validation-gated updates to skill memory."
doi: "10.48550/arXiv.2608.24876"
url: "https://arxiv.org/abs/2608.24876v1"
pdf: "https://arxiv.org/pdf/2608.24876v1"
research_directions:
- "Artificial Intelligence"
- "Natural Language Processing"
research_keywords:
- "Self-Evolving Models"
arxiv_categories:
- "cs.AI"
- "cs.CL"
arxiv_id: "2608.24876"
github:
- "https://github.com/Gen-Verse/Recuris"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Offline"
  - "Offline → Online"
  topology:
  - "Sequential"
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

用工作记忆与经验记忆的耦合定位长程执行中的记忆故障，再由固定 Meta-Agent 对技能记忆进行经过验证的局部更新。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
