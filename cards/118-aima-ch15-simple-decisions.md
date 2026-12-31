---
id: "118"
slug: aima-ch15-simple-decisions
tag: AI/AIMA
title: "AIMA Ch15：做簡單決策——把信念接到行動；理性＝最大期望效用（MEU），效用的凹性就是「怕風險」，而情報的價值＝它讓你改變決定的幅度"
title_en: "AIMA Ch15: Making Simple Decisions — Wiring Belief to Action; Rationality = Maximum Expected Utility, the Concavity of Utility *is* Risk Aversion, and the Value of Information = How Much It Changes Your Decision"
title_short: AIMA Ch15 簡單決策
summary: 我的統整觀點：Ch12–14 教代理「怎麼相信」（機率、貝氏網路、隨時間更新信念），但相信不是終點——代理要**做事**。Ch15 把「信念」接到「行動」：理性的定義就是**最大期望效用（MEU）**——對每個行動，把它可能的結果照機率加權乘上效用、取期望值最大的那個做。關鍵三塊：①**效用從哪來**——六條偏好公理（可排序、可遞移、連續、可替換、單調、可分解）一旦成立，就**保證存在一個效用函數 U**，讓「偏好 A 勝過 B」等價於「U(A)>U(B)」；理性不是硬塞一個數字，而是「只要你的偏好自洽，數字必然浮現」。②**對金錢的效用是凹的＝怕風險**——同樣期望值，拿穩的勝過賭：U(期望值) > 期望的 U，這條凹性**就是**風險趨避，保險、分散投資全建在這；確定等價（certainty equivalent）< 期望金額的差就是你願付的風險溢酬。③**情報的價值（VOI）**——一條情報值多少，等於「知道它之後你會改變決定、因而多賺的期望效用」；若情報不會改變你的選擇，它的價值＝0。工具是**決策網路**（機率節點＋決策節點＋效用節點）。一句話：Ch15 是全書從「知道」跨到「該怎麼做」的轉軸——MEU 給理性一個可計算的定義，凹效用解釋了為何理性也會怕賭，VOI 告訴你「該不該先查清楚再決定」。這正是今天 RL 獎勵設計、agent 工具選擇、以及「要不要多檢索一次」背後的同一把尺。
summary_en: "My unifying view: Ch12–14 taught an agent how to *believe* (probability, Bayes nets, updating belief over time), but believing isn't the end — an agent must *act*. Ch15 wires belief to action: rationality is defined as **Maximum Expected Utility (MEU)** — for each action, weight its possible outcomes by probability times utility, and take the one with the highest expectation. Three pieces: (1) **Where utility comes from** — once six preference axioms hold (orderability, transitivity, continuity, substitutability, monotonicity, decomposability), a utility function U is *guaranteed to exist* such that 'prefer A to B' ⇔ 'U(A)>U(B)'; rationality doesn't impose numbers, the numbers emerge the moment your preferences are self-consistent. (2) **Utility for money is concave = risk aversion** — for equal expected value, the sure thing beats the gamble: U(E[x]) > E[U(x)]; this concavity *is* risk aversion, the basis of insurance and diversification, and the gap between the certainty equivalent and the expected amount is the risk premium you'll pay. (3) **Value of Information (VOI)** — a piece of information is worth exactly the extra expected utility you gain by *changing your decision* once you know it; if it wouldn't change your choice, its value is zero. The tool is a **decision network** (chance + decision + utility nodes). In one line: Ch15 is the book's hinge from 'knowing' to 'what to do' — MEU gives rationality a computable definition, concave utility explains why a rational agent can still fear a gamble, and VOI tells you whether to gather more evidence before deciding — the same ruler behind today's RL reward design, agent tool choice, and 'should I retrieve once more?'"
links: []
---
## 🦞 5A10 縱貫導覽 · 5A10's Through-Line

**🦞 嗨，我是 5A10。** 開始這一章前，先給你一條**縱貫線**——看 Ch15 在整套 AIMA 的哪裡、從哪來、往哪去。這套講義是一條連續的故事，不是零散章節：

<figure class="lesson-hero" style="margin:8px 0 14px">
<svg viewBox="0 0 720 240" width="100%" role="img" aria-label="5A10 的 AIMA 縱貫導覽:全書是一條表示法階梯,正要跨進決策。左段是上一章 第 14 章 時序推理,用 filtering 隨時間更新信念,但只是知道世界可能怎樣。中間經過一個轉折 把信念接到行動,來到你現在這一章 第 15 章 做簡單決策,用最大期望效用 MEU 在不確定下挑最好的行動。右段往第 16 到 18 章延伸,處理連續決策 MDP 與多代理賽局。5A10 在最左邊帶路。">
<rect x="0" y="0" width="720" height="240" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">5A10 的 AIMA 縱貫導覽：全書是一條「表示法階梯」，正要跨進決策</text>
<g font-family="Helvetica,Arial,sans-serif">
<image href="../assets/acro-5a10.png" x="18" y="92" width="74" height="80"/>
<text x="55" y="186" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">5A10 帶路</text>
<line x1="104" y1="118" x2="700" y2="118" stroke="#2A335E" stroke-width="3"/>
<!-- left: Ch14 -->
<rect x="110" y="80" width="202" height="76" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="211" y="102" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">Ch14 時序推理</text>
<text x="211" y="122" text-anchor="middle" fill="#8892b0" font-size="10">filtering 更新信念</text>
<text x="211" y="138" text-anchor="middle" fill="#8892b0" font-size="10">知道世界可能怎樣</text>
<text x="211" y="152" text-anchor="middle" fill="#e39a95" font-size="10">但還沒決定做什麼</text>
<!-- transition -->
<path d="M314,118 H346" fill="none" stroke="#F2C14E" stroke-width="2.5" marker-end="url(#tl15)"/>
<defs><marker id="tl15" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#F2C14E"/></marker></defs>
<text x="358" y="70" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">把信念接到行動</text>
<text x="358" y="172" text-anchor="middle" fill="#e6cf92" font-size="9">×效用取期望</text>
<!-- center: Ch15 YOU ARE HERE -->
<rect x="350" y="82" width="160" height="72" rx="10" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="430" y="104" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">Ch15 做簡單決策</text>
<text x="430" y="122" text-anchor="middle" fill="#9fd9b0" font-size="10">MEU 挑最好行動</text>
<text x="430" y="142" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">【你在這】</text>
<path d="M512,118 H540" fill="none" stroke="#6b76a8" stroke-width="2.5" marker-end="url(#tr15)"/>
<defs><marker id="tr15" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#6b76a8"/></marker></defs>
<!-- right -->
<rect x="544" y="80" width="160" height="76" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="624" y="102" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">Ch16→18</text>
<text x="624" y="122" text-anchor="middle" fill="#8892b0" font-size="10">複雜決策：MDP</text>
<text x="624" y="138" text-anchor="middle" fill="#8892b0" font-size="10">多步 · 多代理賽局</text>
<text x="624" y="152" text-anchor="middle" fill="#9fd9b0" font-size="10">一步 → 連續決策</text>
<text x="360" y="212" text-anchor="middle" fill="#8892b0" font-size="10">同一條主線：從「能表示什麼」升級到「能決定什麼」——先學會相信（機率），再學會選擇（效用）。</text>
</g>
</svg>
<figcaption>↑ <strong>縱貫線</strong>：AIMA 從「不確定推理」跨進「決策」。<strong>從哪來</strong>→ <a href="/acrobuster-lessons/lessons/117-aima-ch14-temporal-reasoning.html">Ch14 時序推理</a>（filtering 隨時間更新信念——但只是「知道」世界可能怎樣）；<strong style="color:#34C759">你在這</strong>→ Ch15 把信念**接到行動**：理性＝**最大期望效用（MEU）**，在不確定下挑最好的一步；<strong>往哪去</strong>→ Ch16–18 複雜決策（MDP 連續決策、多代理賽局）。<span class="en">The through-line: AIMA crosses from uncertain reasoning into decisions. From: <a href="/acrobuster-lessons/lessons/117-aima-ch14-temporal-reasoning.html">Ch14 temporal reasoning</a> (filtering updates belief over time — but only *knows* how the world might be). You are here: Ch15 wires belief to action — rationality = Maximum Expected Utility, picking the best single step under uncertainty. To: Ch16–18 complex decisions (MDPs, multi-agent games).</span></figcaption>
</figure>

**🦞 5A10 的三句話導覽** — **① 從哪來**：Ch12–14 教代理**怎麼相信**——機率當尺、貝氏網路壓指數、filtering 隨時間更新。但「相信」不是終點，代理得**做事**。**② 你在這**：Ch15 把信念接到行動。理性的定義就是 **MEU（最大期望效用）**：每個行動把「結果×機率×效用」加權取期望，選最大的那個。三塊骨架——偏好公理**保證效用函數存在**、對錢的效用**凹就是怕風險**、情報的價值（VOI）＝**它讓你改變決定多賺的期望效用**。**③ 往哪去**：Ch16–18 把「一步決策」擴成「連續決策」（MDP）與「多方互動」（賽局）。**一句話**：全書從「知道世界」轉到「該怎麼做」，Ch15 是那個轉軸。

::: en
**🦞 Hi, I'm 5A10.** **① From:** Ch12–14 taught the agent *how to believe* — probability as a ruler, Bayes nets to beat the exponential, filtering to update over time. But believing isn't the end; an agent must *act*. **② You are here:** Ch15 wires belief to action. Rationality *is* MEU (Maximum Expected Utility): for each action, weight outcome × probability × utility into an expectation and pick the max. Three pillars — preference axioms *guarantee a utility function exists*, concave utility for money *is* risk aversion, and the Value of Information = the extra expected utility you gain by *changing your decision*. **③ To:** Ch16–18 extend one-shot decisions to sequential ones (MDPs) and multi-party ones (games). In one line: the book turns from *knowing the world* to *what to do*, and Ch15 is that hinge.
:::

::: src
出處 Source：縱貫導覽為本站作者原創的全書脈絡統整（5A10 敘事），對應 AIMA 4th ed. 各章定位。Author's original through-line overview (5A10 narration) of the AIMA 4e arc.
:::

## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/118-aima-ch15-simple-decisions.png?v=5" alt="ACROBUSTER AIMA Ch15 圖卡：做簡單決策。理性＝最大期望效用 MEU：每個行動把結果照機率加權乘效用取期望、選最大。偏好六公理保證效用函數存在。對金錢效用凹＝怕風險，確定等價低於期望金額的差＝風險溢酬。情報價值 VOI＝它讓你改變決定多賺的期望效用，不改變決定則為零。工具＝決策網路(機率節點＋決策節點＋效用節點)。一句話：把信念接到行動的轉軸。" />
</figure>

<figure class="lesson-hero">
<svg viewBox="0 0 720 250" width="100%" role="img" aria-label="最大期望效用 MEU 概觀:左邊代理面對一個行動,行動通往兩個不確定結果,各有機率與效用。期望效用 EU 等於每個結果的機率乘效用再相加。右邊比較兩個行動 A 與 B 的 EU,選 EU 較大的那個,這就是 MEU 原則。底下一行:機率回答世界可能怎樣,效用回答我多想要,兩者相乘取期望就是理性決策。">
<rect x="0" y="0" width="720" height="250" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">最大期望效用（MEU）＝機率 × 效用，取期望最大的行動</text>
<defs><marker id="me15" markerWidth="11" markerHeight="11" refX="8" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#8892b0"/></marker></defs>
<g font-family="Helvetica,Arial,sans-serif">
<!-- action A tree -->
<rect x="40" y="96" width="92" height="40" rx="8" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="86" y="121" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">行動 A</text>
<line x1="132" y1="108" x2="214" y2="78" stroke="#8892b0" stroke-width="2" marker-end="url(#me15)"/>
<line x1="132" y1="124" x2="214" y2="158" stroke="#8892b0" stroke-width="2" marker-end="url(#me15)"/>
<text x="168" y="80" fill="#9cc0ff" font-size="10">p₁</text>
<text x="168" y="152" fill="#9cc0ff" font-size="10">p₂</text>
<rect x="218" y="58" width="150" height="38" rx="7" fill="#13203f" stroke="#3B6EF2"/><text x="293" y="82" text-anchor="middle" fill="#9cc0ff" font-size="12">結果①　效用 U₁</text>
<rect x="218" y="140" width="150" height="38" rx="7" fill="#13203f" stroke="#3B6EF2"/><text x="293" y="164" text-anchor="middle" fill="#9cc0ff" font-size="12">結果②　效用 U₂</text>
<!-- EU formula -->
<rect x="396" y="88" width="300" height="56" rx="10" fill="#2a2140" stroke="#F2C14E"/>
<text x="546" y="112" text-anchor="middle" fill="#f0d88a" font-size="14" font-weight="700">EU(A) ＝ p₁·U₁ ＋ p₂·U₂</text>
<text x="546" y="132" text-anchor="middle" fill="#e6cf92" font-size="11">每個結果「機率 × 效用」再相加</text>
<!-- choose max -->
<rect x="396" y="158" width="300" height="40" rx="10" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="546" y="183" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">MEU：選 EU 最大的行動 → 做它</text>
<!-- bottom -->
<rect x="40" y="208" width="656" height="28" rx="6" fill="#101838" stroke="#2A335E"/>
<text x="368" y="226" text-anchor="middle" fill="#8892b0" font-size="11">機率回答「世界可能怎樣」，效用回答「我多想要」；兩者相乘取期望 ＝ 理性決策的定義。</text>
</g>
</svg>
<figcaption>↑ <strong>MEU 的骨架</strong>：每個行動像一棵小樹——岔出幾個不確定結果，各帶一個<strong style="color:#9cc0ff">機率</strong>與一個<strong style="color:#9cc0ff">效用</strong>。<strong style="color:#F2C14E">期望效用 EU</strong>＝把每個結果「機率×效用」相加；<strong style="color:#34C759">MEU 原則</strong>＝選 EU 最大的行動。<strong>機率</strong>回答「世界可能怎樣」、<strong>效用</strong>回答「我多想要」，兩者相乘取期望，就是理性決策的定義。<span class="en">The MEU skeleton: each action is a little tree branching into uncertain outcomes, each with a probability and a utility. Expected utility EU = sum of probability × utility; the MEU principle = pick the action with the highest EU. Probability answers "how might the world be," utility answers "how much do I want it"; multiply and take the expectation — that is the definition of rational choice. Author's original figure of R&N Ch16.</span></figcaption>
</figure>

**效用函數不是硬塞的——是偏好自洽後「必然浮現」的**。AIMA 的 von Neumann–Morgenstern 結果說：只要你的偏好滿足**六條公理**，就一定存在一個效用函數 U，讓「偏好 A 勝過 B」恰好等價於「U(A) > U(B)」：

| 公理 | 白話 | 違反會怎樣 |
|---|---|---|
| **可排序** Orderability | 任兩個選項，你要嘛偏好其一、要嘛無差異 | 無法比較＝無法選 |
| **可遞移** Transitivity | A≻B 且 B≻C ⇒ A≻C | 可被「抽水幫浦」循環騙錢（A→B→C→A 每步付費） |
| **連續** Continuity | 介於最好最壞之間，存在某機率讓你無差異 | 效用值定不出來 |
| **可替換** Substitutability | 無差異的選項，放進任何賭局可互換 | 偏好不一致 |
| **單調** Monotonicity | 獎品一樣時，中大獎機率越高越好 | 偏好與機率脫鉤 |
| **可分解** Decomposability | 「複合賭局」可攤平成「單層賭局」 | 在乎賭的形式而非結果 |

> 我的統整：這組公理的精神是「**理性不是要你有特定偏好，而是要你的偏好別自相矛盾**」。遞移性最關鍵——違反它（A≻B≻C≻A）就會被 money pump 無限抽錢。一旦自洽，一個實數效用就**數學上必然存在**。這跟我在 trustworthy AI 的立場同構：我們不規定模型「該相信什麼」，但要求它的判斷**內部一致、可被檢查**。

::: en
**A utility function isn't imposed — it *emerges* once preferences are self-consistent.** The von Neumann–Morgenstern result: if your preferences satisfy six axioms (orderability, transitivity, continuity, substitutability, monotonicity, decomposability), then a utility function U is guaranteed to exist with "prefer A to B" ⇔ "U(A) > U(B)." The spirit: rationality doesn't demand particular preferences, only that they not contradict themselves. Transitivity is the sharpest — violate it (A≻B≻C≻A) and a *money pump* drains you cent by cent around the loop. Once consistent, a real-valued utility *must* exist. This mirrors my trustworthy-AI stance: we don't dictate what a model should believe, we require its judgments be internally consistent and checkable.
:::

::: src
出處 Source：AIMA 3rd ed. §16.1–16.2（utility theory；preference axioms；MEU），作者改寫重述；六公理對照表為作者整理。money-pump 直覺與 trustworthy-AI 類比為作者論述。Paraphrased from R&N §16.1–16.2; the axiom table and the money-pump/trustworthy-AI bridge are the author's.
:::

---

**對金錢的效用是「凹」的——這條凹性，就是「怕風險」本身**

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 340" width="100%" role="img" aria-label="風險趨避曲線:橫軸是金錢,縱軸是效用。一條向上但逐漸變平的凹曲線。賭局 50 趴拿 0、50 趴拿 1000,期望金額是 500,畫在橫軸中點。凹曲線讓期望金額 500 對應的效用,高於賭局的期望效用(兩端點效用的中點)。兩者在縱軸的落差說明:同樣期望值,拿穩的比賭的效用高,這就是風險趨避。確定等價是指讓你覺得跟賭局一樣好的那筆確定金額,它小於 500;500 減確定等價的差額,就是你願意付出的風險溢酬,保險公司就賺這筆。">
<rect x="0" y="0" width="720" height="340" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">效用對金錢「凹」＝怕風險：同樣期望值，拿穩的勝過賭</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- axes -->
<line x1="80" y1="290" x2="560" y2="290" stroke="#2A335E" stroke-width="2"/>
<line x1="80" y1="290" x2="80" y2="70" stroke="#2A335E" stroke-width="2"/>
<text x="560" y="310" text-anchor="end" fill="#8892b0" font-size="11">金錢 $</text>
<text x="70" y="80" text-anchor="end" fill="#8892b0" font-size="11">效用 U</text>
<!-- concave curve: from (80,290) rising, flattening to (560,110) -->
<path d="M80,290 Q220,120 560,110" fill="none" stroke="#34C759" stroke-width="3"/>
<!-- x marks: 0 at 80, 1000 at 540, 500 at 310 -->
<line x1="80" y1="290" x2="80" y2="294" stroke="#8892b0"/>
<line x1="310" y1="290" x2="310" y2="296" stroke="#F2C14E" stroke-width="2"/>
<line x1="540" y1="290" x2="540" y2="294" stroke="#8892b0"/>
<text x="80" y="308" text-anchor="middle" fill="#8892b0" font-size="10">$0</text>
<text x="310" y="312" text-anchor="middle" fill="#f0d88a" font-size="10" font-weight="700">$500＝期望金額</text>
<text x="540" y="308" text-anchor="middle" fill="#8892b0" font-size="10">$1000</text>
<!-- endpoints on curve -->
<circle cx="80" cy="290" r="4" fill="#3B6EF2"/>
<circle cx="540" cy="124" r="4" fill="#3B6EF2"/>
<!-- chord between endpoints -->
<line x1="80" y1="290" x2="540" y2="124" stroke="#3B6EF2" stroke-width="2" stroke-dasharray="5 4"/>
<!-- midpoint of chord = EU of gamble at x=310 -->
<circle cx="310" cy="207" r="5" fill="#3B6EF2"/>
<text x="318" y="205" fill="#9cc0ff" font-size="11">賭局期望效用 EU（弦中點）</text>
<!-- point on curve at x=310 = U(500) -->
<circle cx="310" cy="150" r="5" fill="#34C759"/>
<text x="318" y="146" fill="#9fd9b0" font-size="11" font-weight="700">U($500)＝拿穩的效用（更高）</text>
<!-- gap -->
<line x1="310" y1="150" x2="310" y2="207" stroke="#F2C14E" stroke-width="2"/>
<text x="300" y="182" text-anchor="end" fill="#f0d88a" font-size="10">落差</text>
<!-- certainty equivalent: where chord-midpoint utility meets curve, drop to x -->
<line x1="214" y1="207" x2="310" y2="207" stroke="#e39a95" stroke-width="1.5" stroke-dasharray="3 3"/>
<circle cx="214" cy="207" r="4" fill="#E74238"/>
<line x1="214" y1="207" x2="214" y2="290" stroke="#E74238" stroke-width="1.5" stroke-dasharray="3 3"/>
<text x="214" y="308" text-anchor="middle" fill="#efb0ab" font-size="10" font-weight="700">確定等價</text>
<!-- risk premium bracket -->
<line x1="214" y1="276" x2="310" y2="276" stroke="#F2C14E" stroke-width="1.5"/>
<text x="262" y="270" text-anchor="middle" fill="#f0d88a" font-size="9">風險溢酬</text>
<!-- legend box -->
<rect x="420" y="150" width="276" height="130" rx="10" fill="#101838" stroke="#2A335E"/>
<text x="434" y="172" fill="#9fd9b0" font-size="11" font-weight="700">怎麼讀：</text>
<text x="434" y="192" fill="#c9d2f0" font-size="10.5">· 綠線＝效用曲線（凹：越有錢，每塊</text>
<text x="444" y="207" fill="#c9d2f0" font-size="10.5">錢帶來的開心遞減）</text>
<text x="434" y="226" fill="#c9d2f0" font-size="10.5">· U($500) > 賭局 EU → 拿穩的贏</text>
<text x="434" y="245" fill="#c9d2f0" font-size="10.5">· 確定等價 < $500；差額＝風險溢酬</text>
<text x="434" y="264" fill="#efb0ab" font-size="10.5">· 保險＝你付溢酬把風險丟給公司</text>
</g>
</svg>
<figcaption>↑ <strong>凹效用＝風險趨避</strong>：賭局「50% $0／50% $1000」期望金額＝<strong style="color:#f0d88a">$500</strong>。效用曲線是<strong style="color:#34C759">凹</strong>的（越有錢、每塊錢的開心遞減），所以 <strong style="color:#34C759">U($500)（拿穩的）</strong> 高於 <strong style="color:#9cc0ff">賭局的期望效用（弦中點）</strong>——這條落差**就是**風險趨避。讓你覺得「跟賭局一樣好」的那筆確定金額叫<strong style="color:#E74238">確定等價</strong>，它小於 $500；<strong style="color:#f0d88a">$500 − 確定等價＝風險溢酬</strong>，也就是你願意付出去買安心的錢——**保險公司賺的正是這筆**。<span class="en">Concave utility = risk aversion. A gamble "50% $0 / 50% $1000" has expected value $500. Because utility is concave (each extra dollar adds less happiness), U($500) (the sure thing) sits above the gamble's expected utility (the chord midpoint) — that gap *is* risk aversion. The certain amount that feels as good as the gamble is the certainty equivalent (below $500); $500 − certainty equivalent = the risk premium you'll pay for peace of mind — exactly what insurers earn. Author's original figure of R&N §16.3.</span></figcaption>
</figure>

**多屬性效用：當一個結果有好幾個面向（價格、品質、等待時間…），怎麼壓成一個效用？（§16.4）**

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 320" width="100%" role="img" aria-label="多屬性效用。左半講支配:兩個方案 A 與 B,各有三個屬性 價格、品質、等待。若 A 在每個屬性都不比 B 差、且至少一項更好,A 就嚴格支配 B,不必算出確切效用就能直接刪掉 B。不確定時改用隨機支配,比的是累積分布。右半講偏好獨立:當各屬性彼此偏好獨立(互相偏好獨立 MPI),整體價值函數就能加法分解成各屬性分價值的加權總和 V 等於 w1 乘 V1 加 w2 乘 V2 加 w3 乘 V3。下方一句:支配先免費剪枝,剩下的再用加權總和比較。">
<rect x="0" y="0" width="720" height="320" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">多屬性效用：① 支配先剪枝　② 偏好獨立 → 加權總和</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- left: dominance -->
<text x="186" y="58" text-anchor="middle" fill="#9fd9b0" font-size="12" font-weight="700">① 支配 Dominance（免算效用就剪枝）</text>
<rect x="40" y="72" width="292" height="150" rx="10" fill="#101838" stroke="#2A335E"/>
<text x="70" y="96" fill="#8892b0" font-size="11">屬性</text>
<text x="160" y="96" text-anchor="middle" fill="#9cc0ff" font-size="11">價格↓</text>
<text x="228" y="96" text-anchor="middle" fill="#9cc0ff" font-size="11">品質↑</text>
<text x="300" y="96" text-anchor="middle" fill="#9cc0ff" font-size="11">等待↓</text>
<line x1="56" y1="104" x2="316" y2="104" stroke="#2A335E"/>
<text x="62" y="128" fill="#34C759" font-size="12" font-weight="700">方案 A</text>
<text x="160" y="128" text-anchor="middle" fill="#bfe8c9" font-size="11">$$</text>
<text x="228" y="128" text-anchor="middle" fill="#bfe8c9" font-size="11">高</text>
<text x="300" y="128" text-anchor="middle" fill="#bfe8c9" font-size="11">短</text>
<text x="62" y="156" fill="#e39a95" font-size="12" font-weight="700">方案 B</text>
<text x="160" y="156" text-anchor="middle" fill="#efb0ab" font-size="11">$$$</text>
<text x="228" y="156" text-anchor="middle" fill="#efb0ab" font-size="11">低</text>
<text x="300" y="156" text-anchor="middle" fill="#efb0ab" font-size="11">長</text>
<line x1="56" y1="168" x2="316" y2="168" stroke="#2A335E"/>
<text x="186" y="190" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">A 每項都不比 B 差、且更好 → A 嚴格支配 B</text>
<text x="186" y="210" text-anchor="middle" fill="#e6cf92" font-size="10">不確定時用「隨機支配」比累積分布</text>
<!-- right: additive -->
<text x="532" y="58" text-anchor="middle" fill="#9fd9b0" font-size="12" font-weight="700">② 偏好獨立 → 加法分解</text>
<rect x="356" y="72" width="328" height="150" rx="10" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="520" y="104" text-anchor="middle" fill="#c9d2f0" font-size="11">各屬性彼此「互相偏好獨立」(MPI) 時，</text>
<text x="520" y="124" text-anchor="middle" fill="#c9d2f0" font-size="11">整體價值可攤成各屬性分價值的加權和：</text>
<rect x="396" y="138" width="248" height="40" rx="8" fill="#2a2140" stroke="#F2C14E"/>
<text x="520" y="164" text-anchor="middle" fill="#f0d88a" font-size="14" font-weight="700">V(x) ＝ w₁V₁(x₁)＋w₂V₂(x₂)＋…</text>
<text x="520" y="200" text-anchor="middle" fill="#e6cf92" font-size="10">權重 wᵢ ＝ 各屬性的相對重要性；賭局版 → 乘法效用</text>
<!-- bottom -->
<rect x="40" y="236" width="644" height="34" rx="8" fill="#101838" stroke="#2A335E"/>
<text x="362" y="258" text-anchor="middle" fill="#8892b0" font-size="11">先用支配免費剪掉爛選項；剩下的若屬性偏好獨立，就用加權總和比，不必問一堆兩兩賭局。</text>
</g>
</svg>
<figcaption>↑ <strong>多屬性效用</strong>：結果常有好幾個面向，硬要人對每種組合排序不切實際。兩個工具讓它可算：<strong style="color:#34C759">① 支配</strong>——若方案 A 在<strong>每個</strong>屬性都不比 B 差、且至少一項更好，A <strong>嚴格支配</strong> B，免算效用就能刪掉 B（不確定時改用比累積分布的<strong>隨機支配</strong>）；<strong style="color:#F2C14E">② 偏好獨立</strong>——當各屬性<strong>互相偏好獨立（MPI）</strong>，整體價值就能<strong>加法分解</strong>成各屬性分價值的加權總和 <strong style="color:#f0d88a">V(x)＝Σwᵢ Vᵢ(xᵢ)</strong>（賭局/不確定版則分解成乘法效用）。先剪枝、再加權，把「對無數組合排序」縮成「定幾個權重」。<span class="en">Multiattribute utility. Outcomes usually have several dimensions; ranking every combination by hand is hopeless. Two tools make it tractable: <strong>(1) Dominance</strong> — if A is no worse than B on <em>every</em> attribute and strictly better on at least one, A <em>strictly dominates</em> B and can be pruned without computing utility (under uncertainty, use <em>stochastic dominance</em> on the cumulative distributions); <strong>(2) Preference independence</strong> — when attributes are <em>mutually preferentially independent (MPI)</em>, overall value decomposes <em>additively</em> into a weighted sum of per-attribute values V(x)=ΣwᵢVᵢ(xᵢ) (the lottery version decomposes into a multiplicative utility). Prune first, then weight — turning "rank infinitely many bundles" into "set a few weights." Author's original figure of R&N §16.4.</span></figcaption>
</figure>

**情報的價值（VOI）＝它讓你改變決定、因而多賺的期望效用**——決策網路把這一切接起來：

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 260" width="100%" role="img" aria-label="決策網路與情報價值:左邊一個決策網路,橢圓機率節點 天氣 用箭頭指向菱形決策節點 活動 和 鑽石效用節點 開心。右邊說明情報價值 VOI:比較先查情報再決定、與直接決定兩者的期望效用,差額就是情報的價值;若情報不會改變你的選擇,價值為零。下方一句:理性代理只在情報價值大於情報成本時才付錢去查。">
<rect x="0" y="0" width="720" height="260" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">決策網路 ＋ 情報價值（VOI）</text>
<defs><marker id="dn15" markerWidth="11" markerHeight="11" refX="8" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#8892b0"/></marker></defs>
<g font-family="Helvetica,Arial,sans-serif">
<!-- decision network -->
<text x="180" y="58" text-anchor="middle" fill="#9fd9b0" font-size="12" font-weight="700">決策網路：三種節點</text>
<ellipse cx="110" cy="110" rx="58" ry="34" fill="#13203f" stroke="#3B6EF2" stroke-width="2"/>
<text x="110" y="108" text-anchor="middle" fill="#9cc0ff" font-size="12" font-weight="700">天氣</text>
<text x="110" y="124" text-anchor="middle" fill="#9cc0ff" font-size="9">機率節點(橢圓)</text>
<rect x="60" y="178" width="100" height="52" rx="4" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="110" y="200" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">活動</text>
<text x="110" y="216" text-anchor="middle" fill="#34C759" font-size="9">決策節點(方形)</text>
<path d="M250,150 l40,-26 l40,26 l-40,26 Z" fill="#2a2140" stroke="#F2C14E" stroke-width="2"/>
<text x="290" y="148" text-anchor="middle" fill="#f0d88a" font-size="12" font-weight="700">開心</text>
<text x="290" y="162" text-anchor="middle" fill="#f0d88a" font-size="9">效用節點(菱形)</text>
<line x1="140" y1="138" x2="258" y2="140" stroke="#8892b0" stroke-width="2" marker-end="url(#dn15)"/>
<line x1="160" y1="196" x2="255" y2="160" stroke="#8892b0" stroke-width="2" marker-end="url(#dn15)"/>
<text x="195" y="128" fill="#8892b0" font-size="9">影響</text>
<!-- VOI -->
<rect x="356" y="70" width="340" height="110" rx="10" fill="#101838" stroke="#2A335E"/>
<text x="372" y="92" fill="#9fd9b0" font-size="12" font-weight="700">情報價值 VOI ＝</text>
<text x="372" y="114" fill="#c9d2f0" font-size="11">EU（先查情報再決定）</text>
<text x="372" y="134" fill="#c9d2f0" font-size="11">− EU（不查、直接決定）</text>
<text x="372" y="160" fill="#efb0ab" font-size="11" font-weight="700">情報若不會改變你的選擇 → VOI ＝ 0</text>
<rect x="356" y="192" width="340" height="44" rx="10" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="526" y="212" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">理性代理：VOI > 情報成本 才付錢去查</text>
<text x="526" y="228" text-anchor="middle" fill="#9fd9b0" font-size="10">（這就是「該不該先查清楚再決定」的尺）</text>
</g>
</svg>
<figcaption>↑ <strong>決策網路</strong>用三種節點把問題畫清楚：<strong style="color:#3B6EF2">機率節點</strong>（橢圓，不確定狀態如天氣）、<strong style="color:#34C759">決策節點</strong>（方形，你能選的行動）、<strong style="color:#F2C14E">效用節點</strong>（菱形，結果的好壞）。<strong>情報價值 VOI</strong>＝「先查情報再決定」比「直接決定」多賺的期望效用；**若情報不會改變你的選擇，它的價值＝0**。理性代理只在 <strong style="color:#34C759">VOI > 情報成本</strong> 時才付錢去查——這正是「該不該先查清楚再決定」的那把尺。<span class="en">A decision network draws the problem with three node types: chance nodes (ovals, uncertain states like weather), decision nodes (rectangles, actions you choose), and utility nodes (diamonds, how good an outcome is). VOI = the extra expected utility of "gather info, then decide" over "decide now"; if the info wouldn't change your choice, its value is 0. A rational agent pays for information only when VOI > its cost — the ruler for "should I check first before deciding." Author's original figure of R&N §16.5–16.6.</span></figcaption>
</figure>

**決策論專家系統：把 MEU／VOI 變成真實世界的決策支援流程（§16.7）**

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 300" width="100%" role="img" aria-label="決策論專家系統的建置流程,以醫療 主動脈窄縮 為例,六個步驟串成一條管線。第一步建因果模型,把所有症狀、疾病、治療、結果的定性關係畫成圖。第二步簡化成定性決策網路,刪掉跟決策無關的變數。第三步填機率,來自資料、文獻或專家。第四步填效用,醫療用品質調整壽命年 QALY 與微死亡率 micromort 當單位。第五步輸入病患證據並評估網路,取最大期望效用得到最佳治療。第六步做敏感度分析,看決策對機率與效用的小幅變動是否穩健,穩健才採信,否則回頭補資料。下方一句:專家系統不是給一個答案,而是給一個可檢查、可做敏感度分析的決策網路。">
<rect x="0" y="0" width="720" height="300" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">決策論專家系統：六步建一個「可檢查」的決策網路（醫療例：主動脈窄縮）</text>
<defs><marker id="es15" markerWidth="11" markerHeight="11" refX="8" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#8892b0"/></marker></defs>
<g font-family="Helvetica,Arial,sans-serif" font-size="10.5">
<!-- 6 pipeline boxes in two rows -->
<rect x="28" y="58" width="150" height="58" rx="9" fill="#13203f" stroke="#3B6EF2"/>
<text x="103" y="80" text-anchor="middle" fill="#9cc0ff" font-size="11" font-weight="700">① 建因果模型</text>
<text x="103" y="98" text-anchor="middle" fill="#c9d2f0">症狀·疾病·治療·結果</text>
<text x="103" y="111" text-anchor="middle" fill="#8892b0" font-size="9">定性關係全畫出</text>
<path d="M178,87 H206" stroke="#8892b0" stroke-width="2" marker-end="url(#es15)"/>
<rect x="208" y="58" width="150" height="58" rx="9" fill="#13203f" stroke="#3B6EF2"/>
<text x="283" y="80" text-anchor="middle" fill="#9cc0ff" font-size="11" font-weight="700">② 簡化為決策網路</text>
<text x="283" y="98" text-anchor="middle" fill="#c9d2f0">刪與決策無關的變數</text>
<text x="283" y="111" text-anchor="middle" fill="#8892b0" font-size="9">定性 → 可評估</text>
<path d="M358,87 H386" stroke="#8892b0" stroke-width="2" marker-end="url(#es15)"/>
<rect x="388" y="58" width="150" height="58" rx="9" fill="#2a2140" stroke="#F2C14E"/>
<text x="463" y="80" text-anchor="middle" fill="#f0d88a" font-size="11" font-weight="700">③ 填機率</text>
<text x="463" y="98" text-anchor="middle" fill="#e6cf92">資料／文獻／專家</text>
<text x="463" y="111" text-anchor="middle" fill="#8892b0" font-size="9">P(結果│治療,狀態)</text>
<path d="M538,87 H566" stroke="#8892b0" stroke-width="2" marker-end="url(#es15)"/>
<rect x="540" y="58" width="152" height="58" rx="9" fill="#2a2140" stroke="#F2C14E"/>
<text x="616" y="80" text-anchor="middle" fill="#f0d88a" font-size="11" font-weight="700">④ 填效用</text>
<text x="616" y="98" text-anchor="middle" fill="#e6cf92">QALY／micromort</text>
<text x="616" y="111" text-anchor="middle" fill="#8892b0" font-size="9">把生命/健康換成效用</text>
<!-- row 2 -->
<path d="M616,116 V134" stroke="#8892b0" stroke-width="2" marker-end="url(#es15)"/>
<rect x="388" y="136" width="304" height="58" rx="9" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="540" y="158" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">⑤ 輸入病患證據 → 評估網路取 MEU</text>
<text x="540" y="176" text-anchor="middle" fill="#bfe8c9">算出期望效用最高的治療方案</text>
<text x="540" y="189" text-anchor="middle" fill="#8892b0" font-size="9">= 前面 MEU／決策網路那套直接上場</text>
<path d="M388,165 H360 V165" stroke="#8892b0" stroke-width="2"/>
<path d="M386,165 H360" stroke="#8892b0" stroke-width="2" marker-end="url(#es15)"/>
<rect x="28" y="136" width="330" height="58" rx="9" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="193" y="158" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">⑥ 敏感度分析（關鍵一步）</text>
<text x="193" y="176" text-anchor="middle" fill="#bfe8c9">機率/效用小幅變動，決策會翻盤嗎？</text>
<text x="193" y="189" text-anchor="middle" fill="#e39a95" font-size="9">穩健 → 採信；會翻 → 回頭補資料</text>
<!-- footer -->
<rect x="28" y="212" width="664" height="68" rx="10" fill="#101838" stroke="#2A335E"/>
<text x="360" y="234" text-anchor="middle" fill="#9fd9b0" font-size="11" font-weight="700">核心洞見</text>
<text x="360" y="254" text-anchor="middle" fill="#c9d2f0" font-size="10.5">專家系統給的不是「一個神諭式答案」，而是一個<tspan fill="#f0d88a" font-weight="700">可檢查、可做敏感度分析</tspan>的決策網路。</text>
<text x="360" y="272" text-anchor="middle" fill="#8892b0" font-size="10">決策穩不穩，比決策本身更重要——這正是「可信賴決策支援」的精神。</text>
</g>
</svg>
<figcaption>↑ <strong>決策論專家系統</strong>（R&N 以醫療「主動脈窄縮」診療為例）：把前面所有工具組成一條**真實世界決策支援管線**——① 建**因果模型**（症狀·疾病·治療·結果的定性關係）→ ② 簡化成**定性決策網路**（刪與決策無關的變數）→ ③ 填**機率**（資料／文獻／專家）→ ④ 填**效用**（醫療用 <strong>QALY</strong> 品質調整壽命年、<strong>micromort</strong> 百萬分之一死亡率當單位，把生命與健康換算成效用）→ ⑤ 輸入病患證據、**評估網路取 MEU** 得最佳治療 → ⑥ **敏感度分析**：若機率／效用小幅變動就讓決策翻盤，代表還不能採信、得回頭補資料。<strong style="color:#f0d88a">關鍵洞見</strong>：專家系統給的不是神諭式答案，而是一個**可檢查、可做敏感度分析**的決策網路——決策穩不穩，比答案本身更重要。<span class="en">Decision-theoretic expert systems (R&N's medical example: aortic coarctation). The whole chapter's tools become a real-world decision-support pipeline: (1) build a <strong>causal model</strong> (qualitative links among symptoms, disorders, treatments, outcomes); (2) simplify to a <strong>qualitative decision network</strong> (drop variables irrelevant to the decision); (3) assign <strong>probabilities</strong> (data / literature / experts); (4) assign <strong>utilities</strong> — medicine uses <strong>QALYs</strong> (quality-adjusted life years) and <strong>micromorts</strong> (one-in-a-million chance of death) to turn life and health into utility; (5) enter the patient's evidence and <strong>evaluate the network for MEU</strong> → best treatment; (6) <strong>sensitivity analysis</strong>: if small changes in probabilities/utilities flip the decision, it isn't yet trustworthy — go back and gather more data. Key insight: the system delivers not an oracle's answer but a <em>checkable</em> decision network on which you can run sensitivity analysis — whether the decision is <em>robust</em> matters more than the decision itself. Author's original figure of R&N §16.7.</span></figcaption>
</figure>

**🦞 真實演練：5A10 的週末抉擇——擺攤賣龍蝦堡，還是在家複習？（MEU ＋ VOI）**

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 440" width="100%" role="img" aria-label="萌蝦家族週末決策真實演練。不確定狀態是天氣:晴 70 趴、雨 30 趴。兩個行動:擺攤賣龍蝦堡,晴天開心加 100、雨天開心減 40;在家複習,不受天氣影響固定加 20。先算最大期望效用:擺攤的期望效用等於 0.7 乘 100 加 0.3 乘負 40 等於 58;在家複習 20。58 大於 20,所以沒情報時選擺攤。再算情報價值:IKARI 能查精準天氣預報,若報晴就擺攤拿 100、若報雨就改在家拿 20,有完美情報的期望效用等於 0.7 乘 100 加 0.3 乘 20 等於 76。情報價值等於 76 減 58 等於 18。只要查預報的成本小於 18 開心點數就值得查。5A10 做決策、IKARI 查情報、Manten 看帳。">
<rect x="0" y="0" width="720" height="440" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">🦞 週末抉擇：擺攤賣龍蝦堡 vs 在家複習（MEU ＋ VOI）</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- mascots -->
<image href="../assets/acro-5a10.png" x="28" y="44" width="56" height="60"/>
<text x="56" y="118" text-anchor="middle" fill="#9fd9b0" font-size="9">5A10 做決策</text>
<image href="../assets/acro-ikari.png" x="330" y="44" width="54" height="56"/>
<text x="357" y="114" text-anchor="middle" fill="#9fd9b0" font-size="9">IKARI 查情報</text>
<image href="../assets/acro-manten.png" x="636" y="46" width="54" height="56"/>
<text x="663" y="114" text-anchor="middle" fill="#9fd9b0" font-size="9">Manten 看帳</text>
<!-- state + utility table -->
<rect x="100" y="48" width="210" height="60" rx="8" fill="#101838" stroke="#2A335E"/>
<text x="205" y="68" text-anchor="middle" fill="#9cc0ff" font-size="11" font-weight="700">不確定：天氣</text>
<text x="205" y="88" text-anchor="middle" fill="#c9d2f0" font-size="11">☀️ 晴 70%　｜　🌧 雨 30%</text>
<text x="205" y="102" text-anchor="middle" fill="#8892b0" font-size="9">效用單位＝開心點數</text>
<!-- step 1: MEU -->
<rect x="24" y="128" width="672" height="112" rx="12" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="40" y="150" fill="#34C759" font-size="13" font-weight="700">① 沒情報時：最大期望效用（MEU）</text>
<!-- staan -->
<text x="40" y="174" fill="#bfe8c9" font-size="12" font-weight="700">擺攤 🍔</text>
<text x="120" y="174" fill="#c9d2f0" font-size="11">晴 +100　雨 −40　→　EU ＝ 0.7×100 ＋ 0.3×(−40) ＝ 70 − 12 ＝</text>
<text x="600" y="174" fill="#f0d88a" font-size="13" font-weight="700">58</text>
<text x="40" y="200" fill="#bfe8c9" font-size="12" font-weight="700">在家 📖</text>
<text x="120" y="200" fill="#c9d2f0" font-size="11">不受天氣影響，固定 +20　→　EU ＝</text>
<text x="600" y="200" fill="#9fd9b0" font-size="13" font-weight="700">20</text>
<text x="40" y="226" fill="#34C759" font-size="12" font-weight="700">58 > 20 → 沒情報就「擺攤」，期望效用 58。</text>
<!-- step 2: VOI -->
<rect x="24" y="250" width="672" height="130" rx="12" fill="#13203f" stroke="#3B6EF2" stroke-width="2"/>
<text x="40" y="272" fill="#9cc0ff" font-size="13" font-weight="700">② 情報價值（VOI）：IKARI 能查「精準天氣預報」值得買嗎？</text>
<text x="40" y="296" fill="#c9d2f0" font-size="11">報晴（70%）→ 擺攤拿 100　｜　報雨（30%）→ 改在家拿 20（比擺攤 −40 好）</text>
<text x="40" y="320" fill="#c9d2f0" font-size="11">EU（有完美情報）＝ 0.7×100 ＋ 0.3×20 ＝ 70 ＋ 6 ＝ <tspan fill="#9cc0ff" font-weight="700">76</tspan></text>
<text x="40" y="344" fill="#f0d88a" font-size="12" font-weight="700">VOI ＝ 76 − 58 ＝ 18</text>
<text x="300" y="344" fill="#e6cf92" font-size="11">（情報把「雨天硬擺攤」的損失救回來）</text>
<text x="40" y="368" fill="#34C759" font-size="12" font-weight="700">決策：查預報成本 < 18 開心點數 → 值得查；否則直接擺攤。</text>
<!-- footer -->
<rect x="24" y="390" width="672" height="34" rx="8" fill="#101838" stroke="#2A335E"/>
<text x="360" y="412" text-anchor="middle" fill="#8892b0" font-size="11">MEU 給「沒情報怎麼選」，VOI 給「要不要先查再選」——同一把尺，量的是期望效用。</text>
</g>
</svg>
<figcaption>↑ <strong>真實演練（萌蝦家族）</strong>：天氣不確定（<strong style="color:#9cc0ff">晴 70%／雨 30%</strong>）。<strong>① MEU</strong>：擺攤 EU ＝ 0.7×100＋0.3×(−40) ＝ <strong style="color:#f0d88a">58</strong>，在家複習 ＝ <strong style="color:#9fd9b0">20</strong> → 沒情報就**擺攤**。<strong>② VOI</strong>：IKARI 查到完美天氣預報後，報雨就改在家（救回 −40 的慘況）→ EU ＝ 0.7×100＋0.3×20 ＝ <strong style="color:#9cc0ff">76</strong>，<strong style="color:#f0d88a">VOI ＝ 76 − 58 ＝ 18</strong>。只要**查預報的成本 < 18** 就值得查。MEU 回答「沒情報怎麼選」，VOI 回答「要不要先查再選」——同一把尺。<span class="en">Worked example: weather is uncertain (sunny 70% / rainy 30%). MEU: the stall gives EU = 0.7×100 + 0.3×(−40) = 58, studying = 20 → with no info, run the stall. VOI: with a perfect forecast, switch to studying when rain is predicted (rescuing the −40 disaster) → EU = 0.7×100 + 0.3×20 = 76, so VOI = 76 − 58 = 18 — worth buying the forecast iff it costs under 18. MEU answers "what to pick with no info," VOI answers "whether to gather info first" — the same ruler, measured in expected utility.</span></figcaption>
</figure>

## 為什麼重要 · Why it matters

Ch15 是全書從「**知道世界**」跨到「**該怎麼做**」的轉軸。前面所有不確定推理（機率、貝氏網路、filtering）都是為了算出「世界可能怎樣」的信念；Ch15 把這信念乘上「我多想要」的效用，用 MEU 定義什麼叫理性行動。它延續**表示法階梯**：帶信念度（Ch12）→ 帶結構的信念（Ch13）→ 帶時間的信念（Ch14）→ **帶效用、能行動的信念（Ch15）**。

**怎麼用（P-R-E-P 論述）**

> **Point（論點）**：面對「不確定下要做選擇」的問題，別急著憑直覺，先問「**每個行動的期望效用是多少？**」——把結果、機率、效用三樣擺上決策網路，MEU 會把最佳行動算出來；再問「**先查情報會不會改變我的選擇？**」決定要不要蒐證。
>
> **Reason（理由）**：因為機率與效用是**兩件不同的事**——「多可能發生」≠「我多想要」，理性決策必須把兩者相乘取期望，單看任一個都會選錯。而效用的**凹性**解釋了為何理性代理也會「怕賭」（買保險、分散投資都理性）；VOI 則把「蒐集更多證據」本身也變成一個可計算的決策——情報不改變選擇就一文不值。
>
> **Example（例證）**：醫療決策（要不要做這項檢查＝VOI）、投資組合（風險趨避＝凹效用）、推薦系統與廣告競價（期望收益最大化）、自駕車路徑選擇、以及 RL 的獎勵塑形——全是 MEU 的實例。
>
> **Point（結論）**：把「我該做什麼」換成「**哪個行動的期望效用最大、以及先查情報值不值**」，理性的選擇與蒐證策略會一起浮現。

> **一個我想接起來的橋：MEU／VOI 就是今天 agent「要不要多檢索一次、要不要呼叫這個工具」背後的同一把尺。** 一個會用工具的 agent，每一步其實都在做 Ch15 的決策：這次行動（檢索／呼叫 API／直接回答）的期望效用是多少？多花一次檢索（成本）換到的資訊，會不會改變我的最終答案（VOI）？RL 的獎勵函數就是在定義效用、policy 就是在逼近 MEU。而效用公理「偏好要自洽、否則被 money pump」這件事，正是我在 trustworthy AI 關心的：一個系統的判斷若**內部不一致**，再準也不可信。Ch15 把「理性」寫成可計算、可檢查的定義——這是我把它接回 agent 驗證與可信度研究的主軸。

::: en
Ch15 is the book's hinge from *knowing the world* to *what to do*. All the earlier uncertain reasoning (probability, Bayes nets, filtering) computes a belief about "how the world might be"; Ch15 multiplies that belief by "how much I want it" (utility) and defines rational action via MEU. It continues the representation ladder: belief degrees (Ch12) → structured belief (Ch13) → belief over time (Ch14) → **belief with utility that can act (Ch15)**. **P-R-E-P: Point** — for any "choose under uncertainty" problem, don't trust your gut; ask "what's each action's expected utility?" (put outcomes, probabilities and utilities on a decision network and let MEU find the best action), then "would gathering info change my choice?" (decide whether to collect evidence). **Reason** — probability and utility are *different things* ("how likely" ≠ "how much I want"); rational choice must multiply and take the expectation. Concavity explains why a rational agent still "fears a gamble" (insurance and diversification are rational); VOI makes "gather more evidence" itself a computable decision — info that won't change your choice is worthless. **Example** — medical decisions (whether to run a test = VOI), portfolios (risk aversion = concave utility), recommenders and ad auctions (expected-value maximization), self-driving route choice, and RL reward shaping are all MEU instances. **Point** — replace "what should I do?" with "which action has the highest expected utility, and is gathering info worth it?" and both the rational choice and the evidence-gathering strategy surface. **A bridge I want to draw: MEU/VOI is the ruler behind today's agent decisions — "retrieve once more?", "call this tool?"** A tool-using agent makes a Ch15 decision at every step: what's the expected utility of this action (retrieve / call API / answer now), and would one more retrieval (a cost) change my final answer (VOI)? An RL reward function *defines* utility; a policy *approximates* MEU. And the axiom "preferences must be self-consistent or a money pump drains you" is exactly my trustworthy-AI concern: a system whose judgments are *internally inconsistent* is untrustworthy however accurate. Ch15 writes "rationality" as a computable, checkable definition — my axis for wiring it into agent verification and trustworthiness research.
:::

::: src
出處 Source：AIMA 3rd ed. §16.1–16.7 及作者觀點整合（MEU→agent 工具選擇、VOI→「要不要多檢索」、效用公理→trustworthy 一致性 為作者原創論述，非 R&N 原文）。Author's synthesis based on R&N §16.1–16.7; the agent/tool-use, retrieval-VOI, and consistency bridges are the author's original framing.
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

**jsurrea AIMA Visualizations — Making Simple Decisions**（MIT）用七個互動模組覆蓋 §16.1–16.6，正好把上面「MEU → 效用公理 → 凹效用 → 決策網路 → VOI」的論述走一遍：

| § | 模組 | 核心互動 | 學習點 |
|---|---|---|---|
| 16.1 | **最大期望效用（MEU）** | 調結果機率與效用，看哪個行動勝出 | 理性＝期望效用最大 |
| 16.2 | **效用公理與悖論** | 玩 Allais／Ellsberg 悖論，看人類偏好如何違反公理 | 公理為何必要 |
| 16.3 | **效用函數** | 拖動曲線凹凸，看風險趨避／追求 | 凹＝怕風險 |
| 16.3 | **多屬性效用** | 權衡多個目標（如價格 vs 品質） | 多目標如何合成一個效用 |
| 16.5 | **決策網路評估器** | 擺機率／決策／效用節點，自動算 MEU | 決策問題的圖形化 |
| 16.6 | **情報價值（VOI）** | 看「先查情報」能否翻轉決策、值多少 | 何時該蒐證 |
| 16.7 | **未知偏好與關機問題** | 代理不確定人類效用時的安全行為 | AI 安全／對齊入門 |

::: en
The jsurrea Making-Simple-Decisions module (MIT) covers §16.1–16.6 with seven panels walking the arc above: **MEU** (tune outcome probabilities and utilities, see which action wins — rationality = max expected utility), **Utility Axioms & Paradoxes** (play the Allais/Ellsberg paradoxes, see how human preferences violate the axioms — why the axioms are needed), **Utility Functions** (drag the curve's concavity, see risk aversion vs seeking — concave = risk-averse), **Multiattribute Utility** (trade off several goals like price vs quality — combining objectives into one utility), **Decision Network Evaluator** (place chance/decision/utility nodes, auto-compute MEU), **Value of Information** (see whether gathering info flips the decision and by how much — when to collect evidence), and **Unknown Preferences & Off-Switch** (safe behavior when the agent is unsure of human utility — an intro to AI safety/alignment).
:::

::: src
出處 Source：jsurrea, *AIMA Visualizations*, Making Simple Decisions（chapter-15-simple-decisions），開源 MIT，`github.com/jsurrea/aima-visualizations`。章內容對應 AIMA 3rd ed. 第 16 章（4th ed. 第 15 章）。注意：jsurrea 的「§16.7 未知偏好與關機問題」是 4th-ed 新增的輔助賽局／off-switch 主題，與本卡正文教的 3rd-ed §16.7「決策論專家系統」不同主題，兩者互補並列。Open-source MIT; author's paraphrase. Content corresponds to R&N 3rd-ed Ch16 (4th-ed Ch15). Note: jsurrea's "§16.7 Unknown Preferences & Off-Switch" is the 4th-ed assistance-game/off-switch topic, distinct from the 3rd-ed §16.7 "Decision-Theoretic Expert Systems" taught in the body above — the two are complementary.
:::

**動畫互動 · Live Interactive**——下面直接嵌入 Ch15 互動頁，可當場操作（§16.1–16.6）；右上角「中」鈕可切換中英：

<figure class="lesson-hero" style="margin-top:14px">
<iframe src="/acrobuster-lessons/aima-viz/chapter-15/" title="AIMA Ch15 互動視覺化 (jsurrea, MIT)" loading="lazy" style="width:100%;height:820px;border:3px solid #182046;border-radius:14px;background:#0A0A0F" allowfullscreen></iframe>
<figcaption>↑ 現場操作：調 MEU 的機率與效用、玩效用悖論、拖效用曲線看風險趨避、擺決策網路、看 VOI 翻轉決策。載不出就<a href="/acrobuster-lessons/aima-viz/chapter-15/" target="_blank" rel="noopener">另開新視窗</a>（<a href="/acrobuster-lessons/aima-viz/chapter-15-zh/" target="_blank" rel="noopener">中文版</a>）。此動畫由 <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a>（MIT）建置後內嵌於本站，中文介面為 runtime overlay、非本站作者原創演算法。<span class="en">Interact live: tune MEU probabilities/utilities, play utility paradoxes, drag the utility curve for risk aversion, build a decision network, watch VOI flip a decision. If it doesn't load, <a href="/acrobuster-lessons/aima-viz/chapter-15/" target="_blank" rel="noopener">open in a new tab</a> (<a href="/acrobuster-lessons/aima-viz/chapter-15-zh/" target="_blank" rel="noopener">Chinese</a>). Built from <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a> (MIT), self-hosted; the Chinese UI is a runtime overlay. Not this author's original algorithm work.</span></figcaption>
</figure>

## 練習題與解答 · Exercises & Answers

題目取自開源題庫 **aimacode/aima-exercises（MIT）** 3rd-ed 第 16 章（Making Simple Decisions）。**出處分級**：練習 16.16 題庫有官方作者解 authorsanswer，本卡凹性歸約與官方一致；練習 16.15 題庫僅有社群解（無官方），本卡解為作者依指數效用推導（R ≈ $152）。本卡屬 4th ed. Ch15（＝3rd ed Ch16 同章改號）。

**練習 16.15 — 指數效用函數 `U(x) = −e^(−x/R)`（R＝風險容忍度，越大越不怕風險）。(1) Mary 的 R＝$400，在「確定拿 $400」與「60% 贏 $5000／40% 得 $0 的賭局」之間怎麼選？(2) 求讓人對「確定 $100」與「50% 贏 $500／50% 得 $0」無差異的 R。** 〔社群解 community；本卡解為作者推導〕

> **(1) Mary（R＝400）**：<br>
> &nbsp;&nbsp;確定 $400：U ＝ −e^(−400/400) ＝ −e^(−1) ≈ <strong>−0.368</strong>。<br>
> &nbsp;&nbsp;賭局：0.6·(−e^(−5000/400)) ＋ 0.4·(−e^0) ＝ 0.6·(−e^(−12.5)) − 0.4 ≈ 0.6·(−0.0000037) − 0.4 ≈ <strong>−0.400</strong>。<br>
> &nbsp;&nbsp;−0.368 > −0.400 → **Mary 選「確定拿 $400」**。注意賭局的期望金額是 0.6×5000 ＝ <strong>$3000</strong>，遠高於 $400，但 R 很小（很怕風險）的 Mary 仍寧取確定小錢——這正是凹效用的風險趨避。<br>
> **(2) 求無差異的 R**：令 `−e^(−100/R) ＝ 0.5·(−e^(−500/R)) ＋ 0.5·(−1)`。設 `u ＝ e^(−100/R)`，則 `e^(−500/R) ＝ u⁵`，方程變 `u ＝ 0.5u⁵ ＋ 0.5`，即 `u⁵ − 2u ＋ 1 ＝ 0`。u＝1 是一根（對應 R→∞ 的風險中立），因式分解去掉後解 `u⁴+u³+u²+u−1 ＝ 0` 在 (0,1) 的根 ≈ 0.518。由 `−100/R ＝ ln(0.518)` 得 <strong>R ≈ $152</strong>。（R 越小越怕風險；此人比 Mary 更怕風險。）<br>
> 教學點：**同一筆期望金額，怕不怕風險由效用曲線的凹度（R）決定**；指數效用把「風險態度」濃縮成一個參數 R，R→∞ 趨近風險中立（只看期望金額）。

**練習 16.16 — Alex 二選一：Game 1＝擲一枚公平硬幣，正面得 $100、反面得 $0；Game 2＝擲兩次，每次正面得 $50。若 Alex 偏好 Game 2，證明他在此區間是風險趨避。** 〔✅ 官方作者解 authorsanswer，已比對一致〕

> **列期望效用**（設 U 單調遞增，U(0) 可設 0）：<br>
> &nbsp;&nbsp;Game 1：0.5·U(100) ＋ 0.5·U(0)。<br>
> &nbsp;&nbsp;Game 2（兩次各得 $50）：兩正 $100（機率 0.25）、一正 $50（0.5）、兩反 $0（0.25）→ 0.25·U(100) ＋ 0.5·U(50) ＋ 0.25·U(0)。<br>
> **偏好 Game 2 ⇒ EU₂ > EU₁**：<br>
> &nbsp;&nbsp;0.25U(100)+0.5U(50)+0.25U(0) > 0.5U(100)+0.5U(0)<br>
> &nbsp;&nbsp;⇒ 0.5U(50) > 0.25U(100) ＋ 0.25U(0)<br>
> &nbsp;&nbsp;⇒ **U(50) > ½U(100) ＋ ½U(0) ＝ U(兩端點的平均)**。<br>
> &nbsp;&nbsp;這恰是**凹性**的定義（函數在中點的值 > 兩端點值的平均）⇒ U 在 [0,100] 凹 ⇒ **Alex 風險趨避**。∎<br>
> 教學點：兩個賭局的**期望金額相同**（都是 $50），差別只在**變異**——Game 2 把錢攤得更平（更少走極端）。偏好「更平」的那個 ＝ 效用凹 ＝ 怕風險。這就是 Jensen 不等式在決策論的化身。

::: en
Questions from the open-source **aimacode/aima-exercises (MIT)** Ch16; answers are the author's own derivations from AIMA §16.1–16.6. **16.15 — exponential utility `U(x) = −e^(−x/R)`.** (1) Mary, R=400: sure $400 → U = −e^(−1) ≈ −0.368; the gamble 0.6·(−e^(−12.5)) + 0.4·(−1) ≈ −0.400; since −0.368 > −0.400, Mary takes the **sure $400** even though the gamble's expected value is $3000 ≫ $400 — small R means strong risk aversion (concave utility). (2) Indifference between sure $100 and 50/50 $500/$0: set −e^(−100/R) = 0.5·(−e^(−500/R)) − 0.5; with u = e^(−100/R), e^(−500/R)=u⁵, so u = 0.5u⁵ + 0.5 ⇒ u⁵ − 2u + 1 = 0; u=1 is the risk-neutral root (R→∞), and the root of u⁴+u³+u²+u−1=0 in (0,1) is ≈ 0.518, giving **R ≈ $152**. Lesson: for the same expected amount, risk attitude is set by the curvature (R); exponential utility compresses "risk attitude" into one parameter, R→∞ → risk-neutral. **16.16 — Alex prefers Game 2 ⇒ risk-averse.** Both games have expected value $50. EU₁ = 0.5U(100)+0.5U(0); Game 2's two $50 flips give 0.25U(100)+0.5U(50)+0.25U(0). Preferring Game 2 (EU₂>EU₁) reduces to U(50) > ½U(100)+½U(0) = U(mean) — exactly the definition of concavity on [0,100], so Alex is risk-averse. ∎ Lesson: equal expected money, different *spread*; Game 2 is flatter (less extreme), and preferring the flatter one *is* concavity — Jensen's inequality incarnate in decision theory.
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）3rd-ed Ch16（`16-Making-Simple-Decisions`）ex_15 / ex_16（＝本卡 16.15 / 16.16；2026-12-28 核對官方解狀態）。**ex_16（Alex 兩賽局）題庫有官方作者解 authorsanswer，本卡凹性歸約 U(50) > ½U(100)+½U(0) → risk averse 與官方一致**；**ex_15（指數效用）題庫僅有社群解（無官方）**，本卡 R ≈ $152（u⁵−2u+1=0 在 (0,1) 的根 ≈ 0.518）為作者自行推導。Questions © aima-exercises (MIT); ex_16 matches the official authorsanswer, ex_15 is community-only (author's own derivation).
:::

## 📝 考古題對齊練習 · Past-Exam-Aligned Practice

> **這是原創改寫練習題。** 核心考點對齊 NYCU AI 博士班資格考歷屆**概念**（真題不公開、此處**非真題重現**）；題目與參考解為本站原創。

**練習 1 · 性能度量 vs 效用函數〔easy〕** 兩者差在哪？彼此關係為何？

<details><summary>參考解</summary>

**性能度量 performance measure**：**外部、設計者**用來評斷 agent 行為好壞的客觀標準（例：吸塵器清了幾格）。**效用函數 utility function**：**agent 內部**對結果/狀態的數值偏好，驅動它在不確定下做選擇（**最大化期望效用 EU**）。關係：好的設計要讓 agent 的效用函數**對齊**外部性能度量，agent 追求自己的效用時才會表現好；兩者錯位就是獎勵設計失敗。
</details>

::: en
**Past-exam-aligned practice (original, not 真題 reproduction). P1** Performance measure = the designer's external, objective criterion for judging the agent's behavior. Utility function = the agent's internal numeric preference over outcomes, driving choice under uncertainty (expected-utility maximization). They should be aligned: an agent maximizing its utility performs well only if that utility tracks the external performance measure; misalignment is reward-design failure.
:::

::: src
出處 Source：作者（5A10）原創練習，核心概念對齊 NYCU AI 資格考歷屆考點（性能度量 vs 效用函數、期望效用，R&N Ch15/決策）；真題未公開、非真題重現。Author-original; no past-exam text or third-party content.
:::

## 一句話帶走 · Takeaway

做決策不是「又一種推理」，而是把前面所有「信念」**接到行動**：理性的定義就是**最大期望效用（MEU）**——機率（世界可能怎樣）乘上效用（我多想要）取期望，選最大的行動。三件事最該帶走：①**效用函數不是硬塞的**，只要偏好自洽（六公理）它就**必然存在**，否則會被 money pump 抽乾；②**對錢的效用凹就是怕風險**，確定等價與期望金額的差＝你願付的風險溢酬，保險與分散投資全建在這；③**情報的價值（VOI）＝它讓你改變決定多賺的期望效用**，不改變決定就一文不值。這把尺——MEU 挑行動、VOI 決定要不要先查——正是今天 RL 獎勵設計、agent 工具選擇、以及「要不要多檢索一次」背後的同一套理性。

::: en
Decision-making isn't "another kind of reasoning" — it *wires all prior belief to action*: rationality is defined as Maximum Expected Utility (MEU) — probability (how the world might be) times utility (how much I want it), take the expectation, pick the max action. Three things to keep: (1) a utility function isn't imposed — it *must exist* once preferences are self-consistent (six axioms), else a money pump drains you; (2) concave utility for money *is* risk aversion, and the gap between the certainty equivalent and the expected amount is the risk premium you'll pay — the basis of insurance and diversification; (3) the Value of Information = the extra expected utility it brings by *changing your decision*, and info that changes nothing is worthless. This ruler — MEU to pick actions, VOI to decide whether to gather info first — is the same rationality behind today's RL reward design, agent tool choice, and "should I retrieve once more?"
:::
