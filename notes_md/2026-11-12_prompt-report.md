---
date: 2026-11-12
tag: 提示工程
title: The Prompt Report — prompt 技術的系統性 survey
title_en: The Prompt Report — a systematic survey of prompt engineering
source: Schulhoff et al. 2024 · arXiv:2406.06608 · CC-BY-4.0
img: 2026-11-12_prompt-report.png
mindmap: 2026-11-12_prompt-report_mindmap.png
figures: [2026-11-12_prompt-report_tax_blue.png|文字 Prompt 技術 6 家族(實列 55;論文宣稱 58), 2026-11-12_prompt-report_tax_green.png|Prompt 術語 5 群(實列 34;論文宣稱 33), 2026-11-12_prompt-report_tax_orange.png|其他模態/跨語言(實列 29;論文宣稱 40)]
zotero: 436TJJKP
---

## 核心問題 · Question

什麼算「有效的 prompt」？術語那麼亂，有沒有一套統一的技術地圖？

## 🔴 背景與痛點 · Red

- Schulhoff et al. (2024)，arXiv:2406.06608 — 至今最全面的 prompt engineering survey
- 痛點：prompt engineering 術語衝突、本體破碎，缺共識
- 授權：CC-BY-4.0（可商用重製，導讀／教材可用）

## 🟡 概念 · Yellow

- taxonomy：58 種 prompting 技術
- vocabulary：33 個術語
- 40 種其他模態技術
- meta-analysis（prefix-prompting）
- → 收窄「意圖↔輸出落差」的工具箱（本站卡 03）
- → 四大工程思維的 Prompt 層（本站卡 02）

## 🔵 原文依據 · Blue (quotes)

> 「a taxonomy of 58 LLM prompting techniques」
> 「a detailed vocabulary of 33 vocabulary terms」
> 「40 techniques for other modalities」
> 「best practices and guidelines … for SOTA LLMs (e.g. ChatGPT)」
> 「a meta-analysis of the entire literature on natural language prefix-prompting」
> 定位：most comprehensive survey on prompt engineering to date

## 🟠 我的想法 · Takeaway

- 想法：把 prompt 從「試錯字串」整理成「有結構的技術分類」——正好是收窄意圖↔輸出落差的工具箱
- → 挑幾個 technique（CoT／self-consistency／APE）對照我 AlgoCoach 的提示設計
- → 可當 ACROBUSTER 站 lesson 06 素材（prompt 技術地圖，用自己的話重述）
