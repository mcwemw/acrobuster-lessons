---
date: 2026-12-06
tag: AI 工程
title: 確定性 AST — LLM 程式碼幻覺的靜態偵測與自動修正
title_en: Detecting and Correcting Hallucinations in LLM-Generated Code via Deterministic AST Analysis
source: Khati et al. 2026 · arXiv preprint · arXiv non-CC
img: 2026-12-06_ast-kch-hallucination.png
mindmap: 2026-12-06_ast-kch-hallucination_mindmap.png
zotero: 5SRQ337V
---

## 核心問題 · Question

LLM 生成的程式碼幻覺（KCH）能用確定性 AST 靜態分析可靠偵測＋自動修正嗎？

## 🔴 背景與痛點 · Red

- Khati, Rodriguez-Cardenas, Pantzer, Poshyvanyk (2026)，arXiv preprint
- 痛點：KCH（非存在 API 參數等語意錯誤）逃過 linter 造成 runtime 失敗；現有 LLM-in-the-loop 修法不穩定
- 研究設計：200 Python snippets 人工標注資料集，post-processing framework（非執行路徑）
- 授權：arXiv non-CC（導讀/教育用途可引述，不可商用重製）

## 🟡 概念 · Yellow

- KCH：Knowledge Conflicting Hallucination（知識衝突幻覺）——非存在 API 參數等語意錯誤
- AST：Abstract Syntax Tree，靜態剖析生成程式碼
- KB：Knowledge Base（library introspection 動態建構）
- deterministic rules：確定性規則修正（vs 機率型 LLM-in-the-loop 修法）
- 100% precision / 87.6% recall / 0.934 F1
- 77.0% 幻覺自動修正成功率
- → 確定性閘門原則（deterministic-gate）
- → KCH = 語意層 WARN 失效類比（faithfulness-warn）

## 🔵 原文依據 · Blue (quotes)

> 「KCHs, subtle, semantic errors, such as non-existent API parameters, that evade linters and cause runtime failures」
> 「a post-processing framework that parses generated code into an Abstract Syntax Tree (AST)」
> 「validates it against a dynamically-generated Knowledge Base (KB) built via library introspection」
> 「detected KCHs with 100% precision and 87.6% recall (0.934 F1-score)」
> 「successfully auto-corrected 77.0% of all identified hallucinations」
> 「deterministic post-processing … viable and reliable alternative to probabilistic repair, offering a clear path toward trustworthy code generation」

## 🟠 我的想法 · Takeaway

- 核心洞見：「確定性 > 機率型修法」——程式碼幻覺靠 AST 靜態規則修，不靠 LLM 修 LLM
- 呼應 Maker/Checker 紀律：checker 必須是獨立非機率的驗證路徑，不能自評
- → RAG 忠實度延伸：KCH = API 語意層的 WARN；值得問 RAG 是否有同構的「事實衝突幻覺」
- → AlgoCoach / OpenMAIC：AST 前驗偵測學生程式碼 KCH，可降低 LLM-judge 負擔，提升評測可信度
