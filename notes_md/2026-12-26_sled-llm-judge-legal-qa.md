---
date: 2026-12-26
tag: RAG
title: SLED — LLM 判官穩定 ≠ 跨評估一致，法律 QA 實測
title_en: SLED — judge stability does not guarantee cross-evaluator agreement
source: Abduljalil et al. 2026 · preprint · non-CC
img: 2026-12-26_sled-llm-judge-legal-qa.png
mindmap: 2026-12-26_sled-llm-judge-legal-qa_mindmap.png
zotero: Q8R24AJK
---

## 核心問題 · Question

LLM 當判官，自評穩定（ICC=0.92）就代表可靠嗎？SLED 在阿拉伯法律 QA 給出反面答案——跨判官一致性竟只有 ICC=0.42。

## 🔴 背景與痛點 · Red

- Abduljalil, Alfurih, Alhoshan (2026-11-30)，preprint
- 痛點：低資源非英語法律 QA 缺乏系統評估框架；專家驗證昂貴
- LLM 判官可靠性、自偏（self-preference bias）待釐清
- 公開評測集有訓練資料污染風險：選法律書籍＋司法裁定最小化
- 授權：preprint，metadata 未列 CC；導讀僅引 abstract 字句

## 🟡 概念 · Yellow

- SLED（Systematic LLM Evaluation and Dual-assessment）：同時評測答題品質＋判官一致性
- 資料集：125 阿拉伯語 Kuwait Labour Law QA — 16 訂閱司法裁定＋109 紙本法律書
- 答題管線：BM25 RAG (K=8) + IRAC 提示 → GPT-4o / Qwen / LLaMA-3 / DeepSeek 四模型
- 評分：每判官對全四模型各評 3 次（正確性/完整性/流暢度 1-5，取中位數穩定）
- 分析工具：4×4 自偏矩陣 · ICC · weighted kappa · Spearman ρ · Wilcoxon 符號秩
- 核心發現：排除自評後跨模型分數與專家判斷大致吻合
- 擷取失敗使正確性下降 1.5 分（p=0.009）

## 🔵 原文依據 · Blue (quotes)

> "LLM judges achieve high within-judge stability (mean ICC=0.92) but low cross-judge correctness agreement (ICC=0.42)"
> "Cross-model scores excluding self-evaluation align broadly with expert judgment"
> "retrieval failures reduce correctness by 1.5 points (p=0.009)"
> "SLED shows that judge stability does not guarantee cross-evaluator agreement"
> "LLaMA-3 trails across metrics and shows the largest self-scoring tendency with weak expert alignment"

## 🟠 我的想法 · Takeaway

- 核心教訓：穩定性 ≠ 一致性——judge-pilot 若只看單一判官 ICC 會高估可信度
- 研究意涵：跨判官一致性（cross-judge agreement）才是可靠評測的核心指標
- 自偏排除法：4×4 矩陣剔除對角線後的跨模型分數與人類專家更貼近
- 實作建議：RAG pipeline 中判官設計應多模型交叉評分 ＋ 移除自評結果
