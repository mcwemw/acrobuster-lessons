---
id: "104"
slug: aima-ch06-csp
tag: AI/AIMA
title: "AIMA Ch06：約束滿足（CSP）——打開狀態黑箱，讓推論與搜尋交織"
title_en: "AIMA Ch06: Constraint Satisfaction (CSP) — Open the State Black Box; Interleave Inference with Search"
title_short: AIMA Ch06 約束滿足
summary: 我的統整觀點：Ch3–5 把「狀態」當黑箱、只排 frontier；CSP 把狀態拆成〈變數＋值域＋約束〉的 factored representation，於是搜尋能看進狀態內部，拿到三件 Ch3 沒有的武器——①約束傳播（AC-3 弧相容）在搜尋前/中就刪掉不可能的值；②聰明排序（MRV 選最受限變數＝fail-first、LCV 選最不設限的值）＋前向檢查；③利用結構（樹狀 CSP 可 O(n·d²)、一般圖靠 cutset 條件化砍成樹）。一句話：把狀態打開，inference 與 search 就能交織。
summary_en: "My unifying view: Ch3–5 treat a state as a black box and only order the frontier; a CSP factors the state into ⟨variables, domains, constraints⟩, so search can look *inside* a state and gains three weapons Ch3 lacks: (1) constraint propagation (AC-3 arc consistency) deletes impossible values before/during search; (2) smart ordering (MRV = most-constrained variable = fail-first; LCV = least-constraining value) plus forward checking; (3) exploiting structure (tree-CSPs solve in O(n·d²); general graphs cut to a tree via cutset conditioning). In one line: open the state and inference interleaves with search."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/104-aima-ch06-csp.png?v=1" alt="ACROBUSTER AIMA Ch06 圖卡：CSP＝打開狀態黑箱。狀態拆成〈變數 X＋值域 D＋約束 C〉的 factored representation；三件武器：① 約束傳播 AC-3 弧相容（刪沒有支持的值,可在搜尋前偵測不一致）；② 回溯＋MRV(最受限變數,fail-first)＋LCV(最不設限的值)＋前向檢查；③ 局部搜尋 min-conflicts(大型 CSP 很強)；④ 利用結構：樹狀 CSP 可 O(n·d²)、一般圖靠 cutset 條件化砍成樹。一句話：把狀態打開,inference 與 search 交織" />
<figcaption>CSP＝把「狀態」拆成〈變數＋值域＋約束〉；搜尋從此能看進狀態內部，推論（約束傳播）與搜尋交織。<span class="en">A CSP factors a state into ⟨variables, domains, constraints⟩; search can now look inside a state, interleaving inference (constraint propagation) with search.</span></figcaption>
</figure>

**CSP 的三件組成（§6.1）**——一個約束滿足問題由三樣東西定義：

| 零件 | 說明 | 澳洲地圖著色範例 |
|---|---|---|
| 變數 Variables X | 要賦值的對象 | `{WA, NT, Q, NSW, V, SA, T}` |
| 值域 Domains D | 每個變數可取的值 | `Dᵢ = {red, green, blue}` |
| 約束 Constraints C | 哪些賦值組合被允許 | 相鄰區域顏色必須不同 |

> 我的統整：關鍵不在「又一種問題」,而在**表示法變了**。Ch3–5 把「狀態」當**原子黑箱**(atomic),只能問「這是不是目標」、只能在 frontier 上排序;CSP 用 **factored representation**——狀態＝一組變數賦值——於是我們能問**狀態內部**的問題(「哪個變數快沒值了?」「這個約束現在違反了嗎?」)。打開黑箱,就換來三件 Ch3 做不到的武器:**約束傳播、聰明排序、利用結構**。

::: en
**A CSP has three parts (§6.1):** variables X (what to assign), domains D (the values each may take), and constraints C (which combinations are allowed). Example — Australia map colouring: X = {WA,NT,Q,NSW,V,SA,T}, Dᵢ = {red,green,blue}, C = adjacent regions differ. My unifying point: the novelty isn't "another problem type" — it's that the *representation* changed. Ch3–5 treat a state as an **atomic black box** (you can only test goal and order the frontier); a CSP uses a **factored representation** (a state = a set of variable assignments), so you can ask questions *about the inside of a state* ("which variable is running out of values?", "is this constraint violated now?"). Opening the box buys three weapons Ch3 can't use: **constraint propagation, smart ordering, structure exploitation.**
:::

::: src
出處 Source：Russell & Norvig, *AIMA* 3rd ed., §6.1（defining CSPs / factored representation），作者改寫重述與統整。「打開黑箱→inference 交織 search」為作者論述軸。Paraphrased/synthesised from R&N §6.1; the "open the box → interleave inference with search" axis is the author's framing.
:::

---

**武器一：約束傳播／弧相容 AC-3（§6.2）**——在搜尋**之前或之間**先刪掉不可能的值。核心概念是**弧相容(arc consistency)**：弧 `(Xᵢ,Xⱼ)` 相容 ⟺ 對 `Dᵢ` 裡每個值,`Dⱼ` 裡**至少有一個**值能滿足約束。**AC-3** 維護一個待檢查弧的佇列,反覆「revise」直到所有弧都相容;一旦某個值域變**空(∅)**,就證明**當前局部賦值無解**——而且這是在**不做任何回溯搜尋**的情況下偵測到的(見下方 ex 6.11)。

**武器二：回溯 ＋ 排序啟發式 ＋ 前向檢查（§6.3）**——`BACKTRACKING-SEARCH` 一次指派一個變數、遇矛盾就回溯。加速靠三招:
- **MRV（Minimum Remaining Values，選最受限變數）**：挑**剩餘合法值最少**的變數先指派＝**fail-first**：讓快失敗的分支早點失敗,砍掉樹根附近的大子樹。
- **LCV（Least-Constraining Value，選最不設限的值）**：對選定的變數,先試**排除鄰居選項最少**的值,讓子問題盡量保持可解。
- **前向檢查（forward checking）／MAC**：每次賦值後,立刻從鄰居值域刪掉衝突值(MAC＝再跑一次 AC-3)——把 inference 塞進 search 的每一步。

**武器三：局部搜尋 min-conflicts（§6.4）**——從一個**完整但可能違反**的賦值出發,每步挑一個衝突變數,移到**讓總衝突最少**的值。對 n 皇后這類大型 CSP 出奇地強(百萬皇后秒解)。

**武器四：利用結構（§6.5）**——factored representation 讓「問題長怎樣」變得可分析:**樹狀 CSP** 可在 **O(n·d²)** 時間求解(先拓撲排序、反向做弧相容、再前向指派,無回溯);一般圖靠 **cutset 條件化**——拿掉一小組變數(cutset,如澳洲的 SA)使剩餘圖變成樹,對 cutset 的每種賦值解一次樹。

::: en
**Weapon 1 — constraint propagation / AC-3 (§6.2).** Delete impossible values *before or during* search. Arc `(Xᵢ,Xⱼ)` is arc-consistent ⟺ for every value in `Dᵢ` there is *some* value in `Dⱼ` satisfying the constraint. **AC-3** keeps a queue of arcs and revises until all are consistent; if any domain becomes **empty (∅)**, the current partial assignment is proven unsolvable — detected **without backtracking** (ex 6.11). **Weapon 2 — backtracking + ordering + forward checking (§6.3).** Assign one variable at a time, backtrack on contradiction; speed it up with **MRV** (pick the variable with fewest legal values = *fail-first*, pruning big subtrees near the root), **LCV** (try the value that rules out the fewest neighbour choices, keeping the subproblem solvable), and **forward checking / MAC** (after each assignment prune neighbour domains — inference inside every search step). **Weapon 3 — min-conflicts local search (§6.4):** start from a complete-but-inconsistent assignment and repeatedly move a conflicted variable to the value minimising total conflicts — astonishingly strong on large CSPs like n-queens. **Weapon 4 — exploit structure (§6.5):** **tree-CSPs** solve in **O(n·d²)** (topological order, backward arc consistency, forward assignment — no backtracking); general graphs use **cutset conditioning** — remove a small cutset (e.g. SA in Australia) so the rest is a tree, then solve the tree for each cutset assignment.
:::

::: src
出處 Source：AIMA 3rd ed. §6.2（arc consistency / AC-3）、§6.3（backtracking / MRV / LCV / forward checking / MAC）、§6.4（min-conflicts local search）、§6.5（tree-structured CSPs / cutset conditioning），作者改寫重述。Paraphrased from R&N §6.2–6.5.
:::

## 為什麼重要 · Why it matters

CSP 是「搜尋」線的轉折點:前面(Ch3–5)把狀態當黑箱,CSP 第一次**打開狀態的內部結構**,也因此是後面 Ch7+（邏輯）、規劃、機率圖模型的前奏——它們都倚賴 factored／結構化表示。

**選方法（PREP 論述結構）**

> **Point（論點）**：拿到題目別急著挑演算法。先問一句白話的問題：「這題能不能寫成〈變數＋值域＋約束〉?」能——就別再用 Ch3 那種把整個狀態當黑箱、硬搜的方法。
>
> **Reason（理由）**：因為狀態一旦被拆開(factored),你會多兩件黑箱根本做不到的事。第一,可以在真正開始搜尋**之前**就用約束把不可能的值刪掉(約束傳播)。第二,可以看進狀態內部、挑「最快會卡住」的變數先做(MRV)。狀態是黑箱時這兩件都辦不到——所以「能不能拆開」就直接決定你手上有沒有這些工具。
>
> **Example（例證）**：拆得開之後,再看它的**約束圖長什麼樣**,方法就跟著定。一般的地圖／排課／數獨／頻率指派(相鄰互斥)→ 標準 CSP:**AC-3 先清一遍 ＋ 回溯＋MRV＋LCV＋前向檢查**;約束很密、解很少又規模很大(n 皇后、排大班表)→ **min-conflicts 區域搜尋**;約束圖接近一棵樹、或拿掉幾個點就變成樹(鏈狀、稀疏地圖)→ 走 **樹狀 O(n·d²)／cutset 條件化**,別硬跑一般回溯。
>
> **Point（結論）**：把「要不要用 CSP」這個問題,換成「**狀態能不能 factor**」。能 factor → 傳播＋排序＋結構三件一起上;不能 → 乖乖退回 Ch3 的 frontier 搜尋。

**案例數值推論：澳洲 7 區著色，到底該用哪招？**（把上面的選法走一遍、帶數字看）

> **① 能不能 factor?** 變數＝7 個區 `{WA,NT,Q,NSW,V,SA,T}`、值域＝3 色、約束＝相鄰不同色 → 能。先把 Ch3 盲搜的代價算出來:7 個區各 3 色 ＝ **3⁷ ＝ 2187** 種完整塗法,黑箱搜尋等於要在這 2187 種裡亂試。既然能 factor,就不該這樣搜。
>
> **② 先讓「結構」幫你省力——有些答案不搜就知道。** 把約束圖畫出來會看到 **WA–NT–SA 兩兩相鄰 ＝ 一個三角形(K₃)**。光這個三角形就給你兩個免搜的結論:
> - 只有 **2 色**時:K₃ 不可能 2 著色 → 解數 ＝ **0**。方法選擇到此結束,連搜都不用開。
> - **3 色**時:解是存在的(全圖共 **18 組**,見下方練習 6.1)——值得往下解。
>
> **③ 圖有三角形＝不是樹,但差一點點。** 樹狀 O(n·d²) 快解需要圖是一棵樹;澳洲圖有迴圈,不是樹。但只要拿掉 **SA 這 1 個點**(它連 5 個鄰居、degree 最高),剩下的圖就變成樹了 → **cutset ＝ {SA}、大小 1**。於是用 **cutset 條件化**:SA 的 **3** 種顏色各解一次樹,每次樹解是多項式級 **O(n·d²) ≈ 6·3² ＝ 54** 的工作量,合計約 **3 × 54 ＝ 162**——用結構把 2187 的指數級壓成 162 的多項式級。
>
> **④ 若不做 cutset、走標準回溯,排序＋傳播又省多少?** 用 MRV 先挑 SA(它最受限),一指派,**前向檢查**立刻把它 5 個鄰居的值域從 **3 砍到 2**;再用 LCV 挑最不卡鄰居的顏色。效果是:矛盾會在樹根附近就被約束傳播變成一次值域清空(見下方練習 6.11,`Q` 的值域被清成 ∅),而不是深搜老半天才回溯。
>
> **一句話收束**：同一題,「能不能 factor」回答完之後,接著讓約束圖的**結構數字**說話——三角形 → 2 色 0 解、cutset 大小 1 → 162 vs 2187——該用哪招就自己浮出來了。這就是「選方法」實際的推論過程。

> **為什麼 MRV 與 LCV 方向相反卻都對**：**選變數要 fail-first(挑最受限的),選值要 succeed-first(挑最不設限的)**。差別在:變數是「先問哪一題」——問最可能卡住的,好早點剪枝;值是「先試哪個答案」——一個變數只需**一個**值成功,所以先試最可能讓子問題續命的。narrow the tree, then walk the branch most likely to bear fruit。(見 ex 6.9)

::: en
CSP is the turning point of the search line: Ch3–5 treat a state as a black box; CSP first **opens the state's internal structure**, making it a prelude to logic (Ch7+), planning, and probabilistic graphical models — all of which rely on factored/structured representations. **Choosing a method (P-R-E-P), in plain terms:** **Point** — before reaching for an algorithm, ask one plain question: "can this be written as ⟨variables, domains, constraints⟩?" If yes, don't use Ch3's blind, treat-the-state-as-a-black-box search. **Reason** — factoring the state buys two things a black box can't: you can delete impossible values *before* you even start searching (propagation), and you can look inside the state to assign the variable most likely to get stuck first (MRV). No factoring, no tools. **Example** — once it factors, let the *shape of the constraint graph* pick the method: ordinary map/timetabling/Sudoku/frequency-assignment → standard CSP (AC-3 preprocessing + backtracking + MRV + LCV + forward checking); dense constraints, few solutions, large scale (n-queens, big rosters) → min-conflicts local search; a near-tree graph, or one that becomes a tree after removing a few nodes → tree O(n·d²) / cutset conditioning — don't grind generic backtracking. **Point** — replace "should I use CSP?" with "can the state be factored?" and the method surfaces.

**Worked numerical reasoning — Australia's 7 regions: which method?** (running the selection above, with numbers): **(1) Does it factor?** Variables = 7 regions `{WA,NT,Q,NSW,V,SA,T}`, domain = 3 colours, constraint = adjacent-differ → yes. Ch3 blind search would face **3⁷ = 2187** complete colourings to flail through; since it factors, don't. **(2) Let structure answer for free:** `WA–NT–SA` form a triangle (K₃). That triangle alone gives two no-search answers — with **2 colours**, K₃ isn't 2-colourable → **0** solutions (stop, don't even search); with **3 colours**, solutions exist (**18** total, see ex 6.1). **(3) Triangle ⇒ not a tree, but close:** tree O(n·d²) needs a tree; Australia has a cycle. Remove the single node **SA** (degree 5, the highest) and the rest *is* a tree → **cutset = {SA}, size 1**. So cutset-condition: solve the tree once per SA colour, **3 × O(n·d²) ≈ 3 × (6·3²) = 3 × 54 = 162** — structure turns the exponential 2187 into a polynomial 162. **(4) If you skip the cutset and run plain backtracking:** MRV picks SA first (most constrained); one assignment and forward checking shrinks its 5 neighbours' domains **3 → 2**; LCV then picks the colour that boxes neighbours in least. Contradictions collapse to a domain wipe-out near the root (ex 6.11: `Q` empties to ∅) instead of surfacing after a deep, wasted descent. **One line:** after "does it factor?" the *structure numbers* (triangle → 0 solutions at 2 colours; cutset size 1 → 162 vs 2187) make the method obvious — that is what method-selection reasoning actually looks like.

Why MRV and LCV point in opposite directions yet are both right: choose the *variable* fail-first (most-constrained, to prune early) but the *value* succeed-first (least-constraining, since one working value suffices) — narrow the tree, then walk the branch most likely to bear fruit (ex 6.9).
:::

::: src
出處 Source：AIMA 3rd ed. §6.1–6.5 及作者觀點整合（「能否 factor」選型軸、MRV/LCV 的 fail-first vs succeed-first 對比為作者論述）。案例數值皆可溯源：3⁷=2187 為 7 區×3 色全賦值數；2 色 0 組／3 色 18 組同練習 6.1（AIMA 標準結果）；SA 為 §6.5 指定 cutset、樹狀 O(n·d²) 為 §6.5；∅ 清空見練習 6.11。O(n·d²)≈6·3²=54 之 n=6 為移除 SA 後其餘區數，屬作者示例代入。Author's synthesis based on R&N §6.1–6.5; worked numbers trace to §6.1/§6.5 and ex 6.1/6.11 (the 54/162 arithmetic is the author's illustrative substitution).
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

**jsurrea AIMA Visualizations — Constraint Satisfaction**（MIT）用五個互動模組覆蓋 §6.1–6.5，正好對應上面四件武器：

| § | 模組 | 核心互動 | 學習點 |
|---|---|---|---|
| 6.1 | **CSP Definition（澳洲著色）** | 點節點循環上色、看違反數即時更新、切「移除 SA–Q 約束」 | 變數/值域/約束怎麼決定「一致＋完整」 |
| 6.2 | **AC-3（弧相容）** | 逐步播放佇列、看值域收縮;切 `X = Y²` 範例看值域大幅修剪 | 弧相容如何在搜尋前偵測不一致（∅） |
| 6.3 | **Backtracking** | 開/關前向檢查,看回溯次數差異、MRV/LCV 的影響 | inference 塞進每一步如何砍掉回溯 |
| 6.4 | **Min-Conflicts（N 皇后）** | 調棋盤大小 N,看每欄衝突熱度、逐步移皇后到最少衝突列 | 區域搜尋為何對大型 CSP 出奇有效 |
| 6.5 | **Structure（樹狀＋cutset）** | 看鏈 A-B-C-D-E 的反向弧相容＋前向指派;切「移除 cutset SA」把澳洲圖變成樹 | 樹狀 O(n·d²)、cutset 條件化的價值 |

::: en
The jsurrea CSP module (MIT) covers §6.1–6.5 with five panels matching the four weapons: **CSP Definition** (click to colour the Australia map, watch violations update, toggle "remove SA–Q"), **AC-3** (step the queue, watch domains shrink; the `X = Y²` example prunes dramatically — arc consistency detecting inconsistency as ∅), **Backtracking** (toggle forward checking to see the drop in backtracks, and MRV/LCV at work), **Min-Conflicts** (tune board size N, watch per-column conflict heat and queens move to the least-conflicting row — why local search is so strong on large CSPs), and **Structure** (backward arc consistency + forward assignment on the chain A-B-C-D-E; toggle "remove cutset SA" to turn the Australia graph into a tree — tree O(n·d²) and cutset conditioning).
:::

::: src
出處 Source：jsurrea, *AIMA Visualizations*, Constraint Satisfaction Problems，開源 MIT，`github.com/jsurrea/aima-visualizations`（2026-12-08 閱覽），作者觀點重述。本站依 AIMA 3rd ed. 章序呈現為「第 6 章 約束滿足」(jsurrea 以 4th ed. 編為第 5 章,內容相同)。Open-source MIT; author's paraphrase. Presented as 3rd-ed Ch6 (jsurrea numbers it ch5 under 4th-ed; same content).
:::

**動畫互動 · Live Interactive**——下面直接嵌入 Ch06 互動頁,可當場操作(§6.1–6.5);右上角「中」鈕可切換中英:

<figure class="lesson-hero" style="margin-top:14px">
<iframe src="/acrobuster-lessons/aima-viz/chapter-06/" title="AIMA Ch06 互動視覺化 (jsurrea, MIT)" loading="lazy" style="width:100%;height:820px;border:3px solid #182046;border-radius:14px;background:#0A0A0F" allowfullscreen></iframe>
<figcaption>↑ 現場操作：手動著色看約束違反、逐步跑 AC-3 看值域收縮到 ∅、開關前向檢查比較回溯次數、調 N 看 min-conflicts 解 N 皇后、移除 cutset SA 把圖變成樹。載不出就<a href="/acrobuster-lessons/aima-viz/chapter-06/" target="_blank" rel="noopener">另開新視窗</a>（<a href="/acrobuster-lessons/aima-viz/chapter-06-zh/" target="_blank" rel="noopener">中文版</a>）。此動畫由 <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a>（MIT）建置後內嵌於本站，中文介面為本站依原始碼重建、非 overlay，非本站作者原創演算法。<span class="en">Interact live: colour by hand to see violations, step AC-3 until a domain hits ∅, toggle forward checking to compare backtracks, tune N to watch min-conflicts solve N-queens, and remove cutset SA to turn the graph into a tree. If it doesn't load, <a href="/acrobuster-lessons/aima-viz/chapter-06/" target="_blank" rel="noopener">open in a new tab</a> (<a href="/acrobuster-lessons/aima-viz/chapter-06-zh/" target="_blank" rel="noopener">Chinese</a>). Built from <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a> (MIT), self-hosted; the Chinese UI is a source-level rebuild (not an overlay). Not this author's original algorithm work.</span></figcaption>
</figure>

## 練習題與解答 · Exercises & Answers

題目取自開源題庫 **aimacode/aima-exercises（MIT）** Ch6；解答為作者依 AIMA §6.1–6.5 概念推導的原創版本。

**練習 6.1 — 澳洲地圖著色有幾組解？四色？二色？**

> 關鍵結構:**WA–NT–SA 三者兩兩相鄰＝一個三角形(K₃)**;SA 另外還與 Q、NSW、V 相鄰(共 5 個鄰居);T(塔斯馬尼亞)與大陸不相鄰、獨立。<br>
> **三色:** 固定 SA(3 種)。其餘 WA,NT,Q,NSW,V 每個都要異於 SA → 只剩 2 色可用,且它們沿 WA–NT–Q–NSW–V 這條**路徑**相鄰者須不同色;長度 5 的路徑用 2 色的正確著色恰 **2 種**。故大陸 ＝ 3 × 2 ＝ **6**;T 獨立再 ×3 → 全圖 **18 組**。<br>
> **四色:** SA(4 種);路徑 WA–NT–Q–NSW–V 每個異於 SA → 剩 3 色,長度 5 路徑用 3 色＝3·2⁴＝48;大陸 ＝ 4 × 48 ＝ 192;T ×4 → 全圖 **768 組**。<br>
> **二色:** WA–NT–SA 是三角形,**K₃ 不可能用 2 色著色** → **0 組**。<br>
> 教學點:解數由**約束圖的結構**決定——三角形鎖死二色、SA 的高連結度(degree 5)讓它是天然的 cutset 與 MRV 首選。

**練習 6.2 — 在 n×n 棋盤放 k 個互不攻擊的騎士(knight),如何形式化成 CSP？再用區域搜尋求「能放最多」。**

> **(1) 變數:** k 個騎士 `K₁…K_k`(各代表一個要擺的騎士)。<br>
> **(2) 值域:** 每個變數 ＝ 棋盤上全部 **n² 個格子**(以 (row,col) 表示)。<br>
> **(3) 約束(皆為二元):** 對每一對 `(Kᵢ,Kⱼ)`:① 位置互異(不同格);② 兩格**不得差一個騎士步**(8 個 L 形位移之一)。<br>
> **(4) 放最多(區域搜尋):** 狀態 ＝ 盤面上任意一組騎士;**ACTIONS** ＝ 在空且未被攻擊的格子加一個騎士／移除一個騎士／移動某騎士;**RESULT** 套用該動作;目標 ＝ 最大化「騎士數 − 互相攻擊對數的懲罰」→ 用 **min-conflicts／爬山**,random-restart 跳出局部最佳。<br>
> 健全性檢查:騎士恆走到**異色格**,故把騎士全放在**同色格**即互不攻擊,上限 ＝ ⌈n²/2⌉——可當區域搜尋是否收斂到最優的對照。

**練習 6.9 — 為什麼「選最受限的變數、卻選最不設限的值」是好啟發式？**

> 兩者**故意反向**,而且都對:<br>
> **MRV(選最受限變數＝剩餘合法值最少):fail-first。** 若某變數只剩 1–2 個值,先指派它——要嘛成功(順便剪掉其餘),要嘛**立刻失敗**,在樹根附近就砍掉大子樹,而不是指派一堆別的變數、走很深才發現死路再全部回溯。選最受限變數＝**最小化搜尋樹的分支因子**。<br>
> **LCV(選最不設限值＝排除鄰居選項最少的值):succeed-first。** 一旦**決定**要賦值某變數,你只需要**一個**值成功即可;所以先試**讓鄰居保留最多選項**的值,最大化「這步能延伸成完整解、不必回溯」的機率。<br>
> **為什麼不對稱?** 選變數是「先問哪一題」——問最會卡的(fail-first,好剪枝);選值是「先試哪個答案」——試最可能成功的(succeed-first,因為一個就夠)。合起來:**把樹變窄,再走最可能開花結果的那一枝。**

**練習 6.11 — 用 AC-3 證明弧相容能偵測出局部賦值 WA=green、V=red 的不一致。**

> 固定 `WA={green}`、`V={red}`,其餘 `{red,green,blue}`,跑 AC-3 傳播:<br>
> ① `WA=green` → 鄰居 NT、SA 去掉 green → NT{red,blue}、SA{red,blue}。<br>
> ② `V=red` → 鄰居 SA、NSW 去掉 red → **SA{blue}**(原 {red,blue} 去 red)、NSW{green,blue}。<br>
> ③ `SA={blue}` → 鄰居 NT、Q、NSW 去掉 blue → **NT{red}**、Q{red,green}、**NSW{green}**。<br>
> ④ `NT={red}` → 鄰居 Q 去掉 red → **Q{green}**。<br>
> ⑤ 但 Q 與 NSW 相鄰,修訂弧 (Q,NSW):Q{green} 在 NSW{green} 裡找不到「不同色」的支持 → **Q 值域清空 ＝ ∅**。<br>
> AC-3 回傳**失敗**——弧相容**在不做任何回溯搜尋**的情況下,就證明了 WA=green、V=red 無法延伸成解。<br>
> 教學點:這正是約束傳播的威力——把「要搜很久才發現的矛盾」提前變成一次值域清空。

::: en
Questions from the open-source **aimacode/aima-exercises (MIT)** Ch6; answers are the author's own derivations from AIMA §6.1–6.5. **6.1 — Australia solution counts.** Key structure: WA–NT–SA form a triangle (K₃); SA also borders Q, NSW, V (degree 5); T is disconnected. *Three colours:* fix SA (3), the path WA–NT–Q–NSW–V must each differ from SA (2 colours left) and from neighbours — a 5-node path 2-coloured has exactly 2 proper colourings, so mainland = 3×2 = 6; Tasmania ×3 → **18**. *Four colours:* SA (4); path with 3 remaining colours = 3·2⁴ = 48; mainland = 4×48 = 192; T ×4 → **768**. *Two colours:* the triangle WA–NT–SA is not 2-colourable → **0**. Lesson: solution counts follow the constraint-graph structure — the triangle kills 2-colouring, and SA's high degree makes it the natural cutset / MRV pick. **6.2 — k non-attacking knights as a CSP.** Variables = the k knights; domain of each = all n² squares; binary constraints: distinct squares, and no two squares a knight's-move apart (8 L-offsets). Max knights via local search: states = any placement; ACTIONS = add a knight on an empty non-attacked square / remove / move; RESULT applies it; maximise (knights − attacking-pairs penalty) via min-conflicts/hill-climbing with random restarts. Sanity check: knights always move to the opposite colour, so all-same-colour placement is attack-free, bound ⌈n²/2⌉. **6.9 — Most-constrained variable, least-constraining value.** MRV (fewest legal values) is *fail-first*: assign the variable most likely to fail now, pruning big subtrees near the root instead of deep after wasted work — it minimises the branching factor. LCV (rules out fewest neighbour choices) is *succeed-first*: once committed to a variable you need only *one* value to work, so try the one that keeps the subproblem most solvable. Asymmetric on purpose: pick the *variable* to fail fast (prune), the *value* to succeed fast (one suffices) — narrow the tree, then walk the branch most likely to bear fruit. **6.11 — AC-3 detects WA=green, V=red.** Fix WA={green}, V={red}; propagate: WA⇒NT,SA drop green; V⇒SA,NSW drop red ⇒ SA={blue}; SA={blue}⇒NT={red}, NSW={green}, Q drops blue; NT={red}⇒Q={green}; revising arc (Q,NSW) — Q={green} has no support in NSW={green} ⇒ **Q empties to ∅**. AC-3 returns failure: arc consistency proves the partial assignment unsolvable **without any backtracking** — propagation turning a would-be deep contradiction into a single domain wipe-out.
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）Ch6 ex_1 / ex_2 / ex_9 / ex_11（2026-12-08 閱覽）；解答為作者原創,依 AIMA §6.1–6.5 概念推導。澳洲三色 18 組為 AIMA 標準結果。Questions © aima-exercises (MIT); answers authored here.
:::

## 一句話帶走 · Takeaway

CSP 不是「又一種搜尋」,而是**換了表示法**:把狀態從原子黑箱拆成〈變數＋值域＋約束〉。一旦狀態被打開,就拿到 Ch3 沒有的四件武器——約束傳播(AC-3,搜尋前就刪死路)、聰明排序(MRV fail-first＋LCV succeed-first)＋前向檢查、min-conflicts 區域搜尋、利用結構(樹狀 O(n·d²)、cutset 條件化)。拿到問題先問「**狀態能不能 factor**」,能就讓 inference 與 search 交織,別再盲目搜。

::: en
A CSP isn't "another search" — it's a *change of representation*: factor the state from an atomic black box into ⟨variables, domains, constraints⟩. Open the state and you gain four weapons Ch3 lacks — constraint propagation (AC-3 deletes dead ends before search), smart ordering (MRV fail-first + LCV succeed-first) with forward checking, min-conflicts local search, and structure exploitation (tree O(n·d²), cutset conditioning). Given a problem, first ask "**can the state be factored?**"; if yes, interleave inference with search instead of searching blindly.
:::
