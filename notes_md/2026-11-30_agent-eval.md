---
date: 2026-11-30
tag: 代理工程
title: LLM Agent Evaluation and Benchmarking — 評測框架的系統性整理
title_en: Evaluation and Benchmarking of LLM Agents: A Survey
source: Mohammadi, Li, Lo, Yip (2025) · arXiv preprint · Research Methodology & Eval collection
img: 2026-11-30_agent-eval.png
mindmap: 2026-11-30_agent-eval_mindmap.png
zotero: P2X7MSGM
---

## 核心問題 · Question

LLM agent 評測亂成一團。有沒有一套系統化的評測框架？

## 🔴 背景與痛點 · Red

- **Mohammadi et al. (2025)** — LLM agent evaluation 領域調查
- **痛點**：LLM agent evaluation 複雜且發展不足，各自為政，缺乏統一框架
- **授權**：conference paper (2025) 可引述

## 🟡 概念 · Yellow

**二維分類法（two-dimensional taxonomy）**：

1. **評測目標（objectives）**
   - 評估對象：agent 行為、能力、可靠性、安全性

2. **評測過程（process）**
   - 互動模式、資料集、指標計算、工具

**企業挑戰（往往被忽略）**
- 基於角色的資料存取
- 可靠性保證需求
- 動態與長視野互動
- 合規（compliance）

連結我的研究：
- 深度研究 agent 驗證缺口 — agent 評測正是我的主場
- 四大關鍵工程思維 — Harness 層（評測/驗證）

## 🔵 原文依據 · Blue (quotes)

> "two-dimensional taxonomy … along (1) evaluation objectives ... such as agent behavior, capabilities, reliability, and safety -- and (2) evaluation process"

> "enterprise-specific challenges, such as role-based access to data, the need for reliability guarantees, dynamic and long-horizon interactions, and compliance"

> "provide a framework for systematic assessment, enabling researchers and practitioners to evaluate LLM agents for real-world deployment"

## 🟠 我的想法 · Takeaway

- **想法**：agent 評測要系統化 → taxonomy + 企業場景考量 = 我的 deep-research agent 驗證設計的反面教材
- **對標**：我在 judge-pilot 預註冊 v2.1 的 Gate/Rank/Run 三層，正是在建 evaluation objectives 的結構
- **應用**：可當 ACROBUSTER 站 lesson 的「agent 驗證設計」素材（faithfulness/hallucination detection 綫索）
