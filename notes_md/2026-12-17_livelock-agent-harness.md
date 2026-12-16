---
date: 2026-12-17
tag: AI 工程
title: Agent Harness 活鎖 — 委派終止判斷讓攻擊者把 agent 困死
title_en: Livelock in the Agent Harness: Delegation-Induced Liveness Failure in LLM Systems
source: Hasan et al. (2026-12-06) · arXiv preprint · Zotero RAG Evaluation (WVE4EITE)
img: 2026-12-17_livelock-agent-harness.png
mindmap: 2026-12-17_livelock-agent-harness_mindmap.png
zotero: WVE4EITE
---

## 核心問題 · Question

Harness 把終止判斷外包給外部 channel，攻擊者能把閾值卡住讓 agent 陷入無限驗證迴圈嗎？

## 🔴 背景與痛點 · Red

- Hasan et al. (2026-12-06)，arXiv preprint，Zotero RAG Evaluation WVE4EITE
- 痛點：harness 外包終止判斷給外部 channel，攻擊者不需 model 存取，只控一個 schema 合法端點就能讓 agent 預算耗盡
- 授權：arXiv preprint — 導讀/教材可引用，請核原始授權後再商用

## 🟡 概念 · Yellow

- 委派誘發活鎖（delegation-induced livelock）
- AILD：Adversarial-Induced Liveness Degradation 指標
- 四參數策略模型量化攻擊效果
- controller 執行強度 = 主要預測子
- D-MTD：旋換 channel + 擾動 threshold + 停滯即停
- → harness-confounded：harness 設計是 R4 實驗的結構性盲點
- → 終止條件外包 = 可攻擊邊界

## 🔵 原文依據 · Blue (quotes)

> 「an outsider who controls a single schema-valid endpoint can hold that threshold just out of reach, trapping the agent in a verification loop that exhausts its budget」
> 「Unlike prompt injection, no model access is required. Unlike inference-time cost attacks, the target is termination itself, not token overhead on a run that still finishes」
> 「Adversarial delegation raises pooled liveness failure from 4.60% to 41.79%」
> 「Controller enforcement is the dominant predictor; risk framing is a secondary amplifier」
> 「D-MTD reduces AILD to 0.0% at enforced regimes for all four evaluated models」
> 「liveness must be a primary design objective of the agent harness, not a property left to the model」

## 🟠 我的想法 · Takeaway

- 想法：終止條件是 harness 的安全邊界，不能外包到不可信 channel — 與 R4 harness-confounded concern 完全對應
- → D-MTD 旋換 delegation channel 策略可類比評估：定期旋換 judge/metrics 防 metric gaming
- → AILD 指標框架可借鑑：單獨量化「harness 設計缺陷誘發的失效率」而非混入模型能力
