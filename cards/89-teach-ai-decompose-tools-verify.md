---
id: "89"
slug: teach-ai-decompose-tools-verify
tag: 代理工程
title: 教 AI 做事的方法——不是等模型變聰明，是把事拆對：拆解 ＋ 工具 ＋ 可驗證交辦
title_en: How to Teach AI to Do Things — Not Waiting for a Smarter Model, but Decomposing Right: Breakdown + Tools + Verifiable Handoff
title_short: 教 AI 做事 = 拆解＋工具＋可驗證交辦
summary: 我的觀點：讓 AI 真的「做事」（而不只是聊天），關鍵不是等模型變聰明，是把任務拆對。AI Agent 的四個設計模式——拆解、用工具、反思／重規劃、可驗證交辦——說穿了都在做同一件事：結構化模型的不可靠。聰明的是流程設計，不只是模型。
summary_en: My view：getting AI to actually do things (not just chat) hinges not on waiting for a smarter model, but on decomposing the task right. The agent design patterns — breakdown, tool use, reflection/replanning, verifiable handoff — all do one thing: structure the model's unreliability. The smart part is the process design, not just the model.
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/lesson-89-teach-ai-decompose-tools-verify.png?v=1" alt="ACROBUSTER 學習圖卡：把事拆對。教 AI 做事的四件事——拆解（任務拆成可靠的小步，一次做一件事）、工具（給它 MCP 工具，算術查資料呼叫 API 交給工具）、反思（反思／重規劃，先想一想、出錯能自己修）、驗收（可驗證的交辦，交件要能被檢查，不是「它說做好了」）。設計模式都在結構化不可靠" />
<figcaption>AI Agent 的設計模式都在做同一件事：結構化模型的不可靠。聰明的是流程設計，不只是模型。<span class="en">Agent design patterns all do one thing — structure the model's unreliability. The smart part is the process, not just the model.</span></figcaption>
</figure>

**我的論點**：「教 AI 做事」和「跟 AI 聊天」是兩回事。聊天只要它回得流暢；做事要它可靠地改檔、查資料、呼叫工具、交出能用的結果。很多人以為這要等「更聰明的模型」，我認為方向錯了：**關鍵是把任務拆對。** AI Agent 的四個設計模式，表面上各有名字，骨子裡都在做同一件事——

      <p>
        <strong>拆解（planning）。</strong>把大任務拆成一次只做一件的可靠小步。步驟越小、越明確，模型越不容易崩。<br>
        <strong>用工具（tool use / MCP）。</strong>算術、查資料、呼叫 API 這些模型不擅長或會編的事，交給外部工具做，模型只負責決定「叫哪個、傳什麼」。<br>
        <strong>反思／重規劃（reflection）。</strong>讓它先「想一想」、產出後自我檢查、出錯能重試——把一次猜對改成多步收斂。<br>
        <strong>可驗證的交辦。</strong>交件要能被檢查，不是「它說做好了」就算數。
      </p>

我的解讀：把這四個擺在一起，共同點就浮出來了——**它們都是在「結構化模型的不可靠」**。模型本質上是個會唬爛、會忘、不穩定的零件；agent 設計不是讓零件變完美，是用流程把不可靠框起來。這跟本站 [[79-debug-democratized-not-verification|除錯被民主化、但驗證沒有]]、以及 [[55-four-engineering-mindsets|四大工程思維]]同一條線：聰明的是你怎麼安排流程，不只是模型本身多強。

::: en
**My thesis.** "Teaching AI to do things" and "chatting with AI" are different. Chat just needs fluent replies; doing things needs it to reliably edit files, look things up, call tools, and hand back a usable result. Many assume this waits for "a smarter model" — I think that's the wrong direction: **the key is decomposing the task right.** The four agent design patterns have different names but do one thing underneath. **Breakdown (planning):** split a big task into reliable small steps that do one thing at a time; smaller and more explicit, the less the model breaks. **Tool use (MCP):** arithmetic, lookups, API calls — things the model is bad at or fabricates — go to external tools; the model only decides "which to call, what to pass." **Reflection/replanning:** let it "think first," self-check its output, retry on error — turning one lucky guess into multi-step convergence. **Verifiable handoff:** deliverables must be checkable, not "it said it's done." My reading: put the four together and the common thread surfaces — **they all structure the model's unreliability.** The model is fundamentally a part that fabricates, forgets, and wobbles; agent design doesn't make the part perfect, it frames the unreliability with process. Same line as this site's [[79-debug-democratized-not-verification|debugging got democratized, verification didn't]] and the [[55-four-engineering-mindsets|four engineering mindsets]]: the smart part is how you arrange the process, not just how strong the model is.
:::

## 為什麼重要 · Why it matters

把「教 AI 做事」理解成「拆對 ＋ 框住不可靠」，而不是「等更聰明」，是有方法學支撐的：

      <p>
        <strong>① 讓它「先想一想」真的有效。</strong>Chain-of-Thought（Wei 等 2022）顯示，引導模型逐步推理，在需要多步的任務上大幅提升表現——不是模型變強，是把一步猜改成多步想。<br>
        <strong>② 推理 ＋ 行動要交織。</strong>ReAct（Yao 等 2023）讓模型交替「推理」與「用工具行動」，用外部結果校正下一步——這正是「拆解＋工具」的學術原型。<br>
        <strong>③ 反思要能收斂。</strong>Reflexion（Shinn 等 2023）讓 agent 用語言化的自我回饋反覆改進。但要注意：反思要搭配<strong>外部訊號</strong>才可靠，純自評容易卡在自己的盲點（見本站 [[82-self-refinement-loop-not-self-scoring-gate|自我精煉是迴圈不是自評閘門]]）。
      </p>

一旦把重心放在流程設計，你就不會卡在「等 GPT-下一版」，而會去拆任務、配工具、設檢查點。**教 AI 做事，拆對比模型聰不聰明更關鍵。**

::: en
Reading "teach AI to do things" as "decompose right + frame the unreliability" rather than "wait for smarter" has methodological backing. **① "Think first" actually works.** Chain-of-Thought (Wei et al. 2022) shows that guiding step-by-step reasoning sharply improves multi-step tasks — not a stronger model, but turning one guess into several thoughts. **② Reasoning and acting should interleave.** ReAct (Yao et al. 2023) alternates "reason" and "act with a tool," using external results to correct the next step — the academic prototype of "breakdown + tools." **③ Reflection must converge.** Reflexion (Shinn et al. 2023) has an agent improve via verbalized self-feedback. But note: reflection is reliable only paired with an **external signal**; pure self-evaluation gets stuck in its own blind spots (see this site's [[82-self-refinement-loop-not-self-scoring-gate|self-refine is a loop, not a self-scoring gate]]). Once you put the weight on process design, you stop waiting for "GPT next version" and start decomposing tasks, wiring tools, setting checkpoints. **Teaching AI to do things: decomposing right matters more than how smart the model is.**
:::

::: src
出處 Source：本頁為**作者原創的觀察、論述與解讀**（「教 AI 做事 ≠ 等模型變聰明」、關鍵是把任務拆對、四個設計模式（拆解／工具／反思／可驗證交辦）共同點＝結構化模型的不可靠、聰明在流程設計、反思要搭外部訊號，以及串接本站 [[79-debug-democratized-not-verification|除錯 vs 驗證]]／[[55-four-engineering-mindsets|四大工程思維]]／[[82-self-refinement-loop-not-self-scoring-gate|自我精煉非自評閘門]]，皆為作者觀點），以及這張以 ACROBUSTER 統一風格圖像 Agent 產生的學習圖卡（作者原創）。**引據（課程）**：蔡炎龍「生成式 AI」課 第 08 章〈教 AI 做事的方法〉（Vibe Coding ≠ AI 輔助寫程式、LLM 訓練三階段、CoT、AI Agents 四個設計模式、MCP 與 A2A、RAG 也是一種 agent），作為被解讀的材料。**學術引據**：Wei et al., "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models," *NeurIPS 2022*, arXiv:2201.11903, doi:10.48550/arXiv.2201.11903；Yao et al., "ReAct: Synergizing Reasoning and Acting in Language Models," *ICLR 2023*, arXiv:2210.03629, doi:10.48550/arXiv.2210.03629；Shinn et al., "Reflexion: Language Agents with Verbal Reinforcement Learning," *NeurIPS 2023*, arXiv:2303.11366, doi:10.48550/arXiv.2303.11366（DOI 經 OpenAlex 查核）。
:::

## 一句話帶走 · Takeaway

教 AI 做事（不只是聊天），關鍵不是等模型變聰明，是把任務拆對。拆解、用工具、反思、可驗證交辦——四個設計模式說穿了都在結構化模型的不可靠。模型是會唬爛會忘的零件，agent 不是讓零件完美，是用流程框住它。聰明的是流程設計，不只是模型。

::: en
Teaching AI to do things (not just chat) hinges not on waiting for a smarter model, but on decomposing the task right. Breakdown, tool use, reflection, verifiable handoff — the four design patterns all structure the model's unreliability. The model is a part that fabricates and forgets; an agent doesn't perfect the part, it frames it with process. The smart part is the process design, not just the model.
:::
