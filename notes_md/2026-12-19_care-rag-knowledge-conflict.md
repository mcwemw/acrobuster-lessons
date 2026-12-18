---
date: 2026-12-19
tag: RAG
title: CARE — 推論期代表編輯緩解 RAG 知識衝突幻覺
title_en: Conflict-Aware Representation Editing for RAG Knowledge Conflicts
source: Jung, Seo, Lim 2026 · preprint · non-CC academic use
img: 2026-12-19_care-rag-knowledge-conflict.png
mindmap: 2026-12-19_care-rag-knowledge-conflict_mindmap.png
zotero: QRNCWCCM
---

## 核心問題 · Question

當 RAG 擷取到的外部知識與模型參數知識衝突時，能否在推論期直接編輯內部表示來抑制幻覺？

## 🔴 背景與痛點 · Red

- Jung, Seo, Lim (2026-12-01)，preprint — Zotero RAG Evaluation (QRNCWCCM)
- 痛點：RAG 中擷取文件與模型參數知識衝突，尤其在噪音文件中，幻覺問題更嚴重
- 既有方法多在資料或提示層干預；推論期代表編輯（representation editing）較少探索
- 授權：preprint（非 CC，學術導讀/教育可用；請引原論文）

## 🟡 概念 · Yellow

- CARE：Conflict-Aware Representation Editing，推論期代表編輯方法
- 收集對比對：對齊證據（evidence-aligned）生成 vs 衝突相關錯誤生成
- 學習潛在編輯方向：從兩類生成的中間層表示（intermediate representations）提取
- 推論期：用此方向抑制衝突相關的激活模式（conflict-associated activation patterns）
- 發現：CARE 在噪音擷取條件下優於檢索型與衝突緩解型基線

## 🔵 原文依據 · Blue (quotes)

> 「conflicts between the retrieved external knowledge and the model's parametric knowledge can lead to hallucinatory outputs」
> 「this problem is exacerbated when the retrieved documents contain noise」
> 「CARE learns a latent editing direction from intermediate representations associated with evidence-aligned and conflict-associated erroneous generations」
> 「uses this direction to mitigate conflict-associated activation patterns during inference」
> 「showing improvements over retrieval-based and conflict-mitigation baselines, especially under noisy retrieval conditions」

## 🟠 我的想法 · Takeaway

- 核心洞見：知識衝突是幻覺根源之一；CARE 在推論期直接修正內部方向，不改模型參數
- → Emma 研究連結：衝突相關激活模式正是 WARN 類幻覺（可信但超出來源）的內部機制
- → 升級方向：faithfulness gate 可在推論前偵測衝突方向信號，預測 WARN/MISS 風險
- → 研究缺口：CARE 在開放式生成（非 QA）的 faithfulness 評估尚未驗證
