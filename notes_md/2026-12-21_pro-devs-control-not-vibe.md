---
date: 2026-12-21
tag: AI 工程
title: Pro Devs Don't Vibe, They Control — 經驗者的 Agent 控制策略
title_en: Professional Software Developers Don't Vibe, They Control — AI Agent Use for Coding in 2025
source: Huang et al. 2025 · arXiv preprint · arXiv-non-CC
img: 2026-12-21_pro-devs-control-not-vibe.png
mindmap: 2026-12-21_pro-devs-control-not-vibe_mindmap.png
zotero: ACSM884V
---

## 核心問題 · Question

有經驗的工程師如何透過「控制」而非「vibe」有效使用 AI Agent？感知到 AI 風險是否等於能夠驗證和修復？

## 🔴 背景與痛點 · Red

- Huang, Ruanqianqian et al. (2025-12-16)，arXiv preprint
- 痛點：AI agents 降低軟體生產門檻，但感知風險 ≠ 能力驗證（perception-action gap）
- vibe coding「部分民主化」：開放生產、無法同步分配驗證能力
- 授權：arXiv preprint，metadata 未列 CC；導讀僅引 abstract 字句

## 🟡 概念 · Yellow

- vibe coding：只憑執行結果評估、缺深層驗證的程式生成方式
- perception-action gap：感知 AI 生成風險 ≠ 能力驗證/修復
- 有經驗者：保留軟體 design 主體、以 expertise 控制 agent 行為
- 動機分歧：非開發者→可及性、新手→學習、專業者→生產力
- 品質保證實踐與驗證能力皆隨經驗增長
- → 受控 vibe 工程契約（vibe-coding-controlled-contract）
- → 驗證先於接受（x-driven-verification-discipline）

## 🔵 原文依據 · Blue (quotes)

> "experienced developers value agents as a productivity boost, they retain their agency in software design and implementation out of insistence on fundamental software quality attributes"

> "employing strategies for controlling agent behavior leveraging their expertise"

> "a perception--action gap: a general awareness of risks … broadly distributed, but the capacity to evaluate, debug, and verify remains experience-dependent"

> "vibe coding is partially democratising as it broadens access to software creation without equally distributing the expertise to evaluate it"

## 🟠 我的想法 · Takeaway

- 核心教訓：AI agents 開放軟體生產但無法同步分配驗證能力→非對稱民主化
- → Emma 的 harness/delivery-verifier/Maker-Checker 是「有經驗者控制策略」的具現化
- → judge-pilot 研究意義：為沒有 expertise 的使用者提供系統性驗證基礎設施
