---
date: 2026-12-23
tag: RAG
title: LAG — 笛卡兒式邏輯分解讓 RAG 步步扎根，消除複雜推理幻覺
title_en: LAG — Logic-Augmented Generation for Complex Reasoning in RAG
source: Xiao et al. 2026 · TOIS A-tier · academic use
img: 2026-12-23_lag-logic-augmented-generation.png
mindmap: 2026-12-23_lag-logic-augmented-generation_mindmap.png
zotero: SXZP4S6X
---

## 核心問題 · Question

RAG 為何在複雜推理失效？LAG 如何用邏輯分解取代直接語意檢索來消除幻覺？

## 🔴 背景與痛點 · Red

- Xiao, Zhou, Zhang, Zhang, Dong, Chen, Yang, Huang (2026-12-08)，TOIS A-tier — Zotero RAG Evaluation (SXZP4S6X)
- 痛點：標準 RAG 直接語意檢索、缺乏結構邏輯，複雜推理時錯誤累積
- LAG 靈感：笛卡兒《方法論》(Discours de la méthode) 系統性問題分解原則
- 授權：journalArticle / TOIS，學術導讀/教育可用；請引原論文

## 🟡 概念 · Yellow

- LAG 核心：將複雜問題分解為原子子問題，依邏輯依賴排序後順序解析
- 依賴感知檢索：前一子問題答案作為下一子問題的檢索上下文，步步扎根
- 邏輯終止機制：遇到無法回答的子問題時終止推理，防止錯誤傳播
- 原子記憶庫：儲存並重用原子知識單元，避免重複檢索同一事實
- 四個 benchmark 實驗：推理穩健性提升、幻覺降低、對齊人類認知方式

## 🔵 原文依據 · Blue (quotes)

> 「LAG first decomposes complex questions into atomic sub-questions ordered by logical dependencies」
> 「resolves these sequentially, using prior answers to guide context retrieval for subsequent sub-questions, ensuring stepwise grounding in logical chain」
> 「LAG incorporates a logical termination mechanism that halts inference upon encountering unanswerable sub-questions and reduces wasted computation」
> 「LAG incorporates an atomic memory bank to reuse atomic knowledge units」
> 「consistently enhances reasoning robustness, reduces hallucination, and aligns LLM problem-solving with human cognition」

## 🟠 我的想法 · Takeaway

- 核心洞見：RAG 的幻覺根源在於語意跳躍——直接從問題跳到答案，跳過中間邏輯步驟
- Emma 研究連結：LAG 的「步步扎根」對應 faithfulness gate 的 stepwise grounding 概念
- 研究缺口接點：WARN 類幻覺（事實正確但脈絡外）可能因邏輯鏈斷裂而產生，LAG 可防
- 升級方向：judge-pilot 閘門設計可引入子問題覆蓋率指標，對接 LAG 邏輯鏈完整性驗證
