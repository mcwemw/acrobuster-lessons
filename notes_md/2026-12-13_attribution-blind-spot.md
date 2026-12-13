---
date: 2026-12-13
tag: RAG
title: Attribution Blind Spot — 診斷與控制 RAG 來源依賴的表徵分離
title_en: The Attribution Blind Spot: Layerwise Trajectory Diagnostics for Source Reliance in RAG
source: Yu et al. 2026 · arXiv · arXiv standard
img: 2026-12-13_attribution-blind-spot.png
mindmap: 2026-12-13_attribution-blind-spot_mindmap.png
zotero: 9UM3QVKE
---

## 核心問題 · Question

RAG 模型「匹配」文件不等於「依賴」文件——能用隱藏狀態的內部軌跡，診斷並控制模型的來源選擇嗎?而診斷用的表徵方向和控制用的方向是同一個嗎?

## 🔴 背景與痛點 · Red

- Yu, Xing, Wei, Yang, Ye, Li, Han (2026-10)，arXiv，Zotero 9UM3QVKE
- 痛點：RAG 模型可以輸出與文件相符的答案，卻未真正依賴該文件
- 現有評測只看預測正確性，無法區分「真依賴」vs「碰巧相符」
- 研究缺口：哪些內部表徵方向最適合「診斷」vs「控制」來源選擇?
- 授權：arXiv 標準條款（學術導讀可用，引用請引原論文）

## 🟡 概念 · Yellow

- knowledge conflict 知識衝突：讓模型先驗與外部文件矛盾，使來源選擇可觀測
- Latent Trajectory Shift (LTS)：帶符號投影到第一主成分（PC1）的隱藏狀態偏移量
- PC1（第一主成分）：訓練時擬合的來源選擇線性方向
- state-change magnitude 狀態改變量：預測來源選擇的強度較強
- signed PC1 帶符號PC1：控制來源選擇的選擇性更強
- 診斷 vs 控制分離：診斷用表徵 ≠ 控制用表徵（核心發現）

## 🔵 原文依據 · Blue (quotes)

> 「A retrieval-augmented model can match a document without relying on it.」

> 「state-change magnitude is often the stronger predictor, whereas signed PC1 is the stronger selective controller」

> 「equal-norm interventions change source preference while better preserving non-target behavior」

> 「the frozen direction transfers across the tested datasets and aligned model pairs」

> 「representations that diagnose what a model will choose need not be the representations that best control that choice」

## 🟠 我的想法 · Takeaway

- 核心洞察：診斷「用了哪個來源」與控制「選哪個」是兩個分離的表徵問題
- → 我的 faithfulness judge 是黑箱診斷；LTS 提供白箱對照——量化真實來源依賴
- → knowledge conflict 測試框架可嫁接到我的評測集：加衝突文件測信號強度
- → 軟判斷（PASS/WARN/FAIL）+ 硬控制（signed PC1 介入）可能是未來互補架構
- → 研究方向：LTS 分數能否當 faithfulness 評測的輔助特徵?
