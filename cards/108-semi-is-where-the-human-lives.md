---
id: "108"
slug: semi-is-where-the-human-lives
tag: 代理工程
title: "semi- 這個前綴藏了什麼：被自動化的是產出，不是判斷"
title_en: "What the 'semi-' Prefix Hides: What Got Automated Is Production, Not Judgment"
title_short: semi- 藏了什麼
summary: 我的主張:當一套多代理系統被稱為「半自主(semi-autonomous)科學發現」,真正值得讀的不是「它能自己做研究了」,而是那個 semi 前綴圈住的、仍然屬於人的部分。拆開來看,讓這種系統能用的從來不是「買了更強更貴的模型」,而是一整套工程:分工(不同角色各司其職)、提示即任務規格(由領域專家寫)、用重複取樣對沖隨機性(同資料跑多條獨立路徑取共識)、用容器固定環境保證可重現、最後由人驗證結果是否可信。這恰好是我一貫講的四個工程思維——Prompt／Context／Harness／Loop——在真實科研裡的對照。把專門元件換成更強的通用模型,產出照樣跑得出來,但引用虛構率飆到四成多:能力提升了,可靠流程沒有。
summary_en: "My claim: when a multi-agent system is called 'semi-autonomous scientific discovery,' what's worth reading isn't 'it can do research by itself' but the part the 'semi-' prefix fences off as still human. Unpack it: what makes such a system usable was never 'bought a stronger, pricier model' but an entire engineering scaffold — division of labor (roles each doing their job), prompt-as-task-spec (written by domain experts), hedging randomness by repeated sampling (run many independent paths on the same data and take the consensus), fixing the environment with containers for reproducibility, and finally a human verifying whether the result is trustworthy. This maps exactly onto the four engineering mindsets I keep teaching — Prompt／Context／Harness／Loop — in real research. Swap the specialist component for a stronger general model and the output still runs, but the fabricated-citation rate jumps past forty percent: capability went up, a reliable process did not."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/108-semi-is-where-the-human-lives.png?v=1" alt="圖卡：semi- 前綴藏了什麼。半自主多代理科研系統=不是一個超級 AI,而是一套工程對照四個工程思維:Prompt(提示即任務規格,由領域專家寫)、Context(分工各司其職+備齊文獻脈絡)、Harness(容器固定環境保證可重現)、Loop(同資料跑多條獨立路徑取共識對沖隨機性)。底部:把專門檢索元件換成更強通用模型,產出照跑,但引用 44.5% 虛構——能力提升,可靠流程沒有。結論:semi- 圈住的就是人:定義問題、領域判斷、設限制、驗證可信" />
<figcaption>「semi-」不是謙虛的修辭，是精確的分界：被自動化的是耗時的產出，留給人的是定義問題、設限制、與驗證結果是否可信。<span class="en">"semi-" isn't modest rhetoric but a precise boundary: what got automated is time-consuming production; what's left to humans is defining the question, setting constraints, and verifying trust.</span></figcaption>
</figure>

**我的主張**:當一套多代理系統被稱作「**半自主**(semi-autonomous)科學發現」,新聞點看起來是「AI 能自己做研究了」;但真正值得讀的,是那個 **semi** 前綴圈住的、仍然屬於人的部分。把它拆開,你會發現:讓這種系統**能用於研究**的,從來不是「買了一個更強更貴的模型」,而是一整套工程設計。

而這套設計,恰好對得上我一直在講的**四個工程思維**:

| 工程思維 | 在這種系統裡長什麼樣 |
|---|---|
| **Prompt** | 提示不是咒語,是**任務規格**——交代目標、可用資料、不可違反的條件、成功判準;而且**由領域專家寫**,不是隨便誰 |
| **Context** | 不是一個全能大腦,而是**分工**:檢索、深度回顧、資料分析各由專門角色負責,各自備齊它那段需要的脈絡 |
| **Harness** | 把分析放進**容器固定環境**,換台機器也跑得出同結果——可重現不是口號,是基礎設施 |
| **Loop** | 模型有隨機性,同資料同提示每次走的路不完全一樣 → **一次跑多條獨立路徑,再取彼此一致的結論**,用重複取樣對沖隨機 |

**最關鍵的一個反證**:有人想「那我乾脆直接用最強的通用模型不就好了?」——把系統裡專門做檢索的元件換成一個更強的通用模型,它**照樣跑得出**完整的實驗方案;但人工逐筆核對發現,其中 **44.5% 的引用文獻是虛構的**。能力(跑得出東西)提升了,**可靠的流程**沒有。這兩件事是分開的。

::: en
**My claim.** When a multi-agent system is called "**semi**-autonomous scientific discovery," the headline reads "AI can do research by itself" — but what's worth reading is the part the **semi-** prefix fences off as still human. Unpack it and you find: what makes such a system *usable for research* was never "bought a stronger, pricier model" but an entire engineering design. And that design maps exactly onto the **four engineering mindsets** I keep teaching. **Prompt** — the prompt isn't an incantation but a *task spec*: goal, available data, inviolable constraints, success criteria — and *written by domain experts*, not just anyone. **Context** — not one omniscient brain but a *division of labor*: retrieval, deep review, data analysis each handled by a specialist role, each supplied the context its slice needs. **Harness** — put analysis in a *container-fixed environment* so another machine reproduces the result; reproducibility isn't a slogan but infrastructure. **Loop** — models are stochastic, the same data and prompt take different paths each run → *run many independent paths at once and take the consensus*, hedging randomness by repeated sampling. The key counter-example: someone thinks "why not just use the strongest general model?" — replace the specialist retriever with a stronger general model and it *still produces* full assay proposals, yet manual checking found **44.5% of cited references fabricated**. Capability (producing output) went up; a *reliable process* did not. These are two different things.
:::

::: src
出處 Source：四工程思維(Prompt／Context／Harness／Loop)× 半自主系統的對照表為作者原創框架對照,四思維為作者一貫主張。觸發引據:「semi-autonomous」、分工角色、提示由領域專家寫、多路徑取共識、容器化、44.5% 虛構引用等事實,來自 NYCU 圖書館〈AI 都能自己做研究了，為什麼我的論文還是得自己做〉(2026-12-08 閱覽,© NYCU 圖書館;轉述 Ghareeb et al., 2025, Robin, arXiv:2505.13400,2026 刊 Nature)。本卡以四思維重新組織該案例,非沿用原文結構。
:::

## 為什麼重要 · Why it matters

因為它把一個很貴的誤解拆掉:**「要讓 AI 做好研究 = 買更強的 AI」**。這個案例證明相反——真正承載研究可用性的,是 Prompt／Context／Harness／Loop 這套**流程**,不是模型本身的強度。模型強度決定「跑不跑得出來」(這是 [[accepted-is-not-robust|AC]]);流程設計決定「跑出來可不可信」(這是 [[accepted-is-not-robust|ROBUST]])。換更強的模型只買到前者,後者得自己造。

**semi- 到底圈住了什麼(人沒有離場的部分):**

> - **定義研究問題** — 要問什麼、往哪走(呼應 [[frame-the-question-yourself|問題界定不可外包]])。
> - **領域判斷** — 候選方案哪個合理、哪個是幻覺,只有懂的人看得出。
> - **設方法與限制** — 不可違反的條件寫進 prompt,是人的事。
> - **驗證結果是否可信** — 逐筆核對引用、看 8 條路徑是否收斂,是人按下的最後一關。

那篇正式發表的論文有 14 位作者,從系統開發、實驗執行到資料驗證、撰寫全程參與——**不是站在旁邊看 AI 表演**。所以結論不是「AI 還不能取代人」這種安慰話,而是更精確的一句:**研究者的角色位移了**——從「親手做每一步」移到「定義、設限、與驗證」。會用這四個工程思維去搭流程的人,才能真正把 semi- 的那一半自動化**收進口袋**;不會的人,買再強的模型也只是在更快地產生 44.5% 的虛構。

::: en
Because it dismantles an expensive misconception: **"making AI do good research = buy stronger AI."** This case proves the opposite — what carries research usability is the Prompt／Context／Harness／Loop *process*, not raw model strength. Model strength decides "does it run" (that's [[accepted-is-not-robust|AC]]); process design decides "is what ran trustworthy" ([[accepted-is-not-robust|ROBUST]]). A stronger model buys only the former; the latter you build. What does "semi-" fence off — the part where humans didn't leave? **Defining the research question** — what to ask, where to go (echoing [[frame-the-question-yourself|framing isn't outsourceable]]). **Domain judgment** — which candidate is sound, which is a hallucination; only someone who knows can tell. **Setting method and constraints** — inviolable conditions written into the prompt are a human's job. **Verifying trust** — checking each citation, seeing whether the 8 paths converge, is the final gate a human presses. The published paper had 14 authors, involved end-to-end from system build through experiment to data verification and writing — *not watching AI perform*. So the conclusion isn't the comforting "AI can't replace people yet" but the sharper: **the researcher's role shifted** — from "doing every step by hand" to "defining, constraining, verifying." Those who use these four mindsets to build the process can actually *pocket* the automated half of semi-; those who don't will, with any model however strong, merely generate that 44.5% of fabrication faster.
:::

::: src
出處 Source：「模型強度=AC／流程設計=ROBUST」的對應、「semi- 圈住什麼」清單與「角色位移」論述為作者原創;承接既有卡 [[accepted-is-not-robust]]、[[frame-the-question-yourself]]、[[context-engineering]]、[[ai-loop-discipline]]。14 位作者、8 條路徑等事實同上引 NYCU 圖書館文（© NYCU 圖書館，轉述 Ghareeb et al. 2025）。
:::

## 一句話帶走 · Takeaway

**semi- 不是謙虛,是精確的分界線:被自動化的是耗時的「產出」,留給人的是「定義問題、設限制、驗證可信」。** 讓多代理科研能用的從來不是更強更貴的模型,而是 Prompt(規格)／Context(分工)／Harness(可重現)／Loop(多路徑取共識)這套工程——這正是模型強度買不到的 ROBUST。換強模型只會更快產生四成多的虛構引用;會搭這四個思維,才真正把自動化那一半收進口袋。

::: en
**"semi-" isn't modesty but a precise boundary: what got automated is time-consuming production; what's left to humans is defining the question, setting constraints, verifying trust.** What makes multi-agent research usable was never a stronger, pricier model but the engineering — Prompt (spec)／Context (division of labor)／Harness (reproducibility)／Loop (multi-path consensus) — precisely the ROBUST that model strength can't buy. A stronger model only produces the 40-plus-percent fabrication faster; building these four mindsets is what actually pockets the automated half.
:::
