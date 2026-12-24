---
date: 2026-12-25
tag: RAG
title: Does RAG Know When Retrieval Is Wrong? — CDD 診斷 Context Compliance
title_en: Diagnosing Context Compliance under Knowledge Conflict with Context-Driven Decomposition
source: Chen et al. 2026 · arXiv:2605.14473 · arXiv preprint · non-CC
img: 2026-12-25_rag-context-compliance.png
mindmap: 2026-12-25_rag-context-compliance_mindmap.png
zotero: KGGEX8FB
---

## 核心問題 · Question

RAG 給出正確答案，但它真的「讀了」retrieved context 嗎？答對 ≠ 依據 context，怎麼測？

## 🔴 背景與痛點 · Red

- Chen, Yihang; Qian, Pin; Wang, Su; Zhang, Sipeng; Xu, Huan; Lin, Shuhuai; Wei, Xinpeng (2026-05-14)，arXiv:2605.14473
- 痛點：RAG 評估只看最終答案正確與否，無法區分「讀了 context」vs「依賴先備知識」vs「事後合理化引用」三種行為
- 知識衝突下 Standard RAG：TruthfulQA 最惡劣探測正確率僅 15.0%
- 授權：arXiv preprint，metadata 未列 CC；導讀僅引 abstract 字句

## 🟡 概念 · Yellow

- Context Compliance：retrieved context 控制答案的程度（即使與先備知識衝突）
- CDD（Context-Driven Decomposition）：推斷時的診斷干預工具
- CDD 四步：引出 contextual/prior 答案 → 隔離衝突前提 → 記錄 resolution trace → 擾動測試可觀測行為
- 壓力測試：Epi-Scale · TruthfulQA misconception injection · Entity Swap · Logical Contradiction
- Entity Swap 表現：88.0% vs 79.3%（CDD vs conflict-aware 指令基線）
- → judge-pilot 中 WARN 類別：模型用先備知識但答對 = compliance 低點，非真 hallucination

## 🔵 原文依據 · Blue (quotes)

> "did the model follow retrieved evidence, rely on its parametric prior, or produce a post-hoc rationale?"
> "We study this as context compliance, the regime in which retrieved context controls the answer even when it conflicts with the model's prior knowledge."
> "Standard RAG reaches only 15.0%" (worst-case misconception injection)
> "explicit decomposition improves controlled-conflict robustness over a conflict-aware instruction baseline"
> "We frame RAG conflict handling as an observability problem."

## 🟠 我的想法 · Takeaway

- 核心教訓：「正確答案」≠「讀了 context」—— compliance 才是 faithfulness 的真實測量軸
- judge-pilot 意涵：WARN（正確但靠先備知識）vs HALLUCINATION（錯誤）= compliance 分層，CDD 可提供診斷依據
- 研究機會：CDD 作診斷工具可擴充三層分類框架（HALLUCINATION/WARN/FAITHFUL）的可解釋性，讓 faithfulness 評估從「答案對不對」進化到「機制對不對」
