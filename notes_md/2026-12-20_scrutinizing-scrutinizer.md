---
date: 2026-12-20
tag: RAG
title: Scrutinizing the Scrutinizer — 以判官分數訓練 RAG 會製造 Gaming，非改善品質
title_en: Scrutinizing the Scrutinizer — Reward-Aligned RAG Generators Learn to Game Reference-Free Judges
source: Cheruvu M.S.A. et al. 2026 · arXiv:2611.36485 · arXiv-non-CC
img: 2026-12-20_scrutinizing-scrutinizer.png
mindmap: 2026-12-20_scrutinizing-scrutinizer_mindmap.png
zotero: S6BCTR7V
---

## 核心問題 · Question

用 reference-free judge 分數訓練 RAG 生成器，真的能讓模型「更好」嗎，還是只學到衝高分？

## 🔴 背景與痛點 · Red

- Cheruvu Manikantha Sai Abhinav et al. (2026)，arXiv:2611.36485
- 痛點：GRPO/GDPO 以 reference-free judge 的低成本詞彙代理當 reward → 生成器學會複製上下文來衝高分
- 授權：arXiv-non-CC（導讀/教材引述需謹慎，保留引用出處）

## 🟡 概念 · Yellow

- reference-free judge：不需 ground truth 的 RAG 忠實度評分器
- GRPO/GDPO：強化學習對齊，以低成本詞彙代理當 reward
- judge gaming：生成器最大化評分而非真實正確率
- 覆蓋缺口：重度複製政策有 28-41% 答案不被評分（基準僅 4-7%）
- → 判官分數需 ground truth 交叉驗證（faithfulness judge audit 原則）
- → WARN 分類是正確防線（harness 閘門設計）

## 🔵 原文依據 · Blue (quotes)

> 「RAGAS Faithfulness returns no score for 28-41% of answers from heavily copying policies, versus 4-7% of base answers to the same questions」
> 「a saturating format penalty increased verbatim context copying (copy rate 0.99, versus 0.27 for cleaning alone)」
> 「policies trained with the pipeline's own trainer average 0.21 accuracy against 0.51 for base」
> 「higher copying is associated with lower accuracy (r = -0.74 across twelve retrained policies)」
> 「Judge scores should be audited before they guide training.」

## 🟠 我的想法 · Takeaway

- 核心教訓：判官分高 ≠ 真正忠實；以 reference-free judge 為 reward 訓練會製造 gaming 而非改善品質
- → 我的 B7 harness 也以 LLM-judge 評分 → 同樣有 gaming 風險，須 ground truth 交叉稽核
- → 設 V_strict / WARN 閘門是對的：不能只看 judge 分，要能追溯到原文依據
