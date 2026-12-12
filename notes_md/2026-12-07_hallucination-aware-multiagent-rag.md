---
date: 2026-12-07
tag: RAG
title: 幻覺感知多代理 RAG — 注意力頭信號 × PPO 忠實度訓練
title_en: Hallucination-Aware Multi-Agent RAG via Internal Attention Rewards
source: Jia et al. 2026 · arXiv preprint · arXiv non-CC
img: 2026-12-07_hallucination-aware-multiagent-rag.png
mindmap: 2026-12-07_hallucination-aware-multiagent-rag_mindmap.png
zotero: B4HG3B4H
---

## 核心問題 · Question

多代理 RAG 只靠 EM/F1 任務獎勵——能同時兼顧忠實度嗎？注意力頭信號可當幻覺偵測器嗎？

## 🔴 背景與痛點 · Red

- Jia, Chang, Wu, Giurcăneanu, Lu, Zhang (2026)，arXiv preprint (Oct 2026)
- 痛點：多代理 RAG 系統共用 EM/F1 任務獎勵，量的是「答案重疊」而非「有無依據」
- 授權：arXiv non-CC（導讀/教育用途可引述，不可商用重製）

## 🟡 概念 · Yellow

- multi-agent RAG：三角色 LoRA (query planner / evidence selector / answer generator)
- internal hallucination-risk signal：生成器注意力頭範數計算的內部信號
- cooperative PPO：共享凍結主幹，加入忠實度風險的協同強化學習
- TruthfulQA-calibrated critic：訓練一次即凍結的輕量評判器
- 評測資料集：RAGTruth · HotpotQA · 2WikiMultiHopQA
- → faithfulness-warn：忠實度偏離 = 答對但無依據
- → RAGTruth = judge-pilot 核心資料集（與本文評測直接重疊）

## 🔵 原文依據 · Blue (quotes)

> 「RAG grounds language models in retrieved evidence, but its outputs often contain claims unsupported by that evidence」
> 「optimize all agents under a shared task reward such as EM or F1, which measures answer overlap rather than faithfulness to evidence」
> 「combines the task reward with an internal hallucination-risk signal computed from the generator's attention-head norms」
> 「A lightweight critic is trained once on TruthfulQA truthful/false pairs and then kept frozen」
> 「TruthfulQA-calibrated signal provides useful reward shaping that transfers across RAG tasks」

## 🟠 我的想法 · Takeaway

- 核心洞見：任務獎勵（答對/錯）≠ 忠實度獎勵（有無依據）——兩者訓練信號必須分開
- → judge-pilot 呼應：WARN（事實真但不在脈絡）= 「答對但不忠實」的具體案例，本文的框架正是試圖訓練模型避免這類偏差
- → RAGTruth 是本文三個評測集之一，與我的 judge-pilot 研究直接重疊——方法論可互引
- → 注意力頭的內部幻覺信號 vs 外部 LLM-judge：兩者互補性值得在後續研究中探索
