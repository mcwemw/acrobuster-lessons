---
date: 2026-12-02
tag: 代理工程
title: Why Do Multi-Agent LLM Systems Fail? — MAST 失敗分類框架
title_en: Why Do Multi-Agent LLM Systems Fail? — MAST taxonomy for MAS failure modes
source: Cemri et al. 2025 · arXiv:2503.13657 · arXiv preprint
img: 2026-12-02_mas-failure-mast.png
mindmap: 2026-12-02_mas-failure-mast_mindmap.png
zotero: DJCC97BG
---

## 核心問題 · Question

多代理 LLM 系統（MAS）在 benchmark 增益有限，失敗根因是什麼？有無系統性分類框架？

## 🔴 背景與痛點 · Red

- Cemri, Pan, Yang et al. (2025)，arXiv:2503.13657
- 痛點：MAS 在熱門 benchmark 上的增益往往有限，但失敗模式不明、缺乏分類語言
- 授權：arXiv preprint，無 CC 授權，導讀用途可引用

## 🟡 概念 · Yellow

- MAST taxonomy：14 種失敗模式，三大類
- ① system design issues（系統設計缺陷）
- ② inter-agent misalignment（代理間對齊失效）
- ③ task verification（任務驗證失敗）
- MAST-Data：1,600+ 標注軌跡，7 個 MAS 框架
- inter-annotator kappa = 0.88（高一致性，分類可信）
- → 外迴圈驗證層（Harness loop）對應③任務驗證失敗
- → Maker/Checker 紀律 = 解③的直接工具

## 🔵 原文依據 · Blue (quotes)

> 「performance gains on popular benchmarks are often minimal」
> 「MAST-Data … 1600+ annotated traces … 7 popular MAS frameworks」
> 「14 unique modes, clustered into 3 categories: (i) system design issues, (ii) inter-agent misalignment, (iii) task verification」
> 「inter-annotator agreement (kappa = 0.88)」
> 「LLM-as-a-Judge pipeline with high agreement with human annotations」
> 「improvement headrooms from better MAS design」

## 🟠 我的想法 · Takeaway

- 想法：MAST 三大類恰好對應 Harness 設計的三層——orchestration design（①）/ agent interface contract（②）/ verification gate（③）
- → MAST 14 模式可當 agent harness test-case checklist，task verification 失敗 = Gate B 閘門設計不足
- → LLM-judge 驗 MAS trace 是 Maker/Checker 外迴圈的具體應用場景，直接強化 faithfulness 閘門
