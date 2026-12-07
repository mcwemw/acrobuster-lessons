---
id: "86"
slug: memory-is-rereading
tag: 模型原理
title: AI 怎麼記得前面說過什麼？——「記得」是錯覺，注意力每一步把整個視窗重讀一遍
title_en: How Does AI Remember What Was Said? — "Remembering" Is an Illusion; Attention Re-reads the Whole Window Every Step
title_short: 記得 = 重讀，模型沒有記憶只有視窗
summary: 我的觀點：問「AI 怎麼記得前面」其實問錯了方向。它沒有在「記得」——注意力機制讓模型每生成一個字，就把整個脈絡視窗重新讀一遍。沒有隱藏狀態、沒有長期記憶，視窗滿了舊的就被擠掉。所以「讓 AI 記得」不是模型能力問題，是 context 工程問題：要它記得什麼，就把什麼放進脈絡。
summary_en: My view：asking "how does AI remember earlier text" points the wrong way. It isn't remembering — attention re-reads the entire context window every time it generates a token. No hidden state, no long-term memory; when the window fills, the old gets pushed out. So "making AI remember" isn't a model-capability problem, it's a context-engineering one: whatever you want it to remember, put it in the context.
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/lesson-86-memory-is-rereading.png?v=1" alt="ACROBUSTER 學習圖卡：記得=重讀。RNN 把過去壓進一個 hidden state（會忘）；注意力每步重讀整個視窗（沒有隱藏狀態、沒有長期記憶）；視窗滿了就擠掉舊的、長脈絡會迷失在中間；所以「記得」是 context 工程，要 AI 記得就把它放進脈絡" />
<figcaption>模型沒有記憶，只有一個會被重讀的視窗——要它記得什麼，就把什麼放進脈絡。<span class="en">The model has no memory, only a window it re-reads — whatever you want it to remember, put it in the context.</span></figcaption>
</figure>

**我的論點**：「AI 怎麼記得前面說過什麼？」這個問題預設了它有「記憶」。我認為更準的說法是：**它根本沒在記得，它每一步都把整個視窗重讀一遍。** 把演進攤開看就清楚了：

      <p>
        <strong>舊思路 RNN。</strong>早期用遞歸：把過去壓進一個會往下傳的 hidden state。問題是壓縮會失真，走太遠就忘。<br>
        <strong>真相：注意力。</strong>Transformer 的 self-attention 讓模型在生成每個字時，對<strong>整個視窗</strong>重新計算一次「要注意誰」。它不是把過去存起來，而是每一步把過去全部再看一次——沒有隱藏狀態、沒有持久記憶。<br>
        <strong>代價。</strong>視窗有上限，滿了舊的就被擠掉；而且就算塞得進去，資訊放在中段還容易被「迷失在中間」。<br>
        <strong>所以。</strong>「記得」是 context 工程：要 AI 記得什麼，就得把什麼放進它每一步都會重讀的那個視窗。
      </p>

我的解讀：這正是本站 [[83-next-token-context|脈絡是唯一操控面]]的另一面——既然模型每步都重讀脈絡、而且只有脈絡，那「記憶」就不是等更大的模型，而是 [[02-context-engineering|context 工程]]：你放什麼進視窗、放在哪、佔多少，決定它「記得」什麼。這也是為什麼 [[09-llm-control-surface|控制面]]永遠是脈絡。

::: en
**My thesis.** "How does AI remember what was said?" presupposes it has memory. I'd put it more precisely: **it isn't remembering at all — it re-reads the entire window every step.** Lay out the evolution and it's clear. **Old idea, RNN:** recurrence compressed the past into a hidden state passed forward; compression distorts, so it forgets over distance. **The truth: attention.** A Transformer's self-attention, for each token it generates, recomputes over the *whole window* what to attend to. It doesn't store the past — it re-reads all of it every step. No hidden state, no persistent memory. **The cost:** the window is bounded; when it fills, the old is pushed out, and even what fits can get "lost in the middle." **So:** "remembering" is context engineering — whatever you want it to remember must sit in the window it re-reads each step. My reading: this is the flip side of this site's [[83-next-token-context|context as the only control surface]] — since the model re-reads the context every step and has only the context, "memory" isn't about a bigger model but about [[02-context-engineering|context engineering]]: what you put in the window, where, and how much, decides what it "remembers." It's why the [[09-llm-control-surface|control surface]] is always the context.
:::

## 為什麼重要 · Why it matters

把「記得＝重讀」當成機制，而不是比喻，會改變你的工程決策：

      <p>
        <strong>① 架構上，注意力就是「每步重算」。</strong>2017 年的 <em>Attention Is All You Need</em> 用 self-attention 取代遞歸——每個位置直接對全序列算關聯，不再靠一條往下傳的狀態線。這也是為什麼它能平行訓練、也為什麼它沒有 RNN 那種「狀態」。<br>
        <strong>② 長脈絡 ≠ 記得更牢。</strong>就算視窗夠長，模型用長脈絡的方式並不均勻：放在開頭和結尾的資訊被用得好，放中段的常被忽略（「迷失在中間」）。所以「全部塞進去」不是答案，擺位才是。<br>
        <strong>③ 結論：記憶是你設計的，不是模型給的。</strong>要跨回合記得，就把摘要／關鍵事實寫回脈絡（或外部記憶再檢索回來）；要它專注，就別讓視窗被雜訊灌滿。
      </p>

一旦接受「它每步都重讀、而且只有視窗」，你就不會再等「更會記得的模型」，而會去設計脈絡。**握住視窗的人，決定 AI 記得什麼。**

::: en
Treating "remember = re-read" as mechanism, not metaphor, changes your engineering calls. **① Architecturally, attention is "recompute every step."** The 2017 *Attention Is All You Need* replaced recurrence with self-attention — every position relates directly to the whole sequence, not through a forwarded state line; that's why it parallelizes, and why it has no RNN-style "state." **② A long context ≠ remembering better.** Even with a long window, models use it unevenly: information at the start and end is used well, the middle is often ignored ("lost in the middle"). So "stuff it all in" isn't the answer — placement is. **③ Conclusion: memory is something you design, not something the model gives.** To remember across turns, write summaries/key facts back into the context (or into external memory and retrieve them); to keep it focused, don't let the window fill with noise. Once you accept "it re-reads every step and has only the window," you stop waiting for a model that "remembers better" and start designing the context. **Whoever holds the window decides what the AI remembers.**
:::

::: src
出處 Source：本頁為**作者原創的觀察、論述與解讀**（「記得＝重讀」、模型沒有狀態／長期記憶只有被重讀的視窗、「讓 AI 記得」是 context 工程而非模型能力、長脈絡不等於記得更牢、擺位重於塞入，以及串接本站 [[83-next-token-context|脈絡是唯一操控面]]／[[02-context-engineering|context 工程]]／[[09-llm-control-surface|控制面]]，皆為作者觀點），以及這張以 ACROBUSTER 統一風格圖像 Agent 產生的學習圖卡（作者原創）。**引據（課程）**：蔡炎龍「生成式 AI」課 第 05 章〈AI 怎麼記得前面說過什麼？〉（RNN 遞歸層 → QKV 注意力 → self-attention / multi-head → position encoding → ResNet / LayerNorm），作為被解讀的材料。**學術引據**：Vaswani et al., "Attention Is All You Need," *NeurIPS 2017*, arXiv:1706.03762, doi:10.48550/arXiv.1706.03762；Liu et al., "Lost in the Middle: How Language Models Use Long Contexts," *TACL 2024*, arXiv:2307.03172, doi:10.48550/arXiv.2307.03172（DOI 經 OpenAlex 查核）。
:::

## 一句話帶走 · Takeaway

AI 不是「記得」前面，是每生成一個字就把整個視窗重讀一遍——沒有隱藏狀態、沒有長期記憶。視窗滿了舊的被擠掉，放中段的還會「迷失在中間」。所以要 AI 記得什麼，不是等更大的模型，是把它放進脈絡、擺在對的位置。記憶是你設計的 context，不是模型的本事。

::: en
AI doesn't "remember" earlier text — it re-reads the whole window each time it generates a token, with no hidden state and no long-term memory. When the window fills, the old is pushed out, and the middle gets "lost in the middle." So making AI remember something isn't about a bigger model — it's about putting it in the context, in the right place. Memory is context you design, not a model's innate power.
:::
