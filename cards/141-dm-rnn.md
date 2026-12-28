---
id: "141"
slug: dm-rnn
tag: 資料探勘
title: "資料探勘・循環神經網路（RNN）——順序即資訊，但它只能把過去壓成一個向量帶著走"
title_en: "Data Mining · Recurrent Neural Networks (RNN) — Order Is Information, but It Can Only Carry the Past Squeezed Into One Vector"
title_short: 資料探勘・RNN
summary: 我的統整觀點：前面幾張（回歸、邏輯迴歸、神經網路）都偷偷假設了一件事——**每筆資料彼此獨立、沒有先後**。但很多資料不是這樣：一句話、一段股價、一串刷卡紀錄，**順序本身就帶著資訊**，把它們打亂意義就變了。RNN 的核心想法很樸素：維持一個**隱藏狀態**（一個固定大小的向量當『記憶』），每讀進一個新元素就用「舊記憶＋新輸入」更新它，一路帶著走。這讓它第一次能分辨「同樣的東西、不同的順序」。但同一個設計也藏著它的天花板：記憶被壓成一個固定向量，而且每更新一步就把舊訊號打一次折——久遠的過去會指數衰減、幾乎被遺忘（梯度消失的另一面）。我會用一個可逐步手算的迷你 RNN 示範：同一組輸入 `{1,0,0}` 和 `{0,0,1}`（總和一樣、只差順序），最後狀態一個是 0.25、一個是 1——證明順序真的是資訊；同時那個 0.25 也正是「三天前吃的海草被打了兩次 0.5 折」的記憶衰減。
summary_en: "My unifying view: the earlier cards (regression, logistic regression, neural nets) quietly assumed each data point is **independent, with no before/after**. But much data isn't: a sentence, a price series, a stream of card swipes — **order itself carries information**, and shuffling them changes the meaning. RNN's core idea is plain: keep a **hidden state** (a fixed-size vector as 'memory'), and each time a new element arrives, update it from 'old memory + new input' and carry it forward. For the first time this lets the model tell apart 'the same things in a different order'. But the same design hides its ceiling: memory is squeezed into one fixed vector, and every update discounts the old signal once — the distant past decays exponentially and is nearly forgotten (the flip side of vanishing gradients). I show it with a hand-computable mini RNN: the same inputs `{1,0,0}` and `{0,0,1}` (same sum, only order differs) end at state 0.25 versus 1 — proving order really is information; and that 0.25 is exactly 'the seaweed eaten three days ago, discounted twice by 0.5' — memory decay."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 680 320" width="100%" role="img" aria-label="RNN 展開：輸入 x1,x2,x3 依序進入,每步用隱藏狀態 h 把過去記憶帶到下一步,h 被反覆更新。對比:前面的模型每筆輸入獨立處理、步與步之間沒有箭頭。RNN 的箭頭就是記憶。缺點:記憶被壓成一個固定向量。">
<rect x="0" y="0" width="680" height="320" rx="16" fill="#0F1535"/>
<text x="340" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="17" font-weight="700">RNN：一個隱藏狀態，把過去一路帶著走</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- three timesteps -->
<g>
<rect x="60" y="150" width="90" height="70" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="105" y="180" text-anchor="middle" fill="#F2C14E" font-size="13" font-weight="700">h₁</text>
<text x="105" y="202" text-anchor="middle" fill="#C8D0E8" font-size="10">記憶</text>
<rect x="280" y="150" width="90" height="70" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="325" y="180" text-anchor="middle" fill="#F2C14E" font-size="13" font-weight="700">h₂</text>
<text x="325" y="202" text-anchor="middle" fill="#C8D0E8" font-size="10">記憶</text>
<rect x="500" y="150" width="90" height="70" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="545" y="180" text-anchor="middle" fill="#F2C14E" font-size="13" font-weight="700">h₃</text>
<text x="545" y="202" text-anchor="middle" fill="#C8D0E8" font-size="10">記憶</text>
</g>
<!-- inputs below -->
<g fill="#1E88E5" font-size="13" font-weight="700">
<circle cx="105" cy="270" r="18" fill="#122A44" stroke="#1E88E5" stroke-width="2"/><text x="105" y="275" text-anchor="middle">x₁</text>
<circle cx="325" cy="270" r="18" fill="#122A44" stroke="#1E88E5" stroke-width="2"/><text x="325" y="275" text-anchor="middle">x₂</text>
<circle cx="545" cy="270" r="18" fill="#122A44" stroke="#1E88E5" stroke-width="2"/><text x="545" y="275" text-anchor="middle">x₃</text>
</g>
<g stroke="#8892b0" stroke-width="2" fill="none"><path d="M105 252 L105 222" marker-end="url(#r1)"/><path d="M325 252 L325 222" marker-end="url(#r1)"/><path d="M545 252 L545 222" marker-end="url(#r1)"/></g>
<!-- memory carry arrows -->
<g stroke="#34C759" stroke-width="3" fill="none"><path d="M150 185 L278 185" marker-end="url(#r2)"/><path d="M370 185 L498 185" marker-end="url(#r2)"/></g>
<text x="214" y="176" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">把記憶帶過去</text>
<text x="434" y="176" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">把記憶帶過去</text>
<defs>
<marker id="r1" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#8892b0"/></marker>
<marker id="r2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#34C759"/></marker>
</defs>
<text x="340" y="80" text-anchor="middle" fill="#F5F7FC" font-size="13" font-weight="700">h_t = f( 舊記憶 h_{t−1} ,  新輸入 x_t )</text>
<text x="340" y="108" text-anchor="middle" fill="#8892b0" font-size="11">綠箭頭＝記憶；前面的模型每筆輸入獨立、步與步之間沒有這條線</text>
<text x="640" y="200" text-anchor="end" fill="#E74238" font-size="10">⚠ 記憶被壓成一個固定向量</text>
</svg>
<figcaption>RNN 把序列一個一個讀進來，維持一個<strong>隱藏狀態 h</strong>當「記憶」：每一步用「舊記憶 h_{t−1} ＋ 新輸入 x_t」算出新的 h，再帶到下一步。那條<strong>綠色箭頭</strong>就是前面所有模型都沒有的東西——它讓「現在」看得到「過去」。但也請記住右下角那行警告：所有過去都被壓進<strong>同一個固定大小的向量</strong>，塞不下太長的歷史。<span class="en">An RNN reads a sequence one element at a time, keeping a hidden state h as "memory": each step computes a new h from "old memory h_{t−1} + new input x_t" and carries it forward. That green arrow is what every earlier model lacked — it lets "now" see "the past". But heed the warning bottom-right: all of the past is squeezed into one fixed-size vector, which can't hold a long history.</span></figcaption>
</figure>

**RNN 在做什麼（一行定義）**：它是「帶了一條回路的神經網路」——同一組權重在每個時間步重複使用，並把上一步的隱藏狀態餵回自己。和前面模型的根本差別——

| | 前面的模型（如 [[dm-neural-network]]） | RNN |
|---|---|---|
| 對順序的假設 | 每筆輸入獨立，打亂也一樣 | 順序帶資訊，打亂意義就變 |
| 怎麼看過去 | 看不到（只看當下這筆） | 用隱藏狀態把過去壓縮帶著走 |
| 代價／弱點 | 無法處理序列 | 記憶是一個固定向量、久遠的會衰減 |

> 我的統整：RNN 常被當成「深度學習處理文字／時間序列的那個」草草帶過。但我想抓住它真正新的那一下——**它是第一個承認「順序是資訊」的積木**。前面每張卡的模型都把資料當成一袋互不相干的點（a bag of points），而語言、股價、感測訊號的意義恰恰藏在先後裡。RNN 的解法樸素到近乎偷懶：弄一個記憶向量、每步更新它。這份樸素既是它的優雅（同一組權重走遍任意長度的序列），也是它的宿命——**整段歷史被壓進一個固定向量，而遞迴更新會讓遠處的訊號指數衰減**（這正是後來 Attention／[[dm-neural-network]] 之上的架構要解的痛點）。訓練仍是 [[dm-gradient-descent]]，只是梯度要沿時間一路倒推（backprop through time），也正是在這條長鏈上梯度會消失。

::: en
**What an RNN does (one line):** it's "a neural network with a loop" — the same weights are reused at every time step, and the previous step's hidden state is fed back in. The fundamental difference from earlier models: they assume each input is independent (shuffling changes nothing) and can't see the past (only the current item); an RNN assumes order carries information and carries the past forward in a hidden state — at the cost that memory is one fixed vector and the distant past decays. My unifying point: RNNs get waved off as "the deep-learning thing for text/time series". I want to catch what's genuinely new — **it's the first building block to admit that order is information**. Every earlier card treated data as a bag of unrelated points, yet the meaning of language, prices and sensor signals lives precisely in the ordering. RNN's fix is almost lazy: keep a memory vector and update it each step. That plainness is both its elegance (one set of weights walks a sequence of any length) and its fate — **the whole history is squeezed into one fixed vector, and recurrent updates make distant signals decay exponentially** (exactly the pain Attention and later architectures atop [[dm-neural-network]] were built to solve). Training is still [[dm-gradient-descent]], only the gradient is pushed back along time (backprop through time) — and it's on that long chain that gradients vanish.
:::

::: src
出處 Source：顏安孜，NYCU《資料探勘》循環神經網路（RNN／序列模型）單元（課程影片／講義，作為學習引據）。RNN、backprop through time、梯度消失與 LSTM/GRU 的教科書處理見 Goodfellow, Bengio & Courville, *Deep Learning*（第 10 章）；梯度消失的原始分析見 Bengio, Simard & Frasconi (1994)。「順序即資訊、但記憶被壓成一個固定向量且會衰減」為作者的論述軸與統整。Course material cited as reference only; the framing is the author's.
:::

---

## 為什麼重要 · Why it matters

**實際演練——同一組輸入、不同順序，終點不一樣（這就是「順序即資訊」）**。蝦家族想追蹤一隻蝦的「精神狀態 h」，它取決於「今天吃了多少海草 x」加上「昨天留下來的精神」。用一個迷你 RNN：`hₜ = 0.5·hₜ₋₁ + xₜ`（記憶衰減率 0.5，起點 h₀=0）。比較兩個「三天共吃 1 份海草」的序列：

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 360" width="100%" role="img" aria-label="兩序列同總和不同順序給不同終態。序列A[1,0,0]:h1=1 h2=0.5 h3=0.25。序列B[0,0,1]:h1=0 h2=0 h3=1。同樣吃1份海草,第一天吃完到第三天只剩0.25(被0.5折兩次),第三天才吃則是1。證明順序即資訊,也證明遠的記憶指數衰減。三劍客:IKARI定隱藏狀態結構與遞迴規則、5A10選記憶衰減率、Manten逐步算遞迴。">
<rect x="0" y="0" width="700" height="360" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">同樣吃 1 份海草，吃的時機不同 → 終態不同</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="12">
<!-- seq A -->
<rect x="20" y="46" width="320" height="150" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="180" y="70" text-anchor="middle" fill="#1E88E5" font-size="13" font-weight="700">序列A：第一天就吃 [1,0,0]</text>
<text x="38" y="98" fill="#F5F7FC">h₁ = 0.5·0 + 1 = 1</text>
<text x="38" y="124" fill="#F5F7FC">h₂ = 0.5·1 + 0 = 0.5</text>
<text x="38" y="150" fill="#F5F7FC">h₃ = 0.5·0.5 + 0 = 0.25</text>
<text x="38" y="180" fill="#1E88E5" font-size="13" font-weight="700">終態 = 0.25（記憶淡了）</text>
<!-- seq B -->
<rect x="360" y="46" width="320" height="150" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="520" y="70" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">序列B：第三天才吃 [0,0,1]</text>
<text x="378" y="98" fill="#F5F7FC">h₁ = 0.5·0 + 0 = 0</text>
<text x="378" y="124" fill="#F5F7FC">h₂ = 0.5·0 + 0 = 0</text>
<text x="378" y="150" fill="#F5F7FC">h₃ = 0.5·0 + 1 = 1</text>
<text x="378" y="180" fill="#34C759" font-size="13" font-weight="700">終態 = 1（記憶還新）</text>
</g>
<!-- decay bar -->
<text x="350" y="224" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">同一份海草，隔越久、對終態貢獻越小（×0.5 每天）</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="10">
<rect x="120" y="238" width="140" height="28" fill="#34C759"/><text x="190" y="257" text-anchor="middle" fill="#0F1535" font-weight="700">今天吃 ×1</text>
<rect x="300" y="238" width="70" height="28" fill="#F2C14E"/><text x="335" y="257" text-anchor="middle" fill="#0F1535" font-weight="700">昨天 ×0.5</text>
<rect x="410" y="238" width="35" height="28" fill="#E74238"/><text x="445" y="257" text-anchor="middle" fill="#F5F7FC">前天 ×0.25</text>
<rect x="470" y="238" width="18" height="28" fill="#6B2420"/><text x="520" y="257" fill="#8892b0">…10 天前 ×0.002（幾乎忘光）</text>
</g>
<image href="../assets/acro-ikari.png" x="20" y="300" width="44" height="50"/>
<text x="150" y="322" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">IKARI：定隱藏狀態結構 · 遞迴規則</text>
<image href="../assets/acro-5a10.png" x="300" y="300" width="48" height="50"/>
<text x="470" y="322" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">5A10：選記憶衰減率（記多久↔穩不穩）</text>
<image href="../assets/acro-manten.png" x="640" y="300" width="50" height="50"/>
<text x="628" y="344" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10" text-anchor="end">Manten：逐步算遞迴 hₜ</text>
</svg>
<figcaption>↑ 兩個序列<strong>吃的海草總量一樣（都 1 份）、只有順序不同</strong>，但終態差很多：第一天就吃（A）到第三天只剩 <strong>0.25</strong>，第三天才吃（B）是 <strong>1</strong>。如果模型像前面幾張那樣把輸入當一袋無序的點（只看總和），這兩個序列會被當成一模一樣——RNN 卻能分辨，**這就是「順序即資訊」**。但同一個機制也暴露了弱點：A 的那份海草每過一天就被乘一次 0.5，三天後只剩 0.25，**十天前的事只剩 0.5⁹≈0.002、幾乎被遺忘**——記憶被壓在一個會指數衰減的狀態裡，這就是 RNN「記不遠」的根。<span class="en">Two sequences eat the same total seaweed (1 serving), differing only in order, yet the final state differs a lot: eaten on day 1 (A) it's down to 0.25 by day 3, eaten on day 3 (B) it's 1. A model that treats inputs as an unordered bag (sum only), like the earlier cards, would see these as identical — the RNN tells them apart: that's "order is information". But the same mechanism exposes the weakness: A's serving is multiplied by 0.5 each day, leaving only 0.25 after three days, and something 10 days ago survives as just 0.5⁹≈0.002 — nearly forgotten. Memory lives in one exponentially-decaying state: that's the root of RNN's "can't remember far".</span></figcaption>
</figure>

> **這個迷你 RNN 能教你三件事**：①**RNN 的新意是「承認順序」**——它第一次讓同樣的輸入因先後不同而得到不同結果，這是前面所有「一袋點」模型做不到的，也是文字、股價、感測訊號能被建模的前提。②**記憶衰減率是一把雙面刃**——衰減率（這裡的 0.5）小一點記得久但容易被雜訊牽著走、也容易在長鏈上讓梯度爆炸；大一點（更接近 0）穩定但忘得快。這跟梯度消失／爆炸是同一件事的兩面（[[dm-gradient-descent]] 的長鏈版本）。③**「壓成一個向量」是 RNN 的硬上限**——不管序列多長，全部歷史只能擠進固定大小的 h；要記住「第 1 個字」又要處理「第 1000 個字」時，它顧此失彼。這正是 Attention 的動機：與其把過去壓成一個會淡掉的向量，不如讓每一步**直接回頭看**所有過去、要看誰就看誰——那是下一張卡的事。

::: en
**Three lessons from this mini RNN:** (1) RNN's novelty is *admitting order* — for the first time the same inputs give different results depending on sequence, which no earlier "bag of points" model could do, and which is the precondition for modeling text, prices and sensor signals. (2) The memory-decay rate is double-edged — a smaller decay (here 0.5) remembers longer but is more swayed by noise and more prone to exploding gradients on long chains; a larger one (closer to 0) is stable but forgets fast. This is the two faces of vanishing/exploding gradients (the long-chain version of [[dm-gradient-descent]]). (3) "Squeeze into one vector" is RNN's hard ceiling — however long the sequence, the entire history must fit into a fixed-size h; needing to keep "word 1" while processing "word 1000", it robs Peter to pay Paul. That's exactly the motivation for Attention: rather than squeeze the past into one fading vector, let each step look back directly at all of the past and attend to whatever matters — the subject of the next card.
:::

::: src
出處 Source：worked example（迷你 RNN hₜ=0.5·hₜ₋₁+xₜ、兩序列 [1,0,0] 與 [0,0,1] 的全部 hₜ 與衰減權重）為作者自建，每步可逐一驗算（A 終態 0.25、B 終態 1；第 t 步前輸入的貢獻為 0.5^(T−t)）。RNN、梯度消失、順序建模見 Goodfellow, Bengio & Courville, *Deep Learning*；課程單元（顏安孜《資料探勘》RNN）為學習引據。Example and all recurrence values are author-constructed and verifiable.
:::

---

## 一句話帶走 · One line to take away

**前面的模型把資料當成一袋無序的點，RNN 第一個承認「順序即資訊」——用一個反覆更新的隱藏狀態把過去帶著走，所以同樣吃 1 份海草，第一天吃（終態 0.25）和第三天吃（終態 1）會被分辨出來；但記憶被壓進一個會指數衰減的固定向量，十天前的事只剩 0.5⁹≈0.002，這就是它「記不遠」、也是 Attention 要來補的洞。**

::: en
**Earlier models treated data as an unordered bag of points; the RNN is the first to admit that order is information — carrying the past in a repeatedly-updated hidden state, so eating 1 serving of seaweed on day 1 (final state 0.25) versus day 3 (final state 1) can be told apart; but memory is squeezed into one exponentially-decaying fixed vector, where something 10 days ago survives as only 0.5⁹≈0.002 — that's its "can't remember far", and the gap Attention came to fill.**
:::
