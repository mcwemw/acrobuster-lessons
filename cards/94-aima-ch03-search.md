---
id: "94"
slug: aima-ch03-search
tag: AI/AIMA
title: "AIMA Ch03：問題求解式搜尋——所有搜尋都是同一套，差別只在 frontier 怎麼排"
title_en: "AIMA Ch03: Solving Problems by Searching — All Search Is One Algorithm; Only the Frontier Ordering Differs"
title_short: AIMA Ch03 搜尋＝frontier 排序
summary: 把問題形式化成五元件後，求解就是在搜尋樹上擴展 frontier。我的統整觀點：BFS、DFS、UCS、Greedy、A* 不是五個演算法，是同一套 GENERAL-SEARCH 換了 frontier 的排序鍵——FIFO / LIFO / g / h / g+h。A* 用 f=g+h、搭 admissible 啟發式，就同時拿到「衝向目標」與「成本最優」。
summary_en: "Once a problem is formulated as five components, solving it is expanding a frontier over the search tree. My unifying view: BFS, DFS, UCS, Greedy, A* aren't five algorithms — they're one GENERAL-SEARCH with different frontier ordering keys (FIFO / LIFO / g / h / g+h). A* uses f=g+h with an admissible heuristic to get both goal-pull and cost-optimality."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/lesson-94-aima-ch03-search.png?v=1" alt="ACROBUSTER AIMA Ch03 圖卡：搜尋＝frontier 怎麼排。BFS＝FIFO 佇列淺的先出（完備、等步長步數最優）；DFS＝LIFO 堆疊深的先出（省記憶體、不完備不最優）；UCS＝優先佇列 g(n) 最小先（路徑成本最優 Dijkstra）；Greedy＝優先佇列 h(n) 最小先（快但不最優）；A*＝優先佇列 f=g+h 最小先（admissible h 則最優）。所有搜尋都是 GENERAL-SEARCH：擴展 frontier、記 explored；換排序鍵就換了演算法" />
<figcaption>所有搜尋都是 GENERAL-SEARCH；演算法的差別，只是 frontier 的排序鍵。<span class="en">All search is one GENERAL-SEARCH; the algorithms differ only in the frontier's ordering key.</span></figcaption>
</figure>

**問題形式化：五元件（§3.1）**——搜尋的前提是先把世界抽象成一個可求解的問題：

| 元件 | 說明 | Romania 範例 |
|---|---|---|
| 初始狀態 initial state | 代理人起點 | In(Arad) |
| 行動 actions | 每個狀態可用的動作 | Go(Sibiu), Go(Timisoara)… |
| 轉移模型 transition model | 做某動作到哪個狀態 | Result(In(Arad), Go(Sibiu)) = In(Sibiu) |
| 目標測試 goal test | 判定是否達標 | Is it In(Bucharest)? |
| 路徑成本 path cost | 一條路徑的代價（步成本加總） | 公里數加總 |

> 關鍵：**goal formulation 先於 problem formulation**。先決定「什麼算達標」，才知道世界要抽象到多細、哪些動作相關。

::: en
**Problem formulation — five components (§3.1):** initial state, actions, transition model, goal test, path cost. A problem is an abstraction of the world precise enough to solve. Key order: **goal formulation precedes problem formulation** — you decide what counts as success first, which then fixes how finely to abstract the world and which actions are relevant.
:::

::: src
出處 Source：Russell & Norvig, *Artificial Intelligence: A Modern Approach*, §3.1（problem-solving agents / problem formulation），作者改寫重述。Paraphrased from R&N AIMA §3.1.
:::

---

**在樹上搜尋：frontier 與 explored（§3.3）**——求解＝從初始狀態展開一棵**搜尋樹**：

- **節點** 存 `{state, parent, action, path-cost}`；注意「狀態」是世界的構形，「節點」是樹上的記帳簿——一個狀態可能對應多個節點。
- **frontier（邊界）** ＝ 已生成但還沒擴展的節點集合；搜尋的每一步＝從 frontier 取一個節點擴展。
- **explored set（已探集）** ＝ 已擴展過的狀態；**圖搜尋**用它擋掉重複狀態與迴圈，**樹搜尋**沒有它、可能無限繞圈。

> 我的統整：**「取 frontier 裡的哪一個來擴展」這個選擇，就是演算法的全部差別。** 其餘骨架（擴展、生成子節點、記 explored）所有搜尋共用。

::: en
**Searching the tree (§3.3):** solving = growing a **search tree** from the initial state. A **node** records `{state, parent, action, path-cost}` (a state is a world configuration; a node is bookkeeping — one state can appear as many nodes). The **frontier** is generated-but-unexpanded nodes; each step expands one node from it. The **explored set** holds expanded states — **graph search** uses it to block repeats and loops, **tree search** omits it and can loop forever. My unifying point: **which frontier node you pick to expand is the entire difference between algorithms** — the rest of the skeleton is shared.
:::

::: src
出處 Source：AIMA §3.3（searching for solutions / tree-search vs graph-search / frontier），作者改寫重述。Paraphrased from R&N §3.3.
:::

---

**無資訊搜尋（§3.4）**——不看離目標多遠，只靠 frontier 的結構排序：

| 演算法 | frontier 排序 | 完備 | 最優 | 時間 | 空間 |
|---|---|---|---|---|---|
| BFS | FIFO（淺的先） | 是 | 等步長才是 | O(bᵈ) | O(bᵈ) |
| UCS | g(n) 最小先 | 是 | 是 | O(b^(1+⌊C\*/ε⌋)) | 同左 |
| DFS | LIFO（深的先） | 否（無限/有環時） | 否 | O(bᵐ) | O(bm) |
| 深度限制 DLS | LIFO ＋ 深度上限 ℓ | 否（ℓ<d 時） | 否 | O(bˡ) | O(bℓ) |
| 迭代加深 IDS | DLS 逐層加深 | 是 | 等步長才是 | O(bᵈ) | O(bd) |

> **IDS 是甜蜜點**：拿 BFS 的 O(bᵈ) 時間，付 DFS 的 O(bd) 空間。b＝分支因子、d＝最淺解深度、m＝最大深度。

::: en
**Uninformed search (§3.4)** orders the frontier only by structure, ignoring distance-to-goal. BFS (FIFO) is complete, optimal for equal step costs, O(bᵈ) time & space. UCS (lowest g) is complete and cost-optimal. DFS (LIFO) uses O(bm) space but is neither complete nor optimal. IDS repeats depth-limited DFS at growing limits — the sweet spot: BFS's O(bᵈ) time at DFS's O(bd) space. (b = branching factor, d = shallowest-goal depth, m = max depth.)
:::

::: src
出處 Source：AIMA §3.4（uninformed search strategies；completeness/optimality/complexity），作者改寫重述。Paraphrased from R&N §3.4.
:::

---

**有資訊（啟發式）搜尋（§3.5–3.6）**——讓 frontier 排序吃進一個「離目標多遠」的估計 h(n)：

- **Greedy best-first**：frontier 排序鍵 = h(n)。只看估計，衝得快，但會被騙進死路——不最優、可能不完備。
- **A\***：排序鍵 = **f(n) = g(n) + h(n)**（已走的實際成本 ＋ 還要走的估計）。
- **admissible（可採納）**：h 從不高估真實剩餘成本（h(n) ≤ h\*(n)）→ 樹搜尋 A\* **最優**。
- **consistent（一致 / 單調）**：h(n) ≤ c(n,n') + h(n')（三角不等式）→ 圖搜尋 A\* 也最優。
- **主控（dominance）**：若對所有 n 都有 h₂(n) ≥ h₁(n) 且兩者皆 admissible，h₂ 主控 h₁ → 展開的節點更少。8-puzzle：曼哈頓距離主控「錯位方格數」。好啟發式常來自**鬆弛問題**（放寬規則後的精確解）。

::: en
**Informed (heuristic) search (§3.5–3.6)** feeds a distance-to-goal estimate h(n) into the frontier ordering. **Greedy** orders by h(n) alone — fast but not optimal/complete. **A\*** orders by **f(n) = g(n) + h(n)**. **Admissible** h never overestimates (h ≤ h\*) → tree-search A\* is optimal; **consistent** h (triangle inequality) → graph-search A\* is optimal. **Dominance:** if h₂ ≥ h₁ everywhere and both admissible, h₂ expands fewer nodes (8-puzzle: Manhattan dominates misplaced-tiles). Good heuristics often come from **relaxed problems** — exact solutions to a rule-relaxed version.
:::

::: src
出處 Source：AIMA §3.5–3.6（greedy / A\* / admissibility / consistency / heuristic dominance / relaxed problems），作者改寫重述。Paraphrased from R&N §3.5–3.6.
:::

## 為什麼重要 · Why it matters

這一章是全書搜尋線（Ch3→Ch4 local、Ch5 對抗、Ch6 CSP）的根。考試與工程都靠同一條判斷鏈。

**選演算法（PREP 論述結構）**

> **Point（論點）**：「給一個狀態空間，要選哪個搜尋？」答案不是背五個演算法，是先問三件事：有沒有好的 h？步成本等不等？空間夠不夠？
>
> **Reason（理由）**：因為所有搜尋共用 GENERAL-SEARCH 骨架，差別只在 frontier 排序鍵——所以「選演算法」等於「選排序鍵」，而排序鍵該用 g、h 還是 g+h，由上述三個問題決定。
>
> **Example（例證）**：有 admissible h → **A\***（f=g+h，最優又有方向）；沒有 h、但步成本不一 → **UCS**（g）；沒有 h、步成本相等、要省記憶體 → **IDS**（結構 ＋ 迭代加深）；只求快、容忍次優 → **Greedy**（h）。8-puzzle 有曼哈頓距離 → A\*；純迷宮無額外資訊、要省空間 → IDS。
>
> **Point（結論）**：記住「演算法＝frontier 排序鍵」這條統整，五選一就變成三個問題的查表，不必死背每個的完備性/最優性。

> **A\* 最優性的直覺**：f=g+h 且 h 不高估 → 第一次從 frontier 取出目標節點時，不可能存在更便宜的未探路徑（否則它的 f 會更小、會先被取出）。這就是「admissible ⇒ 最優」的一句話證明骨架。

::: en
This chapter roots the whole search line (Ch4 local, Ch5 adversarial, Ch6 CSP). Exam/engineering use one decision chain. **P-R-E-P:** **Point** — "which search for this state space?" isn't memorizing five algorithms but asking three questions: is there a good h? are step costs equal? is space tight? **Reason** — since all search shares GENERAL-SEARCH and differs only in the frontier ordering key, "choosing an algorithm" is "choosing the key," and whether to use g, h, or g+h follows from those questions. **Example** — admissible h → **A\***; no h but varying step costs → **UCS**; no h, equal costs, tight memory → **IDS**; just want speed, tolerate suboptimal → **Greedy**. **Point** — holding "algorithm = frontier ordering key" turns a five-way choice into a three-question lookup. A\* optimality intuition: with f=g+h and non-overestimating h, when the goal is first popped no cheaper unexplored path can exist (it would have a smaller f and be popped first) — the one-line sketch of "admissible ⇒ optimal."
:::

::: src
出處 Source：AIMA §3.4–3.6 及作者觀點整合（「演算法＝frontier 排序鍵」統整、三問選型、A\* 最優性直覺為作者論述）。Author's synthesis based on R&N §3.4–3.6.
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

**jsurrea AIMA Visualizations — Chapter 03**（`jsurrea.github.io/aima-visualizations/chapter-03`，MIT）用 6 個互動模組覆蓋 §3.1–3.6：

| § | 模組 | 核心互動 | 學習點 |
|---|---|---|---|
| 3.1 | **Problem Formulation Builder** | 切換 Romania／8-puzzle／Vacuum，渲染六元件 ⟨S, s₀, A, T, G, c⟩ | 同一套形式化框架套不同領域；換 goal 看 G(s) 怎麼變 |
| 3.2 | **Interactive 8-Puzzle** | 手動滑格／打亂／BFS 解／逐步播放 | 181,440 個可達狀態的狀態空間具象化 |
| 3.3 | **Generic Search Tree Visualizer** | 狀態圖 ∥ 搜尋樹動態長出 ∥ 節點結構；切圖搜尋/樹搜尋 | explored set 擋重複；樹搜尋可能繞圈 |
| 3.4 | **Algorithm Comparison ＋ Romania Visualizer** | BFS/DFS/UCS/IDDFS 複雜度表（KaTeX）＋地圖逐步 | IDDFS＝BFS 時間 × DFS 空間 |
| 3.5 | **Heuristic Algorithm Visualizer** | Greedy(h) vs A\*(f=g+h) 並排跑 SLD-to-Bucharest | 同一張地圖看「只看 h」與「g+h」差在哪 |
| 3.6 | **Heuristic Lab** | 8×8 格：SLD／曼哈頓／不可採納(×1.5)；移動目標即時更新 h | 可採納性、主控、展開節點數長條圖（BFS vs A\*） |

**設計特點**：純函式演算法（`src/algorithms`，宣稱 100% 測試覆蓋）＋ KaTeX 公式 ＋ 逐步動畫 ＋ 把 h(n) 與 h\*(n) 並列讓「admissible」看得見。

::: en
The jsurrea AIMA Visualizations site (chapter-03, MIT) covers §3.1–3.6 with six interactive modules: (3.1) **Problem Formulation Builder** renders the six-tuple ⟨S,s₀,A,T,G,c⟩ across Romania/8-puzzle/Vacuum; (3.2) **Interactive 8-Puzzle** with manual sliding, BFS solve, step playback; (3.3) **Generic Search Tree Visualizer** showing state graph ∥ growing search tree ∥ node struct, toggling graph vs tree search; (3.4) **Algorithm Comparison + Romania Visualizer** with a KaTeX complexity table and step-through maps (IDDFS = BFS time × DFS space); (3.5) **Heuristic Algorithm Visualizer** running Greedy(h) vs A\*(f=g+h) side by side on SLD-to-Bucharest; (3.6) **Heuristic Lab**, an 8×8 grid toggling SLD / Manhattan / inadmissible heuristics with live h-values and a BFS-vs-A\* nodes-expanded chart.
:::

::: src
出處 Source：jsurrea, *AIMA Visualizations*, Chapter 03 — Solving Problems by Searching，開源 MIT，`github.com/jsurrea/aima-visualizations`（2026-12-07 閱覽），作者觀點重述。Open-source MIT project; author's paraphrase of visualisation content.
:::

**動畫互動 · Live Interactive**——下面直接嵌入 jsurrea 的 Ch03 互動頁，可當場操作（§3.1–3.6）：

<figure class="lesson-hero" style="margin-top:14px">
<iframe src="/acrobuster-lessons/aima-viz/chapter-03/" title="AIMA Ch03 互動視覺化 (jsurrea, MIT)" loading="lazy" style="width:100%;height:760px;border:3px solid #182046;border-radius:14px;background:#0A0A0F" allowfullscreen></iframe>
<figcaption>↑ 現場操作：滑 8-puzzle、看搜尋樹動態長出、比較 Greedy vs A*、在 Heuristic Lab 調啟發式看可採納性。載不出就<a href="/acrobuster-lessons/aima-viz/chapter-03/" target="_blank" rel="noopener">另開新視窗</a>。此動畫由 <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a>（MIT）建置後內嵌於本站，非本站作者原創。<span class="en">Interact live: slide the 8-puzzle, watch the search tree grow, compare Greedy vs A*, tune heuristics in the Heuristic Lab. If it does not load, <a href="/acrobuster-lessons/aima-viz/chapter-03/" target="_blank" rel="noopener">open in a new tab</a>. Built from <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a> (MIT) and self-hosted here; not this author's original work.</span></figcaption>
</figure>

## 練習題與解答 · Exercises & Answers

題目取自開源題庫 **aimacode/aima-exercises（MIT）**；解答為作者原創（該題庫 Ch3 尚無社群解答）。

**練習 3.1 — 為什麼 problem formulation 必須在 goal formulation 之後？**

> 因為「目標」決定了哪些世界細節**值得被建模**。goal formulation 挑定「什麼狀態算成功」；在此之前，你無從判斷該用多粗/多細的狀態表示、哪些動作相關、成本該怎麼量。先有目標（如「到 Bucharest」）才知道「城市層級的節點」就夠、不必建模油門角度。目標一換（如「觀光最多城市」），相關的狀態與動作就整組改變——所以形式化是**相對於某個目標**的最小抽象，順序不能反。

**練習 3.3 — 機器人走迷宮：形式化並估狀態空間，再重構。**

> **(1) 原始形式化**：狀態 =（位置, 朝向∈{N,E,S,W}）；動作 = 轉向到某方位、前進到撞牆為止。若迷宮離散成 c 個可走格，狀態空間 ≈ **4c**（連續位置則無限）。<br>
> **(2) 只在路口轉向**：既然只有在走廊交會處才需決策，狀態只保留「在哪個路口」＝ 4 ×（路口數），遠小於 4c。<br>
> **(3) 動作＝往某方向走到下一個轉彎點**：這樣「朝向」不再是狀態的一部分（由動作隱含），狀態 = 路口本身，空間降到 **路口數**（去掉 ×4）。<br>
> 教學點：**重構＝把與目標無關的細節抽掉**（連續位置→路口、消去朝向），在不丟解的前提下讓狀態空間數量級下降——呼應練習 3.1「形式化相對於目標」。

**練習 3.31 — heuristic path algorithm：f(n) = (2−w)·g(n) + w·h(n)。何時完備？何時最優（h 可採納）？w=0,1,2 各是什麼搜尋？**

> 把式子除以 (2−w)（w<2）得 f′ = g + [w/(2−w)]·h，即**加權 A\***，對 h 的權重 ε = w/(2−w)。<br>
> **w=0**：f=2g ∝ g → **UCS**（常數不影響排序）；完備且最優。<br>
> **w=1**：f=g+h → **A\***；完備，h 可採納則最優。<br>
> **w=2**：f=2h ∝ h → **Greedy**（純 h）；一般不完備、不最優。<br>
> **完備性**：0≤w<2 時 g 的權重 (2−w)>0，成本隨深度增長 → 完備（正步成本、局部有限圖）；w=2 忽略 g → 可能不完備。<br>
> **最優性**：加權 A\* 在 ε≤1 時最優，即 w/(2−w) ≤ 1 → **w ≤ 1**。故 **0≤w≤1 最優**；1<w<2 為有界次優（解成本 ≤ ε × 最優）。

::: en
Questions from the open-source **aimacode/aima-exercises (MIT)**; answers are the author's own (the bank has no community answers for Ch3). **3.1 — Why must problem formulation follow goal formulation?** The goal decides which world details are worth modelling: before fixing "what counts as success," you can't tell how coarse/fine a state representation to use, which actions matter, or how to measure cost. "Drive to Bucharest" makes city-level nodes sufficient; change the goal and the relevant states/actions change wholesale — formulation is the minimal abstraction *relative to a goal*. **3.3 — Robot in a maze.** (1) State = (position, heading∈{N,E,S,W}); size ≈ 4c for c discrete cells (infinite if continuous). (2) Decide only at junctions → state = junction, size = 4×(#junctions). (3) Action = "go in a direction to the next turning point" makes heading implicit → state = junction only, size = #junctions. Lesson: reformulation strips goal-irrelevant detail to cut the state space by orders of magnitude without losing solutions. **3.31 — Heuristic path algorithm f=(2−w)g+wh.** Dividing by (2−w) gives weighted A\* with weight ε=w/(2−w) on h. w=0 → UCS (complete, optimal); w=1 → A\* (complete, optimal if h admissible); w=2 → Greedy (generally neither). Complete for 0≤w<2 (g has positive weight); optimal for 0≤w≤1 (ε≤1); 1<w<2 is bounded-suboptimal.
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）Ch3 ex_1 / ex_3 / ex_31（2026-12-07 閱覽）；解答為作者原創，依 AIMA §3.1–3.6 概念推導。Questions © aima-exercises (MIT); answers authored here.
:::

## 一句話帶走 · Takeaway

先把問題形式化成五元件，求解就是在搜尋樹上擴展 frontier。別把 BFS/DFS/UCS/Greedy/A* 當五個演算法背——它們是同一套 GENERAL-SEARCH，差別只在 frontier 的排序鍵（FIFO / LIFO / g / h / g+h）。選演算法＝選排序鍵：有可採納 h 就用 A*（f=g+h，有方向又最優），沒 h 就看步成本與空間在 UCS／IDS 間選。

::: en
Formulate the problem as five components, then solving is expanding a frontier over the search tree. Don't memorize BFS/DFS/UCS/Greedy/A* as five algorithms — they're one GENERAL-SEARCH differing only in the frontier's ordering key (FIFO / LIFO / g / h / g+h). Choosing an algorithm = choosing the key: with an admissible h use A* (f=g+h, directed and optimal); without h, pick between UCS and IDS by step costs and memory.
:::
