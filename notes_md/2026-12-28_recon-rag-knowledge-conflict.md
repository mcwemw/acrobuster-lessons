---
date: 2026-12-28
tag: RAG
title: ReCon — Type-Aware RLVR 解 RAG 混合知識衝突失衡
title_en: ReCon — Balanced Learning under Inter-Context and Context-Memory Conflicts
source: Ma, Song et al. 2026 · arXiv:2611.35803 · preprint, non-CC
img: 2026-12-28_recon-rag-knowledge-conflict.png
mindmap: 2026-12-28_recon-rag-knowledge-conflict_mindmap.png
zotero: HPS8HGT6
---

## 核心問題 · Question

RAG 中 inter-context 與 context-memory 衝突並存時，RLVR 為什麼會偏斜，ReCon 如何防止強衝突類型壟斷策略更新、實現均衡學習？

## 🔴 背景與痛點 · Red

- Ma, Song, Ma, Zhou, Yang et al. (2026-11-26)，arXiv:2611.35803
- 痛點①：RAG 有兩種知識衝突——inter-context（文件間矛盾）vs context-memory（context vs 參數記憶）
- 痛點②：現有 RLVR 假設單一衝突類型；混合設定下直接套用會讓優勢信號強的類型壟斷策略更新，弱類型持續 under-optimized
- → 混合衝突 faithfulness 失效不是判錯，而是訓練偏斜的系統性問題
- 授權：preprint，metadata 未列 CC；導讀僅引 abstract 字句

## 🟡 概念 · Yellow

- ReCon：type-aware RLVR，訓練時區分 inter-context vs context-memory 衝突類型
- Step-level imbalance signal：計算各類型 type-wise mean absolute advantage
- 偵測到 imbalance 時觸發 resampling（非從頭重採）
- Informative failure 選取：用 uncertainty + closeness 兩個信號選失敗軌跡
- Entropy-jump point：推理關鍵決策點，集中額外 rollout 在難點
- 效果：knowledge-conflict + multi-hop QA benchmark 更強且更均衡

## 🔵 原文依據 · Blue (quotes)

> "knowledge conflicts arise when retrieved contexts disagree with each other or with the model's parametric memory"
> "unified RLVR optimization does not distinguish conflict types"
> "type with stronger advantage signals dominates policy updates, leaving the other under-optimized"
> "ReCon computes a step-level imbalance signal from type-wise mean absolute advantage"
> "branches from informative failures... selects an informative failed trajectory using uncertainty and closeness signals"
> "then branches at an entropy-jump point, concentrating additional rollouts on critical reasoning decisions"

## 🟠 我的想法 · Takeaway

- RLVR 優化偏斜 = 新型 faithfulness 失效：訓練時多數衝突類型壓制少數
- 與 WARN 類別共鳴：context-memory 衝突中選記憶 = 忠實度最常見失效路徑
- judge-pilot 若用 RLVR 訓練判官，需區分衝突類型，否則系統性偏差被放大
- entropy-jump branching 概念可類比 Maker/Checker 在推理難點重算
