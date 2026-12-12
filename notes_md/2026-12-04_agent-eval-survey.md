---
date: 2026-12-04
tag: 代理工程
title: Agent 評估全景 — 首篇 LLM-based Agent 評估全面綜述
title_en: Survey on Evaluation of LLM-based Agents
source: Yehudai et al. 2025 · arXiv:2503.16416 · Research Methodology
img: 2026-12-04_agent-eval-survey.png
mindmap: 2026-12-04_agent-eval-survey_mindmap.png
zotero: G3AR7WD5
---

## 核心問題 · Question

怎麼系統地評估 LLM-based agents？有哪些面向、基準與框架？

## 🔴 背景與痛點 · Red

- Yehudai, Eden, Li, Uziel, Zhao, Bar-Haim, Cohan, Shmueli-Scheuer (2025)，arXiv:2503.16416
- 痛點：agent eval 仍不成熟，缺乏多面向統一評測框架；現有評測零散、不可比
- 授權：arXiv preprint，開放存取（確認 CC 授權前勿商用）

## 🟡 概念 · Yellow

- 五大評測視角：能力 / 應用基準 / 通用 agent / 基準維度 / 框架工具
- core LLM capabilities：planning（規劃）、tool use（工具使用）
- application benchmarks：web agents、SWE agents
- generalist agent evaluation（通用 agent 評測）
- evaluation frameworks & tools for agent developers
- 趨勢：更真實、更難、持續更新的基準
- → 成本效率、安全、robustness 三大缺口待補
- → 忠實度評測可類比能力維度設計（faithfulness-eval 連結）

## 🔵 原文依據 · Blue (quotes)

> 「LLM-based agents represent a paradigm shift in AI, enabling autonomous systems to plan, reason, and use tools while interacting with dynamic environments」
> 「the first comprehensive survey of evaluation methods for these increasingly capable agents」
> 「a shift toward more realistic, challenging evaluations with continuously updated benchmarks」
> 「critical gaps … in assessing cost-efficiency, safety, and robustness」
> 「developing fine-grained, scalable evaluation methods」

## 🟠 我的想法 · Takeaway

- 想法：五面向評測框架 = 設計 RAG judge / AlgoCoach 評分的系統性對標工具
- → planning/tool-use 評測面向可移植到 AlgoCoach 解題代理的評估設計
- → 成本效率缺口呼應 faithfulness pilot 擴 n=30 的核心理由：要可規模化
- → safety/robustness 缺口＝我研究「WARN 失效類別」的制度背景
