---
id: "103"
slug: aima-ch05-adversarial-search
tag: AI/AIMA
title: "AIMA Ch05：對抗搜尋（賽局）——一個遞迴，加一個會跟你作對的對手"
title_en: "AIMA Ch05: Adversarial Search (Games) — One Recursion, Plus an Opponent Who Fights Back"
title_short: AIMA Ch05 對抗搜尋
summary: 我的統整觀點：整個 Ch5 的骨幹只有一個遞迴——minimax（MAX 取大、MIN 取小、交替到底）。其餘每一節都是在鬆綁 minimax 的一個理想假設：樹太大算不完→截斷＋評估函數（改了答案，付出 horizon effect 代價）；α-β 剪枝則是唯一「不改答案、只省算」的優化；動作不確定→插入 CHANCE 節點取期望值（expectiminimax）；看不清對手→在 belief state 上對期望報酬決策。先認得那個遞迴，後面五節就串成「放寬哪個假設」的一條線。
summary_en: "My unifying view: the whole of Ch5 rests on one recursion — minimax (MAX maximises, MIN minimises, alternating to the leaves). Every later section relaxes one of minimax's ideal assumptions: the tree is too big to reach terminals → cutoff + evaluation function (which *changes* the answer and pays for it with the horizon effect); alpha-beta is the only optimisation that *keeps* the answer and merely saves work; actions are nondeterministic → insert CHANCE nodes taking expectations (expectiminimax); you can't see the opponent → decide over expected payoff on a belief state. Recognise the recursion first and the five sections become one line: which assumption did we drop?"
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/103-aima-ch05-adversarial-search.png?v=1" alt="ACROBUSTER AIMA Ch05 圖卡：對抗搜尋＝一個遞迴 minimax（MAX 取大、MIN 取小）＋一個會作對的對手。中央是 minimax 遞迴；四個鬆綁假設的分支：① 樹太大→α-β 剪枝（不改答案只省算，最佳排序下 O(b^(m/2))）＋ 截斷＋評估函數（改答案，付 horizon effect）；② 不確定動作→CHANCE 節點取期望值＝expectiminimax；③ 看不清對手→belief state 上對期望報酬決策。一句話：認得 minimax 這個遞迴,後面全是在放寬它的假設。" />
<figcaption>對抗搜尋＝一個遞迴（minimax：MAX 取大、MIN 取小）加一個會跟你作對的對手；後面每一節都是放寬 minimax 的某個理想假設。<span class="en">Adversarial search = one recursion (minimax: MAX maximises, MIN minimises) plus an opponent who fights back; every later section relaxes one of minimax's ideal assumptions.</span></figcaption>
</figure>

**先把賽局的六個零件擺好（§5.1–5.2）**——一個雙人、回合制、零和、完全資訊的賽局，由 `S₀`（初始狀態）、`PLAYER(s)`（輪到誰）、`ACTIONS(s)`（合法動作）、`RESULT(s,a)`（轉移）、`IS-TERMINAL(s)`（是否結束）、`UTILITY(s,p)`（終端對 p 的效用）六個零件定義。零和＝`UTILITY(s,MAX) = −UTILITY(s,MIN)`，所以只需追一個數：MAX 的效用。

> 我的統整：**整章的骨幹就是一個遞迴 `MINIMAX(n)`**——在 MAX 節點取子節點的最大值、在 MIN 節點取最小值、在終端回傳 `UTILITY`。這個遞迴算出的是「雙方都完美對弈」下的最佳值；MAX 照它走，保證拿到對抗最佳對手時可能的最好結果（這點在「為什麼重要」會證）。**後面五節沒有一個是全新演算法，全是對這個遞迴鬆綁一個假設。**

::: en
**Lay out the six parts of a game (§5.1–5.2).** A two-player, turn-taking, zero-sum, perfect-information game is defined by `S₀` (initial state), `PLAYER(s)` (whose turn), `ACTIONS(s)` (legal moves), `RESULT(s,a)` (transition), `IS-TERMINAL(s)`, and `UTILITY(s,p)` (terminal payoff to p). Zero-sum means `UTILITY(s,MAX) = −UTILITY(s,MIN)`, so one number suffices: MAX's utility. My unifying point: the spine of the whole chapter is one recursion, `MINIMAX(n)` — take the max over children at a MAX node, the min at a MIN node, return `UTILITY` at a terminal. It yields the optimal value *assuming both sides play perfectly*; following it guarantees MAX the best achievable result against an optimal opponent (proved below). None of the five later sections is a brand-new algorithm — each relaxes one assumption of this recursion.
:::

::: src
出處 Source：Russell & Norvig, *AIMA* 3rd ed., §5.1–5.2（game formulation、minimax），作者改寫重述與統整。「一個遞迴＋鬆綁假設」為作者論述軸。Paraphrased/synthesised from R&N AIMA 3rd ed. §5.1–5.2; the "one recursion, relax assumptions" axis is the author's framing.
:::

---

**minimax 的四個理想假設，與鬆綁它們的五節**——`MINIMAX` 要能直接用，暗含四個假設；Ch5 的其餘內容就是逐一鬆綁：

| minimax 假設 | 哪裡會破 | 鬆綁後的方法 | 代價 / 性質 |
|---|---|---|---|
| ① 對手會完美對弈 | 對手其實會犯錯 | 仍用 minimax（它是最壞情況下的保證） | 保守但安全（§5.2，見下方 ex 5.7） |
| ② 算得到終端 | 樹指數爆炸（西洋棋 b≈35, m≈80） | **深度截斷 + 評估函數 EVAL**（§5.4） | **改變答案**；引入 horizon effect |
| ②′ 想省算但不改答案 | 很多分支其實不影響決策 | **α-β 剪枝**（§5.3） | 最佳排序下 O(b^(m/2))，**答案不變** |
| ③ 動作是確定的 | 擲骰、翻牌等隨機事件 | **CHANCE 節點取期望值＝expectiminimax**（§5.5） | 多一層機率加權平均 |
| ④ 完全可觀察 | 看不到對手的牌 | **belief state 上對期望報酬決策**（§5.6） | 決策可能與完全資訊下不同 |

> 我的統整：注意 α-β（§5.3）和截斷（§5.4）是**不同性質**的兩件事,常被初學者混為一談——**α-β 保證給出與完整 minimax 一模一樣的走步,只是不去展開那些「已經不可能改變決策」的分支**(β ≤ α 就剪);**截斷則是真的放棄算到底、用啟發式 EVAL 猜一個值,會改變答案**。一個是無損優化,一個是有損近似。

::: en
**Minimax's four ideal assumptions, and the five sections that relax them.** To run `MINIMAX` directly you implicitly assume: ① the opponent plays perfectly, ② you can search to terminals, ③ actions are deterministic, ④ the world is fully observable. The rest of Ch5 drops these one at a time: against a fallible opponent, minimax is still the worst-case *guarantee* (§5.2); when the tree explodes (chess b≈35, m≈80) you **cut off at a depth and call a heuristic EVAL** (§5.4), which *changes* the answer and admits the horizon effect; **alpha-beta** (§5.3) is the one lossless optimisation — it returns *exactly* minimax's move, just skipping branches that provably can't change the decision (prune when β ≤ α); nondeterminism adds **CHANCE nodes and expectiminimax** (§5.5); partial observability pushes the decision onto a **belief state** (§5.6). The key distinction beginners blur: alpha-beta is lossless (same move, O(b^(m/2)) with best ordering); cutoff+EVAL is a lossy approximation (different move).
:::

::: src
出處 Source：AIMA 3rd ed. §5.2（minimax）、§5.3（α-β pruning）、§5.4（imperfect real-time decisions / evaluation functions / cutoff）、§5.5（stochastic games / expectiminimax）、§5.6（partially observable games），作者改寫重述；「四個假設」對照表為作者統整。Paraphrased from R&N §5.2–5.6; the four-assumptions table is the author's synthesis.
:::

---

**§5.4 的兩個陷阱：評估函數與 horizon effect**——截斷後我們用 `EVAL(s)` 估計非終端局面的好壞（如西洋棋的「子力加權和」）。兩個常被考的陷阱：(1) **EVAL 要和真實勝率單調相關**，否則截斷搜尋會系統性選錯；(2) **horizon effect（視界效應）**——一個被迫的壞結果恰好落在截斷深度之外時，演算法看不見它，反而會走一些「拖延」的步把壞事推到視界外，局面卻持續惡化。緩解法：**quiescence search（靜止搜尋，局面不穩時越過截斷繼續搜）**、**singular extensions（延伸被迫序列）**。

::: en
**Two traps in §5.4: the evaluation function and the horizon effect.** After cutting off, `EVAL(s)` estimates how good a non-terminal position is (e.g. a weighted material sum in chess). Two commonly examined traps: (1) EVAL must be *monotonically related to true win probability*, else depth-limited search systematically mis-chooses; (2) the **horizon effect** — when a forced bad outcome sits just past the cutoff, the search can't see it and will even make *delaying* moves that push it beyond the horizon while the position worsens. Mitigations: **quiescence search** (search past the cutoff while the position is volatile) and **singular extensions** (extend forced lines).
:::

::: src
出處 Source：AIMA 3rd ed. §5.4.1–5.4.2，作者改寫重述。Paraphrased from R&N §5.4.1–5.4.2.
:::

## 為什麼重要 · Why it matters

Ch5 是「單人搜尋（Ch3–4）→ 有對手的搜尋」的轉折，也是 §5.7（複雜度）與日後 MDP/賽局論的前奏。它的判斷鏈很統一：**先認出 minimax 這個遞迴，再問「這題破了哪個假設」。**

**選方法（PREP 論述結構）**

> **Point（論點）**：拿到一個對抗問題，第一個該問的不是「用 minimax 還是 MCTS」，而是「**minimax 的哪個假設在這裡站不住？**」
>
> **Reason（理由）**：因為 §5.3–5.6 全是沿這些假設的失效線鋪開的——算不到底就截斷＋EVAL、想無損省算就 α-β、有隨機事件就 expectiminimax、看不清狀態就 belief state。先定位破掉的假設，方法自己浮出來。
>
> **Example（例證）**：西洋棋/西洋跳棋（確定、完全資訊、但 b^m 爆炸）→ **α-β ＋ 截斷 EVAL ＋ quiescence**；雙陸棋（擲骰）→ **expectiminimax**；撲克/橋牌（看不到對手手牌）→ **belief-state 上的期望報酬**；分支因子巨大、EVAL 難寫的圍棋 → 放棄精確 minimax，改走**取樣式的 MCTS**（用 UCB1 平衡探索與利用，模擬 + 反向傳播）。
>
> **Point（結論）**：把「選演算法」換成「**先問哪個假設破了**」，Ch5 的五節就從一張要背的清單，變成一條可以推導的分線。

> **為什麼 minimax 對「會犯錯的對手」仍然值得用**：minimax 算的是最壞情況的保證——假設對手完美。若對手其實更差，MAX 的真實結果只會**不低於** minimax 值（ex 5.7 會證）。代價是它**保守**：它不會去賭對手犯特定錯誤，所以面對一個「可被套路」的弱對手，一個非 minimax 的剝削式策略有時能拿到更高分（但失去最壞情況保證）。這正是「保證 vs 剝削」的經典取捨。

::: en
Ch5 is the turn from single-agent search (Ch3–4) to search *with an opponent*, and a prelude to §5.7 (complexity) and later game theory / MDPs. **P-R-E-P:** **Point** — the first question isn't "minimax or MCTS" but "**which minimax assumption fails here?**" **Reason** — §5.3–5.6 are laid out exactly along those failure lines. **Example** — chess/checkers (deterministic, perfect info, but b^m explodes) → α-β + cutoff EVAL + quiescence; backgammon (dice) → expectiminimax; poker/bridge (hidden hand) → expected payoff over a belief state; Go (huge branching, hard EVAL) → abandon exact minimax for sampling-based MCTS (UCB1 balances exploration/exploitation, simulate + back-propagate). **Point** — replacing "pick an algorithm" with "ask which assumption broke" turns five sections into one derivable line. Why minimax is still worth using against a *fallible* opponent: it is a worst-case guarantee (it assumes optimal play), so MAX's real result is never *worse* than the minimax value (ex 5.7). The cost is that it is conservative — it won't gamble on specific opponent mistakes, so against an exploitable weak opponent a non-minimax exploitative strategy can sometimes score higher (at the loss of the worst-case guarantee). That is the classic guarantee-vs-exploitation trade-off.
:::

::: src
出處 Source：AIMA 3rd ed. §5.2–5.7 及作者觀點整合（「先問哪個假設破了」選型軸、「保證 vs 剝削」取捨為作者論述）。Author's synthesis based on R&N §5.2–5.7.
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

**jsurrea AIMA Visualizations — Adversarial Search**（MIT）用五個互動模組覆蓋 §5.1–5.7，正好對應上面「一個遞迴 + 鬆綁假設」的分線：

| § | 模組 | 核心互動 | 學習點 |
|---|---|---|---|
| 5.1 | **Game Theory（賽局理論）** | 點井字遊戲樹節點看 MAX(方)/MIN(圓)、切換零和／非零和 | 六零件定義與「零和＝只追一個數」 |
| 5.2 | **Minimax** | 逐步播放後序遍歷、看回傳值由葉往根回填 | minimax 遞迴怎麼「由下而上」定值 |
| 5.3 | **Alpha-Beta** | 同一棵樹看 α/β 邊界與被剪的分支（✕） | β≤α 剪枝為何**不改**最終走步 |
| 5.2–5.4 | **MCTS** | 選擇→擴展→模擬→反向傳播四階段配色 | UCB1 取樣如何替代精確 minimax |
| 5.5 | **Stochastic（expectiminimax）** | 拖骰子機率滑桿，看 CHANCE 節點的期望值自動更新 | 機率加權平均怎麼插進 min/max 之間 |
| 5.6 | **Partially Observable** | 拖 P(Ace) 看 belief state，切換完全／不完全資訊比較最佳決策 | 隱藏資訊如何改變最佳動作 |
| 5.7 | **Limitations** | 拖截斷深度，看 💣（視界外壞結果）沉到截斷線下消失 | 親眼看見 horizon effect |

::: en
The jsurrea AIMA Visualizations adversarial-search module (MIT) covers §5.1–5.7 with five interactive panels matching the "one recursion + relaxed assumptions" line above: **Game Theory** (click tic-tac-toe tree nodes, MAX=square / MIN=circle, toggle zero-sum vs non-zero-sum), **Minimax** (step through the post-order traversal, watch values back up from leaves to root), **Alpha-Beta** (same tree with α/β bounds and pruned branches marked ✕ — see why β≤α pruning never changes the move), **MCTS** (selection → expansion → simulation → back-propagation, colour-coded), **Stochastic / expectiminimax** (drag the die-probability slider and watch CHANCE-node expectations update), **Partially Observable** (drag P(Ace) to see the belief state; toggle perfect vs imperfect info to compare the optimal decision), and **Limitations** (drag the cutoff depth and watch the 💣 horizon-threat node sink below the cutoff line — the horizon effect, visible).
:::

::: src
出處 Source：jsurrea, *AIMA Visualizations*, Adversarial Search and Games，開源 MIT，`github.com/jsurrea/aima-visualizations`（2026-12-08 閱覽），作者觀點重述。本站依 AIMA 3rd ed. 章序將其呈現為「第 5 章 對抗搜尋」(jsurrea 以 4th ed. 編為第 6 章,內容相同)。Open-source MIT project; author's paraphrase. Presented here as 3rd-ed Chapter 5 (jsurrea numbers it ch6 under 4th-ed ordering; same content).
:::

**動畫互動 · Live Interactive**——下面直接嵌入 Ch05 互動頁,可當場操作(§5.1–5.7);右上角「中」鈕可切換中英:

<figure class="lesson-hero" style="margin-top:14px">
<iframe src="/acrobuster-lessons/aima-viz/chapter-05/" title="AIMA Ch05 互動視覺化 (jsurrea, MIT)" loading="lazy" style="width:100%;height:820px;border:3px solid #182046;border-radius:14px;background:#0A0A0F" allowfullscreen></iframe>
<figcaption>↑ 現場操作：逐步看 minimax 由葉回填、比較 α-β 剪掉哪些分支、跑 MCTS 四階段、拖骰子機率看 expectiminimax、切換完全／不完全資訊、拖截斷深度親眼看 horizon effect。載不出就<a href="/acrobuster-lessons/aima-viz/chapter-05/" target="_blank" rel="noopener">另開新視窗</a>（<a href="/acrobuster-lessons/aima-viz/chapter-05-zh/" target="_blank" rel="noopener">中文版</a>）。此動畫由 <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a>（MIT）建置後內嵌於本站，中文介面為本站依原始碼重建、非 overlay，非本站作者原創演算法。<span class="en">Interact live: step minimax backing up from leaves, see which branches alpha-beta prunes, run MCTS's four phases, drag die probability for expectiminimax, toggle perfect/imperfect info, and drag the cutoff depth to watch the horizon effect. If it doesn't load, <a href="/acrobuster-lessons/aima-viz/chapter-05/" target="_blank" rel="noopener">open in a new tab</a> (<a href="/acrobuster-lessons/aima-viz/chapter-05-zh/" target="_blank" rel="noopener">Chinese</a>). Built from <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a> (MIT), self-hosted here; the Chinese UI is a source-level rebuild (not an overlay). Not this author's original algorithm work.</span></figcaption>
</figure>

## 練習題與解答 · Exercises & Answers

題目取自開源題庫 **aimacode/aima-exercises（MIT）** 3rd-ed Ch5（`5-Adversarial-Search`；4th ed. 編為 Ch6，內容相同）。**出處分級**：練習 5.1 / 5.7 題庫有官方作者解 authorsanswer，本卡解已比對、與官方一致（5.1 神諭塌縮成單人搜尋＋負效用成本、5.7 次佳 MIN 歸納＋可剝削陷阱）；5.9 題庫**僅有社群解、無官方作者解**，本卡解為作者推導。

**練習 5.1 — 若有一個神諭 `OM(s)` 能正確預測對手在任一狀態的走步，如何把賽局化成（單人）搜尋問題？求最佳走步的演算法？** 〔✅ 官方作者解 authorsanswer，已比對一致〕

> **化簡**：有了神諭，MIN 的回應不再是「對手的選擇」，而是一個**確定的函數**。因此可以把「MAX 走一步 → 神諭回覆 MIN 的回應」**合併成單一的複合動作**，整棵賽局樹塌縮成只剩 MAX 做決策的**確定性單人搜尋樹**。<br>
> **形式化**：狀態＝輪到 MAX 的局面；每個複合動作 `a` 的後繼 ＝ `RESULT(RESULT(s, a), OM(RESULT(s,a)))`；在終端用 `UTILITY(s, MAX)` 當（負）路徑成本。<br>
> **演算法**：在這棵塌縮樹上做任何最優搜尋即可——因為沒有對手的 min 層，`MINIMAX` 退化成**純粹的 max 搜尋**（等價於在成本＝−UTILITY 的樹上找最大效用路徑，可用 DFS/UCS/A\*）。最佳走步 ＝ 使 MAX 終端效用最大的那條路徑上的**第一個動作**。<br>
> 教學點：這題點出「對抗」的本質就是那個 min 層；一旦對手行為可預測，對抗搜尋立刻回落成 Ch3 的單人搜尋。

**練習 5.7 — 證明：對任意賽局樹，MAX 用 minimax 對抗「次佳的 MIN」所得效用，永遠不低於對抗「最佳的 MIN」。並問：能否造一棵樹，使 MAX 改用「次佳策略」對抗次佳 MIN 時拿得更高？** 〔✅ 官方作者解 authorsanswer，已比對一致〕

> **證明（對樹高歸納）**：令 `v(n)` 為 minimax 回傳值。在任一 MIN 節點，最佳 MIN 回傳**子節點的最小值** `min_c v(c)`;次佳 MIN 回傳某個子節點值 `v(c')`，依定義 `v(c') ≥ min_c v(c)`。基底：葉節點兩者相同。歸納：假設各子樹成立,則 MAX 節點取 max、MIN 節點被對手「放水」只會回傳**不小於** minimax 值的數,而 max 對單調不減的輸入也單調不減 → 整棵樹回填到根的實際結果 `≥ v(root)`。故 MAX 對次佳 MIN 的所得 **≥** 對最佳 MIN 的所得。∎<br>
> **能否更好？能。** minimax 是**最壞情況保證**,它不假設對手會犯哪個特定錯。若 MIN 有可被套路的固定弱點,一個**剝削式(非 minimax)策略**可專挑那條會引 MIN 犯錯的線,拿到比 minimax 更高的分。<br>
> 小例：根 MAX 有兩手 L、R。L 之下 MIN 無論如何都把 MAX 壓到 +2(minimax 會選它,保證 +2)。R 之下,**若 MIN 完美**會把 MAX 壓到 +1,但這個特定的次佳 MIN 總是選到讓 MAX 得 +5 的那一邊。對這個 MIN,改選 R(非 minimax,因為 minimax 嫌 R 的保證只有 +1)反而拿到 +5 > +2。<br>
> 教學點：這就是「保證 vs 剝削」——minimax 給你地板,剝削式策略賭對手犯錯去搶天花板,代價是丟掉地板。

**練習 5.9 — 井字遊戲的基本概念（局面計數、minimax 選步、α-β 剪枝）。** 〔社群解 community；本卡解為作者推導〕

> **(1) 局面/對局數**：忽略提前獲勝,第一手 9 種、第二手 8 種…上界 `9! = 362,880` 條走步序列;計入提前獲勝與對稱,實際**合法對局約 255,168 局**,不重複**局面約 5,478 個**。<br>
> **(2)–(3) 深度 2 的樹 + EVAL**：由對稱,第一手只有 **3 類不同走法**(角、邊、中心);對每個深度-2 局面套 `Eval(s) = 3X₂(s) + X₁(s) − (3O₂(s) + O₁(s))`(X₂＝恰兩個 X 且無 O 的線數,餘類推)。<br>
> **(4) minimax 回填選步**：把深度-2 的 EVAL 當葉值,MIN(O)層取最小、MAX(X)層取最大回填到根;**開在中心**的分支回填值最高(中心參與 4 條線,`X₁` 貢獻最大),故 minimax 的最佳開局＝**中心**。<br>
> **(5) α-β 剪枝**：在**最佳排序**下(先展開看起來最好的子節點),MAX 在算完第一個子節點得到 α 下界後,任一 MIN 子節點只要出現 ≤ α 的值就可立刻剪掉其餘兄弟(β≤α);此樹深度-2 約可剪掉**一半以上**的葉評估,且**回填到根的最佳走步與不剪時完全相同**——這正是 α-β 的無損性質。<br>
> 教學點:本題把 §5.3(α-β)和 §5.4(EVAL)擺在同一棵小樹上,最能看清「剪枝不改答案、EVAL 才改答案」。

::: en
Questions from the open-source **aimacode/aima-exercises (MIT)** Ch5; answers are the author's own derivations from AIMA 3rd ed. §5.2–5.4. **5.1 — Oracle `OM(s)`:** with the oracle, MIN's reply is a *deterministic function*, so compose "MAX moves → oracle gives MIN's reply" into a single compound action; the tree collapses to a deterministic single-agent search over MAX decisions only. States = positions where it's MAX's turn; successor of compound action a = `RESULT(RESULT(s,a), OM(RESULT(s,a)))`; use any optimal search (minimax degenerates to pure max search, equivalently a max-utility path with cost = −UTILITY, solvable by DFS/UCS/A*). Optimal move = the first action on the max-utility path. Lesson: the "adversarial" part *is* the min layer; make the opponent predictable and adversarial search falls back to Chapter-3 single-agent search. **5.7 — Minimax vs a suboptimal MIN:** by induction on tree height, an optimal MIN returns `min_c v(c)` while a suboptimal MIN returns some `v(c') ≥ min_c v(c)`; since max is monotone non-decreasing in its inputs, the value backed up to the root under suboptimal MIN is `≥ v(root)` — so MAX never does *worse*. Can MAX do *better* with a suboptimal strategy? Yes: minimax is a worst-case guarantee that refuses to bet on specific mistakes, so against an exploitable MIN an exploitative (non-minimax) strategy can steer into the line where MIN errs and score higher — at the cost of the worst-case floor. (Small tree: L guarantees +2 via minimax; R's minimax value is only +1 so minimax avoids it, but *this particular* suboptimal MIN always lets MAX get +5 on R, so choosing R beats +2.) Guarantee vs exploitation: minimax gives the floor; exploitation chases the ceiling and drops the floor. **5.9 — Tic-tac-toe:** (1) ignoring early wins, ≤ `9! = 362,880` move sequences; with early wins and symmetry, ~255,168 legal games and ~5,478 distinct positions. (2)–(3) by symmetry only **3 distinct first moves** (corner/edge/centre); apply `Eval(s)=3X₂+X₁−(3O₂+O₁)` at depth 2. (4) backing those EVALs up (MIN minimises, MAX maximises), the **centre** opening backs up highest (centre sits on 4 lines), so minimax opens in the centre. (5) under optimal ordering, alpha-beta prunes a MIN sibling once a value ≤ α appears (β≤α), cutting more than half the depth-2 leaf evaluations **while returning exactly the same move** — alpha-beta's lossless property. This exercise puts §5.3 (α-β) and §5.4 (EVAL) on one small tree, making "pruning doesn't change the answer; EVAL does" vivid.
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）3rd-ed Ch5（`5-Adversarial-Search`）ex_1 / ex_7 / ex_9（2026-12-28 核對官方解狀態）。**ex_1 / ex_7 題庫有官方作者解 authorsanswer，本卡解已比對、與官方一致**：5.1 官方以 P(s) 把對手走步編譯掉、後繼 Result′(s,a)=P(Result(s,a))、終端成本 M−Utility（同本卡「神諭塌縮成單人 max 搜尋＋負效用成本」）；5.7 官方亦以「次佳 MIN 回傳值 ≥ 最佳 → 向根歸納」證之，並同舉「可預測的次佳＝設陷阱剝削」反例。**ex_9 僅社群解、無官方**，本卡解為作者推導；對局數 255,168 / 局面 5,478 為井字遊戲標準結果。Questions © aima-exercises (MIT); ex_1/7 match the authors' official solutions, ex_9 community-only (author-derived).
:::

## 🔬 深構：α-β 剪枝手走一遍 + expectiminimax 數值 + 萌蝦對弈 · Deep Dive

> 資格考對抗搜尋最常考的，就是「給你一棵賽局樹，**手跑 minimax、標出 α-β 剪掉哪些分支、說出根的走步**」。這一節把它在一棵樹上走到底（含畫樹），再加 expectiminimax 的期望值手算與萌蝦對弈，最後兩題原創白話題解。以下樹、數值、題目**全為作者原創演練**，只借 R&N §5.2–5.5 的標準演算法。

### A. α-β 剪枝，手走一遍（這棵樹背下來）

根是 **MAX**，三個 **MIN** 子節點 A/B/C，每個 MIN 下三片葉。左到右掃，維護 `α`（MAX 已確保的下界）、`β`（MIN 已確保的上界），**當 β ≤ α 就剪掉該節點剩下的兄弟**。

<figure style="margin:14px 0">
<svg viewBox="0 0 720 360" width="100%" role="img" aria-label="α-β 剪枝賽局樹。根 MAX 回傳 3,選最左子節點 A。MIN 節點 A 三片葉 3 12 8,取最小 3。MIN 節點 B 第一片葉 2,因為 2 小於等於根已確保的 α 等於 3,剪掉 B 剩下的兩片葉 4 和 6,B 回傳 2。MIN 節點 C 三片葉 14 5 2,取最小 2。根取三者最大 max 3 2 2 等於 3,走步選 A。α-β 剪掉 B 的 4 和 6 共兩片葉,且根的走步與不剪時完全相同。">
<rect x="0" y="0" width="720" height="360" rx="14" fill="#0F1535"/>
<text x="360" y="24" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="13.5" font-weight="700">α-β 剪枝：根走步＝A（值 3），剪掉 B 的 4、6</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="12">
<!-- edges root->MIN -->
<line x1="360" y1="66" x2="120" y2="120" stroke="#6b76a8" stroke-width="2"/>
<line x1="360" y1="66" x2="360" y2="120" stroke="#34C759" stroke-width="2.6"/>
<line x1="360" y1="66" x2="610" y2="120" stroke="#6b76a8" stroke-width="2"/>
<!-- root MAX -->
<rect x="336" y="44" width="48" height="26" rx="5" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="360" y="62" text-anchor="middle" fill="#34C759" font-weight="700">▲3</text>
<text x="408" y="52" fill="#9fd9b0" font-size="10">MAX＝max(3,2,2)=3 → 選 A</text>
<!-- MIN A -->
<rect x="96" y="120" width="48" height="26" rx="5" fill="#101c3a" stroke="#4FC3F7"/>
<text x="120" y="138" text-anchor="middle" fill="#4FC3F7" font-weight="700">▽3</text>
<!-- MIN B -->
<rect x="336" y="120" width="48" height="26" rx="5" fill="#101c3a" stroke="#4FC3F7"/>
<text x="360" y="138" text-anchor="middle" fill="#4FC3F7" font-weight="700">▽2</text>
<!-- MIN C -->
<rect x="586" y="120" width="48" height="26" rx="5" fill="#101c3a" stroke="#4FC3F7"/>
<text x="610" y="138" text-anchor="middle" fill="#4FC3F7" font-weight="700">▽2</text>
<!-- leaves A -->
<g>
<line x1="120" y1="146" x2="55" y2="250" stroke="#6b76a8" stroke-width="1.6"/>
<line x1="120" y1="146" x2="120" y2="250" stroke="#6b76a8" stroke-width="1.6"/>
<line x1="120" y1="146" x2="185" y2="250" stroke="#6b76a8" stroke-width="1.6"/>
<rect x="38" y="250" width="34" height="26" rx="4" fill="#0c1430" stroke="#415089"/><text x="55" y="268" text-anchor="middle" fill="#c9d2f0">3</text>
<rect x="103" y="250" width="34" height="26" rx="4" fill="#0c1430" stroke="#415089"/><text x="120" y="268" text-anchor="middle" fill="#8892b0">12</text>
<rect x="168" y="250" width="34" height="26" rx="4" fill="#0c1430" stroke="#415089"/><text x="185" y="268" text-anchor="middle" fill="#8892b0">8</text>
</g>
<!-- leaves B: first kept, 4 & 6 pruned -->
<g>
<line x1="360" y1="146" x2="300" y2="250" stroke="#6b76a8" stroke-width="1.6"/>
<line x1="360" y1="146" x2="365" y2="250" stroke="#e05a4f" stroke-width="1.6" stroke-dasharray="4 3"/>
<line x1="360" y1="146" x2="430" y2="250" stroke="#e05a4f" stroke-width="1.6" stroke-dasharray="4 3"/>
<rect x="283" y="250" width="34" height="26" rx="4" fill="#0c1430" stroke="#415089"/><text x="300" y="268" text-anchor="middle" fill="#c9d2f0">2</text>
<rect x="348" y="250" width="34" height="26" rx="4" fill="#1a0f14" stroke="#e05a4f"/><text x="365" y="268" text-anchor="middle" fill="#e05a4f">4 ✕</text>
<rect x="413" y="250" width="34" height="26" rx="4" fill="#1a0f14" stroke="#e05a4f"/><text x="430" y="268" text-anchor="middle" fill="#e05a4f">6 ✕</text>
<text x="365" y="296" text-anchor="middle" fill="#e05a4f" font-size="9.5">β=2 ≤ α=3 → 剪</text>
</g>
<!-- leaves C -->
<g>
<line x1="610" y1="146" x2="545" y2="250" stroke="#6b76a8" stroke-width="1.6"/>
<line x1="610" y1="146" x2="610" y2="250" stroke="#6b76a8" stroke-width="1.6"/>
<line x1="610" y1="146" x2="675" y2="250" stroke="#6b76a8" stroke-width="1.6"/>
<rect x="528" y="250" width="34" height="26" rx="4" fill="#0c1430" stroke="#415089"/><text x="545" y="268" text-anchor="middle" fill="#8892b0">14</text>
<rect x="593" y="250" width="34" height="26" rx="4" fill="#0c1430" stroke="#415089"/><text x="610" y="268" text-anchor="middle" fill="#8892b0">5</text>
<rect x="658" y="250" width="34" height="26" rx="4" fill="#0c1430" stroke="#415089"/><text x="675" y="268" text-anchor="middle" fill="#c9d2f0">2</text>
</g>
<text x="360" y="332" text-anchor="middle" fill="#9fd9b0" font-size="10.5">虛線紅 ✕＝被 α-β 剪掉（2 片葉未評估）；根走步與不剪時一模一樣＝無損</text>
</g>
</svg>
<figcaption style="font-size:12px;color:#8892b0;margin-top:4px">同一棵樹：minimax 回填得根值 3、走步 A；α-β 在 B 第一片葉（2）就因 β≤α 剪掉 4、6 兩片——省算但答案不變。</figcaption>
</figure>

**逐步**：① A 是 MIN，葉 3/12/8 取最小 → **A=3**；回根，MAX 下界 **α=3**。② B 是 MIN（α=3）：第一葉 **2**，此時 β=2 ≤ α=3 → **剩下的 4、6 直接剪掉**（它們再小也救不了 B，B 已 ≤2 <3，MAX 不會選 B）→ **B=2**。③ C 是 MIN（α=3）：14→5→2，取最小 **C=2**。④ 根 MAX＝max(3,2,2)=**3**，**走 A**。**關鍵**：剪掉的 4、6 從沒被看，但根的走步跟「全展開的 minimax」一字不差——這就是 α-β **無損**（lossless）的意思，和「截斷＋EVAL（會改答案）」完全不同性質。

### B. 不確定動作：expectiminimax 的期望值怎麼插進來

動作有隨機性（擲骰、翻牌）時，在 MAX/MIN 之間插一層 **CHANCE 節點**，回傳**子節點的機率加權平均**。例：萌蝦在 MAX 要選——
- 動作「穩健備料」：**確定** +4。
- 動作「賭新餌場」：CHANCE → 60% 得 +10、40% 得 −2 → 期望值 `0.6×10 + 0.4×(−2) = 6 − 0.8 = **5.2**`。

MAX 取 `max(4, 5.2) = 5.2` → **選「賭新餌場」**。教學點：expectiminimax 只是把「對手取 min」換成「老天取期望」；注意它對評估函數的**尺度敏感**（minimax 只看大小次序，但期望值會因 EVAL 數值放大縮小而改變選擇）。

### C. 🦞 萌蝦家族對弈：搶同一攤位

萌蝦（MAX）和對手蝦（MIN）輪流出手搶市場黃金攤位，終局分＝萌蝦的攤位價值。把上面那棵樹讀成牠們的對局：萌蝦先選三條開局線 A/B/C，對手蝦**總是回**讓萌蝦最低分的那一手（MIN）。於是萌蝦該選「對手壓到最低後仍最高」的 A（保證 +3），而不是看起來有 +14 誘惑的 C——因為理性對手會把 C 壓到 +2。**α-β 的體感**：萌蝦算到 B 第一手只值 +2、已經輸給 A 的 +3，就不必再算 B 的其他手——**人腦下棋的「這步已經不如剛才那步，不用再想下去」正是 α-β。**

### D. 白話題目與題解（原創）

**題 1（白話）**：課本說 α-β 最佳排序下複雜度是 `O(b^{m/2})`。給分支數 `b=4`、深度 `m=4`，**無剪枝**要評估幾片葉？**最佳排序 α-β** 大約幾片？這說明了什麼？

> **解**：無剪枝 = `b^m = 4⁴ = 256` 片。最佳排序 α-β ≈ `b^{⌈m/2⌉} + b^{⌊m/2⌋} − 1 = 4² + 4² − 1 = 31` 片。**意義**：α-β 在最佳排序下把有效分支因子從 `b` 壓到 `√b`，等於**同樣算力能多看一倍深度**（`m/2` 變成「免費的兩倍」）——所以實戰棋力高度依賴**好的走步排序**（先試看起來最好的手），排序越好、剪得越多。

**題 2（白話 · expectiminimax）**：萌蝦擲一顆公正骰子。動作 X：擲骰，點數 ≤ 4（機率 4/6）得 +6，否則（2/6）得 −3；動作 Y：不擲、穩得 +2。用 expectiminimax 算 X 的期望值並決定選哪個。

> **解**：`EV(X) = (4/6)×6 + (2/6)×(−3) = 4 − 1 = 3`。`max(EV(X)=3, Y=2) = 3` → **選 X**。教學點：CHANCE 節點就是這個加權平均；若把 Y 的穩賺改成 +4，則 `max(3,4)=4` → 改選 Y——**隨機動作值不值得賭，完全看期望值 vs 穩健值的大小**，這也是為什麼 expectiminimax 對 EVAL 的實際數值（非僅次序）敏感。

::: en
**Deep dive.** The exam's favorite adversarial task: *hand-run minimax on a game tree, mark what α-β prunes, state the root move.*
**(A) α-β by hand** on a MAX-root tree with three MIN children (leaves 3/12/8, 2/4/6, 14/5/2): A=3 sets α=3; at B the first leaf 2 gives β=2 ≤ α=3, so **leaves 4 and 6 are pruned**; C=2; root = max(3,2,2)=**3, move A**. The pruned leaves are never seen, yet the move is identical to full minimax — α-β is *lossless* (unlike cutoff+EVAL, which changes the answer).
**(B) Expectiminimax**: insert a CHANCE node returning a probability-weighted average. "Safe prep" = sure +4; "gamble" = 60%·(+10)+40%·(−2)=**5.2**; MAX picks 5.2 → gamble. Note expectiminimax is sensitive to EVAL's *scale*, not just ordering.
**(C) Crayfish duel** reads the same tree as MAX (crayfish) vs MIN (rival) fighting for a stall: pick A (guaranteed +3) over the tempting +14 in C (a rational rival crushes C to +2); α-β is the human "this move is already worse than the last one, stop analyzing it" intuition.
**(D) Two original problems:** (1) with b=4, m=4, no pruning = b^m = 256 leaves; best-ordered α-β ≈ b^⌈m/2⌉ + b^⌊m/2⌋ − 1 = 31 — α-β cuts the effective branching factor from b to √b, i.e. *double the depth for free*, so move ordering is everything. (2) Expectiminimax: EV(X)=(4/6)(6)+(2/6)(−3)=3 > Y=2 → choose X; raise Y to +4 and you'd switch — whether a stochastic action is worth it is purely EV vs the sure value.
:::

::: src
出處 Source：A–D 全為作者（5A10）原創教學演練；α-β 剪枝、expectiminimax、`O(b^{m/2})` 最佳情況複雜度為 R&N 3rd ed. §5.3 / §5.5 的標準結果，本節以原創賽局樹、數值與萌蝦對局重述。無真題、無第三方受版權內容。Author-original walkthroughs; α-β pruning, expectiminimax, and the `O(b^{m/2})` best-case bound are standard R&N §5.3/§5.5 results, restated via an original tree, numbers, and crayfish duel. No past-exam items, no third-party copyrighted content.
:::

## 📝 考古題對齊練習 · Past-Exam-Aligned Practice

> **這是原創改寫練習題。** 核心考點對齊 NYCU AI 博士班資格考歷屆**概念**（真題不公開、此處**非真題重現**）；題目與參考解為本站原創，用來自我檢核同一觀念是否掌握。點開〔參考解〕對答案。

**練習 1 · α-β 剪枝逐步〔medium〕** MAX 為根，三個 MIN 子節點 A、B、C，各有三片葉（由左至右）：A=[5, 2, 7]、B=[3, 8, 6]、C=[1, 4, 9]。由左到右做 α-β，問：根值、最佳走步、被剪掉哪些葉？

<details><summary>參考解</summary>

展開 A：葉 5→2→7，MIN(A)=2，根 α=2。展開 B：葉 3（>α 續）、8、6，MIN(B)=3，根 α=3。展開 C：第一片葉=1，此時 C 的上界 \(\le 1 \le \alpha=3\) → **α-cutoff，剪掉 C 的後兩片葉 4、9**。根值 \(=\max(2,3,1)=3\)，**最佳走步 B**。教學點：剪枝發生在「某 MIN 子節點已不可能超過目前 α」時。
</details>

**練習 2 · 極大極小〔medium〕** MAX 根 → 三個 MIN 子節點，葉為 A=[6, 4, 8]、B=[7, 3, 5]、C=[9, 2, 10]。求根值與最佳走步（純 minimax，不剪枝）。

<details><summary>參考解</summary>

MIN(A)=4、MIN(B)=3、MIN(C)=2 → 根 \(=\max(4,3,2)=4\)，**走 A**。對照練習 1：同樣的樹若排序夠好，α-β 會少看很多葉。
</details>

**練習 3 · 移動排序與剪枝效率〔hard〕** 分枝因子 \(b=3\)、深度 \(d=2\)（共 9 片葉）。問：α-β 在**最佳排序**下最少看幾片葉？最差排序呢？

<details><summary>參考解</summary>

最佳排序下 α-β 看 \(b^{\lceil d/2\rceil}+b^{\lfloor d/2\rfloor}-1 = 3^1+3^1-1 = 5\) 片（第一個子節點看滿 3 片定出 α，其餘兩個各第一片就被剪）。最差排序＝無剪枝＝**9 片**。教學點：α-β 本身不改答案，但**好的移動排序**能把有效分枝因子從 \(b\) 壓到約 \(\sqrt{b}\)。
</details>

**練習 4 · 期望極小極大〔medium〕** 含機會節點。MAX 在兩動作間選：動作 X 確定得 \(+4\)；動作 Y 進入機會節點，50% 得 \(+12\)、50% 得 \(-2\)。該選哪個？

<details><summary>參考解</summary>

\(EV(Y)=0.5\times12+0.5\times(-2)=5\)；\(EV(X)=4\)。\(5>4\) → **選 Y**。教學點：機會節點取**期望值**（不是 max/min），這就是 minimax → expectiminimax 的唯一改動。
</details>

**練習 5 · 深度截斷、評估函數與地平線效應〔hard〕** 一個對局太深、無法搜到終局，於是用深度 \(d\) 截斷 + 評估函數。問：(a) 為何需要評估函數？(b) 什麼是地平線效應？(c) 舉一個固定深度會被騙的例子，並給一個修法。

<details><summary>參考解</summary>

(a) 非終端狀態沒有真實勝負值，**評估函數估計其效用**，讓截斷處能回傳數值。(b) **地平線效應**：一個無法避免的壞事件被「推」到搜尋深度之外 → agent 看不到、誤以為安全。(c) 例：西洋棋中一步能把「必失后」延後到 \(d+1\) 層，截斷在 \(d\) 的 agent 以為沒事。修法：**靜止搜尋（quiescence search）** 對「不安定」局面延伸搜尋，或**迭代加深**。
</details>

**練習 6 · 觀念辨析〔medium〕** 用一句話各自講清楚：(a) 搜尋演算法的**完備性**、(b) 推理規則的**正確性（soundness）**、(c) **評估函數**在對抗搜尋裡的作用。

<details><summary>參考解</summary>

(a) **完備性**：只要解存在，演算法保證找得到（對抗搜尋裡＝在搜尋範圍內一定找到最佳走步）。(b) **正確性/soundness**：推理規則只會推出**真的成立**的結論（不會無中生有）——對照**完備性**是「所有成立的都推得出」。(c) **評估函數**：把截斷處的非終端局面映成一個效用估計值，是深度受限對抗搜尋的品質關鍵。
</details>

::: en
**Past-exam-aligned practice (original, not 真題 reproduction).** Concepts align with recurring NYCU AI qualifying-exam points; questions/answers are this site's originals. **P1 (α-β trace):** root MAX, MIN children A=[5,2,7],B=[3,8,6],C=[1,4,9]; MIN(A)=2→α=2, MIN(B)=3→α=3, C's first leaf 1 ≤ α ⇒ α-cutoff pruning C's 4,9; root=3, best move B. **P2 (minimax):** A=[6,4,8]→4,B=[7,3,5]→3,C=[9,2,10]→2; root=max=4, move A. **P3 (ordering):** best-ordered α-β on b=3,d=2 examines \(3^1+3^1-1=5\) leaves; worst = 9; good ordering drops effective branching toward \(\sqrt b\). **P4 (expectiminimax):** EV(Y)=0.5·12+0.5·(−2)=5 > EV(X)=4 ⇒ Y; chance nodes take expectation. **P5 (depth cutoff):** (a) eval function estimates utility of non-terminal states at the cutoff; (b) horizon effect = an unavoidable bad event pushed just beyond depth d is invisible; (c) e.g. delaying a forced queen loss to d+1; fix with quiescence search / iterative deepening. **P6 (definitions):** completeness = finds a solution if one exists; soundness = inference derives only true conclusions (vs completeness = derives all true ones); evaluation function = maps a non-terminal cutoff state to a utility estimate.
:::

::: src
出處 Source：本節練習題與參考解為作者（5A10）原創，核心概念對齊 NYCU AI 資格考歷屆考點；**真題本身未公開、此處非真題重現**。概念標的由本機模型自真題萃取（抽象概念層，不含真題內容），題目由作者依 R&N Ch05（minimax / α-β / expectiminimax / 深度截斷 + 評估函數 / 完備性 · soundness）原創命製。Author-original practice items; concepts align with recurring NYCU AI qualifying-exam points (the past exams themselves are not published and are not reproduced here). No past-exam text, no third-party copyrighted content.
:::

## 一句話帶走 · Takeaway

Ch5 不是五個新演算法,是一個遞迴（minimax：MAX 取大、MIN 取小）加上「放寬哪個假設」：算不到底→截斷＋EVAL（改答案、付 horizon effect）、想無損省算→α-β（不改答案）、動作隨機→CHANCE 節點取期望值、看不清對手→belief state 上對期望報酬決策。拿到對抗問題先認出 minimax,再問「**哪個假設破了**」,方法自己浮出來。

::: en
Ch5 isn't five new algorithms — it's one recursion (minimax: MAX maximises, MIN minimises) plus "which assumption did we relax?": can't reach terminals → cutoff + EVAL (changes the answer, pays the horizon effect); want lossless savings → alpha-beta (same answer); nondeterministic actions → CHANCE nodes taking expectations; can't see the opponent → decide over expected payoff on a belief state. Given an adversarial problem, recognise the minimax recursion, then ask "**which assumption broke**" and the method surfaces itself.
:::
