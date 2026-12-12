---
date: 2026-12-12
tag: RAG
title: Coverage-Aware RAG — 覆蓋率感知選文與生成自我回饋
title_en: Decompose, Estimate, Select — Coverage-Aware Context Construction for Long-Form RAG
source: Tu, Kurumthottam & Suel 2026 · arXiv preprint · Zotero AHJ3FSUD
img: 2026-12-12_coverage-aware-rag.png
mindmap: 2026-12-12_coverage-aware-rag_mindmap.png
zotero: AHJ3FSUD
---

## 核心問題 · Question

相關性搜尋讓某些 sub-aspect 沒有文件支撐——覆蓋率感知選文能填補嗎？生成端又能「用上」嗎？

## 🔴 背景與痛點 · Red

- Tu, Kurumthottam & Suel (2026)，arXiv preprint，Zotero RAG Evaluation / AHJ3FSUD
- 痛點：長篇問題跨多 aspect，relevance 排名選多餘文件、漏掉部分子問題；即使給 oracle 文件，生成端仍可能忽略
- 授權：arXiv preprint（研究導讀用途可用）

## 🟡 概念 · Yellow

- query decomposition 子問題分解
- bi-encoder coverage 訓練
- coverage matrix（cross-encoder 預測 document×subquestion）
- greedy maximum-marginal coverage 選文
- α-nDCG@10（新增 nugget 獎勵、冗餘扣分）
- V_strict（vital nugget 完整支持率）
- grounded self-feedback loop
- → 取回 ≠ 用上：retrieval coverage ≠ answer coverage
- → 評測要量「generator 有沒有真的用到 evidence」

## 🔵 原文依據 · Blue (quotes)

> 「relevance-based retrieval may return redundant evidence while leaving some aspects unsupported」

> 「decomposes queries into subquestions, ranks candidates with a coverage-trained bi-encoder, predicts a document×subquestion coverage matrix with a cross-encoder」

> 「α-nDCG@10 … from 0.625 to 0.702, approaching the 0.718 gold-nugget upper bound without sacrificing relevance」

> 「ground-truth oracle retrieval … delivers no more nugget coverage to the answer than our estimated selection」

> 「answer completeness depends not only on what evidence is retrieved, but also on how effectively the generator uses it」

> 「grounded self-feedback loop … raising V_strict … by 0.086 over two passes while largely preserving faithfulness」

## 🟠 我的想法 · Takeaway

- 想法：「取回 ≠ 用上」是我 faithfulness 研究的核心張力——oracle 文件仍會被生成端忽略，這正是 WARN 類別的反面鏡像（context 有、但 generator 未採用）
- → 子問題分解 + coverage matrix 可對映 AlgoCoach 多步驟評估閘門設計，確保每個評分維度都有對應文件
- → grounded self-feedback loop 是可驗證生成端有沒有「真的用到檢索段」的機制，與 LLM-judge faithfulness 閘門互補
