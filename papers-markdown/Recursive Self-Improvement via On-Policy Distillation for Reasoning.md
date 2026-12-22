---
title: "Recursive Self-Improvement via On-Policy Distillation for Reasoning"
authors:
- "Shangjian Yin"
- "Zehao Zhao"
- "Kavosh Asadi"
- "Rui Liu"
- "Yuchen Lu"
- "Shike Mei"
- "Hang Cui"
- "Luke Simon"
- "Zhouxing Shi"
- "Hamed Firooz"
institutions:
- "Meta AI"
- "University of California, Riverside ∗Work done at Meta On-policy distillation (OPD) trains a student model by having it\
  \ generate trajectories, then matching its next-token predictions with an external teacher’s next-token predictions. This\
  \ provides a dense, token-level supervision to the student. On-policy self-distillation (OPSD) eliminates the need for the\
  \ external teacher. Specifically, a second frozen copy of the student model, now given the ground truth in its context,\
  \ serves as the teacher. The student model only receives the problem and learns to mimic the privileged teacher model, while\
  \ the teacher remains frozen throughout training. Previous work showed that freezing the teacher is useful for training\
  \ stability, but we argue that this can prevent the teacher from incorporating the improvements learned by the student during\
  \ training. Our primary contribution is to address this limitation with a recursive framework built around two complementary\
  \ components. First, we let the privileged teacher to co-evolve with the student so that revision learned in one round can\
  \ guide the next, a process we refer to asDynamic Co-Evolution (DCE). Second, because strongerrevisioncanalsomakeresponsestooverboseandself-critical,\
  \ weadditionallytrainonshorter, verified rewrites of the model’s own on-policy responses. We call this complementary objectiveSelf-\
  \ Refined Concise Learning (SRCL). Overall, our comprehensive evaluations show that DCE+SRCL outperforms OPSD across multiple\
  \ model scales and four competition-level mathematics benchmarks. Specifically, on Qwen3-8B, DCE+SRCL reaches 65.97% Average@12,\
  \ outperforming OPSD by 35.62 percentage points while reducing mean output length by 7.80% relative to DCE alone. Date:September\
  \ 11, 2026 1 Introduction Post-training has played a central role in recent advances in LLM reasoning. A prominent approach\
  \ is reinforcement learning with verifiable rewards (RLVR), which uses an automatic checker to assign an outcome reward\
  \ to a completed solution (Shao et al., 2024; Yu et al., 2025). Because correctness can be verified without annotating every\
  \ intermediate step, RLVR scales without step-level supervision and can elicit longer derivations, intermediate verification,\
  \ backtracking, and self-correction (Guo et al., 2025). However, outcome rewards provide only coarse, sequence-level supervision:\
  \ they indicate whether the final answer is correct, but not where the reasoning went wrong or how it should be revised.\
  \ Process supervision provides more local feedback, but generally requires step-level annotations or a separately trained\
  \ verifier (Lightman et al., 2024; Zhang et al., 2025b). Between sparse outcome rewards and costly process supervision,\
  \ on-policy distillation (OPD) offers a third route: dense token-level targets on trajectories sampled from the model being\
  \ trained (Agarwal et al., 2024; Lu and Lab, 2025). This model serves as the student, while a separate, stronger teacher\
  \ provides next-token logits for each generated prefix. These logits provide a richer token-level training signal than the\
  \ student’s own predictions. However, standard OPD still requires a capable external teacher, whose guidance is not conditioned\
  \ on a verified solution for the current problem. The student is therefore trained to match the teacher’s token-level predictions,\
  \ potentially inheriting its errors as well as its strengths. On-policy self- distillation (OPSD) (Zhao et al., 2026) addresses\
  \ these limitations using two roles initialized from the same base checkpoint. During training, the student model is given\
  \ only the problem and generates an on-policy response. A copy of the base checkpoint is additionally given the ground-truth\
  \ solution and serves as the 1 arXiv:2609.30652v1 [cs.CL] 25 Sep 2026"
year: 2026
published_at: "2026-09-25T00:42:31Z"
updated_at: "2026-09-25T00:42:31Z"
abstract: |-
  On-policy distillation (OPD) trains a student model by having it generate trajectories, then matching its next-token predictions with an external teacher's next-token predictions. This provides dense, token-level supervision to the student. On-policy self-distillation (OPSD) eliminates the need for the external teacher. Specifically, a second frozen copy of the student model, now given the ground truth in its context, serves as the teacher. The student model only receives the problem and learns to mimic the privileged teacher model, while the teacher remains frozen throughout training. Previous work showed that freezing the teacher is useful for training stability, but we argue that this can prevent the teacher from incorporating the improvements learned by the student during training. Our primary contribution is to address this limitation with a recursive framework built around two complementary components. First, we let the privileged teacher co-evolve with the student so that revision learned in one round can guide the next, a process we refer to as Dynamic Co-Evolution (DCE). Second, because stronger revision can also make responses too verbose and self-critical, we additionally train on shorter, verified rewrites of the model's own on-policy responses. We call this complementary objective Self-Refined Concise Learning (SRCL). Overall, our comprehensive evaluations show that DCE+SRCL outperforms OPSD across multiple model scales and four competition-level mathematics benchmarks. Specifically, on Qwen3-8B, DCE+SRCL reaches 65.97% Average@12, outperforming OPSD by 35.62 percentage points while reducing mean output length by 7.80% relative to DCE alone.
arxiv_id: "2609.30652"
doi: "10.48550/arXiv.2609.30652"
url: "https://arxiv.org/abs/2609.30652v1"
pdf: "https://arxiv.org/pdf/2609.30652v1"
research_directions:
- "Natural Language Processing"
research_keywords:
- "Reasoning"
- "Self-Evolving Models"
arxiv_categories:
- "cs.CL"
metadata_sources:
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T09:52:44Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
nickname: "DCE + SRCL"
collection_added_at: "2026-09-30"
venue: "arXiv preprint"
publication_status: "preprint"
summary: >-
  Co-evolves a student and its privileged self-teacher, combining on-policy distillation with verified concise rewrites to
  improve subsequent reasoning rounds.
rsi_taxonomy:
  artifact:
  - "Parametric"
  mode:
  - "Offline"
  topology:
  - "Sequential"
  selection:
  - "No validation"
  updater:
  - "Joint"
  source:
  - "Train/dev set"
  - "Executable verifier"
  - "LLM feedback"
  feedback:
  - "Score"
  - "Binary"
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
