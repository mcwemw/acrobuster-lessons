---
date: 2026-12-30
tag: RAG
title: TRACE — 辯論軌跡微調讓 RAG 在知識衝突中選對知識源
title_en: TRACE Fine-Tuning for Robust RAG under Knowledge Conflicts
source: Huang et al. 2026 · preprint · non-CC
img: 2026-12-30_trace-rag-knowledge-conflict.png
mindmap: 2026-12-30_trace-rag-knowledge-conflict_mindmap.png
zotero: HGFVECDX
---

## 核心問題 · Question

RAG 模型遇到 retrieved context 與 parametric knowledge 衝突時為何不可靠？TRACE 如何靠辯論軌跡微調讓模型學會正確選擇知識源？

## 🔴 背景與痛點 · Red

- Huang, Sun, Song, Yao, Liu, Chen, Wang (2026-09-24) · preprint · Zotero RAG Evaluation (HGFVECDX)
- 痛點①：retrieved context 與 parametric knowledge 衝突時，模型盲從錯誤 context
- 痛點②：或反之——過度依賴 parametric knowledge，忽略可信外部證據
- 兩類錯誤都源於「知識源選擇」缺乏精細監督信號
- 授權：preprint，metadata 未列 CC；導讀僅引 abstract 字句

## 🟡 概念 · Yellow

- TRACE：Debate-TRace + Answer-Completeness rEgularized fine-tuning
- 多代理辯論軌跡萃取：正確候選、錯誤候選、答案偏移模式
- 為知識源選擇提供 fine-grained supervision
- 答案完整性正則化：answer-tail token 強化 + premature termination 抑制
- 聯合訓練目標：正確答案監督 + 錯誤候選抑制 + 尾部強化 + 中止抑制

## 🔵 原文依據 · Blue (quotes)

> "when retrieved knowledge conflicts with the model's internal parametric knowledge, the model may either blindly follow misleading context or incorrectly rely on parametric knowledge, leading to unreliable responses"
> "leverages multi-agent debate traces to extract correct candidates, incorrect candidates, and answer-shift patterns"
> "providing fine-grained supervision for reliable knowledge-source selection"
> "answer completeness regularization mechanism to alleviate empty, overly short, and prematurely terminated responses"
> "resist misleading or irrelevant retrieved content, and fall back to parametric knowledge when retrieved evidence is unreliable"
> "multi-agent debate traces and answer completeness regularization jointly enhance knowledge-source selection, conflict robustness, and answer quality"

## 🟠 我的想法 · Takeaway

- 知識衝突是 RAG faithfulness 的核心失效場景——TRACE 把辯論當監督信號
- 與 judge-pilot 研究呼應：辯論軌跡 = 細粒度對錯標籤的天然來源
- 答案完整性正則化對應 LLM-judge 的 response-level 評估設計
- 衝突分類（盲從/過度參數）= faithfulness 失效類別 WARN/MISS 的訓練版本
