---
title: "Cradle: Empowering Foundation Agents Towards General Computer Control"
authors:
- "Weihao Tan"
- "Wentao Zhang"
- "Xinrun Xu"
- "Haochong Xia"
- "Ziluo Ding"
- "Boyu Li"
- "Bohan Zhou"
- "Junpeng Yue"
- "Jiechuan Jiang"
- "Yewen Li"
- "Ruyi An"
- "Molei Qin"
- "Chuqiao Zong"
- "Longtao Zheng"
- "Yujie Wu"
- "Xiaoqiang Chai"
- "Yifei Bi"
- "Tianbao Xie"
- "Pengjie Gu"
- "Xiyun Li"
- "Ceyao Zhang"
- "Long Tian"
- "Chaojie Wang"
- "Xinrun Wang"
- "Börje F. Karlsson"
- "Bo An"
- "Shuicheng Yan"
- "Zongqing Lu"
institutions:
- "Skywork AI"
- "Beijing Academy of Artificial Intelligence"
- "Nanyang Technological University"
- "Peking University"
- "Institute of Software, Chinese Academy of Sciences"
- "University of Hong Kong"
- "The Chinese University of Hong Kong, Shenzhen"
- "Nanyang Technological University, Singapore4 Peking University"
- "The University of Hong Kong"
year: 2024
nickname: "Cradle"
published_at: "2024-03-05T18:22:29Z"
updated_at: "2024-07-02T17:23:13Z"
collection_added_at: "2026-08-31"
venue: "ICML 2025"
publication_status: "accepted"
abstract: |-
  Despite the success in specific scenarios, existing foundation agents still struggle to generalize across various virtual scenarios, mainly due to the dramatically different encapsulations of environments with manually designed observation and action spaces. To handle this issue, we propose the General Computer Control (GCC) setting to restrict foundation agents to interact with software through the most unified and standardized interface, i.e., using screenshots as input and keyboard and mouse actions as output. We introduce Cradle, a modular and flexible LMM-powered framework, as a preliminary attempt towards GCC. Enhanced by six key modules, Cradle can understand input screenshots and output executable code for low-level keyboard and mouse control after high-level planning, so that Cradle can interact with any software and complete long-horizon complex tasks without relying on any built-in APIs. Experimental results show that Cradle exhibits remarkable generalizability and impressive performance across four previously unexplored commercial video games, five software applications, and a comprehensive benchmark, OSWorld. Cradle is the first to enable foundation agents to follow the main storyline and complete 40-minute-long real missions in the complex AAA game Red Dead Redemption 2 (RDR2). Cradle can also create a city of a thousand people in Cities: Skylines, farm and harvest parsnips in Stardew Valley, and trade and bargain with a maximal weekly total profit of 87% in Dealer's Life 2. Cradle can not only operate daily software, like Chrome, Outlook, and Feishu, but also edit images and videos using Meitu and CapCut. Cradle greatly extends the reach of foundation agents by enabling the easy conversion of any software, especially complex games, into benchmarks to evaluate agents' various abilities and facilitate further data collection, thus paving the way for generalist agents.
summary: >-
  A long-horizon computer-control agent that records observations and reflections, creates executable skills when reusable
  procedures emerge, and recalls them during later interaction.
arxiv_id: "2403.03186"
url: "https://arxiv.org/abs/2403.03186v3"
pdf: "https://arxiv.org/pdf/2403.03186v3"
github:
- "https://github.com/learncodebygaming/pydirectinput"
- "https://github.com/BAAI-Agents/Cradle"
- "https://github.com/asweigart/pyautogui"
- "https://github.com/spyoungtech/ahk"
research_directions:
- "Artificial Intelligence"
arxiv_categories:
- "cs.AI"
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
  - "Instance result"
  updater:
  - "Joint"
  source:
  - "Environment"
  - "LLM feedback"
  feedback:
  - "Non-score"
  - "Other"
  frequency:
  - "Step"
  - "Event"
  - "Trajectory"
  scope:
  - "Specialized"
collection_metadata:
  collection: "awesome-rsi"
  type: "method"
  repository: "https://github.com/Awesome-RSI/awesome-rsi"
metadata_sources:
- "awesome-rsi"
- "arxiv"
- "pdf"
extracted_at: "2026-12-22T10:58:18Z"
warnings:
- "OpenAlex 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"error\":\"Rate limit exceeded\",\"message\":\"Insufficient budget. This\
  \ request has no API key, so it counts against the free daily budget shared by everyone on your network's IP address, and\
  \ that budget is used up ($0 remaining; resets at 18:29 UTC). Use your own key instead: add ?api_key=YOUR_KEY to t"
- "Semantic Scholar 查询失败：HTTP 429（请求受限，请稍后重试或配置 API Key）: {\"message\": \"Too Many Requests. Please wait and try again or\
  \ apply for a key for higher rate limits. https://www.semanticscholar.org/product/api#api-key-form\", \"code\": \"429\"}"
- "引用数暂不可用；可稍后重试，或通过环境变量配置 API Key"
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
