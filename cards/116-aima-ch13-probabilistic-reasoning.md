---
id: "116"
slug: aima-ch13-probabilistic-reasoning
tag: AI/AIMA
title: "AIMA Ch13：機率推理——貝氏網路用「圖的結構」吃掉 full joint 的指數爆炸，只存每個節點對父母的小表就還原整張聯合分布"
title_en: "AIMA Ch13: Probabilistic Reasoning — Bayesian Networks Use Graph Structure to Beat the Full Joint's Exponential Blow-up, Storing Only Each Node's Small Table over Its Parents to Recover the Whole Joint"
title_short: AIMA Ch13 機率推理·貝氏網路
summary: 我的統整觀點：Ch12 給了機率這把尺，也留下一個痛點——full joint 隨變數指數爆炸（n 個布林變數要 2ⁿ 格）。Ch13 的答案是把「獨立性」畫成一張圖：貝氏網路＝一個有向無環圖（DAG，箭頭＝直接影響）＋每個節點一張「給定父母」的條件機率表（CPT）。關鍵定理：整張 full joint ＝ 把每個節點的 CPT 乘起來，`P(x_1..x_n)=∏ P(x_i|parents(x_i))`——所以只要存局部小表就能還原全域聯合分布，經典的 5 變數警報器網路把 31 個自由數字壓成 10 個。圖還直接讀出獨立性：d-分離／馬可夫毯告訴你「看到誰、誰就被擋開」，其中最反直覺的是 explaining away（看到警報又聽到地震，竊盜的嫌疑反而下降）。算查詢有兩路：精確推論（列舉 enumeration、變數消去 variable elimination，把共用因子只算一次）；變數一多就改近似推論（拒絕抽樣、概似加權、吉布斯／MCMC）。一句話：貝氏網路是「用結構換算力」——把專家對因果的了解寫成圖，指數問題就被壓成一串局部小表，這正是今天機率圖模型、因果推論、可解釋 AI 的共同祖先。
summary_en: "My unifying view: Ch12 gave us probability as a ruler but left a pain point — the full joint explodes exponentially (n Booleans need 2ⁿ cells). Ch13's answer is to draw independence as a graph: a Bayesian network = a directed acyclic graph (DAG; arrows = direct influence) + one conditional probability table (CPT) per node over its parents. The key theorem: the whole full joint = the product of the CPTs, `P(x_1..x_n)=∏ P(x_i|parents(x_i))` — so storing local tables recovers the global joint; the classic 5-variable alarm network compresses 31 free numbers into 10. The graph also reads off independence directly: d-separation / the Markov blanket tell you who, once observed, blocks whom — the most counter-intuitive being explaining away (seeing the alarm and also hearing of an earthquake lowers the suspicion of burglary). Queries have two routes: exact inference (enumeration, variable elimination — compute shared factors once); when variables grow, switch to approximate inference (rejection sampling, likelihood weighting, Gibbs/MCMC). In one line: a Bayesian network trades structure for compute — write an expert's causal knowledge as a graph and the exponential problem collapses into a string of local tables — the shared ancestor of today's probabilistic graphical models, causal inference, and explainable AI."
links: []
---
## 🦞 5A10 縱貫導覽 · 5A10's Through-Line

**🦞 嗨，我是 5A10。** 開始這一章前，先給你一條**縱貫線**——看 Ch13 在整套 AIMA 的哪裡、從哪來、往哪去。這套講義是一條連續的故事，不是零散章節：

<figure class="lesson-hero" style="margin:8px 0 14px">
<svg viewBox="0 0 720 240" width="100%" role="img" aria-label="5A10 的 AIMA 縱貫導覽:全書是一條表示法階梯。左段是上一章 第 12 章 量化不確定性,用機率當尺把我有多相信變成數字,但 full joint 大表隨變數指數爆炸。中間經過一個轉折 把獨立性畫成圖,來到你現在這一章 第 13 章 貝氏網路,用有向無環圖加每節點一張條件機率表,連乘還原整張聯合分布、壓掉指數。右段往時序推理第 14 章(隱馬可夫、卡爾曼濾波)、決策第 15 到 17 章延伸。5A10 在最左邊帶路。">
<rect x="0" y="0" width="720" height="240" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">5A10 的 AIMA 縱貫導覽：全書是一條「表示法階梯」</text>
<g font-family="Helvetica,Arial,sans-serif">
<image href="../assets/acro-5a10.png" x="18" y="92" width="74" height="80"/>
<text x="55" y="186" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">5A10 帶路</text>
<!-- spine -->
<line x1="104" y1="118" x2="700" y2="118" stroke="#2A335E" stroke-width="3"/>
<!-- left: Ch12 -->
<rect x="110" y="80" width="202" height="76" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="211" y="102" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">Ch12 量化不確定性</text>
<text x="211" y="122" text-anchor="middle" fill="#8892b0" font-size="10">機率當尺記信念</text>
<text x="211" y="138" text-anchor="middle" fill="#8892b0" font-size="10">full joint 是地基</text>
<text x="211" y="152" text-anchor="middle" fill="#e39a95" font-size="10">但 2ⁿ 指數爆炸</text>
<!-- transition arrow -->
<path d="M314,118 H346" fill="none" stroke="#F2C14E" stroke-width="2.5" marker-end="url(#tl13)"/>
<defs><marker id="tl13" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#F2C14E"/></marker></defs>
<text x="358" y="70" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">把獨立性畫成圖</text>
<text x="358" y="172" text-anchor="middle" fill="#e6cf92" font-size="9">用結構壓指數</text>
<!-- center: Ch13 YOU ARE HERE -->
<rect x="350" y="82" width="160" height="72" rx="10" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="430" y="104" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">Ch13 貝氏網路</text>
<text x="430" y="122" text-anchor="middle" fill="#9fd9b0" font-size="10">DAG＋CPT 連乘</text>
<text x="430" y="142" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">【你在這】</text>
<path d="M512,118 H540" fill="none" stroke="#6b76a8" stroke-width="2.5" marker-end="url(#tr13)"/>
<defs><marker id="tr13" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#6b76a8"/></marker></defs>
<!-- right: Ch14-17 -->
<rect x="544" y="80" width="160" height="76" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="624" y="102" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">Ch14→17</text>
<text x="624" y="122" text-anchor="middle" fill="#8892b0" font-size="10">時序推理（HMM／</text>
<text x="624" y="138" text-anchor="middle" fill="#8892b0" font-size="10">卡爾曼）→決策</text>
<text x="624" y="152" text-anchor="middle" fill="#9fd9b0" font-size="10">讓信念隨時間走</text>
<text x="360" y="212" text-anchor="middle" fill="#8892b0" font-size="10">同一條主線：每一章都在升級「能表示什麼」——從真假、到物件關係、到帶信念度、再到帶因果結構的信念網路。</text>
</g>
</svg>
<figcaption>↑ <strong>縱貫線</strong>：AIMA 是一條連續的<strong>表示法階梯</strong>。<strong>從哪來</strong>→ <a href="/acrobuster-lessons/lessons/115-aima-ch12-quantifying-uncertainty.html">Ch12 量化不確定性</a>（用機率當尺，但 full joint 隨變數 2ⁿ 指數爆炸）；<strong style="color:#34C759">你在這</strong>→ Ch13 把「獨立性」畫成一張圖（DAG＋每節點一張 CPT），連乘就還原整張聯合分布，指數爆炸被壓成一串局部小表；<strong>往哪去</strong>→ <a href="/acrobuster-lessons/lessons/117-aima-ch14-temporal-reasoning.html">Ch14 時序推理</a>（隱馬可夫 HMM／卡爾曼濾波，讓信念隨時間走）→ Ch15–17 決策。<span class="en">The through-line: AIMA is one continuous representation ladder. From: <a href="/acrobuster-lessons/lessons/115-aima-ch12-quantifying-uncertainty.html">Ch12 quantifying uncertainty</a> (probability as a ruler, but the full joint blows up as 2ⁿ). You are here: Ch13 draws independence as a graph (DAG + one CPT per node) so the product recovers the whole joint, collapsing the exponential into local tables. To: <a href="/acrobuster-lessons/lessons/117-aima-ch14-temporal-reasoning.html">Ch14 temporal reasoning</a> (HMM / Kalman filter — belief over time) → Ch15–17 decisions.</span></figcaption>
</figure>

**🦞 5A10 的三句話導覽** — **① 從哪來**：Ch12 給了機率這把尺，把「我有多相信」變成 0–1 的數字；地基是 full joint 大表，理論上萬能，但格數隨變數**指數爆炸**（n 個布林變數要 2ⁿ 格），根本存不下。**② 你在這**：Ch13 的答案是把「**獨立性**」畫成一張**圖**——貝氏網路＝有向無環圖（DAG，箭頭＝直接影響）＋每個節點一張「給定父母」的條件機率表（CPT）；關鍵定理是**整張 full joint ＝ 把每節點 CPT 連乘**，所以只存局部小表就還原全域聯合分布（警報器 31 個數字壓成 10 個）。圖還直接讀出獨立性（d-分離／馬可夫毯），最反直覺的是 **explaining away**。**③ 往哪去**：Ch14 讓信念**隨時間**走（HMM／卡爾曼濾波），再接 Ch15–17 的決策。**一句話**：全書是一條**表示法階梯**，Ch13 是「用結構換算力」把機率算得動的那一階。

::: en
**🦞 Hi, I'm 5A10.** Before we start, here's the *through-line* — where Ch13 sits in the whole AIMA arc. This course is one continuous story, not scattered chapters. **① From:** Ch12 gave probability as a ruler (belief as a 0–1 number); the foundation is the full joint table — omnipotent in theory but *exponentially* large (n Booleans need 2ⁿ cells), so it can't be stored. **② You are here:** Ch13's answer is to draw *independence* as a *graph* — a Bayesian network = a DAG (arrows = direct influence) + one conditional probability table (CPT) per node over its parents; the key theorem is that the *whole full joint = the product of the CPTs*, so local tables recover the global joint (the alarm network compresses 31 numbers into 10). The graph also reads off independence (d-separation / Markov blanket), the most counter-intuitive being *explaining away*. **③ To:** Ch14 makes belief move *over time* (HMM / Kalman filter), then Ch15–17 decisions. In one line: the whole book is a *representation ladder*, and Ch13 is the step that trades structure for compute to make probability tractable.
:::

::: src
出處 Source：縱貫導覽為本站作者原創的全書脈絡統整（5A10 敘事），對應 AIMA 4th ed. 各章定位；表示法階梯觀點為作者論述。Author's original through-line overview (5A10 narration) of the AIMA 4e arc; the representation-ladder framing is the author's.
:::

## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/116-aima-ch13-probabilistic-reasoning.png?v=5" alt="ACROBUSTER AIMA Ch13 圖卡：貝氏網路＝用圖的結構壓掉 full joint 的指數爆炸。四格重點：DAG 箭頭＝直接影響、連乘定理用局部小表還原整張聯合分布（P(x1..xn)=∏P(xi|父母)，警報器 31 個數字壓成 10 個）、d-分離光看圖讀出獨立、推論分精確（列舉／變數消去）與近似（拒絕／概似加權／MCMC）。一句話：貝氏網路＝用結構換算力也換信任，explaining away＝證據互相解釋，是 PGM／因果 AI 祖先。" />
</figure>

<figure class="lesson-hero">
<svg viewBox="0 0 720 250" width="100%" role="img" aria-label="貝氏網路概觀圖:Ch12 的 full joint 對 5 個布林變數要 31 個自由數字、會指數爆炸。貝氏網路把它換成一張有向無環圖加每個節點的條件機率表 CPT,只要 10 個數字就還原整張聯合分布。核心公式:聯合分布等於每個節點給定父母的 CPT 連乘。圖還能直接讀出獨立性(d-分離、馬可夫毯),算查詢分精確推論與近似抽樣兩路。">
<rect x="0" y="0" width="720" height="250" rx="16" fill="#0F1535"/>
<text x="360" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">貝氏網路：用「圖的結構」壓掉 full joint 的指數爆炸</text>
<g font-family="Helvetica,Arial,sans-serif">
<rect x="40" y="58" width="250" height="60" rx="10" fill="#3a1513" stroke="#E74238"/>
<text x="165" y="82" text-anchor="middle" fill="#e39a95" font-size="12" font-weight="700">Ch12：full joint 大表</text>
<text x="165" y="102" text-anchor="middle" fill="#e39a95" font-size="11">5 變數要 31 個自由數字 → 爆炸</text>
<text x="310" y="92" text-anchor="middle" fill="#F2C14E" font-size="20" font-weight="700">→</text>
<rect x="330" y="58" width="350" height="60" rx="10" fill="#13351f" stroke="#34C759"/>
<text x="505" y="82" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">Ch13：DAG ＋ 每節點一張 CPT</text>
<text x="505" y="102" text-anchor="middle" fill="#9fd9b0" font-size="11">同一個警報器網路只要 10 個數字</text>
<rect x="40" y="134" width="640" height="40" rx="10" fill="#1b2550" stroke="#2A335E"/>
<text x="360" y="159" text-anchor="middle" fill="#F5F7FC" font-size="13" font-weight="700">核心定理：聯合分布 ＝ 每個節點「給定父母」的 CPT 連乘（chain rule）</text>
<rect x="40" y="186" width="310" height="48" rx="10" fill="#101838" stroke="#2A335E"/>
<text x="195" y="206" text-anchor="middle" fill="#F5F7FC" font-size="11" font-weight="700">圖直接讀出獨立性</text>
<text x="195" y="224" text-anchor="middle" fill="#8892b0" font-size="10">d-分離 · 馬可夫毯 · explaining away</text>
<rect x="370" y="186" width="310" height="48" rx="10" fill="#101838" stroke="#2A335E"/>
<text x="525" y="206" text-anchor="middle" fill="#F5F7FC" font-size="11" font-weight="700">算查詢兩路</text>
<text x="525" y="224" text-anchor="middle" fill="#8892b0" font-size="10">精確：列舉／變數消去　近似：抽樣／MCMC</text>
</g>
</svg>
<figcaption>貝氏網路＝<strong>有向無環圖（DAG）</strong>＋每個節點一張<strong>條件機率表（CPT）</strong>。它把 Ch12 會爆炸的 full joint，換成「只存局部小表、用連乘還原全域」——結構省下了算力。<span class="en">A Bayesian network = a directed acyclic graph (DAG) + one conditional probability table (CPT) per node. It replaces Ch12's exploding full joint with "store local tables, recover the global joint by a product" — structure bought back compute.</span></figcaption>
</figure>

**為什麼要圖（§13.1–13.2）**——Ch12 的 full joint 理論萬能卻 2ⁿ 爆炸、也估不準。貝氏網路的洞見：**真實世界的變數多半只被少數幾個「直接原因」影響**，其餘都是間接的。把「X 直接影響 Y」畫成箭頭 `X→Y`，整張因果關係就成了一個 DAG；每個節點只需記「**給定它的父母**，自己各值的機率」＝CPT。這樣局部的小表合起來，就定義了整張 full joint。

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 340" width="100%" role="img" aria-label="經典警報器貝氏網路:兩個根節點 竊盜 Burglary 機率 0.001 與 地震 Earthquake 機率 0.002,兩者都指向 警報 Alarm。Alarm 的 CPT 依竊盜與地震四種組合給值:都真 0.95、只竊盜 0.94、只地震 0.29、都假 0.001。Alarm 再指向 John 打電話(警報真 0.90、假 0.05)與 Mary 打電話(警報真 0.70、假 0.01)。整個網路只用 10 個數字,就取代 full joint 的 31 個。">
<rect x="0" y="0" width="720" height="340" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">經典「警報器」貝氏網路：10 個數字取代 31 個</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- nodes -->
<circle cx="190" cy="92" r="34" fill="#101838" stroke="#E74238" stroke-width="2"/><text x="190" y="88" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">竊盜</text><text x="190" y="104" text-anchor="middle" fill="#8892b0" font-size="9">B .001</text>
<circle cx="520" cy="92" r="34" fill="#101838" stroke="#E74238" stroke-width="2"/><text x="520" y="88" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">地震</text><text x="520" y="104" text-anchor="middle" fill="#8892b0" font-size="9">E .002</text>
<circle cx="355" cy="178" r="36" fill="#13351f" stroke="#34C759" stroke-width="2"/><text x="355" y="182" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">警報</text>
<circle cx="220" cy="278" r="34" fill="#101838" stroke="#2A335E" stroke-width="2"/><text x="220" y="274" text-anchor="middle" fill="#F5F7FC" font-size="11" font-weight="700">John打</text><text x="220" y="290" text-anchor="middle" fill="#8892b0" font-size="9">J</text>
<circle cx="490" cy="278" r="34" fill="#101838" stroke="#2A335E" stroke-width="2"/><text x="490" y="274" text-anchor="middle" fill="#F5F7FC" font-size="11" font-weight="700">Mary打</text><text x="490" y="290" text-anchor="middle" fill="#8892b0" font-size="9">M</text>
<!-- arrows -->
<defs><marker id="ar" markerWidth="11" markerHeight="11" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#6b76a8"/></marker></defs>
<path d="M214,117 L331,160" fill="none" stroke="#6b76a8" stroke-width="2" marker-end="url(#ar)"/>
<path d="M496,117 L379,160" fill="none" stroke="#6b76a8" stroke-width="2" marker-end="url(#ar)"/>
<path d="M333,205 L242,258" fill="none" stroke="#6b76a8" stroke-width="2" marker-end="url(#ar)"/>
<path d="M377,205 L468,258" fill="none" stroke="#6b76a8" stroke-width="2" marker-end="url(#ar)"/>
<!-- alarm CPT -->
<rect x="470" y="150" width="226" height="92" rx="8" fill="#101838" stroke="#2A335E"/>
<text x="583" y="168" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">警報 CPT：P(警報=真 | 竊盜,地震)</text>
<text x="583" y="186" text-anchor="middle" fill="#8892b0" font-size="10">竊盜真·地震真 → .95　竊盜真·地震假 → .94</text>
<text x="583" y="202" text-anchor="middle" fill="#8892b0" font-size="10">竊盜假·地震真 → .29　竊盜假·地震假 → .001</text>
<text x="583" y="224" text-anchor="middle" fill="#8892b0" font-size="10">John：警報真 .90／假 .05　Mary：真 .70／假 .01</text>
<text x="583" y="238" text-anchor="middle" fill="#8892b0" font-size="9">（根節點 竊盜 .001、地震 .002）</text>
<!-- count -->
<rect x="24" y="300" width="672" height="30" rx="8" fill="#13351f" stroke="#34C759"/>
<text x="360" y="320" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">數字量：竊盜1 ＋ 地震1 ＋ 警報4 ＋ John2 ＋ Mary2 ＝ 10　（full joint 要 2⁵−1 ＝ 31）</text>
</g>
</svg>
<figcaption>↑ 箭頭＝<strong>直接影響</strong>：竊盜、地震直接影響<strong style="color:#34C759">警報</strong>；警報才影響 John／Mary 打不打電話。每個節點只記「給定父母」的 CPT——整張網路 <strong style="color:#34C759">10 個數字</strong>就取代 full joint 的 <strong>31 個</strong>。這正是「結構換算力」。<span class="en">Arrows = direct influence: Burglary and Earthquake directly affect the Alarm; only the Alarm affects whether John/Mary call. Each node stores a CPT over its parents — 10 numbers replace the full joint's 31. Structure traded for compute. Author's redraw of R&N 4e §13.2's canonical alarm network.</span></figcaption>
</figure>

> 我的統整：貝氏網路的真正主張是**「把專家對因果結構的了解，變成可計算的省力」**。你不必知道整張 2ⁿ 大表，只要回答一串**局部問題**（「這件事直接由誰造成？給定那幾個因，它多常發生？」），網路就幫你把全域聯合分布拼回來。這跟我做 trustworthy 代理的信念完全一致：**結構與局部可檢查的知識，勝過一個不可解釋的大黑盒**。

::: en
**Why a graph (§13.1–13.2).** Ch12's full joint is omnipotent but 2ⁿ. The Bayesian-network insight: most real-world variables are directly influenced by only a few *direct causes*. Draw "X directly affects Y" as `X→Y` and the causal structure becomes a DAG; each node records only "given its parents, the probability of each of its own values" = a CPT. The local tables together define the whole full joint. My point: a Bayesian network turns *an expert's knowledge of causal structure into computational savings* — you never need the 2ⁿ table, only answers to local questions ("what directly causes this? how often, given those causes?"), and the net reassembles the global joint. This matches my trustworthy-agent stance: structured, locally checkable knowledge beats one inexplicable black box.
:::

::: src
出處 Source：AIMA 4th ed. §13.1–13.2（representing knowledge in an uncertain domain; the semantics of Bayesian networks）；警報器網路數值為課本經典示例，作者重繪。Figure redrawn by the author from R&N 4e §13.2's canonical burglary-alarm network.
:::

---

**連乘定理：圖怎麼還原 full joint（§13.2）**——貝氏網路的語義只有一條式子：**整張聯合分布 ＝ 每個節點 CPT 的連乘**，`P(x_1,…,x_n) = ∏ P(x_i | parents(x_i))`。想知道某個完整情境的機率？把每個節點「在這情境下、給定它父母」的那一格查出來相乘即可。

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 210" width="100%" role="img" aria-label="連乘定理演算:算 警報響了、John 打了、Mary 打了,但沒竊盜也沒地震 的聯合機率。把五個節點各自 給定父母 的那一格相乘:沒竊盜 0.999 乘 沒地震 0.998 乘 警報給定兩者皆假為真 0.001 乘 John給定警報真 0.90 乘 Mary給定警報真 0.70,約等於 0.00063。只查五格相乘,不必碰整張大表。">
<rect x="0" y="0" width="720" height="210" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">查一個完整情境：只要「五格相乘」</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="11">
<text x="360" y="52" text-anchor="middle" fill="#9fd9b0" font-size="11">情境：警報響、John 打、Mary 打，但「沒竊盜、沒地震」</text>
<rect x="40" y="66" width="120" height="56" rx="8" fill="#101838" stroke="#2A335E"/><text x="100" y="88" text-anchor="middle" fill="#F5F7FC" font-weight="700">沒竊盜</text><text x="100" y="108" text-anchor="middle" fill="#9fd9b0">0.999</text>
<text x="170" y="98" text-anchor="middle" fill="#F2C14E" font-size="15">×</text>
<rect x="184" y="66" width="120" height="56" rx="8" fill="#101838" stroke="#2A335E"/><text x="244" y="88" text-anchor="middle" fill="#F5F7FC" font-weight="700">沒地震</text><text x="244" y="108" text-anchor="middle" fill="#9fd9b0">0.998</text>
<text x="314" y="98" text-anchor="middle" fill="#F2C14E" font-size="15">×</text>
<rect x="328" y="66" width="140" height="56" rx="8" fill="#13351f" stroke="#34C759"/><text x="398" y="86" text-anchor="middle" fill="#34C759" font-weight="700">警報真|兩者假</text><text x="398" y="108" text-anchor="middle" fill="#9fd9b0">0.001</text>
<text x="478" y="98" text-anchor="middle" fill="#F2C14E" font-size="15">×</text>
<rect x="492" y="66" width="98" height="56" rx="8" fill="#101838" stroke="#2A335E"/><text x="541" y="86" text-anchor="middle" fill="#F5F7FC" font-weight="700">John|警報真</text><text x="541" y="108" text-anchor="middle" fill="#9fd9b0">0.90</text>
<text x="600" y="98" text-anchor="middle" fill="#F2C14E" font-size="15">×</text>
<rect x="614" y="66" width="82" height="56" rx="8" fill="#101838" stroke="#2A335E"/><text x="655" y="86" text-anchor="middle" fill="#F5F7FC" font-weight="700">Mary|真</text><text x="655" y="108" text-anchor="middle" fill="#9fd9b0">0.70</text>
<rect x="210" y="146" width="300" height="42" rx="10" fill="#13351f" stroke="#34C759"/>
<text x="360" y="166" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">＝ 0.999·0.998·0.001·0.90·0.70 ≈ 0.00063</text>
<text x="360" y="182" text-anchor="middle" fill="#8892b0" font-size="10">只查五格、相乘一次——不必碰整張 full joint</text>
</g>
</svg>
<figcaption>↑ 連乘定理的實算：任一完整情境的機率＝把每個節點「給定父母」的那一格查出來相乘。<strong>警報誤響、兩人都打來、卻沒竊盜沒地震</strong> 的機率 ≈ <strong style="color:#34C759">0.00063</strong>。想算「只觀察到部分變數」的查詢，就把沒觀察的變數加掉（邊際化）——那就是下一段的推論。<span class="en">The chain rule in action: any full scenario's probability = the product of each node's "given-parents" cell. P(alarm, John, Mary, ¬burglary, ¬earthquake) ≈ 0.00063. For queries with only partial evidence, sum out the unobserved variables (marginalization) — that's inference, next. Author's worked figure of R&N 4e §13.2.</span></figcaption>
</figure>

::: src
出處 Source：AIMA 4th ed. §13.2（the chain rule / factored joint）；數值取自課本警報器 CPT，作者演算重繪。Author's worked figure from R&N 4e §13.2's alarm CPTs.
:::

---

**圖直接讀出獨立性：d-分離與 explaining away（§13.3）**——不必動數字，光看圖就能判「給定某些證據後，A 和 B 還相不相關」。規則核心是**三種連接**與一個反直覺現象：

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 300" width="100%" role="img" aria-label="d-分離三種連接:一、鏈狀 A 到 B 到 C,觀察中間的 B 就把 A 與 C 擋開。二、分叉 A 左 B 右 C 共用上方父節點,觀察共同原因就把兩個結果擋開。三、對撞 A 與 C 共同指向下方 B(collider),預設擋開,但一旦觀察到對撞點 B 或其後代,A 與 C 反而變相關,這就是 explaining away。底部舉例:看到警報響(對撞點)又聽到地震,竊盜的嫌疑反而下降。">
<rect x="0" y="0" width="720" height="300" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">看圖判獨立：三種連接 ＋ explaining away</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="11">
<!-- chain -->
<text x="130" y="56" text-anchor="middle" fill="#9fd9b0" font-size="11" font-weight="700">① 鏈狀 A→B→C</text>
<circle cx="70" cy="90" r="18" fill="#101838" stroke="#2A335E"/><text x="70" y="94" text-anchor="middle" fill="#F5F7FC">A</text>
<circle cx="130" cy="90" r="18" fill="#3a2f10" stroke="#F2C14E"/><text x="130" y="94" text-anchor="middle" fill="#F2C14E">B</text>
<circle cx="190" cy="90" r="18" fill="#101838" stroke="#2A335E"/><text x="190" y="94" text-anchor="middle" fill="#F5F7FC">C</text>
<path d="M88,90 H112" stroke="#6b76a8" stroke-width="2"/><path d="M148,90 H172" stroke="#6b76a8" stroke-width="2"/>
<text x="130" y="130" text-anchor="middle" fill="#8892b0" font-size="10">觀察中間 B → A、C 被擋開</text>
<!-- fork -->
<text x="360" y="56" text-anchor="middle" fill="#9fd9b0" font-size="11" font-weight="700">② 分叉 A←B→C</text>
<circle cx="360" cy="78" r="18" fill="#3a2f10" stroke="#F2C14E"/><text x="360" y="82" text-anchor="middle" fill="#F2C14E">B</text>
<circle cx="310" cy="118" r="18" fill="#101838" stroke="#2A335E"/><text x="310" y="122" text-anchor="middle" fill="#F5F7FC">A</text>
<circle cx="410" cy="118" r="18" fill="#101838" stroke="#2A335E"/><text x="410" y="122" text-anchor="middle" fill="#F5F7FC">C</text>
<path d="M348,92 L322,106" stroke="#6b76a8" stroke-width="2"/><path d="M372,92 L398,106" stroke="#6b76a8" stroke-width="2"/>
<text x="360" y="150" text-anchor="middle" fill="#8892b0" font-size="10">觀察共同原因 B → A、C 被擋開</text>
<!-- collider -->
<text x="600" y="56" text-anchor="middle" fill="#9fd9b0" font-size="11" font-weight="700">③ 對撞 A→B←C</text>
<circle cx="550" cy="78" r="18" fill="#101838" stroke="#2A335E"/><text x="550" y="82" text-anchor="middle" fill="#F5F7FC">A</text>
<circle cx="650" cy="78" r="18" fill="#101838" stroke="#2A335E"/><text x="650" y="82" text-anchor="middle" fill="#F5F7FC">C</text>
<circle cx="600" cy="118" r="18" fill="#3a1513" stroke="#E74238"/><text x="600" y="122" text-anchor="middle" fill="#e39a95">B</text>
<path d="M562,92 L588,106" stroke="#6b76a8" stroke-width="2"/><path d="M638,92 L612,106" stroke="#6b76a8" stroke-width="2"/>
<text x="600" y="150" text-anchor="middle" fill="#8892b0" font-size="10">預設擋開；觀察對撞點 B → A、C 反而相關</text>
<!-- explaining away box -->
<rect x="40" y="176" width="640" height="104" rx="10" fill="#101838" stroke="#E74238"/>
<text x="360" y="198" text-anchor="middle" fill="#e39a95" font-size="12" font-weight="700">反直覺重點：explaining away（解釋消去）</text>
<text x="360" y="222" text-anchor="middle" fill="#F5F7FC" font-size="11">警報（對撞點）同時被「竊盜」與「地震」指向。平時竊盜、地震互不相關；</text>
<text x="360" y="242" text-anchor="middle" fill="#F5F7FC" font-size="11">但一旦「警報響了」被觀察到，兩者就變相關——</text>
<text x="360" y="264" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">再聽到「地震」，就「解釋掉」了警報 → 竊盜的嫌疑反而下降。</text>
</g>
</svg>
<figcaption>↑ <strong>d-分離</strong>三規則：鏈狀／分叉——<strong>觀察中間點就擋開</strong>兩端；對撞（collider）相反——<strong>觀察對撞點反而把兩端接通</strong>。後者造就 <strong style="color:#E74238">explaining away</strong>：看到警報又聽到地震，竊盜嫌疑下降。這是貝氏網路最招牌、純邏輯學不來的推理。<span class="en">d-separation in three rules: chain/fork — observing the middle blocks the ends; collider — observing it instead connects the ends. The latter gives explaining away: alarm + news of an earthquake lowers suspicion of burglary. The signature inference a Bayesian network does and pure logic cannot. Author's figure of R&N 4e §13.3.</span></figcaption>
</figure>

> 我的統整：**explaining away 是貝氏網路送給 trustworthy AI 的禮物**——它示範了「一條證據如何改變另一條證據的分量」。RAG 裡多篇文件互相佐證或互相抵銷、代理面對衝突來源時該信誰，本質都是同一件事：**證據之間不是獨立相加，而是會互相解釋**。馬可夫毯（一個節點的父母＋小孩＋小孩的其他父母）則是「要預測某節點，只需看它周圍這一圈」——這就是局部計算、可解釋的根。

::: en
**Reading independence off the graph (§13.3).** Without touching numbers, the graph tells you whether A and B remain related given some evidence. The core: three connections — *chain* `A→B→C` and *fork* `A←B→C` are blocked by observing the middle; a *collider* `A→B←C` is the opposite — observing B (or its descendants) *connects* A and C. That yields *explaining away*: burglary and earthquake are independent, but once the alarm is observed they become dependent, so hearing of an earthquake *explains away* the alarm and lowers suspicion of burglary. My point: explaining away is the Bayesian network's gift to trustworthy AI — it shows how one piece of evidence changes the weight of another; RAG documents that corroborate or cancel, an agent deciding whom to trust among conflicting sources — all are the same thing: evidence is not independently additive, it explains itself away. The Markov blanket (a node's parents + children + children's other parents) says "to predict a node, look only at the ring around it" — the root of local, explainable computation.
:::

::: src
出處 Source：AIMA 4th ed. §13.3（conditional independence relations / d-separation, explaining away, Markov blanket），作者改寫重述。「explaining away＝證據互相解釋＝RAG 衝突來源的祖先」為作者原創論述。Paraphrased from R&N 4e §13.3; the "explaining away = evidence explains itself away = ancestor of RAG conflicting-source handling" bridge is the author's.
:::

---

**算查詢：精確推論 vs 近似推論（§13.4–13.5）**——有了網路，怎麼回答「給定 John 和 Mary 都打來，竊盜的機率？」兩條路——

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 280" width="100%" role="img" aria-label="推論兩路對照流程圖。精確推論:列舉 enumeration 把沒觀察的變數照連乘式加掉,但會重複算共用因子;變數消去 variable elimination 把共用因子只算一次、存成中間表,快很多;適用網路不太大。近似推論:當網路大、精確推論太慢時改抽樣。拒絕抽樣照網路生成完整樣本、丟掉和證據不合的;概似加權固定證據、用權重補償,不浪費樣本;吉布斯抽樣 MCMC 每次只重抽一個變數、沿馬可夫鏈收斂到後驗。底線:小網路用精確、大網路用抽樣。">
<rect x="0" y="0" width="720" height="280" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">算查詢兩路：網路小用精確、網路大用近似</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="11">
<!-- exact -->
<rect x="30" y="48" width="320" height="210" rx="12" fill="#13351f" stroke="#34C759"/>
<text x="190" y="70" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">精確推論（網路不太大）</text>
<rect x="48" y="84" width="284" height="74" rx="8" fill="#101838" stroke="#2A335E"/>
<text x="190" y="104" text-anchor="middle" fill="#F5F7FC" font-size="11" font-weight="700">列舉 enumeration</text>
<text x="190" y="124" text-anchor="middle" fill="#8892b0" font-size="10">把沒觀察的變數照連乘式加掉</text>
<text x="190" y="142" text-anchor="middle" fill="#e39a95" font-size="10">缺點：共用因子被重複計算</text>
<rect x="48" y="168" width="284" height="80" rx="8" fill="#13351f" stroke="#34C759"/>
<text x="190" y="188" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">變數消去 variable elimination</text>
<text x="190" y="208" text-anchor="middle" fill="#9fd9b0" font-size="10">共用因子只算一次、存成中間表</text>
<text x="190" y="226" text-anchor="middle" fill="#9fd9b0" font-size="10">由內而外相乘＋加掉，快很多</text>
<text x="190" y="242" text-anchor="middle" fill="#8892b0" font-size="9">（最壞仍指數，但實務上常可行）</text>
<!-- approx -->
<rect x="370" y="48" width="320" height="210" rx="12" fill="#3a2f10" stroke="#F2C14E"/>
<text x="530" y="70" text-anchor="middle" fill="#F2C14E" font-size="13" font-weight="700">近似推論（網路大 / 太慢）</text>
<rect x="388" y="84" width="284" height="48" rx="8" fill="#101838" stroke="#2A335E"/>
<text x="530" y="103" text-anchor="middle" fill="#F5F7FC" font-size="11" font-weight="700">拒絕抽樣 rejection</text>
<text x="530" y="121" text-anchor="middle" fill="#8892b0" font-size="10">生成完整樣本、丟掉與證據不合的（浪費）</text>
<rect x="388" y="138" width="284" height="48" rx="8" fill="#101838" stroke="#2A335E"/>
<text x="530" y="157" text-anchor="middle" fill="#F5F7FC" font-size="11" font-weight="700">概似加權 likelihood weighting</text>
<text x="530" y="175" text-anchor="middle" fill="#8892b0" font-size="10">固定證據、用權重補償，不浪費樣本</text>
<rect x="388" y="192" width="284" height="56" rx="8" fill="#3a2f10" stroke="#F2C14E"/>
<text x="530" y="211" text-anchor="middle" fill="#F2C14E" font-size="11" font-weight="700">吉布斯抽樣 Gibbs / MCMC</text>
<text x="530" y="229" text-anchor="middle" fill="#e6cf92" font-size="10">每次只重抽一個變數（看馬可夫毯）</text>
<text x="530" y="244" text-anchor="middle" fill="#e6cf92" font-size="10">沿馬可夫鏈走，分布收斂到後驗</text>
</g>
</svg>
<figcaption>↑ <strong>精確推論</strong>：列舉就是「照連乘式把沒觀察的變數加掉」，但會重算共用因子；<strong style="color:#34C759">變數消去</strong>把共用因子只算一次（動態規劃的味道），快得多。網路一大、精確太慢，就改<strong style="color:#F2C14E">近似</strong>：拒絕抽樣（簡單但浪費）、概似加權（固定證據不浪費）、<strong>吉布斯／MCMC</strong>（每步只重抽一個變數，沿鏈收斂）。<span class="en">Exact: enumeration sums out unobserved variables via the product form but recomputes shared factors; variable elimination computes each shared factor once (a dynamic-programming flavour) — much faster. When the net is large, switch to approximate: rejection sampling (simple but wasteful), likelihood weighting (fix the evidence, no waste), Gibbs/MCMC (resample one variable at a time, converging along the chain). Author's figure of R&N 4e §13.4–13.5.</span></figcaption>
</figure>

::: en
**Inference (§13.4–13.5).** *Exact*: enumeration sums out unobserved variables using the factored joint, but recomputes shared sub-expressions; *variable elimination* stores each intermediate factor once (dynamic-programming flavour), far faster (worst case still exponential, but often tractable). When the network is large, switch to *approximate*: rejection sampling (generate full samples, discard those inconsistent with evidence — wasteful), likelihood weighting (fix the evidence and compensate with weights — no waste), and Gibbs/MCMC (resample one variable at a time given its Markov blanket, walking a Markov chain whose stationary distribution is the posterior).
:::

::: src
出處 Source：AIMA 4th ed. §13.4（exact inference: enumeration, variable elimination）／§13.5（approximate inference: rejection sampling, likelihood weighting, Gibbs/MCMC），作者改寫重述。Paraphrased from R&N 4e §13.4–13.5.
:::

**🦞 真實演練：萌蝦家族的警報器網路——explaining away 現場 · the family alarm net**　把經典警報器網路換成家族場景，看 explaining away 怎麼翻轉信念——

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 340" width="100%" role="img" aria-label="萌蝦家族警報器網路。兩個根因:竊賊闖入與鄰居放鞭炮,都會讓門口偵測器響。偵測器響了,IKARI 和 Manten 兩隻都打電話通報。5A10 當推論引擎。情境演示 explaining away:先只知道兩隻都打來,竊賊嫌疑高;接著新聞說剛剛有人在巷口放鞭炮,鞭炮已經解釋了警報,竊賊嫌疑就下降。">
<rect x="0" y="0" width="720" height="340" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">萌蝦家族警報器網路：看 explaining away 翻轉信念</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- roots -->
<circle cx="200" cy="80" r="32" fill="#101838" stroke="#E74238" stroke-width="2"/><text x="200" y="76" text-anchor="middle" fill="#F5F7FC" font-size="11" font-weight="700">竊賊</text><text x="200" y="92" text-anchor="middle" fill="#8892b0" font-size="9">闖入</text>
<circle cx="490" cy="80" r="32" fill="#101838" stroke="#E74238" stroke-width="2"/><text x="490" y="76" text-anchor="middle" fill="#F5F7FC" font-size="11" font-weight="700">鞭炮</text><text x="490" y="92" text-anchor="middle" fill="#8892b0" font-size="9">鄰居放</text>
<circle cx="345" cy="160" r="34" fill="#13351f" stroke="#34C759" stroke-width="2"/><text x="345" y="156" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">偵測器</text><text x="345" y="172" text-anchor="middle" fill="#9fd9b0" font-size="9">響</text>
<defs><marker id="ar2" markerWidth="11" markerHeight="11" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#6b76a8"/></marker></defs>
<path d="M223,102 L322,144" fill="none" stroke="#6b76a8" stroke-width="2" marker-end="url(#ar2)"/>
<path d="M467,102 L368,144" fill="none" stroke="#6b76a8" stroke-width="2" marker-end="url(#ar2)"/>
<!-- callers with mascots -->
<rect x="150" y="214" width="180" height="104" rx="10" fill="#101838" stroke="#2A335E"/>
<image href="../assets/acro-ikari.png" x="162" y="224" width="54" height="64"/>
<text x="268" y="246" text-anchor="middle" fill="#F5F7FC" font-size="11" font-weight="700">IKARI 打電話</text>
<text x="268" y="266" text-anchor="middle" fill="#8892b0" font-size="10">聽到響就通報</text>
<text x="268" y="300" text-anchor="middle" fill="#8892b0" font-size="9">（警報的小孩節點）</text>
<rect x="390" y="214" width="180" height="104" rx="10" fill="#101838" stroke="#2A335E"/>
<image href="../assets/acro-manten.png" x="402" y="224" width="58" height="64"/>
<text x="512" y="246" text-anchor="middle" fill="#F5F7FC" font-size="11" font-weight="700">Manten 打電話</text>
<text x="512" y="266" text-anchor="middle" fill="#8892b0" font-size="10">也聽到響就通報</text>
<text x="512" y="300" text-anchor="middle" fill="#8892b0" font-size="9">（警報的小孩節點）</text>
<path d="M330,190 L285,210" fill="none" stroke="#6b76a8" stroke-width="2" marker-end="url(#ar2)"/>
<path d="M360,190 L450,210" fill="none" stroke="#6b76a8" stroke-width="2" marker-end="url(#ar2)"/>
<!-- 5A10 engine -->
<rect x="590" y="140" width="110" height="80" rx="10" fill="#13351f" stroke="#34C759"/>
<image href="../assets/acro-5a10.png" x="612" y="148" width="42" height="45"/>
<text x="645" y="205" text-anchor="middle" fill="#34C759" font-size="10" font-weight="700">5A10 推論</text>
</g>
</svg>
<figcaption>↑ <strong>家族警報器網路</strong>：竊賊、鞭炮都會讓偵測器響，<strong>IKARI</strong> 與 <strong>Manten</strong> 聽到響就各自打電話（警報的小孩）、<strong>5A10</strong> 當推論引擎。<strong style="color:#E74238">explaining away 現場</strong>：先只知「IKARI、Manten 都打來」→ 竊賊嫌疑升高；接著新聞說「巷口剛有人放鞭炮」→ <strong>鞭炮解釋掉了警報</strong> → 竊賊嫌疑反而下降。同一組電話，多一條證據就翻轉結論。<span class="en">The family alarm net: burglar and firecrackers both trip the detector; IKARI and Manten each call on hearing it (children of the alarm); 5A10 is the inference engine. Explaining away live: knowing "both called" raises suspicion of a burglar; then news of firecrackers nearby explains away the alarm and lowers it. Same calls, one extra piece of evidence flips the conclusion. Author's original mascot net of R&N 4e §13.3.</span></figcaption>
</figure>

::: src
出處 Source：萌蝦家族警報器網路為作者原創生活化改寫（對應 R&N 4e §13.2–13.3 警報器網路與 explaining away）；角色為教學擬人。Author's original mascot adaptation of R&N 4e §13.2–13.3; mascots are pedagogical personification.
:::

## 為什麼重要 · Why it matters

Ch13 是 Ch12「機率這把尺」落地成「可計算系統」的一章，直接鋪路給 Ch14 時序推理（HMM／卡爾曼，就是「每個時間步一層的貝氏網路」）、Ch15–17 決策網路。它延續表示法階梯：命題（Ch7）→ 物件關係（Ch8）→ 帶信念度的命題（Ch12）→ **帶因果結構的信念網路（Ch13）**。**P-R-E-P**：**Point**——別被 full joint 嚇到，先問「哪些變數**直接**影響哪些？」把它畫成 DAG，問題就從指數變成一串局部小表。**Reason**——因為真實依賴稀疏：連乘定理讓局部 CPT 還原全域聯合分布，d-分離讓你光看圖就讀出獨立性，不必硬算。**Example**——醫療診斷網、垃圾信與風險評分、感測器融合、基因遺傳、今天的機率程式設計（Ch18）與因果推論都建在這。**Point**——把「這個不確定系統怎麼算」換成「它的因果圖長什麼樣」，可計算性與可解釋性會一起浮現。

> **一個我想接起來的橋：貝氏網路是「結構＝可解釋性」的祖先。** 圖本身就是一份**人看得懂的模型**：箭頭說「誰直接影響誰」，CPT 說「影響多少」，馬可夫毯說「要預測它只需看周圍這一圈」。這跟我做 trustworthy／faithfulness 的信念完全同構——**一個可被檢查的結構，勝過一個算得準卻說不清的黑盒**。今天的機率圖模型、因果推論（do-運算）、甚至把 LLM 當節點串成的推理圖，骨子裡都是 Ch13：**用結構換算力，也用結構換信任**。explaining away 更提醒我們：證據之間會互相解釋——這正是 RAG 多來源聚合、代理面對衝突證據時最該學會的一課。

::: en
Ch13 turns Ch12's probability-ruler into a *computable system*, and sets up temporal reasoning (Ch14 — HMMs/Kalman filters are "one Bayesian-network layer per time step") and decision networks (Ch15–17). It continues the representation ladder: propositions (Ch7) → objects & relations (Ch8) → beliefs over propositions (Ch12) → **a belief network with causal structure (Ch13)**. **P-R-E-P: Point** — don't fear the full joint; ask "which variables *directly* affect which?", draw the DAG, and the exponential problem becomes a string of local tables. **Reason** — because real dependencies are sparse: the chain rule reconstructs the global joint from local CPTs, and d-separation reads independence straight off the graph. **Example** — diagnosis nets, spam/risk scoring, sensor fusion, genetic inheritance, and today's probabilistic programming (Ch18) and causal inference are all built on this. **Point** — replace "how do I compute this uncertain system?" with "what does its causal graph look like?" and both tractability and explainability surface. **A bridge I want to draw:** the Bayesian network is the ancestor of *structure = explainability*. The graph is a human-readable model: arrows say who directly affects whom, CPTs say by how much, the Markov blanket says "to predict it, look only at the ring around it." This is isomorphic to my trustworthy/faithfulness stance — a checkable structure beats an accurate-but-inexplicable black box. Today's probabilistic graphical models, causal inference (the do-operator), even reasoning graphs built from LLM nodes, are Ch13 underneath: trade structure for compute, and structure for trust. And explaining away teaches the lesson RAG multi-source aggregation most needs: evidence explains itself away.
:::

::: src
出處 Source：AIMA 4th ed. §13（probabilistic reasoning / Bayesian networks）整章綜述，作者改寫重述與統整。P-R-E-P 結構與「結構＝可解釋性、explaining away＝RAG 衝突證據祖先」為作者論述。Synthesised from R&N 4e Ch13; the P-R-E-P framing and the "structure = explainability" bridge are the author's.
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

**jsurrea AIMA Visualizations — Probabilistic Reasoning**（MIT）用五個互動模組覆蓋 §13.1–13.5，正好把上面「DAG＋CPT → 連乘 → 讀獨立性 → 精確／近似推論」的論述走一遍：

| § | 模組 | 核心互動 | 學習點 |
|---|---|---|---|
| 13.2 | **Bayesian Networks** | 切警報器／灑水器網路，點節點看它的 CPT、看馬可夫毯高亮 | DAG＋CPT 如何定義整張聯合分布 |
| 13.2 | **Joint Probability** | 把每個變數點成 真/假/未設，即時算該完整情境的連乘機率 | 連乘定理：五格相乘還原 full joint |
| 13.3 | **Path Explorer** | 點兩個節點，看它們在圖上是否路徑相連（d-分離） | 光看圖判獨立、理解 explaining away |
| 13.4 | **Exact Inference** | 設證據跑精確推論，對照列舉與變數消去 | 變數消去把共用因子只算一次 |
| 13.5 | **Approximate Sampling / Gibbs** | 調樣本數，看抽樣估計如何收斂到真後驗 | 大網路用 MCMC 近似 |

::: en
The jsurrea Probabilistic Reasoning module (MIT) covers §13.1–13.5 with panels that walk the whole arc above (DAG+CPT → chain rule → reading independence → exact/approximate inference): **Bayesian Networks** (switch the alarm/sprinkler nets, click a node for its CPT and Markov-blanket highlight), **Joint Probability** (toggle each variable T/F/unset and compute that scenario's product probability — the chain rule), **Path Explorer** (click two nodes to see if they are path-connected — d-separation and explaining away), **Exact Inference** (set evidence and run exact inference, contrasting enumeration with variable elimination), and **Approximate Sampling / Gibbs** (tune the sample count and watch the estimate converge to the true posterior — MCMC for large nets).
:::

::: src
出處 Source：jsurrea, *AIMA Visualizations*, `chapter-13-probabilistic-reasoning`，開源 MIT，`github.com/jsurrea/aima-visualizations`（2026-12-26 閱覽），作者觀點重述。Open-source MIT; author's paraphrase. Ch13 numbering matches across the site.
:::

**動畫互動 · Live Interactive**——下面直接嵌入 Ch13 互動頁，可當場操作（§13.1–13.5）；右上角「中」鈕可切換中英：

<figure class="lesson-hero" style="margin-top:14px">
<iframe src="/acrobuster-lessons/aima-viz/chapter-13/" title="AIMA Ch13 互動視覺化 (jsurrea, MIT)" loading="lazy" style="width:100%;height:820px;border:3px solid #182046;border-radius:14px;background:#0A0A0F" allowfullscreen></iframe>
<figcaption>↑ 現場操作：切警報器／灑水器網路、點節點看 CPT 與馬可夫毯、把變數點成真/假算連乘機率、用 Path Explorer 判 d-分離、跑精確推論與吉布斯抽樣看收斂。載不出就<a href="/acrobuster-lessons/aima-viz/chapter-13/" target="_blank" rel="noopener">另開新視窗</a>（<a href="/acrobuster-lessons/aima-viz/chapter-13-zh/" target="_blank" rel="noopener">中文版</a>）。此動畫由 <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a>（MIT）建置後內嵌於本站；中文介面為本站以 runtime overlay（`aima-viz/i18n.js` 就地替換文字節點、不動 React 原始碼與 KaTeX 公式）呈現，非本站作者原創演算法。<span class="en">Interact live: switch the alarm/sprinkler nets, click nodes for CPT and Markov blanket, toggle variables to compute the product probability, use the Path Explorer for d-separation, and run exact inference and Gibbs sampling to watch convergence. If it doesn't load, <a href="/acrobuster-lessons/aima-viz/chapter-13/" target="_blank" rel="noopener">open in a new tab</a> (<a href="/acrobuster-lessons/aima-viz/chapter-13-zh/" target="_blank" rel="noopener">Chinese</a>). Built from <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a> (MIT), self-hosted; the Chinese UI is a runtime overlay (`aima-viz/i18n.js` swaps text nodes in place, leaving the React source and KaTeX math untouched). Not this author's original algorithm work.</span></figcaption>
</figure>

## 練習題與解答 · Exercises & Answers

**練習 13.2（3rd ed 14.2）— 一袋三枚偏差硬幣 a、b、c，正面機率分別 30%、60%、75%。隨機抽一枚（各 1/3）、擲三次，觀察到「兩正一反」。(1) 畫對應的貝氏網路與 CPT；(2) 最可能抽到哪一枚？** 〔社群解 community；本卡解為作者推導〕

🦞 **解**：(1) 網路＝一個根節點 **Coin**（值 a/b/c，各 1/3）指向三個子節點 **X_1, X_2, X_3**（每次擲的結果）；給定 Coin，三次擲彼此條件獨立。CPT：`P(X_i=正|Coin=a)=0.3`、`=b→0.6`、`=c→0.75`。(2) 「兩正一反」對每枚的概似 ∝ `p²(1−p)`（順序因子 C(3,2)=3 三枚共用、可約）：
- a：`0.3²·0.7 = 0.063`　b：`0.6²·0.4 = 0.144`　c：`0.75²·0.25 ≈ 0.1406`

先驗相等，後驗 ∝ 概似 → 正規化：**P(a)≈0.181、P(b)≈0.414、P(c)≈0.405**。**最可能是 b**（但 c 只差一點點——兩正一反對 60% 與 75% 的硬幣都很典型）。

**📖 白話題目** — 一個袋子裝三枚「作弊硬幣」：a 偏反面（正面只 30%）、b 偏正（60%）、c 很偏正（75%）。你**閉著眼**抽一枚（每枚機會均等）、連丟三次，結果是「**兩正一反**」。問的不是「正面率多少」，而是反過來——**光看這筆結果，最可能抽到的是哪一枚？**

**🔍 白話題解** — 這是「**從結果倒推看不見的原因**」，一個迷你貝氏分類器。把「抽到哪枚」當**看不見的根節點 Coin**，三次擲是它生出的三個**子節點**；給定 Coin，三擲彼此獨立（硬幣不記得上一次）。看到資料後，算每枚「**生出這筆結果的可能性**」＝概似 `p²(1−p)`（順序因子 C(3,2)=3 三枚共用、可約）。先驗都 1/3 → **後驗 ∝ 概似**，概似最大者最可能。

| 硬幣 | 正面率 p | p²（兩正） | 1−p（一反） | 概似 ∝ p²(1−p) | 正規化後驗 |
|---|---|---|---|---|---|
| a | 0.30 | 0.09 | 0.70 | 0.063 | 0.181 |
| b | 0.60 | 0.36 | 0.40 | **0.144** | **0.414** |
| c | 0.75 | 0.5625 | 0.25 | 0.1406 | 0.405 |
| 合計 | — | — | — | 0.3476 | 1.000 |

<figure>
<svg viewBox="0 0 720 320" width="100%" role="img" aria-label="練習13.2 偏差硬幣的貝氏網路與概似比較。左邊:看不見的根節點 Coin(值a/b/c各三分之一)指向三個子節點X1 X2 X3,代表連擲三次的結果,給定Coin三擲獨立。右邊:觀察到兩正一反後,三枚硬幣的概似長條,a最低b最高c幾乎追平b,正規化後b是最可能抽到的硬幣。">
<rect x="0" y="0" width="720" height="320" rx="16" fill="#0F1535"/>
<text x="360" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">偏差硬幣：從「兩正一反」倒推抽到哪枚</text>
<defs><marker id="arc2a" markerWidth="11" markerHeight="11" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#6b76a8"/></marker></defs>
<g font-family="Helvetica,Arial,sans-serif">
<text x="180" y="62" text-anchor="middle" fill="#8892b0" font-size="11">貝氏網路（Coin ＝ 隱藏原因）</text>
<circle cx="180" cy="102" r="34" fill="#2e2a12" stroke="#F2C14E" stroke-width="2"/><text x="180" y="98" text-anchor="middle" fill="#F2C14E" font-size="12" font-weight="700">Coin</text><text x="180" y="114" text-anchor="middle" fill="#8892b0" font-size="9">a/b/c 各⅓</text>
<circle cx="90" cy="222" r="26" fill="#13351f" stroke="#34C759" stroke-width="2"/><text x="90" y="226" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">X₁</text>
<circle cx="180" cy="222" r="26" fill="#13351f" stroke="#34C759" stroke-width="2"/><text x="180" y="226" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">X₂</text>
<circle cx="270" cy="222" r="26" fill="#13351f" stroke="#34C759" stroke-width="2"/><text x="270" y="226" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">X₃</text>
<path d="M158,126 L104,198" fill="none" stroke="#6b76a8" stroke-width="2" marker-end="url(#arc2a)"/>
<path d="M180,138 L180,194" fill="none" stroke="#6b76a8" stroke-width="2" marker-end="url(#arc2a)"/>
<path d="M202,126 L256,198" fill="none" stroke="#6b76a8" stroke-width="2" marker-end="url(#arc2a)"/>
<text x="180" y="272" text-anchor="middle" fill="#8892b0" font-size="9">給定 Coin，三擲條件獨立</text>
<text x="180" y="288" text-anchor="middle" fill="#9fd9b0" font-size="9">觀察＝正、正、反</text>
<text x="530" y="62" text-anchor="middle" fill="#8892b0" font-size="11">概似 p²(1−p)（兩正一反）</text>
<line x1="430" y1="252" x2="690" y2="252" stroke="#2A335E" stroke-width="1"/>
<rect x="450" y="186" width="50" height="66" fill="#E74238" opacity="0.85"/><text x="475" y="177" text-anchor="middle" fill="#F5F7FC" font-size="10">0.063</text><text x="475" y="268" text-anchor="middle" fill="#8892b0" font-size="10">a 30%</text>
<rect x="535" y="102" width="50" height="150" fill="#34C759"/><text x="560" y="93" text-anchor="middle" fill="#34C759" font-size="10" font-weight="700">0.144</text><text x="560" y="268" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">b 60%</text>
<rect x="620" y="106" width="50" height="146" fill="#5BC0EB"/><text x="645" y="97" text-anchor="middle" fill="#F5F7FC" font-size="10">0.141</text><text x="645" y="268" text-anchor="middle" fill="#8892b0" font-size="10">c 75%</text>
<text x="560" y="302" text-anchor="middle" fill="#9fd9b0" font-size="10">→ 後驗最高：抽到 b 最可能（c 僅差一點）</text>
</g>
</svg>
<figcaption>↑ <strong>左</strong>：貝氏網路＝看不見的 <strong style="color:#F2C14E">Coin</strong>（根，a/b/c 各 ⅓）生出三次擲 <strong style="color:#34C759">X₁X₂X₃</strong>，給定 Coin 三擲獨立。<strong>右</strong>：觀察「兩正一反」後，各枚的概似 p²(1−p)——<strong style="color:#E74238">a</strong> 最低、<strong style="color:#34C759">b</strong> 最高、<strong style="color:#5BC0EB">c</strong> 幾乎追平 b。先驗相等 → 後驗 ∝ 概似 → <strong>最可能是 b</strong>。<span class="en">Left: the Bayes net — a hidden Coin (root, a/b/c each ⅓) generates three flips X₁X₂X₃, conditionally independent given Coin. Right: after observing two heads one tail, each coin's likelihood p²(1−p) — a lowest, b highest, c a hair behind. Equal priors ⇒ posterior ∝ likelihood ⇒ most likely b. Author's worked figure of AIMA ex 13.2.</span></figcaption>
</figure>

**🦞 真實演練：萌蝦家族抽幸運幣** — Manten 收藏三枚作弊幸運幣（a 偏反、b 偏正、c 超偏正），全丟進同一個罐子。5A10 閉眼抽一枚、連擲三次，報出「正、正、反」。沒人告訴牠抽到哪枚——但牠不用拆開看：把「兩正一反」往三枚的脾氣上套，a 太偏反（概似只 0.063）、b 最對味（0.144）、c 也很像（0.141）。5A10 的結論是「**十之四是 b**」（後驗 41%），順帶補一句「別太篤定，c 緊追在後」。這正是貝氏分類的精神——**先別拆硬幣，先讓資料把信念推向最合理的原因**。

**練習 13.5（3rd ed 14.5）— 警報器網路：(1) 沒有任何證據時，竊盜與地震獨立嗎？(2) 觀察到「警報＝真」後呢？** 〔✅ 官方作者解 authorsanswer，已比對一致〕

🦞 **解**：(1) **獨立**。拓撲上竊盜、地震都是根節點，唯一通路 `竊盜→警報←地震` 在**對撞點**警報交會；警報未被觀察 → 對撞點擋住這條路 → d-分離。數值上 `P(竊盜,地震)=P(竊盜)P(地震)`（兩根節點 CPT 本就獨立）。(2) **不再獨立**（條件相依）。觀察到對撞點「警報＝真」→ 通路被打開 → 竊盜與地震透過警報變相關。這就是 **explaining away**：已知警報響，若又得知地震發生，就「解釋掉」了警報，竊盜的後驗下降。可驗證 `P(竊盜|警報,地震) ≠ P(竊盜|警報)`。

**📖 白話題目** — 竊盜、地震都可能觸發警報。(1) 在你**還沒聽到**警報時，「有沒有竊盜」和「有沒有地震」有關聯嗎？(2) **聽到警報響了**之後，這兩件事還無關嗎？

**🔍 白話題解** — 關鍵在結構：`竊盜 → 警報 ← 地震` 是一個 **V 字對撞點（collider）**，規則很反直覺——**對撞點沒被觀察時，路「擋住」**（兩因獨立）；**一旦觀察到對撞點，路就「打開」**（兩因相關）。(1) 沒證據 → 對撞點警報沒被看到 → d-分離 → 竊盜、地震獨立。(2) 看到「警報＝真」→ 對撞點打開 → 兩因透過警報相關，即 **explaining away**：再得知地震發生 → 地震「解釋掉」警報 → 竊盜嫌疑**反而下降**。

| 狀態 | 對撞點警報 | 通路 竊盜→警報←地震 | 竊盜 vs 地震 |
|---|---|---|---|
| (1) 沒有任何證據 | 沒觀察 | **擋住**（collider 關） | **獨立** |
| (2) 觀察到警報＝真 | 已觀察 | **打開**（collider 開） | **相依**（explaining away） |

<figure>
<svg viewBox="0 0 720 300" width="100%" role="img" aria-label="練習13.5 對撞點開關。左圖:竊盜和地震都指向警報,警報沒被觀察,對撞點擋住通路,竊盜與地震獨立。右圖:觀察到警報為真,對撞點打開通路,竊盜與地震變成相依,這就是explaining away,得知地震會解釋掉警報讓竊盜嫌疑下降。">
<rect x="0" y="0" width="720" height="300" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">對撞點開關：看到警報，才讓兩個原因相關</text>
<defs><marker id="arc5a" markerWidth="11" markerHeight="11" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#6b76a8"/></marker></defs>
<g font-family="Helvetica,Arial,sans-serif">
<line x1="360" y1="48" x2="360" y2="288" stroke="#2A335E" stroke-width="1" stroke-dasharray="4 4"/>
<text x="180" y="66" text-anchor="middle" fill="#8892b0" font-size="12" font-weight="700">(1) 沒看到警報 → 獨立</text>
<circle cx="110" cy="115" r="28" fill="#101838" stroke="#E74238" stroke-width="2"/><text x="110" y="119" text-anchor="middle" fill="#F5F7FC" font-size="11" font-weight="700">竊盜</text>
<circle cx="250" cy="115" r="28" fill="#101838" stroke="#E74238" stroke-width="2"/><text x="250" y="119" text-anchor="middle" fill="#F5F7FC" font-size="11" font-weight="700">地震</text>
<circle cx="180" cy="205" r="28" fill="#101838" stroke="#6b76a8" stroke-width="2" stroke-dasharray="4 3"/><text x="180" y="201" text-anchor="middle" fill="#8892b0" font-size="10" font-weight="700">警報</text><text x="180" y="215" text-anchor="middle" fill="#6b76a8" font-size="8">未觀察</text>
<path d="M128,136 L160,182" fill="none" stroke="#6b76a8" stroke-width="2" marker-end="url(#arc5a)"/>
<path d="M232,136 L200,182" fill="none" stroke="#6b76a8" stroke-width="2" marker-end="url(#arc5a)"/>
<path d="M140,115 L220,115" fill="none" stroke="#E74238" stroke-width="2" stroke-dasharray="3 5" opacity="0.5"/>
<text x="180" y="100" text-anchor="middle" fill="#9fd9b0" font-size="10">路被擋 ✦ d-分離</text>
<text x="540" y="66" text-anchor="middle" fill="#8892b0" font-size="12" font-weight="700">(2) 看到警報＝真 → 相依</text>
<circle cx="470" cy="115" r="28" fill="#101838" stroke="#E74238" stroke-width="2"/><text x="470" y="119" text-anchor="middle" fill="#F5F7FC" font-size="11" font-weight="700">竊盜</text>
<circle cx="610" cy="115" r="28" fill="#101838" stroke="#E74238" stroke-width="2"/><text x="610" y="119" text-anchor="middle" fill="#F5F7FC" font-size="11" font-weight="700">地震</text>
<circle cx="540" cy="205" r="30" fill="#13351f" stroke="#34C759" stroke-width="3"/><text x="540" y="201" text-anchor="middle" fill="#34C759" font-size="10" font-weight="700">警報</text><text x="540" y="215" text-anchor="middle" fill="#9fd9b0" font-size="8">＝真(觀察)</text>
<path d="M488,136 L520,182" fill="none" stroke="#6b76a8" stroke-width="2" marker-end="url(#arc5a)"/>
<path d="M592,136 L560,182" fill="none" stroke="#6b76a8" stroke-width="2" marker-end="url(#arc5a)"/>
<path d="M498,115 L582,115" fill="none" stroke="#34C759" stroke-width="2" marker-end="url(#arc5a)"/>
<text x="540" y="100" text-anchor="middle" fill="#34C759" font-size="10" font-weight="700">路打開 ✦ explaining away</text>
<text x="540" y="262" text-anchor="middle" fill="#9fd9b0" font-size="9">得知地震 → 解釋掉警報 → 竊盜嫌疑↓</text>
</g>
</svg>
<figcaption>↑ 同一個 V 字 竊盜→警報←地震，差別只在<strong>有沒有觀察對撞點警報</strong>。<strong>左</strong>：警報<strong style="color:#6b76a8">未觀察</strong> → 對撞點擋路 → 兩因 <strong>獨立</strong>（d-分離）。<strong>右</strong>：警報被<strong style="color:#34C759">觀察為真</strong> → 路打開 → 兩因 <strong>相依</strong>；再得知地震就「<strong style="color:#34C759">解釋掉</strong>」警報，竊盜嫌疑反而下降（explaining away）。<span class="en">Same V-structure Burglary→Alarm←Earthquake; the only difference is whether the collider Alarm is observed. Left: Alarm unobserved ⇒ collider blocks the path ⇒ the two causes are independent (d-separated). Right: Alarm observed true ⇒ path opens ⇒ causes become dependent; then learning of an earthquake explains away the alarm and lowers suspicion of burglary. Author's figure of AIMA ex 13.5.</span></figcaption>
</figure>

**🦞 真實演練：萌蝦家族「蝦餅不見了」** — 罐子裡的蝦餅少了一塊。兩個**本來不相干**的原因都可能：**IKARI 嘴饞偷吃**、或 **Manten 收桌子時掃掉**。平常這兩件事毫無關聯（IKARI 饞不饞，跟 Manten 手滑不手滑沒關係）。可是**一旦發現「蝦餅真的少了」**（對撞點被觀察），兩者就被綁在一起：5A10 本來各懷疑一半，這時若 Manten 招認「剛剛掃到一塊掉地上」——**這條線索解釋掉了蝦餅消失**，IKARI 的嫌疑立刻下降。沒少蝦餅時誰都不相關；蝦餅一少，線索就開始互相「搶著解釋」。這就是 explaining away 的日常版。

**練習 13.6（3rd ed 14.6）— 某未觀察節點 Y，其馬可夫毯 MB(Y) 全被觀察。(1) 證明把 Y 移除不影響其他未觀察節點的後驗；(2) 對 (i) 拒絕抽樣、(ii) 概似加權，能移除 Y 嗎？** 〔社群解 community；本卡解為作者推導〕

🦞 **解**：(1) 馬可夫毯的定義性質：**給定 MB(Y)，Y 與網路其餘所有節點條件獨立**。所以任何其他未觀察節點 Z，`P(Z | 證據)` 只透過 MB(Y) 與 Y 相連；MB(Y) 既已全被觀察，Y 對 Z 的後驗不再提供任何額外資訊——把 Y（與它的 CPT 貢獻，對已觀察的 MB 而言是常數因子）邊際化掉，其他後驗不變。(2) **(i) 拒絕抽樣**：可移除——Y 既與其餘條件獨立，生成樣本時不抽 Y 不影響其他變數的一致性判定。**(ii) 概似加權**：若 Y 有「證據子節點」，Y 的取值會影響那些證據的權重；要安全移除，需先把 Y **邊際化進其子節點的 CPT**（否則權重會漏掉 Y 的影響）。折進去後，兩種抽樣都可在沒有 Y 的縮小網路上正確進行。

**📖 白話題目** — 網路裡有個**沒被觀察**的節點 Y，但它的**馬可夫毯 MB(Y)**（父節點＋子節點＋子節點的其他父節點）**已經全被觀察**。(1) 證明：把 Y 整個拿掉，不會改變其他未觀察節點的後驗。(2) 對 (i) 拒絕抽樣、(ii) 概似加權，能不能直接把 Y 拿掉？

**🔍 白話題解** — 馬可夫毯＝一個節點的「**資訊防火牆**」：**給定 MB(Y)，Y 就和網路其他所有節點條件獨立**。(1) 毯既然全被看到，Y 對任何其他未觀察節點 Z 就「透不出任何新資訊」——把 Y 邊際化掉（對已觀察的毯而言它只是常數因子），其他後驗原封不動。(2) **(i) 拒絕抽樣可直接丟** Y（與其餘條件獨立，不抽不影響一致性判定）；**(ii) 概似加權要小心**——Y 若有證據子節點，它的取值會影響那些證據的**權重**，得先把 Y **邊際化進子節點 CPT** 再移除，否則權重漏算 Y 的貢獻。

| 抽樣法 | 能直接移除 Y 嗎 | 為什麼 / 條件 |
|---|---|---|
| (i) 拒絕抽樣 | **可以** | Y 與其餘條件獨立，不抽不影響樣本一致性 |
| (ii) 概似加權 | **要先折進子 CPT** | Y 會影響證據子節點的權重，先邊際化進其 CPT 才安全 |

<figure>
<svg viewBox="0 0 720 320" width="100%" role="img" aria-label="練習13.6 馬可夫毯示意。中心是未觀察的節點Y,它的父節點、子節點、以及子節點的其他父節點(配偶)組成馬可夫毯,全部已被觀察。毯像防火牆把Y和外面的其他未觀察節點Z隔開;毯全被觀察時Y對Z不再提供資訊,可以把Y移除。">
<rect x="0" y="0" width="720" height="320" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">馬可夫毯：把 Y 和外界隔開的「資訊防火牆」</text>
<defs><marker id="arc6a" markerWidth="11" markerHeight="11" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 Z" fill="#6b76a8"/></marker></defs>
<g font-family="Helvetica,Arial,sans-serif">
<ellipse cx="400" cy="180" rx="210" ry="116" fill="#0c2417" stroke="#34C759" stroke-width="1.5" stroke-dasharray="6 4" opacity="0.9"/>
<text x="400" y="304" text-anchor="middle" fill="#9fd9b0" font-size="10">馬可夫毯 MB(Y)：父 ＋ 子 ＋ 子的其他父（全已觀察）</text>
<circle cx="320" cy="95" r="26" fill="#13351f" stroke="#34C759" stroke-width="2"/><text x="320" y="99" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">父</text>
<circle cx="480" cy="95" r="26" fill="#13351f" stroke="#34C759" stroke-width="2"/><text x="480" y="99" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">父</text>
<circle cx="400" cy="180" r="30" fill="#2e2a12" stroke="#F2C14E" stroke-width="2" stroke-dasharray="4 3"/><text x="400" y="178" text-anchor="middle" fill="#F2C14E" font-size="12" font-weight="700">Y</text><text x="400" y="193" text-anchor="middle" fill="#8892b0" font-size="8">未觀察</text>
<circle cx="320" cy="260" r="26" fill="#13351f" stroke="#34C759" stroke-width="2"/><text x="320" y="264" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">子</text>
<circle cx="480" cy="260" r="26" fill="#13351f" stroke="#34C759" stroke-width="2"/><text x="480" y="264" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">子</text>
<circle cx="575" cy="200" r="26" fill="#13351f" stroke="#34C759" stroke-width="2"/><text x="575" y="197" text-anchor="middle" fill="#34C759" font-size="10" font-weight="700">配偶</text><text x="575" y="211" text-anchor="middle" fill="#9fd9b0" font-size="7">子的另一父</text>
<path d="M334,116 L384,158" fill="none" stroke="#6b76a8" stroke-width="2" marker-end="url(#arc6a)"/>
<path d="M466,116 L416,158" fill="none" stroke="#6b76a8" stroke-width="2" marker-end="url(#arc6a)"/>
<path d="M384,202 L334,240" fill="none" stroke="#6b76a8" stroke-width="2" marker-end="url(#arc6a)"/>
<path d="M416,202 L466,240" fill="none" stroke="#6b76a8" stroke-width="2" marker-end="url(#arc6a)"/>
<path d="M560,223 L496,250" fill="none" stroke="#6b76a8" stroke-width="2" marker-end="url(#arc6a)"/>
<circle cx="95" cy="180" r="28" fill="#101838" stroke="#6b76a8" stroke-width="2"/><text x="95" y="177" text-anchor="middle" fill="#8892b0" font-size="11" font-weight="700">Z</text><text x="95" y="191" text-anchor="middle" fill="#6b76a8" font-size="8">其他未觀察</text>
<text x="150" y="150" text-anchor="middle" fill="#9fd9b0" font-size="9">毯一關好</text>
<text x="150" y="235" text-anchor="middle" fill="#9fd9b0" font-size="9">Y 對 Z 無新資訊</text>
</g>
</svg>
<figcaption>↑ <strong style="color:#F2C14E">Y</strong> 的馬可夫毯＝它的<strong style="color:#34C759">父＋子＋子的其他父（配偶）</strong>。一旦這圈<strong style="color:#34C759">全被觀察</strong>，毯就像防火牆——<strong>給定毯，Y 與外面的 <span style="color:#8892b0">Z</span> 條件獨立</strong>，Y 對 Z 的後驗不再提供任何新資訊，可安全邊際化移除。抽樣時：拒絕抽樣可直接丟 Y；概似加權需先把 Y 折進子節點 CPT（否則漏算 Y 對證據權重的影響）。<span class="en">Y's Markov blanket = its parents + children + children's other parents (co-parents). Once that ring is fully observed, the blanket acts as a firewall — given it, Y is conditionally independent of the outside node Z, so Y adds nothing to Z's posterior and can be marginalized out. For sampling: rejection sampling can drop Y directly; likelihood weighting must first fold Y into its children's CPTs (else it misses Y's effect on the evidence weights). Author's figure of AIMA ex 13.6.</span></figcaption>
</figure>

**🦞 真實演練：只看 Manten 的「毯」就夠** — 想知道 Manten 今天**累不累**（Y，沒直接問）。牠的馬可夫毯是：**昨晚睡幾小時（父）**、**今天寫了幾張卡（子）**、還有**今天喝幾杯咖啡（子的另一個父＝配偶，咖啡也影響產出）**。只要這三件事 5A10 全知道了，再想推測「家裡其他沒觀察的事」（比如 IKARI 的心情 Z），**Manten 累不累已經幫不上忙**——牠被自己的毯完全包住了。所以要嘛直接略過 Y（拒絕抽樣），要嘛先把「累不累」折算進「寫幾張卡」的機率表（概似加權），縮小的網路照樣算得準。

::: en
**13.2 (biased coins).** (1) Root **Coin** (a/b/c, each 1/3) → three children **X_1,X_2,X_3**; given Coin, the flips are conditionally independent, with `P(X_i=H|a)=0.3, b→0.6, c→0.75`. (2) Likelihood of two heads, one tail ∝ `p²(1−p)` (the C(3,2)=3 cancels): a→0.063, b→0.144, c→0.1406; equal priors ⇒ posteriors **P(a)≈0.181, P(b)≈0.414, P(c)≈0.405** — most likely **coin b** (c barely behind). **14.5 (burglary).** (1) **Independent** with no evidence: the only path `B→Alarm←E` meets at the collider Alarm; unobserved ⇒ blocked (d-separated); numerically `P(B,E)=P(B)P(E)`. (2) **Not** independent given Alarm=true: observing the collider opens the path — *explaining away* (learning of an earthquake lowers P(burglary|alarm)); `P(B|alarm,quake) ≠ P(B|alarm)`. **14.6 (Markov blanket).** (1) By the defining property, given MB(Y), Y is conditionally independent of all other nodes; with MB(Y) fully observed, Y adds nothing to any other node's posterior, so marginalizing Y out leaves posteriors unchanged. (2) (i) Rejection sampling: Y can be dropped (conditionally independent given the observed MB). (ii) Likelihood weighting: only if Y is first marginalized into its children's CPTs (otherwise evidence weights would miss Y's influence); then both run correctly on the reduced net.
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）3rd-ed Ch14（`14-Probabilistic-Reasoning`）ex_2 / ex_5 / ex_6（＝本卡 13.2 / 13.5 / 13.6，對應 4e Ch13；2026-12-26 閱覽，2026-12-28 核對官方解狀態）。**ex_5（警報器 B⊥E）題庫有官方作者解 authorsanswer，本卡 (1) 無證據時絕對獨立、(2) 給定警報後因 explaining away 不再獨立，與官方一致**；**ex_2（偏差硬幣）、ex_6（馬可夫毯）題庫僅有社群解（無官方）**，本卡解為作者依 AIMA §13 推導。Questions © aima-exercises (MIT); ex_5 matches the official authorsanswer, ex_2/ex_6 are community-only (author's own derivations).
:::

## 一句話帶走 · Takeaway

機率推理不是「把 full joint 硬存下來」，而是**把你對因果結構的了解畫成一張圖**：貝氏網路＝**DAG（誰直接影響誰）＋每節點一張 CPT（影響多少）**。一條連乘定理 `P(x_1..x_n)=∏ P(x_i|parents(x_i))` 就讓局部小表還原整張聯合分布——經典警報器把 31 個數字壓成 10 個。圖還能**光看就讀出獨立性**（d-分離、馬可夫毯），其中 **explaining away**（看到警報又聽到地震，竊盜嫌疑反而下降）是純邏輯學不來的招牌推理。算查詢分兩路：**精確**（列舉、變數消去——共用因子只算一次）與**近似**（拒絕抽樣、概似加權、吉布斯／MCMC）。最值得帶走的一條：**貝氏網路＝用結構換算力，也用結構換信任**——它是今天機率圖模型、因果推論、可解釋 AI 的共同祖先。拿到一個不確定系統先別算，先問一句「**它的因果圖長什麼樣？**」

::: en
Probabilistic reasoning isn't about storing the full joint — it's about *drawing your causal knowledge as a graph*: a Bayesian network = a DAG (who directly affects whom) + one CPT per node (by how much). A single chain rule `P(x_1..x_n)=∏ P(x_i|parents(x_i))` lets local tables recover the whole joint — the classic alarm net compresses 31 numbers into 10. The graph also *reads off independence by sight* (d-separation, the Markov blanket), and *explaining away* (alarm + earthquake lowers suspicion of burglary) is the signature inference pure logic can't do. Queries split two ways: *exact* (enumeration, variable elimination — shared factors once) and *approximate* (rejection sampling, likelihood weighting, Gibbs/MCMC). The one to keep: **a Bayesian network trades structure for compute, and structure for trust** — the shared ancestor of probabilistic graphical models, causal inference, and explainable AI. Faced with an uncertain system, don't compute first — first ask "what does its causal graph look like?"
:::
