---
title: "ParetoSaddler: Pareto-Guided Optimization of Agent Harnesses for Quality and Cost"
nickname: "ParetoSaddler"
authors:
- "Xingzhi Qian"
- "Sungho Park"
- "Rongyuan Tan"
- "Jianbo Yu"
- "Jue Zhang"
- "Lorenzo Cavallaro"
- "Menglin Xia"
- "Yanzhi Chen"
- "Xinnuo Xu"
- "Yu Kang"
- "Xinran Zheng"
- "Gagan Somashekar"
- "Xuchao Zhang"
- "Chetan Bansal"
- "Qingwei Lin"
- "Victor Rühle"
institutions:
- "University College London"
- "Pohang University of Science and Technology"
- "Southern University of Science and Technology"
- "Southeast University"
- "Microsoft"
- "Mohamed bin Zayed University of Artificial Intelligence"
- "University College London 2Pohang University of Science and Technology"
- "Southern University of Science and Technology 4Southeast University"
- "Microsoft 6Mohamed bin Zayed University of Artificial Intelligence"
year: 2026
published_at: "2026-11-01T17:36:05Z"
updated_at: "2026-11-01T17:36:05Z"
collection_added_at: "2026-11-08"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Harness optimization can substantially improve LLM agents without modifying model weights, but existing methods primarily optimize response quality. Extending them to joint quality--cost optimization introduces a challenge: applying the deployment preference during intermediate updates can prematurely reject candidates that are valuable for later improvements. We introduce ParetoSaddler, which addresses this mismatch by separating intermediate candidate promotion from final deployment selection. At each iteration, an optimizer updates a parent harness to produce a candidate, and then compares the two over repeated executions and uses Bayesian bootstrap Pareto support to promote candidates showing credible progress in either quality or cost. Promoted candidates receive broader development evaluation and remain available as parents for later optimization steps. We evaluate ParetoSaddler on ClawMark and GAIA2 using domain-disjoint splits. On ClawMark, ParetoSaddler improves quality from 70.86\\% to 81.35\\% while reducing cost from \\$1.17 to \\$1.01 per task; on GAIA2, it improves quality from 56.22\\% to 62.89\\% while reducing cost from \\$0.78 to \\$0.45 per task. The Pareto-selected harnesses also achieve higher quality at lower cost than quality-only harness optimization. Analysis shows that Pareto-aware optimization retains intermediate candidates that would be discarded by deployment preference but can support later improvements, while Bayesian bootstrap screening filters out candidates whose gains are weakly supported across runs."
summary: "Has an external optimizer patch an agent's harness code, prompts, and skill files from repeated runs on training mini-batches, promotes a candidate when Bayesian bootstrap resampling credibly supports a quality gain or cost cut over its parent, keeps promoted candidates as parents, and applies the deployment quality–cost preference only at final selection."
doi: "10.48550/arXiv.2611.02079"
url: "https://arxiv.org/abs/2611.02079v1"
pdf: "https://arxiv.org/pdf/2611.02079v1"
research_directions:
- "Artificial Intelligence"
- "Natural Language Processing"
- "Machine Learning"
- "Multiagent Systems"
research_keywords:
- "Large Language Models"
- "AI Agents"
arxiv_categories:
- "cs.AI"
- "cs.CL"
- "cs.LG"
- "cs.MA"
arxiv_id: "2611.02079"
github:
- "https://github.com/en/copilot"
- "https://github.com/openclaw/openclaw"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Graph"
  selection:
  - "Combined metrics"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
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

由外部优化器根据训练小批量上的重复运行结果，修改智能体的 Harness 代码、Prompt 和技能文件；只有贝叶斯 bootstrap 重采样可信地表明候选相对父版本提升了质量或降低了成本时，才晋升该候选并保留为后续父版本，部署时的质量–成本偏好只在最终选择时使用。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
