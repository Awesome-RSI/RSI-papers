---
title: "NavHarness: Towards Lifelong Embodied Navigation"
authors:
- "Xunyi Zhao"
- "Jian Zhou"
- "Sihao Lin"
- "Gengze Zhou"
- "Zerui Li"
- "Xinyu Yan"
- "Jiajun Liu"
- "Anton van den Hengel"
- "Qi Wu"
institutions:
- "Adelaide University 2Responsible AI Research Centre, AIML 3CSIRO Data61 ∗Equal contribution,†Corresponding author Frontiermodelscannowperformwellonindividualembodiednavigationtasksthroughmulti-roundmultimodal\
  \ reasoning with simple tools. Across successive tasks, however, an agent must also rely on an evolving map and earlier\
  \ search records, both of which may be incomplete or conflict with new observations. We present NavHarness, a training-free\
  \ embodied harness towards lifelong navigation that makes memory processing part of the navigation loop. During navigation,\
  \ its multi-round agentic session draws on maps, task records, and house knowledge, checking them against observations and\
  \ recording corrections to guide its actions. NavHarness preserves this experience across fresh conversations for new tasks\
  \ or recovery attempts, while outcome verification and run-end summaries support its later reuse. On GOAT-Bench, NavHarness\
  \ improves s-SR over context-only independent sessions by 18.6 points with Astra and 22.6 with Opus 5. Using SLAM- estimated\
  \ poses, NavHarness with GPT-6 Astra achieves state-of-the-art task success of 83.7 s-SR with 36.9 e-SR on GOAT-Bench and\
  \ 85.9 s-SR on IR2R-CE. To understand these gains, we examine how experience is carried between sessions and find that structured\
  \ recovery handovers outperform length-matched summaries. In extendeddeploymentsacrosshouses,consolidationimprovesnavigationbeyondretainingmapsandtaskrecords,\
  \ with case studies showing how agents use earlier experience to interpret new goals, investigate unresolved questions,\
  \ and resume failed searches. We suggest that progress towards lifelong navigation depends on how successive reasoning sessions\
  \ build on prior experience, alongside improvements in single-task capability. Date:September 28, 2026 Project Page:https://billzhao1030.github.io\
  \ GitHub:https://github.com/billzhao1030/NavHarness 1 Introduction Consider a household robot navigating a home throughout\
  \ the day, moving from one request to the next, revisiting familiar rooms, and finding its way through places it has yet\
  \ to explore. Advances in multi-round multimodal reasoning bring this vision closer, enabling frontier models to navigate\
  \ effectively within a single task using a basic coding harness and simple observation and movement tools, without navigation-specific\
  \ training (Zhou et al., 2026). For a robot that keeps working, each journey also reveals more of the home and leaves experience\
  \ that could help with a later request. Extending this capability towards lifelong navigation requires the robot to draw\
  \ on that experience when deciding where to go and what to inspect next. In continuous household navigation, each task starts\
  \ where the previous one ended, so a new request arrives in a home the robot has already begun to explore. Restarting the\
  \ conversation leaves the robot where it is, so the next reasoning session needs the map and search evidence accumulated\
  \ so far. Yet a record that an object was not found in a room does not establish that every relevant part was inspected,\
  \ and a stored description may conflict with the current view. To choose where to search next, the navigator must interpret\
  \ these records against current observations and revise them when the evidence changes. Long-horizon navigation has made\
  \ substantial progress toward this goal by retaining scene knowledge across tasks (Zhao et al., 2024), retrieving past observations\
  \ for exploration (Yang et al., 2025; Niu et al., 2026; Lu et al., 2026), and 1 arXiv:2609.34276v1 [cs.RO] 28 Sep 2026"
year: 2026
published_at: "2026-09-28T04:24:47Z"
updated_at: "2026-09-28T04:24:47Z"
abstract: |-
  Frontier models can now perform well on individual embodied navigation tasks through multi-round multimodal reasoning with simple tools. Across successive tasks, however, an agent must also rely on an evolving map and earlier search records, both of which may be incomplete or conflict with new observations. We present NavHarness, a training-free embodied harness towards lifelong navigation that makes memory processing part of the navigation loop. During navigation, its multi-round agentic session draws on maps, task records, and house knowledge, checking them against observations and recording corrections to guide its actions. NavHarness preserves this experience across fresh conversations for new tasks or recovery attempts, while outcome verification and run-end summaries support its later reuse. On GOAT-Bench, NavHarness improves s-SR over context-only independent sessions by 18.6 points with Astra and 22.6 with Opus 5. Using SLAM-estimated poses, NavHarness with GPT-6 Astra achieves state-of-the-art task success of 83.7 s-SR with 36.9 e-SR on GOAT-Bench and 85.9 s-SR on IR2R-CE. To understand these gains, we examine how experience is carried between sessions and find that structured recovery handovers outperform length-matched summaries. In extended deployments across houses, consolidation improves navigation beyond retaining maps and task records, with case studies showing how agents use earlier experience to interpret new goals, investigate unresolved questions, and resume failed searches. We suggest that progress towards lifelong navigation depends on how successive reasoning sessions build on prior experience, alongside improvements in single-task capability.
arxiv_id: "2609.34276"
doi: "10.48550/arXiv.2609.34276"
url: "https://arxiv.org/abs/2609.34276v1"
pdf: "https://arxiv.org/pdf/2609.34276v1"
github:
- "https://github.com/billzhao1030/NavHarness"
research_directions:
- "Robotics"
research_keywords:
- "Reasoning"
- "Multimodal Learning"
arxiv_categories:
- "cs.RO"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:53:08Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "NavHarness"
collection_added_at: "2026-09-30"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Carries navigation experience across fresh sessions through revisable spatial memory, task handovers, and consolidated house
  notes and skills, using observations and model-based completion checks.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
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
  - "Joint"
  source:
  - "Environment"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Non-binary"
  - "Non-score"
  - "LLM-as-a-judge"
  - "Other"
  frequency:
  - "Step"
  - "Event"
  - "Trajectory"
  - "Batch"
  scope:
  - "Specialized"
collection_metadata:
  collection: "awesome-rsi"
  type: "method"
---

## 摘要

由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。

## 核心思路

由人工或 Agent 后续整理论文解决的问题、核心机制，以及方法如何运行。Paperflow 不自动覆盖。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
