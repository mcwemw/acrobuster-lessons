---
date: 2026-12-13
tag: RAG
title: CHyD — 用硬解碼約束保證 RAG 引用逐字忠實
title_en: CHyD — Guaranteeing Faithful Verbatim Evidence Extraction in Speculative RAG
source: Signé et al. 2026 · arXiv · arXiv standard
img: 2026-12-13_chyd-faithful-verbatim.png
mindmap: 2026-12-13_chyd-faithful-verbatim_mindmap.png
zotero: NR4J62TW
---

## 核心問題 · Question

RAG 系統能保證引用的原文「一字不差」嗎？還是引用本身也會幻覺？

## 🔴 背景與痛點 · Red

- Signé, Boughanem, Moreno, Belkacem (2026-09)，arXiv — Zotero RAG Evaluation (NR4J62TW)
- 痛點：現有 RAG/hybrid 方法頻繁產生與來源文件不符的「引用幻覺」
- 技術域風險：aircraft maintenance 等安全關鍵場景，引用必須與文件一字不差
- 授權：arXiv 標準條款（非 CC，學術導讀可用，請引原論文）

## 🟡 概念 · Yellow

- speculative decoding 推測解碼（加速推理技術）
- CHyD = Constrained Hybrid Decoding 約束混合解碼
- hard decoding constraint 硬性解碼約束
- verbatim extraction 逐字抽取
- faithfulness ≠ accuracy 忠實度 ≠ 答案正確性
- extraction mode 抽取模式 / abstractive mode 生成模式
- → 重要區分：accuracy 對了但 faithfulness 未必（答對不代表引用來自文件）

## 🔵 原文依據 · Blue (quotes)

> 「existing hybrid methods frequently hallucinate quoted spans, with exact extraction accuracy dropping below 40% in technical domains」

> 「CHyD repurposes this [speculative decoding] architecture to ensure faithful verbatim evidence extraction when the extraction mode is correctly triggered」

> 「hard decoding constraints that restrict generation to continuous spans present in the retrieved documents」

> 「our approach achieves near-perfect extraction faithfulness regardless of the model used」

> 「enforcing hard constraints introduces a trade-off with fluency-oriented metrics」

## 🟠 我的想法 · Takeaway

- 核心洞察：RAG 的「引用」與「答案正確」是兩回事——答對不代表真從文件裡抄的
- → 與我的 WARN 類別直接呼應：系統生成的內容可能準確但並非來自檢索證據
- → CHyD 用硬約束把「引用時一定逐字抽取」當成不可違背的 invariant
- → 安全關鍵域（飛機維修/醫療）= 完美 faithfulness 比流暢度更重要的場景
- → 研究方向：我的 faithfulness judge 是軟判斷；CHyD 提供硬保證作為對照基線
