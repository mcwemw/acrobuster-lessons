---
date: 2026-12-31
tag: RAG
title: KPI — 以因果路徑取代相關性，精準 SAE 轉向解決知識衝突
title_en: Key Path Identification for Resolving Knowledge Conflicts via SAE-based Steering
source: Zhang et al. 2026 · preprint · non-CC
img: 2026-12-31_sae-kpi-knowledge-conflict.png
mindmap: 2026-12-31_sae-kpi-knowledge-conflict_mindmap.png
zotero: SNXN8A4I
---

## 核心問題 · Question

SAE-based mass steering 為何在知識衝突場景反而失效？KPI 如何以因果路徑取代相關性做到精準轉向？

## 🔴 背景與痛點 · Red

- Zhang, Sun, Han, Xu (2026-09-08) · preprint · Zotero RAG Evaluation (SNXN8A4I)
- 痛點①：現有 SAE-based steering 以相關性篩選大量特徵（mass steering）
- 痛點②：相關性不精確 + 忽略特徵互動 → 大量冗餘特徵引入噪音、削弱轉向效果
- 實驗發現：只轉向一小子集即可達相當甚至更好的效果
- 授權：preprint，metadata 未列 CC；導讀僅引 abstract 字句

## 🟡 概念 · Yellow

- KPI (Key Path Identification)：以因果依賴取代相關性篩選
- 關鍵特徵定義：與上游及下游特徵同時具強因果依賴
- 由關鍵特徵構建 key paths，透過更少的特徵修改完成轉向
- 從「量驅動」→「質導向」：精準轉向 + 可解釋的模型編輯視角
- 結果：RAG 知識衝突任務 +18% accuracy vs. 最佳 mass steering baseline

## 🔵 原文依據 · Blue (quotes)

> "existing methods usually perform mass steering, which modifies a large batch of SAE features identified via correlation-based methods"
> "due to the inaccurate correlation and the neglected feature interactions, mass steering methods fail to precisely identify the features that play the key roles"
> "steering only a small subset of the identified features can achieve comparable or even better performance"
> "KPI identifies key steering features characterized by strong causal dependencies with both upstream and downstream features"
> "advances SAE-based steering from quantity-driven to quality-focused, offering a perspective for more precise and interpretable model editing"
> "improves the accuracy by 18% on average compared to the best baseline of mass steering"

## 🟠 我的想法 · Takeaway

- SAE feature 路徑 = 知識衝突的可解釋干預點：比黑盒 fine-tune 更透明
- 與 faithfulness 研究呼應：知識選擇是核心失效點，機制級干預勝於行為級
- KPI 的因果路徑概念可移植：判斷模型「選哪個知識源」時的可解釋閘門
- 與 TRACE（辯論軌跡）形成互補：TRACE 是訓練信號，KPI 是推理時精準干預
