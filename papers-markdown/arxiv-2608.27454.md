---
title: "WikiSkill: Compiling Agent Experience into Persistent Knowledge for Skill Evolution"
nickname: "WikiSkill"
authors:
- "Liyan Tang"
- "Cyrus Rashtchian"
- "Chun-Sung Ferng"
- "Andrew Tomkins"
- "Da-Cheng Juan"
- "Tu Vu"
institutions:
- "Google Research"
- "Virginia Tech"
- "Virginia Tech Agent skillspackage specialized knowledge and workflows into reusable resources that extend AI agent capabilities. Recent work automatically discovers such skills from agent experience, which enables agents to progressively adapt through interaction. However, the insights that guide skill development typically remain scattered across optimization histories, limiting their systematic reuse across iterations. We introduce WikiSkill, a framework that co-evolves agent skills with apersistentknowledge base (wiki). At a high level, WikiSkill separates raw execution experience, accumulated knowledge, and executable skills, while continuously consolidating experience into the wiki, which subsequent skill updates can build on. Across diverse benchmarks and models, WikiSkill consistently outperformsstate-of-the-art skill-evolution methods and improves over no-skill baselines in most model-benchmark settings. We find that skill evolution complements model scaling: larger models generally benefit more from evolved skills, while smaller models with skills can outperform substantially larger models without them. We also find that evolved skills transfer effectively across models and model families, and skills evolved by other models can outperform self-evolved skills. Finally, our ablation studies confirm that persistent knowledge accumulation in the wiki is critical for effective skill evolution. These results demonstrate the benefits of systematically accumulating and refining agent experience for developing reusable and transferable skills. Qwen3.5-4B Qwen3.5-9B Qwen3.6-27B Gemini 3.5 Flash 30% 45% 60% 75%Accuracy (%) No skill EvoSkill SkillOpt WikiSkill Figure 1| WikiSkill consistently improves over both the no-skill baseline and existing skill- evolution methods.Interestingly, its advantage becomes more pronounced for stronger models. We report average accuracy across the evaluated benchmarks for each model using no skills or skills evolved by EvoSkill, SkillOpt, and WikiSkill (see Table 1 for details). Corresponding author(s): lytang@google.com, ttvu@google.com ©2026 Google. All rights reserved arXiv:2608.27454v1 [cs.AI] 27 Aug 2026"
year: 2026
published_at: "2026-08-27T17:59:11Z"
updated_at: "2026-08-27T17:59:11Z"
collection_added_at: "2026-09-08"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Agent skills package specialized knowledge and workflows into reusable resources that extend AI agent capabilities. Recent work automatically discovers such skills from agent experience, which enables agents to progressively adapt through interaction. However, the insights that guide skill development typically remain scattered across optimization histories, limiting their systematic reuse across iterations. We introduce WikiSkill, a framework that co-evolves agent skills with a persistent knowledge base (wiki). At a high level, WikiSkill separates raw execution experience, accumulated knowledge, and executable skills, while continuously consolidating experience into the wiki, which subsequent skill updates can build on. Across diverse benchmarks and models, WikiSkill consistently outperforms state-of-the-art skill-evolution methods and improves over no-skill baselines in most model-benchmark settings. We find that skill evolution complements model scaling: larger models generally benefit more from evolved skills, while smaller models with skills can outperform substantially larger models without them. We also find that evolved skills transfer effectively across models and model families, and skills evolved by other models can outperform self-evolved skills. Finally, our ablation studies confirm that persistent knowledge accumulation in the wiki is critical for effective skill evolution. These results demonstrate the benefits of systematically accumulating and refining agent experience for developing reusable and transferable skills."
summary: "Maintains an immutable raw-trace layer and a persistent wiki that survives rejected skill edits, allowing later skill updates to build on accumulated evidence."
doi: "10.48550/arXiv.2608.27454"
url: "https://arxiv.org/abs/2608.27454v1"
pdf: "https://arxiv.org/pdf/2608.27454v1"
research_directions:
- "Artificial Intelligence"
- "Natural Language Processing"
research_keywords:
- "AI Agents"
arxiv_categories:
- "cs.AI"
- "cs.CL"
arxiv_id: "2608.27454"
github:
- "https://github.com/karpathy/442a6"
- "https://github.com/karpathy/442a6bf555914893e9891c11519de94f"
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
  - "Benchmark score"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
  - "Non-score"
  - "Ground truth"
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

用不可变的原始轨迹和持续更新的 Wiki 保存跨轮经验，即使候选 Skill 被拒，后续提案仍能利用这些证据继续改进。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
