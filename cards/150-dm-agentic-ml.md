---
id: "150"
slug: dm-agentic-ml
tag: 資料探勘
title: "資料探勘・Agentic ML——不是『一次把答案生出來』，而是『觀察→規劃→用工具→驗證→修正』的迴圈，而真正的槓桿是 harness 不是更大的模型"
title_en: "Data Mining · Agentic ML — Not 'Generate the Answer Once' but an Observe→Plan→Use-Tools→Verify→Correct Loop, Where the Real Lever Is the Harness, Not a Bigger Model"
title_short: 資料探勘・Agentic ML
summary: 我的統整觀點：前面每一張（從迴歸到 LLM 到歸因）談的都是「一個模型、一次前向傳遞、生出一個輸出」。但 agentic ML 換了一個單位——它不是一次生成，而是一個**迴圈**：觀察現況→規劃下一步→呼叫工具（查資料、跑程式、搜尋）→看結果→自我修正→再來一輪。這帶來一個很多人沒算清楚的風險：**錯誤會沿著步數複利**。我會用可以手算的例子示範：就算每一步都有 90% 可靠，5 步串起來的成功率只剩 0.9⁵＝0.59、10 步掉到 0.35——步數越多、越容易中途崩掉。解法不是換更聰明的模型，而是在**每一步加一道驗證閘門＋重試**：若閘門能攔下錯誤並重試一次，每步有效可靠度從 0.9 升到 0.99，5 步成功率就從 0.59 回到 0.95。這正是我一貫主張的四大工程思維（Prompt→Context→Harness→Loop）與 Maker/Checker 紀律的數字版：**真正把 agent 變可靠的，是 harness（工具＋驗證閘門＋迴圈），不是更大的模型。**
summary_en: "My unifying view: every prior card (regression through LLMs through attribution) was about 'one model, one forward pass, one output.' Agentic ML changes the unit — it's not a single generation but a loop: observe the state → plan the next step → call tools (query data, run code, search) → read the result → self-correct → iterate. This brings a risk many don't count: error compounds with the number of steps. I show with a hand-computable example: even at 90% per-step reliability, 5 chained steps succeed only 0.9⁵=0.59, and 10 steps drop to 0.35 — more steps, more likely to collapse midway. The fix isn't a smarter model but a verification gate + retry at each step: if the gate catches a failure and retries once, effective per-step reliability rises from 0.9 to 0.99, and 5-step success recovers from 0.59 to 0.95. This is the numeric version of the four engineering mindsets I argue for (Prompt→Context→Harness→Loop) and Maker/Checker discipline: what actually makes an agent reliable is the harness (tools + verification gate + loop), not a bigger model."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 680 320" width="100%" role="img" aria-label="單次生成vs agent迴圈。左:一次前向傳遞輸入到輸出,錯了就錯了。右:觀察→規劃→用工具→看結果→驗證閘門,過關才下一步、不過關就重試,是一個迴圈。底部:真正的槓桿是harness(工具+驗證閘門+迴圈),不是更大的模型。">
<rect x="0" y="0" width="680" height="320" rx="16" fill="#0F1535"/>
<text x="340" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">一次生成 vs agent 迴圈</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="11">
<!-- single shot -->
<rect x="24" y="52" width="300" height="118" rx="10" fill="#2A1618" stroke="#E74238" stroke-width="2"/>
<text x="174" y="76" text-anchor="middle" fill="#E74238" font-size="13" font-weight="700">單次生成（single shot）</text>
<rect x="44" y="92" width="76" height="34" rx="6" fill="#122A44" stroke="#8892b0"/>
<text x="82" y="114" text-anchor="middle" fill="#C8D0E8" font-size="11">輸入</text>
<line x1="124" y1="109" x2="224" y2="109" stroke="#8892b0" stroke-width="2" marker-end="url(#ar)"/>
<rect x="228" y="92" width="76" height="34" rx="6" fill="#122A44" stroke="#8892b0"/>
<text x="266" y="114" text-anchor="middle" fill="#C8D0E8" font-size="11">輸出</text>
<text x="174" y="152" text-anchor="middle" fill="#C8D0E8" font-size="10">一次前向傳遞，錯了就錯了</text>
<!-- agent loop -->
<rect x="356" y="52" width="300" height="118" rx="10" fill="#10261A" stroke="#34C759" stroke-width="2"/>
<text x="506" y="74" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">agent 迴圈（loop）</text>
<text x="376" y="98" fill="#C8D0E8" font-size="10.5">觀察 → 規劃 → 用工具 → 看結果</text>
<text x="376" y="120" fill="#F2C14E" font-size="10.5">→ 驗證閘門：過關才下一步</text>
<text x="376" y="142" fill="#E74238" font-size="10.5">↺ 不過關 → 重試 / 換方法</text>
<text x="506" y="162" text-anchor="middle" fill="#8892b0" font-size="10">是一個迴圈，不是一條直線</text>
</g>
<rect x="60" y="188" width="560" height="52" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="340" y="210" text-anchor="middle" fill="#1E88E5" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">真正的槓桿：harness ＝ 工具 ＋ 驗證閘門 ＋ 迴圈</text>
<text x="340" y="229" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">讓 agent 可靠的是這套骨架，不是換更大的模型</text>
<text x="340" y="264" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">四大工程思維：Prompt → Context → Harness → Loop</text>
<text x="340" y="288" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10.5">提示 → 給對脈絡 → 搭骨架（工具/閘門） → 內外迴圈自我修正與沉澱</text>
<defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#8892b0"/></marker></defs>
</svg>
<figcaption><strong>Agentic ML</strong> 換了運算的單位：不是「輸入→一次前向傳遞→輸出」，而是一個<strong>迴圈</strong>——觀察現況、規劃下一步、呼叫工具（查資料／跑程式／搜尋）、看結果、通過**驗證閘門**才往下走、不過關就重試或換方法。關鍵洞察在藍框與底部：真正讓 agent 可靠的是 <strong>harness（工具＋驗證閘門＋迴圈）</strong>這套骨架，不是換更大的模型——對應四大工程思維 <strong>Prompt → Context → Harness → Loop</strong>。<span class="en">Agentic ML changes the unit of computation: not "input → one forward pass → output" but a loop — observe the state, plan the next step, call tools (query data / run code / search), read the result, pass a verification gate before proceeding, retry or change tack if it fails. The key insight (blue box and bottom): what makes an agent reliable is the harness (tools + verification gate + loop), not a bigger model — matching the four engineering mindsets Prompt → Context → Harness → Loop.</span></figcaption>
</figure>

**Agentic ML 在做什麼（一行定義）**：把「解一個任務」從單次生成，變成一個「觀察→規劃→行動（工具）→驗證→修正」的多步迴圈。幾個關鍵零件——

| 零件 | 做什麼 | 對應四大思維 |
|---|---|---|
| 規劃 planner | 決定下一步做什麼、用哪個工具 | Context（給對脈絡才規劃得準） |
| 工具 tools | 查資料庫、跑程式、搜尋、呼叫 API | Harness（擴充模型做不到的事） |
| 驗證閘門 verifier | 每步檢查對不對，不過關不放行 | Harness（Maker/Checker） |
| 迴圈 loop | 錯了重試、跨任務沉澱 SOP | Loop（內迴圈修正、外迴圈累積） |

> 我的統整：前面每一張卡都在談「一個模型、一次前向傳遞、一個輸出」——[[dm-regression]] 擬一條線、[[dm-bert-llm]] 生一段話。Agentic ML 把單位整個換掉：它是一個**迴圈**，模型在裡面規劃、呼叫工具、看結果、自我修正。這很好，但帶來一個很多人沒算清楚的代價：**錯誤會沿著步數複利**——每一步就算有 90% 對，串起來也會越走越容易崩（下面用數字示範）。這就是為什麼我一直主張：**真正把 agent 變可靠的不是更聰明的模型，是 harness**——把工具、**驗證閘門**、迴圈搭成骨架，讓每一步的錯誤在當場被攔下、重試或換方法。這正是我整套四大工程思維（Prompt→Context→Harness→Loop）和 Maker/Checker 紀律要處理的事：[[dm-interpretability]] 和 [[dm-data-attribution]] 教你「解釋／歸因要能驗證」，agentic ML 則是把「驗證」做成**每一步的閘門**。模型會自信胡說（[[dm-bert-llm]]），所以 agent 的每一步都不能只信它說「我做完了」，要有獨立的 checker 去證明——這跟我做交付、做研究的決定性閘門是同一件事。

::: en
**What agentic ML does (one line):** turn "solving a task" from a single generation into a multi-step loop of observe → plan → act (tools) → verify → correct. Key parts: a planner (decides the next step and which tool — Context mindset, you plan well only with the right context); tools (query a database, run code, search, call APIs — Harness, extending what the model alone can't do); a verifier (checks each step, no pass no proceed — Harness, Maker/Checker); a loop (retry on failure, distill SOPs across tasks — Loop, inner loop corrects, outer loop accumulates). My synthesis: every prior card was "one model, one forward pass, one output" — [[dm-regression]] fits a line, [[dm-bert-llm]] generates a passage. Agentic ML swaps the whole unit: a loop in which the model plans, calls tools, reads results, self-corrects. Good, but with a cost many don't count: error compounds with the number of steps — even at 90% per step, chaining gets ever more likely to collapse (numbers below). That's why I keep arguing: what makes an agent reliable isn't a smarter model but the harness — building tools, a verification gate, and a loop into a skeleton so each step's error is caught on the spot, retried, or rerouted. Exactly what my four engineering mindsets (Prompt→Context→Harness→Loop) and Maker/Checker discipline address: [[dm-interpretability]] and [[dm-data-attribution]] teach "explanation/attribution must be verifiable"; agentic ML makes verification a gate at every step. The model confidently makes things up ([[dm-bert-llm]]), so each agent step can't just trust "I'm done" — it needs an independent checker to prove it, the same deterministic gate I use for delivery and research.
:::

::: src
出處 Source：顏安孜，NYCU《資料探勘》機器學習應用／LLM 相關單元（課程影片／講義，作為學習引據）。ReAct（推理＋行動交錯）見 Yao et al. (ICLR 2023)；自我修正 Reflexion 見 Shinn et al. (NeurIPS 2023)；工具使用 Toolformer 見 Schick et al. (NeurIPS 2023)。「四大工程思維（Prompt→Context→Harness→Loop）、錯誤沿步數複利、harness 才是槓桿、每步驗證閘門」為作者長期主張的論述軸，呼應站內 [[four-engineering-mindsets]]、[[x-driven-verification-discipline]]、[[delivery-verification-gate]]。Course material cited as reference only; the framing is the author's.
:::

---

## 為什麼重要 · Why it matters

**實際演練——錯誤沿步數複利，驗證閘門把它救回來（可手算）**。假設 agent 每一步都有 **90% 可靠**（10% 會出錯）。一個任務要**依序走 5 步**才完成，中間任何一步錯了就整個失敗。問：這個 agent 的成功率是多少？

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 330" width="100%" role="img" aria-label="錯誤複利。每步90可靠,5步naive成功率0.9^5=0.59,10步0.9^10=0.35,越多步越容易崩。加驗證閘門+重試:每步失敗變0.1x0.1=0.01,有效可靠度0.99,5步0.99^5=0.95救回來。不是換更大模型,是harness。三劍客:IKARI守每步驗證閘門、5A10規劃下一步選工具、Manten執行工具呼叫。">
<rect x="0" y="0" width="700" height="330" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">每步 90% 可靠，串起來會發生什麼事</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="11">
<!-- naive -->
<rect x="24" y="48" width="320" height="150" rx="10" fill="#2A1618" stroke="#E74238" stroke-width="2"/>
<text x="184" y="72" text-anchor="middle" fill="#E74238" font-size="13" font-weight="700">naive：每步直接做、不驗證</text>
<text x="42" y="98" fill="#F5F7FC">5 步成功率 = 0.9⁵ = 0.59</text>
<text x="42" y="124" fill="#F5F7FC">10 步成功率 = 0.9¹⁰ = 0.35</text>
<!-- bars -->
<rect x="42" y="140" width="177" height="14" rx="3" fill="#3a2226"/><rect x="42" y="140" width="104" height="14" rx="3" fill="#E74238"/><text x="228" y="151" fill="#C8D0E8" font-size="10">0.59</text>
<rect x="42" y="162" width="177" height="14" rx="3" fill="#3a2226"/><rect x="42" y="162" width="62" height="14" rx="3" fill="#E74238"/><text x="228" y="173" fill="#C8D0E8" font-size="10">0.35</text>
<text x="42" y="191" fill="#C8D0E8" font-size="10">步數越多 → 越容易中途崩掉</text>
<!-- gated -->
<rect x="356" y="48" width="320" height="150" rx="10" fill="#10261A" stroke="#34C759" stroke-width="2"/>
<text x="516" y="72" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">加驗證閘門 ＋ 重試一次</text>
<text x="374" y="98" fill="#C8D0E8" font-size="10.5">每步失敗 = 原本錯 且 重試也錯</text>
<text x="374" y="118" fill="#F5F7FC">= 0.1 × 0.1 = 0.01 → 有效可靠 0.99</text>
<text x="374" y="144" fill="#F5F7FC">5 步成功率 = 0.99⁵ = 0.95</text>
<rect x="374" y="158" width="177" height="14" rx="3" fill="#153a24"/><rect x="374" y="158" width="168" height="14" rx="3" fill="#34C759"/><text x="560" y="169" fill="#C8D0E8" font-size="10">0.95</text>
<text x="374" y="191" fill="#34C759" font-size="10.5" font-weight="700">0.59 → 0.95：harness 救回來</text>
</g>
<text x="350" y="224" text-anchor="middle" fill="#F2C14E" font-size="12.5" font-weight="700">同一個模型（每步還是 90%）→ 差別全在有沒有「每步驗證閘門」</text>
<image href="../assets/acro-5a10.png" x="34" y="244" width="48" height="48"/>
<text x="26" y="290" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">5A10：規劃下一步·選工具</text>
<image href="../assets/acro-manten.png" x="300" y="244" width="50" height="48"/>
<text x="296" y="290" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">Manten：執行工具呼叫</text>
<image href="../assets/acro-ikari.png" x="560" y="244" width="44" height="48"/>
<text x="540" y="290" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">IKARI：守每步驗證閘門</text>
</svg>
<figcaption>↑ 每步 <strong>90% 可靠</strong>的 agent。<strong>naive（不驗證）</strong>：5 步成功率 ＝ 0.9⁵ ＝ <strong>0.59</strong>、10 步 ＝ 0.9¹⁰ ＝ <strong>0.35</strong>——步數一多就越容易中途崩，這是「錯誤沿步數複利」。<strong>加驗證閘門＋重試一次</strong>：某步真的失敗 ＝「原本錯」且「重試也錯」＝ 0.1×0.1 ＝ 0.01，於是每步有效可靠度升到 <strong>0.99</strong>，5 步成功率 ＝ 0.99⁵ ＝ <strong>0.95</strong>。<strong>模型完全沒換（每步還是 90%），成功率卻從 0.59 跳到 0.95——差別全在有沒有「每步驗證閘門」這道 harness。</strong> 這就是為什麼我說槓桿在 harness、不在模型大小。每個數字都能自己驗。<span class="en">An agent at 90% per-step reliability. Naive (no verification): 5-step success = 0.9⁵ = 0.59, 10-step = 0.9¹⁰ = 0.35 — more steps, more likely to collapse midway; that's error compounding with steps. With a verification gate + one retry: a step truly fails only if "original wrong" AND "retry wrong" = 0.1×0.1 = 0.01, so effective per-step reliability rises to 0.99, and 5-step success = 0.99⁵ = 0.95. The model is unchanged (still 90% per step), yet success jumps from 0.59 to 0.95 — the whole difference is the per-step verification gate, a piece of harness. That's why I say the lever is the harness, not model size. Every number checks out.</span></figcaption>
</figure>

> **這個例子能教你三件事**：①**多步 agent 的風險是『複利』，不是『相加』**——每步 90% 聽起來很高，但 0.9⁵＝0.59、0.9¹⁰＝0.35，步數越多越危險；只看單步準確率會嚴重高估整體可靠度。這和 [[dm-transformer]] 的殘差「每層梯度 ×1 才不會指數衰減」是同一個直覺：**連乘會放大微小的缺陷。** ②**驗證閘門是槓桿最大的地方**——同一個模型，光是在每步加一道「檢查＋重試」，有效可靠度 0.9→0.99、整體 0.59→0.95；這就是 Maker/Checker 紀律的數字版，也是我做交付、做研究時堅持**決定性閘門、不可自評**的原因（呼應 [[delivery-verification-gate]]、[[x-driven-verification-discipline]]）。③**別把『更大的模型』當唯一解**——它會把單步從 0.9 推到 0.95，但 harness 直接把每步推到 0.99，而且可稽核、可重現、不綁特定模型；這正是四大工程思維（[[four-engineering-mindsets]]）把 **Harness／Loop** 放在 Prompt／Context 之後當更高槓桿的原因。回收整條線：模型本身會算、會生成、會自信胡說，而 agentic ML 把它放進一個**會自我修正的迴圈**裡——但迴圈要可靠，靠的不是中間那個模型更聰明，是**外面那層 harness 幫它每一步都驗過**。這也是我這整個研究方向（可信、可問責的 AI）落到工程上的樣子：**不是讓模型更強，是讓它的每一步都被證明過。**

::: en
**Three lessons from this example:** (1) The risk of a multi-step agent is compounding, not addition — 90% per step sounds high, but 0.9⁵=0.59 and 0.9¹⁰=0.35; more steps, more danger, and looking only at single-step accuracy badly overestimates overall reliability. Same intuition as [[dm-transformer]]'s residual "per-layer gradient ×1 avoids exponential decay": repeated multiplication amplifies tiny flaws. (2) The verification gate is where the leverage is — same model, just adding a "check + retry" per step lifts effective reliability 0.9→0.99 and overall 0.59→0.95; the numeric version of Maker/Checker discipline and why I insist on a deterministic gate with no self-grading for delivery and research (echoing [[delivery-verification-gate]], [[x-driven-verification-discipline]]). (3) Don't treat "a bigger model" as the only fix — it might push single-step 0.9→0.95, but the harness pushes each step to 0.99 directly, while being auditable, reproducible, and model-agnostic; exactly why the four engineering mindsets ([[four-engineering-mindsets]]) place Harness/Loop after Prompt/Context as higher leverage. Recapping the line: the model itself computes, generates, and confidently makes things up, and agentic ML puts it inside a self-correcting loop — but the loop is reliable not because the inner model is smarter but because the outer harness verifies each step. This is what my whole research direction (trustworthy, accountable AI) looks like in engineering: not making the model stronger, but making every step it takes proven.
:::

::: src
出處 Source：worked example（每步可靠 0.9、5 步 0.9⁵=0.59、10 步 0.9¹⁰=0.35、重試後每步失敗 0.1×0.1=0.01→0.99、0.99⁵=0.95）為作者自建，可逐一驗算。ReAct 見 Yao et al. (2023)；Reflexion 見 Shinn et al. (2023)；Toolformer 見 Schick et al. (2023)；課程單元（顏安孜《資料探勘》）為學習引據。All reliabilities and the compounded success rates are author-constructed and verifiable.
:::

---

## 一句話帶走 · One line to take away

**Agentic ML 不是『一次把答案生出來』，是『觀察→規劃→用工具→驗證→修正』的迴圈；它的最大風險是錯誤沿步數複利（每步 90% → 5 步只剩 0.9⁵=0.59、10 步 0.35），而救它的不是更大的模型、是 harness——在每步加一道驗證閘門＋重試，有效可靠度 0.9→0.99、5 步成功率回到 0.95；這就是四大工程思維（Prompt→Context→Harness→Loop）與 Maker/Checker 的數字版：讓 agent 可靠的是『每一步都被證明過』，不是模型更聰明。**

::: en
**Agentic ML isn't 'generate the answer once' but an observe→plan→use-tools→verify→correct loop; its biggest risk is error compounding with steps (90% per step → 5 steps only 0.9⁵=0.59, 10 steps 0.35), and what saves it isn't a bigger model but the harness — add a verification gate + retry per step, effective reliability 0.9→0.99, 5-step success back to 0.95; the numeric version of the four engineering mindsets (Prompt→Context→Harness→Loop) and Maker/Checker: what makes an agent reliable is 'every step proven', not a smarter model.**
:::
