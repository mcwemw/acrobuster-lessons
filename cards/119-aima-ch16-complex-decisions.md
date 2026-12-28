---
id: "119"
slug: aima-ch16-complex-decisions
tag: AI/AIMA
title: "AIMA Ch16：做複雜決策——當行動有延遲又隨機的後果，理性不再是挑「一個動作」，而是挑「策略」（每個狀態都有對策）；Bellman 方程把一步 MEU 遞迴成跨時間的價值，值迭代與策略迭代兩條路都收斂到最優策略——這正是強化學習的形式骨架"
title_en: "AIMA Ch16: Making Complex Decisions — When Actions Have Delayed, Stochastic Consequences, Rationality Is No Longer Picking One Action but a *Policy* (an action for every state); the Bellman Equation Recurses One-Shot MEU into Value Across Time, and Value Iteration and Policy Iteration Both Converge to the Optimal Policy — the Formal Skeleton of Reinforcement Learning"
title_short: AIMA Ch16 複雜決策
summary: 我的統整觀點：Ch15 教「一步決策」——信念乘效用取期望、挑最大的那個行動（MEU）。但現實的行動會改變世界、後果延遲又隨機：今天走哪一格，影響的是接下來一連串格子。Ch16 把 MEU **延展到時間**，用的工具是**馬可夫決策過程（MDP）**：五樣東西就定義了一個世界——狀態、動作、**轉移模型 P(s′|s,a)**（行動是隨機的）、**獎勵 R(s)**、**折扣 γ**（未來的獎勵打幾折）。關鍵轉念有三：①**要的不是「一個動作」，而是「策略 π」**——每個狀態都預先配好對策，因為你不知道隨機性會把你丟到哪。②**Bellman 方程**把「一格的價值」寫成遞迴：U(s) ＝ R(s) ＋ γ·max_a Σ P(s′|s,a)·U(s′)——當下獎勵 ＋ 折扣後「下一步最佳期望」；這就是 MEU 的跨時間版。③**兩條路都到最優**：**值迭代**反覆套 Bellman 更新直到效用收斂（它是個 γ-收縮映射，保證收斂），再萃取貪婪策略；**策略迭代**則在「評估目前策略」與「貪婪改進」之間交替，常更快。還有兩個延伸：**獎勵/折扣決定行為**（同一張地圖，步驟成本 r 一變，最優策略整個翻盤——冒險衝 vs 繞遠路避坑），**POMDP**（看不清真實狀態時，改在「信念狀態」上做 MDP）。一句話：Ch16 是從「選一個動作」升級到「選一套在不確定世界裡長期最優的對策」——而這整套 MDP＋Bellman＋迭代，就是強化學習（Ch21/23、以及今天的 RLHF、agent 規劃）的形式祖先。
summary_en: "My unifying view: Ch15 taught *one-shot* decisions — multiply belief by utility, take the expectation, pick the single best action (MEU). But real actions change the world, with delayed and stochastic consequences: which cell you step into today shapes the whole sequence ahead. Ch16 extends MEU *across time* using the **Markov Decision Process (MDP)**: five things define a world — states, actions, a **transition model P(s′|s,a)** (actions are stochastic), a **reward R(s)**, and a **discount γ** (how much future reward is worth now). Three key shifts: (1) you no longer want *an action*, you want a **policy π** — a pre-chosen action for *every* state, because you can't predict where randomness will drop you; (2) the **Bellman equation** writes a state's value recursively: U(s) = R(s) + γ·max_a Σ P(s′|s,a)·U(s′) — immediate reward plus the discounted best expected next value — the across-time version of MEU; (3) two roads both reach optimal: **value iteration** repeatedly applies the Bellman update until utilities converge (it's a γ-contraction, so convergence is guaranteed) then extracts a greedy policy, while **policy iteration** alternates evaluating the current policy and greedily improving it, often faster. Two extensions: **reward/discount shape behavior** (on one map, changing the step cost r flips the whole optimal policy — dash for it vs detour around the pit), and **POMDPs** (when you can't see the true state, run an MDP over *belief* states). In one line: Ch16 upgrades 'pick one action' to 'pick a set of long-horizon-optimal responses for an uncertain world' — and this whole MDP + Bellman + iteration machinery is the formal ancestor of reinforcement learning (Ch21/23, and today's RLHF and agent planning)."
links: []
---
## 🦞 5A10 縱貫導覽 · 5A10's Through-Line

**🦞 嗨，我是 5A10。** 開始這一章前，先給你一條**縱貫線**——看 Ch16 在整套 AIMA 的哪裡、從哪來、往哪去。這套講義是一條連續的故事，不是零散章節：

<figure class="lesson-hero" style="margin:8px 0 14px">
<svg viewBox="0 0 720 240" width="100%" role="img" aria-label="5A10 的 AIMA 縱貫導覽:全書是一條表示法階梯,正從一步決策跨進連續決策。左段是上一章 第 15 章 做簡單決策,用最大期望效用 MEU 挑單一最好的行動,但只決定當下這一步。中間經過一個轉折 把一步延展到時間,來到你現在這一章 第 16 章 做複雜決策,用馬可夫決策過程 MDP 與 Bellman 方程,求出每個狀態都有對策的策略。右段往第 17 到 18 章延伸,處理多代理賽局,並直接通往強化學習。5A10 在最左邊帶路。">
<rect x="0" y="0" width="720" height="240" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">5A10 的 AIMA 縱貫導覽：從「選一個動作」升級到「選一套策略」</text>
<g font-family="Helvetica,Arial,sans-serif">
<image href="../assets/acro-5a10.png" x="18" y="92" width="74" height="80"/>
<text x="55" y="186" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">5A10 帶路</text>
<line x1="104" y1="118" x2="700" y2="118" stroke="#2A335E" stroke-width="3"/>
<!-- left: Ch15 -->
<rect x="110" y="80" width="202" height="76" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="211" y="102" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">Ch15 做簡單決策</text>
<text x="211" y="122" text-anchor="middle" fill="#8892b0" font-size="10">MEU 挑單一行動</text>
<text x="211" y="138" text-anchor="middle" fill="#8892b0" font-size="10">只決定「當下這一步」</text>
<text x="211" y="152" text-anchor="middle" fill="#e39a95" font-size="10">但行動沒有延遲後果</text>
<!-- transition -->
<path d="M314,118 H346" fill="none" stroke="#F2C14E" stroke-width="2.5" marker-end="url(#tl16)"/>
<defs><marker id="tl16" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#F2C14E"/></marker></defs>
<text x="358" y="70" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">把一步延展到時間</text>
<text x="358" y="172" text-anchor="middle" fill="#e6cf92" font-size="9">要策略，不要單一動作</text>
<!-- center: Ch16 YOU ARE HERE -->
<rect x="350" y="82" width="160" height="72" rx="10" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="430" y="104" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">Ch16 做複雜決策</text>
<text x="430" y="122" text-anchor="middle" fill="#9fd9b0" font-size="10">MDP＋Bellman→策略</text>
<text x="430" y="142" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">【你在這】</text>
<path d="M512,118 H540" fill="none" stroke="#6b76a8" stroke-width="2.5" marker-end="url(#tr16)"/>
<defs><marker id="tr16" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#6b76a8"/></marker></defs>
<!-- right -->
<rect x="544" y="80" width="160" height="76" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="624" y="102" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">Ch17→18 · RL</text>
<text x="624" y="122" text-anchor="middle" fill="#8892b0" font-size="10">多代理賽局</text>
<text x="624" y="138" text-anchor="middle" fill="#8892b0" font-size="10">直通強化學習</text>
<text x="624" y="152" text-anchor="middle" fill="#9fd9b0" font-size="10">模型已知 → 邊做邊學</text>
<text x="360" y="212" text-anchor="middle" fill="#8892b0" font-size="10">同一條主線：從「能決定什麼」深化到「在隨機世界裡長期最優」——MDP 是 RL 的形式骨架。</text>
</g>
</svg>
<figcaption>↑ <strong>縱貫線</strong>：AIMA 從「一步決策」跨進「連續決策」。<strong>從哪來</strong>→ <a href="/acrobuster-lessons/lessons/118-aima-ch15-simple-decisions.html">Ch15 做簡單決策</a>（MEU 挑單一最好行動——但行動沒有延遲後果）；<strong style="color:#34C759">你在這</strong>→ Ch16 用 **MDP＋Bellman** 求「每個狀態都有對策的**策略**」；<strong>往哪去</strong>→ Ch17–18 多代理賽局，並直通**強化學習**（模型未知時邊做邊學）。<span class="en">The through-line: AIMA crosses from one-shot decisions into sequential ones. From: <a href="/acrobuster-lessons/lessons/118-aima-ch15-simple-decisions.html">Ch15 simple decisions</a> (MEU picks one best action — but actions have no delayed consequences). You are here: Ch16 uses MDP + Bellman to find a *policy* (an action for every state). To: Ch17–18 multi-agent games, and straight on to reinforcement learning (learn by doing when the model is unknown).</span></figcaption>
</figure>

**🦞 5A10 的三句話導覽** — **① 從哪來**：Ch15 教「一步決策」——信念×效用取期望、挑最大的那個行動（MEU）。但那是**單局賭博**，行動不會改變接下來的世界。**② 你在這**：Ch16 把 MEU **延展到時間**。用 **MDP**（狀態／動作／轉移 P(s′|s,a)／獎勵 R(s)／折扣 γ）描述世界，用 **Bellman 方程**把「一格的價值」寫成遞迴——當下獎勵＋折扣後的「下一步最佳期望」。求的不是一個動作，而是**策略 π**（每個狀態的對策）；**值迭代**與**策略迭代**兩條路都收斂到最優。**③ 往哪去**：Ch17–18 走向多代理賽局；而整套 MDP＋Bellman＋迭代，正是 **強化學習**（Ch21/23、RLHF、agent 規劃）的形式骨架。**一句話**：從「選一個動作」升級到「選一套在隨機世界裡長期最優的對策」。

::: en
**🦞 Hi, I'm 5A10.** **① From:** Ch15 taught one-shot decisions — belief × utility, take the expectation, pick the max action (MEU). But that's a *single bet*; the action doesn't reshape the world ahead. **② You are here:** Ch16 extends MEU *across time*. Describe the world as an **MDP** (states / actions / transition P(s′|s,a) / reward R(s) / discount γ) and write a state's value recursively with the **Bellman equation** — immediate reward plus the discounted best expected next value. You seek not an action but a **policy π** (a response for every state); **value iteration** and **policy iteration** both converge to the optimum. **③ To:** Ch17–18 move to multi-agent games; and the whole MDP + Bellman + iteration machinery is the formal skeleton of **reinforcement learning** (Ch21/23, RLHF, agent planning). In one line: upgrade from 'pick one action' to 'pick a set of long-horizon-optimal responses for a stochastic world.'
:::

::: src
出處 Source：縱貫導覽為本站作者原創的全書脈絡統整（5A10 敘事），對應 AIMA 4th ed. 各章定位。Author's original through-line overview (5A10 narration) of the AIMA 4e arc.
:::

## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/119-aima-ch16-complex-decisions.png?v=1" alt="ACROBUSTER AIMA Ch16 圖卡：做複雜決策。一步決策升級成連續決策，策略＝每格怎麼走。MDP 五樣東西定義世界：狀態、動作、轉移機率、獎勵、折扣。Bellman 方程＝一格價值的遞迴：價值＝當下獎勵＋折扣×下一格的最佳期望。兩種解法都通往最優策略：值迭代更新到收斂、策略迭代評估加改進。POMDP＝看不清真實狀態時用信念狀態決策，是強化學習的形式祖先。一句話：把一步 MEU 延展到時間，要的是每個狀態都有對策的策略。" />
</figure>

**一個 MDP ＝ 五樣東西，就定義了一整個世界**。簡單決策（Ch15）只問「這一步選什麼」；複雜決策問的是「**在一個會因為我的行動而演變、而且行動結果還是隨機的世界裡，我該怎麼一路走下去**」。這需要五個零件：

<figure class="lesson-hero">
<svg viewBox="0 0 720 320" width="100%" role="img" aria-label="馬可夫決策過程 MDP 的五個零件與 Bellman 方程。左邊五個零件由上而下:狀態集合 S、動作集合 A、轉移模型 P s prime given s a 代表行動是隨機的、獎勵函數 R s、折扣 gamma 代表未來打幾折。五個零件一起定義出策略 pi,也就是每個狀態該採取的行動。右邊是 Bellman 最優方程:一格的效用 U s 等於當下獎勵 R s 加上 gamma 乘以 對所有動作取最大 的 對下一個狀態照轉移機率加權的 U s prime 的總和。底下一句:這就是把一步 MEU 遞迴成跨時間的價值。">
<rect x="0" y="0" width="720" height="320" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">MDP ＝ 五零件定義世界 → 求出「策略 π」；Bellman 給每格的價值</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- five ingredients -->
<rect x="30" y="52" width="300" height="34" rx="8" fill="#13203f" stroke="#3B6EF2"/><text x="44" y="74" fill="#9cc0ff" font-size="12" font-weight="700">狀態 S</text><text x="150" y="74" fill="#c9d2f0" font-size="11">我可能身處的每一格</text>
<rect x="30" y="92" width="300" height="34" rx="8" fill="#13203f" stroke="#3B6EF2"/><text x="44" y="114" fill="#9cc0ff" font-size="12" font-weight="700">動作 A</text><text x="150" y="114" fill="#c9d2f0" font-size="11">每格能做的選擇</text>
<rect x="30" y="132" width="300" height="34" rx="8" fill="#2a2140" stroke="#F2C14E"/><text x="44" y="154" fill="#f0d88a" font-size="12" font-weight="700">轉移 P(s′|s,a)</text><text x="178" y="154" fill="#e6cf92" font-size="11">行動是隨機的！</text>
<rect x="30" y="172" width="300" height="34" rx="8" fill="#13351f" stroke="#34C759"/><text x="44" y="194" fill="#9fd9b0" font-size="12" font-weight="700">獎勵 R(s)</text><text x="150" y="194" fill="#bfe8c9" font-size="11">進入某格的好壞</text>
<rect x="30" y="212" width="300" height="34" rx="8" fill="#381c2b" stroke="#E74238"/><text x="44" y="234" fill="#efb0ab" font-size="12" font-weight="700">折扣 γ</text><text x="150" y="234" fill="#f0c4c0" font-size="11">未來的獎勵打幾折（0–1）</text>
<!-- arrow to policy -->
<path d="M332,149 H372" fill="none" stroke="#8892b0" stroke-width="2.5" marker-end="url(#mi16)"/>
<defs><marker id="mi16" markerWidth="11" markerHeight="11" refX="8" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#8892b0"/></marker></defs>
<rect x="376" y="124" width="140" height="50" rx="10" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="446" y="146" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">策略 π(s)</text>
<text x="446" y="164" text-anchor="middle" fill="#9fd9b0" font-size="9.5">每個狀態的對策</text>
<!-- Bellman box -->
<rect x="376" y="196" width="320" height="94" rx="10" fill="#101838" stroke="#F2C14E"/>
<text x="392" y="218" fill="#f0d88a" font-size="12" font-weight="700">Bellman 最優方程：</text>
<text x="392" y="244" fill="#F5F7FC" font-size="13">U(s) = R(s) + γ·max</text>
<text x="548" y="248" fill="#8892b0" font-size="9">a</text>
<text x="560" y="244" fill="#F5F7FC" font-size="13"> Σ P(s′|s,a)·U(s′)</text>
<text x="392" y="268" fill="#c9d2f0" font-size="10.5">＝當下獎勵 ＋ 折扣後「下一步最佳期望」</text>
<text x="392" y="283" fill="#9fd9b0" font-size="10">＝把一步 MEU 遞迴成跨時間的價值</text>
<!-- side note on P -->
<rect x="376" y="52" width="320" height="62" rx="10" fill="#2a2140" stroke="#F2C14E"/>
<text x="392" y="73" fill="#f0d88a" font-size="11.5" font-weight="700">為什麼需要「策略」而非「一串動作」？</text>
<text x="392" y="92" fill="#e6cf92" font-size="10.5">因為行動隨機：你以為往右，20% 會滑到旁邊。</text>
<text x="392" y="107" fill="#e6cf92" font-size="10.5">得替「每個可能落腳的格子」都先備好對策。</text>
</g>
</svg>
<figcaption>↑ <strong>MDP 的五個零件</strong>：<strong style="color:#9cc0ff">狀態 S</strong>、<strong style="color:#9cc0ff">動作 A</strong>、<strong style="color:#F2C14E">轉移 P(s′|s,a)</strong>（行動是**隨機**的——這是 MDP 和一般搜尋最大的差別）、<strong style="color:#34C759">獎勵 R(s)</strong>、<strong style="color:#E74238">折扣 γ</strong>。它們一起定義出要求解的<strong style="color:#34C759">策略 π(s)</strong>——**每個狀態**都預先配好對策（不是一串動作，因為隨機性會把你丟到意料外的格子）。<strong style="color:#F2C14E">Bellman 方程</strong>把一格的價值寫成遞迴：U(s) ＝ R(s) ＋ γ·max<sub>a</sub> Σ P(s′|s,a)·U(s′)——這就是 Ch15 的 MEU「長出時間維度」。<span class="en">The five pieces of an MDP: states S, actions A, a *stochastic* transition model P(s′|s,a) (the key difference from ordinary search), reward R(s), and discount γ. Together they define the policy π(s) to solve for — a pre-chosen action for *every* state (not a sequence, because randomness lands you in unexpected cells). The Bellman equation writes a state's value recursively: U(s) = R(s) + γ·max_a Σ P(s′|s,a)·U(s′) — Ch15's MEU grown a time dimension. Author's original figure of R&N Ch17.</span></figcaption>
</figure>

| 零件 | 符號 | 白話 | 和一般搜尋（Ch3）的差別 |
|---|---|---|---|
| **狀態** | S | 我可能身處的所有情況（格子） | 一樣有狀態 |
| **動作** | A | 每個狀態能做的選擇 | 一樣有動作 |
| **轉移模型** | P(s′\|s,a) | 做了動作 a，會到哪個 s′ 的**機率** | 🔑 搜尋是**確定**的；MDP 是**隨機**的 |
| **獎勵** | R(s) | 進入某狀態的立即好壞 | 搜尋只有「終點 goal」；MDP **每一步**都有獎勵 |
| **折扣** | γ | 未來獎勵乘 γ^t（0≤γ<1 保證收斂） | 搜尋沒有折扣 |

> 我的統整：MDP 就是「**把搜尋問題丟進一個會擲骰子的世界**」。一般搜尋你規劃出一條路徑就能照走；但 MDP 裡你一動作，世界擲骰子決定你到哪——所以**路徑沒用，你需要對每個落腳點都備好對策**，這就是「策略」。而因為行動隨機、獎勵每步都給，你要最大化的不是「終點獎勵」，而是「**折扣累積獎勵的期望**」——Bellman 方程正是這個目標的遞迴寫法。

::: en
**An MDP is five things that define an entire world.** Simple decisions (Ch15) ask "what to pick this step"; complex decisions ask "how do I act *all the way through* a world that evolves because of my actions, and whose action outcomes are *stochastic*." You need: states S, actions A, a transition model P(s′|s,a) (the key difference from ordinary search — actions are random, not deterministic), a reward R(s) given at *every* step (not just at a goal), and a discount γ (future reward × γ^t, with 0≤γ<1 guaranteeing convergence). Because actions are random, you can't follow a planned path — you need a **policy**, a response for *every* state you might land in. And you maximize not a goal reward but the *expectation of discounted cumulative reward* — which the Bellman equation writes recursively.
:::

::: src
出處 Source：AIMA 3rd ed. §17.1（sequential decision problems；MDP 定義；policy）；五零件表與「MDP＝把搜尋丟進會擲骰子的世界」類比為作者整理。Paraphrased from R&N §17.1; the ingredient table and the "search in a dice-rolling world" analogy are the author's.
:::

---

**兩條路都通往最優策略：值迭代 vs 策略迭代**

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 330" width="100%" role="img" aria-label="求解 MDP 的兩種演算法流程圖。左邊是值迭代:初始化所有 U 為 0,反覆對每個狀態套用 Bellman 更新,檢查最大變動是否小於門檻,沒收斂就繼續迴圈,收斂後萃取貪婪策略。因為 Bellman 更新是一個 gamma 收縮映射,所以保證收斂。右邊是策略迭代:先隨便給一個策略,然後在兩步之間交替,第一步策略評估解出目前策略的效用,第二步策略改進對每格改採貪婪動作,如果策略不再變動就停止、否則回到評估。兩條路最後都得到最優策略 pi 星。">
<rect x="0" y="0" width="720" height="330" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">兩條路都到最優策略 π*：值迭代 ／ 策略迭代</text>
<defs><marker id="al16" markerWidth="11" markerHeight="11" refX="8" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#8892b0"/></marker></defs>
<g font-family="Helvetica,Arial,sans-serif">
<!-- Value Iteration column -->
<text x="186" y="56" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">值迭代 Value Iteration</text>
<rect x="76" y="68" width="220" height="34" rx="8" fill="#13351f" stroke="#34C759"/><text x="186" y="90" text-anchor="middle" fill="#9fd9b0" font-size="11">初始化所有 U(s) ← 0</text>
<path d="M186,102 V116" stroke="#8892b0" stroke-width="2" marker-end="url(#al16)"/>
<rect x="76" y="118" width="220" height="48" rx="8" fill="#101838" stroke="#F2C14E"/><text x="186" y="138" text-anchor="middle" fill="#f0d88a" font-size="11" font-weight="700">Bellman 更新（對每個 s）</text><text x="186" y="156" text-anchor="middle" fill="#c9d2f0" font-size="10">U(s)←R(s)+γ·max Σ P·U(s′)</text>
<path d="M186,166 V180" stroke="#8892b0" stroke-width="2" marker-end="url(#al16)"/>
<path d="M186,180 l-50,16 l50,16 l50,-16 Z" fill="#13203f" stroke="#3B6EF2"/><text x="186" y="200" text-anchor="middle" fill="#9cc0ff" font-size="10">最大變動 &lt; 門檻？</text>
<path d="M136,196 H96 V142 H74" fill="none" stroke="#6b76a8" stroke-width="2" marker-end="url(#al16)"/>
<text x="84" y="172" fill="#e39a95" font-size="9">否·再跑</text>
<path d="M186,228 V244" stroke="#8892b0" stroke-width="2" marker-end="url(#al16)"/><text x="200" y="240" fill="#9fd9b0" font-size="9">是·收斂</text>
<rect x="76" y="246" width="220" height="34" rx="8" fill="#13351f" stroke="#34C759" stroke-width="2"/><text x="186" y="268" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">萃取貪婪策略 → π*</text>
<text x="186" y="300" text-anchor="middle" fill="#8892b0" font-size="9.5">Bellman 更新是 γ-收縮映射 → 保證收斂</text>
<!-- Policy Iteration column -->
<text x="534" y="56" text-anchor="middle" fill="#F2C14E" font-size="13" font-weight="700">策略迭代 Policy Iteration</text>
<rect x="424" y="68" width="220" height="34" rx="8" fill="#2a2140" stroke="#F2C14E"/><text x="534" y="90" text-anchor="middle" fill="#f0d88a" font-size="11">隨便給一個策略 π</text>
<path d="M534,102 V116" stroke="#8892b0" stroke-width="2" marker-end="url(#al16)"/>
<rect x="424" y="118" width="220" height="48" rx="8" fill="#13203f" stroke="#3B6EF2"/><text x="534" y="138" text-anchor="middle" fill="#9cc0ff" font-size="11" font-weight="700">① 策略評估</text><text x="534" y="156" text-anchor="middle" fill="#c9d2f0" font-size="10">解出目前 π 的效用 U（線性方程）</text>
<path d="M534,166 V180" stroke="#8892b0" stroke-width="2" marker-end="url(#al16)"/>
<rect x="424" y="182" width="220" height="48" rx="8" fill="#13351f" stroke="#34C759"/><text x="534" y="202" text-anchor="middle" fill="#9fd9b0" font-size="11" font-weight="700">② 策略改進</text><text x="534" y="220" text-anchor="middle" fill="#bfe8c9" font-size="10">每格改採「貪婪」動作</text>
<path d="M534,230 V244" stroke="#8892b0" stroke-width="2" marker-end="url(#al16)"/>
<path d="M534,244 l-54,14 l54,14 l54,-14 Z" fill="#381c2b" stroke="#E74238"/><text x="534" y="262" text-anchor="middle" fill="#efb0ab" font-size="9.5">策略有變？</text>
<path d="M588,258 H628 V142 H646" fill="none" stroke="#6b76a8" stroke-width="2"/>
<path d="M646,142 H644" stroke="#6b76a8" stroke-width="2" marker-end="url(#al16)"/>
<text x="636" y="196" fill="#e39a95" font-size="9" transform="rotate(90 636 196)">有·再評估</text>
<text x="534" y="300" text-anchor="middle" fill="#9fd9b0" font-size="9.5">沒變 → 已最優 π*（常比值迭代快收斂）</text>
</g>
</svg>
<figcaption>↑ <strong>兩種解法</strong>：<strong style="color:#34C759">值迭代</strong>——反覆對每格套 Bellman 更新，直到效用「最大變動 &lt; 門檻」才停，再萃取貪婪策略；因為 Bellman 更新是個 <strong>γ-收縮映射</strong>（每跑一次，誤差至少乘以 γ），所以**保證收斂**（見下方練習 17.8）。<strong style="color:#F2C14E">策略迭代</strong>——先隨便給策略，再在 <strong style="color:#9cc0ff">① 策略評估</strong>（解線性方程得目前策略的效用）與 <strong style="color:#34C759">② 策略改進</strong>（每格改採貪婪動作）之間交替，策略不再變動就是最優；因為策略空間有限、每輪嚴格變好，常比值迭代**更快收斂**。<span class="en">Two solvers. Value iteration: repeatedly apply the Bellman update to every state until the max change drops below a threshold, then extract the greedy policy; because the Bellman update is a γ-contraction (each sweep shrinks error by at least γ), convergence is guaranteed (see Exercise 17.8 below). Policy iteration: start with any policy, then alternate ① policy evaluation (solve a linear system for the current policy's utilities) and ② policy improvement (go greedy in every state) until the policy stops changing; since the policy space is finite and each round strictly improves, it often converges faster. Author's original figure of R&N §17.2.</span></figcaption>
</figure>

**🦞 真實演練：5A10 的擺攤走廊 MDP——折扣如何把遠處的黃金攤位「貼現」，以及步驟成本如何翻盤策略**

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 470" width="100%" role="img" aria-label="萌蝦家族複雜決策真實演練。上半部是一條三格走廊:家門口 C1,接到街角 C2,再接到黃金攤位 G 是終點獎勵加十。每走一步有體力成本,折扣是零點九。用 Bellman 方程由終點往回算:黃金攤位 G 的效用是加十。街角 C2 的效用等於當步獎勵減一加上零點九乘以 G 的十,等於負一加九等於八。家門口 C1 的效用等於負一加上零點九乘以八,等於負一加七點二等於六點二。解讀是:黃金攤位值加十,但離得越遠,折扣加上體力成本把它貼現得越少,所以家門口只值六點二。下半部說明兩件延伸:第一,行動其實是隨機的,所以 Bellman 的 max 後面要對轉移機率取加權平均。第二,步驟成本會翻盤策略:成本很小就繞遠路避開危險格,成本很大就冒險抄近路甚至衝向最近的終點。5A10 走格子,IKARI 探路,Manten 記帳。">
<rect x="0" y="0" width="720" height="470" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">🦞 擺攤走廊 MDP：Bellman 由終點往回算 + 步驟成本翻盤策略</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- mascots -->
<image href="../assets/acro-5a10.png" x="24" y="44" width="52" height="56"/>
<text x="50" y="112" text-anchor="middle" fill="#9fd9b0" font-size="9">5A10 走格子</text>
<image href="../assets/acro-ikari.png" x="330" y="46" width="50" height="52"/>
<text x="355" y="110" text-anchor="middle" fill="#9fd9b0" font-size="9">IKARI 探路</text>
<image href="../assets/acro-manten.png" x="640" y="46" width="50" height="52"/>
<text x="665" y="110" text-anchor="middle" fill="#9fd9b0" font-size="9">Manten 記帳</text>
<!-- corridor cells -->
<text x="360" y="62" text-anchor="middle" fill="#8892b0" font-size="11">三格走廊：家門口 C1 → 街角 C2 → 黃金攤位 G（終點 +10）　｜　每步體力成本 R＝−1，折扣 γ＝0.9</text>
<rect x="110" y="128" width="130" height="70" rx="10" fill="#13203f" stroke="#3B6EF2" stroke-width="2"/>
<text x="175" y="152" text-anchor="middle" fill="#9cc0ff" font-size="13" font-weight="700">家門口 C1</text>
<text x="175" y="174" text-anchor="middle" fill="#F5F7FC" font-size="15" font-weight="700">U ＝ 6.2</text>
<text x="175" y="190" text-anchor="middle" fill="#8892b0" font-size="9">R＝−1</text>
<path d="M240,163 H288" stroke="#8892b0" stroke-width="2.5" marker-end="url(#wk16)"/>
<defs><marker id="wk16" markerWidth="11" markerHeight="11" refX="8" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#8892b0"/></marker></defs>
<rect x="290" y="128" width="130" height="70" rx="10" fill="#13203f" stroke="#3B6EF2" stroke-width="2"/>
<text x="355" y="152" text-anchor="middle" fill="#9cc0ff" font-size="13" font-weight="700">街角 C2</text>
<text x="355" y="174" text-anchor="middle" fill="#F5F7FC" font-size="15" font-weight="700">U ＝ 8.0</text>
<text x="355" y="190" text-anchor="middle" fill="#8892b0" font-size="9">R＝−1</text>
<path d="M420,163 H468" stroke="#8892b0" stroke-width="2.5" marker-end="url(#wk16)"/>
<rect x="470" y="128" width="140" height="70" rx="10" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="540" y="152" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">黃金攤位 G</text>
<text x="540" y="174" text-anchor="middle" fill="#F5F7FC" font-size="15" font-weight="700">U ＝ +10</text>
<text x="540" y="190" text-anchor="middle" fill="#9fd9b0" font-size="9">終點獎勵</text>
<!-- bellman back-up calc -->
<rect x="24" y="214" width="672" height="110" rx="12" fill="#101838" stroke="#F2C14E"/>
<text x="40" y="236" fill="#f0d88a" font-size="13" font-weight="700">① Bellman 由終點「往回算」價值（U(s) ＝ R(s) ＋ γ·U(下一格)）</text>
<text x="40" y="262" fill="#c9d2f0" font-size="12">黃金攤位 G（終點）：U(G) ＝ <tspan fill="#9fd9b0" font-weight="700">+10</tspan></text>
<text x="40" y="286" fill="#c9d2f0" font-size="12">街角 C2：U(C2) ＝ −1 ＋ 0.9×U(G) ＝ −1 ＋ 0.9×10 ＝ −1 ＋ 9 ＝ <tspan fill="#f0d88a" font-weight="700">8.0</tspan></text>
<text x="40" y="310" fill="#c9d2f0" font-size="12">家門口 C1：U(C1) ＝ −1 ＋ 0.9×U(C2) ＝ −1 ＋ 0.9×8 ＝ −1 ＋ 7.2 ＝ <tspan fill="#f0d88a" font-weight="700">6.2</tspan></text>
<!-- interpretation + two extensions -->
<rect x="24" y="334" width="672" height="56" rx="12" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="40" y="356" fill="#34C759" font-size="12" font-weight="700">解讀：黃金攤位值 +10，但離得越遠，折扣 γ＋每步體力成本把它「貼現」得越少——</text>
<text x="40" y="378" fill="#bfe8c9" font-size="12">家門口只值 6.2。這就是「折扣累積獎勵」：遠方的好處，現在打折計價。</text>
<!-- two caveats -->
<rect x="24" y="400" width="330" height="56" rx="10" fill="#2a2140" stroke="#F2C14E"/>
<text x="38" y="420" fill="#f0d88a" font-size="10.5" font-weight="700">② 真實世界行動隨機</text>
<text x="38" y="436" fill="#e6cf92" font-size="10">走路會滑：80% 前進、各 10% 滑兩側 →</text>
<text x="38" y="450" fill="#e6cf92" font-size="10">Bellman 的 max 後面要對 P(s′|s,a) 取加權平均。</text>
<rect x="366" y="400" width="330" height="56" rx="10" fill="#381c2b" stroke="#E74238"/>
<text x="380" y="420" fill="#efb0ab" font-size="10.5" font-weight="700">③ 步驟成本 r 翻盤策略</text>
<text x="380" y="436" fill="#f0c4c0" font-size="10">r 很小（走路不累）→ 寧可繞遠路避開危險格；</text>
<text x="380" y="450" fill="#f0c4c0" font-size="10">r 很大（走路超累）→ 冒險抄近路、衝最近終點。</text>
</g>
</svg>
<figcaption>↑ <strong>真實演練（萌蝦家族）</strong>：三格走廊 <strong style="color:#9cc0ff">家門口 C1 → 街角 C2</strong> → <strong style="color:#34C759">黃金攤位 G（+10）</strong>，每步體力成本 R＝−1，折扣 γ＝0.9。<strong>① Bellman 由終點往回算</strong>：U(G)＝+10 → U(C2)＝−1＋0.9×10＝<strong style="color:#f0d88a">8.0</strong> → U(C1)＝−1＋0.9×8＝<strong style="color:#f0d88a">6.2</strong>。黃金攤位值 +10，但離得越遠，<strong>折扣＋體力成本把它「貼現」得越少</strong>——家門口只值 6.2，這就是「折扣累積獎勵」。<strong>② 真實行動隨機</strong>（走路會滑）→ Bellman 的 max 後面要對 P(s′|s,a) 取加權平均。<strong>③ 步驟成本 r 會翻盤策略</strong>：r 很小就繞遠路避坑，r 很大就冒險抄近路——這正是下方練習 17.7 的「門檻分析」。<span class="en">Worked example (crayfish family): a 3-cell corridor C1 → C2 → G (+10), step cost R=−1, discount γ=0.9. Bellman backs up from the terminal: U(G)=+10 → U(C2)=−1+0.9×10=8.0 → U(C1)=−1+0.9×8=6.2. The golden stall is worth +10, but the farther away, the more discount + step cost "present-value" it down — home is worth only 6.2 (discounted cumulative reward). In reality actions are stochastic (you slip), so the max is over an expectation weighted by P(s′|s,a); and the step cost r flips the optimal policy (small r → detour around danger; large r → dash for the nearest exit) — exactly the threshold analysis of Exercise 17.7 below.</span></figcaption>
</figure>

## 為什麼重要 · Why it matters

Ch16 是全書從「**選一個動作**」跨到「**選一套長期最優的對策**」的升級。前面所有不確定推理（機率、貝氏網路、filtering）＋ Ch15 的效用，到這裡被組裝成一個完整的「在隨機世界裡一路行動」的框架。它延續**表示法／決策階梯**：帶信念度（Ch12）→ 帶結構（Ch13）→ 帶時間（Ch14）→ 帶效用能行動一步（Ch15）→ **帶轉移與折扣、能在隨機世界裡長期行動（Ch16）**。

**怎麼用（P-R-E-P 論述）**

> **Point（論點）**：面對「**一連串、後果延遲又隨機**」的決策，別想「我要走哪條路」，要想「**每個狀態我該怎麼反應**」——把問題寫成 MDP（狀態／動作／轉移／獎勵／折扣），用 Bellman 方程求效用、用值迭代或策略迭代求出**策略**。
>
> **Reason（理由）**：因為行動**隨機**，固定路徑會被骰子打亂，只有「每狀態都有對策」的策略才穩健；而因為獎勵**每步都給、未來要折扣**，你最大化的是「折扣累積獎勵的期望」——Bellman 方程把這個目標拆成「當下獎勵＋折扣後的最佳未來」，遞迴可解，且值迭代的收縮性**保證**找得到唯一最優。
>
> **Example（例證）**：機器人導航與路徑規劃（隨機動作＋每步成本）、庫存／補貨決策、對話代理的多輪策略、推薦系統的長期留存、遊戲 AI——全是 MDP。而**折扣 γ 就是「agent 多在乎未來」的旋鈕**、**獎勵函數 R 就是「你到底要它做什麼」**。
>
> **Point（結論）**：把「我該走哪一步」換成「**每個狀態的最優對策是什麼、以及我多在乎未來（γ）、我真正想獎勵什麼（R）**」，長期最優的行為就會從 Bellman 方程裡解出來。

> **一個我想接起來的橋：MDP 就是強化學習的「考卷」，Bellman 方程是它的遞迴心臟。** Ch16 假設**模型已知**（P 和 R 你都知道），直接用值／策略迭代算出最優策略；而**強化學習（Ch21/23）就是「同一個 MDP，但 P 和 R 未知，只能邊做邊試邊學」**——Q-learning 是沒有模型的值迭代、policy gradient 是沒有模型的策略迭代，DQN／AlphaGo／RLHF 全站在這張骨架上。更關鍵的是我在 trustworthy AI 在意的兩件事都長在這裡：**獎勵設計 R 就是對齊問題的所在**（獎勵寫歪 → reward hacking，agent 會鑽你沒想到的漏洞拿高分）；**折扣 γ 則決定短視或遠慮**。把「理性長期行為」寫成 MDP＋Bellman 這種**可計算、可檢查**的形式，正是我把它接回 agent 規劃驗證與可信度研究的主軸——一個 agent 每次「要不要多走一步、要不要呼叫這個工具」，背後都是在解一個小 MDP。

::: en
Ch16 is the upgrade from *picking one action* to *picking a set of long-horizon-optimal responses*. All the earlier uncertain reasoning (probability, Bayes nets, filtering) plus Ch15's utility is assembled here into a full framework for *acting all the way through a stochastic world*. It continues the decision ladder: belief degrees (Ch12) → structure (Ch13) → time (Ch14) → act one step with utility (Ch15) → **act long-horizon in a stochastic world with transitions and discounting (Ch16)**. **P-R-E-P: Point** — for a *sequential, delayed-and-stochastic* decision, don't ask "which path?" but "how should I respond in *each state*?" — write it as an MDP and solve for a policy via value or policy iteration. **Reason** — because actions are random, a fixed path gets scrambled; only a state-indexed policy is robust; and because rewards accrue every step with future discounting, you maximize expected discounted cumulative reward, which Bellman splits into "immediate reward + discounted best future," recursively solvable, with value iteration's contraction *guaranteeing* a unique optimum. **Example** — robot navigation, inventory/restocking, multi-turn dialogue policy, long-term recommendation, game AI — all MDPs; discount γ is the "how much the agent cares about the future" knob, and reward R is "what you actually want it to do." **Point** — replace "which step?" with "the optimal response in each state, how much I value the future (γ), and what I truly reward (R)" and long-horizon-optimal behavior falls out of the Bellman equation. **A bridge I want to draw: an MDP is reinforcement learning's *exam*, and the Bellman equation is its recursive heart.** Ch16 assumes the model is *known* (you have P and R) and computes the optimal policy directly; RL (Ch21/23) is *the same MDP but with P and R unknown, learned by doing* — Q-learning is model-free value iteration, policy gradient is model-free policy iteration, and DQN/AlphaGo/RLHF all stand on this skeleton. Crucially, my two trustworthy-AI concerns live here: **reward design R is where alignment lives** (a mis-specified reward → reward hacking, the agent exploits loopholes you never intended), and **discount γ decides myopia vs foresight**. Writing rational long-horizon behavior as the computable, checkable form MDP + Bellman is my axis for wiring it into agent-planning verification and trustworthiness — every time an agent weighs "take one more step? call this tool?", it is solving a small MDP.
:::

::: src
出處 Source：AIMA 3rd ed. §17.1–17.4 及作者觀點整合（MDP→RL「模型已知 vs 未知」、Bellman→Q-learning/policy-gradient、R→對齊與 reward hacking、γ→短視遠慮、agent 每步解小 MDP 為作者原創論述，非 R&N 原文）。Author's synthesis based on R&N §17.1–17.4; the RL/alignment/agent-planning bridges are the author's original framing.
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

**jsurrea AIMA Visualizations — Making Complex Decisions**（MIT）用五個互動模組覆蓋 §16.1–16.5（＝ R&N 3rd ed. 第 17 章），正好把上面「MDP → Bellman → 值迭代 → 策略迭代 → POMDP」的論述走一遍：

| § | 模組 | 核心互動 | 學習點 |
|---|---|---|---|
| 16.1 | **MDP 格子世界** | 經典 4×3 世界；拖 **r（步驟獎勵）** 與 **γ（折扣）** 滑桿，看最優策略箭頭即時翻盤 | MDP＝狀態／動作／轉移／獎勵／折扣；r、γ 怎麼塑形行為 |
| 16.2.1 | **值迭代** | 逐步動畫＋收斂曲線，看效用一輪輪逼近真值 | Bellman 更新為何收斂（γ-收縮） |
| 16.2.2 | **策略迭代** | 評估相（藍）／改進相（綠）交替、前後策略對照 | 另一條更快到最優的路 |
| 16.3 | **多臂吃角子老虎** | 調三支拉桿真實平均，比 UCB1 vs Thompson、看後悔曲線 | 探索 vs 利用的取捨 |
| 16.4–16.5 | **POMDP** | 兩狀態部分可觀測，看信念狀態如何更新、α 向量定價值 | 看不清真實狀態時怎麼決策 |

::: en
The jsurrea Making-Complex-Decisions module (MIT) covers §16.1–16.5 (= R&N 3rd-ed Ch17) with five panels walking the arc above: **MDP Grid World** (the classic 4×3 world; drag the **r** step-reward and **γ** discount sliders and watch the optimal-policy arrows flip live — how r and γ shape behavior), **Value Iteration** (step animation + convergence chart as utilities approach their true values — why the Bellman update converges, a γ-contraction), **Policy Iteration** (alternating evaluation (blue) / improvement (green) phases with before/after policy comparison — a faster road to the optimum), **Multi-Armed Bandit** (tune three arms' true means, compare UCB1 vs Thompson Sampling, watch the regret curve — the exploration/exploitation trade-off), and **POMDP** (a two-state partially observable problem — how belief states update and α-vectors price the value function when you can't see the true state).
:::

::: src
出處 Source：jsurrea, *AIMA Visualizations*, Making Complex Decisions（chapter-16-complex-decisions），開源 MIT，`github.com/jsurrea/aima-visualizations`。章內容對應 AIMA 3rd ed. 第 17 章（4th ed. 第 16 章）。Open-source MIT; author's paraphrase. Content corresponds to R&N 3rd-ed Ch17 (4th-ed Ch16).
:::

**動畫互動 · Live Interactive**——下面直接嵌入 Ch16 互動頁，可當場操作（§16.1–16.5）；右上角「中」鈕可切換中英：

<figure class="lesson-hero" style="margin-top:14px">
<iframe src="/acrobuster-lessons/aima-viz/chapter-16/" title="AIMA Ch16 互動視覺化 (jsurrea, MIT)" loading="lazy" style="width:100%;height:820px;border:3px solid #182046;border-radius:14px;background:#0A0A0F" allowfullscreen></iframe>
<figcaption>↑ 現場操作：拖 r／γ 滑桿看格子世界策略翻盤、看值迭代收斂動畫、看策略迭代評估/改進交替、比 bandit 的 UCB1 vs Thompson、玩 POMDP 信念更新。載不出就<a href="/acrobuster-lessons/aima-viz/chapter-16/" target="_blank" rel="noopener">另開新視窗</a>（<a href="/acrobuster-lessons/aima-viz/chapter-16-zh/" target="_blank" rel="noopener">中文版</a>）。此動畫由 <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a>（MIT）建置後內嵌於本站，中文介面為 runtime overlay、非本站作者原創演算法。<span class="en">Interact live: drag r/γ to flip the grid-world policy, watch value iteration converge, see policy iteration alternate evaluation/improvement, compare the bandit's UCB1 vs Thompson, play with POMDP belief updates. If it doesn't load, <a href="/acrobuster-lessons/aima-viz/chapter-16/" target="_blank" rel="noopener">open in a new tab</a> (<a href="/acrobuster-lessons/aima-viz/chapter-16-zh/" target="_blank" rel="noopener">Chinese</a>). Built from <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a> (MIT), self-hosted; the Chinese UI is a runtime overlay. Not this author's original algorithm work.</span></figcaption>
</figure>

## 練習題與解答 · Exercises & Answers

題目取自開源題庫 **aimacode/aima-exercises（MIT）** 3rd-ed 第 17 章（Making Complex Decisions）。**出處分級**：練習 17.6 / 17.8 題庫均有官方作者解 authorsanswer，本卡解已比對、與官方一致（17.6 的 √γ 兩步折扣修正、17.8 的收縮性證明皆同官方）。本卡屬 4th ed. Ch16（＝3rd ed Ch17 同章改號）。

**練習 17.6（reward-equivalence）— 獎勵住在哪裡都一樣：(1) 寫出 R(s,a) 與 R(s,a,s′) 兩種形式的 Bellman 方程；(2) 證明 R(s,a,s′) 的 MDP 可轉成 R(s,a) 的 MDP，最優策略不變；(3) 再把 R(s,a) 轉成 R(s)。** 〔✅ 官方作者解 authorsanswer，已比對一致〕

> **(1) 兩種 Bellman 方程**（U(s)＝該狀態的最優效用）：<br>
> &nbsp;&nbsp;依 R(s,a)：　U(s) ＝ max<sub>a</sub> [ R(s,a) ＋ γ Σ<sub>s′</sub> P(s′|s,a) U(s′) ]<br>
> &nbsp;&nbsp;依 R(s,a,s′)：　U(s) ＝ max<sub>a</sub> Σ<sub>s′</sub> P(s′|s,a) [ R(s,a,s′) ＋ γ U(s′) ]<br>
> &nbsp;&nbsp;（差別只在：獎勵依不依賴「落到哪個 s′」。）<br>
> **(2) R(s,a,s′) → R(s,a)**：令 **R′(s,a) ＝ Σ<sub>s′</sub> P(s′|s,a) R(s,a,s′)**（對結果取**期望獎勵**）。代回 (1) 的第二式，max 內變成 R′(s,a) ＋ γ Σ P(s′|s,a)U(s′)，與第一式**完全同形** → 兩個 MDP 的 Bellman 方程相同、最優效用與策略一致。∎<br>
> **(3) R(s,a) → R(s)**：獎勵不能依賴動作，就把「選了哪個動作」這件事**變成狀態**。對每個狀態-動作對 (s,a) 新增一個中繼狀態 **q<sub>s,a</sub>**：在 s 選 a → **確定**（機率 1）轉到 q<sub>s,a</sub>；令 **R(q<sub>s,a</sub>) ＝ 原本的 R(s,a)**，而 R(s)＝0；再從 q<sub>s,a</sub> 用**原本的** P(·|s,a) 隨機轉到下一個真實狀態。如此獎勵只依賴狀態。<br>
> &nbsp;&nbsp;⚠️ **代價**：每個原始步驟被拆成兩步，折扣會被多乘一次 γ；要嚴格對齊價值，可把新 MDP 的折扣設為 **√γ**（兩步 √γ·√γ＝γ，還原原本一步的折扣）。<br>
> 教學點：**獎勵定義在 s、(s,a)、還是 (s,a,s′)，本質上可互換**——真正重要的是「每個決策點的期望即時獎勵」。這也是為什麼實務上大家常偷懶只寫 R(s) 或 R(s,a)：表達力沒少。

**練習 17.8（vi-contraction）— 證明 Bellman 算子是「收縮映射」（值迭代收斂的根本原因）：(1) 證 |max<sub>a</sub> f(a) − max<sub>a</sub> g(a)| ≤ max<sub>a</sub> |f(a) − g(a)|；(2) 用它證 ‖BU − BU′‖<sub>∞</sub> ≤ γ‖U − U′‖<sub>∞</sub>。** 〔✅ 官方作者解 authorsanswer，已比對一致〕

> **(1)** 不失一般性設 max<sub>a</sub> f(a) ≥ max<sub>a</sub> g(a)（否則對調 f、g）。令 a\* ＝ argmax<sub>a</sub> f(a)。則<br>
> &nbsp;&nbsp;|max f − max g| ＝ f(a\*) − max<sub>a</sub> g(a) ≤ f(a\*) − g(a\*)（因 max<sub>a</sub> g(a) ≥ g(a\*)）<br>
> &nbsp;&nbsp;≤ |f(a\*) − g(a\*)| ≤ max<sub>a</sub> |f(a) − g(a)|。∎<br>
> **(2)** Bellman 算子 (BU)(s) ＝ R(s) ＋ γ max<sub>a</sub> Σ<sub>s′</sub> P(s′|s,a) U(s′)。R(s) 在相減時**抵銷**：<br>
> &nbsp;&nbsp;|(BU − BU′)(s)| ＝ γ · |max<sub>a</sub> Σ P(s′|s,a)U(s′) − max<sub>a</sub> Σ P(s′|s,a)U′(s′)|<br>
> &nbsp;&nbsp;≤ γ · max<sub>a</sub> |Σ<sub>s′</sub> P(s′|s,a)( U(s′) − U′(s′) )|　（用 (1)）<br>
> &nbsp;&nbsp;≤ γ · max<sub>a</sub> Σ<sub>s′</sub> P(s′|s,a) · |U(s′) − U′(s′)|　（三角不等式）<br>
> &nbsp;&nbsp;≤ γ · max<sub>a</sub> Σ<sub>s′</sub> P(s′|s,a) · ‖U − U′‖<sub>∞</sub> ＝ γ · ‖U − U′‖<sub>∞</sub>　（因 Σ<sub>s′</sub> P ＝ 1）。<br>
> &nbsp;&nbsp;對所有 s 取 max 得 **‖BU − BU′‖<sub>∞</sub> ≤ γ ‖U − U′‖<sub>∞</sub>**。∎<br>
> 教學點：γ < 1 → 每套一次 Bellman 更新，兩個效用估計的**最大誤差至少乘以 γ**（越縮越小）。由 Banach 不動點定理，這保證值迭代**收斂到唯一的** U\*——這就是「為什麼值迭代一定會收斂」的嚴格答案，γ 同時是折扣**也是**收斂速率。

::: en
Questions from the open-source **aimacode/aima-exercises (MIT)** Ch17; answers are the author's own derivations from AIMA §17.1–17.3. **17.6 (reward equivalence).** (1) Bellman with R(s,a): U(s)=max_a[R(s,a)+γΣP(s′|s,a)U(s′)]; with R(s,a,s′): U(s)=max_a ΣP(s′|s,a)[R(s,a,s′)+γU(s′)]. (2) R(s,a,s′)→R(s,a): set R′(s,a)=Σ_s′ P(s′|s,a)R(s,a,s′) (expected immediate reward); substituting makes the two Bellman equations identical, so optimal utilities/policies coincide. (3) R(s,a)→R(s): fold "which action was chosen" into the *state* — for each (s,a) add an intermediate state q_{s,a} reached deterministically from s under a, with R(q_{s,a})=R(s,a) and R(s)=0, then transition from q_{s,a} by the original P(·|s,a). Caveat: each step becomes two, so discounting is applied twice; use discount √γ in the new MDP to match values exactly. Lesson: whether reward lives on s, (s,a), or (s,a,s′) is interchangeable — only the expected immediate reward at each decision point matters. **17.8 (value-iteration contraction).** (1) WLOG max_a f(a) ≥ max_a g(a) and let a\*=argmax f; then |max f − max g| = f(a\*) − max g ≤ f(a\*) − g(a\*) ≤ |f(a\*) − g(a\*)| ≤ max_a|f(a)−g(a)|. ∎ (2) With (BU)(s)=R(s)+γ max_a Σ P(s′|s,a)U(s′), the R(s) cancels on subtraction: |(BU−BU′)(s)| = γ|max_a Σ P U − max_a Σ P U′| ≤ γ max_a |Σ P (U−U′)| ≤ γ max_a Σ P |U−U′| ≤ γ‖U−U′‖_∞ (since Σ P = 1); taking max over s gives ‖BU−BU′‖_∞ ≤ γ‖U−U′‖_∞. ∎ Lesson: with γ<1 every Bellman sweep shrinks the max error by at least γ, so by the Banach fixed-point theorem value iteration converges to a *unique* U\* — the rigorous answer to "why value iteration always converges," with γ being both the discount *and* the convergence rate.
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）3rd-ed Ch17（`17-Making-Complex-Decision`）ex_6（reward-equivalence）/ ex_8（vi-contraction）（＝本卡 17.6 / 17.8；2026-12-28 核對官方解狀態）。**兩題題庫均有官方作者解 authorsanswer，本卡已比對、與官方一致**：17.6 的 R(s,a,s′)→R(s,a) 用期望獎勵歸約、R(s,a)→R(s) 用中繼狀態 + √γ 折扣修正（同官方 γ′=γ^½ 構造）；17.8 (1) max-lemma、(2) ‖BU−BU′‖≤γ‖U−U′‖ 收縮性證明同官方。Questions © aima-exercises (MIT); both match the official authorsanswer.
:::

## 一句話帶走 · Takeaway

複雜決策不是「又一種推理」，而是把一步的 MEU **延展到時間**：當行動有延遲又隨機的後果，你要的不再是「一個動作」，而是「**策略**」——每個狀態都有對策。三件事最該帶走：①**一個 MDP ＝ 五樣東西**（狀態／動作／隨機轉移 P(s′|s,a)／獎勵 R(s)／折扣 γ）就定義了一整個世界，要最大化的是「**折扣累積獎勵的期望**」。②**Bellman 方程**把一格的價值寫成遞迴（當下獎勵＋折扣後的最佳未來），**值迭代**（γ-收縮，保證收斂）與**策略迭代**（評估↔改進，常更快）兩條路都求出最優策略。③**獎勵與折扣決定行為**——γ 是「多在乎未來」的旋鈕、R 是「你到底要它做什麼」（寫歪就 reward hacking）；看不清狀態就改在**信念狀態**上做 MDP（POMDP）。這整套 MDP＋Bellman＋迭代，正是**強化學習**（Q-learning、policy gradient、RLHF、agent 規劃）的形式祖先——一個 agent 每次「要不要多走一步」，背後都在解一個小 MDP。

::: en
Complex decision-making isn't "another kind of reasoning" — it *extends one-shot MEU across time*: when actions have delayed, stochastic consequences, you want not an action but a **policy** — a response for every state. Three things to keep: (1) an MDP = five things (states / actions / stochastic transition P(s′|s,a) / reward R(s) / discount γ) that define an entire world, and you maximize the *expected discounted cumulative reward*; (2) the Bellman equation writes a state's value recursively (immediate reward + discounted best future), and both value iteration (a γ-contraction, so convergence is guaranteed) and policy iteration (evaluate ↔ improve, often faster) find the optimal policy; (3) reward and discount shape behavior — γ is the "how much you care about the future" knob and R is "what you actually want it to do" (mis-specify it and you get reward hacking); when you can't see the state, run the MDP over *belief* states (POMDP). This whole MDP + Bellman + iteration machinery is the formal ancestor of reinforcement learning (Q-learning, policy gradient, RLHF, agent planning) — every time an agent weighs "take one more step?", it is solving a small MDP.
:::
