---
date: 2026-12-15
tag: RAG
title: 凍結 LLM 正確性訊號定位 — 一次前向傳遞讀出「這個答案對不對」
title_en: Locating Answer-Correctness Signals in Frozen Large Language Models
source: Liu, Tang, Tung (2026) · arXiv preprint · Zotero RAG Evaluation (N5558PPR)
img: 2026-12-15_answer-correctness-signals.png
mindmap: 2026-12-15_answer-correctness-signals_mindmap.png
zotero: N5558PPR
---

## 核心問題 · Question

凍結的 LLM 在哪裡藏著「這個答案對不對」的訊號？能不靠額外生成就讀出來嗎？

## 🔴 背景與痛點 · Red

- Liu, Tang, Tung (2026)，arXiv preprint，Zotero RAG Evaluation N5558PPR
- 痛點：現有探針只盯一種訊號族或一層，分布偏移下容易脆；RAG 中忠實度探針與正確性會分離
- 授權：arXiv preprint — 導讀/教材可引用，請核原始授權後再商用

## 🟡 概念 · Yellow

- 正確性訊號（answer-correctness signals）
- 五族：隱藏態 / token 機率 / 殘差流 / 注意力 / 融合（fusion）
- 單次前向傳遞（frozen, no extra generation）
- 正確性 ≠ 忠實度：RAG 中兩者可分離
- 正確性集中在答案 span
- → WARN 失效類別佐證（真實事實但脈絡外）
- → 探針可作輕量 judge，無需 reference

## 🔵 原文依據 · Blue (quotes)

> 「language models expose internal signals that predict whether an answer is correct, readable from a single forward pass of a frozen model without additional generations」
> 「many specialized detectors instead target passage faithfulness, which can diverge from correctness when retrieved evidence is unhelpful or conflicting」
> 「correctness concentrates in the answer span, recovered from the answer tokens even under retrieval」
> 「the families carry it complementarily, so fusing them helps most out of distribution」
> 「the protocol … gates a retrieval controller as one downstream use」

## 🟠 我的想法 · Takeaway

- 想法：正確性 ≠ 忠實度 —— 這正是我 WARN 類別的機制底：模型回傳真實事實卻不紮根脈絡
- → 此探針框架可當輕量 judge：單次 forward、不用 reference、能分辨正確性 vs. 忠實度
- → 下游「檢索控制器閘門」直接對應 AlgoCoach adaptive retrieval 研究方向
