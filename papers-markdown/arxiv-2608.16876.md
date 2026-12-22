---
title: "AutoSR: Automatic Symbolic Regression by Searching Research States"
nickname: "AutoSR"
authors:
- "Kejia Zhang"
- "Youran Sun"
- "Xinyu Ren"
- "Chugang Yi"
- "Haizhao Yang"
institutions:
- "University of Maryland"
- "The Chinese University of Hong Kong"
- "Department of Mathematics, University of Maryland, College Park, MD, USA"
- "The Chinese University of Hong Kong, Hong Kong SAR, China"
year: 2026
published_at: "2026-08-17T17:55:26Z"
updated_at: "2026-08-17T17:55:26Z"
collection_added_at: "2026-11-04"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "We introduce Automatic Symbolic Regression (AutoSR), a fully automated system that instantiates Research-Space Symbolic Regression by searching persistent scientific investigations rather than isolated equations. Finite, noisy data often yield numerically competitive expressions that imply very different behavior outside the observed regime, making numerical fit and syntactic complexity insufficient measures of scientific credibility. Existing approaches largely focus on improving expressions, yet the search typically retains little beyond the resulting formula and score, losing the scientific record, such as motivations and probes, that inform what to try next. AutoSR preserves this record in a \\textbf{Research State}, coupling each candidate equation with the reasoning, computational evidence, and independent review developed along its branch. Proposer--reviewer agents develop these states under progressive-widening Monte Carlo tree search (PW-MCTS), which allocates computation across competing investigations, while the accumulated research record is ultimately synthesized into a final report that explains the leading relation and the basis for its selection. Across nine selected challenges from two benchmark suites, AutoSR recovers algebraically equivalent relations in every case, including three cp3-bench problems that no published system recovers and six structurally diverse LSR-Transform problems. Overall, AutoSR extends symbolic regression from equation-level search toward automated scientific investigation, allowing scientific knowledge and accumulated evidence to shape both what is explored and how the resulting equation is justified."
summary: "Searches a symbolic-regression problem as a tree of research states, each keeping a candidate equation with its reasoning, computational evidence, failed tests, and an independent review that descendants inherit, and allocates proposer-reviewer cycles with progressive-widening MCTS."
doi: "10.48550/arXiv.2608.16876"
url: "https://arxiv.org/abs/2608.16876v1"
pdf: "https://arxiv.org/pdf/2608.16876v1"
research_directions:
- "Symbolic Computation"
- "Artificial Intelligence"
- "Machine Learning"
- "math.NA"
research_keywords:
- "Reasoning"
arxiv_categories:
- "cs.SC"
- "cs.AI"
- "cs.LG"
- "math.NA"
arxiv_id: "2608.16876"
citation_count: 1
citation_source: "Semantic Scholar"
citation_checked_at: "2026-12-11T05:46:18Z"
github:
- "https://github.com/AutoResearch-Factory/AutoSR"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Memory"
  - "Other artifact"
  mode:
  - "Offline"
  topology:
  - "Tree"
  selection:
  - "Artifact validation"
  - "Instance result"
  updater:
  - "Joint"
  source:
  - "Train/dev set"
  - "Environment"
  - "Executable verifier"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Non-binary"
  - "Non-score"
  - "LLM-as-a-judge"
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
- "semantic_scholar"
- "pdf"
extracted_at: "2026-12-21T06:28:49Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and that budget is used up ($0.0006 remaining; resets at midnight UTC). Use your own key instead: add ?api_key=YOUR_"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

把符号回归问题当作一棵研究状态树来搜索：每个状态保存候选方程及其推理、计算证据、失败尝试和独立评审，子节点会继承这些记录；用渐进展宽的蒙特卡洛树搜索分配提议–评审循环。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
