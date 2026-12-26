---
date: 2026-12-27
tag: RAG
title: Faithfulness-QA — 反事實替換製造知識衝突，訓練 RAG 優先用 context
title_en: Faithfulness-QA — counterfactual entity substitution dataset for context-faithful RAG
source: Ju, Wang, Zhang 2026 · preprint · non-CC · arXiv (2026-04-28)
img: 2026-12-27_faithfulness-qa.png
mindmap: 2026-12-27_faithfulness-qa_mindmap.png
zotero: H8R6RMJS
---

## 核心問題 · Question

RAG 模型常以參數記憶取代檢索上下文作答——如何大規模製造「知識衝突」訓練資料，逼模型學會優先用 context？

## 🔴 背景與痛點 · Red

- Ju, Li; Wang, Junzhe; Zhang, Qi (2026-04-28) · preprint · Zotero RAG Evaluation (H8R6RMJS)
- 痛點：RAG 模型答題常依賴參數記憶而非檢索上下文，違背 RAG 核心承諾
- 根本障礙：缺乏訓練資料明確要求模型優先採用 context 而非內部知識
- 知識衝突(knowledge conflict)是忠實度壓力測試的核心場景
- 授權：preprint，metadata 未列 CC；導讀僅引 abstract 字句

## 🟡 概念 · Yellow

- counterfactual entity substitution：反事實實體替換，製造 controlled knowledge conflict
- 起點：SQuAD + TriviaQA extractive QA benchmarks，自動識別 answer-bearing named entities
- 76,953 實體庫，涵蓋 8 類命名實體，以 type-consistent 替代實體替換原始答案實體
- 四層自動品質篩選 — 200 樣本隨機審計通過率 100%
- 雙用途設計：訓練資源(attention-based faithfulness objectives) + 評測基準
- → 與 WARN 類別接點：事實正確但脫離上下文 = parametric memory wins 的典型表現

## 🔵 原文依據 · Blue (quotes)

> "RAG models frequently produce answers grounded in parametric memory rather than the retrieved context"
> "manufacture controlled knowledge conflicts between context and parametric memory"
> "99,094 samples constructed through counterfactual entity substitution"
> "type-consistent alternatives drawn from a curated bank of 76,953 entities"
> "100% pass rates across four automated checks on random 200-sample audits"

## 🟠 我的想法 · Takeaway

- 反事實替換 = 低成本大規模製造忠實度壓力測試資料的高效策略
- WARN 類別(事實正確但脫離上下文)正是「parametric memory wins」的表現——Faithfulness-QA 直攻這個痛點
- judge-pilot 評測集設計可借 counterfactual substitution 強化知識衝突覆蓋，補 RAGTruth 的不足
- Faithfulness-QA 可作 RAGTruth 之外的第二套 faithfulness 評測基準，驗證跨資料集泛化
