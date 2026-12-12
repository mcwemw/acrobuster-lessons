---
date: 2026-12-08
tag: RAG
title: Post-Rationalization in RAG Citations — 答對了，但引文是後掛的
title_en: Attributable Post-Rationalization in RAG Citations — RLVR does not fix citation faithfulness
source: Khan & Bhuyan 2026 · arXiv preprint · arXiv (導讀/學術引用可用)
img: 2026-12-08_rag-citation-post-rationalization.png
mindmap: 2026-12-08_rag-citation-post-rationalization_mindmap.png
zotero: 6BS26J6Q
---

## 核心問題 · Question

當 RAG 系統給出「正確答案 + 引文」，那個引文真的是推論依據嗎？

## 🔴 背景與痛點 · Red

- Khan & Bhuyan (2026)，arXiv preprint — RLVR × RAG citation faithfulness
- 痛點：post-rationalization — 模型先寫答案，再回頭選「看起來近」的段落掛引文
- 實測：Wikipedia 題目約七分之一引文不忠實；RLVR 訓練無法修復此問題
- 授權：arXiv preprint（未標 CC；導讀/學術引用可用）

## 🟡 概念 · Yellow

- post-rationalization 後驗引用
- RLVR（Reinforcement Learning from Verifiable Rewards）
- citation faithfulness 引文忠實度
- faithfulness ≠ accuracy（兩個獨立訊號）
- → judge-pilot 閘門設計（v2.1 預註冊）
- → 跨語言壓縮 faithfulness 失效同病根因

## 🔵 原文依據 · Blue (quotes)

> 「A RAG system can hand you the right answer and cite a source it did not actually use.」

> 「Post-rationalization is everywhere: on Wikipedia-based questions roughly one citation in seven is unfaithful.」

> 「RLVR does not fix it. The agents post-rationalize at their base model's rate, and one lands slightly worse.」

> 「Rewarding correct answers buys nothing in citation faithfulness, so faithfulness has to be trained and measured on its own terms.」

## 🟠 我的想法 · Takeaway

- 想法：「正確」與「忠實」是兩個獨立訊號——用 EM/F1 訓練 RLVR 只買到準確率，換不來引文忠實度
- → judge-pilot 設計教訓：評分機制必須同時含獨立 faithfulness 閘門，不能用 correctness 代理
- → WARN 類別機制解釋：模型「知道答案但不回源」= post-rationalization 的直接體現，支持 WARN 為獨立失效類別的論點
