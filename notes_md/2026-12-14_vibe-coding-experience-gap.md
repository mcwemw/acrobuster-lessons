---
date: 2026-12-14
tag: AI工程
title: Vibe Coding × 經驗落差 — 感知一致、行動分歧
title_en: From Prompting to Verification — How Experience Shapes Vibe Coding Practices
source: Fawzy, Tahir, Blincoe 2026 · arXiv:2505.17093 · arXiv standard
img: 2026-12-14_vibe-coding-experience-gap.png
mindmap: 2026-12-14_vibe-coding-experience-gap_mindmap.png
zotero: E8IZMA65
---

## 核心問題 · Question

vibe coding 在三類使用者(非程式設計者/新手/專業者)之間——動機與 QA 實踐有無差異？是否真的「民主化」了軟體開發？

## 🔴 背景與痛點 · Red

- Fawzy, Tahir, Blincoe (2026-05-23)，arXiv preprint
- 痛點：AI 程式生成工具既有研究多聚焦專業開發者，忽略跨經驗層級的差異
- 方法：162 位 vibe coders 問卷，三組：非程式設計者、新手、專業開發者
- 授權：arXiv preprint（學術導讀可用，引用請引原論文）

## 🟡 概念 · Yellow

- vibe coding：以自然語言提示生成軟體，主要靠「執行結果」評估
- perception-action gap 感知行動落差：風險意識普遍 ≠ 驗證能力普遍
- interaction style 互動策略
- quality assurance (QA) 品質保證實踐
- partially democratising 部分民主化：拓寬接觸面，但未均等化評估專業
- → controlled vibe coding：harness + 驗證閘補行動端缺口

## 🔵 原文依據 · Blue (quotes)

> 「vibe coding, a practice in which users generate software via natural-language prompts, evaluate outputs primarily by execution」
> 「experiences and perceptions of code quality are broadly similar across groups」
> 「motivations, interaction styles, and quality assurance practices diverge with experience」
> 「a perception--action gap: a general awareness of risks … broadly distributed, but the capacity to evaluate, debug, and verify remains experience-dependent」
> 「vibe coding is partially democratising as it broadens access without equally distributing the expertise to evaluate it」

## 🟠 我的想法 · Takeaway

- 核心洞察：感知一致、行動分歧——所有人都知道風險，但只有專業者有能力真正驗證
- → controlled vibe coding 正當性：用 harness + 驗證閘補非專業者的驗證能力缺口
- → 閘門教育意涵：教「驗證怎麼做」比教「不要用 AI」更有槓桿——對 AlgoCoach / EMI 設計成立
- → perception-action gap 可量化：測量不同使用者用 LLM 後的驗證行為差距是可研究方向
