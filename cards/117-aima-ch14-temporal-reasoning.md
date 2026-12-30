---
id: "117"
slug: aima-ch14-temporal-reasoning
tag: AI/AIMA
title: "AIMA Ch14：時序機率推理——讓信念「隨時間走」；用馬可夫假設把歷史壓成一個狀態，再用 filtering 一步步拿證據更新"
title_en: "AIMA Ch14: Probabilistic Reasoning over Time — Let Belief Move Through Time; the Markov Assumption Compresses History into One State, and Filtering Updates It Step by Step with Evidence"
title_short: AIMA Ch14 時序推理
summary: 我的統整觀點：Ch13 的貝氏網路是「一張靜態快照」的信念；但真實世界會動——機器人在走、股價在跳、病人狀態在變。Ch14 問的是「當世界隨時間改變、而我只看得到部分證據時，怎麼持續追蹤它」。核心是兩個假設把問題壓到可算：①一階馬可夫假設——明天只看今天，不看更早（P(X_t|X_{0:t-1})=P(X_t|X_{t-1})），於是「整段歷史」被壓成「當下這個狀態」；②感測器馬可夫假設——證據只由當下狀態產生（P(E_t|X_t)）。加上穩態假設（每步用同一組參數），一個時序模型就只要三樣東西：先驗 P(X_0)、轉移模型 P(X_t|X_{t-1})、感測模型 P(E_t|X_t)。四個推論任務回答四種問題：filtering（現在：P(X_t|e_{1:t})，用 forward 遞迴一步步更新信念）、prediction（未來：P(X_{t+k}|e_{1:t})）、smoothing（回頭修過去：P(X_k|e_{1:t})，forward-backward）、most-likely explanation（最可能的整段路徑：Viterbi）。三種模型是同一骨架的實作：HMM（單一離散狀態＋矩陣）、Kalman filter（連續狀態＋線性高斯，濾波後仍是高斯，雷達/GPS 追蹤的底）、DBN＋particle filter（因子化狀態，精確推論爆炸就用粒子近似）。一句話：時序推理＝把「隨時間更新信念」變成一條遞迴——這正是今天串流式代理、狀態追蹤、線上校準信心的祖先。
summary_en: "My unifying view: Ch13's Bayesian network is belief in a single static snapshot; but the real world moves — the robot walks, prices jump, a patient's state drifts. Ch14 asks how to keep tracking a world that changes over time when you only see partial evidence. Two assumptions make it tractable: (1) the first-order Markov assumption — tomorrow depends only on today, not earlier (P(X_t|X_{0:t-1})=P(X_t|X_{t-1})), so the whole history collapses into the current state; (2) the sensor-Markov assumption — evidence depends only on the current state (P(E_t|X_t)). With a stationarity assumption (same parameters every step), a temporal model needs just three things: the prior P(X_0), the transition model P(X_t|X_{t-1}), and the sensor model P(E_t|X_t). Four inference tasks answer four questions: filtering (now: P(X_t|e_{1:t}), a forward recursion updating belief step by step), prediction (future: P(X_{t+k}|e_{1:t})), smoothing (revise the past: P(X_k|e_{1:t}), forward-backward), and most-likely explanation (the best whole path: Viterbi). Three models are the same skeleton realized differently: HMM (one discrete state + matrices), Kalman filter (continuous state + linear-Gaussian, the posterior stays Gaussian — the basis of radar/GPS tracking), and DBN + particle filter (factored state; when exact inference explodes, approximate with particles). In one line: temporal reasoning turns 'update belief over time' into a recursion — the ancestor of today's streaming agents, state tracking, and online confidence calibration."
links: []
---
## 🦞 5A10 縱貫導覽 · 5A10's Through-Line

**🦞 嗨，我是 5A10。** 開始這一章前，先給你一條**縱貫線**——看 Ch14 在整套 AIMA 的哪裡、從哪來、往哪去。這套講義是一條連續的故事，不是零散章節：

<figure class="lesson-hero" style="margin:8px 0 14px">
<svg viewBox="0 0 720 240" width="100%" role="img" aria-label="5A10 的 AIMA 縱貫導覽:全書是一條表示法階梯。左段是上一章 第 13 章 貝氏網路,用有向無環圖加條件機率表描述一張靜態的信念快照。中間經過一個轉折 讓信念隨時間走,來到你現在這一章 第 14 章 時序機率推理,用馬可夫假設把歷史壓成一個狀態,再用 filtering 一步步拿證據更新。右段往決策第 15 到 17 章延伸,把信念接到行動與效用。5A10 在最左邊帶路。">
<rect x="0" y="0" width="720" height="240" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">5A10 的 AIMA 縱貫導覽：全書是一條「表示法階梯」</text>
<g font-family="Helvetica,Arial,sans-serif">
<image href="../assets/acro-5a10.png" x="18" y="92" width="74" height="80"/>
<text x="55" y="186" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">5A10 帶路</text>
<line x1="104" y1="118" x2="700" y2="118" stroke="#2A335E" stroke-width="3"/>
<!-- left: Ch13 -->
<rect x="110" y="80" width="202" height="76" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="211" y="102" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">Ch13 貝氏網路</text>
<text x="211" y="122" text-anchor="middle" fill="#8892b0" font-size="10">DAG＋CPT 連乘</text>
<text x="211" y="138" text-anchor="middle" fill="#8892b0" font-size="10">一張靜態信念快照</text>
<text x="211" y="152" text-anchor="middle" fill="#e39a95" font-size="10">但世界不會動</text>
<!-- transition -->
<path d="M314,118 H346" fill="none" stroke="#F2C14E" stroke-width="2.5" marker-end="url(#tl14)"/>
<defs><marker id="tl14" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#F2C14E"/></marker></defs>
<text x="358" y="70" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">讓信念隨時間走</text>
<text x="358" y="172" text-anchor="middle" fill="#e6cf92" font-size="9">馬可夫壓歷史</text>
<!-- center: Ch14 YOU ARE HERE -->
<rect x="350" y="82" width="160" height="72" rx="10" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="430" y="104" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">Ch14 時序推理</text>
<text x="430" y="122" text-anchor="middle" fill="#9fd9b0" font-size="10">filtering 一步步更新</text>
<text x="430" y="142" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">【你在這】</text>
<path d="M512,118 H540" fill="none" stroke="#6b76a8" stroke-width="2.5" marker-end="url(#tr14)"/>
<defs><marker id="tr14" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#6b76a8"/></marker></defs>
<!-- right -->
<rect x="544" y="80" width="160" height="76" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="624" y="102" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">Ch15→17</text>
<text x="624" y="122" text-anchor="middle" fill="#8892b0" font-size="10">決策：效用/MDP</text>
<text x="624" y="138" text-anchor="middle" fill="#8892b0" font-size="10">把信念接到行動</text>
<text x="624" y="152" text-anchor="middle" fill="#9fd9b0" font-size="10">信念 → 決定怎麼做</text>
<text x="360" y="212" text-anchor="middle" fill="#8892b0" font-size="10">同一條主線：每一章都在升級「能表示什麼」——從真假、到物件關係、到帶信念度、到帶因果結構、再到帶時間的信念。</text>
</g>
</svg>
<figcaption>↑ <strong>縱貫線</strong>：AIMA 是一條連續的<strong>表示法階梯</strong>。<strong>從哪來</strong>→ <a href="/acrobuster-lessons/lessons/116-aima-ch13-probabilistic-reasoning.html">Ch13 貝氏網路</a>（一張靜態信念快照）；<strong style="color:#34C759">你在這</strong>→ Ch14 讓信念**隨時間走**：用馬可夫假設把整段歷史壓成「當下狀態」，再用 filtering 一步步拿證據更新；<strong>往哪去</strong>→ <a href="/acrobuster-lessons/lessons/118-aima-ch15-simple-decisions.html">Ch15 做簡單決策</a>（效用、MEU）→ Ch16–17 複雜決策（MDP），把追蹤到的信念接到「該怎麼行動」。<span class="en">The through-line: AIMA is one continuous representation ladder. From: <a href="/acrobuster-lessons/lessons/116-aima-ch13-probabilistic-reasoning.html">Ch13 Bayesian networks</a> (a static belief snapshot). You are here: Ch14 makes belief move through time — the Markov assumption compresses history into the current state, and filtering updates it step by step. To: <a href="/acrobuster-lessons/lessons/118-aima-ch15-simple-decisions.html">Ch15 making simple decisions</a> (utility, MEU) → Ch16–17 complex decisions (MDPs), wiring tracked belief to action.</span></figcaption>
</figure>

**🦞 5A10 的三句話導覽** — **① 從哪來**：Ch13 的貝氏網路畫出一張**靜態**的信念圖（DAG＋CPT），但它是「某個時刻的快照」，世界不會動。**② 你在這**：真實代理面對的是**會動**的世界，而且只看得到**部分證據**。Ch14 用**一階馬可夫假設**（明天只看今天）把整段歷史壓成「當下狀態」，再用 **filtering** 一步步把新證據乘進來、更新信念——HMM、Kalman、粒子濾波都是這條遞迴的不同實作。**③ 往哪去**：Ch15–17 把「我現在有多相信世界是什麼狀態」接到**效用與行動**（決策、MDP）。**一句話**：全書是一條**表示法階梯**，Ch14 是替信念**加上時間維度**的那一階。

::: en
**🦞 Hi, I'm 5A10.** Before we start, here's the *through-line* — where Ch14 sits in the whole AIMA arc. **① From:** Ch13's Bayesian network draws a *static* belief graph (DAG + CPTs) — a snapshot; the world doesn't move. **② You are here:** a real agent faces a *moving* world seen only through *partial evidence*. Ch14 uses the first-order Markov assumption (tomorrow depends only on today) to compress all history into the current state, then uses *filtering* to multiply new evidence in step by step — HMMs, Kalman filters and particle filters are the same recursion realized differently. **③ To:** Ch15–17 wire "how much I believe the world is in each state" to *utility and action* (decisions, MDPs). In one line: the book is a *representation ladder*, and Ch14 is the rung that adds *time* to belief.
:::

::: src
出處 Source：縱貫導覽為本站作者原創的全書脈絡統整（5A10 敘事），對應 AIMA 4th ed. 各章定位；表示法階梯觀點為作者論述。Author's original through-line overview (5A10 narration) of the AIMA 4e arc; the representation-ladder framing is the author's.
:::

## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/117-aima-ch14-temporal-reasoning.png?v=5" alt="ACROBUSTER AIMA Ch14 圖卡：時序機率推理。讓信念隨時間走：一階馬可夫假設把整段歷史壓成當下狀態、感測器假設讓證據只由當下狀態產生。四個推論任務：filtering 算現在、prediction 算未來、smoothing 回頭修過去、Viterbi 找最可能整段路徑。三種實作：HMM 單一離散狀態＋矩陣、Kalman filter 連續線性高斯(雷達/GPS)、DBN＋粒子濾波近似。一句話：時序推理＝把隨時間更新信念變成一條遞迴，是串流代理與狀態追蹤的祖先。" />
</figure>

<figure class="lesson-hero">
<svg viewBox="0 0 720 260" width="100%" role="img" aria-label="時序模型概觀:一條隱藏狀態鏈 X0 到 X1 到 X2 到 X3 用轉移模型連接,每個狀態向下射出一個可觀測證據 e1 e2 e3 用感測模型連接。一階馬可夫假設:X_t 只依賴 X 前一格。感測器假設:e_t 只依賴 X_t。整個模型只要三樣:先驗 P(X0)、轉移 P(Xt 給定前一格)、感測 P(et 給定 Xt)。">
<rect x="0" y="0" width="720" height="260" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">時序模型：一條「隱藏狀態」鏈 + 每步射出一個「證據」</text>
<defs><marker id="ov14" markerWidth="11" markerHeight="11" refX="8" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#8892b0"/></marker></defs>
<g font-family="Helvetica,Arial,sans-serif">
<!-- hidden state chain -->
<text x="50" y="92" fill="#9fd9b0" font-size="11" font-weight="700">隱藏狀態</text>
<text x="50" y="106" fill="#6b7280" font-size="9">(看不到)</text>
<g>
<circle cx="180" cy="92" r="30" fill="#13351f" stroke="#34C759" stroke-width="2"/><text x="180" y="97" text-anchor="middle" fill="#34C759" font-size="15" font-weight="700">X₀</text>
<circle cx="320" cy="92" r="30" fill="#13351f" stroke="#34C759" stroke-width="2"/><text x="320" y="97" text-anchor="middle" fill="#34C759" font-size="15" font-weight="700">X₁</text>
<circle cx="460" cy="92" r="30" fill="#13351f" stroke="#34C759" stroke-width="2"/><text x="460" y="97" text-anchor="middle" fill="#34C759" font-size="15" font-weight="700">X₂</text>
<circle cx="600" cy="92" r="30" fill="#13351f" stroke="#34C759" stroke-width="2"/><text x="600" y="97" text-anchor="middle" fill="#34C759" font-size="15" font-weight="700">X₃</text>
</g>
<line x1="210" y1="92" x2="288" y2="92" stroke="#8892b0" stroke-width="2.5" marker-end="url(#ov14)"/>
<line x1="350" y1="92" x2="428" y2="92" stroke="#8892b0" stroke-width="2.5" marker-end="url(#ov14)"/>
<line x1="490" y1="92" x2="568" y2="92" stroke="#8892b0" stroke-width="2.5" marker-end="url(#ov14)"/>
<text x="249" y="80" text-anchor="middle" fill="#c9d2f0" font-size="10">轉移</text>
<!-- evidence -->
<line x1="320" y1="122" x2="320" y2="168" stroke="#3B6EF2" stroke-width="2.5" marker-end="url(#ov14)"/>
<line x1="460" y1="122" x2="460" y2="168" stroke="#3B6EF2" stroke-width="2.5" marker-end="url(#ov14)"/>
<line x1="600" y1="122" x2="600" y2="168" stroke="#3B6EF2" stroke-width="2.5" marker-end="url(#ov14)"/>
<text x="500" y="148" fill="#9cc0ff" font-size="10">感測</text>
<rect x="293" y="170" width="54" height="40" rx="8" fill="#13203f" stroke="#3B6EF2"/><text x="320" y="195" text-anchor="middle" fill="#9cc0ff" font-size="14" font-weight="700">e₁</text>
<rect x="433" y="170" width="54" height="40" rx="8" fill="#13203f" stroke="#3B6EF2"/><text x="460" y="195" text-anchor="middle" fill="#9cc0ff" font-size="14" font-weight="700">e₂</text>
<rect x="573" y="170" width="54" height="40" rx="8" fill="#13203f" stroke="#3B6EF2"/><text x="600" y="195" text-anchor="middle" fill="#9cc0ff" font-size="14" font-weight="700">e₃</text>
<text x="50" y="195" fill="#9cc0ff" font-size="11" font-weight="700">證據</text>
<text x="50" y="209" fill="#6b7280" font-size="9">(看得到)</text>
<!-- assumptions -->
<rect x="60" y="226" width="600" height="24" rx="6" fill="#101838" stroke="#2A335E"/>
<text x="360" y="242" text-anchor="middle" fill="#8892b0" font-size="11">一階馬可夫：X_t 只看 X_{t-1}（歷史被壓成當下狀態）　·　感測器：e_t 只由 X_t 產生　·　模型只要：先驗＋轉移＋感測</text>
</g>
</svg>
<figcaption>↑ <strong>時序模型的骨架</strong>：上面一條「看不到的」隱藏狀態鏈（<strong style="color:#34C759">X₀→X₁→X₂→…</strong>，用<strong>轉移模型</strong>相連），每個狀態向下射出一個「看得到的」<strong style="color:#9cc0ff">證據 eₜ</strong>（用<strong>感測模型</strong>相連）。兩個假設把問題壓到可算：<strong>一階馬可夫</strong>（X_t 只依賴 X_{t-1}，整段歷史被壓成當下狀態）＋<strong>感測器馬可夫</strong>（eₜ 只由 X_t 產生）。於是一個時序模型只要三樣：<strong>先驗 P(X₀)、轉移 P(X_t|X_{t-1})、感測 P(e_t|X_t)</strong>。<span class="en">The skeleton: a hidden state chain (X₀→X₁→…, linked by the transition model) that you can't see, each state emitting a visible evidence eₜ (via the sensor model). Two assumptions make it tractable — first-order Markov (X_t depends only on X_{t-1}; history collapses into the current state) and sensor-Markov (eₜ depends only on X_t) — so a temporal model needs just three things: prior P(X₀), transition P(X_t|X_{t-1}), sensor P(e_t|X_t). Author's original figure of R&N Ch15.</span></figcaption>
</figure>

**為什麼要兩個「馬可夫假設」**——因為沒有它們，`P(X_t | 全部歷史)` 的條件會隨時間**越拖越長**，根本算不動。一階馬可夫假設說「明天只看今天」，把「整段歷史」壓成「**當下這一個狀態**」——狀態於是成了「歷史的充分摘要」。感測器假設說「我現在看到的證據只由現在的狀態產生」。兩者合起來，才讓後面的遞迴成立。

> 我的統整：**狀態＝歷史的無失真摘要**，這個想法貫穿整個現代 AI。RNN 的隱狀態、Transformer 的 KV-cache、agent 的「memory/context」——本質都在找「一個夠用的當下表示，讓我不必每步重讀整段歷史」。Ch14 用機率把這件事寫得最乾淨：**只要狀態抓對，過去就可以忘掉。**

::: en
**Why two Markov assumptions?** Without them the conditioning set of `P(X_t | all history)` grows without bound and becomes intractable. The first-order Markov assumption ("tomorrow depends only on today") compresses the whole history into the *current state* — the state becomes a *sufficient summary of the past*. The sensor assumption says current evidence depends only on the current state. Together they make the recursions below work. My point: **state = a lossless-enough summary of history** runs through all of modern AI — an RNN's hidden state, a Transformer's KV-cache, an agent's memory/context are all hunting for "a current representation good enough that I needn't re-read the whole past each step." Ch14 writes it most cleanly in probability: *get the state right and you can forget the past.*
:::

::: src
出處 Source：AIMA 3rd ed. §15.1（time and uncertainty；Markov processes；transition & sensor models），作者改寫重述。「狀態＝歷史的無失真摘要」接到 RNN/KV-cache/agent memory 為作者原創論述。Paraphrased from R&N §15.1; the "state = sufficient summary of history" bridge to RNN/KV-cache/agent memory is the author's.
:::

---

**四個推論任務（§15.2）**——同一個模型，問四種不同的問題：

| 任務 | 問什麼 | 公式 | 演算法 | 生活話 |
|---|---|---|---|---|
| **Filtering 濾波** | **現在**的狀態 | P(X_t \| e₁:ₜ) | forward 遞迴 | 「根據目前所有觀察，現在最可能怎樣？」 |
| **Prediction 預測** | **未來**的狀態 | P(X_{t+k} \| e₁:ₜ), k>0 | forward 再往前推 | 「再過 k 步會怎樣？」 |
| **Smoothing 平滑** | **過去**某步（回頭修） | P(X_k \| e₁:ₜ), k<t | forward-backward | 「用後來的證據，回頭看當時其實怎樣？」 |
| **Most-likely explanation** | 最可能的**整段路徑** | argmax P(X₁:ₜ \| e₁:ₜ) | **Viterbi** | 「這一整串觀察，最可能是哪條路走出來的？」 |

**白話**：四個任務都吃同一組（先驗/轉移/感測），差別只在**問的是哪個時間點**——現在（filtering）、未來（prediction）、過去（smoothing）、還是整條路徑（Viterbi）。

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 300" width="100%" role="img" aria-label="四個推論任務的時間軸對照:一條時間線上有觀察到的證據 e1 到 et。filtering 問現在 t 的狀態、用向右的 forward 遞迴。prediction 問未來 t+k 的狀態、forward 再往前。smoothing 問過去第 k 步、需要 forward 向右加 backward 向左兩個方向。Viterbi 找從頭到尾最可能的一整條狀態路徑、用一條高亮的折線表示。">
<rect x="0" y="0" width="720" height="300" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">四個推論任務：同一模型，問不同時間點</text>
<defs><marker id="f14" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#34C759"/></marker>
<marker id="b14" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#F2C14E"/></marker></defs>
<g font-family="Helvetica,Arial,sans-serif">
<!-- time axis -->
<line x1="50" y1="70" x2="670" y2="70" stroke="#2A335E" stroke-width="2"/>
<text x="120" y="60" text-anchor="middle" fill="#6b7280" font-size="10">過去</text>
<text x="400" y="60" text-anchor="middle" fill="#6b7280" font-size="10">現在 t</text>
<text x="620" y="60" text-anchor="middle" fill="#6b7280" font-size="10">未來</text>
<!-- evidence ticks -->
<g fill="#9cc0ff" font-size="10">
<circle cx="120" cy="70" r="5" fill="#3B6EF2"/><text x="120" y="88" text-anchor="middle">e₁</text>
<circle cx="260" cy="70" r="5" fill="#3B6EF2"/><text x="260" y="88" text-anchor="middle">e_k</text>
<circle cx="400" cy="70" r="5" fill="#3B6EF2"/><text x="400" y="88" text-anchor="middle">e_t</text>
<circle cx="540" cy="70" r="5" fill="#2A335E"/><text x="540" y="88" text-anchor="middle" fill="#6b7280">(未觀察)</text>
</g>
<!-- filtering -->
<text x="60" y="120" fill="#34C759" font-size="13" font-weight="700">Filtering（現在）</text>
<line x1="120" y1="132" x2="396" y2="132" stroke="#34C759" stroke-width="2.5" marker-end="url(#f14)"/>
<circle cx="400" cy="132" r="7" fill="#34C759"/><text x="430" y="136" fill="#9fd9b0" font-size="11">P(X_t | e₁:ₜ)　forward 一路向右</text>
<!-- prediction -->
<text x="60" y="165" fill="#9cc0ff" font-size="13" font-weight="700">Prediction（未來）</text>
<line x1="120" y1="177" x2="596" y2="177" stroke="#3B6EF2" stroke-width="2.5" marker-end="url(#f14)" stroke-dasharray="2 0"/>
<circle cx="600" cy="177" r="7" fill="#3B6EF2"/><text x="300" y="171" fill="#9cc0ff" font-size="11">P(X_{t+k} | e₁:ₜ)　沒新證據、只靠轉移往前推</text>
<!-- smoothing -->
<text x="60" y="210" fill="#F2C14E" font-size="13" font-weight="700">Smoothing（修過去）</text>
<line x1="120" y1="222" x2="256" y2="222" stroke="#34C759" stroke-width="2.5" marker-end="url(#f14)"/>
<line x1="400" y1="222" x2="264" y2="222" stroke="#F2C14E" stroke-width="2.5" marker-end="url(#b14)"/>
<circle cx="260" cy="222" r="7" fill="#F2C14E"/><text x="430" y="226" fill="#f0d88a" font-size="11">P(X_k | e₁:ₜ)　forward＋backward 兩頭夾</text>
<!-- viterbi -->
<text x="60" y="255" fill="#e39a95" font-size="13" font-weight="700">Viterbi（整段路徑）</text>
<polyline points="120,278 190,270 260,280 330,268 400,276" fill="none" stroke="#E74238" stroke-width="3"/>
<g fill="#E74238"><circle cx="120" cy="278" r="4"/><circle cx="190" cy="270" r="4"/><circle cx="260" cy="280" r="4"/><circle cx="330" cy="268" r="4"/><circle cx="400" cy="276" r="4"/></g>
<text x="430" y="278" fill="#efb0ab" font-size="11">argmax P(X₁:ₜ | e₁:ₜ)　最可能的一整條路</text>
</g>
</svg>
<figcaption>↑ <strong>四個任務一張圖</strong>：時間軸上藍點是看到的證據。<strong style="color:#34C759">Filtering</strong>＝forward 一路向右算出「現在」；<strong style="color:#9cc0ff">Prediction</strong>＝沒有新證據、只靠轉移往未來推；<strong style="color:#F2C14E">Smoothing</strong>＝forward 向右＋backward 向左兩頭夾，用後來的證據回頭修「過去某步」；<strong style="color:#E74238">Viterbi</strong>＝不是逐點機率，而是挑出「最可能的一整條狀態路徑」。<span class="en">Four tasks, one picture. Filtering = a forward sweep to "now"; Prediction = roll the transition forward with no new evidence; Smoothing = forward + backward to revise a past step using later evidence; Viterbi = not per-step marginals but the single most likely whole path. Author's original figure of R&N §15.2.</span></figcaption>
</figure>

> 我的統整：**filtering 就是「線上、串流式地更新信念」的祖先。** forward 遞迴 `f_{1:t+1} = α · (證據校正) · (轉移預測) · f_{1:t}` 一步只吃一筆新證據、把舊信念推一步再乘上新觀察——這正是今天串流系統、線上學習、以及 agent 隨對話更新「它現在相信什麼」的同一個動作。Viterbi（最可能整段路徑）則是序列標註（詞性標註、語音辨識解碼）的經典骨幹。

---

**三種模型＝同一骨架的三種實作（§15.3–15.5）**

| 模型 | 狀態長怎樣 | 數學 | 典型用途 |
|---|---|---|---|
| **HMM** | 單一**離散**變數 | 轉移矩陣 T、感測矩陣 O；forward/backward/Viterbi 都成矩陣運算 | 語音、詞性標註、定位 |
| **Kalman filter** | **連續**向量（線性＋高斯） | 預測＋更新，**後驗永遠是高斯**（只需追平均與共變異） | 雷達/GPS/感測融合追蹤 |
| **DBN ＋ 粒子濾波** | **因子化**（多變數/時步） | 精確推論指數爆炸 → 用一群「粒子」近似：傳播→加權→重取樣 | 複雜機器人、多變數系統 |

**白話**：HMM 是「狀態只有幾種、用表格算」；Kalman 是「狀態是連續數值、假設線性高斯就能閉式更新」；DBN＋粒子濾波是「狀態太複雜、算不動就用一堆樣本去逼近」。骨架都一樣——**預測（靠轉移）＋更新（靠證據）**，只是狀態的表示法與算法不同。

::: en
**Three models, one skeleton (§15.3–15.5).** An **HMM** has a single *discrete* state; transition matrix T and sensor matrix O make filtering/smoothing/Viterbi matrix operations (speech, POS tagging, localization). A **Kalman filter** has a *continuous* state and, under linear-Gaussian assumptions, the posterior *stays Gaussian* — you only track a mean and covariance (radar/GPS/sensor-fusion tracking). A **DBN + particle filter** has a *factored* state (many variables per slice); exact inference explodes, so you approximate with a swarm of particles — propagate, weight, resample (complex robots, multivariate systems). Same skeleton everywhere: **predict (via the transition) + update (via evidence)**; only the state representation and algorithm differ.
:::

::: src
出處 Source：AIMA 3rd ed. §15.2–15.5（inference tasks；HMMs；Kalman filters；dynamic Bayesian networks & particle filtering），作者改寫重述。「同一骨架三種實作」「filtering＝串流更新祖先」為作者論述。Paraphrased from R&N §15.2–15.5; the "one skeleton, three realizations" and "filtering = ancestor of streaming updates" framings are the author's.
:::

**🦞 真實演練：守衛蝦 IKARI 的「雨傘推雨」filtering（經典 umbrella HMM）**

5A10 當值日官，待在**沒有窗戶**的機房（看不到外面下不下雨＝**隱藏狀態**），只能看**守衛 IKARI 進門有沒有帶傘**（＝**證據**）。用一步步 filtering 更新「今天有多可能下雨」——

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 420" width="100%" role="img" aria-label="守衛蝦雨傘 HMM 真實演練。模型參數:下雨會持續的機率 0.7,下雨時帶傘機率 0.9、沒下雨帶傘機率 0.2,第 0 天先驗下雨 0.5。第 1 天 IKARI 帶傘:先預測 0.5,再乘感測校正、正規化後 下雨機率升到 0.818。第 2 天又帶傘:預測 0.627,更新後升到 0.883。每一步都是預測加更新兩動作。5A10 做運算,Manten 看日誌。">
<rect x="0" y="0" width="720" height="420" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">🦞 守衛蝦「雨傘推雨」：一步步 filtering 更新信念</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- model params box -->
<rect x="24" y="44" width="672" height="56" rx="10" fill="#101838" stroke="#2A335E"/>
<text x="40" y="66" fill="#9fd9b0" font-size="12" font-weight="700">模型（三樣）：</text>
<text x="40" y="86" fill="#c9d2f0" font-size="11">轉移 下雨會持續 P(雨|昨雨)=0.7　·　感測 P(傘|雨)=0.9、P(傘|晴)=0.2　·　先驗 P(雨₀)=0.5</text>
<!-- mascots -->
<image href="../assets/acro-ikari.png" x="30" y="120" width="58" height="56" preserveAspectRatio="xMidYMid meet"/>
<text x="59" y="188" text-anchor="middle" fill="#9fd9b0" font-size="10">IKARI 帶傘=證據</text>
<image href="../assets/acro-5a10.png" x="320" y="118" width="58" height="56" preserveAspectRatio="xMidYMid meet"/>
<text x="349" y="188" text-anchor="middle" fill="#9fd9b0" font-size="10">5A10 算 filtering</text>
<image href="../assets/acro-manten.png" x="620" y="120" width="56" height="56" preserveAspectRatio="xMidYMid meet"/>
<text x="648" y="188" text-anchor="middle" fill="#9fd9b0" font-size="10">Manten 看日誌</text>
<!-- day 1 -->
<rect x="24" y="200" width="330" height="96" rx="12" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="189" y="222" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">第 1 天：IKARI 帶傘 ☂</text>
<text x="40" y="244" fill="#bfe8c9" font-size="11">① 預測：0.7·0.5＋0.3·0.5 ＝ 0.5</text>
<text x="40" y="263" fill="#bfe8c9" font-size="11">② 更新×感測：雨 0.9·0.5=0.45｜晴 0.2·0.5=0.10</text>
<text x="40" y="282" fill="#f0d88a" font-size="11">③ 正規化 → P(雨₁|傘)=0.45/0.55 ＝ 0.818</text>
<!-- day 2 -->
<rect x="366" y="200" width="330" height="96" rx="12" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="531" y="222" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">第 2 天：IKARI 又帶傘 ☂</text>
<text x="382" y="244" fill="#bfe8c9" font-size="11">① 預測：0.7·0.818＋0.3·0.182 ＝ 0.627</text>
<text x="382" y="263" fill="#bfe8c9" font-size="11">② 更新×感測：雨 0.9·0.627｜晴 0.2·0.373</text>
<text x="382" y="282" fill="#f0d88a" font-size="11">③ 正規化 → P(雨₂|傘,傘) ＝ 0.883</text>
<!-- belief bar -->
<text x="40" y="326" fill="#F5F7FC" font-size="12" font-weight="700">信念「今天下雨」隨證據上升：</text>
<rect x="60" y="338" width="120" height="22" rx="5" fill="#182046" stroke="#2A335E"/><rect x="60" y="338" width="60" height="22" rx="5" fill="#6b7280"/><text x="120" y="354" text-anchor="middle" fill="#fff" font-size="11">先驗 0.50</text>
<text x="196" y="354" fill="#8892b0" font-size="14">→</text>
<rect x="214" y="338" width="120" height="22" rx="5" fill="#182046" stroke="#2A335E"/><rect x="214" y="338" width="98" height="22" rx="5" fill="#34C759"/><text x="274" y="354" text-anchor="middle" fill="#0F1535" font-size="11" font-weight="700">0.818</text>
<text x="350" y="354" fill="#8892b0" font-size="14">→</text>
<rect x="368" y="338" width="120" height="22" rx="5" fill="#182046" stroke="#2A335E"/><rect x="368" y="338" width="106" height="22" rx="5" fill="#34C759"/><text x="428" y="354" text-anchor="middle" fill="#0F1535" font-size="11" font-weight="700">0.883</text>
<!-- legend -->
<rect x="24" y="378" width="672" height="30" rx="6" fill="#101838" stroke="#2A335E"/>
<text x="360" y="397" text-anchor="middle" fill="#8892b0" font-size="11">每一步 ＝ 預測（靠轉移把昨天的信念推一步）＋ 更新（乘上今天證據）＋ 正規化 → 這就是 forward 遞迴</text>
</g>
</svg>
<figcaption>↑ <strong>真實演練（萌蝦家族）</strong>：機房沒窗＝看不到天氣（<strong style="color:#34C759">隱藏狀態</strong>），只能看 <strong>IKARI 帶不帶傘</strong>（<strong style="color:#9cc0ff">證據</strong>）。5A10 用 filtering：<strong>第 1 天帶傘</strong> → 信念從先驗 0.5 升到 <strong>0.818</strong>；<strong>第 2 天又帶傘</strong> → 升到 <strong>0.883</strong>。每一步都是**預測（靠轉移）＋ 更新（乘證據）＋ 正規化**＝ forward 遞迴。這些就是 AIMA umbrella 範例的標準數字。<span class="en">Worked example: the windowless server room = you can't see the weather (hidden state); you only see whether IKARI carries an umbrella (evidence). Filtering lifts belief in "rain" from the 0.5 prior to 0.818 after day-1 umbrella, then 0.883 after day-2 — each step is predict (via transition) + update (times evidence) + normalize = the forward recursion. These are AIMA's canonical umbrella numbers.</span></figcaption>
</figure>

## 為什麼重要 · Why it matters

Ch14 是從「靜態信念」跨到「**會動的信念**」的門檻，也是語音辨識、機器人定位、目標追蹤、時序預測這些應用的共同骨架。它延續全書的**表示法階梯**：真假（Ch7）→物件關係（Ch8）→帶信念度（Ch12）→帶因果結構的信念網路（Ch13）→**帶時間維度的信念（Ch14）**。每上一階，代理能表示的世界就更接近真實。

**選模型（PREP 論述結構）**

> **Point（論點）**：拿到一個「隨時間變、只看得到部分」的追蹤問題，先問「**我的狀態是離散、連續、還是多變數因子化？**」——答案直接決定你用 HMM、Kalman、還是 DBN＋粒子濾波。
>
> **Reason（理由）**：三者是同一條「預測＋更新」遞迴的不同實作，差別只在狀態表示。**離散少量狀態** → HMM 用矩陣算得乾淨；**連續數值、近似線性高斯** → Kalman 有閉式解（只追平均與共變異，超省）；**多變數、非線性/非高斯** → 精確推論指數爆炸，只能用**粒子**近似。選錯表示，不是算不動就是精度崩。
>
> **Example（例證）**：詞性標註/語音解碼（狀態＝有限標籤）→ **HMM＋Viterbi**；雷達追飛機、GPS 融合（狀態＝位置速度連續向量）→ **Kalman**；多關節機器人在雜訊環境定位（狀態＝高維、動態非線性）→ **DBN＋粒子濾波**。
>
> **Point（結論）**：把「要用哪個時序模型」換成「**我的狀態長什麼樣**」，答案就浮出來：離散→HMM、連續線性高斯→Kalman、複雜→粒子。

> **一個我想接起來的橋：filtering 就是今天「串流式更新信念」的祖先，狀態就是「context 的無失真摘要」。** forward 遞迴一步只吃一筆新證據、把舊信念推一步再乘上新觀察——這正是線上學習、串流系統、以及 agent 隨對話更新「它現在相信什麼」的同一個動作。而「狀態＝歷史的充分摘要」這個核心，正是 RNN 隱狀態、Transformer KV-cache、agent memory 共同在找的東西。經典時序模型把這件事做成**可證明、可追蹤**（還能回頭 smoothing 修正）；生成式時代我們用 context engineering 與記憶設計去近似。這條「狀態摘要歷史→遞迴更新信念」的線，是我把 Ch14 接回自己 trustworthy／agent 研究的主軸。

::: en
Ch14 is the threshold from static belief to *moving belief*, and the shared skeleton of speech recognition, robot localization, target tracking and time-series prediction. It continues the representation ladder: truth (Ch7) → objects & relations (Ch8) → belief degrees (Ch12) → causal belief networks (Ch13) → **belief with a time dimension (Ch14)**. **P-R-E-P: Point** — for any "changes over time, seen only partially" tracking problem, ask "is my state discrete, continuous, or factored?"; that picks HMM vs Kalman vs DBN+particle filter. **Reason** — all three are the same predict+update recursion; only the state representation differs. Few discrete states → HMM (clean matrices); continuous and near linear-Gaussian → Kalman (closed form: track just a mean and covariance); many variables / nonlinear / non-Gaussian → exact inference explodes, so approximate with particles. **Example** — POS tagging / speech decoding (finite labels) → HMM + Viterbi; radar/GPS tracking (continuous position-velocity) → Kalman; a many-joint robot localizing in noise (high-dim, nonlinear) → DBN + particle filter. **Point** — replace "which temporal model?" with "what does my state look like?" and the answer surfaces. **A bridge I want to draw: filtering is the ancestor of today's streaming belief updates, and the state is the lossless-enough summary of context.** The forward recursion ingests one new piece of evidence at a time — exactly what online learning, streaming systems, and an agent updating "what it currently believes" over a conversation do; and "state = sufficient summary of history" is what RNN hidden states, Transformer KV-caches and agent memory all chase. Classical temporal models make this *provable and traceable* (you can even smooth backward to correct); the generative era approximates it with context engineering and memory design. This "state summarizes history → recursively update belief" line is my axis for wiring Ch14 into my own trustworthy / agent work.
:::

::: src
出處 Source：AIMA 3rd ed. §15.1–15.5 及作者觀點整合（「狀態長相→選模型」軸、「filtering＝串流更新祖先」「狀態＝context 摘要」為作者原創論述，非 R&N 原文）。Author's synthesis based on R&N §15.1–15.5; the selection axis and the two bridges are the author's original framing.
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

**jsurrea AIMA Visualizations — Probabilistic Reasoning over Time**（MIT）用四個互動模組覆蓋 §15.1–15.5，正好把上面「時序模型 → 四任務 → 三模型」的論述走一遍：

| § | 模組 | 核心互動 | 學習點 |
|---|---|---|---|
| 15.1–15.2 | **時序模型與推論（Temporal Model）** | 拉時間、擺證據，看 filtering/prediction/smoothing 的信念怎麼變 | 四個推論任務的差別 |
| 15.3 | **隱馬可夫模型（HMM）** | 用轉移/感測矩陣跑 forward 與 Viterbi，看最可能路徑 | 離散狀態的矩陣式推論 |
| 15.4 | **卡爾曼濾波（Kalman Filter）** | 拖動雜訊觀測，看高斯信念橢圓怎麼預測＋收斂 | 連續線性高斯的閉式更新 |
| 15.5 | **粒子濾波與 DBN（Particle Filter）** | 看一群粒子傳播→加權→重取樣逼近後驗 | 近似推論：用樣本代替公式 |

::: en
The jsurrea Probabilistic-Reasoning-over-Time module (MIT) covers §15.1–15.5 with four panels that walk the arc above: **Temporal Model** (drag time, place evidence, watch filtering/prediction/smoothing — the four inference tasks), **HMM** (run forward and Viterbi over transition/sensor matrices, see the most likely path — matrix inference over discrete states), **Kalman Filter** (drag noisy observations, watch the Gaussian belief ellipse predict and converge — closed-form linear-Gaussian updates), and **Particle Filter & DBN** (watch particles propagate → weight → resample to approximate the posterior — approximate inference by samples not formulas).
:::

::: src
出處 Source：jsurrea, *AIMA Visualizations*, Probabilistic Reasoning over Time（chapter-14-temporal-reasoning），開源 MIT，`github.com/jsurrea/aima-visualizations`。章內容對應 AIMA 3rd ed. 第 15 章（4th ed. 第 14 章）。Open-source MIT; author's paraphrase. Content corresponds to R&N 3rd-ed Ch15 (4th-ed Ch14).
:::

**動畫互動 · Live Interactive**——下面直接嵌入 Ch14 互動頁，可當場操作（§15.1–15.5）；右上角「中」鈕可切換中英：

<figure class="lesson-hero" style="margin-top:14px">
<iframe src="/acrobuster-lessons/aima-viz/chapter-14/" title="AIMA Ch14 互動視覺化 (jsurrea, MIT)" loading="lazy" style="width:100%;height:820px;border:3px solid #182046;border-radius:14px;background:#0A0A0F" allowfullscreen></iframe>
<figcaption>↑ 現場操作：擺證據看 filtering/smoothing、跑 HMM 的 forward 與 Viterbi、拖 Kalman 的高斯信念、看粒子濾波傳播與重取樣。載不出就<a href="/acrobuster-lessons/aima-viz/chapter-14/" target="_blank" rel="noopener">另開新視窗</a>（<a href="/acrobuster-lessons/aima-viz/chapter-14-zh/" target="_blank" rel="noopener">中文版</a>）。此動畫由 <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a>（MIT）建置後內嵌於本站，中文介面為 runtime overlay、非本站作者原創演算法。<span class="en">Interact live: place evidence for filtering/smoothing, run forward & Viterbi on an HMM, drag the Kalman Gaussian belief, watch particle-filter resampling. If it doesn't load, <a href="/acrobuster-lessons/aima-viz/chapter-14/" target="_blank" rel="noopener">open in a new tab</a> (<a href="/acrobuster-lessons/aima-viz/chapter-14-zh/" target="_blank" rel="noopener">Chinese</a>). Built from <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a> (MIT), self-hosted; the Chinese UI is a runtime overlay. Not this author's original algorithm work.</span></figcaption>
</figure>

## 練習題與解答 · Exercises & Answers

題目取自開源題庫 **aimacode/aima-exercises（MIT）** 3rd-ed 第 15 章（Probabilistic Reasoning over Time）。**出處分級**：練習 15.1 題庫有官方作者解 authorsanswer，本卡與官方一致（二階→一階可「不增加自由參數」地改寫）；練習 15.2 題庫僅有社群解（無官方），本卡解與社群解一致（umbrella 不動點 ≈ 0.8967、預測穩態 0.5）。延伸思考與 context engineering 類比為作者原創教學。

**練習 15.1 — 證明任何二階馬可夫過程都能改寫成一階（擴增狀態變數）。這能不能「不增加參數」地做到？** 〔✅ 官方作者解 authorsanswer，已比對一致〕

> **做法（狀態擴增）**：二階過程 `P(X_t | X_{t-1}, X_{t-2})` 依賴前兩步。定義新狀態 `Y_t = (X_t, X_{t-1})`（把「這一步＋上一步」綁成一個狀態）。則 `Y_t` 只依賴 `Y_{t-1}=(X_{t-1}, X_{t-2})`——因為 `Y_{t-1}` 已經含了 `X_{t-1}` 與 `X_{t-2}`，正好是算 `X_t` 需要的全部。所以 `P(Y_t | Y_{t-1})` 是**一階**的。∎<br>
> **能不能不增加參數？能——參數量其實不變**（官方作者解：沒有有效增加自由參數）：若 X 有 d 種值，原二階轉移表有 `d·d·d = d³` 個條目。擴增後 Y 有 `d²` 種值，一階轉移表看似 `d²·d²=d⁴`，但其中大量條目是**不合法的**（`Y_t=(X_t,X_{t-1})` 的第二格必須等於 `Y_{t-1}` 的第一格，否則機率為 0）。扣掉這些強制為 0 的，真正自由的參數仍是 `d³` 數量級——**不多也不少**。所以「化成一階」是**免費的表示法轉換**（參數量不變），代價只是狀態空間名目上變大。<br>
> **教學點**：這就是「**狀態＝歷史的充分摘要**」的操作版——只要把足夠的歷史塞進狀態定義，任何有限階馬可夫都能壓成一階。RNN／Transformer 把「多長的歷史塞進隱狀態/context」正是同一個取捨。

**練習 15.2 — umbrella world 的極限：(1) 一直看到帶傘，P(雨) 單調上升到一個不動點，求之；(2) 只給前兩次觀察往未來預測，P(r_{2+k}) 收斂到 0.5，證明之。** 〔社群解 community；本卡解已與社群解比對一致〕

> **(1) filtering 不動點**：設穩定後 `P(雨)=f`。一步 forward＝預測＋更新＋正規化。預測：`p = 0.7f + 0.3(1−f) = 0.4f + 0.3`。看到傘後更新（未正規化）：雨 `0.9p`、晴 `0.2(1−p)`；正規化 `f = 0.9p / (0.9p + 0.2(1−p))`。代入 `p=0.4f+0.3` 得 `0.28f² + 0.05f − 0.27 = 0`，正根 → **f ≈ 0.8967**。（直覺：傘是雨的強訊號但非 100%，所以信念升到約 0.897 就停，不會到 1。）一直帶傘時 P(雨) **單調上升**趨近此值（filtering 序列 0.818 → 0.883 → 0.895 → 0.8967…）。<br>
> **(2) 預測不動點 = 0.5**：往未來預測**沒有新證據**，只反覆套用轉移矩陣 `T = [[0.7,0.3],[0.3,0.7]]`。此矩陣**對稱（雙隨機）**，其穩態分布是**均勻**：解 `π = πT` 得 `π=(0.5, 0.5)`。所以不論起點，`P(r_{2+k})` 隨 k 增大**收斂到 0.5**。∎（直覺：沒有證據時，可逆的對稱轉移會把信念「洗」回最大不確定＝對半。）<br>
> **教學點**：**有證據時 filtering 收斂到一個被證據拉高的不動點（0.897）；沒證據時 prediction 收斂回轉移的穩態（0.5）。** 這對比正是「證據 vs 動態」拉鋸的縮影——也說明為何預測越遠越不可靠（資訊被轉移的混合效應洗掉）。

**練習 15.1 延伸思考 — 為什麼「一階」不是限制？** 〔作者延伸教學；非題庫題〕

> 因為「階數」是對**狀態定義**而言，不是對世界。只要把需要的歷史打包進狀態（15.1 的擴增），一階形式就能表達任意有限階相依。這跟 context engineering 同理：模型「只看 context window」不是限制，**限制在於你有沒有把對的歷史摘要進 context**。

::: en
Questions from the open-source **aimacode/aima-exercises (MIT)** Ch15; answers are the author's own derivations from AIMA §15.1–15.5. **15.1 — any second-order Markov process rewrites as first-order via state augmentation:** define `Y_t=(X_t,X_{t-1})`; then `Y_t` depends only on `Y_{t-1}=(X_{t-1},X_{t-2})`, which already carries everything needed for `X_t`, so `P(Y_t|Y_{t-1})` is first-order. *Parsimoniously?* Yes — no effective increase in free parameters (per the official authorsanswer): with d values, the original second-order table has ~d³ entries; the augmented state has d² values and a nominal d⁴ table, but most entries are forced to zero (the second slot of `Y_t` must equal the first slot of `Y_{t-1}`), leaving ~d³ free parameters — so it's a *free representational change* (same parameter count), only a nominally larger state space. This is the operational form of "state = sufficient summary of history": pack enough history into the state and any finite-order chain collapses to first-order (the same trade-off RNNs/Transformers make about how much history goes into the hidden state/context). **15.2 — umbrella limits:** (1) the filtering fixed point under endless umbrellas solves `0.28f²+0.05f−0.27=0` (from `f = 0.9p/(0.9p+0.2(1−p))`, `p=0.4f+0.3`), giving **f ≈ 0.8967** (the umbrella is strong but imperfect evidence, so belief rises to ~0.897, not 1), and P(rain) rises monotonically toward it; (2) forecasting with no new evidence just iterates the symmetric (doubly-stochastic) transition matrix `[[0.7,0.3],[0.3,0.7]]`, whose stationary distribution is uniform (`π=πT ⇒ π=(0.5,0.5)`), so `P(r_{2+k}) → 0.5` regardless of start — with evidence, filtering converges to an evidence-raised fixed point (0.897); without evidence, prediction washes back to the transition's stationary mixing (0.5), which is why far-future prediction is unreliable. **Extension:** "first-order" isn't a limitation — order is about the *state definition*, not the world; pack the right history into the state (15.1) and first-order expresses any finite-order dependence, exactly as "the model only sees the context window" is limited only by whether you summarized the right history into context.
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）3rd-ed Ch15（`15-Probabilistic-Reasoning-Over-Time`）ex_1 / ex_2（＝本卡 15.1 / 15.2；2026-12-26 閱覽，2026-12-28 核對官方解狀態並更正數值）。**ex_1（二階→一階）題庫有官方作者解 authorsanswer，本卡與官方一致（可不增加自由參數地改寫）**；**ex_2（umbrella 極限）題庫僅有社群解（無官方）**，本卡解已與社群解比對一致：**filtering 不動點解 0.28f²+0.05f−0.27=0 得 f ≈ 0.8967**（2026-12-28 更正原稿誤值 0.8673；社群解與數值迭代均為 0.8967），預測穩態 0.5。延伸思考為作者原創。Questions © aima-exercises (MIT); ex_1 matches the official authorsanswer; ex_2 is community-only and the card's fixed point was corrected to 0.8967 (verified against the community answer's identical quadratic), prediction limit 0.5.
:::

## 一句話帶走 · Takeaway

時序推理不是「又一種機率」，而是替信念**加上時間維度**：用**一階馬可夫假設**把整段歷史壓成「當下狀態」（狀態＝歷史的充分摘要），用**感測器假設**讓證據只由當下狀態產生，於是一個模型只要**先驗＋轉移＋感測**三樣。四個推論任務回答四種時間問題——**filtering（現在）、prediction（未來）、smoothing（修過去）、Viterbi（最可能整段路徑）**；三種模型 **HMM／Kalman／粒子濾波** 是同一條「預測＋更新」遞迴的不同實作，差別只在狀態是離散、連續、還是因子化。最該帶走的橋：**filtering ＝ 今天串流式更新信念的祖先，狀態 ＝ context 的無失真摘要**——抓對狀態，過去就可以忘掉。

::: en
Temporal reasoning isn't "another probability" — it adds a *time dimension* to belief: the first-order Markov assumption compresses all history into the current state (state = a sufficient summary of history), the sensor assumption makes evidence depend only on the current state, so a model needs just prior + transition + sensor. Four inference tasks answer four time-questions — filtering (now), prediction (future), smoothing (revise the past), Viterbi (most likely whole path); three models (HMM / Kalman / particle filter) are one predict-and-update recursion realized over discrete, continuous, or factored state. The bridge to keep: *filtering is the ancestor of today's streaming belief updates, and the state is the lossless-enough summary of context* — get the state right and you can forget the past.
:::
