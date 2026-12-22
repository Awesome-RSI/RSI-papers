---
title: "VideoHarness-SRSI: Structured Recursive Self-Improvement for Video Understanding Harness"
authors:
- "Zihao Lin"
- "Haoyu Dong"
- "Haobo Xu"
- "Chi-Chih Chang"
- "Xuying Ning"
- "Yinglong Xia"
- "Shuang Yang"
- "Zhuokai Zhao"
- "Xinying Song"
- "Dongfang Liu"
- "Lifu Huang"
- "Yang Song"
- "Qifan Wang"
institutions:
- "University of California, Davis"
- "Duke University"
- "University of Illinois at Urbana-Champaign"
- "Cornell University"
- "Meta MRS Research"
- "Purdue University ∗Work done at Meta LLM system capabilities depend not only on model parameters but also on the executableharnesses\
  \ that organize information acquisition, tool use, reasoning, and memory. Recursive harness evolution can automate their\
  \ design, but how it can reliably discover generalizable systems from limited, noisy, and repeatedly reused feedback remains\
  \ unclear. We study this question in agentic video understanding, where rich multimodal evidence and coupled mechanisms\
  \ make harness optimization challenging. As a testbed, we first buildVHarness-BRSI, a baseline instantiation of the recursive\
  \ self-improvement paradigm that evolves video harnesses around a frozen vision–language model. To diagnose it, we develop\
  \ an analysis that decomposes each validation verdict into true gain, validation fit, champion inflation, and noise, and\
  \ isolates each term with controlled experiments. Applied to over 4,000 evolved candidates, it shows thatVHarness-BRSIis\
  \ competitive with hand-engineered systems but reveals three interconnected failure modes:validation overfitting,search-budget\
  \ dilution, and the early-experience trap. All three share a common root: the same imperfect validation evidence drives\
  \ both harness revisions and the proposer’s search strategy. We therefore proposeVHarness-SRSI, an evidence-governed framework\
  \ in which every search decision rests on evidence that is transferable, sufficient, and gathered before the search commits.\
  \ It restricts the proposer to content-free feedback, informs exploration with instrumented warm-up experiments, and develops\
  \ mechanisms in isolated probe–race branches before factorial composition and joint refinement. Across four video-understanding\
  \ benchmarks,VHarness-SRSIimproves the equally weighted mean held-out score by6.2%relative to VHarness-BRSIand reduces the\
  \ mean validation–test gap by37.9%. Reliable harness evolution thus depends on how search is organized and informed, not\
  \ only on how well it optimizes validation performance. Date:October 19, 2026 Project Page:https://zihaolinqz.github.io/VHarness-SRSI/\
  \ 1 Introduction An agentic system is shaped not only by its foundation model but by itsharness: the executable code around\
  \ the frozen model that decides what the model observes, which tools run, and how intermediate outputs become an answer\
  \ (Ning et al., 2026). A well-designed harness can substantially improve performance (Lee et al., 2026), but designing one\
  \ is hard, since each mechanism admits many implementations whose effectiveness hinges on other components. Automated agent\
  \ design and recursive harness evolution replace manual engineering with an LLM proposer that iteratively generates, evaluates,\
  \ and refines harnesses from accumulated feedback (Hu et al., 2025; Shang et al., 2025; Lee et al., 2026). Yet, as harnesses\
  \ become more complex, a fundamental question arises:How can recursive evolution reliably discover generalizable designs\
  \ when experimental evidence is limited, noisy, and repeatedly reused, and the search space contains many interacting mechanisms?\
  \ We study this question throughagentic video understanding, a particularly demanding setting for harness optimization where\
  \ a video harness must organize extensive, heterogeneous visual evidence via frame selection, retrieval, perception tools,\
  \ multi-turn reasoning, reflection, memory, and multi-agent collaboration. These 1 arXiv:2610.19424v2 [cs.CV] 16 Oct 2026"
year: 2026
published_at: "2026-10-14T02:17:07Z"
updated_at: "2026-10-16T03:45:20Z"
abstract: |-
  LLM system capabilities depend not only on model parameters but also on the executable harnesses that organize information acquisition, tool use, reasoning, and memory. Recursive harness evolution can automate their design, but how it can reliably discover generalizable systems from limited, noisy, and repeatedly reused feedback remains unclear. We study this question in agentic video understanding, where rich multimodal evidence and coupled mechanisms make harness optimization challenging. We first introduce VHarness-BRSI, a recursive self-improvement framework that evolves video harnesses around a frozen vision-language model. Analyzing over 4,000 evolved candidates, we find it competitive with hand-engineered systems but identify three interconnected failure modes: validation overfitting, search-budget dilution, and the early-experience trap. We trace all three to a common root: the same imperfect validation evidence drives both harness revisions and the proposer's search strategy. We therefore propose VHarness-SRSI, an evidence-governed framework in which every search decision rests on evidence that is transferable, sufficient, and gathered before the search commits. It restricts the proposer to content-free feedback, informs exploration with instrumented warm-up experiments, and develops mechanisms in isolated probe-race branches before factorial composition and joint refinement. Across four video understanding benchmarks, VideoHarness-SRSI improves the equally weighted mean held-out score by 6.2% relative to VideoHarness-BRSI and reduces the mean validation-test gap by 37.9%. Reliable harness evolution thus depends on how search is organized and informed, not only on how well it optimizes validation performance.
arxiv_id: "2610.19424"
doi: "10.48550/arXiv.2610.19424"
url: "https://arxiv.org/abs/2610.19424v2"
pdf: "https://arxiv.org/pdf/2610.19424v2"
research_directions:
- "Computer Vision and Pattern Recognition"
- "Artificial Intelligence"
research_keywords:
- "Large Language Models"
- "Reasoning"
- "Self-Evolving Models"
- "Multimodal Learning"
- "Tool Use"
- "Parameter-Efficient Fine-Tuning"
arxiv_categories:
- "cs.CV"
- "cs.AI"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:55:03Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "VideoHarness-SRSI"
collection_added_at: "2026-11-04"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Evolves executable video-understanding harnesses around a frozen vision-language model with a coding proposer that sees
  only scores and content-free traces, and searches in three stages: instrumented warm-up, isolated per-mechanism branches,
  and factorial composition.
rsi_taxonomy:
  artifact:
  - "Non-parametric"
  - "Harness code"
  mode:
  - "Offline"
  topology:
  - "Graph"
  selection:
  - "Artifact validation"
  - "Benchmark score"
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
