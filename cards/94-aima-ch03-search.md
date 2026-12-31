---
id: "94"
slug: aima-ch03-search
tag: AI/AIMA
title: "AIMA Ch03：問題求解式搜尋——所有搜尋都是同一套，差別只在 frontier 怎麼排"
title_en: "AIMA Ch03: Solving Problems by Searching — All Search Is One Algorithm; Only the Frontier Ordering Differs"
title_short: AIMA Ch03 搜尋＝frontier 排序
summary: 把問題形式化成五元件後，求解就是在搜尋樹上擴展 frontier。我的統整觀點：BFS、DFS、UCS、Greedy、A\* 不是五個演算法，是同一套 GENERAL-SEARCH 換了 frontier 的排序鍵——FIFO / LIFO / g / h / g+h。A\* 用 f=g+h、搭 admissible 啟發式，就同時拿到「衝向目標」與「成本最優」。
summary_en: "Once a problem is formulated as five components, solving it is expanding a frontier over the search tree. My unifying view: BFS, DFS, UCS, Greedy, A\* aren't five algorithms — they're one GENERAL-SEARCH with different frontier ordering keys (FIFO / LIFO / g / h / g+h). A\* uses f=g+h with an admissible heuristic to get both goal-pull and cost-optimality."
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

---

**每個演算法配一個生活例子**——把七個演算法各綁一個「一看就懂」的場景：

| 演算法 | 一句話例子 |
|---|---|
| **BFS**（先來先展開，一層一層） | 社群「幾度人脈」找最短關係鏈：每多一層就是多一跳，一層層往外擴，第一次碰到對方就是最少跳數。 |
| **UCS**（挑已走 g 最小，＝Dijkstra） | 開車找**最少里程**，而每條路段公里數不同：永遠先展開「目前累積里程最短」的那條。 |
| **DFS**（挑最深的、一路走到底） | 走迷宮一條路走到撞牆，再退回上一個岔路換下一條；或檔案總管往資料夾深處一層層鑽進去找檔。 |
| **DLS 深度限制**（DFS ＋ 只准走 ℓ 層） | 西洋棋「只往下想 4 步」就停；或網路爬蟲「只爬到第 3 層連結」不再深入。 |
| **IDS 迭代加深**（DLS 把 ℓ 從 1 逐層加大） | 不知道迷宮出口多深、記憶體又有限：先找「1 步內有沒有」、再「2 步內」、再「3 步內」…逐層放寬。 |
| **Greedy**（只挑估計 h 最小） | 即時遊戲 NPC 只顧「朝玩家的方向直線衝」，不管前面會不會撞牆繞遠——快，但常不是最短。 |
| **A\***（挑 f＝g＋h 最小） | GPS 導航算最短路：把**已開的里程 g** ＋ **到終點的直線距離 h** 加起來排序；8-puzzle 解法也靠它。 |

::: en
**One example per algorithm** — each of the seven tied to a scene you can picture:

| Algorithm | One-line example |
|---|---|
| **BFS** (first-in first-expanded, layer by layer) | "Degrees of connection" shortest chain: each extra layer is one more hop; expand outward layer by layer, the first time you reach the person is the fewest hops. |
| **UCS** (pick smallest travelled g = Dijkstra) | Driving for **fewest kilometres** where road segments differ in length: always expand the route with the smallest running distance so far. |
| **DFS** (pick the deepest, follow to the end) | Walking a maze down one path until you hit a wall, then backtrack to the last fork; or a file explorer drilling deep into folders to find a file. |
| **DLS depth-limited** (DFS + only ℓ levels) | Chess "look only 4 moves ahead" then stop; or a crawler that only follows links 3 levels deep. |
| **IDS iterative deepening** (DLS with ℓ grown 1,2,3…) | Maze exit of unknown depth with limited memory: try "within 1 step," then "within 2," then "within 3"… widening each round. |
| **Greedy** (pick smallest estimate h) | A game NPC just charging straight toward the player, ignoring walls that force a detour — fast, but often not shortest. |
| **A\*** (pick smallest f = g+h) | GPS shortest-route: rank by **kilometres driven g** + **straight-line distance to goal h**; the 8-puzzle solver uses it too. |
:::

::: src
出處 Source：各演算法定義見 AIMA §3.4–3.6；對應的生活例子為作者自編。Algorithm definitions from R&N §3.4–3.6; the everyday examples are the author's own.
:::

## 為什麼重要 · Why it matters

這一章是全書搜尋線（Ch3→Ch4 local、Ch5 對抗、Ch6 CSP）的根。考試與工程都靠同一條判斷鏈。

**選演算法（PREP 論述結構）**

**先講白話：這一步到底在「選」什麼？**　電腦要自己從起點找到終點（地圖上的一條路、拼圖的一組解）。做法是：從起點開始，把「下一步可能到的地方」一個個攤開來試，直到碰到終點。問題是——**同一時間通常有好幾個地方可以試，要先試哪一個？** 這個「先試哪個」的規則，就是搜尋演算法之間的**全部**差別。所以「選演算法」其實是**選一條『先試哪個』的規則**，不是去背五支不同的程式。

**先認識幾個詞（完全白話版）**

- **狀態**：世界現在的樣子（你人在哪座城市、拼圖現在怎麼排）。
- **待探清單（frontier）**：已經看到、但還沒輪到去展開的地方。搜尋的每一步＝從這張清單挑一個出來展開。
- **展開**：把某個地方「再走一步能到哪」全列出來，加進待探清單。
- **g（已走成本）**：從起點到這個地方，目前**實際**走了多少。
- **h（估計剩餘，又叫「啟發式 heuristic」）**：站在某個地方，**猜**「從這裡到終點大概還要多遠」。是快速估計值，不保證準、也不是真值。
  - **它在判斷什麼？** 不是判斷「對或錯」，而是**替待探清單裡每個候選地方各打一個『看起來離終點多近』的分數**，好讓演算法決定**下一個先試誰**——分數看起來越近的、越優先試。換句話說，h 是在替「要往哪個方向走」給方向感。
  - **h 具體是什麼？要看問題：** 地圖導航的 h ＝ 兩點**直線距離**（不管路多彎，拉一條直線量幾公里）；8-puzzle 的 h ＝ **曼哈頓距離**（每一塊離它該在的位置，橫向＋縱向還差幾格，全部加起來）。同一個問題可以有好幾種 h，估得越貼近真實、又不高估，搜尋就越省力。
- **admissible（可採納）**：這個 h 的猜測**永遠不會比真實距離大**（只會剛好或低估）。這點是關鍵——正因為它從不把「還要走多遠」講得比實際更樂觀，A\* 才不會被哄著跳過一條其實更短的路。
- **step cost（步成本）**：走一步要付的代價（公里、時間，或固定都算 1）。
- **完備**：只要有解，一定找得到；**最優**：找到的那條一定是最便宜的。

> **Point（論點）**：拿到一個問題別急著回想五個演算法。先走一條**三問決策階梯**，答案會自己浮出來：**① 有沒有可採納的 h（猜離終點多遠、而且從不高估）？② 每一步的成本相不相等？③ 記憶體夠不夠、解可能多深？**
>
> **Reason（理由）**：因為五個搜尋本來就是同一套骨架（都在「展開待探清單裡的一個地方」），只差**先挑哪一個**的規則。所以「選演算法」＝「選這條挑選規則」——而規則要照 g（已走）、h（估剩）、g+h 還是純粹先來後到，恰好由上面三問決定：**有 h 才談得上把 h 放進規則裡；步成本不等才需要按 g 排；記憶體緊才需要用「逐層加深」換空間。** 三問不是口訣，是把規則逼出來的因果鏈。
>
> **決策流程（把三問分解成可照做的步驟）**：
>
> 0. **先把問題寫成五元件**（起點／可做的動作／做了到哪／怎樣算到終點／每步成本）——沒這一步，就沒有「空間」可搜。
> 1. **問 h**：有沒有可採納的 h（從不高估剩餘）？
>     - 有 → **1a 要保證走到最短嗎？** 要 → **A\***（規則＝挑 f=g+h 最小）；只趕時間、容忍不是最短 → **Greedy**（規則＝挑 h 最小）。→ 完成。
>     - 沒有 → 進第 2 步。
> 2. **問步成本**：每一步成本都相等嗎？
>     - 不等 → **UCS**（規則＝挑 g 最小，等於 Dijkstra）。→ 完成。
>     - 相等 → 進第 3 步。
> 3. **問空間**：記憶體存得下「整整一層」的待探清單嗎（或解會不會很深）？
>     - 存得下 → **BFS**（規則＝先來先展開，一層一層往下）。
>     - 存不下／可能很深 → **IDS**（先限制只走 ℓ 層的深入搜，ℓ 從 1 逐層加大）。
>
> **完成＝選定了「先挑哪個」的規則。**

**手把手跑一遍 A\*（用真數字，看規則怎麼運作）**

一張小地圖：起點 **A**、終點 **G**，中間兩座城市 **B**、**C**。道路（數字＝該路段公里＝step cost）：

| 路段 | 公里 |
|---|---|
| A→B | 1 |
| A→C | 1 |
| B→G | 5 |
| C→G | 2 |

- 兩條可能的路：**A→C→G ＝ 1+2 ＝ 3 公里**（較短）、A→B→G ＝ 1+5 ＝ 6 公里。
- 每個地方「直線距離」估計 h（都 ≤ 真正還要走的，所以 admissible）：h(A)=3、h(B)=4、h(C)=2、h(G)=0。
- A\* 的規則：每次從待探清單挑 **f ＝ g＋h 最小**的那個展開。

1. 待探清單：`{ A：f = 0+3 = 3 }`。挑 **A**。
2. 展開 A，生出 B 和 C：B `g=1, h=4, f=5`、C `g=1, h=2, f=3`。清單：`{ B:5, C:3 }`。挑 **C**（f=3 比 5 小）。
3. 展開 C，生出 G：`g=1+2=3, h=0, f=3`。清單：`{ B:5, G:3 }`。挑 **G**（f=3）。**碰到終點！**

**結果：A→C→G，總長 3 公里＝最短路。** 關鍵看點：**B（f=5）從頭到尾沒被展開過**——h 給的方向感，讓 A\* 自動略過那條繞遠的路。這就是「又快又保證最短」的具體長相。
（對照 **Greedy**：它只看 h、不看 g。萬一某個地方的 h 把繞遠方向誤看成「比較近」，它會一頭栽進去、不保證最短；A\* 因為把實際走過的 g 一起加進來，不會被這種估計騙到。）

> **Example（四個真實情境，每個都照上面步驟跑一遍，並說明為何不選其他）**：
>
> **① 開車導航（Google Maps 類）**　**問①有 h 嗎？** 有：兩點直線距離（實際道路只會更繞，所以直線距離從不高估 ⇒ admissible）——第一問就命中。**→ A\*。** 為何不 UCS？UCS 只看已走的 g、沒有「該往哪走」的方向感，會朝四面八方均勻鋪開；有了直線距離當方向，A\* 要試的地方少很多。為何不 Greedy？只看估計會為了貼近終點而繞遠、不保證最短。
>
> **② 社群「幾度人脈」／捷運最少轉乘**　**問①有 h 嗎？** 沒有——你根本不知道任兩人還差幾層關係。這條路直接斷，落到 **問②步成本等嗎？** 等：每一跳都算 1。**→ BFS。** 成本都相等時，一層一層往外找，第一個碰到目標的就是最少跳數，連 g 都不用算。為何不 UCS？成本全相等時 UCS 會退化成 BFS，多算一個 g 是白費力。
>
> **③ 8-puzzle 滑塊拼圖**　**問②步成本等嗎？**（先放一下問①）每滑一步都算 1，等——但這種拼圖可達狀態多達 181,440 種，只靠「一層一層找」（BFS）會先把記憶體塞爆。回頭補 **問①有 h 嗎？** 有：曼哈頓距離（每塊離它該在的位置還差幾格加總），admissible。**→ A\*。** 這裡選 A\* 不是為了最短（BFS 也最短），而是**為了跑得完**：h 把要試的狀態數壓下來，這是「跑得出來 vs 記憶體爆掉」的差別。
>
> **④ 排班／拼圖只要「找到任何一個可行解」且記憶體吃緊**　**問①有 h 嗎？** 沒有。**問②步成本？** 不重要（只要可行、不要求最短）。真正的限制在 **問③記憶體夠嗎？** 緊，而且解的深度有上限。**→ IDS。** 為何不 BFS？BFS 要同時存住整整一層，地方一多記憶體就爆；IDS 只存「目前這條往下鑽的路」，用少很多的記憶體拿到同樣「有解一定找得到」。為何不純深入搜（DFS）？DFS 遇到繞圈或無底深度會卡死找不到；IDS 從淺到深逐層放寬，正好補掉這個洞。
>
> **Point（結論）**：記住「演算法＝那條『先挑哪個』的規則」，五選一就塌縮成**一條三問查表**——先看有沒有 h（有→A\*；只趕時間、容忍不是最短→Greedy），沒 h 再看步成本（不等→UCS），最後看空間（成本相等又記憶體緊→IDS，否則 BFS）。不必死背每個的完備性／最優性，它們全是這條規則推出來的結果。

> **A\* 為什麼保證最短？（一句話直覺）**：因為規則是挑 f=g+h 最小、而 h 從不高估，所以**第一次把終點從清單挑出來時，不可能還有另一條更便宜卻沒試過的路**——真有的話，那條路的 f 會更小、早就先被挑走了。這就是「h 不高估 ⇒ 保證最短」的證明骨架。

::: en
This chapter roots the whole search line (Ch4 local, Ch5 adversarial, Ch6 CSP). Exam/engineering use one decision chain.

**Plain version — what are you even "choosing"?** The computer has to find its own way from a start to a goal (a route on a map, a solution to a puzzle). It does this by starting at the start and laying out "where one more step could take me," one place at a time, until it hits the goal. The catch: usually several places are waiting to be tried at once — **which one do you try first?** That "which first" rule is the *entire* difference between search algorithms. So "choosing an algorithm" really means **choosing a 'which-to-try-first' rule**, not memorizing five different programs.

**A few words in plain English:** **state** = what the world looks like now (which city you're in, how the puzzle sits). **frontier** = the to-try list: seen but not yet expanded. **expand** = list out "one more step from here" and add them to the to-try list. **g** = how far you've *actually* travelled from the start to here. **h** (the *heuristic*) = a *guess*, from where you stand, of how much farther to the goal — a quick estimate, not the truth. *What is it judging?* Not right-vs-wrong: it gives every candidate place on the to-try list a "how close to the goal does this look" score, so the algorithm can decide *which to try next* — lower-looking scores go first. It supplies a sense of direction. *What is h concretely? Depends on the problem:* for map navigation h = straight-line distance (a ruler-straight line, ignoring how roads bend); for the 8-puzzle h = Manhattan distance (for each tile, the row+column gap to where it belongs, summed). One problem can have several h's; the closer to the truth without overestimating, the less work. **admissible** = that guess is *never bigger than the real distance* (only equal or an underestimate) — because it never sounds more optimistic than reality, A\* can't be talked into skipping a genuinely shorter path. **step cost** = what one step costs (km, time, or just 1). **complete** = if a solution exists, it will be found; **optimal** = the one found is the cheapest.

**P-R-E-P:** **Point** — don't reach for five algorithms; walk a **three-question ladder**: ① is there an admissible h (a guess of distance-to-goal that never overestimates)? ② are the step costs equal? ③ is memory tight / can the solution be deep? **Reason** — the five searches are one shared skeleton (all just "expand one place from the to-try list"); they differ only in *which one to pick first*. So "choosing an algorithm" = "choosing that pick rule," and the three questions fix it: you can only put h in the rule if you *have* an h; you only need g when step costs differ; you only trade down to iterative deepening when memory is tight.

**Decision procedure (steps you can follow):** 0. Write the problem as five components (start / actions / where-each-leads / goal test / step cost) — no state space otherwise. 1. *h?* admissible h available? Yes → 1a *need shortest guaranteed?* yes → **A\*** (rule = pick smallest f=g+h); only want speed, tolerate non-shortest → **Greedy** (rule = pick smallest h). Done. No → step 2. 2. *step cost?* all equal? Unequal → **UCS** (pick smallest g = Dijkstra). Done. Equal → step 3. 3. *space?* can memory hold a whole layer of the to-try list (or is the solution deep)? Fits → **BFS** (first-in first-expanded, layer by layer). Tight / deep → **IDS** (depth-limited search with the limit ℓ grown 1, 2, 3…). Done = the pick rule is chosen.

**Work A\* by hand (real numbers).** Tiny map: start **A**, goal **G**, two cities **B**, **C** in between. Roads (number = km = step cost): A→B 1, A→C 1, B→G 5, C→G 2. Two routes: **A→C→G = 3 km** (shorter), A→B→G = 6 km. Straight-line guesses h (all ≤ true remaining, so admissible): h(A)=3, h(B)=4, h(C)=2, h(G)=0. A\*'s rule: each turn pick the smallest **f = g+h**. (1) to-try `{A: f=0+3=3}` → pick A. (2) expand A → B `g1,h4,f5`, C `g1,h2,f3`; to-try `{B:5, C:3}` → pick **C** (3<5). (3) expand C → G `g=3,h0,f3`; to-try `{B:5, G:3}` → pick **G**. **Hit the goal: A→C→G, 3 km = shortest.** The point to notice: **B (f=5) was never expanded** — h's sense of direction let A\* skip the detour. That's what "fast *and* guaranteed shortest" looks like concretely. (Contrast **Greedy**: it looks only at h, not g; if some place's h makes a detour *look* closer it dives in and may not find the shortest — A\* isn't fooled because it adds the real travelled g.)

**Example (four real scenarios, each run through the steps, with why-not-the-others)** — **① Car navigation (Google-Maps-style):** *Q1 h?* Yes — straight-line distance (real roads only go longer, so it never overestimates ⇒ admissible); Q1 hits. **→ A\*.** Not UCS: g-only has no sense of direction and spreads out all ways; with straight-line distance A\* tries far fewer places. Not Greedy: estimate-only detours and isn't guaranteed shortest. **② "Degrees of connection" / fewest transfers:** *Q1 h?* No — you can't tell how many links apart two people are, so that path is out. *Q2 equal costs?* Yes, every hop = 1. **→ BFS** — searching layer by layer, the first goal touched is the fewest hops, no g needed. Not UCS: with all-equal costs it degenerates into BFS. **③ 8-puzzle:** *Q2 equal costs?* (park Q1) each slide = 1, equal — but 181,440 reachable states, so layer-by-layer (BFS) jams memory first. Back to *Q1 h?* Yes: Manhattan distance, admissible. **→ A\*** — not for shortest (BFS is shortest too) but *to finish at all*: h shrinks the states tried, the line between "runs" and "out of memory." **④ Any feasible solution, tight memory (scheduling / puzzles):** *Q1 h?* No. *Q2 cost?* Doesn't matter (feasible, not shortest). The real limit is *Q3 memory?* tight, depth bounded. **→ IDS** — not BFS (it holds a whole layer, memory blows up); IDS holds only the current path down, same "will find a solution" at far less memory. Not plain DFS (it can get lost on cycles/infinite depth); IDS's growing depth limit patches exactly that. **Point** — "algorithm = the which-to-try-first rule" collapses a five-way choice into one three-question lookup. **Why A\* is guaranteed shortest (one-line intuition):** since the rule picks smallest f=g+h and h never overestimates, the first time the goal is pulled off the list no cheaper untried path can still exist — it would have a smaller f and would have been pulled first.
:::

::: src
出處 Source：AIMA §3.4–3.6 及作者觀點整合（白話名詞解說、「演算法＝『先挑哪個』規則」統整、三問決策階梯、A\* 手算範例與數字、四個真實情境選型、A\* 最優性直覺皆為作者論述與自編例子）。Author's synthesis and worked example based on R&N §3.4–3.6.
:::

## 考試深構 · Exam-Grade Deep Dive

> **這一節是給考場的。** 搜尋是資格考每年必考，考法是**證明＋設計＋手算**（默寫 pseudo-code、證 A\* 最優、手推可採納性、畫節點展開）。前面把直覺講透了，這裡補到「閉書也寫得出來」的深度。

**一、GENERAL-SEARCH 與 A\* 的 pseudo-code（考題常要你默寫，並指出 frontier 的資料結構）**

```text
function GRAPH-SEARCH(problem) returns 解 或 失敗
  frontier ← 優先佇列，初始放入 NODE(problem.initial)   # A*：以 f=g+h 為排序鍵
  explored ← 空集合
  loop:
    if frontier 為空 then return 失敗
    node ← POP(frontier)                      # 取鍵值最小者
    if problem.GOAL-TEST(node.state) then return SOLUTION(node)   # ← 在 POP 時測試，不是生成時
    add node.state to explored
    for each action in problem.ACTIONS(node.state):
      child ← CHILD-NODE(problem, node, action)
      if child.state 不在 explored 也不在 frontier then
        frontier ← INSERT(child)
      else if child.state 已在 frontier 但新 g 較小 then
        replace：用較小 g 的 child 取代舊節點    # decrease-key
```

- **frontier 的資料結構就是演算法本身**：BFS＝FIFO 佇列、DFS＝LIFO 堆疊、UCS／Greedy／A\*＝以 g／h／g+h 為鍵的**優先佇列（min-heap）**。
- 🔴 **最常被扣分的一點**：目標測試要在 **POP 時**做，不是 **生成（generate）時**。UCS／A\* 若一生成目標就回傳，可能回傳到「還不是最便宜」的解——因為更便宜的路可能還排在 frontier 裡沒 pop。

**二、兩道核心證明（考題：「證明 A\* 最優」「consistent 與 admissible 的關係」）**

**證明 ① consistent ⇒ admissible。**　設 h 為 consistent：對任意節點 n 與其後繼 n′，有 h(n) ≤ c(n,n′) + h(n′)，且 h(G)=0。沿 n 到目標 G 的最佳路徑 n=n₀→n₁→⋯→n_k=G 逐段相加：

> h(n₀) ≤ c(n₀,n₁)+h(n₁) ≤ c(n₀,n₁)+c(n₁,n₂)+h(n₂) ≤ ⋯ ≤ Σᵢ c(nᵢ,nᵢ₊₁) + h(G) = h\*(n)。

得 h(n) ≤ h\*(n)，即 **admissible**。反向不成立——admissible 未必 consistent。

**證明 ② A\*（樹搜尋、admissible h）必回傳最優解。**　反證法。設最優成本為 C\*，而 A\* 卻回傳了次佳目標 G₂，即 g(G₂) > C\*（G₂ 是目標，h(G₂)=0，故 f(G₂)=g(G₂)）。考慮最優路徑：它上面**必有一個節點 n 仍在 frontier**（否則最優解早被展開）。因 h admissible：

> f(n) = g(n) + h(n) ≤ g(n) + h\*(n) = C\* < g(G₂) = f(G₂)。

於是 f(n) < f(G₂)，A\* 的規則會先 pop f 較小的 n，不可能先把 G₂ pop 出來回傳——矛盾。故 A\* 回傳的必為最優。∎

**（延伸）consistent ⇒ f 沿任一路徑非遞減 ⇒ 圖搜尋 A\* 不需重展開。**　f(n′)=g(n)+c(n,n′)+h(n′) ≥ g(n)+h(n)=f(n)。所以**第一次 pop 到某狀態時，它的 g 已是最小**，可安全放進 explored、永不回頭。這就是為何 consistent 比 admissible 更強，是**圖搜尋**最優的充分條件（admissible 只保證**樹搜尋**最優）。

**三、手算一題（判定可採納／一致性＋主控，能手畫就得分）**

8-puzzle 兩個候選啟發式：h₁＝錯位方格數、h₂＝曼哈頓距離。某狀態差 3 塊、曼哈頓總和 5，真實最短還需 7 步。

- **可採納？** h₁=3 ≤ 7 ✓、h₂=5 ≤ 7 ✓，兩者皆 admissible（滑一步至多讓一塊歸位且位移 1，故兩者都不高估）。
- **一致？** 任一滑動 step cost=1；曼哈頓每步至多變動 1 → h₂(n) ≤ 1 + h₂(n′) ✓ consistent。
- **主控？** 對任意狀態 h₂ ≥ h₁（每塊的橫縱格差加總 ≥ 「是否歸位」的 0/1）→ **h₂ 主控 h₁**，A\* 用 h₂ 展開的節點數 ≤ 用 h₁。考場結論：**在兩個都可採納的 h 裡挑數值大的（但仍不高估）最省力。**

**四、考前掃雷（常見陷阱）**

| 陷阱 | 正解 |
|---|---|
| 樹搜尋也不會重複繞圈 | 錯。沒有 explored set 的**樹搜尋**會無限繞環；**圖搜尋**才靠 explored 擋重複。 |
| Greedy 有 h 就最優 | 錯。Greedy 只看 h、不看 g，會為了貼近終點而繞遠。反例：h 把繞遠方向誤估成較近，Greedy 一頭栽進去。 |
| h 高估一點點沒差 | 錯。只要 h 在某點高估，A\* 的最優性證明（證明②的 f(n)≤C\*）就斷掉，可能回傳次佳解。 |
| admissible＝consistent | 錯。consistent ⇒ admissible（證明①），反之不然；圖搜尋要最優需 consistent。 |
| 在生成時測目標 | 扣分。UCS／A\* 必須在 **POP** 時測，否則回傳的解不保證最便宜。 |

::: en
**This section is for the exam.** Search is tested every year, in the form **prove + design + hand-compute** (write pseudo-code from memory, prove A\* optimality, derive admissibility, draw node expansion). The intuition is above; here is the closed-book depth.

**1. GENERAL-SEARCH / A\* pseudo-code.** `frontier` is a priority queue keyed by f=g+h; `explored` blocks repeats. The queue *is* the algorithm: FIFO=BFS, LIFO=DFS, priority-by-g/h/(g+h)=UCS/Greedy/A\*. 🔴 Most-missed point: **goal-test on POP, not on generation** — UCS/A\* returning at generation can return a non-cheapest solution.

**2. Two core proofs.** *(i) consistent ⇒ admissible:* summing h(nᵢ) ≤ c(nᵢ,nᵢ₊₁)+h(nᵢ₊₁) along the optimal path to G (where h(G)=0) telescopes to h(n) ≤ h\*(n); the converse fails. *(ii) A\* (tree, admissible h) is optimal:* suppose it returns suboptimal G₂ with g(G₂)>C\*. Some node n on the optimal path is still on the frontier; by admissibility f(n)=g(n)+h(n) ≤ g(n)+h\*(n)=C\* < g(G₂)=f(G₂), so A\* would pop n before G₂ — contradiction. ∎ *(Extension)* consistent ⇒ f non-decreasing along any path ⇒ the first pop of a state already has minimal g ⇒ graph-search A\* never re-expands; this is why consistency (not mere admissibility) is the sufficient condition for **graph-search** optimality.

**3. Hand-computation.** 8-puzzle, h₁=misplaced tiles, h₂=Manhattan. A state 3 tiles off, Manhattan 5, true cost 7: both admissible (3≤7, 5≤7); h₂ consistent (each slide changes Manhattan by ≤1=step cost); h₂ ≥ h₁ everywhere ⇒ **h₂ dominates h₁**, expanding no more nodes. Exam rule: among admissible heuristics, pick the largest-valued.

**4. Pitfalls.** Tree search *does* loop forever without an explored set (only graph search blocks it); Greedy with an h is *not* optimal (ignores g); any overestimate breaks A\*'s optimality; admissible ≠ consistent (consistent ⇒ admissible, not conversely); test the goal on POP, not on generation.
:::

::: src
出處 Source：pseudo-code 與性質證明依 AIMA §3.3–3.6（GRAPH-SEARCH、A\* optimality、admissibility/consistency、heuristic dominance）之標準結果，由作者重述與編排；8-puzzle 手算數字、掃雷表、考題框架為作者自編。Standard results from R&N §3.3–3.6, re-expressed and arranged by the author; the worked numbers, pitfalls table, and exam framing are the author's own.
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

題目取自開源題庫 **aimacode/aima-exercises（MIT）** Ch3。**出處分級（2026-12-28 核對）**：3.1／3.31 題庫**有官方作者解 authorsanswer**，本卡解已比對、**與官方一致**；3.3 題庫**僅有社群解（community）、無官方解**，本卡解為作者依 AIMA §3.1–3.6 概念推導。

**練習 3.1 — 為什麼 problem formulation 必須在 goal formulation 之後？** 〔✅ 官方作者解 authorsanswer〕

> 因為「目標」決定了哪些世界細節**值得被建模**。goal formulation 挑定「什麼狀態算成功」；在此之前，你無從判斷該用多粗/多細的狀態表示、哪些動作相關、成本該怎麼量。先有目標（如「到 Bucharest」）才知道「城市層級的節點」就夠、不必建模油門角度。目標一換（如「觀光最多城市」），相關的狀態與動作就整組改變——所以形式化是**相對於某個目標**的最小抽象，順序不能反。

**練習 3.3 — 機器人走迷宮：形式化並估狀態空間，再重構。** 〔社群解 community；本卡解為作者推導〕

> **(1) 原始形式化**：狀態 =（位置, 朝向∈{N,E,S,W}）；動作 = 轉向到某方位、前進到撞牆為止。若迷宮離散成 c 個可走格，狀態空間 ≈ **4c**（連續位置則無限）。<br>
> **(2) 只在路口轉向**：既然只有在走廊交會處才需決策，狀態只保留「在哪個路口」＝ 4 ×（路口數），遠小於 4c。<br>
> **(3) 動作＝往某方向走到下一個轉彎點**：這樣「朝向」不再是狀態的一部分（由動作隱含），狀態 = 路口本身，空間降到 **路口數**（去掉 ×4）。<br>
> 教學點：**重構＝把與目標無關的細節抽掉**（連續位置→路口、消去朝向），在不丟解的前提下讓狀態空間數量級下降——呼應練習 3.1「形式化相對於目標」。

**練習 3.31 — heuristic path algorithm：f(n) = (2−w)·g(n) + w·h(n)。何時完備？何時最優（h 可採納）？w=0,1,2 各是什麼搜尋？** 〔✅ 官方作者解 authorsanswer〕

> 把式子除以 (2−w)（w<2）得 f′ = g + [w/(2−w)]·h，即**加權 A\***，對 h 的權重 ε = w/(2−w)。<br>
> **w=0**：f=2g ∝ g → **UCS**（常數不影響排序）；完備且最優。<br>
> **w=1**：f=g+h → **A\***；完備，h 可採納則最優。<br>
> **w=2**：f=2h ∝ h → **Greedy**（純 h）；一般不完備、不最優。<br>
> **完備性**：0≤w<2 時 g 的權重 (2−w)>0，成本隨深度增長 → 完備（正步成本、局部有限圖）；w=2 忽略 g → 可能不完備。<br>
> **最優性**：加權 A\* 在 ε≤1 時最優，即 w/(2−w) ≤ 1 → **w ≤ 1**。故 **0≤w≤1 最優**；1<w<2 為有界次優（解成本 ≤ ε × 最優）。

::: en
Questions from the open-source **aimacode/aima-exercises (MIT)** Ch3. **Provenance (checked 2026-12-28):** 3.1 and 3.31 **have official author solutions (authorsanswer)** and this card's answers match them; 3.3 has **only a community answer (no official)**, so that answer is author-derived from AIMA §3.1–3.6. **3.1 — Why must problem formulation follow goal formulation?** The goal decides which world details are worth modelling: before fixing "what counts as success," you can't tell how coarse/fine a state representation to use, which actions matter, or how to measure cost. "Drive to Bucharest" makes city-level nodes sufficient; change the goal and the relevant states/actions change wholesale — formulation is the minimal abstraction *relative to a goal*. **3.3 — Robot in a maze.** (1) State = (position, heading∈{N,E,S,W}); size ≈ 4c for c discrete cells (infinite if continuous). (2) Decide only at junctions → state = junction, size = 4×(#junctions). (3) Action = "go in a direction to the next turning point" makes heading implicit → state = junction only, size = #junctions. Lesson: reformulation strips goal-irrelevant detail to cut the state space by orders of magnitude without losing solutions. **3.31 — Heuristic path algorithm f=(2−w)g+wh.** Dividing by (2−w) gives weighted A\* with weight ε=w/(2−w) on h. w=0 → UCS (complete, optimal); w=1 → A\* (complete, optimal if h admissible); w=2 → Greedy (generally neither). Complete for 0≤w<2 (g has positive weight); optimal for 0≤w≤1 (ε≤1); 1<w<2 is bounded-suboptimal.
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）Ch3：3.1（ex_1，**官方作者解 authorsanswer**）/ 3.3（ex_3，社群解）/ 3.31（ex_31，**官方解**）（2026-12-07 閱覽，2026-12-28 核對官方解狀態）。**3.1／3.31 本卡解已比對官方 authorsanswer、與官方一致**；3.3 題庫無官方解，本卡解為作者依 §3.1–3.6 推導。Questions © aima-exercises (MIT); 3.1/3.31 match official authorsanswer, 3.3 author-derived (community only).
:::

## 🔬 深構演練：萌蝦找路 A\* 手走一遍 · Deep-Dive Walkthrough

> 上面「考試深構」給的是 pseudo-code 與**證明**；這一節給**一張能自己手畫、手算的具體地圖**，把 frontier 的每一次 pop 走到底，並當場看 **A\* vs UCS vs Greedy** 在同一張圖上的差別。地圖、數字、題目**全為作者原創演練**，只借 §3.3–3.6 標準規則。

### A. 萌蝦找最便宜水路（A\* 逐步 trace）

小龍蝦 5A10 要從窩 `S` 運貨到市場 `G`。每條水路有划行成本（邊權＝g 增量），每個點到市場的直線估計 `h`（下表，**已驗 consistent**：每條邊都滿足 h(n) ≤ c(n,n′)+h(n′)）。

<figure class="lesson-hero" style="margin:14px 0">
<svg viewBox="0 0 640 320" width="100%" style="border:3px solid #182046;border-radius:14px;background:#F5F7FC" role="img" aria-label="萌蝦找路加權圖 S到G，最佳路徑 S-A-C-G">
  <!-- gray edges: S-B, A-B, A-D, D-G, and B-G arced below D -->
  <g stroke="#9AA3B2" stroke-width="3" fill="none">
    <line x1="60" y1="160" x2="200" y2="250"/>
    <line x1="200" y1="80" x2="200" y2="250"/>
    <line x1="200" y1="80" x2="390" y2="180"/>
    <line x1="390" y1="180" x2="570" y2="160"/>
    <path d="M200 250 Q390 305 570 160"/>
  </g>
  <!-- optimal path S-A-C-G in green -->
  <g stroke="#34C759" stroke-width="6" fill="none" stroke-linecap="round">
    <line x1="60" y1="160" x2="200" y2="80"/>
    <line x1="200" y1="80" x2="390" y2="70"/>
    <line x1="390" y1="70" x2="570" y2="160"/>
  </g>
  <!-- edge weights -->
  <g font-family="Heiti TC, sans-serif" font-size="16" font-weight="bold" fill="#182046">
    <text x="120" y="112">1</text>
    <text x="116" y="214">4</text>
    <text x="210" y="172">2</text>
    <text x="286" y="64">2</text>
    <text x="298" y="120">5</text>
    <text x="492" y="104">3</text>
    <text x="474" y="188">2</text>
    <text x="330" y="298">5</text>
  </g>
  <!-- nodes -->
  <g font-family="Heiti TC, sans-serif" font-size="15" font-weight="bold" text-anchor="middle">
    <circle cx="60" cy="160" r="22" fill="#182046"/><text x="60" y="165" fill="#F5F7FC">S窩</text>
    <circle cx="200" cy="80" r="22" fill="#34C759"/><text x="200" y="85" fill="#182046">A</text>
    <circle cx="200" cy="250" r="22" fill="#F5F7FC" stroke="#9AA3B2" stroke-width="2"/><text x="200" y="255" fill="#182046">B</text>
    <circle cx="390" cy="70" r="22" fill="#34C759"/><text x="390" y="75" fill="#182046">C</text>
    <circle cx="390" cy="180" r="22" fill="#E74238"/><text x="390" y="185" fill="#F5F7FC">D</text>
    <circle cx="570" cy="160" r="24" fill="#182046"/><text x="570" y="165" fill="#F5F7FC">G市場</text>
  </g>
</svg>
<figcaption>↑ 綠線＝A\* 找到的最佳路徑 S→A→C→G（成本 6）。紅點 D 是陷阱點：它的直線估計 h(D)=1 看起來離市場很近，但從 A 划到 D 的那條邊 **A→D＝5** 其實很貴——只看 h 的 Greedy 會在 A 點被 h(D)=1 騙去走 D。（注意另一個 5 是 B→G，與此陷阱無關。）<span class="en">Green = A\*'s optimal path S→A→C→G (cost 6). Red node D is the trap: its straight-line estimate h(D)=1 looks close to the goal, but the edge from A to D, **A→D = 5**, is actually expensive — Greedy, looking only at h, is lured from A to D by h(D)=1. (The other 5, on B→G, is unrelated to this trap.)</span></figcaption>
</figure>

啟發式表：

| 節點 | S | A | B | C | D | G |
|---|---|---|---|---|---|---|
| h（直線估計） | 5 | 4 | 4 | 2 | 1 | 0 |
| h\*（真實最短） | 6 | 5 | 5 | 3 | 2 | 0 |

**A\* 逐步**（f＝g+h，目標測試在 **pop 時**）：

| 步 | pop（f最小） | 展開新增 / 更新 frontier | frontier（節點:f） |
|---|---|---|---|
| 1 | `S` f=5 | A: g1 f=**5**；B: g4 f=8 | A:5, B:8 |
| 2 | `A` f=5 | C: g3 f=**5**；B: g3 f=7（g 4→3 **decrease-key**）；D: g6 f=7 | C:5, B:7, D:7 |
| 3 | `C` f=5 | G: g6 f=**6** | G:6, B:7, D:7 |
| 4 | `G` f=6 | **pop 時測到目標 → 回傳** `S→A→C→G`，成本 **6** ✓ | — |

三個看點：① **frontier 的 f 排序**讓 A\* 先追 A 這一支、`B` 分支（f=8）從沒被展開；② `B` 在步 2 被 `S–B`(g4) 後又由 `S–A–B`(g3) 刷新＝**decrease-key**；③ `G` 在步 3 以 f=6 被「生成」，但 A\* **不立即回傳**，等到步 4 pop 才回傳——因為若 frontier 裡還有更小 f 的節點，先回傳就可能不是最便宜（這就是「goal-test on pop」）。

### B. 同一張圖，A\* vs UCS vs Greedy

| 演算法 | 排序鍵 | 走的路 | 成本 | 展開節點數 | 結果 |
|---|---|---|---|---|---|
| **A\*** | f=g+h | S→A→C→G | **6** | 4（S,A,C,G） | 最優且最省展開 |
| **UCS** | g | S→A→C→G | 6 | 6（S,A,C,B,D,…再到G） | 最優但多展開（無 h 拉向目標） |
| **Greedy** | h | S→A→**D**→G | **8** ✗ | 4 | **次佳**——在 A 點貪 h=1 的 D，忽略 A–D 那條貴邊(5) |

一句話：**UCS 只看走過多少（g）→ 保證最優但繞得多；Greedy 只看還差多遠（h）→ 快但會被低 h 的陷阱點騙；A\* 把兩者相加 → 同時拿到最優與效率。** 這就是為何 A\* 是搜尋章的主角。

### C. 白話題目與題解（原創）

**題 1**：承上圖，若把邊 `A–C` 的成本從 2 改成 **6**，A\* 回傳的路與成本變成什麼？

> **解**：新路況下 `S–A–C–G` ＝1+6+3＝10；`S–A–D–G`＝1+5+2＝**8**；`S–A–B–G`＝1+2+5＝8；`S–B–G`＝4+5＝9。最便宜＝8（`S–A–D–G` 或 `S–A–B–G` 並列）。A\* 會回傳其中之一、成本 **8**。教學點：改一條邊權就可能翻轉最優路——A\* 的最優性只擔保「在**給定**邊權與 admissible h 下回傳最便宜」，不擔保路徑不隨權重改變。

**題 2**：有人把 Greedy 的鍵從 h 改成 **f=g+h** 但**仍在「生成時」就測目標、生成到就回傳**，宣稱「這樣就是 A\* 了」。哪裡還是錯的？

> **解**：鍵改對了（g+h），但**在生成時回傳**仍會壞最優性：目標可能以較大 g 先被生成，而 frontier 裡還躺著能通往更便宜目標的節點（f 更小）。必須等它**被 pop**（即 f 最小時）才回傳才安全。教學點：A\* 的最優性是「排序鍵 ✚ pop 時測目標」兩個條件一起成立，缺一不可。

::: en
**Deep-dive walkthrough.** The "exam deep dive" above gives pseudo-code and proofs; here is one concrete, hand-drawable map with every frontier pop traced, plus A\* vs UCS vs Greedy on the same graph. Map, numbers, and problems are author-original, using only standard §3.3–3.6 rules.
**(A) A\* trace.** Crayfish 5A10 ships from den S to market G; edge weights = g-increments, h = straight-line estimate (table; verified *consistent*). With f=g+h and goal-test on POP: pop S(f5)→add A(g1,f5),B(g4,f8); pop A(f5)→add C(g3,f5), update B to g3,f7 (**decrease-key**), add D(g6,f7); pop C(f5)→add G(g6,f6); pop G(f6)→goal → return S→A→C→G, cost **6**. Note: f-ordering means the B-branch (f8) is never expanded; G is *generated* at step 3 but A\* returns only when it is *popped* (goal-test on pop).
**(B) Same graph, three algorithms.** A\*: S→A→C→G, cost 6, 4 nodes (optimal and leanest). UCS (key=g): same cost 6 but expands ~6 nodes (no h pulling toward goal). Greedy (key=h): S→A→**D**→G, cost **8** (suboptimal) — at A it grabs D's low h=1 and ignores the expensive A–D edge (5). UCS sees only how far you've come (g); Greedy only how far remains (h); A\* adds them → optimal *and* efficient.
**(C) Two original problems.** (1) Change edge A–C from 2 to 6: now cheapest is 8 (`S–A–D–G` or `S–A–B–G`), A\* returns cost 8 — optimality is guaranteed for the *given* weights, not path-invariance under reweighting. (2) Using key f=g+h but returning the goal *on generation* is still wrong: a goal can be generated at higher g while a cheaper-leading node (smaller f) still sits on the frontier; you must wait until it is *popped*. A\* optimality needs both the key *and* goal-test-on-pop.
:::

::: src
出處 Source：本節地圖、邊權、啟發式數值、trace、三演算法對照與題目均為作者（5A10）原創演練；A\*／UCS／Greedy 行為、f=g+h、decrease-key、goal-test-on-pop、admissible/consistent 為 R&N 3rd ed. §3.3–3.6 標準內容。無真題、無第三方受版權內容。Author-original map, weights, heuristic values, trace, comparison, and problems; A\*/UCS/Greedy behaviour, f=g+h, decrease-key, and goal-test-on-pop are standard R&N §3.3–3.6. No past-exam items, no third-party copyrighted content.
:::

## 📝 考古題對齊練習 · Past-Exam-Aligned Practice

> **這是原創改寫練習題。** 核心考點對齊 NYCU AI 博士班資格考歷屆**概念**（真題不公開、此處**非真題重現**）；題目與參考解為本站原創。點開〔參考解〕對答案。

**練習 1 · 無資訊搜尋比較〔medium〕** 加權圖：\(S\text{–}A=1,\ S\text{–}B=4,\ A\text{–}G=5,\ B\text{–}G=1\)。問：(a) UCS 回傳的路徑與成本？(b) BFS 在此圖是否成本最優？

<details><summary>參考解</summary>

路徑成本：\(S\text{-}A\text{-}G=6\)、\(S\text{-}B\text{-}G=5\)。(a) UCS 以 \(g\) 排序 → **\(S\text{-}B\text{-}G\)，成本 5**。(b) BFS 只看邊數（兩條都 2 條邊），可能先回傳 \(S\text{-}A\text{-}G=6\) → **非成本最優**；BFS 只在「每步成本相等」時才最優。
</details>

**練習 2 · 回溯的變量順序（MRV）〔medium〕** 三個變量 \(X_1,X_2,X_3\) 初始值域大小為 4、4、4。指派 \(X_1\) 後，約束把 \(X_2\) 的合法值剩 1 個、\(X_3\) 剩 3 個。MRV（最少剩餘值）啟發式下一個選誰？為什麼？

<details><summary>參考解</summary>

MRV 選**剩餘合法值最少**的變量 → **選 \(X_2\)（剩 1）**。理由：最受限的變量最可能失敗，先指派它能**及早偵測死路、剪掉大片搜尋**（fail-first）。
</details>

**練習 3 · 可採納與主控〔medium〕** 某狀態到目標真實成本 \(h^*=8\)。兩個啟發式 \(h_1=6,\ h_2=7\)。(a) 哪些可採納？(b) 哪個較好、為什麼？

<details><summary>參考解</summary>

(a) 可採納 \(\iff h\le h^*\)：\(6\le8\)、\(7\le8\)，**兩者皆可採納**。(b) 在都可採納的前提下，**數值大的 \(h_2=7\) 較好**（較接近 \(h^*\)、主控 \(h_1\)）→ A\* 展開的節點較少。前提是仍不可高估。
</details>

**練習 4 · 狀態空間形式化〔medium〕** 把「兩個水壺（4L、3L），要量出剛好 2L」形式化成搜尋問題：寫出狀態、初始狀態、動作、目標測試。

<details><summary>參考解</summary>

**狀態**：\((x,y)\)，\(x\in[0,4],y\in[0,3]\) 為兩壺水量。**初始**：\((0,0)\)。**動作**：裝滿任一壺、倒空任一壺、把一壺倒入另一壺（到滿或倒完為止）。**目標測試**：\(x=2\) 或 \(y=2\)。**成本**：每動作 1。教學點：把物理情境抽象成「狀態＋動作＋目標測試」就是 Ch3 求解的第一步。
</details>

**練習 5 · 迭代加深的開銷〔medium〕** 分枝因子 \(b=10\)、深度 \(d=3\)。IDS 總共產生的節點數相對於一次 BFS 到深度 3 多多少？值得嗎？

<details><summary>參考解</summary>

BFS 到深度 3：\(1+10+100+1000=1111\)。IDS 重複展開淺層：\(1+11+111+1111=1234\)。開銷比 \(1234/1111\approx1.11\approx b/(b-1)\)。**只多約 11%**，卻換到 **\(O(bd)\) 線性記憶體** 與完備/（單位成本）最優 → **值得**。教學點：重複展開的成本被指數成長的最深層稀釋掉了。
</details>

**練習 6 · A\* 搜尋樹〔medium〕** 圖：\(S\text{–}A=2,\ S\text{–}B=1,\ A\text{–}G=2,\ B\text{–}G=5\)；啟發式 \(h(S)=3,h(A)=2,h(B)=4,h(G)=0\)（已知可採納）。用 A\*（在 pop 時測目標）求路徑，並列出節點的 \(f\) 值與 pop 順序。

<details><summary>參考解</summary>

\(f=g+h\)。起始 frontier：\(S(f{=}3)\)。pop \(S\) → \(A:g2,f{=}4\)；\(B:g1,f{=}5\)。pop \(A(f4)\) → \(G:g4,f{=}4\)。frontier：\(G(4),B(5)\)。pop \(G(f4)\) → 目標，回傳 **\(S\text{-}A\text{-}G\)，成本 4**。pop 順序 \(S,A,G\)；\(B\) 未展開（\(f{=}5>4\)）。教學點：\(h(B)=4\) 偏高使 \(B\) 的 \(f\) 大，A\* 的 \(f\) 排序自動避開它。
</details>

::: en
**Past-exam-aligned practice (original, not 真題 reproduction).** **P1 (uninformed):** graph S–A=1,S–B=4,A–G=5,B–G=1; UCS → S-B-G cost 5; BFS counts edges (both 2) so may return S-A-G=6 — not cost-optimal unless step costs equal. **P2 (MRV):** after X1, remaining legal values X2=1,X3=3 ⇒ MRV picks X2 (fail-first pruning). **P3 (admissibility):** h*=8, h1=6,h2=7 both admissible (≤8); h2 better (dominates, closer) ⇒ fewer A* expansions. **P4 (formulation):** two jugs (4L,3L) measure 2L — state (x,y), init (0,0), actions fill/empty/pour, goal x=2 or y=2. **P5 (IDS overhead):** b=10,d=3: BFS=1111, IDS=1234, ratio≈1.11≈b/(b−1) — ~11% more for O(bd) memory, worth it. **P6 (A\*):** S–A=2,S–B=1,A–G=2,B–G=5; h(S,A,B,G)=3,2,4,0; pop S(3)→A(4),B(5); pop A(4)→G(4); pop G(4) returns S-A-G cost 4; B never expanded (f=5>4).
:::

::: src
出處 Source：本節練習題與參考解為作者（5A10）原創，核心概念對齊 NYCU AI 資格考歷屆考點（UCS/BFS 最優性、MRV 變量排序、可採納/主控、狀態空間形式化、IDS 開銷、A\* 搜尋樹，R&N Ch03）；**真題未公開、此處非真題重現**。概念標的由本機模型自真題萃取（抽象層），題目由作者原創命製。Author-original items aligned to recurring exam concepts; no past-exam text or third-party content.
:::

## 一句話帶走 · Takeaway

先把問題形式化成五元件，求解就是在搜尋樹上擴展 frontier。別把 BFS/DFS/UCS/Greedy/A\* 當五個演算法背——它們是同一套 GENERAL-SEARCH，差別只在 frontier 的排序鍵（FIFO / LIFO / g / h / g+h）。選演算法＝選排序鍵：有可採納 h 就用 A\*（f=g+h，有方向又最優），沒 h 就看步成本與空間在 UCS／IDS 間選。

::: en
Formulate the problem as five components, then solving is expanding a frontier over the search tree. Don't memorize BFS/DFS/UCS/Greedy/A\* as five algorithms — they're one GENERAL-SEARCH differing only in the frontier's ordering key (FIFO / LIFO / g / h / g+h). Choosing an algorithm = choosing the key: with an admissible h use A\* (f=g+h, directed and optimal); without h, pick between UCS and IDS by step costs and memory.
:::
