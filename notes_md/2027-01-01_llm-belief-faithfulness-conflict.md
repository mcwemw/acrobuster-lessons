---
date: 2027-01-01
tag: RAG
title: LLM「不信任」脈絡時忠實度幾乎不變——反事實輸入只降 −0.05
title_en: Do LLMs Make More Mistakes If They Do Not Believe the Input Data?
source: Kochelka et al. 2026 · preprint · non-CC
img: 2027-01-01_llm-belief-faithfulness-conflict.png
mindmap: 2027-01-01_llm-belief-faithfulness-conflict_mindmap.png
zotero: WPG88X3J
---

## 核心問題 · Question

當 LLM 收到「不可信」的脈絡（反事實或虛構輸入），它的忠實度會大幅下降嗎？——反直覺發現：幾乎不會。

## 🔴 背景與痛點 · Red

- Kochelka, Papáček, Dvořák, Dušek (2026-09-08)，preprint，Zotero RAG Evaluation (WPG88X3J)
- 痛點①：LLM 在 RAG/data-to-text 易幻覺或曲解事實
- 痛點②：假設「脈絡不可信 → 忠實度顯著下降」——但真是如此嗎？
- 實驗設計：FA（事實）/ CFA（反事實）/ FI（虛構）RDF triples，涵蓋英/捷/斯洛伐克/上索布語四語生成任務
- 低資源語言 + 在地知識（捷/斯洛伐克）刻意放大潛在脈絡-記憶衝突
- 授權：preprint，metadata 未列 CC；導讀僅引 abstract 字句

## 🟡 概念 · Yellow

- **Context-memory conflict**：脈絡可信度 × 模型參數知識的衝突強度，三層梯度：FA → CFA → FI
- Kimi K3 作 LLM 判官，與人工標注一致（校準良好）
- 低資源語言設計：模型參數知識不完整 → 更依賴脈絡 → 衝突應被放大
- 反直覺結論：反事實輸入忠實度僅 −0.05/5，衝突遠比假設中的弱
- 判官偏差陷阱：次優 LLM 判官會系統性高估衝突強度

## 🔵 原文依據 · Blue (quotes)

> "how faithfulness of LLMs to provided context depends on how plausible they perceive the context to be (context-memory conflict)"

> "we make use of the increased difficulty of non-English and low-resource language text generation and input data based on local knowledge"

> "we observe only a weak context-memory conflict on the human-annotated sample"

> "counterfactual inputs receive only slightly lower faithfulness scores than factual ones (-0.05 on a 1-5 scale)"

> "a suboptimal choice of LLM judge would lead to overestimating the strength of the context-memory conflict"

## 🟠 我的想法 · Takeaway

- 反直覺：模型「不信任」脈絡 ≠ 拒絕使用脈絡；忠實度驚人穩健
- 與 MINE/TRACE/ReCon 互補：conflict 不靠拒用脈絡表現，而在微小漂移
- 低資源語言設計是好的 faithfulness 壓力測試法（適合繁中/台語場景）
- 判官偏差直連 Emma 研究：選錯 judge 會讓 faithfulness 論文結論失真
