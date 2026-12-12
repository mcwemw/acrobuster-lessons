---
date: 2026-12-05
tag: AI 工程
title: Vibe Coding 的沉默失效 — 能跑≠正確
title_en: Is Vibe Coding the Future? Silent Failure Rate in LLM-Generated Code
source: Uddin 2026 · arXiv:2504.10460 · arXiv non-CC
img: 2026-12-05_vibe-coding-silent-failure.png
mindmap: 2026-12-05_vibe-coding-silent-failure_mindmap.png
zotero: 37MHNUDF
---

## 核心問題 · Question

LLM 生成的程式碼能跑 ≠ 正確？「跑過」與「答對」之間有多大的沉默失效缺口？

## 🔴 背景與痛點 · Red

- Uddin, S M Jamil (2026)，arXiv:2504.10460
- 痛點：程式碼 ~85% 可執行，但 ~45% 有 Silent Failure（邏輯錯卻不報錯）
- 研究方法：persona-driven prompt dataset (n=150)，三個模型（Claude 3.5 Haiku / GPT-4o-Mini / Gemini 2.5 Flash），450 個 vibe-coded Python scripts
- 授權：arXiv non-CC（導讀/教育用途可引述，不可商用重製）

## 🟡 概念 · Yellow

- vibe coding：自然語言→程式，不看語法只看能跑
- Silent Failure Rate：語法正確但數學邏輯錯的比例
- LLM-as-a-Judge 評估管線（bifurcated：dynamic sandboxing + LLM-judge）
- persona-driven prompt：不同正式程度的使用者提示
- → 忠實度 WARN 類比（faithfulness-warn）
- → judge 可靠度風險（llm-judge-calibration）

## 🔵 原文依據 · Blue (quotes)

> 「~85% execution viability … this syntactic reliability actively masked logic deficits」
> 「~45% overall Silent Failure Rate」
> 「GPT-4o-Mini generating mathematically inaccurate outputs in ~56% of its functional code」
> 「less formal prompts drastically increase the AI's propensity to invent missing safety variables」
> 「deterministic AI wrappers and strict governance for cyber-physical deployments」

## 🟠 我的想法 · Takeaway

- 核心洞見：「跑過」≠「答對」—— 能執行的程式碼裡有近半是 silent failure，debug 能力非民主化
- 與 faithfulness WARN 類比：生成物表面合格但內容偏離依據，是系統性盲點而非偶發錯誤
- → LLM-as-Judge 管線設計必須涵蓋邏輯正確性，不能只測能否執行；與我的 judge calibration 研究直接呼應
- → 教育場景（AlgoCoach / OpenMAIC）：學生 vibe coding 的 silent failure 是評量設計的死角
