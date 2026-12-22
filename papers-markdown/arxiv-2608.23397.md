---
title: "MediSkill-Evo: Process-Constrained Self-Evolution for Evidence-Grounded Clinical Interaction"
nickname: "MediSkill-Evo"
authors:
- "Ruoyu Wu"
- "Shenfu Xie"
- "Yinqian Sun"
- "Haibo Tong"
- "Feifei Zhao"
institutions:
- "Institute of Automation, Chinese Academy of Sciences"
- "Beijing Key Laboratory of Safe AI and Superalignment"
- "Beijing Institute of AI Safety and Governance"
- "University of Chinese Academy of Sciences"
- "Long-term AI"
- "Brain-inspired Cognitive AI Lab, Institute of Automation, Chinese Academy of Sciences;2Beijing Key Laboratory of Safe AI and Superalignment;3Beijing Institute of AI Safety and Governance;4School of Artificial Intelligence, University of Chinese Academy of Sciences;5Long-term AI Beijing, China"
year: 2026
published_at: "2026-08-24T15:45:26Z"
updated_at: "2026-08-25T10:41:01Z"
collection_added_at: "2026-08-31"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Interactive clinical agents operate under partial observability, so reliable care depends on reaching the correct diagnosis through evidence-grounded, safe interactions. Yet existing agents struggle to convert experience into reusable process knowledge with explicit provenance and authority. To address this gap, we introduce MediSkill-Evo, which self-evolves governed process knowledge without fine-tuning the backbone. It realizes this self-evolution by updating clinical, process, symbolic, and visual knowledge in four typed banks under type-specific validation and scope rules. The Process-Constrained Preference Harness then turns validated knowledge into action by grounding candidates in evidence and prioritizing safer decisions. We evaluate on 300 MIMIC-IV-derived FullChain encounters, 180 hard-isolation conditions covering six process obligations, and 100 multimodal NEJM image-diagnosis cases. On Qwen FullChain, MediSkill-Evo improves diagnosis accuracy by 7.81% and treatment-intent coverage by 70.67% over the best-performing prior agent, while reducing critical failures by 43.04%. Under stress, it improves the stress-process composite by 7.77% and required-action completion by 12.41% over the best-performing agent for each metric, with stronger patient-fact, temporal-evidence, and triage-red-flag recovery and no controller-scored errors in unavailable-evidence, treatment, and triage safety checks. On multimodal NEJM diagnosis, MediSkill-Evo with optional MedSAM localization improves diagnosis accuracy by 2.56% and core score by 18.96% over the best-performing memory agent. Code is available at https://anonymous.4open.science/r/mediskill-evo_anonymous-68E7."
summary: "Writes clinical interaction experience into four typed knowledge banks only after provenance, scope, and process checks, then constrains later actions with the validated knowledge."
doi: "10.48550/arXiv.2608.23397"
url: "https://arxiv.org/abs/2608.23397v2"
pdf: "https://arxiv.org/pdf/2608.23397v2"
research_directions:
- "Artificial Intelligence"
research_keywords:
- "Multimodal Learning"
- "clinical agents"
- "self-evolving memory"
- "process-constrained reasoning"
- "multimodal tool interface"
- "process-constrained reason-"
arxiv_categories:
- "cs.AI"
arxiv_id: "2608.23397"
citation_count: 3
citation_source: "Semantic Scholar"
citation_checked_at: "2026-12-11T06:07:48Z"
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
  - "Artifact validation"
  - "Instance result"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
  - "Executable verifier"
  feedback:
  - "Non-score"
  - "Other"
  frequency:
  - "Event"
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

临床交互经验只有通过来源、作用范围和流程约束检查后，才会写入四类知识库，并用于约束后续行动。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
