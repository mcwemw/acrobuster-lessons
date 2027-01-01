---
date: 2027-01-02
tag: RAG
title: FaithfulRAG — 事實層衝突建模取代暴力壓制，達成忠實 RAG 生成
title_en: FaithfulRAG — Fact-Level Conflict Modeling for Context-Faithful RAG
source: Zhang et al. 2025 · preprint · non-CC
img: 2027-01-02_faithfulrag-fact-level-conflict.png
mindmap: 2027-01-02_faithfulrag-fact-level-conflict_mindmap.png
zotero: CB38WDKB
---

## 核心問題 · Question

知識衝突時 RAG 究竟在「壓制知識」還是「理解衝突」？這兩種機制有本質差異嗎？

## 🔴 背景與痛點 · Red

- Zhang, Xiang, Xiao, Wang, Li, Wang, Su (2025-06-10)，preprint
- 痛點①：RAG 模型忽略脈絡或將參數知識與脈絡混融 → 不忠實輸出
- 痛點②：知識衝突時，現有方法「暴力壓制參數知識」→ 破壞模型內部知識結構
- 壓制路線的代價：增加誤讀脈絡的風險
- 代碼：github.com/DeepLearnXMU/Faithful-RAG
- 授權：preprint，未列 CC；導讀僅引 abstract 字句

## 🟡 概念 · Yellow

- knowledge conflict：檢索脈絡與模型參數知識相衝突
- 現有方案缺陷：強制脈絡遵從 = 壓制參數知識 → 破壞內部知識結構
- FaithfulRAG：事實層級顯式建模差異（fact-level discrepancy modeling）
- self-thinking process：LLM 先推理衝突事實，再生成答案
- → 知識衝突 RAG / faithfulness RAG 方法

## 🔵 原文依據 · Blue (quotes)

> "LLMs often struggle with unfaithfulness issues, generating outputs that either ignore the retrieved context or inconsistently blend it with the LLM's parametric knowledge"

> "this issue is particularly severe in cases of knowledge conflict, where the retrieved context conflicts with the model's parametric knowledge"

> "existing faithful RAG approaches... achieve faithfulness by forcibly suppressing the model's parametric knowledge, which undermines the model's internal knowledge structure and increases the risk of misinterpreting"

> "FaithfulRAG... resolves knowledge conflicts by explicitly modeling discrepancies between the model's parametric knowledge and retrieved context"

> "designs a self-thinking process, allowing LLMs to reason about and integrate conflicting facts before generating responses"

## 🟠 我的想法 · Takeaway

- 核心洞察：壓制知識 ≠ 解決衝突；顯式建模衝突才是根本路線
- → 與 TRACE/ReCon/CARE 形成方法論對照：FaithfulRAG = 顯式衝突感知路線
- → Emma 研究：faithfulness 評測要能辨別「壓制輸出」vs「真正衝突感知」兩類
- → 潛在評測缺口：表面一致性判官無法分辨這兩種底層機制
