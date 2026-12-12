---
date: 2026-12-09
tag: RAG
title: Faithfulness Is Not Free — KV-cache 量化，答對了不等於 RAG 值得信任
title_en: Faithfulness Is Not Free — Auditing KV-Cache Quantization in RAG
source: Asad et al. 2026 · preprint · Zotero KCGC66RA
img: 2026-12-09_faithfulness-not-free-kv-cache.png
mindmap: 2026-12-09_faithfulness-not-free-kv-cache_mindmap.png
zotero: KCGC66RA
---

## 核心問題 · Question

壓縮 KV cache 能省推論成本，但答案「對了」等於 RAG 值得信任嗎？

## 🔴 背景與痛點 · Red

- Asad, Bilal, Ali, Haseeb, Hougen (2026)，preprint
- Zotero RAG Evaluation · key KCGC66RA
- 痛點：KV-cache 量化省儲存成本，但沒人問過「壓縮後 RAG 還忠實嗎？」
- 授權：arXiv preprint（教育導讀引用需標明來源）

## 🟡 概念 · Yellow

- KV-cache 離線預計算（offline pre-encode）
- INT8 量化 ≈ 無損（near-lossless）
- INT4 量化 → 正確率↓ + 忠實度大退化
- faithfulness ≠ accuracy（忠實度 ≠ 正確率）
- faithfulness = 答案本於 retrieved evidence
- → AC≠ROBUST 的技術具象化
- → 獨立 faithfulness gate 的必要性

## 🔵 原文依據 · Blue (quotes)

> 「no prior work asks whether compression damages faithfulness」
> 「Faithfulness and accuracy are not equivalent: a model can produce a correct answer that is no longer supported by the context it was given」
> 「INT4 reduces accuracy and, more critically, even among answers that remain factually correct, over 90% of faithfulness changes are negative」
> 「accuracy metrics are blind to this regression」
> 「Faithfulness must be audited before compressed caches are deployed」

## 🟠 我的想法 · Takeaway

- 想法：這是 AC≠ROBUST 的技術具象化——答對了（AC）≠ 本於檢索證據（ROBUST）
- → INT4 量化是「靜默失效」路徑之一：metrics 綠燈，faithfulness 在暗中退化
- → 對 judge-pilot：評分不能只看 EM/F1，要有獨立 faithfulness gate
- → 噪聲檢索＋多 chunk 讓退化更嚴重——評測環境越貼近 real-world 越難隱藏
