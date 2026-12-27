---
id: "120"
slug: aima-ch17-multiagent-decisions
tag: AI/AIMA
title: "AIMA Ch17：多代理決策——當世界裡不只你一個決策者，理性要把「別人也在最佳化」算進來；納許均衡是沒人想單方面變節的穩定點，囚徒困境說明理性個體會集體走向更糟，而機制設計（反向賽局）則倒過來設計規則，讓自私的理性行為剛好導出想要的全域結果——第二價格（Vickrey）拍賣就能讓「誠實出價」變成最佳策略"
title_en: "AIMA Ch17: Multiagent Decision Making — When You're Not the Only Decider, Rationality Must Factor in That *Others Optimize Too*; a Nash Equilibrium Is a Stable Point Where No One Wants to Deviate Unilaterally, the Prisoner's Dilemma Shows Rational Individuals Can Collectively Reach a Worse Outcome, and Mechanism Design (Inverse Game Theory) Reverses the Problem — Designing Rules So Selfish Rationality Yields the Desired Global Outcome, as the Second-Price (Vickrey) Auction Makes *Honest Bidding* the Best Strategy"
title_short: AIMA Ch17 多代理決策
summary: 我的統整觀點：Ch16 的 MDP 假設世界裡只有「你」一個決策者，隨機性來自自然（會滑的地板）。但真實世界常有**別的代理人也在最佳化他們自己的效用**——對手的「隨機」其實是**策略選擇**。Ch17 把決策理論推進到**多代理／賽局論**。三塊骨架：①**單步賽局＝報酬矩陣**——每個玩家選一個策略，報酬同時取決於**所有人**的選擇。核心解概念是**納許均衡**：一組策略，其中沒有任何人能靠「單方面改變自己」而變好；**優勢策略**（不管別人怎麼做它都最好）更強，優勢策略均衡一定是納許均衡、反之不然。②**囚徒困境**是全章最深的一課：雙方的優勢策略都是「背叛」，於是落在 (背叛,背叛)——但這個納許均衡被 (合作,合作) **帕累托支配**（兩人都更好卻不穩定）。理性個體的集體悲劇，正是「公地悲劇」「軍備競賽」「價格戰」的數學核心；重複賽局裡「以牙還牙」能讓合作浮現。③**機制設計（反向賽局）**——不是「給定規則求行為」，而是**設計規則讓自私的理性行為剛好導出我要的結果**。拍賣是經典：英式（喊價升）、荷式（喊價降＝首價密封）、**Vickrey 第二價格密封**——後者的神奇之處是「**誠實出價＝你的真實估值**」變成優勢策略（策略防偽、strategy-proof），因為你付的是第二高價、壓低或灌水都只會害到自己。VCG 把它推廣到多物品。一句話：Ch17 從「我一個人在隨機世界裡最優」升級到「一群自私理性者互動時會停在哪、以及我如何設計規則把他們導向好結果」——這正是今天多代理 LLM 系統、廣告競價、以及 agent 之間協調／對齊問題的形式底座。
summary_en: "My unifying view: Ch16's MDP assumes *you* are the only decider and randomness comes from nature (a slippery floor). But the real world often has *other agents optimizing their own utility* — the opponent's 'randomness' is really a *strategic choice*. Ch17 pushes decision theory into *multiagent / game theory*. Three pillars: (1) a single-move game = a *payoff matrix* — each player picks a strategy and payoffs depend on *everyone's* choices. The core solution concept is the **Nash equilibrium**: a strategy profile where no player can do better by *unilaterally* changing; a **dominant strategy** (best no matter what others do) is stronger, and a dominant-strategy equilibrium is always Nash but not conversely. (2) The **Prisoner's Dilemma** is the deepest lesson: both players' dominant strategy is to defect, landing at (defect, defect) — yet this Nash equilibrium is *Pareto-dominated* by (cooperate, cooperate) (both better off, but unstable). This tragedy of rational individuals is the mathematical core of the tragedy of the commons, arms races, and price wars; in repeated games, Tit-for-Tat lets cooperation emerge. (3) **Mechanism design (inverse game theory)** — not 'given the rules, find behavior' but *design the rules so selfish rational behavior yields the outcome I want*. Auctions are classic: English (ascending), Dutch (descending = first-price sealed), and the **Vickrey second-price sealed-bid** — whose magic is that *bidding your true value* becomes a dominant strategy (strategy-proof), because you pay the second-highest bid, so shading or inflating only hurts you. VCG generalizes this to multiple items. In one line: Ch17 upgrades from 'be optimal alone in a stochastic world' to 'where do selfish rational agents settle, and how do I design rules to steer them to good outcomes' — the formal bedrock of today's multiagent LLM systems, ad auctions, and agent coordination/alignment."
links: []
---
## 🦞 5A10 縱貫導覽 · 5A10's Through-Line

**🦞 嗨，我是 5A10。** 開始這一章前，先給你一條**縱貫線**——看 Ch17 在整套 AIMA 的哪裡、從哪來、往哪去。這套講義是一條連續的故事，不是零散章節：

<figure class="lesson-hero" style="margin:8px 0 14px">
<svg viewBox="0 0 720 240" width="100%" role="img" aria-label="5A10 的 AIMA 縱貫導覽:全書是一條決策階梯,正從單人決策跨進多人賽局。左段是上一章 第 16 章 做複雜決策,用馬可夫決策過程 MDP 求策略,但假設世界裡只有你一個決策者、隨機性來自自然。中間經過一個轉折 世界裡不只你一個,對手也在最佳化,來到你現在這一章 第 17 章 多代理決策,用賽局論的納許均衡與機制設計。右段往學習與強化學習延伸。5A10 在最左邊帶路。">
<rect x="0" y="0" width="720" height="240" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">5A10 的 AIMA 縱貫導覽：從「一個人最優」升級到「一群人互動」</text>
<g font-family="Helvetica,Arial,sans-serif">
<image href="../assets/acro-5a10.png" x="18" y="92" width="74" height="80"/>
<text x="55" y="186" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">5A10 帶路</text>
<line x1="104" y1="118" x2="700" y2="118" stroke="#2A335E" stroke-width="3"/>
<!-- left: Ch16 -->
<rect x="110" y="80" width="202" height="76" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="211" y="102" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">Ch16 做複雜決策</text>
<text x="211" y="122" text-anchor="middle" fill="#8892b0" font-size="10">MDP＋Bellman→策略</text>
<text x="211" y="138" text-anchor="middle" fill="#8892b0" font-size="10">只有「你」一個決策者</text>
<text x="211" y="152" text-anchor="middle" fill="#e39a95" font-size="10">隨機性來自自然</text>
<!-- transition -->
<path d="M314,118 H346" fill="none" stroke="#F2C14E" stroke-width="2.5" marker-end="url(#tl17)"/>
<defs><marker id="tl17" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#F2C14E"/></marker></defs>
<text x="358" y="70" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">世界裡不只你一個</text>
<text x="358" y="172" text-anchor="middle" fill="#e6cf92" font-size="9">對手也在最佳化</text>
<!-- center: Ch17 YOU ARE HERE -->
<rect x="350" y="82" width="160" height="72" rx="10" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="430" y="104" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">Ch17 多代理決策</text>
<text x="430" y="122" text-anchor="middle" fill="#9fd9b0" font-size="10">納許均衡＋機制設計</text>
<text x="430" y="142" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">【你在這】</text>
<path d="M512,118 H540" fill="none" stroke="#6b76a8" stroke-width="2.5" marker-end="url(#tr17)"/>
<defs><marker id="tr17" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#6b76a8"/></marker></defs>
<!-- right -->
<rect x="544" y="80" width="160" height="76" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="624" y="102" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">Ch18+ · RL</text>
<text x="624" y="122" text-anchor="middle" fill="#8892b0" font-size="10">從範例學習</text>
<text x="624" y="138" text-anchor="middle" fill="#8892b0" font-size="10">強化學習 · 多代理 RL</text>
<text x="624" y="152" text-anchor="middle" fill="#9fd9b0" font-size="10">規則已知 → 學出策略</text>
<text x="360" y="212" text-anchor="middle" fill="#8892b0" font-size="10">同一條主線：決策理論從「單人在隨機世界」推進到「多人在策略互動中」——賽局論是多代理 AI 的底座。</text>
</g>
</svg>
<figcaption>↑ <strong>縱貫線</strong>：AIMA 從「單人決策」跨進「多人賽局」。<strong>從哪來</strong>→ <a href="/acrobuster-lessons/lessons/119-aima-ch16-complex-decisions.html">Ch16 做複雜決策</a>（MDP 求策略——但假設只有你一個決策者，隨機性來自自然）；<strong style="color:#34C759">你在這</strong>→ Ch17 當世界裡**不只你一個**、對手也在最佳化，用**納許均衡**找穩定點、用**機制設計**倒過來設計規則；<strong>往哪去</strong>→ Ch18+ 從範例學習、強化學習（把未知的世界／對手學起來）。<span class="en">The through-line: AIMA crosses from single-agent decisions into multiagent games. From: <a href="/acrobuster-lessons/lessons/119-aima-ch16-complex-decisions.html">Ch16 complex decisions</a> (MDP solves for a policy — but assumes you're the only decider, with randomness from nature). You are here: Ch17, when you're *not* the only one and opponents optimize too — use the Nash equilibrium to find stable points and mechanism design to reverse-engineer the rules. To: Ch18+ learning from examples and reinforcement learning (learn the unknown world/opponent).</span></figcaption>
</figure>

**🦞 5A10 的三句話導覽** — **① 從哪來**：Ch16 的 MDP 把你放進一個**會擲骰子的世界**，但擲骰子的是**自然**；你只要對每個狀態備好對策（策略 π）就最優。**② 你在這**：Ch17 說——真實世界裡**擲骰子的常常是別的理性代理人**，他們也在最大化自己的效用。於是「對手的隨機」其實是**策略**。核心是**納許均衡**（沒人想單方面變節的穩定點）與**優勢策略**；**囚徒困境**告訴你理性個體會集體走向更糟。而**機制設計**是反向賽局——**設計規則，讓自私剛好導出好結果**（Vickrey 拍賣讓「誠實」變最佳策略）。**③ 往哪去**：Ch18+ 走向學習與強化學習——把未知的世界與對手學起來。**一句話**：從「一個人在隨機世界裡最優」升級到「一群自私理性者會停在哪、我怎麼設計規則把他們導向好結果」。

::: en
**🦞 Hi, I'm 5A10.** **① From:** Ch16's MDP puts you in a *dice-rolling world* — but *nature* rolls the dice; you just need a policy π for every state. **② You are here:** Ch17 says the dice are often rolled by *other rational agents* maximizing their own utility, so the opponent's "randomness" is really a *strategy*. The core is the **Nash equilibrium** (a stable point no one wants to deviate from) and the **dominant strategy**; the **Prisoner's Dilemma** shows rational individuals collectively reach a worse outcome. And **mechanism design** is inverse game theory — *design the rules so selfishness yields a good outcome* (the Vickrey auction makes *honesty* the best strategy). **③ To:** Ch18+ move into learning and reinforcement learning — learn the unknown world and opponents. In one line: upgrade from 'be optimal alone in a stochastic world' to 'where do selfish rational agents settle, and how do I design rules to steer them to good outcomes.'
:::

::: src
出處 Source：縱貫導覽為本站作者原創的全書脈絡統整（5A10 敘事），對應 AIMA 各章定位。Author's original through-line overview (5A10 narration) of the AIMA arc.
:::

## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/120-aima-ch17-multiagent-decisions.png?v=1" alt="ACROBUSTER AIMA Ch17 圖卡：多代理決策。從單人 MDP 升級到多人賽局：對手的隨機其實是策略。單步賽局用報酬矩陣，報酬取決於所有人的選擇。納許均衡＝沒人想單方面變節的穩定點；優勢策略＝不管別人怎麼做都最好。囚徒困境：雙方優勢策略都是背叛，落在背叛背叛，卻被合作合作帕累托支配，是公地悲劇的數學核心。機制設計＝反向賽局，設計規則讓自私導出好結果；Vickrey 第二價格拍賣讓誠實出價變優勢策略。一句話：一群自私理性者會停在哪、我怎麼設計規則導向好結果。" />
</figure>

**從「一個人的 MDP」到「一群人的賽局」——對手的隨機，其實是策略**。Ch16 你在隨機世界裡求策略，但擲骰子的是自然；Ch17 擲骰子的是**別的理性代理人**，他們也在最大化自己的效用。單步（同時出招）賽局由三樣東西定義：**玩家**、每個玩家的**策略（可選動作）**、以及**報酬矩陣**——你的報酬同時取決於**所有人**的選擇。

<figure class="lesson-hero">
<svg viewBox="0 0 720 360" width="100%" role="img" aria-label="單步賽局與納許均衡,以囚徒困境形式的雙攤定價為例。中間是一個二乘二報酬矩陣:行是 5A10 攤選高價或低價,列是競爭攤選高價或低價,每格寫兩個報酬,左是 5A10、右是對手。兩人都高價得五和五。5A10 低價、對手高價,5A10 搶客得八、對手只有一。5A10 高價、對手低價則是一和八。兩人都低價得二和二。分析:對 5A10 來說不管對手選什麼,低價都比高價好,八大於五、二大於一,所以低價是優勢策略;對稱地對手也是。於是雙方都選低價,落在低價低價等於二和二,這是納許均衡,因為沒人能單方面改善。但兩人都高價的五和五,比二和二更好、帕累托支配它,卻不穩定,因為任一方都想偷偷改低價。這就是囚徒困境:理性個體的集體悲劇。右邊小字列核心名詞:優勢策略、納許均衡、帕累托支配、混合策略、納許定理每個賽局至少有一個均衡。">
<rect x="0" y="0" width="720" height="360" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">單步賽局＝報酬矩陣；納許均衡＝沒人想單方面變節（囚徒困境形式）</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- payoff matrix -->
<text x="200" y="58" text-anchor="middle" fill="#9fd9b0" font-size="12" font-weight="700">雙攤定價賽局（格內：5A10 ／ 對手）</text>
<text x="210" y="82" text-anchor="middle" fill="#8892b0" font-size="10">對手：</text>
<text x="300" y="82" text-anchor="middle" fill="#9cc0ff" font-size="11" font-weight="700">高價（合作）</text>
<text x="400" y="82" text-anchor="middle" fill="#efb0ab" font-size="11" font-weight="700">低價（背叛）</text>
<text x="70" y="128" fill="#9cc0ff" font-size="11" font-weight="700">5A10：高價</text>
<text x="70" y="202" fill="#efb0ab" font-size="11" font-weight="700">5A10：低價</text>
<!-- cells -->
<rect x="255" y="100" width="90" height="56" rx="6" fill="#13351f" stroke="#34C759"/>
<text x="300" y="132" text-anchor="middle" fill="#bfe8c9" font-size="14" font-weight="700">5 ／ 5</text>
<rect x="355" y="100" width="90" height="56" rx="6" fill="#2a2140" stroke="#F2C14E"/>
<text x="400" y="132" text-anchor="middle" fill="#f0d88a" font-size="14" font-weight="700">1 ／ 8</text>
<rect x="255" y="158" width="90" height="56" rx="6" fill="#2a2140" stroke="#F2C14E"/>
<text x="300" y="190" text-anchor="middle" fill="#f0d88a" font-size="14" font-weight="700">8 ／ 1</text>
<rect x="355" y="158" width="90" height="56" rx="6" fill="#381c2b" stroke="#E74238" stroke-width="2"/>
<text x="400" y="186" text-anchor="middle" fill="#efb0ab" font-size="14" font-weight="700">2 ／ 2</text>
<text x="400" y="204" text-anchor="middle" fill="#E74238" font-size="9" font-weight="700">納許均衡</text>
<!-- pareto arrow -->
<path d="M300,100 Q250,128 300,156" fill="none" stroke="#34C759" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="200" y="250" fill="#9fd9b0" font-size="11" font-weight="700">分析：</text>
<text x="70" y="272" fill="#c9d2f0" font-size="10.5">· 對 5A10：對手高價時 8&gt;5、對手低價時 2&gt;1 → <tspan fill="#efb0ab" font-weight="700">低價是優勢策略</tspan>（對稱，對手亦然）</text>
<text x="70" y="292" fill="#c9d2f0" font-size="10.5">· 雙方都選低價 → 落在 <tspan fill="#E74238" font-weight="700">(低價,低價)=2/2</tspan>，沒人能單方面改善 ＝ 納許均衡</text>
<text x="70" y="312" fill="#c9d2f0" font-size="10.5">· 但 <tspan fill="#34C759" font-weight="700">(高價,高價)=5/5</tspan> 帕累托支配它（兩人都更好）——卻不穩定！這就是<tspan fill="#f0d88a" font-weight="700">囚徒困境</tspan></text>
<text x="70" y="338" fill="#8892b0" font-size="10">理性個體的集體悲劇＝公地悲劇／軍備競賽／價格戰的數學核心。重複賽局裡「以牙還牙」讓合作浮現。</text>
<!-- glossary -->
<rect x="470" y="96" width="228" height="150" rx="10" fill="#101838" stroke="#2A335E"/>
<text x="484" y="118" fill="#9fd9b0" font-size="11" font-weight="700">核心解概念：</text>
<text x="484" y="139" fill="#c9d2f0" font-size="10">· <tspan fill="#efb0ab" font-weight="700">優勢策略</tspan>：不管別人怎麼做都最好</text>
<text x="484" y="159" fill="#c9d2f0" font-size="10">· <tspan fill="#f0d88a" font-weight="700">納許均衡</tspan>：沒人能單方面改善</text>
<text x="484" y="179" fill="#c9d2f0" font-size="10">· <tspan fill="#34C759" font-weight="700">帕累托最優</tspan>：沒法讓某人更好而</text>
<text x="494" y="193" fill="#c9d2f0" font-size="10">不害到別人</text>
<text x="484" y="213" fill="#c9d2f0" font-size="10">· <tspan fill="#9cc0ff" font-weight="700">混合策略</tspan>：按機率隨機出招</text>
<text x="484" y="233" fill="#c9d2f0" font-size="10">· <tspan fill="#9cc0ff" font-weight="700">納許定理</tspan>：每個賽局≥1 個均衡</text>
</g>
</svg>
<figcaption>↑ <strong>單步賽局＋納許均衡</strong>（囚徒困境形式的雙攤定價）：格內 <strong>5A10 ／ 對手</strong>的報酬。<strong style="color:#efb0ab">優勢策略</strong>＝不管對手怎麼做都最好的策略——這裡「低價」對兩人都是（對手高價時 8&gt;5、對手低價時 2&gt;1）。於是雙方都低價，落在 <strong style="color:#E74238">(低價,低價)=2/2</strong>，誰都無法靠單方面改變而變好 ＝ <strong style="color:#f0d88a">納許均衡</strong>。但 <strong style="color:#34C759">(高價,高價)=5/5</strong> 讓**兩人都更好**（帕累托支配 2/2）卻**不穩定**——任一方都想偷偷改低價搶客。這就是<strong>囚徒困境</strong>：理性個體的集體悲劇，公地悲劇／軍備競賽／價格戰的數學核心。<span class="en">Single-move game + Nash equilibrium (a Prisoner's-Dilemma-shaped pricing game); cells show 5A10 / rival payoffs. A dominant strategy is best no matter what the opponent does — here "low price" is dominant for both (8&gt;5 if rival goes high, 2&gt;1 if rival goes low). So both go low, landing at (low, low)=2/2, where neither can improve by deviating alone = the Nash equilibrium. Yet (high, high)=5/5 makes *both* better off (Pareto-dominates 2/2) but is *unstable* — each wants to secretly undercut. This is the Prisoner's Dilemma: the tragedy of rational individuals, the math core of the tragedy of the commons, arms races, and price wars. Author's original figure of R&N §17.5.</span></figcaption>
</figure>

| 概念 | 一句話 | 關鍵點 |
|---|---|---|
| **報酬矩陣** | 列出每種策略組合下，各玩家的報酬 | 你的報酬取決於**所有人**，不只自己 |
| **優勢策略** | 不管別人怎麼做，它都是你最好的選擇 | 最強的理由；但很多賽局**沒有**優勢策略 |
| **納許均衡** | 一組策略，沒人能靠**單方面**改變而變好 | 穩定點；**優勢策略均衡 ⇒ 納許，反之不然** |
| **帕累托最優** | 沒辦法讓某人更好而不害到別人 | 囚徒困境的納許均衡**不是**帕累托最優 |
| **混合策略** | 按一組機率隨機出招（如剪刀石頭布） | 無純策略均衡時，**納許定理**保證混合均衡存在 |
| **零和賽局** | 一方所得＝另一方所失 | 極小化極大（minimax）＝納許均衡（von Neumann 定理） |

> 我的統整：單人決策（Ch16）的「對手」是**不帶惡意的自然**——它不會為了害你而選轉移機率。多代理決策的對手是**會最佳化的理性代理人**——它的「隨機」是**策略**，甚至會針對你的策略反制。所以解不再是「最大化期望效用」這麼單純，而是找一個**互為最佳反應**的不動點（納許均衡）。囚徒困境最深刻的一課是：**「每個人都理性」不保證「集體結果好」**——這正是為什麼需要下一半的「機制設計」。

::: en
**From a one-person MDP to a many-person game — the opponent's randomness is really a strategy.** In Ch16 you solve for a policy in a stochastic world, but *nature* rolls the dice; in Ch17 the dice are rolled by *other rational agents* maximizing their own utility. A single-move (simultaneous) game is defined by players, each player's strategies (available actions), and a payoff matrix — your payoff depends on *everyone's* choices. Key concepts: a **dominant strategy** is best no matter what others do (strongest, but many games have none); a **Nash equilibrium** is a profile where no one gains by deviating *unilaterally* (a dominant-strategy equilibrium is always Nash, not conversely); **Pareto optimality** means you can't make someone better off without hurting another (the PD's Nash equilibrium is *not* Pareto-optimal); **mixed strategies** randomize over actions by probability (Nash's theorem guarantees at least one, possibly mixed, equilibrium); in **zero-sum** games minimax = Nash (von Neumann). The deepest lesson of the Prisoner's Dilemma: everyone being rational does *not* guarantee a good collective outcome — which is exactly why we need the other half, mechanism design.
:::

::: src
出處 Source：AIMA 3rd ed. §17.5（game theory：報酬矩陣／優勢策略／納許均衡／帕累托／混合策略／囚徒困境／重複賽局）；報酬矩陣數值與雙攤定價情境、名詞對照表為作者整理。4th ed. 將此內容擴充為第 18 章 Multiagent Decision Making。Paraphrased from R&N §17.5 (4th-ed Ch18); the payoff numbers, stall-pricing scenario, and concept table are the author's.
:::

---

**機制設計（反向賽局）：設計規則，讓自私的理性行為剛好導出好結果——拍賣是經典**

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 350" width="100%" role="img" aria-label="機制設計與四種拍賣。上方一句:一般賽局論是給定規則求行為,機制設計反過來,設計規則讓自私的理性行為導出想要的全域結果。中間四種拍賣並排。英式拍賣:價格由低往上喊,出價者陸續退出,最後剩一人,贏家約付第二高估值,策略是誠實待到價格等於自己估值。荷式拍賣:價格由高往下降,第一個接受的人得標並付當下價,等價於首價密封,要壓低出價、看自己對別人的估計,不誠實。首價密封:付自己出的價,也要壓低、不誠實。Vickrey 第二價格密封:得標者付第二高的出價,神奇之處是誠實出價等於真實估值變成優勢策略,因為壓低或灌水都只會害到自己,策略防偽。下方:Vickrey 與英式會誘出誠實,荷式與首價要壓低。VCG 把 Vickrey 推廣到多物品;壞機制的反例是公地悲劇。">
<rect x="0" y="0" width="720" height="350" rx="16" fill="#0F1535"/>
<text x="360" y="24" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">機制設計＝反向賽局：設計規則，讓自私導出好結果（四種拍賣）</text>
<text x="360" y="46" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10.5">一般賽局：給定規則→求行為　｜　機制設計：給定想要的結果→設計規則</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="10">
<!-- 4 auction columns -->
<rect x="24" y="62" width="160" height="150" rx="10" fill="#13203f" stroke="#3B6EF2"/>
<text x="104" y="84" text-anchor="middle" fill="#9cc0ff" font-size="12" font-weight="700">英式（升價）</text>
<text x="104" y="106" text-anchor="middle" fill="#c9d2f0">價由低往上喊</text>
<text x="104" y="122" text-anchor="middle" fill="#c9d2f0">出價者陸續退出</text>
<text x="104" y="138" text-anchor="middle" fill="#c9d2f0">贏家≈付第二高估值</text>
<text x="104" y="166" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">策略：待到</text>
<text x="104" y="182" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">價＝自己估值</text>
<text x="104" y="202" text-anchor="middle" fill="#34C759" font-size="10" font-weight="700">≈ 誠實</text>
<rect x="192" y="62" width="160" height="150" rx="10" fill="#2a2140" stroke="#F2C14E"/>
<text x="272" y="84" text-anchor="middle" fill="#f0d88a" font-size="12" font-weight="700">荷式（降價）</text>
<text x="272" y="106" text-anchor="middle" fill="#e6cf92">價由高往下降</text>
<text x="272" y="122" text-anchor="middle" fill="#e6cf92">第一個接受者得標</text>
<text x="272" y="138" text-anchor="middle" fill="#e6cf92">＝首價密封（等價）</text>
<text x="272" y="166" text-anchor="middle" fill="#efb0ab" font-size="10" font-weight="700">策略：壓低出價</text>
<text x="272" y="182" text-anchor="middle" fill="#efb0ab" font-size="10" font-weight="700">看對別人的估計</text>
<text x="272" y="202" text-anchor="middle" fill="#E74238" font-size="10" font-weight="700">不誠實（練習23）</text>
<rect x="360" y="62" width="160" height="150" rx="10" fill="#2a2140" stroke="#F2C14E"/>
<text x="440" y="84" text-anchor="middle" fill="#f0d88a" font-size="12" font-weight="700">首價密封</text>
<text x="440" y="106" text-anchor="middle" fill="#e6cf92">各自密封投標</text>
<text x="440" y="122" text-anchor="middle" fill="#e6cf92">最高者得標</text>
<text x="440" y="138" text-anchor="middle" fill="#e6cf92">付「自己出的價」</text>
<text x="440" y="166" text-anchor="middle" fill="#efb0ab" font-size="10" font-weight="700">策略：壓低出價</text>
<text x="440" y="182" text-anchor="middle" fill="#efb0ab" font-size="10" font-weight="700">（怕付太多）</text>
<text x="440" y="202" text-anchor="middle" fill="#E74238" font-size="10" font-weight="700">不誠實</text>
<rect x="528" y="62" width="168" height="150" rx="10" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="612" y="84" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">Vickrey 第二價格</text>
<text x="612" y="106" text-anchor="middle" fill="#bfe8c9">各自密封投標</text>
<text x="612" y="122" text-anchor="middle" fill="#bfe8c9">最高者得標</text>
<text x="612" y="138" text-anchor="middle" fill="#bfe8c9" font-weight="700">付「第二高的出價」</text>
<text x="612" y="166" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">優勢策略＝</text>
<text x="612" y="182" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">誠實出真實估值</text>
<text x="612" y="202" text-anchor="middle" fill="#34C759" font-size="10" font-weight="700">策略防偽 ★</text>
<!-- bottom insight -->
<rect x="24" y="226" width="672" height="106" rx="12" fill="#101838" stroke="#2A335E"/>
<text x="360" y="248" text-anchor="middle" fill="#9fd9b0" font-size="11.5" font-weight="700">為什麼 Vickrey 讓「誠實」變優勢策略？</text>
<text x="40" y="270" fill="#c9d2f0" font-size="10.5">你付的是<tspan fill="#34C759" font-weight="700">第二高價</tspan>、不是自己出的價 → 你的出價只決定「贏不贏」、不決定「付多少」。</text>
<text x="40" y="289" fill="#c9d2f0" font-size="10.5"><tspan fill="#efb0ab">灌水</tspan>（出高於估值）：可能贏到「付的比值還高」的虧本標；<tspan fill="#efb0ab">壓低</tspan>：可能把本來划算的標讓掉。</text>
<text x="40" y="308" fill="#f0d88a" font-size="10.5" font-weight="700">兩邊都只會害到自己 → 誠實出真實估值是弱優勢策略。這就是「用規則誘出真話」。</text>
<text x="40" y="326" fill="#8892b0" font-size="10">VCG（Vickrey–Clarke–Groves）把它推廣到多物品；反例：公地悲劇＝沒把外部成本算進規則的壞機制。</text>
</g>
</svg>
<figcaption>↑ <strong>機制設計（反向賽局）</strong>：一般賽局論是「給定規則→求行為」，機制設計反過來「給定想要的結果→設計規則」，讓自私的理性行為剛好導出它。拍賣是經典：<strong style="color:#9cc0ff">英式</strong>（升價公開，待到價＝估值，近誠實）、<strong style="color:#F2C14E">荷式</strong>（降價公開，＝首價密封，要壓低、不誠實——見練習 23）、<strong style="color:#F2C14E">首價密封</strong>（付自己出的價，壓低）、<strong style="color:#34C759">Vickrey 第二價格密封</strong>——得標者付**第二高**出價，於是**誠實出真實估值變成（弱）優勢策略**（策略防偽）：因為你的出價只決定「贏不贏」、不決定「付多少」，灌水或壓低都只害到自己。<strong style="color:#34C759">VCG</strong> 把它推廣到多物品；反例是**公地悲劇**（沒把外部成本寫進規則的壞機制）。<span class="en">Mechanism design (inverse game theory): ordinary game theory is "given rules, find behavior"; mechanism design reverses it — "given the outcome you want, design the rules" so selfish rationality yields it. Auctions are classic: English (ascending open; stay until price = your value, nearly honest), Dutch (descending open = first-price sealed; shade your bid, not honest — Exercise 23), first-price sealed (pay your own bid; shade), and the Vickrey second-price sealed-bid — the winner pays the *second*-highest bid, so *bidding your true value becomes a (weakly) dominant strategy* (strategy-proof): your bid only decides *whether* you win, not *how much* you pay, so inflating or shading only hurts you. VCG (Vickrey–Clarke–Groves) generalizes this to multiple items; the counter-example is the tragedy of the commons (a bad mechanism that leaves external costs out of the rules). Author's original figure of R&N §17.6.</span></figcaption>
</figure>

**🦞 真實演練：萌蝦家族的兩種互動——雙攤價格戰（囚徒困境）＋ IKARI 的 Vickrey 誠實競標**

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 440" width="100%" role="img" aria-label="萌蝦家族多代理決策真實演練,分兩部分。上半部價格戰:5A10 攤與對手攤各選高價或低價,報酬矩陣兩人都高價得五五、5A10 低對手高得八一、反過來一八、都低價得二二。因為低價是雙方優勢策略,理性下兩人都低價、落在二二的納許均衡,但都高價的五五更好。解法是重複賽局用以牙還牙:第一輪合作高價,之後對方上輪怎麼做我這輪就怎麼回,讓長期合作變得理性。下半部 Vickrey 競標:三隻蝦對一個稀有攤位出價,5A10 出真實估值一百、IKARI 八十、Manten 六十。第二價格規則下 5A10 得標但只付第二高的八十。證明誠實最好:若 IKARI 灌水到一百二硬要贏,他得付第二高一百、比自己估值八十還高,倒虧二十;若壓低到五十則可能把划算的標讓掉。所以誠實出價是優勢策略。下方一句:同一把尺,賽局找穩定點、機制設計把規則調到讓誠實與合作變理性。">
<rect x="0" y="0" width="720" height="440" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">🦞 兩種互動：價格戰（囚徒困境＋以牙還牙） ＋ Vickrey 誠實競標</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- mascots -->
<image href="../assets/acro-5a10.png" x="24" y="40" width="48" height="52"/>
<image href="../assets/acro-ikari.png" x="330" y="42" width="46" height="48"/>
<image href="../assets/acro-manten.png" x="648" y="42" width="46" height="48"/>
<!-- part 1 -->
<rect x="24" y="100" width="672" height="150" rx="12" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="40" y="122" fill="#34C759" font-size="13" font-weight="700">① 雙攤價格戰（囚徒困境）→ 重複賽局用「以牙還牙」救合作</text>
<text x="40" y="146" fill="#c9d2f0" font-size="11">報酬矩陣：都高價 (5,5)｜5A10 低·對手高 (8,1)｜5A10 高·對手低 (1,8)｜都低價 (2,2)</text>
<text x="40" y="168" fill="#efb0ab" font-size="11">單局：低價是雙方優勢策略 → 理性下落在 <tspan font-weight="700">(低,低)=(2,2)</tspan> 納許均衡（比 (5,5) 慘）</text>
<text x="40" y="196" fill="#9fd9b0" font-size="11" font-weight="700">解法：重複賽局 + 以牙還牙（Tit-for-Tat）</text>
<text x="40" y="216" fill="#bfe8c9" font-size="10.5">第一輪合作（高價）；之後「對方上輪做什麼，我這輪就回什麼」。背叛會招來報復 →</text>
<text x="40" y="234" fill="#bfe8c9" font-size="10.5">只要雙方夠在乎未來（折扣夠高／再相遇機率夠大），長期合作 (5,5) 就變成理性選擇。</text>
<!-- part 2 -->
<rect x="24" y="262" width="672" height="150" rx="12" fill="#13203f" stroke="#3B6EF2" stroke-width="2"/>
<text x="40" y="284" fill="#9cc0ff" font-size="13" font-weight="700">② Vickrey 第二價格競標：為什麼「誠實」最好</text>
<text x="40" y="308" fill="#c9d2f0" font-size="11">一個稀有黃金攤位，三蝦誠實估值：5A10 =100、IKARI =80、Manten =60</text>
<text x="40" y="330" fill="#c9d2f0" font-size="11">第二價格規則：最高者（5A10）得標，但只付<tspan fill="#9cc0ff" font-weight="700">第二高＝80</tspan> → 淨賺 100−80 = <tspan fill="#9fd9b0" font-weight="700">20</tspan></text>
<text x="40" y="356" fill="#f0d88a" font-size="11" font-weight="700">IKARI 若想灌水搶贏？出 120 → 得標但付第二高 100 ＞ 自己估值 80 → <tspan fill="#E74238">倒虧 20</tspan></text>
<text x="40" y="378" fill="#f0d88a" font-size="11">IKARI 若壓低到 50？→ 可能把「本來划算」的標讓掉，少賺。</text>
<text x="40" y="400" fill="#34C759" font-size="11" font-weight="700">灌水、壓低都害到自己 → 誠實出真實估值是優勢策略。規則「誘出了真話」。</text>
</g>
</svg>
<figcaption>↑ <strong>真實演練（萌蝦家族）</strong>。<strong style="color:#34C759">① 價格戰＝囚徒困境</strong>：低價是雙方優勢策略，單局理性下落在 <strong>(低,低)=(2,2)</strong> 納許均衡，比雙方合作的 (5,5) 還慘。<strong>救法＝重複賽局＋以牙還牙</strong>：第一輪合作、之後複製對方上一輪動作；只要雙方夠在乎未來，長期合作 (5,5) 就變理性。<strong style="color:#9cc0ff">② Vickrey 競標</strong>：三蝦估值 100／80／60，第二價格規則下 5A10 得標只付 <strong style="color:#9cc0ff">80</strong>（淨賺 20）。IKARI 灌水到 120 會「付第二高 100 ＞ 自己估值 80 → <strong style="color:#E74238">倒虧 20</strong>」；壓低又可能讓掉划算標——所以**誠實出價是優勢策略**。賽局論找穩定點，機制設計把規則調到讓**誠實與合作變理性**。<span class="en">Worked example (crayfish family). (1) Price war = Prisoner's Dilemma: low price is dominant for both, so one-shot rationality lands at (low, low)=(2,2) — worse than cooperating at (5,5). The fix: repeated game + Tit-for-Tat (cooperate first, then copy the opponent's last move); if both value the future enough, long-run cooperation (5,5) becomes rational. (2) Vickrey auction: valuations 100/80/60; under second-price rules 5A10 wins but pays only 80 (net +20). If IKARI inflates to 120 he'd win but pay the second price 100 &gt; his value 80 → a loss of 20; shading risks giving up a profitable win — so bidding your true value is dominant. Game theory finds stable points; mechanism design tunes the rules so honesty and cooperation become rational. Author's original worked example.</span></figcaption>
</figure>

## 為什麼重要 · Why it matters

Ch17 是全書從「**單人在隨機世界裡最優**」跨到「**多人在策略互動中**」的升級。Ch16 的對手是不帶惡意的自然；Ch17 的對手是會最佳化、會反制的理性代理人。這一步把決策理論接上了**經濟學、演化、與多代理 AI**：它延續決策階梯——帶效用能行動一步（Ch15）→ 隨機世界裡長期行動（Ch16）→ **多個理性代理人互動（Ch17）**。

**怎麼用（P-R-E-P 論述）**

> **Point（論點）**：面對「**別人也在最佳化、而且會針對你**」的情境，別把對手當隨機雜訊，要問「**在互為最佳反應下，大家會停在哪（納許均衡）**」；若你是規則制定者，更要反過來問「**我該怎麼設計規則／誘因，讓每個人自私行事時剛好導出我要的全域結果（機制設計）**」。
>
> **Reason（理由）**：因為多代理下「個體理性」不等於「集體最優」（囚徒困境）——放任自利會集體走向帕累托劣解；只有靠**均衡分析**看清穩定點、或靠**機制設計**把誘因對齊（如 Vickrey 誘出真話），才能預測與導引結果。
>
> **Example（例證）**：廣告競價（Google/Meta 用的 GSP／VCG 類拍賣）、頻譜拍賣、區塊鏈的 gas 費與 MEV、電商定價戰、多代理 LLM 協作（談判／投票／分工）、以及 RLHF 裡「人類偏好 vs 模型鑽漏洞」——全是賽局與機制設計。
>
> **Point（結論）**：把「我該怎麼做」換成「**大家互動會停在哪、以及我如何設計誘因把它推向好結果**」，多代理世界的行為與治理就能被預測、被設計。

> **一個我想接起來的橋：機制設計就是「對齊問題」的經濟學版本，而這正是我 trustworthy AI 的核心關切。** 單代理的 Ch16 裡，「獎勵寫歪 → reward hacking」是對齊問題；到了多代理，問題升級成**誘因對齊**：當很多個會最佳化的 agent（或人）在同一套規則下互動，壞規則會被**理性地**鑽漏洞（公地悲劇、刷榜、共謀）。Vickrey 拍賣「用規則誘出真話」這件事，形式上就是在做**可驗證的誠實誘因設計**——這跟我在 faithfulness／可信交付上追求的「讓系統在機制上就沒有說謊的動機」是同一回事。今天多代理 LLM 系統（辯論、投票、裁判）要可信，不能只靠「希望每個 agent 乖」，而要像機制設計一樣，把規則設計成**誠實與合作是其優勢策略**。Ch17 把「多方理性互動」寫成可計算、可分析、可設計的形式——這是我把賽局論接回多代理 agent 驗證與對齊研究的主軸。

::: en
Ch17 is the upgrade from *being optimal alone in a stochastic world* to *acting among others in strategic interaction*. Ch16's opponent is indifferent nature; Ch17's opponent is a rational agent that optimizes and reacts. This connects decision theory to economics, evolution, and multiagent AI, continuing the ladder: act one step with utility (Ch15) → act long-horizon in a stochastic world (Ch16) → **multiple rational agents interacting (Ch17)**. **P-R-E-P: Point** — when others optimize and react to you, don't treat the opponent as random noise; ask "where does everyone settle under mutual best response (Nash equilibrium)?" and, if you set the rules, "how do I design rules/incentives so selfish behavior yields the global outcome I want (mechanism design)?" **Reason** — in multiagent settings individual rationality ≠ collective optimum (the Prisoner's Dilemma): unchecked self-interest reaches Pareto-inferior outcomes; only equilibrium analysis (to see stable points) or mechanism design (to align incentives, e.g. Vickrey eliciting truth) can predict and steer results. **Example** — ad auctions (Google/Meta's GSP/VCG-style auctions), spectrum auctions, blockchain gas fees and MEV, e-commerce price wars, multiagent LLM collaboration (negotiation/voting/division of labor), and "human preferences vs model loophole-exploitation" in RLHF — all are game theory and mechanism design. **Point** — replace "what should I do?" with "where do interactions settle, and how do I design incentives to push them to a good outcome?" and multiagent behavior and governance become predictable and designable. **A bridge I want to draw: mechanism design is the economics version of the alignment problem — my core trustworthy-AI concern.** In single-agent Ch16, "mis-specified reward → reward hacking" is alignment; with many agents it becomes *incentive alignment*: when many optimizing agents (or people) interact under one set of rules, bad rules get *rationally* exploited (tragedy of the commons, gaming, collusion). The Vickrey auction's "elicit truth via the rules" is formally *verifiable honest-incentive design* — the same thing I pursue in faithfulness/trustworthy delivery: make a system have *no mechanical incentive to lie*. For today's multiagent LLM systems (debate, voting, judging) to be trustworthy, we can't just hope each agent behaves; like mechanism design, we must make honesty and cooperation the dominant strategy. Ch17 writes multi-party rational interaction as a computable, analyzable, designable form — my axis for wiring game theory into multiagent-agent verification and alignment research.
:::

::: src
出處 Source：AIMA 3rd ed. §17.5–17.6 及作者觀點整合（機制設計→對齊問題、Vickrey→可驗證誠實誘因、多代理 LLM 裁判/辯論/投票要靠機制而非希望 為作者原創論述，非 R&N 原文）。Author's synthesis based on R&N §17.5–17.6 (4th-ed Ch18); the alignment/incentive-design/multiagent-LLM bridges are the author's original framing.
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

**jsurrea AIMA Visualizations — Multiagent Decision Making**（MIT）用六個互動模組覆蓋賽局論與機制設計（＝ R&N 3rd ed. §17.5–17.6／4th ed. 第 18 章），正好把上面「報酬矩陣 → 納許均衡 → 重複賽局 → 合作賽局 → 拍賣 → 投票」的論述走一遍（下表 § 用 jsurrea 自身的章內編號）：

| § | 模組 | 核心互動 | 學習點 |
|---|---|---|---|
| 17.1 | **常態形式賽局與納許均衡** | 編輯報酬矩陣，自動標出優勢策略、納許均衡、社會福利 | 報酬矩陣／優勢策略／納許均衡 |
| 17.2 | **重複賽局與策略** | 模擬反覆囚徒困境，比「以牙還牙」vs「永久報復」 | 合作如何在重複中浮現 |
| 17.3 | **合作賽局與 Shapley 值** | 算聯盟的公平分配值、看核心（core）穩定性 | 多人合作怎麼公平分餅 |
| 17.4 | **拍賣機制** | 比英式／Vickrey／VCG，看機制如何改變出價策略與收益 | 機制設計與策略防偽 |
| 17.5 | **投票程序** | 比相對多數／Borda／即時第二輪／Condorcet | 社會選擇與投票悖論 |
| 17.6 | **議價** | 看 Rubinstein 輪流出價與 Zeuthen 協商協定 | 雙方如何分配剩餘 |

::: en
The jsurrea Multiagent-Decision-Making module (MIT) covers game theory and mechanism design (= R&N 3rd-ed §17.5–17.6 / 4th-ed Ch18) with six panels walking the arc above (the § below use jsurrea's own in-chapter numbering): **Normal-Form Games & Nash Equilibria** (edit a payoff matrix; it marks dominant strategies, Nash equilibria, and social welfare), **Repeated Games & Strategies** (simulate the iterated Prisoner's Dilemma, compare Tit-for-Tat vs Grim Trigger — how cooperation emerges), **Cooperative Games & Shapley Value** (compute fair coalition payoffs and check core stability — how to fairly split the pie), **Auction Mechanisms** (compare English/Vickrey/VCG — how the mechanism changes bidding strategy and revenue, and strategy-proofness), **Voting Procedures** (plurality/Borda/instant-runoff/Condorcet — social choice and voting paradoxes), and **Bargaining** (Rubinstein alternating-offers and Zeuthen negotiation — how two parties split the surplus).
:::

::: src
出處 Source：jsurrea, *AIMA Visualizations*, Multiagent（chapter-17-multiagent），開源 MIT，`github.com/jsurrea/aima-visualizations`。此互動章對應 AIMA 4th ed. 第 18 章（Multiagent Decision Making）＝ 3rd ed. §17.5–17.6（賽局論＋機制設計）；表中 § 為 jsurrea 自身的章內編號、非 R&N 節號。Open-source MIT; author's paraphrase. The interactive chapter corresponds to R&N 4th-ed Ch18 = 3rd-ed §17.5–17.6; the § labels are jsurrea's in-chapter numbering, not R&N section numbers.
:::

**動畫互動 · Live Interactive**——下面直接嵌入 Ch17 互動頁，可當場操作（賽局論＋機制設計）；右上角「中」鈕可切換中英：

<figure class="lesson-hero" style="margin-top:14px">
<iframe src="/acrobuster-lessons/aima-viz/chapter-17/" title="AIMA Ch17 互動視覺化 (jsurrea, MIT)" loading="lazy" style="width:100%;height:820px;border:3px solid #182046;border-radius:14px;background:#0A0A0F" allowfullscreen></iframe>
<figcaption>↑ 現場操作：編報酬矩陣看納許均衡、跑反覆囚徒困境比以牙還牙、算 Shapley 值、比英式/Vickrey/VCG 拍賣、玩投票程序與議價。載不出就<a href="/acrobuster-lessons/aima-viz/chapter-17/" target="_blank" rel="noopener">另開新視窗</a>（<a href="/acrobuster-lessons/aima-viz/chapter-17-zh/" target="_blank" rel="noopener">中文版</a>）。此動畫由 <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a>（MIT）建置後內嵌於本站，中文介面為 runtime overlay、非本站作者原創演算法。<span class="en">Interact live: edit a payoff matrix for Nash equilibria, run the iterated Prisoner's Dilemma with Tit-for-Tat, compute the Shapley value, compare English/Vickrey/VCG auctions, play with voting procedures and bargaining. If it doesn't load, <a href="/acrobuster-lessons/aima-viz/chapter-17/" target="_blank" rel="noopener">open in a new tab</a> (<a href="/acrobuster-lessons/aima-viz/chapter-17-zh/" target="_blank" rel="noopener">Chinese</a>). Built from <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a> (MIT), self-hosted; the Chinese UI is a runtime overlay. Not this author's original algorithm work.</span></figcaption>
</figure>

## 練習題與解答 · Exercises & Answers

題目取自開源題庫 **aimacode/aima-exercises（MIT）** 第 17 章（Making Complex Decisions，§17.5–17.6 賽局論／機制設計段）；解答為作者依 AIMA §17.5–17.6 概念推導的原創版本。

**練習 17.18（dominant-strategy ⇒ Nash）— 證明：優勢策略均衡一定是納許均衡，但反之不然。**

> **定義**：策略 sᵢ 對玩家 i 是**優勢策略**，若對手的**每一種**策略組合下 sᵢ 都是 i 的最佳反應；**優勢策略均衡**＝每個玩家都在用優勢策略。**納許均衡**＝一組策略，其中每個玩家的策略對「其他人的（均衡）策略」都是最佳反應（沒人能單方面偏離而變好）。<br>
> **(⇒) 優勢策略均衡是納許均衡**：設 (s₁\*,…,sₙ\*) 是優勢策略均衡。對任一玩家 i，sᵢ\* 對**所有**對手組合都是最佳反應——**特別地**，對「其他人正在用的 s₋ᵢ\*」也是最佳反應。這對每個 i 都成立 → 沒人能單方面偏離而變好 → 恰是納許均衡的定義。∎<br>
> **(⇍) 反之不然——給一個反例**：**協調賽局**（兩人想選同一邊）。報酬矩陣（列 5A10／欄 IKARI，格內 5A10／IKARI）：<br>
> &nbsp;&nbsp;　　　IKARI：左　　IKARI：右<br>
> &nbsp;&nbsp;5A10：左　　(2,2)　　　(0,0)<br>
> &nbsp;&nbsp;5A10：右　　(0,0)　　　(1,1)<br>
> &nbsp;&nbsp;**(左,左)** 是納許均衡（任一方單獨改到「右」會從 2 掉到 0）；**(右,右)** 也是。但**沒有任何玩家有優勢策略**——5A10 的最佳反應**取決於** IKARI 選什麼（IKARI 左→我左、IKARI 右→我右）。所以這些納許均衡**都不是**優勢策略均衡。∎<br>
> 教學點：優勢策略是「**無條件**最好」（對手做什麼都不改我的選擇），比納許強得多；納許只要求「**在對方這樣選的前提下**我不後悔」。多數有趣的賽局（協調、囚徒困境以外）都沒有優勢策略，只能靠納許均衡分析。

**練習 17.23（Dutch auction）— 荷式拍賣：賣方從高價開始、每次降 d 直到有人接受。假設買家都理性，當 d 任意小時，是否「估值最高的人」一定得標？**

> **關鍵觀察：荷式拍賣與「首價密封投標」策略等價**。在荷式裡，你唯一的決定是「在價格降到多少時喊停接受」——這個「預定的接受價」就等於首價密封裡你寫下的那個密封投標；得標者付的也是自己喊停的價（＝自己的出價）。所以兩者的最佳策略與結果**完全相同**。<br>
> **因此：不保證估值最高者得標。** 在首價／荷式裡，理性買家會**壓低出價（shade）**到低於真實估值，壓多少**取決於他對「其他人估值分布」的信念**。<br>
> &nbsp;&nbsp;· 若買家**對稱**（同分布、同風險態度、風險中性），均衡壓價函數是估值的**遞增函數** → 估值最高者出價也最高 → 他得標（此特例成立）。<br>
> &nbsp;&nbsp;· 但若買家**不對稱**（估值分布或信念不同），各自的壓價函數不同。舉例：A 真實估值 100 但相信對手都很弱 → 大膽壓到只出 55；B 真實估值 80 但較保守 → 出 70。荷式降價到 70 時 B 先接受得標——**估值較低的 B 贏了估值較高的 A**。∎<br>
> 教學點：荷式／首價**不是策略防偽**的——因為你付的就是自己的出價，理性必然壓價，而壓價幅度依賴對他人的猜測，於是「出價高低」未必忠實反映「估值高低」。這正是 **Vickrey 第二價格**存在的理由：付第二高價 → 壓價與灌水都害己 → 誠實變優勢策略 → 估值最高者**保證**得標且機制有效率。d 任意小隻讓「荷式＝連續降價」更貼近首價密封的理想情形，**並不會**改變上述策略性壓價的本質。

::: en
Questions from the open-source **aimacode/aima-exercises (MIT)** Ch17 (the §17.5–17.6 game-theory/mechanism-design part); answers are the author's own derivations from AIMA §17.5–17.6. **17.18 (dominant strategy ⇒ Nash).** Definitions: a strategy sᵢ is *dominant* for player i if it is i's best response to *every* combination of opponents' strategies; a *dominant-strategy equilibrium* has every player using a dominant strategy; a *Nash equilibrium* is a profile where each player's strategy is a best response to the others' (equilibrium) strategies (no profitable unilateral deviation). (⇒) In a dominant-strategy equilibrium (s₁\*,…,sₙ\*), each sᵢ\* is a best response to *all* opponent profiles — in particular to the equilibrium profile s₋ᵢ\* the others are playing — so no one can gain by deviating alone = Nash. ∎ (⇍) Counter-example — a coordination game: with payoffs (rows 5A10 / cols IKARI) (left,left)=(2,2), (right,right)=(1,1), off-diagonals (0,0). Both (left,left) and (right,right) are Nash (deviating alone drops 2→0 or 1→0), yet *no player has a dominant strategy* — 5A10's best response *depends on* IKARI's choice. So a Nash equilibrium need not be a dominant-strategy equilibrium. ∎ Lesson: a dominant strategy is *unconditionally* best (regardless of others), far stronger than Nash, which only requires "no regret *given* what the others do"; most interesting games have no dominant strategy and need Nash analysis. **17.23 (Dutch auction).** Key observation: a Dutch auction is *strategically equivalent to a first-price sealed-bid auction* — your only decision is the price at which you'll stop and accept, which equals your sealed first-price bid, and the winner pays that (their own bid). So it does *not* guarantee the highest-value bidder wins: in first-price/Dutch, rational bidders *shade* below their true value by an amount that depends on their belief about others' value distributions. If bidders are *symmetric* (same distribution, risk-neutral), the equilibrium shading is increasing in value, so the highest value bids highest and wins (special case). But if bidders are *asymmetric*, their shading functions differ — e.g. A (true value 100) believes rivals are weak and shades to 55, while B (true value 80) bids 70; the descending price reaches 70 first and B wins, so a *lower*-value bidder beats a higher-value one. ∎ Lesson: Dutch/first-price is not strategy-proof — you pay your own bid, so rational shading is unavoidable and depends on guesses about others, so "who bids highest" need not track "who values most." This is exactly why the Vickrey second-price auction exists: paying the second price makes both shading and inflating self-harming, so honesty becomes dominant and the highest-value bidder is *guaranteed* to win efficiently. Making d arbitrarily small only brings the Dutch auction closer to the continuous first-price ideal; it does *not* remove the strategic shading.
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）Ch17 ex_18（dominant-strategy⇒Nash）/ ex_23（Dutch auction）；解答為作者原創，依 AIMA §17.5–17.6 概念推導。協調賽局反例與「荷式＝首價密封、不對稱下不保證效率」為標準結果。Questions © aima-exercises (MIT); answers authored here.
:::

## 一句話帶走 · Takeaway

多代理決策不是「又一種推理」，而是把決策理論從「**一個人在隨機世界**」推進到「**一群理性代理人在策略互動**」：對手的隨機其實是策略。三件事最該帶走：①**單步賽局＝報酬矩陣**，核心解概念是**納許均衡**（沒人想單方面變節的穩定點）；**優勢策略**（無條件最好）更強，優勢策略均衡一定是納許、反之不然。②**囚徒困境**——雙方的優勢策略都是背叛，落在被帕累托支配的 (背叛,背叛)：**個體理性 ≠ 集體最優**，這是公地悲劇／價格戰的數學核心；重複賽局用「以牙還牙」能讓合作浮現。③**機制設計（反向賽局）**——設計規則讓自私導出好結果：**Vickrey 第二價格拍賣**付第二高價，讓「誠實出真實估值」變優勢策略（策略防偽），VCG 推廣到多物品。這整套賽局＋機制設計，正是今天**廣告競價、多代理 LLM 系統、以及 agent 間誘因對齊（＝對齊問題的經濟學版）**的形式底座——要系統可信，就把規則設計成「誠實與合作是其優勢策略」。

::: en
Multiagent decision-making isn't "another kind of reasoning" — it pushes decision theory from *one person in a stochastic world* to *many rational agents in strategic interaction*: the opponent's randomness is really a strategy. Three things to keep: (1) a single-move game = a payoff matrix, and the core solution concept is the Nash equilibrium (a stable point no one wants to deviate from); a dominant strategy (unconditionally best) is stronger, and a dominant-strategy equilibrium is always Nash but not conversely; (2) the Prisoner's Dilemma — both players' dominant strategy is to defect, landing at the Pareto-dominated (defect, defect): individual rationality ≠ collective optimum, the math core of the tragedy of the commons and price wars, with Tit-for-Tat letting cooperation emerge in repeated games; (3) mechanism design (inverse game theory) — design rules so selfishness yields good outcomes: the Vickrey second-price auction pays the second price, making "bid your true value" dominant (strategy-proof), and VCG generalizes to multiple items. This whole game-theory-plus-mechanism-design machinery is the formal bedrock of today's ad auctions, multiagent LLM systems, and inter-agent incentive alignment (the economics version of the alignment problem) — to make a system trustworthy, design the rules so honesty and cooperation are its dominant strategy.
:::
