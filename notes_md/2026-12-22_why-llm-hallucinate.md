---
date: "2026-12-22"
tag: RAG
title: "幻覺根源：激勵設計缺陷"
title_en: "Why Language Models Hallucinate"
source: "https://arxiv.org/abs/2509.04664"
img: "2026-12-22_why-llm-hallucinate.png"
mindmap: "2026-12-22_why-llm-hallucinate_mindmap.png"
zotero: "VXNNZT9V"
---

## 核心問題 · Question

LLM 為什麼幻覺？訓練與評估激勵如何系統性地獎勵猜測而懲罰「不確定」？

## 🔴 背景與痛點 · Red

- Kalai, Nachum, Vempala, Zhang (2025-09-04)，preprint — Zotero RAG Evaluation (VXNNZT9V)
- 痛點：幻覺問題即便在最先進 LLM 中依然存在，根本原因未被正視
- 現有評測框架持續獎勵猜測：答不確定比答錯更不利於排行榜分數
- 授權：preprint / arXiv-non-CC，學術導讀/教育可用；請引原論文

## 🟡 概念 · Yellow

- 幻覺 = 二元分類錯誤：不實陳述若無法與事實區分，訓練時自然累積統計壓力
- 預訓練統計壓力：生成模糊/錯誤答案若能通過標記，就會被強化
- 評估問題：模型被訓練成「好的考試機器」——猜測比承認不確定能拿更高分
- Benchmark 評分偏移：現有榜單懲罰不確定回應，導致幻覺全域流行
- 解法主張：修改現有 benchmark 評分方式（社會技術干預），非增加新評測

## 🔵 原文依據 · Blue (quotes)

> 「language models hallucinate because the training and evaluation procedures reward guessing over acknowledging uncertainty」

> 「Hallucinations need not be mysterious -- they originate simply as errors in binary classification」

> 「if incorrect statements cannot be distinguished from facts, then hallucinations in pretrained language models will arise through natural statistical pressures」

> 「language models are optimized to be good test-takers, and guessing when uncertain improves test performance」

> 「modifying the scoring of existing benchmarks that are misaligned but dominate leaderboards, rather than introducing additional hallucination evaluations」

## 🟠 我的想法 · Takeaway

- 核心洞見：幻覺非神秘現象，而是激勵設計缺陷在訓練與評估兩層同時作用的結果
- Emma 研究連結：LLM judge 評估若同樣獎勵猜測，faithfulness 判定會系統性高估
- 研究缺口接點：RAGTruth WARN 類（事實正確但脈絡外）正是「猜測通過閘門」的具體表現
- 升級方向：評估設計要顯式獎勵「我不確定」回應，judge-pilot calibration 需納入此原則
