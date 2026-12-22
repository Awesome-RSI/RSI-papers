---
title: "EnvHarness: Awakening Static Worlds for Agent Learning"
nickname: "EnvHarness"
authors:
- "Chengsong Huang"
- "Zifeng Wang"
- "Rujun Han"
- "Jun Yan"
- "Yanfei Chen"
- "Zoey CuiZhu"
- "Ke Jiang"
- "Peng Xia"
- "Han Yu"
- "Yufan Zhuang"
- "Yifei Ming"
- "Jiaqi Pan"
- "Bhavana Dalvi Mishra"
- "Jiaxin Huang"
- "Burak Gokturk"
- "Tomas Pfister"
- "Chen-Yu Lee"
institutions:
- "Washington University in St. Louis"
- "Google Cloud AI Research"
- "Google Cloud"
- "University of North Carolina at Chapel Hill"
- "University of North Carolina at Chapel Hill LLM agents learn by interacting with environments, yet these environments are hand-built and static: blind to an agent’s weaknesses, and quickly left behind as it improves. While recent environment generation methods attempt to address this, they require domain-specific pipelines, rely on expensive or unreliable verifiers, and still produce static environments. To alleviate the engineering burden of rebuild- ing environments from scratch, we propose Environment Harness (EnvHarness), a programmable layer of plug-in components that wraps a static environment to reshape its behavior without modifying the underlying logic. Operating through standard interfaces,EnvHarnessapplies across diverse domains while ensuring every reshaped environment retains its original verifier. To automate this process, we introduceEnvRigger, which treats the target policy as a black box, observing its execution trajectories to synthesizeEnvHarnesscomponents targeting diagnosed flaws, and validating them via fresh rollouts. Across five benchmarks in four domains,EnvHarnessoutperforms both original environments and domain-specific environment generation pipelines, achieving up to a 9.0-point im- provement on held-out instances with 9.8% fewer execution steps. Furthermore,EnvHarnessprovides a superior optimization signal for reinforcement learning, enabling continuous, targeted co-evolution of the policy and its environment. github.com/google-research/envharness www.envharness.com 45 50 55 SWE-bench Verified 47.7 49.9 52.6 OfficeQA 54.2 54.4 56.2 SpreadsheetBench 46.4 45.9 49.1 Base agent Learn from real envs Learn from EnvHarness envs (ours) 48 51 54 0 100 200 300 Number of environments Resolved rate (%) EnvHarness envs (ours) SWE-Lite (real envs) SWE-smith (SOTA scaling) Figure 1| Overall performance.Left:Agents learning fromEnvHarnessenvironments consistently outperform those learning from the original environments across software engineering and office automation benchmarks, including SWE-bench Verified, OfficeQA, and SpreadsheetBench.Right: On SWE-bench Verified, under an identical environment budget,EnvHarnesskeeps improving as environments scale, while real and generated environments flatten out. 1. Introduction As LLMs are deployed as autonomous agents, the source of learning shifts from curated text data to interactive environments. Whether navigating web pages (Gur et al., 2024), resolving issues in a Corresponding author(s): chengsong@wustl.edu, {zifengw, chenyulee}@google.com"
year: 2026
published_at: "2026-08-20T10:42:06Z"
updated_at: "2026-08-20T10:42:06Z"
collection_added_at: "2026-09-20"
venue: "arXiv preprint"
publication_status: "preprint"
abstract: "LLM agents learn by interacting with environments, yet these environments are hand-built and static: blind to an agent's weaknesses, and quickly left behind as it improves. While recent environment generation methods attempt to address this, they require domain-specific pipelines, rely on expensive or unreliable verifiers, and still produce static environments. To alleviate the engineering burden of rebuilding environments from scratch, we propose Environment Harness (EnvHarness), a programmable layer of plug-in components that wraps a static environment to reshape its behavior without modifying the underlying logic. Operating through standard interfaces, EnvHarness applies across diverse domains while ensuring every reshaped environment retains its original verifier. To automate this process, we introduce EnvRigger, which treats the target policy as a black box, observing its execution trajectories to synthesize EnvHarness components targeting diagnosed flaws, and validating them via fresh rollouts. Across five benchmarks in four domains, EnvHarness outperforms both original environments and domain-specific environment generation pipelines, achieving up to a 9.0-point improvement on held-out instances with 9.8% fewer execution steps. Furthermore, EnvHarness provides a superior optimization signal for reinforcement learning, enabling continuous, targeted co-evolution of the policy and its environment."
summary: "Uses policy trajectories to design and validate environment plug-ins, distills new experience into a reusable skill bank, and targets the skill-equipped policy in subsequent rounds; separate experiments also train model weights on the reshaped environments."
doi: "10.48550/arXiv.2608.19880"
url: "https://arxiv.org/abs/2608.19880v1"
pdf: "https://arxiv.org/pdf/2608.19880v1"
research_directions:
- "Artificial Intelligence"
- "Natural Language Processing"
- "Machine Learning"
research_keywords:
- "Large Language Models"
- "Reinforcement Learning"
- "AI Agents"
arxiv_categories:
- "cs.AI"
- "cs.CL"
- "cs.LG"
arxiv_id: "2608.19880"
github:
- "https://github.com/google-research/envharness"
rsi_taxonomy:
  artifact:
  - "Parametric"
  - "Non-parametric"
  - "Context"
  - "Memory"
  - "Skill"
  - "Other artifact"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "No validation"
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

根据策略轨迹设计并验证环境插件，将新经验提炼为可复用的 Skill 记忆，再针对已积累 Skill 的策略继续改造环境；另有实验在改造后的环境中训练模型参数。

## 创新点

- 由人工或 Agent 后续补充。

## 局限性

- 由人工或 Agent 后续补充。

## 下一步工作

- 由人工或 Agent 后续补充。

## 阅读笔记

由人工或 Agent 自由记录阅读过程、公式推导、实验理解、复现经验和其他想法。
