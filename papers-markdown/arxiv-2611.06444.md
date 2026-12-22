---
title: "EvoGuard: Mitigating Degradation in Online Skill Evolution"
nickname: "EvoGuard"
authors:
- "Yanli Wang"
- "Zichen Bai"
- "Tianyue Jiang"
- "Kunming Shao"
- "Junhao Shi"
- "Xueqin Liu"
- "Jinguo Sun"
- "Muye Li"
- "Tingting Bi"
- "Yanlin Wang"
- "Shaoqiang Zheng"
- "Xuefei Diao"
- "Zhuwei Zeng"
- "Nan Duan"
- "Peng Cao"
institutions:
- "JD.com"
- "Sun Yat-sen University"
- "University of Melbourne"
- "Hong Kong University of Science and Technology"
- "JD.Com 2Sun Yat-sen University 3The University of Melbourne"
- "The Hong Kong University of Science and Technology"
year: 2026
published_at: "2026-11-04T12:47:32Z"
updated_at: "2026-11-04T12:47:32Z"
collection_added_at: "2026-11-11"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Skills let language agents reuse experience across tasks as natural-language documents. Recent work evolves skills from interaction, but existing methods have limitations when skills evolve online. Prior methods update a skill offline from a batch of trajectories collected over many tasks. Some then adopt the new skill without any check, which can degrade the skill over time. Others keep it only if it improves performance on a held-out validation set, which is too slow and costly to run after every update. We introduce EvoGuard, a pairwise skill selector that mitigates skill degradation at low latency and cost. We first run the agent iteratively to build pools of skills and score each skill on a private test set to obtain utility labels. We pair the skills and use rejection sampling to keep only pairs with a clear utility gap. The selector is trained on the logits of two label tokens to pick the better skill. At deployment it decides in a single forward pass, which is significantly faster than evaluation on the private test set. Compared with adopting every new skill, EvoGuard improves success by 11.0% on ALFWorld, 5.9% on ScienceWorld, and 2.7% on LiveCodeBench."
summary: "After each task in an online stream, a fixed generator rewrites the task family's SKILL.md from the trajectory and outcome; a well-formed rewrite replaces the current skill only if a pairwise selector, trained offline on skill pairs with clear utility gaps, prefers it in a single forward pass over the two skill texts."
doi: "10.48550/arXiv.2611.06444"
url: "https://arxiv.org/abs/2611.06444v1"
pdf: "https://arxiv.org/pdf/2611.06444v1"
research_directions:
- "Natural Language Processing"
research_keywords:
- "AI Agents"
arxiv_categories:
- "cs.CL"
arxiv_id: "2611.06444"
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Skill"
  mode:
  - "Online"
  topology:
  - "Sequential"
  selection:
  - "Artifact validation"
  updater:
  - "Teacher"
  source:
  - "Benchmark"
  - "Environment"
  - "Executable verifier"
  feedback:
  - "Score"
  - "Binary"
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

在线任务流中，每完成一个任务，固定的生成器就根据轨迹和结果重写该任务类别的 SKILL.md；格式合格的新版还要交给成对选择器，选择器离线用效用差距明显的技能对训练，只读新旧两份技能文本、一次前向计算即给出判断，认为新版更好才替换当前技能。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
