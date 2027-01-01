---
id: "91"
slug: decompose-into-verification-gates
tag: 代理工程
title: 把工作拆成 AI 能做的流程——拆流程的核心是驗證閘門，「做完了」不是 AI 說了算
title_en: Decomposing Work into AI-Doable Flows — The Core of Decomposition Is the Verification Gate; "It's Done" Isn't the AI's Call
title_short: 拆流程 = 拆出驗證點，自評不是閘門
summary: 我的觀點：把工作拆成 AI 能做的流程，重點不是把步驟切小，是在流程裡拆出「驗證點」。「做完了」不是 AI 自己說了算——審查要獨立（開新對話、只給成品和來源），每個主張要能追回出處，過不了閘門就退回對應那一關。自己改自己，不能當閘門。
summary_en: My view：decomposing work into AI-doable flows isn't about cutting steps smaller — it's about carving out "verification points" in the flow. "It's done" isn't the AI's own call — review must be independent (a fresh conversation, given only the deliverable and sources), every claim traceable to a source, and failing a gate sends you back to the matching step. Self-editing-self can't be the gate.
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/lesson-91-decompose-into-verification-gates.png?v=1" alt="ACROBUSTER 學習圖卡：拆流程=驗證閘門。四關——做（交辦→產出成品，一次一件寫成規格）、審（獨立審查，開新對話只給成品＋來源）、查（檢查出處，每個主張能追回來源才算數）、迴（修→再交 Loop，過不了閘門就退回哪一關）。「做完了」不是 AI 自己說了算；自評不能當閘門" />
<figcaption>拆流程不是拆步驟，是拆出「驗證點」；審查要獨立——自評不是閘門。<span class="en">Decomposing a flow isn't splitting steps, it's carving out verification points; review must be independent — self-evaluation is not a gate.</span></figcaption>
</figure>

**我的論點**：「把工作拆成 AI 能做的流程」最常見的理解是「把大任務切成一步一步」。切步驟當然要做，但我認為那不是重點——**重點是在流程裡拆出「驗證點」**。因為 AI 會流暢地交出「看起來做好了」的東西，而「看起來」和「真的對」是兩回事。所以一條可用的流程至少有四關：

      <p>
        <strong>做。</strong>交辦 → 產出成品。一次只做一件、把需求寫成規格，讓產出有明確的驗收對象。<br>
        <strong>審（獨立）。</strong>審查要跟生產<strong>切開</strong>：開一個新的對話，只給它成品和來源，不給它生產時的上下文和立場——否則它只會替自己的結論背書。<br>
        <strong>查出處。</strong>每個主張都要能追回它依據的來源，追不回的就當不成立。<br>
        <strong>迴（Loop）。</strong>修 → 再交；過不了哪一關，就退回對應的那一步重做，而不是整包砍掉重來。
      </p>

我的解讀：拆流程的價值，不在「步驟多細」，在「哪裡設閘門」。而最關鍵的設計原則是——**自己改自己，不能當閘門**。模型自評自己的產出，會卡在同一個盲點裡（它看不出自己哪裡錯，才會那樣寫）。這正是本站 [[82-self-refinement-loop-not-self-scoring-gate|自我精煉是迴圈、不是自評閘門]]的主張：自我精煉可以當「改進的迴圈」，但決定「過不過」的閘門必須有獨立、外部的訊號。

::: en
**My thesis.** "Decomposing work into AI-doable flows" is usually read as "cut the big task into steps." Cutting steps is fine, but I think it misses the point — **the point is carving out "verification points" in the flow.** Because AI fluently hands back things that "look done," and "looks" vs "is actually right" are two different things. So a usable flow has at least four gates. **Do:** hand off → produce a deliverable; one thing at a time, requirements written as a spec, so the output has a clear acceptance target. **Review (independent):** review must be **cut off** from production — open a fresh conversation, give it only the deliverable and sources, not the production context and stance, or it will just endorse its own conclusion. **Check sources:** every claim must trace to the source it rests on; what can't be traced doesn't stand. **Loop:** fix → re-submit; whichever gate it fails, go back to the matching step, not nuke the whole thing. My reading: the value of decomposition isn't "how fine the steps are," it's "where you place gates." And the key design principle is — **self-editing-self can't be the gate.** A model grading its own output gets stuck in the same blind spot (it couldn't see the error, which is why it wrote it that way). This is this site's [[82-self-refinement-loop-not-self-scoring-gate|self-refine is a loop, not a self-scoring gate]]: self-refinement can be an "improvement loop," but the gate that decides "pass/fail" needs an independent, external signal.
:::

## 為什麼重要 · Why it matters

把驗證閘門當成流程的主角，而不是收尾的裝飾，是因為沒有外部閘門的流程，錯誤會一路流到成品：

      <p>
        <strong>① 自我精煉有效，但要有外部訊號才收斂。</strong>Self-Refine（Madaan 等 2023）顯示模型能靠自我回饋反覆改進——但那是「改進」，不是「判定通過」。沒有外部標準，它可能愈改愈順口、卻沒愈改愈對。<br>
        <strong>② 把審查和生產分開，是為了破除「替自己背書」。</strong>生產時的上下文會讓模型傾向維護自己的結論；開新對話、只給成品和來源，等於換一雙沒有立場的眼睛。<br>
        <strong>③ 可追溯 = 可驗收。</strong>「每個主張能不能追回來源」是最硬、最不靠感覺的閘門；它把「我覺得不錯」換成「這句話出自這裡」。
      </p>

一旦把流程設計成「每一段都有閘門、而閘門是獨立的」，AI 的產出就從「它說做好了」變成「它過了可驗證的關」。**拆流程不是拆步驟，是拆出『誰來驗、怎麼驗』。**

::: en
Making the verification gate the lead of the flow, not closing decoration, matters because a flow without external gates lets errors run straight into the deliverable. **① Self-refinement works, but converges only with an external signal.** Self-Refine (Madaan et al. 2023) shows a model improving via self-feedback — but that's "improvement," not "pass/fail judgment." Without an external standard, it may get smoother without getting more correct. **② Separating review from production breaks "self-endorsement."** Production context biases the model toward defending its own conclusion; a fresh conversation given only the deliverable and sources is a pair of eyes with no stake. **③ Traceable = acceptable.** "Can each claim be traced to a source" is the hardest, least vibe-based gate; it swaps "I think it's fine" for "this sentence comes from here." Once you design the flow so every segment has a gate and the gate is independent, AI's output goes from "it said it's done" to "it passed a verifiable gate." **Decomposing a flow isn't splitting steps — it's carving out who verifies and how.**
:::

::: src
出處 Source：本頁為**作者原創的觀察、論述與解讀**（「拆流程的核心是驗證閘門」、「做完了」不是 AI 說了算、審查要與生產切開（開新對話只給成品＋來源）、可追溯＝可驗收、「自己改自己不能當閘門」、過不了就退回對應關，以及串接本站 [[82-self-refinement-loop-not-self-scoring-gate|自我精煉非自評閘門]]，皆為作者觀點，呼應作者「Maker／Checker、決定性閘門、不可自評」的一貫紀律），以及這張以 ACROBUSTER 統一風格圖像 Agent 產生的學習圖卡（作者原創）。**引據（課程）**：蔡炎龍「生成式 AI」課 第 10 章〈把你的工作拆成 AI 能做的流程〉（Graph 與 Loop、Coding Agent、「AI 審查要開新對話只給成品和來源」、HTML→截圖→檢查出處→修、「做完了不是 AI 說了算」、lint），作為被解讀的材料。**學術引據**：Madaan et al., "Self-Refine: Iterative Refinement with Self-Feedback," *NeurIPS 2023*, arXiv:2303.17651, doi:10.48550/arXiv.2303.17651；Shinn et al., "Reflexion: Language Agents with Verbal Reinforcement Learning," *NeurIPS 2023*, arXiv:2303.11366, doi:10.48550/arXiv.2303.11366（DOI 經 OpenAlex 查核）。
:::

## 一句話帶走 · Takeaway

把工作拆成 AI 能做的流程，核心不是把步驟切小，是在流程裡拆出驗證點。「做完了」不是 AI 自己說了算：審查要獨立（開新對話、只給成品和來源），每個主張要能追回出處，過不了閘門就退回對應那一關。最硬的原則——自己改自己，不能當閘門。自我精煉是改進的迴圈，判定通過要靠外部訊號。

::: en
Decomposing work into AI-doable flows isn't about cutting steps smaller — it's about carving out verification points. "It's done" isn't the AI's own call: review must be independent (a fresh conversation, only the deliverable and sources), every claim traceable to a source, and failing a gate sends you back to the matching step. The hardest principle — self-editing-self can't be the gate. Self-refinement is an improvement loop; the pass/fail call needs an external signal.
:::
