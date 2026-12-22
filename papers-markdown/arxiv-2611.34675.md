---
title: "RoboEvo$^2$: Recursive Robot Self-Improvement via Harness-Policy Co-Evolution"
nickname: "RoboEvo²"
authors:
- "Chenzhi Liu"
- "Jiehong Lin"
- "Wei Huang"
- "Xuzhao Huang"
- "Haoyuan Li"
- "Yang Zhang"
- "Junchao Huang"
- "Chenyeyang Cai"
- "Bo Wang"
- "Kazuhiro Kosuge"
- "Zhongrui Wang"
- "Xiaojuan Qi"
institutions:
- "University of Hong Kong"
- "Zhejiang University"
- "Southern University of Science and Technology"
- "The Chinese University of Hong Kong, Shenzhen"
- "City University of Hong Kong"
- "The University of Hong Kong 2Zhejiang University 3Southern University of Science and Technology"
- "The Chinese University of Hong Kong, Shenzhen 5City University of Hong Kong ∗Equal contribution †Project leader ‡Corresponding author:xjqi@eee.hku.hk Project page:kaiknower.github.io/RoboEvo2Code:github.com/kaiknower/RoboEvo2 Policy πθr LIBERO-PRO RoboTwin MolmoSpaces Unitree G1-D Rollouts on a Task Batch Dr+1 Pr+1 x y+ y− SFT CPD πθr πθr+1 Harness Hr VLM Coding Agent Parallel Repair Routes Code Code+ICL Code+Policy repair_skill.py Iterative Repair 1 pick(detect(\"can\")) 2 move_to(detect(\"basket\")) 3-release() 4+move_to(dz=-0.08) 5+release() takeover Harness Integration Round r → r + 1 Skills Lr+1 Memory Mr+1 Routing ρr+1 Failed Rollouts Verified Data RoboEvo2 (a) Higher Success at Lower Cost More Rounds → Higher Policy Success, Lower API Cost 1 Policy Fails 2 Harness Recovers 3 Policy Succeeds P2H H2P LIBERO-PRO 8 Rounds 11.0% 84.1% 90.5%Hybrid$430.63 $98.92 Policy +73.1 −77.0%Cost RoboTwin C2R 5 Rounds 46.0% 77.5% 87.4%Hybrid $719.05 $323.84 Policy +31.5 −55.0%Cost (b) Self-Improvement from Self-Proposed Tasks Self-Proposed Tasks → Verified Skills → Improved Policy 1 Propose a Task 2 Solve & Verify 3 Improve the Policy New Task Data MolmoSpaces Success (%) CaP-Agent0 21.0 RATs 38.0 RoboEvo2 Policy 57.0 RoboEvo2 Hybrid 65.8 +27.8 (c) Sim-to-Real Transfer Evolved in Simulation → Executed on the Real Robot 1 Evolve in Sim 2 Real Task 3 Run on the G1-D Transfer Execute Unitree G1-D Success (%) Transferred Harness 47.5 π0.5 (200 Teleop) 80.0 RoboEvo2 (120 Auto) 85.0 RoboEvo2 Hybrid 95.0 +47.5 Figure 1.Overview of RoboEvo 2.Co-evolution loop (top):the policy is rolled out on a task batch, and failed tasks are passed to a coding agent, which repairs the harness through parallel Code, Code+ICL, and Code+Policy routes. Verified repairs are kept as skills, memory, and routing rules, and the verified trajectories update the policy.Results (bottom):on LIBERO-PRO and RoboTwin C2R, success of the policy alone and with the harness rises while API cost falls over rounds; in MolmoSpaces, the system improves on tasks it proposes itself; on the Unitree G1-D, the harness evolved in RoboTwin transfers to the real robot and collects the demonstrations that train the policy."
year: 2026
published_at: "2026-11-25T16:39:10Z"
updated_at: "2026-11-25T16:39:10Z"
collection_added_at: "2026-12-03"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "Robots should adapt to unfamiliar environments and acquire new skills through interaction, then execute those skills efficiently with practice. Vision-language-action policies provide efficient control, but often need additional human demonstrations to handle unfamiliar settings; reasoning agents can discover solutions using broad prior knowledge and robot-control APIs, but repeated deliberation and repair are costly. Inspired by human learning through reasoning and practice, we propose RoboEvo$^2$, a framework for recursive harness-policy co-evolution. In Policy-to-Harness (P2H) evolution, policy failures guide a coding agent to search complementary Code, Code+ICL, and Code+Policy routes, consolidating verified solutions into reusable skills, routing strategies, and experience memory. In Harness-to-Policy (H2P) evolution, verified trajectories provide supervised training, while Counterfactual Preference Distillation (CPD) teaches the policy to favor successful corrections over failures from the same starting state. The improved policy provides stronger motor skills for subsequent search, while its remaining failures redirect harness evolution, closing the reciprocal loop. Through recursive co-evolution without additional human demonstrations, RoboEvo$^2$ improves standalone success from 11.0% to 84.1% and hybrid success from 30.4% to 90.5% on LIBERO-PRO, with similar gains and reduced agentic costs on RoboTwin C2R. Further experiments demonstrate autonomous task acquisition, cross-embodiment harness transfer, and 95.0% hybrid success on the Unitree G1-D. Our models and code will be publicly released."
summary: "Co-evolves a robot harness and its VLA or world-action-model policy from the policy's remaining failures: a coding agent repairs each failure along three routes, keeps the smoothest verified solution, and merges compatible repairs into executable skills, routing rules, and experience memory; verified trajectories and same-state failure–correction pairs then train the policy by supervised learning and counterfactual preference distillation, and the improved policy drives the next round."
doi: "10.48550/arXiv.2611.34675"
url: "https://arxiv.org/abs/2611.34675v1"
pdf: "https://arxiv.org/pdf/2611.34675v1"
research_directions:
- "Robotics"
- "Artificial Intelligence"
- "Computer Vision and Pattern Recognition"
research_keywords:
- "Reasoning"
- "Self-Evolving Models"
- "Multimodal Learning"
arxiv_categories:
- "cs.RO"
- "cs.AI"
- "cs.CV"
arxiv_id: "2611.34675"
github:
- "https://github.com/kaiknower/RoboEvo2"
rsi_taxonomy:
  artifact:
  - "Parametric"
  - "Non-parametric"
  - "Harness code"
  - "Context"
  - "Memory"
  - "Skill"
  mode:
  - "Offline"
  topology:
  - "Graph"
  selection:
  - "Artifact validation"
  - "Instance result"
  - "Benchmark score"
  - "Combined metrics"
  updater:
  - "Teacher"
  source:
  - "Train/dev set"
  - "Environment"
  - "Executable verifier"
  - "LLM feedback"
  - "Human"
  feedback:
  - "Score"
  - "Binary"
  - "Non-binary"
  - "Non-score"
  - "Ground truth"
  - "LLM-as-a-judge"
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

以策略尚未解决的失败驱动机器人 Harness 与其 VLA 或世界动作模型策略协同演化：编码 Agent 沿三条路线修复每个失败，保留经验证且运动最平滑的解，并将相容的修复合并为可执行技能、路由规则和经验记忆；经验证的轨迹与同一起始状态下的失败–纠正配对再通过监督学习和反事实偏好蒸馏训练策略，改进后的策略驱动下一轮。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
