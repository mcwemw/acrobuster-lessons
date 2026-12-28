---
id: "95"
slug: aima-ch04-complex-search
tag: AI/AIMA
title: "AIMA Ch04：複雜環境中的搜尋——放掉 Ch3 的兩個假設"
title_en: "AIMA Ch04: Search in Complex Environments — Dropping Chapter 3's Two Assumptions"
title_short: AIMA Ch04 複雜環境搜尋
summary: 我的統整觀點：整個 Ch4 就是把 Ch3 的兩個隱含假設各拿掉一個。放掉「記住整條路徑」→ 局部搜尋（只留當前點爬山；Hill/SA/Beam/GA 是同一套「評估鄰居→移動→控制隨機性」範本，差別只在隨機量與平行數這兩個旋鈕）。放掉「世界可觀察且確定、所以解＝固定動作序列」→ 狀態升級成 belief state、解升級成條件計畫（AND-OR 搜尋、sensorless、online）。
summary_en: "My unifying view: all of Ch4 is Chapter 3 minus one of two hidden assumptions each. Drop 'remember the whole path' → local search (keep only the current state and climb; Hill/SA/Beam/GA are one template — evaluate neighbours, move, control randomness — differing only in two knobs: amount of randomness and number of parallel states). Drop 'the world is observable and deterministic, so a solution is a fixed action sequence' → states become belief states and solutions become contingency plans (AND-OR search, sensorless, online)."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/95-aima-ch04-complex-search.png?v=1" alt="ACROBUSTER AIMA Ch04 圖卡：複雜環境＝放掉兩個假設。① 丟掉路徑、只留當前點→局部搜尋：Hill 爬山永遠挑最好的鄰居（零隨機→卡局部最佳）、SA 模擬退火以 e^(ΔE/T) 收壞步（溫度高亂走降溫變爬山）、Beam 局部束搜尋 k 條束並行爬、GA 基因演算法族群加交配加突變。局部搜尋是同一範本：評估鄰居→移動→調隨機性，旋鈕＝隨機量×平行數。② 看不清或不確定→狀態升級成 belief state、路徑升級成 AND-OR 條件計畫，未知環境則 online 邊走邊規劃" />
<figcaption>複雜環境＝把 Ch3 的兩個假設各拿掉一個：丟路徑→局部搜尋；丟「可觀察＋確定」→解變成 belief state 上的條件計畫。<span class="en">Complex environments = Chapter 3 minus one of two assumptions each: drop the path → local search; drop "observable + deterministic" → solutions become contingency plans over belief states.</span></figcaption>
</figure>

**先回憶 Ch3 的兩個隱含假設**——問題求解式搜尋之所以能用「展開搜尋樹、找一條路徑」，靠的是兩件事：

1. **記住整條路徑**：節點存 `{state, parent, action, cost}`，frontier＋explored 可能吃掉指數級記憶體。
2. **世界可觀察且確定**：代理人知道自己在哪個狀態、每個動作的結果唯一 → 所以「解」可以是一條**固定的動作序列**，離線算完照著走即可。

> 我的統整：**Ch4 的每一節，都是把這兩個假設其中一個拿掉之後、搜尋必須怎麼改寫。** 把這條主軸記住，八九個看似獨立的演算法就串成兩條線。

::: en
**Recall Chapter 3's two hidden assumptions.** Tree/graph search works by growing a search tree and returning a *path*, which relies on: (1) **remembering the whole path** — nodes store `{state, parent, action, cost}`, and frontier+explored can cost exponential memory; (2) **the world is observable and deterministic** — the agent knows its state and each action has a unique result, so a *solution can be a fixed action sequence* computed offline. My unifying point: **every section of Ch4 is what search must become once you drop one of these two assumptions.** Hold that axis and ~eight separate-looking algorithms collapse into two lines.
:::

::: src
出處 Source：Russell & Norvig, *Artificial Intelligence: A Modern Approach*, §4 開篇與 §3.3（對照古典搜尋假設），作者改寫重述與統整。Paraphrased/synthesised from R&N AIMA §4 intro & §3.3.
:::

---

**第一條線：放掉「記住整條路徑」→ 局部搜尋（§4.1–4.2）**——不要樹、不要路徑，只保留**當前狀態**（或一小把），用一個目標函數在「狀態地景（landscape）」上往高處爬：

| 演算法 | 怎麼動 | 隨機量旋鈕 | 平行數旋鈕 |
|---|---|---|---|
| 爬山 Hill-Climbing | 永遠移到最好的鄰居 | 無（全貪婪） | 1 |
| 模擬退火 Simulated Annealing | 以機率 e^(ΔE/T) 接受「變差」的一步 | 由溫度 T 控制，T 隨排程下降 | 1 |
| 局部束 Local Beam Search | 同時維持 k 個狀態，取所有後繼的 top-k | 可加隨機（stochastic beam） | k |
| 基因演算法 GA | 族群 ＋ 選擇 ＋ 交配 ＋ 突變 | 突變率 | 族群大小 N |

> 我的統整：**這四個不是四個演算法，是同一套範本「評估鄰居 → 移動 → 控制隨機性」轉兩個旋鈕的結果**——隨機量（0＝純爬山、∞＝隨機漫步）× 平行狀態數（1 → k → 整個族群）。爬山是「隨機＝0、平行＝1」的角落；GA 是「有突變、平行＝族群」的另一角。局部搜尋換來 O(1)～O(k) 記憶體，代價是**放棄完備性與最優性保證**（會卡在局部最佳、高原、山脊）。連續空間則把「挑鄰居」換成**梯度下降**（沿 −∇f 走，步長 α）。

::: en
**Line 1: drop "remember the path" → local search (§4.1–4.2).** No tree, no path — keep only the **current state** (or a few) and climb an objective over a state *landscape*. Hill-climbing always moves to the best neighbour (local optima / plateaux / ridges trap it). Simulated annealing accepts a worsening move with probability e^(ΔE/T), with temperature T lowered on a schedule. Local beam search keeps k states and retains the top-k successors. A genetic algorithm uses population + selection + crossover + mutation. My unifying point: these are **one template — evaluate neighbours, move, control randomness — with two knobs turned**: amount of randomness (0 = pure hill-climb, ∞ = random walk) × number of parallel states (1 → k → whole population). You gain O(1)–O(k) memory but **lose completeness and optimality guarantees**. In continuous spaces, "pick a neighbour" becomes **gradient descent** (step along −∇f with rate α).
:::

::: src
出處 Source：AIMA §4.1（hill climbing / simulated annealing / local beam / genetic algorithms）、§4.2（continuous spaces / gradient），作者改寫重述；「兩個旋鈕」統整為作者論述。Paraphrased from R&N §4.1–4.2; the "two-knob" unification is the author's framing.
:::

**為什麼純爬山會「卡住」——三種地形**——把目標函數想成一片高低起伏的**狀態地景**（橫軸＝狀態、縱軸＝好壞分數），純爬山＝隨機旋鈕轉到 0，**只接受「嚴格更好」的下一步**。以下三種地形都讓「下一步嚴格更好」不成立、或走不到，貪婪就停擺：

| 地形 | 是什麼 | 為什麼爬山會卡 | 怎麼脫困 |
|---|---|---|---|
| 局部最佳 Local optimum | 比所有鄰居高、但低於全域最高峰的小山頭 | 所有鄰居都更差 → 貪婪不肯下坡，停在「假山頂」誤以為到頂 | random-restart 換起點重爬；SA 以機率接受下坡翻過山谷 |
| 高原 Plateau | 一整片分數相等的平地（可能是「平的局部最佳」四周無出口，也可能是還能再上的「肩部 shoulder」） | 沒有「更好」只有「一樣」→ 無坡度可循；不准平移就當場停住，准平移又可能在平地上亂走迷路 | 允許**有限次** sideways move 走過肩部，設次數上限防原地繞圈 |
| 山脊 Ridge | 一道向上延伸但狹窄的斜脊（像一排並列的小山峰連成的稜線） | 脊是**斜著**往上，但鄰居只能沿座標軸走單步 → 從脊上任一點，每個單步鄰居都往下或持平，只能左右鋸齒、到不了脊頂 | SA／隨機接受非改善步斜切而上；或改用能「斜走」的 operator |

> 我的統整：三者其實是**同一個病**——貪婪只認「單步嚴格更好」。局部最佳是「沒有更好的鄰居」、高原是「沒有更好、只有一樣」、山脊是「有更好、但你一步走不到」。把隨機旋鈕從 0 轉大（random-restart／SA／sideways move），本質都是**買回「暫時變差、以換到更高處」的能力**——這正是下方〈為什麼要故意走壞步〉的根據。

::: en
**Why pure hill-climbing gets stuck — three landscape traps.** Picture the objective as a bumpy *state landscape* (x = state, y = score); pure hill-climbing = the randomness knob at 0, accepting only a *strictly better* next step. Three terrains break that. **Local optimum** — a peak higher than every neighbour but below the global peak; all neighbours are worse, so the greedy rule refuses to descend and halts at a false summit (escape: random-restart; SA accepting downhill moves to cross the valley). **Plateau** — a flat region of equal-scoring neighbours (a *flat local maximum* with no uphill exit, or a *shoulder* from which you can still climb); there is no "better", only "equal", so there is no gradient — the search halts, or, if sideways moves are allowed, wanders and can get lost (escape: allow a *bounded* number of sideways moves, capped to avoid looping). **Ridge** — a narrow crest that ascends *diagonally* while neighbours are axis-aligned single steps, so from any point on the ridge every available step goes down or stays level and the search zig-zags without reaching the top (escape: SA/random non-improving steps, or operators that can move diagonally). My point: all three are one disease — greed trusting only a single strictly-better step (local optimum = no better neighbour; plateau = no better, only equal; ridge = better exists but is one step out of reach). Turning the randomness knob up buys the ability to get temporarily worse in order to reach something higher — the basis for "why deliberately take bad steps" below.
:::

::: src
出處 Source：AIMA §4.1（hill-climbing 的 local maxima / plateaux / ridges 三種失效地形與 sideways move / random-restart），作者改寫重述。Paraphrased from R&N §4.1.
:::

---

**第二條線：放掉「可觀察＋確定」→ 解從序列升級成條件計畫（§4.3–4.5）**——當動作結果不唯一、或代理人看不清自己在哪，「一條路徑」不夠用：

- **不確定動作（§4.3）**：`Result(s,a)` 是一個**狀態集合**。解不再是序列，而是 **AND-OR 樹**上的**條件計畫**：OR 節點＝代理人選動作、AND 節點＝環境可能給的每個結果都要有對策（`[Suck, if State=5 then [Right, Suck] else []]`）。
- **部分可觀察 / 無感測（§4.4）**：代理人不知道確切狀態，只知道「可能在這幾個狀態裡」＝ **belief state（信念狀態）**。搜尋改在 belief state 空間進行；每個動作讓這個集合收縮或移動（無感測吸塵器：{1..8} 經 [Left,Suck,Right,Suck] 收縮到目標）。
- **未知環境 / 線上搜尋（§4.5）**：地圖事前未知，不能先算完再走 → **邊走邊規劃**（online）。ONLINE-DFS 探索並回溯建圖；**LRTA\***（Learning Real-Time A\*）邊走邊更新狀態的 H 值估計，把「被騙進死路」的經驗學進啟發式。

> 我的統整：這條線的升級是一致的——**「狀態」→「狀態的集合（belief state）」、「路徑」→「帶 if 的條件計畫」、「離線算完」→「線上邊走邊算」**。不確定性越強，解的結構就越從「直線」長成「樹」。

::: en
**Line 2: drop "observable + deterministic" → solutions become contingency plans (§4.3–4.5).** When an action's result isn't unique, `Result(s,a)` is a **set of states**, and the solution is a **contingency plan** over an **AND-OR tree**: OR nodes are the agent's action choices, AND nodes require a branch for *every* possible environment outcome. When the agent can't see its exact state, it tracks a **belief state** (the set of states it might be in) and searches in belief-state space; each action shrinks or shifts that set (sensorless vacuum: {1..8} → goal via [Left,Suck,Right,Suck]). When the map is unknown, it must **plan while acting** (online): ONLINE-DFS explores and backtracks; **LRTA\*** updates per-state H-estimates as it moves, learning its way out of local minima. The upgrade is uniform: **state → set of states (belief state); path → plan with `if`; offline → online.**
:::

::: src
出處 Source：AIMA §4.3（nondeterministic actions / AND-OR search）、§4.4（partially observable / belief states / sensorless）、§4.5（online search / LRTA\*），作者改寫重述。Paraphrased from R&N §4.3–4.5.
:::

## 為什麼重要 · Why it matters

Ch3→Ch4 是「古典假設」如何一步步鬆綁的分水嶺，也是後面 Ch12（不確定下的決策）、Ch17（MDP/POMDP）的前奏。考試與工程都靠同一條判斷鏈。

**選方法（PREP 論述結構）**

> **Point（論點）**：拿到一個搜尋問題，第一個該問的不是「用哪個演算法」，而是「**Ch3 的哪個假設在這裡不成立？**」
>
> **Reason（理由）**：因為 Ch4 的方法就是沿這兩個假設的失效分線鋪開的——記憶體撐不住整棵樹（丟假設 1）走局部搜尋；動作不確定或看不清狀態（丟假設 2）走 belief/AND-OR/online。先定位失效的假設，方法自己浮出來。
>
> **Example（例證）**：解空間巨大、只要一個「夠好」的完整配置（n 皇后、排程、VLSI 佈局）→ 狀態＝完整配置、丟路徑 → **局部搜尋**（有平滑地景用 SA、要跳出局部最佳用 random-restart 或 GA）。動作會滑掉/出錯（erratic vacuum、機器人抓取）→ **AND-OR 條件計畫**。裝不起感測器、要保證成功（sensorless 製造）→ **belief-state 搜尋**。地圖事前未知（探索未知迷宮、網路爬取）→ **online + LRTA\***。
>
> **Point（結論）**：把「選演算法」換成「**先問哪個假設破了**」，Ch4 的九個方法就從一張要背的清單，變成兩條可以推導的分線。

> **為什麼局部搜尋要「故意走壞步」**：純爬山一遇局部最佳就停，因為所有鄰居都更差。SA 用溫度允許偶爾下坡、翻過小山脊去找更高峰；溫度照排程降→後期退化成純爬山鎖定收斂。這就是「隨機量旋鈕」存在的理由——**用可控的隨機換取跳出局部最佳的能力**。

::: en
Ch3→Ch4 is where the classical assumptions loosen one at a time, and a prelude to decision-making under uncertainty (Ch12) and MDP/POMDP (Ch17). **P-R-E-P:** **Point** — the first question on a search problem isn't "which algorithm" but "**which Chapter-3 assumption fails here?**" **Reason** — Ch4's methods are laid out exactly along those two failure lines: memory can't hold the tree (drop assumption 1) → local search; actions are nondeterministic or the state is hidden (drop assumption 2) → belief/AND-OR/online. **Example** — huge space needing one good complete configuration (n-queens, scheduling, VLSI layout) → local search (SA on smooth landscapes, random-restart or GA to escape local optima); actions that slip/err → AND-OR contingency plans; no sensors but must guarantee success → belief-state search; unknown map → online + LRTA\*. **Point** — replacing "pick an algorithm" with "ask which assumption broke" turns nine methods into two derivable lines. Why local search deliberately takes bad steps: pure hill-climbing halts at a local optimum; SA's temperature allows occasional downhill moves to cross ridges toward higher peaks, then cools into pure hill-climbing to lock convergence — that's the point of the "randomness knob": controlled randomness buys escape from local optima.
:::

::: src
出處 Source：AIMA §4.1–4.5 及作者觀點整合（「先問哪個假設破了」選型軸、「兩個旋鈕」統整為作者論述）。Author's synthesis based on R&N §4.1–4.5.
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

**jsurrea AIMA Visualizations — Chapter 04**（MIT）用 9 個互動模組覆蓋 §4.1–4.5，正好對應上面兩條線：

| § | 模組 | 核心互動 | 學習點 |
|---|---|---|---|
| 4.1 | **Hill Climbing** | 在離散地景上看當前點、鄰居、局部最佳偵測 | 為什麼純爬山會停在局部最佳 |
| 4.1 | **Simulated Annealing** | 溫度排程 ＋ 以 e^(ΔE/T) 接受壞步 | 「隨機量旋鈕」如何翻過山脊 |
| 4.1 | **Genetic Algorithm** | 選擇／單點交配／位元突變逐代演化 | 平行數旋鈕拉到「族群」的樣子 |
| 4.1.3 | **Local Beam Search** | 同時追 k=3 條束，每輪留 top-k | 束搜尋 ≠ k 條獨立爬山（資訊共享） |
| 4.2 | **Gradient Descent** | 最小化 f(x)=(x−3)²+2·sin(5x)，拖 α 滑桿 | 連續空間：步長太大會震盪/發散 |
| 4.3 | **AND-OR Search（erratic vacuum）** | 8 狀態不確定世界的 AND-OR 樹（OR＝選擇、AND＝環境） | 解為什麼從序列長成樹 |
| 4.4 | **Sensorless Belief State** | belief state 上的 BFS：{1..8}→{7,8} | [Left,Suck,Right,Suck] 怎麼收縮信念集合 |
| 4.5 | **Online DFS Agent** | 未知 3×3 迷宮邊走邊建圖、回溯 | 線上搜尋為何要物理回溯 |
| 4.5 | **LRTA\*** | 同迷宮上更新 H 值、繞開局部極小 | 把「踩雷」學進啟發式估計 |

::: en
The jsurrea AIMA Visualizations site (chapter-04, MIT) covers §4.1–4.5 with nine modules matching the two lines above: Hill Climbing (local-optimum detection), Simulated Annealing (temperature schedule, e^(ΔE/T) acceptance), Genetic Algorithm (selection/crossover/mutation over generations), Local Beam Search (k=3 beams sharing information), Gradient Descent (minimising f(x)=(x−3)²+2·sin(5x) with an interactive step-size α), AND-OR Search on the erratic vacuum world (OR = agent choice, AND = environment outcome), Sensorless Belief-State search ({1..8}→{7,8} via [Left,Suck,Right,Suck]), Online DFS on an unknown 3×3 maze, and LRTA\* updating H-values to escape local minima.
:::

::: src
出處 Source：jsurrea, *AIMA Visualizations*, Chapter 04 — Search in Complex Environments，開源 MIT，`github.com/jsurrea/aima-visualizations`（2026-12-07 閱覽），作者觀點重述。Open-source MIT project; author's paraphrase of visualisation content.
:::

**動畫互動 · Live Interactive**——下面直接嵌入 jsurrea 的 Ch04 互動頁，可當場操作（§4.1–4.5）：

<figure class="lesson-hero" style="margin-top:14px">
<iframe src="/acrobuster-lessons/aima-viz/chapter-04/" title="AIMA Ch04 互動視覺化 (jsurrea, MIT)" loading="lazy" style="width:100%;height:760px;border:3px solid #182046;border-radius:14px;background:#0A0A0F" allowfullscreen></iframe>
<figcaption>↑ 現場操作：看爬山卡在局部最佳、拖模擬退火的溫度排程、跑基因演算法的交配與突變、調梯度下降的步長 α 看收斂/發散、展開 erratic vacuum 的 AND-OR 樹、看無感測 belief state 收縮、比較 Online DFS 與 LRTA*。載不出就<a href="/acrobuster-lessons/aima-viz/chapter-04/" target="_blank" rel="noopener">另開新視窗</a>。此動畫由 <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a>（MIT）建置後內嵌於本站，非本站作者原創。<span class="en">Interact live: watch hill-climbing stall at a local optimum, drag the SA temperature schedule, run GA crossover/mutation, tune the gradient-descent step α for convergence vs divergence, expand the erratic-vacuum AND-OR tree, watch the sensorless belief state shrink, and compare Online DFS with LRTA*. If it does not load, <a href="/acrobuster-lessons/aima-viz/chapter-04/" target="_blank" rel="noopener">open in a new tab</a>. Built from <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a> (MIT) and self-hosted here; not this author's original work.</span></figcaption>
</figure>

## 練習題與解答 · Exercises & Answers

題目取自開源題庫 **aimacode/aima-exercises（MIT）** Ch4。**出處分級**：練習 4.2 題庫有官方作者解 authorsanswer，本卡解已比對、與官方一致（離散組裝＋連續關節角 ±10°、懲罰能量、擾動 move）；4.1 / 4.7 題庫**僅有社群解、無官方作者解**，本卡解為作者依 §4.1–4.4 推導。

**練習 4.1 — 下列每個特例會退化成什麼演算法？** 〔社群解 community；本卡解為作者推導〕

> **(1) 局部束搜尋 k=1**：只維持一個狀態、每輪取其後繼的 top-1 → 就是**爬山（hill-climbing）**。<br>
> **(2) 局部束搜尋：單一初始狀態、保留狀態數無上限**：不丟任何後繼、整個邊界逐層展開 → 就是**廣度優先搜尋（BFS）**。<br>
> **(3) 模擬退火 T=0（且省略終止測試）**：接受壞步的機率 e^(ΔE/T)→0，只接受不變差的移動 → **（第一選擇/隨機版）爬山**；永不下坡。<br>
> **(4) 模擬退火 T=∞**：e^(ΔE/T)→1，任何一步都照單全收 → **隨機漫步（random walk）**，完全不受目標函數引導。<br>
> **(5) 基因演算法族群 N=1**：沒有第二個體可交配，只剩突變作用在單一個體上 → 退化成一種**隨機突變爬山／隨機漫步**（視選擇壓力而定）。<br>
> 教學點：這題正是「兩個旋鈕」的最佳註腳——把隨機量（T）與平行數（k、N）轉到極端，整個局部搜尋家族就彼此塌陷成對方。

**練習 4.2 — 真實積木鐵軌（容許 ±10° 旋轉誤差）如何形式化成模擬退火可解？** 〔✅ 官方作者解 authorsanswer，已比對一致〕

> **狀態**：一個完整的鐵軌佈置＝每段軌道的位置與連接角度（連續變數，每個接點容許 [−10°,+10°]）。<br>
> **目標函數（要最小化的「能量」）**：把「軌道不閉合／接點對不齊／軌道交疊」量化成懲罰總和——例如各接點實際角度與理想角度的偏差平方和 ＋ 迴圈未閉合的缺口距離。閉合且無衝突＝能量 0。<br>
> **鄰居（move）**：隨機挑一個接點，對其角度加一個小擾動（在 ±10° 內）或微調某段位置。<br>
> **SA 流程**：以 e^(ΔE/T) 接受讓能量上升的擾動，溫度照排程下降 → 早期容許大幅重排跳出「局部卡死」的佈局，後期鎖定微調使接點收斂到容許誤差內。<br>
> 教學點：連續容差問題之所以適合 SA，正因為解空間有很多「差一點點就閉合」的局部最佳，需要可控隨機去跨過。

**練習 4.7 — 無感測問題：已知每個物理狀態 s 的真實最優成本 h\*(s)，求 belief state b 的可採納啟發式 h(b) 並證明。** 〔社群解 community；本卡解為作者推導〕

> **構造**：令 **h(b) = max₍s∈b₎ h\*(s)**。<br>
> **為何不是 min 或總和**：無感測問題的「解」是一串動作，必須把 b 裡**每一個**物理狀態都帶到目標。因此真實求解成本 ≥ 其中最難那個狀態單獨求解的成本，即 ≥ max₍s∈b₎ h\*(s)。<br>
> **可採納性證明**：設 b 的真實最優無感測成本為 h\*(b)。任何解 b 的動作序列，限制到單一 s∈b 上也會把 s 帶到目標，所以其長度 ≥ h\*(s) 對每個 s 成立 → h\*(b) ≥ max₍s∈b₎ h\*(s) = h(b)。故 h(b) 不高估，**可採納**。<br>
> **準確度評論**：當 b 內各狀態的最優解彼此「相容」（同一串動作能一起解）時，這個下界很緊；當它們需要互相矛盾的動作時，max 會明顯低估真實成本（真實成本可能遠大於任一單點），此時啟發式偏鬆、引導力變弱。

::: en
Questions from the open-source **aimacode/aima-exercises (MIT)** Ch4; answers are the author's own derivations from AIMA §4.1–4.4. **4.1 — Degenerate cases:** (1) local beam with k=1 → **hill-climbing**; (2) local beam, one initial state, unlimited retained states → **breadth-first search**; (3) simulated annealing with T=0 → **(first-choice/stochastic) hill-climbing** (never accepts a worse move); (4) SA with T=∞ → **random walk** (accepts every move, ignores the objective); (5) GA with population N=1 → degenerates to **random-mutation hill-climbing / random walk** (no partner to cross over with). This is the clearest illustration of the "two knobs": push randomness (T) and parallelism (k, N) to extremes and the local-search family collapses into one another. **4.2 — Railway with ±10° slack via SA:** state = full track layout (each joint's position and angle, continuous within ±10°); objective (energy) = sum of penalties for misalignment, overlap, and gap in the unclosed loop (0 when closed and conflict-free); move = perturb one joint's angle within ±10° or nudge a segment; accept energy-increasing perturbations with probability e^(ΔE/T), cooling on a schedule so early large rearrangements escape stuck layouts and late fine-tuning converges within tolerance. **4.7 — Admissible h for sensorless search given h\*(s):** take **h(b) = maxₛ∈b h\*(s)**. A sensorless solution must drive *every* physical state in b to a goal, so its true cost h\*(b) ≥ h\*(s) for each s (restrict the plan to any single s) → h\*(b) ≥ maxₛ∈b h\*(s) = h(b); thus h(b) never overestimates and is **admissible**. Accuracy: tight when the states' optimal plans are mutually compatible, loose (a significant underestimate) when they demand conflicting actions.
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）Ch4（`4-Beyond-Classical-Search`）ex_1 / ex_2 / ex_7（2026-12-28 核對官方解狀態）。**ex_2 題庫有官方作者解 authorsanswer，本卡解已比對、與官方一致**（官方亦以離散組裝空間＋連續關節角 ±10° 定義狀態、懲罰函數含交疊/缺口/角度偏差、move 為連結/解連結/調角）；**ex_1 / ex_7 僅社群解、無官方**，本卡解為作者依 §4.1–4.4 推導。Questions © aima-exercises (MIT); ex_2 matches the authors' official solution, ex_1/7 community-only (author-derived).
:::

## 一句話帶走 · Takeaway

Ch4 不是九個新演算法，是把 Ch3 的兩個假設各拆一個：丟掉「記住整條路徑」→ 局部搜尋（Hill/SA/Beam/GA 是同一套範本轉「隨機量×平行數」兩個旋鈕）；丟掉「可觀察＋確定」→ 狀態變 belief state、解變 AND-OR 條件計畫、離線變 online。拿到問題先問「**哪個假設破了**」，方法自己浮出來。

::: en
Ch4 isn't nine new algorithms — it's Chapter 3 minus one of two assumptions each: drop "remember the whole path" → local search (Hill/SA/Beam/GA are one template turned by two knobs: randomness × parallelism); drop "observable + deterministic" → states become belief states, solutions become AND-OR contingency plans, offline becomes online. Given a problem, first ask "**which assumption broke**" and the method surfaces itself.
:::
