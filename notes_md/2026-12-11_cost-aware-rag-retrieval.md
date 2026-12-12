---
date: 2026-12-11
tag: RAG
title: 更多檢索真的更好嗎？cost-aware 策略揭開 evidence 與 faithfulness 的斷點
title_en: When Is Additional Retrieval Worthwhile? Cost-Aware Evidence vs. Answer Reliability
source: Zhao 2026 · arXiv preprint · key 9IPKPNPV
img: 2026-12-11_cost-aware-rag-retrieval.png
mindmap: 2026-12-11_cost-aware-rag-retrieval_mindmap.png
zotero: 9IPKPNPV
---

## 核心問題 · Question

額外的檢索真的能讓 RAG 答案更可靠？evidence 命中率提升是否等同於生成 faithfulness 的改善？

## 🔴 背景與痛點 · Red

- Zhao, Zhouting (2026-10-27)，arXiv preprint
- 痛點：升級為混合式檢索（hybrid lexical-dense）成本高，但是否值得缺乏系統評估
- 關鍵張力：evidence Hit@10 提升 ≠ 生成答案的正確性或 faithfulness 改善
- 授權：arXiv preprint（非 CC，學術閱讀用）

## 🟡 概念 · Yellow

- cost-aware retrieval policy：成本感知的兩動作路由策略
- two-action policy：dense+reranking 基線 vs hybrid lexical-dense 升級
- evidence Hit@10：檢索命中率（前 10 段中含正確 evidence 的比例）
- answer reliability：生成答案的可靠性（正確性 + faithfulness）
- routing decision：依問題特徵在檢索前決定升不升級
- → 檢索層 vs 生成層 faithfulness 是兩個不同指標
- → 何時升級檢索比全面升級更有效

## 🔵 原文依據 · Blue (quotes)

> 「extra retrieval may be unnecessary for many questions」
> 「gains in evidence retrieval may not translate into faithful or correct answers」
> 「the policy triggers hybrid retrieval on 46 questions (24.5%)」
> 「obtains the same evidence Hit@10 as always-hybrid retrieval (78.70%)」
> 「no clear correctness or faithfulness improvement after partial review, despite the evidence-retrieval result」
> 「important distinction between retrieving relevant evidence efficiently and improving the reliability of the generated answer」

## 🟠 我的想法 · Takeaway

- 核心洞察：evidence 命中率 ≠ 答案 faithfulness 提升——生成層存在獨立的斷點
- 我的 faithfulness 研究：評測指標要分「檢索層 faithfulness」vs「生成層 faithfulness」兩個維度
- 只有 24.5% 問題真正需要混合升級：cost-aware 閘門比無差別升級更 cost-effective
- WARN 類別（事實正確但脈絡外）可能正是這個生成層斷點的典型呈現——retrieval 給對了，generation 仍偏移
