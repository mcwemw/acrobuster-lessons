---
date: 2026-12-18
tag: RAG
title: 幻覺嚴重度評估 — 以不合理性×影響力取代二元標籤
title_en: Evaluating Hallucination Severity — implausibility × impact beyond binary labels
source: Ramprasad et al. 2026 · preprint · non-CC academic use
img: 2026-12-18_hallucination-severity-eval_cornell.png
mindmap: 2026-12-18_hallucination-severity-eval_mindmap.png
zotero: J3UQJM8N
---

## 核心問題 · Question

幻覺嚴重度是否能用二元標籤（supported / not supported）捕捉，還是需要更細粒度的框架？

## 🔴 背景與痛點 · Red

- Ramprasad, Mani, Tan, Wallace, Ferracane (2026-12-07)，preprint — Zotero RAG Evaluation (J3UQJM8N)
- 痛點：既有幻覺評估把內容視為二元屬性——「有來源支撐 / 無支撐」；無法區分良性推論與致命歪曲
- 現代 LLM 生成的摘要常含超出字面的推論與蘊含，嚴重程度差異極大
- 授權：preprint（非 CC，學術導讀/教育可用；資料集已公開 HuggingFace，請引原論文）

## 🟡 概念 · Yellow

- 嚴重度框架：二維 — 不合理性(implausibility) × 影響力(impact)
- implausibility：給定來源或常識，該跨越有多不合理？
- impact：若被當真，誤導或造成傷害的潛力有多高？
- 發現①：多數幻覺是可信(plausible)且良性(benign)的 — 不是所有幻覺都有害
- 發現②：嚴重度感知評估改變模型排名 — 優先良性幻覺的模型排名升
- 發現③：LLM 判官偵測片段較弱，但嚴重度評分與人工中度吻合
- 發現④：LLM 更擅長偵測明顯錯誤，對可信但高影響的錯誤偵測力弱
- → WARN = 可信(低不合理性) + 高影響力 → 標準二元閘門漏掉

## 🔵 原文依據 · Blue (quotes)

> 「Prior work … has largely treated hallucinations as binary property」
> 「modern LLMs increasingly generate summaries that go beyond the literal source, including inferences and implicatures that are only partially grounded in it」
> 「The factual severity of such content can vary widely—from benign reasonable inferences to consequential distortions」
> 「many hallucinations are both plausible and benign, indicating that not all hallucinations are harmful」
> 「severity-aware evaluation can lead to different model rankings」
> 「LLMs detect egregious errors more reliably than plausible errors, even when the latter are high-impact」

## 🟠 我的想法 · Takeaway

- 核心洞見：幻覺 ≠ 同等有害；implausibility × impact 二維嚴重度取代二元標籤
- WARN（脈絡外事實，可信但非來源支撐）正是「可信 + 高影響」交叉點的典型例子
- Emma 的 faithfulness gate 升級方向：加入嚴重度感知 rubric，讓 LLM judge 能分辨 WARN vs MISS
- 研究缺口：RAG faithfulness 評測框架尚無正式嚴重度指標；本文提供實驗設計參考
