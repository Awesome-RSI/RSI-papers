---
title: "When Should Agents Remember? Falsification-Gated Self-Evolution for LLM Agents"
nickname: "FGSE"
authors:
- "Runxuan Tang"
- "Haoyu Gao"
- "Yuyan Ding"
- "Junyi Yao"
- "Zihao Zheng"
- "Zecheng Sheng"
- "Liwei Hou"
institutions:
- "Nanyang Technological University"
- "Georgia Institute of Technology"
- "University of Washington"
- "Washington University in St. Louis"
- "University of Sydney"
- "National University of Singapore"
- "Nanyang Technological University 2Georgia Institute of Technology"
- "University of Washington 4Washington University in St. Louis"
- "The University of Sydney 6National University of Singapore"
year: 2026
published_at: "2026-11-10T16:52:25Z"
updated_at: "2026-11-10T16:52:25Z"
collection_added_at: "2026-11-16"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "LLM agents increasingly operate in long-horizon, verifier-rich environments, but current self-improvement mechanisms often write episode-derived lessons directly into memory, making local success an unreliable signal for reusable and safe knowledge. This paper addresses the core question of when an experience-derived behavioral update should be admitted into persistent agent state. We propose Falsification-Gated Self-Evolution (FGSE), a verifier-grounded framework that represents each candidate lesson as a structured hypothesis with an explicit precondition, behavior change, expected effect, and verifier. FGSE applies the hypothesis only in a temporary state, tests it on target-transfer, falsification, and archived-regression probes, and then commits, refines, or rejects it according to measured gain and risk. Across web, app, tool-use, and long-term memory benchmarks, FGSE achieves strong task performance, including 39.8 WebArena success rate, 78.8 AppWorld average completion, and 0.724/0.487 Pass$^1$ on $τ$-Retail/$τ$-Airline, while reducing falsification failures to 5.0%, regression damage to 1.3%, and harmful committed updates to 3.6%. These results suggest that testing memory updates as hypotheses supports more reliable long-term adaptation."
summary: "Represents each episode-derived lesson as a structured hypothesis with a precondition, behavior patch, expected effect, and verifier; evaluates it temporarily on target-transfer, targeted falsification, and archived-regression probes; narrows the precondition once when failures are separable; and commits only updates that jointly pass gain, falsification, and regression thresholds, deactivating rules that exceed a post-commit violation limit."
doi: "10.48550/arXiv.2611.14326"
url: "https://arxiv.org/abs/2611.14326v1"
pdf: "https://arxiv.org/pdf/2611.14326v1"
research_directions:
- "Artificial Intelligence"
- "Machine Learning"
research_keywords:
- "Large Language Models"
- "Self-Evolving Models"
- "AI Agents"
arxiv_categories:
- "cs.AI"
- "cs.LG"
arxiv_id: "2611.14326"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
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
  - "Trajectory"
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

将每次交互得到的经验表示为包含适用条件、行为修补、预期效果和验证器的结构化假设，在临时状态下通过目标迁移、针对性反例和历史回归探测加以检验；若反例失败可通过收窄条件分离则修订一次适用条件，仅将同时满足迁移收益、反例风险与回归损伤阈值的更新写入持久记忆，并在后续运行中停用违规率超限的规则。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
