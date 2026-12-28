---
date: 2026-12-29
tag: RAG
title: MINE — 靠相關性最大化防堵 RAG 間接注入攻擊
title_en: MINE — Training-Free Defense against Indirect Prompt Injection via Mutual Information and Embedding Variance
source: Phan, Pham, Nguyen 2026 · preprint · non-CC
img: 2026-12-29_mine-rag-prompt-injection-defense.png
mindmap: 2026-12-29_mine-rag-prompt-injection-defense_mindmap.png
zotero: TX2NEM2M
---

## 核心問題 · Question

現有 RAG 注入防禦為何不夠？MINE 如何靠「最大化相關性」而非「偵測攻擊」來保護 RAG 系統？

## 🔴 背景與痛點 · Red

- Phan, Truong; Pham, Ngoc-Quan; Nguyen, Dat Quoc（2026-11-25），preprint
- 痛點①：現有防禦是 reactive — 提示工程法常被注入指令覆蓋
- 痛點②：監督式偵測器每遇新攻擊風格就需重新訓練，缺泛化性
- 兩類方法都在「事後偵測」，而非從源頭消除注入信號
- 長文本場景（avg 4032 tokens）尤其讓偵測器延遲暴增
- 授權：preprint，metadata 未列 CC；導讀僅引 abstract 字句

## 🟡 概念 · Yellow

- MINE：以 mutual information + embedding variance 為相關性信號
- 訓練無需、攻擊無關，同時充當 query-conditioned reranker
- 新 benchmark：LC-Inj-SQuAD — 長文本注入，avg 4032 words/context
- 四資料集評估：Inj-SQuAD / Inj-TriviaQA（短）/ LC-Inj-SQuAD（長）/ InjecAgent（agent tool-call）
- 結果①：在所有 training-free 防禦中準確率×安全性 trade-off 最優
- 結果②：唯一可抵禦完全自適應攻擊者且推論延遲在長文最低

## 🔵 原文依據 · Blue (quotes)

> "existing defenses against indirect prompt injection in RAG are inherently reactive"

> "prompt-engineering methods are often overridden by the injected instructions"

> "supervised detectors must be retrained for each new attack style"

> "defend by maximizing relevance, not by detecting attacks"

> "MINE is training-free and attack-agnostic, and it also serves as a query-conditioned reranker"

> "the only defense that stays usable against a fully adaptive attacker"

> "generalizes to agent tool-call injection"

> "achieves the lowest inference latency on long contexts"

## 🟠 我的想法 · Takeaway

- RAG 注入防禦從「偵測」轉向「相關性最大化」是范式轉換
- 與 faithfulness 研究呼應：注入文件污染 context → 下游忠實度崩壞
- MINE 作為 reranker 可嵌入 judge-pilot 前置濾鏡，減少噪音 context 進入判官
- LC-Inj-SQuAD benchmark 設計可類比建立 faithfulness 長文評估集的思路
