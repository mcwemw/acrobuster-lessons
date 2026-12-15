---
date: "2026-12-16"
tag: AI 工程
title: "AutoPI — 分類法導引提示注入紅隊：覆蓋率取代 ASR"
title_en: "AutoPI: Taxonomy-Guided Adaptive Red Teaming for Prompt Injection in LLM Agents"
source: "Damianakis & Psounis 2026 · arXiv preprint · arXiv standard"
img: "2026-12-16_autopi-prompt-injection.png"
mindmap: "2026-12-16_autopi-prompt-injection_mindmap.png"
zotero: "QAMMS8JN"
---

## 核心問題 · Question

追求高攻擊成功率（ASR）的紅隊能真正覆蓋所有提示注入技法嗎？

## 🔴 背景與痛點 · Red

- 來源：Damianakis, Psounis (2026-11-18)，arXiv preprint — Zotero RAG Evaluation (QAMMS8JN)
- 授權：arXiv 標準條款（非 CC，學術導讀/教育可用，請引原論文）
- 痛點：現有紅隊追 ASR（攻擊成功率）——ASR 只記錄「多常攻破」，不記錄「多少種方式攻破」
- 問題：同一技法反覆使用 → 覆蓋率盲區；未測技法仍成防禦漏洞

## 🟡 概念 · Yellow

- **PIAtlas**：提示注入技法分類法（類別 → 技法 → 子技法三層）
- **ASR vs Coverage**：攻擊成功率 vs 技法覆蓋率（兩個正交評估維度）
- **AutoPI**：black-box、training-free；以分類法導引攻擊者 LLM 搜尋空間
- LLM judge 回饋修正失敗注入 → 自適應紅隊流程
- **AgentDojo / IPI Arena**：兩個標準 agent 安全基準
- Qwen3.6-35B：6/6 類別覆蓋、90%+ 技法命中
- Claude Haiku 5.5：比 SOTA 高 20-50% ASR、類別覆蓋率高 25-400%

## 🔵 原文依據 · Blue (quotes)

> "Prompt injection is the dominant unsolved security risk for LLM agents"

> "ASR counts how often a target breaks, not in how many different ways"

> "A red teamer can achieve a high ASR by reusing a few techniques that work, leaving the others untested and absent from the attacks used to harden models"

> "AutoPI uses PIAtlas, a taxonomy of prompt-injection techniques, both to guide its search and to measure coverage"

> "finds a successful injection against Qwen3.6-35B in all six classes of the taxonomy and for more than 90% of its techniques"

> "between 25% and 400% higher class-level coverage than recent state-of-the-art adaptive red teamers, while requiring no training"

## 🟠 我的想法 · Takeaway

- 核心洞見：評估紅隊該看「多樣性」不只看「成功率」——與 faithfulness 多失效類別 (WARN/MISS/SPURIOUS) 同構
- 注入攻擊直接威脅 RAG 忠實度：惡意內容篡改檢索脈絡，faithfulness judge 須偵測此類污染
- PIAtlas 技法覆蓋率 ↔ Emma 的 WARN/MISS 分類覆蓋率：分類法驅動測試是共同方法論
- 研究缺口：RAG faithfulness 評估尚無「注入覆蓋率」指標；AutoPI 提供借鑑框架
