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

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 640 300" width="100%" role="img" aria-label="萌蝦三劍客扮演 CSP 解題三機制：IKARI 守約束、5A10 用 MRV 選題、Manten 做前向檢查。">
<rect x="0" y="0" width="640" height="300" rx="16" fill="#0F1535"/>
<text x="320" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="17" font-weight="700">CSP 解題三劍客 · the CSP-solving trio</text>
<g font-family="Helvetica,Arial,sans-serif">
<g>
<rect x="14" y="48" width="178" height="60" rx="12" fill="#F5F7FC"/>
<polygon points="86,108 110,108 92,126" fill="#F5F7FC"/>
<text x="103" y="72" text-anchor="middle" fill="#182046" font-size="15" font-weight="700">相鄰不能同色！</text>
<text x="103" y="94" text-anchor="middle" fill="#E74238" font-size="12" font-weight="700">約束 C · constraint cop</text>
</g>
<g>
<rect x="230" y="48" width="184" height="60" rx="12" fill="#F5F7FC"/>
<polygon points="312,108 336,108 318,126" fill="#F5F7FC"/>
<text x="322" y="72" text-anchor="middle" fill="#182046" font-size="15" font-weight="700">先挑最卡的 SA 下手！</text>
<text x="322" y="94" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">MRV · 選題手 fail-first</text>
</g>
<g>
<rect x="446" y="48" width="188" height="60" rx="12" fill="#F5F7FC"/>
<polygon points="532,108 556,108 538,126" fill="#F5F7FC"/>
<text x="540" y="72" text-anchor="middle" fill="#182046" font-size="14" font-weight="700">SA 一塗藍，鄰居剩 2 色</text>
<text x="540" y="94" text-anchor="middle" fill="#1E88E5" font-size="12" font-weight="700">前向檢查 · forward checking</text>
</g>
</g>
<image href="../assets/acro-ikari.png" x="52" y="140" width="101" height="120"/>
<image href="../assets/acro-5a10.png" x="265" y="140" width="113" height="120"/>
<image href="../assets/acro-manten.png" x="480" y="140" width="125" height="120"/>
<g font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#C8D0E8">
<text x="102" y="282">IKARI 恆錨</text>
<text x="321" y="282">5A10 厲害小龍蝦</text>
<text x="542" y="282">Manten 滿分級</text>
</g>
</svg>
<figcaption>↑ 萌蝦三劍客<strong>扮演</strong> CSP 的三個解題機制：<strong>IKARI</strong> 當約束長官(守「相鄰不同色」的約束 C)、<strong>5A10</strong> 當選題手(<strong>MRV</strong>,專挑最受限的 SA 先下手＝fail-first)、<strong>Manten</strong> 當前向檢查員(SA 一塗,立刻砍掉鄰居的衝突色)。下面四件武器,就由牠們輪流示範。<span class="en">The crayfish trio role-play three CSP mechanisms: IKARI enforces the constraints C ("adjacent must differ"), 5A10 is the MRV picker (attack the most-constrained SA first = fail-first), Manten runs forward checking (one assignment prunes neighbours' domains). They demonstrate the four weapons below.</span></figcaption>
</figure>

**武器一：約束傳播／弧相容 AC-3（§6.2）**——在搜尋**之前或之間**,先把「根本不可能用到的值」刪掉。白話:不是等你猜到一半才撞牆,而是先看約束、把注定沒戲的選項直接劃掉。
核心是**弧相容(arc consistency)**:一條弧 `(Xᵢ,Xⱼ)` 相容 ⟺ `Dᵢ` 裡**每個**值,都能在 `Dⱼ` 裡**至少找到一個**不衝突的夥伴;找不到夥伴的值,就從 `Dᵢ` 刪掉。**AC-3** 就是拿一個佇列裝待檢查的弧,反覆「revise(修剪)」直到全部相容;只要有任何值域被刪成**空(∅)**,當下的局部賦值就**確定無解**——而且這是**完全沒開回溯搜尋**就偵測到的。
> **實例(AIMA 的 `X = Y²`,§6.2)**:`X, Y ∈ {0..9}`,約束 `X = Y²`。修剪弧 `(X,Y)`:X 的值得在 `{0..9}` 裡找得到平方根,只有 `{0,1,4,9}` 存活 → `Dₓ` 從 10 個砍到 **4** 個。再修剪 `(Y,X)`:Y 的平方要落在 `Dₓ={0,1,4,9}`,只有 `{0,1,2,3}` → `D_Y` 砍到 **4** 個。還沒開搜,搜尋空間就從 10×10=100 掉到 4×4 ＝ **16**。(澳洲版見下方 ex 6.11:`WA=green`、`V=red` 傳播到 `Q` 值域清空 ∅,直接證明無解。)

*表 Table — `X = Y²` 弧修剪：*

| 弧修剪 Revise | 變數 Var | 初始 Initial | 修剪後 After | 變化 |
|---|---|---|---|---|
| `(X,Y)` | X | `{0..9}` | `{0,1,4,9}` | 10 → 4 |
| `(Y,X)` | Y | `{0..9}` | `{0,1,2,3}` | 10 → 4 |

→ 搜尋空間 Search space：10×10 = 100 → 4×4 ＝ **16**（未開搜 before any search）。動的看：上方互動頁 §6.2 面板可逐步跑佇列。

**武器二：回溯 ＋ 排序啟發式 ＋ 前向檢查（§6.3）**——`BACKTRACKING-SEARCH` 一次指派一個變數、撞到矛盾就退回上一步。白話:就是「一格一格填、填錯就擦掉重填」,三招讓它別亂填:
- **MRV（選最受限變數）**：先填**剩下合法值最少**的那格 ＝ **fail-first**。白話:先攻最難的,要死早點死,免得填一堆才發現是死路。
- **LCV（選最不設限的值）**：同一格要填時,先試**卡到鄰居最少**的顏色,讓後面盡量還有路走。
- **前向檢查（forward checking）／MAC**：每填一格,**立刻**去鄰居的值域把衝突值刪掉(MAC ＝ 順便再跑一次 AC-3)——把「推論」塞進每一步,不是填完才檢查。
> **實例(澳洲 3 色,MRV ＋ 前向檢查,全程 0 次回溯)**:
> ① `WA=red` → 前向檢查:鄰居 `NT{G,B}`、`SA{G,B}`(各從 3 掉到 2)。
> ② MRV 挑 SA(連 5 個鄰居、最受限),`SA=blue` → `NT{G}`、`Q{R,G}`、`NSW{R,G}`、`V{R,G}`。
> ③ MRV 挑只剩一色的 `NT{G}` → `NT=green` → `Q{R}`(Q 挨著 NT,去掉 green)。
> ④ `Q=red` → `NSW{G}`;`NSW=green` → `V{R}`;`V=red`;`T` 獨立,隨意。
> 整條填完**一次回溯都沒有**——排序＋前向檢查讓每一步都只剩唯一合法值,等於邊填邊把死路先堵掉。

*表 Table — 澳洲 3 色無回溯 trace：*

| 步 Step | MRV 選＋指派 Assign | 前向檢查後鄰居值域 Neighbour domains after FC |
|---|---|---|
| 1 | `WA=red` | `NT{G,B}`、`SA{G,B}` |
| 2 | `SA=blue`（5 鄰居最受限 most-constrained） | `NT{G}`、`Q{R,G}`、`NSW{R,G}`、`V{R,G}` |
| 3 | `NT=green`（只剩一色 singleton） | `Q{R}` |
| 4 | `Q=red` | `NSW{G}` |
| 5 | `NSW=green` | `V{R}` |
| 6 | `V=red`；`T` 隨意 | 完成 done — **0 回溯 / 0 backtracks** |

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 410" width="100%" role="img" aria-label="武器二三劍客圖：澳洲著色用 MRV 選格、LCV 選值、前向檢查，零回溯。左邊約束圖依序填 WA 紅、SA 藍、NT 綠、Q 紅、NSW 綠、V 紅、T 綠。右邊說明：MRV 先做剩色最少、鄰居最多的格(先攻 SA)是 fail-first；LCV 挑最不擋鄰居的色、只要一個解就夠是 succeed-first；IKARI 數剩幾色、Manten 填完就砍鄰居同色，所以每步幾乎只剩一色、零回溯。">
<rect x="0" y="0" width="720" height="410" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">武器二：5A10 選格(MRV)＋選值(LCV) · 澳洲著色零回溯</text>
<g stroke="#5566AA" stroke-width="2"><line x1="85" y1="195" x2="140" y2="100"/><line x1="85" y1="195" x2="190" y2="190"/><line x1="140" y1="100" x2="190" y2="190"/><line x1="140" y1="100" x2="255" y2="100"/><line x1="190" y1="190" x2="255" y2="100"/><line x1="190" y1="190" x2="300" y2="190"/><line x1="190" y1="190" x2="225" y2="285"/><line x1="255" y1="100" x2="300" y2="190"/><line x1="300" y1="190" x2="225" y2="285"/></g>
<g stroke="#0A0A0F" stroke-width="2"><circle cx="85" cy="195" r="20" fill="#E74238"/><circle cx="140" cy="100" r="20" fill="#34C759"/><circle cx="190" cy="190" r="20" fill="#1E88E5"/><circle cx="255" cy="100" r="20" fill="#E74238"/><circle cx="300" cy="190" r="20" fill="#34C759"/><circle cx="225" cy="285" r="20" fill="#E74238"/><circle cx="330" cy="290" r="20" fill="#34C759"/></g>
<g fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="10" font-weight="700" text-anchor="middle"><text x="85" y="199">WA</text><text x="140" y="104">NT</text><text x="190" y="194">SA</text><text x="255" y="104">Q</text><text x="300" y="194" font-size="9">NSW</text><text x="225" y="289">V</text><text x="330" y="294">T</text></g>
<g font-family="Helvetica,Arial,sans-serif" font-size="10" font-weight="700" text-anchor="middle"><circle cx="100" cy="180" r="9" fill="#182046" stroke="#F5F7FC" stroke-width="1.5"/><text x="100" y="184" fill="#F5F7FC">1</text><circle cx="205" cy="175" r="9" fill="#182046" stroke="#F5F7FC" stroke-width="1.5"/><text x="205" y="179" fill="#F5F7FC">2</text><circle cx="155" cy="85" r="9" fill="#182046" stroke="#F5F7FC" stroke-width="1.5"/><text x="155" y="89" fill="#F5F7FC">3</text><circle cx="270" cy="85" r="9" fill="#182046" stroke="#F5F7FC" stroke-width="1.5"/><text x="270" y="89" fill="#F5F7FC">4</text><circle cx="315" cy="175" r="9" fill="#182046" stroke="#F5F7FC" stroke-width="1.5"/><text x="315" y="179" fill="#F5F7FC">5</text><circle cx="240" cy="270" r="9" fill="#182046" stroke="#F5F7FC" stroke-width="1.5"/><text x="240" y="274" fill="#F5F7FC">6</text><circle cx="345" cy="275" r="9" fill="#182046" stroke="#F5F7FC" stroke-width="1.5"/><text x="345" y="279" fill="#F5F7FC">7</text></g>
<text x="200" y="326" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">①→⑦ 填的順序（紅/綠/藍＝顏色）· 全程 0 回溯</text>
<rect x="385" y="52" width="320" height="76" rx="8" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<rect x="385" y="138" width="320" height="76" rx="8" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<rect x="385" y="224" width="320" height="64" rx="8" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<g font-family="Helvetica,Arial,sans-serif" text-anchor="start"><text x="398" y="74" fill="#F5F7FC" font-size="13" font-weight="700">① 選『格』MRV — 先做最難的</text><text x="398" y="94" fill="#C8D0E8" font-size="11">挑剩色最少的先填;開局平手就挑鄰居最多</text><text x="398" y="110" fill="#C8D0E8" font-size="11">→ 先攻 SA（連 5 鄰）。反正都要填,難的先做</text><text x="398" y="124" fill="#34C759" font-size="11" font-weight="700">口訣：fail-first（要死趁早死）</text><text x="398" y="160" fill="#F5F7FC" font-size="13" font-weight="700">② 選『值』LCV — 留後路</text><text x="398" y="180" fill="#C8D0E8" font-size="11">挑最不擋鄰居的色先試;只要湊一個解就夠</text><text x="398" y="196" fill="#C8D0E8" font-size="11">→ 給後面的格子留最多活路</text><text x="398" y="210" fill="#1E88E5" font-size="11" font-weight="700">口訣：succeed-first（穩的先試）</text><text x="398" y="246" fill="#F5F7FC" font-size="12" font-weight="700">IKARI 數每格剩幾色 · Manten 填完就砍鄰居同色</text><text x="398" y="266" fill="#C8D0E8" font-size="11">（前向檢查）→ 每步幾乎只剩 1 色 → 零回溯</text><text x="398" y="282" fill="#F2C14E" font-size="11" font-weight="700">排序＋傳播 = 邊填邊把死路先堵掉</text></g>
<image href="../assets/acro-ikari.png" x="95" y="332" width="46" height="56"/>
<text x="118" y="402" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">IKARI：數剩幾色</text>
<image href="../assets/acro-5a10.png" x="320" y="332" width="52" height="56"/>
<text x="346" y="402" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">5A10：選格＋選值</text>
<image href="../assets/acro-manten.png" x="545" y="332" width="58" height="56"/>
<text x="574" y="402" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">Manten：填完砍色</text>
</svg>
<figcaption>↑ <strong>三劍客合演 MRV＋LCV（澳洲 3 色,零回溯）</strong>：<strong>5A10</strong> 一手包辦「選格」與「選值」——<strong>選格用 MRV</strong>:挑剩合法色最少的先填,開局大家都剩 3 色平手,就改看鄰居數(degree),先攻 <strong>SA</strong>(連 5 個鄰居、最綁手綁腳);道理是「反正每格終究都要填,**難的先做、要死趁早死**」(fail-first)。<strong>選值用 LCV</strong>:同一格要上色時,挑「最不擋鄰居」的色先試;因為**我們只要湊到一個解**,先試最寬鬆的,給後面留最多活路(succeed-first)。旁邊 <strong>IKARI</strong> 當裁判數每格還剩幾色、<strong>Manten</strong> 每填一格就立刻把鄰居手上的同色劃掉(前向檢查)——於是每一步幾乎都只剩唯一合法色,①→⑦ 一路填到底、<strong>一次回溯都沒有</strong>。<span class="en">The trio run MRV + LCV on Australia (3 colours, zero backtracking). 5A10 does both the variable pick and the value pick. Variable = MRV: take the cell with the fewest legal colours first; at the start everything has 3 (a tie), so break it by degree and attack SA (5 neighbours, most constrained) — because every cell must be filled eventually, do the hard one first and fail early (fail-first). Value = LCV: for that cell, try the colour that rules out the fewest neighbour choices; since we only need one solution, try the roomiest value first and keep maximum flexibility (succeed-first). Alongside, IKARI counts each cell's remaining colours and Manten forward-checks (delete the just-used colour from neighbours after every fill), so each step is left a single legal colour — ①→⑦ straight through with zero backtracks.</span></figcaption>
</figure>

動的看：上方互動頁 §6.3 面板可開關前向檢查、比較回溯次數。

<figure class="lesson-hero" style="margin-top:14px">
<svg viewBox="0 0 560 480" width="100%" role="img" aria-label="澳洲約束圖的一組合法 3 著色：WA=紅、NT=綠、SA=藍、Q=紅、NSW=綠、V=紅、T=綠，相鄰區域皆不同色。Australia constraint graph, one valid 3-colouring; adjacent regions differ.">
<rect x="0" y="0" width="560" height="480" rx="16" fill="#0F1535"/>
<text x="280" y="34" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="17" font-weight="700">澳洲 7 區的一組合法 3 著色 · a valid 3-colouring</text>
<image href="../assets/acro-family.png" x="436" y="52" width="110" height="36"/>
<g stroke="#8892b0" stroke-width="3" stroke-opacity="0.65">
<line x1="100" y1="250" x2="220" y2="120"/>
<line x1="100" y1="250" x2="255" y2="255"/>
<line x1="220" y1="120" x2="255" y2="255"/>
<line x1="220" y1="120" x2="390" y2="140"/>
<line x1="255" y1="255" x2="390" y2="140"/>
<line x1="255" y1="255" x2="420" y2="275"/>
<line x1="255" y1="255" x2="335" y2="365"/>
<line x1="390" y1="140" x2="420" y2="275"/>
<line x1="420" y1="275" x2="335" y2="365"/>
</g>
<g font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700" text-anchor="middle" paint-order="stroke" stroke="#0A0A0F" stroke-width="3" fill="#FFFFFF">
<circle cx="100" cy="250" r="30" fill="#E53935" stroke="#0A0A0F" stroke-width="2"/><text x="100" y="256" stroke="none">WA</text>
<circle cx="220" cy="120" r="30" fill="#43A047" stroke="#0A0A0F" stroke-width="2"/><text x="220" y="126" stroke="none">NT</text>
<circle cx="255" cy="255" r="30" fill="#1E88E5" stroke="#0A0A0F" stroke-width="2"/><text x="255" y="261" stroke="none">SA</text>
<circle cx="390" cy="140" r="30" fill="#E53935" stroke="#0A0A0F" stroke-width="2"/><text x="390" y="146" stroke="none">Q</text>
<circle cx="420" cy="275" r="30" fill="#43A047" stroke="#0A0A0F" stroke-width="2"/><text x="420" y="281" stroke="none" font-size="13">NSW</text>
<circle cx="335" cy="365" r="30" fill="#E53935" stroke="#0A0A0F" stroke-width="2"/><text x="335" y="371" stroke="none">V</text>
<circle cx="470" cy="400" r="30" fill="#43A047" stroke="#0A0A0F" stroke-width="2"/><text x="470" y="406" stroke="none">T</text>
</g>
<g font-family="Helvetica,Arial,sans-serif" font-size="13" fill="#C8D0E8" text-anchor="start">
<circle cx="40" cy="452" r="9" fill="#E53935"/><text x="56" y="457" stroke="none">red</text>
<circle cx="130" cy="452" r="9" fill="#43A047"/><text x="146" y="457" stroke="none">green</text>
<circle cx="240" cy="452" r="9" fill="#1E88E5"/><text x="256" y="457" stroke="none">blue</text>
<text x="330" y="457" fill="#8892b0">T 無邊＝孤立 (no edges, isolated)</text>
</g>
</svg>
<figcaption>↑ 上表那條賦值序跑完的<strong>實際著色樣態</strong>：7 區用 3 色、每條連線兩端都不同色 ＝ 一組合法解。連線＝相鄰約束；SA 連 5 個鄰居(degree 最高)、T 無連線(孤立)。<span class="en">The actual coloured state the trace above produces: 7 regions, 3 colours, every edge joins two different colours = one valid solution. Edges are adjacency constraints; SA has 5 neighbours (highest degree), T is isolated.</span></figcaption>
</figure>

**武器三：局部搜尋 min-conflicts（§6.4）**——不從空盤慢慢填,而是**先全部填滿(容忍一堆衝突)**,再一步步修。白話:先亂擺,然後每次挑一個「正在打架」的變數,把它移到**衝突最少**的位置,像滾下坡一樣把總衝突數降下去。
> **實例(8 皇后)**:8 個皇后各佔一欄,開局隨便放、彼此攻擊;每步挑一個被攻擊的皇后,在**它那一欄**內移到「跟其他皇后衝突最少」的列。驚人之處:這招的步數**幾乎不隨盤面變大而增加**——AIMA 記載連 **100 萬皇后**也約 **~50 步**內解完,而標準回溯在這種規模早就爆掉。所以約束密、解很多、規模巨大的題,首選它。
>
> **白話譬喻**:像一桌人排座位——先隨便坐,每輪挑一個「跟鄰座吵最兇」的人,把他換到「最少人會吵」的空位;一輪輪下去,**就算整桌上百萬人,通常也幾十輪就全安靜**。(動的看:上方互動頁 §6.4 面板調 N 看皇后往最少衝突列移。)

**實際演練（4 皇后，三劍客合演）**——min-conflicts 的一種可能過程,**3 步**把衝突降到 0:

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 360" width="100%" role="img" aria-label="4 皇后 min-conflicts 逐步：每欄一個皇后，從全在第 0 列(6 對衝突)開始，每步把最受攻擊的皇后移到同欄中衝突最少的列，3 步得到解 [1,3,0,2]，0 衝突。">
<rect x="0" y="0" width="720" height="360" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">4 皇后 min-conflicts · 一種可能過程 (3 步 → 0 衝突)</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="13" fill="#F2C14E" text-anchor="middle" font-weight="700">
<text x="265" y="62">c0→列1 · 剩1</text><text x="440" y="62">c1→列3 · 剩0</text><text x="615" y="62">c3→列2 · 剩0</text>
</g>
<g stroke="#8892b0" stroke-width="3" fill="none"><path d="M158 130 L198 130" marker-end="url(#ar)"/><path d="M333 130 L373 130" marker-end="url(#ar)"/><path d="M508 130 L548 130" marker-end="url(#ar)"/></g>
<defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#8892b0"/></marker></defs>
<g stroke="#3A4680" stroke-width="1">
<g transform="translate(30,70)"><rect x="0" y="0" width="120" height="120" fill="#1A2246" stroke="#3A4680" stroke-width="2"/><line x1="30" y1="0" x2="30" y2="120"/><line x1="60" y1="0" x2="60" y2="120"/><line x1="90" y1="0" x2="90" y2="120"/><line x1="0" y1="30" x2="120" y2="30"/><line x1="0" y1="60" x2="120" y2="60"/><line x1="0" y1="90" x2="120" y2="90"/><line x1="15" y1="15" x2="105" y2="15" stroke="#E74238" stroke-width="4" stroke-opacity="0.85"/><g stroke="#0A0A0F" stroke-width="1"><circle cx="15" cy="15" r="9" fill="#E74238"/><circle cx="45" cy="15" r="9" fill="#E74238"/><circle cx="75" cy="15" r="9" fill="#E74238"/><circle cx="105" cy="15" r="9" fill="#E74238"/></g><g fill="#FFFFFF" stroke="none" font-family="Helvetica,Arial,sans-serif" font-size="9" font-weight="700" text-anchor="middle"><text x="15" y="18">3</text><text x="45" y="18">3</text><text x="75" y="18">3</text><text x="105" y="18">3</text></g><circle cx="15" cy="15" r="13" fill="none" stroke="#FFFFFF" stroke-width="2.5"/></g>
<g transform="translate(205,70)"><rect x="0" y="0" width="120" height="120" fill="#1A2246" stroke="#3A4680" stroke-width="2"/><line x1="30" y1="0" x2="30" y2="120"/><line x1="60" y1="0" x2="60" y2="120"/><line x1="90" y1="0" x2="90" y2="120"/><line x1="0" y1="30" x2="120" y2="30"/><line x1="0" y1="60" x2="120" y2="60"/><line x1="0" y1="90" x2="120" y2="90"/><line x1="15" y1="45" x2="45" y2="15" stroke="#E74238" stroke-width="4" stroke-opacity="0.85"/><line x1="45" y1="15" x2="105" y2="15" stroke="#E74238" stroke-width="4" stroke-opacity="0.85"/><g stroke="#0A0A0F" stroke-width="1"><circle cx="15" cy="45" r="9" fill="#E74238"/><circle cx="45" cy="15" r="9" fill="#E74238"/><circle cx="75" cy="15" r="9" fill="#E74238"/><circle cx="105" cy="15" r="9" fill="#E74238"/></g><circle cx="45" cy="15" r="13" fill="none" stroke="#FFFFFF" stroke-width="2.5"/><g fill="#FFFFFF" stroke="none" font-family="Helvetica,Arial,sans-serif" font-size="9" font-weight="700" text-anchor="middle"><text x="15" y="48">1</text><text x="45" y="18">3</text><text x="75" y="18">2</text><text x="105" y="18">2</text></g></g>
<g transform="translate(380,70)"><rect x="0" y="0" width="120" height="120" fill="#1A2246" stroke="#3A4680" stroke-width="2"/><line x1="30" y1="0" x2="30" y2="120"/><line x1="60" y1="0" x2="60" y2="120"/><line x1="90" y1="0" x2="90" y2="120"/><line x1="0" y1="30" x2="120" y2="30"/><line x1="0" y1="60" x2="120" y2="60"/><line x1="0" y1="90" x2="120" y2="90"/><line x1="75" y1="15" x2="105" y2="15" stroke="#E74238" stroke-width="4" stroke-opacity="0.85"/><g stroke="#0A0A0F" stroke-width="1"><circle cx="15" cy="45" r="9" fill="#F2C14E"/><circle cx="45" cy="105" r="9" fill="#F2C14E"/><circle cx="75" cy="15" r="9" fill="#E74238"/><circle cx="105" cy="15" r="9" fill="#E74238"/></g><circle cx="105" cy="15" r="13" fill="none" stroke="#FFFFFF" stroke-width="2.5"/><g fill="#FFFFFF" stroke="none" font-family="Helvetica,Arial,sans-serif" font-size="9" font-weight="700" text-anchor="middle"><text x="75" y="18">1</text><text x="105" y="18">1</text></g></g>
<g transform="translate(555,70)"><rect x="0" y="0" width="120" height="120" fill="#13341F" stroke="#34C759" stroke-width="3"/><line x1="30" y1="0" x2="30" y2="120"/><line x1="60" y1="0" x2="60" y2="120"/><line x1="90" y1="0" x2="90" y2="120"/><line x1="0" y1="30" x2="120" y2="30"/><line x1="0" y1="60" x2="120" y2="60"/><line x1="0" y1="90" x2="120" y2="90"/><g stroke="#0A0A0F" stroke-width="1"><circle cx="15" cy="45" r="9" fill="#F2C14E"/><circle cx="45" cy="105" r="9" fill="#F2C14E"/><circle cx="75" cy="15" r="9" fill="#F2C14E"/><circle cx="105" cy="75" r="9" fill="#F2C14E"/></g><circle cx="105" cy="75" r="13" fill="none" stroke="#34C759" stroke-width="3"/></g>
</g>
<g font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#C8D0E8">
<text x="90" y="210">IKARI 數:6 對</text><text x="265" y="210">IKARI 數:4 對</text><text x="440" y="210">IKARI 數:1 對</text><text x="615" y="210" fill="#34C759">0 對 → 解出</text>
</g>
<image href="../assets/acro-ikari.png" x="70" y="246" width="60" height="72"/>
<text x="100" y="336" text-anchor="middle" fill="#E74238" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">先數幾對在打架</text>
<image href="../assets/acro-5a10.png" x="320" y="246" width="68" height="72"/>
<text x="354" y="336" text-anchor="middle" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">挑最吵的先搬</text>
<image href="../assets/acro-manten.png" x="560" y="246" width="75" height="72"/>
<text x="598" y="336" text-anchor="middle" fill="#1E88E5" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">搬到同欄最少衝突的列</text>
</svg>
<figcaption>↑ <strong>三劍客合演 min-conflicts（4 皇后）</strong>：每欄固定一個皇后,開局全擠第 0 列。<strong>看圖的編碼</strong>:<span style="color:#E74238;font-weight:700">紅點</span>＝正在衝突(被攻擊)的皇后、<span style="color:#E74238;font-weight:700">紅線</span>＝這兩隻互相攻擊(同列或同斜線)、<span style="color:#F2C14E;font-weight:700">金點</span>＝目前無衝突、<strong>白圈</strong>＝這一步要搬的那隻、<span style="color:#34C759;font-weight:700">綠框</span>＝全部沒紅＝解出。<strong>皇后身上的數字</strong>＝IKARI 數出牠正被幾隻攻擊(數字越大越吵);<strong>白圈</strong>那隻＝5A10 挑的最吵皇后;標題 `cX→列Y · 剩N`＝Manten 試算該欄每一列後,挑出衝突最少(剩 N 個)的落點。**IKARI** 先數衝突(連幾條紅線就是幾對),**5A10** 挑最受攻擊的皇后,**Manten** 把它搬到同欄裡「衝突最少」的列。3 步:`[0,0,0,0]`(6)→`[1,0,0,0]`(4)→`[1,3,0,0]`(1)→`[1,3,0,2]`(0)。min-conflicts 是隨機起手、這是其中一條路徑;重點是它<strong>滾下坡、很少回頭</strong>,所以百萬皇后也幾十步解完。<span class="en">The trio run min-conflicts on 4-queens: one queen per column, all starting on row 0. Encoding: red dot = a queen currently in conflict (attacked), red line = those two attack each other (same row or diagonal), gold dot = currently conflict-free, white ring = the queen moved this step, green frame = no red left = solved. The number on each queen = how many queens attack it (IKARI's count; bigger = louder); the white ring marks the loudest one 5A10 picks; the title `cX→列Y · 剩N` = Manten's chosen landing row with the fewest remaining conflicts (N). IKARI counts conflicts (one red line per attacking pair), 5A10 picks the most-attacked queen, Manten slides it to the least-conflicting row in its column. Three moves: 6→4→1→0 conflicts, ending at the solution [1,3,0,2]. Min-conflicts starts randomly; this is one such path — it rolls downhill and rarely backtracks, which is why even a million queens finish in tens of steps.</span></figcaption>
</figure>

**武器四：利用結構（§6.5）**——因為狀態被 factor 成一張約束圖,「這題長什麼樣」就變得可以分析、對症下藥。
- **樹狀 CSP → O(n·d²) 快解**:約束圖若是一棵**樹**(沒有迴圈),有保證不回溯的解法——先拓撲排序,從葉往根做一遍弧相容,再從根往葉指派,一路無矛盾。
- **一般圖 → cutset 條件化**:圖有迴圈時,拿掉**一小組點(cutset)**讓剩下變成樹,再對 cutset 的每種賦值各解一次樹。
> **實例**:(樹)鏈狀 `A–B–C–D–E`、各 `{R,G,B}`、相鄰不同色 → n=5、d=3,約 `n·d² = 5·9 = 45` 的工作量,無回溯。(cutset)澳洲圖有三角形、不是樹,但拿掉 **SA 這 1 個點**剩下就是樹 → cutset 大小 1,SA 的 3 色各解一次樹即可(呼應下方「選方法」算的 **162 vs 2187**)。

**實際演練（樹狀 CSP，三劍客合演）**——鏈狀 `A–B–C–D–E`、各 `{R,G,B}`、相鄰不同色。樹只走**兩遍**就解完、保證不回溯:**5A10** 先定根 A、排出處理順序;**IKARI** 從葉往根做一遍弧相容(確認每個父節點都有子節點能搭,值域沒被削空＝保證有解);**Manten** 再從根往葉上色,每格只要跟左鄰不同色,一路不回頭。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 400" width="100%" role="img" aria-label="樹狀 CSP 兩遍解法演練：鏈 A-B-C-D-E，各值域 {R,G,B}，相鄰不同色。第一遍反向弧相容從葉 E 到根 A，每條弧都有支持、值域不空；第二遍前向指派從根 A 到葉 E，每格只要不同於左鄰，得解 A紅 B綠 C紅 D綠 E紅，無回溯，工作量約 n·d²=5·9。">
<rect x="0" y="0" width="720" height="400" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">樹狀 CSP · 兩遍解完 (鏈 A–B–C–D–E · 各 {R,G,B} · 相鄰≠)</text>
<defs>
<marker id="arR2" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#34C759"/></marker>
<marker id="arL2" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#F2C14E"/></marker>
</defs>
<g stroke="#8892b0" stroke-width="2"><line x1="142" y1="84" x2="218" y2="84"/><line x1="262" y1="84" x2="338" y2="84"/><line x1="382" y1="84" x2="458" y2="84"/><line x1="502" y1="84" x2="578" y2="84"/></g>
<g fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="14" text-anchor="middle" font-weight="700"><text x="180" y="78">≠</text><text x="300" y="78">≠</text><text x="420" y="78">≠</text><text x="540" y="78">≠</text></g>
<g stroke="#8892b0" stroke-width="2"><circle cx="120" cy="84" r="22" fill="#2A3357"/><circle cx="240" cy="84" r="22" fill="#2A3357"/><circle cx="360" cy="84" r="22" fill="#2A3357"/><circle cx="480" cy="84" r="22" fill="#2A3357"/><circle cx="600" cy="84" r="22" fill="#2A3357"/></g>
<g fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="18" font-weight="700" text-anchor="middle"><text x="120" y="90">A</text><text x="240" y="90">B</text><text x="360" y="90">C</text><text x="480" y="90">D</text><text x="600" y="90">E</text></g>
<text x="120" y="58" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11" text-anchor="middle">根 root</text>
<text x="600" y="58" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11" text-anchor="middle">葉 leaf</text>
<path d="M600 128 L120 128" stroke="#F2C14E" stroke-width="3" fill="none" marker-end="url(#arL2)"/>
<text x="360" y="150" text-anchor="middle" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">① IKARI 反向弧相容（葉 E → 根 A）：每條弧都有支持 → 值域不空 → 保證有解、不回溯</text>
<g stroke="#8892b0" stroke-width="2"><line x1="142" y1="206" x2="218" y2="206"/><line x1="262" y1="206" x2="338" y2="206"/><line x1="382" y1="206" x2="458" y2="206"/><line x1="502" y1="206" x2="578" y2="206"/></g>
<g fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="14" text-anchor="middle" font-weight="700"><text x="180" y="200">≠</text><text x="300" y="200">≠</text><text x="420" y="200">≠</text><text x="540" y="200">≠</text></g>
<g stroke="#0A0A0F" stroke-width="1.5"><circle cx="120" cy="206" r="22" fill="#E74238"/><circle cx="240" cy="206" r="22" fill="#34C759"/><circle cx="360" cy="206" r="22" fill="#E74238"/><circle cx="480" cy="206" r="22" fill="#34C759"/><circle cx="600" cy="206" r="22" fill="#E74238"/></g>
<g fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="18" font-weight="700" text-anchor="middle"><text x="120" y="212">A</text><text x="240" y="212">B</text><text x="360" y="212">C</text><text x="480" y="212">D</text><text x="600" y="212">E</text></g>
<path d="M120 250 L600 250" stroke="#34C759" stroke-width="3" fill="none" marker-end="url(#arR2)"/>
<text x="360" y="272" text-anchor="middle" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">② Manten 前向指派（根 A → 葉 E）：每格只要 ≠ 左鄰,一路不回頭</text>
<text x="360" y="296" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">解：A=紅 · B=綠 · C=紅 · D=綠 · E=紅 ｜ 只走兩遍 · 工作量 ∝ n·d² = 5·9 · 無回溯</text>
<image href="../assets/acro-ikari.png" x="70" y="312" width="52" height="62"/>
<text x="96" y="390" text-anchor="middle" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">①弧相容那遍</text>
<image href="../assets/acro-5a10.png" x="320" y="312" width="58" height="62"/>
<text x="349" y="390" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">定根·排順序</text>
<image href="../assets/acro-manten.png" x="556" y="312" width="64" height="62"/>
<text x="588" y="390" text-anchor="middle" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">②前向上色</text>
</svg>
<figcaption>↑ <strong>三劍客合演 樹狀 CSP（鏈 A–B–C–D–E）</strong>：樹沒有迴圈,所以能保證**兩遍解完、零回溯**。<strong>5A10</strong> 先定根(取 A)、排出從葉到根的處理順序;<strong>IKARI</strong> 跑第①遍<strong>反向弧相容</strong>(從葉 E 往根 A,逐條確認父節點的每個值都有子節點能搭)——只要跑完沒有任何值域被削成空,就**保證有解**;<strong>Manten</strong> 跑第②遍<strong>前向指派</strong>(從根 A 往葉 E 上色,每格只要跟左鄰不同色),一路不回頭,得解 A=紅 B=綠 C=紅 D=綠 E=紅。對比回溯的最壞指數,樹只要 <strong>O(n·d²)</strong>——這就是「看懂約束圖長相、對症下藥」的威力。(迴圈圖見下方 K₃ 與「拿掉 SA → 樹」兩圖:cutset 把一般圖砍成樹再套這招。)<span class="en">The trio run the tree-CSP solver on a chain A–B–C–D–E. A tree has no cycles, so two passes solve it with zero backtracking. 5A10 picks a root (A) and orders variables leaf-to-root; IKARI runs pass ① backward arc consistency (from leaf E toward root A, checking every parent value has a supporting child) — if no domain empties, a solution is guaranteed; Manten runs pass ② forward assignment (root A to leaf E, each node just differs from its parent), never backtracking, giving A=red B=green C=red D=green E=red. Versus the worst-case exponential of backtracking, a tree costs only O(n·d²) — the payoff of reading the constraint-graph shape. (For cyclic graphs see the K₃ and "remove SA → tree" figures below: cutset conditioning cuts a general graph down to a tree, then applies this.)</span></figcaption>
</figure>

*表 Table — 看約束圖長相挑招：*

| 約束圖長相 Graph shape | 用哪招 Method | 代價 Cost |
|---|---|---|
| 一棵樹（無迴圈）tree | 拓撲排序＋反向弧相容＋前向指派 | **O(n·d²)**，無回溯 |
| 近樹／能砍小 cutset near-tree | cutset 條件化（砍 SA）| `dᶜ ×` 樹解（c = cutset 大小）|
| 一般圖、約束密 dense | 回溯＋MRV＋LCV＋前向檢查 | 最壞指數，啟發式大幅剪枝 |
| 大而密、解多 huge & dense | min-conflicts 區域搜尋 | 經驗上步數近常數 |

**為什麼這樣挑？（決定因素 → 對症的招）**——同一題,約束圖的「長相」決定哪招划算。依序問三件事:① **有沒有迴圈**(無＝樹→可用保證不回溯的樹法);② 有迴圈就問**砍掉一小組點能不能變成樹**(能→cutset 把難題縮成幾個樹);③ 都不行,再看**規模與解的密度**(巨大且解多→min-conflicts 滾下坡,否則一般密圖用回溯靠啟發式剪枝)。下圖是 5A10 的「選招流程」:

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 730 460" width="100%" role="img" aria-label="選方法決策流程：先看約束圖有沒有迴圈——無迴圈(樹)用樹-CSP，O(n·d²) 無回溯；有迴圈但砍掉小 cutset 就變樹，則用 cutset 條件化，d 的 c 次方乘以樹解；規模巨大解又多，用 min-conflicts 區域搜尋；否則一般密圖用回溯加 MRV、LCV、前向檢查。決定因素依序是：有無迴圈、cutset 砍得夠小嗎、規模與解的密度。">
<rect x="0" y="0" width="730" height="460" rx="16" fill="#0F1535"/>
<text x="340" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">選方法：看約束圖長相挑招（5A10 的選招流程）</text>
<image href="../assets/acro-5a10.png" x="636" y="30" width="42" height="46"/>
<defs><marker id="arD3" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#8892b0"/></marker></defs>
<rect x="95" y="40" width="160" height="30" rx="8" fill="#1A2246" stroke="#8892b0" stroke-width="1.5"/>
<text x="175" y="60" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">約束圖長什麼樣？</text>
<g stroke="#8892b0" stroke-width="2" fill="none"><path d="M175 70 L175 80" marker-end="url(#arD3)"/><path d="M223 110 L330 110" marker-end="url(#arD3)"/><path d="M175 140 L175 174" marker-end="url(#arD3)"/><path d="M223 205 L330 205" marker-end="url(#arD3)"/><path d="M175 235 L175 269" marker-end="url(#arD3)"/><path d="M223 300 L330 300" marker-end="url(#arD3)"/><path d="M175 330 L175 366" marker-end="url(#arD3)"/></g>
<g fill="#1A2246" stroke="#8892b0" stroke-width="1.5"><polygon points="175,80 223,110 175,140 127,110"/><polygon points="175,175 223,205 175,235 127,205"/><polygon points="175,270 223,300 175,330 127,300"/></g>
<g fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700" text-anchor="middle"><text x="175" y="114">有迴圈？</text><text x="175" y="200">砍小點集</text><text x="175" y="214">就變樹？</text><text x="175" y="295">規模巨大</text><text x="175" y="309">解又多？</text></g>
<g fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700"><text x="276" y="104" text-anchor="middle">無迴圈＝樹</text><text x="182" y="160">有迴圈</text><text x="276" y="199" text-anchor="middle">砍得小→樹</text><text x="182" y="256">仍多迴圈</text><text x="276" y="294" text-anchor="middle">巨大·解多</text><text x="182" y="353">一般密圖</text></g>
<rect x="330" y="86" width="385" height="48" rx="8" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<rect x="330" y="181" width="385" height="48" rx="8" fill="#0F3330" stroke="#2BB3A3" stroke-width="2"/>
<rect x="330" y="276" width="385" height="48" rx="8" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<rect x="95" y="368" width="430" height="50" rx="8" fill="#3A2A10" stroke="#F2C14E" stroke-width="2"/>
<g font-family="Helvetica,Arial,sans-serif" text-anchor="start"><text x="342" y="106" fill="#F5F7FC" font-size="13" font-weight="700">樹-CSP：拓撲排序＋反向弧相容＋前向指派</text><text x="342" y="124" fill="#C8D0E8" font-size="11">代價 O(n·d²)、保證不回溯 — 結構紅利</text><text x="342" y="201" fill="#F5F7FC" font-size="13" font-weight="700">cutset 條件化：砍掉小點集(如 SA)→變成樹</text><text x="342" y="219" fill="#C8D0E8" font-size="11">代價 dᶜ × 樹解 (c＝cutset 大小) — 難題縮成幾個樹</text><text x="342" y="296" fill="#F5F7FC" font-size="13" font-weight="700">min-conflicts 區域搜尋：亂擺→每步修最吵的</text><text x="342" y="314" fill="#C8D0E8" font-size="11">步數近常數(百萬皇后 ~50 步) — 快但不保證完備</text><text x="108" y="391" fill="#F5F7FC" font-size="13" font-weight="700">回溯＋MRV＋LCV＋前向檢查</text><text x="108" y="409" fill="#C8D0E8" font-size="11">最壞指數,但啟發式大幅剪枝 — 完備·通用</text></g>
<text x="365" y="446" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">決定因素：① 有沒有迴圈 → ② cutset 砍得夠小嗎 → ③ 規模大不大／解多不多</text>
</svg>
<figcaption>↑ <strong>5A10 的選招流程</strong>：先看約束圖**有沒有迴圈**——無迴圈(樹)就能用<span style="color:#34C759;font-weight:700">樹-CSP</span>(兩遍、O(n·d²)、零回溯);有迴圈就問**砍掉一小組點能不能變成樹**,能的話用<span style="color:#2BB3A3;font-weight:700">cutset 條件化</span>(把一道難題縮成 dᶜ 個樹問題);若 cutset 砍不小,再看規模——**巨大又解多**用<span style="color:#1E88E5;font-weight:700">min-conflicts</span>(滾下坡、步數近常數,但不保證完備),一般密圖就用<span style="color:#F2C14E;font-weight:700">回溯＋MRV＋LCV＋前向檢查</span>(完備通用,靠啟發式把指數空間剪小)。**三個決定因素**(有無迴圈 → cutset 大小 → 規模/解密度)對應四招的特色:樹法吃「結構紅利」、cutset 吃「化整為零」、min-conflicts 吃「大數法則」、回溯吃「完備＋啟發式」。<span class="en">5A10's method-picker. First ask whether the constraint graph has a cycle: no cycle (a tree) → tree-CSP (two passes, O(n·d²), zero backtracking). Has a cycle → can a small node set be removed to make it a tree? If yes → cutset conditioning (turn one hard problem into dᶜ tree problems). If the cutset can't be made small, look at scale: huge with many solutions → min-conflicts (rolls downhill, near-constant steps, but not complete); otherwise a general dense graph → backtracking + MRV + LCV + forward checking (complete and general, heuristics prune the exponential space). The three deciding factors — cycle? cutset size? scale/solution-density — map to four distinct strengths: structure dividend, divide-and-conquer, law of large numbers, and completeness-plus-heuristics.</span></figcaption>
</figure>

動的看：上方互動頁 §6.5 面板可「移除 cutset SA」把澳洲圖變成樹。

::: en
**Weapon 1 — constraint propagation / AC-3 (§6.2).** Before or during search, delete values that can't possibly work — don't wait to hit the wall mid-guess; read the constraints and cross out the doomed options first. Arc `(Xᵢ,Xⱼ)` is arc-consistent ⟺ *every* value in `Dᵢ` has *at least one* non-conflicting partner in `Dⱼ`; a value with no partner is deleted from `Dᵢ`. **AC-3** holds a queue of arcs and "revises" until all are consistent; if any domain hits **empty (∅)**, the partial assignment is proven unsolvable — **without any backtracking**. *Example (AIMA's `X = Y²`, §6.2):* `X, Y ∈ {0..9}`, constraint `X = Y²`. Revising `(X,Y)` keeps only X-values with a square root in range → `Dₓ` shrinks 10 → **{0,1,4,9} = 4**; revising `(Y,X)` keeps only Y whose square lands in `Dₓ` → `D_Y` → **{0,1,2,3} = 4**. Before search even starts, the space drops from 10×10=100 to 4×4 = **16**. (Australia version in ex 6.11: fixing `WA=green`, `V=red` propagates until `Q` empties to ∅.) **Weapon 2 — backtracking + ordering + forward checking (§6.3).** Fill one variable at a time, erase and retry on contradiction; three tricks keep it from filling blindly — **MRV** (do the cell with fewest legal values first = *fail-first*: attack the hardest, die early rather than deep), **LCV** (for that cell, try the colour that boxes neighbours in least), **forward checking / MAC** (after each fill, immediately prune conflicting values from neighbours — inference inside every step). *Example (Australia 3-colour, MRV + forward checking, zero backtracks):* `WA=red` ⇒ `NT{G,B}, SA{G,B}`; MRV picks SA (5 neighbours, most constrained), `SA=blue` ⇒ `NT{G}, Q{R,G}, NSW{R,G}, V{R,G}`; MRV picks the singleton `NT=green` ⇒ `Q{R}`; `Q=red` ⇒ `NSW{G}`; `NSW=green` ⇒ `V{R}`; `V=red`; `T` free — a full solution with **no backtracking**, because ordering + forward checking leave each step a single legal value. **Weapon 3 — min-conflicts local search (§6.4):** don't build up from empty — start *fully assigned* (conflicts and all), then repeatedly pick a conflicted variable and slide it to the value with fewest conflicts, rolling downhill on total conflicts. *Example (8-queens):* one queen per column, placed badly; each step move an attacked queen *within its column* to the least-conflicting row. The striking part: step count barely grows with size — AIMA reports even **a million queens** solved in about **~50 steps**, where generic backtracking has long since blown up. Best for dense constraints, many solutions, huge scale. **Weapon 4 — exploit structure (§6.5):** because the state is a constraint *graph*, you can diagnose the problem's shape and treat it accordingly. **Tree-CSPs** solve in **O(n·d²)** with no backtracking (topological order, one backward arc-consistency pass, then forward assignment); general graphs use **cutset conditioning** — remove a small cutset so the rest is a tree, then solve the tree per cutset assignment. *Example:* a chain `A–B–C–D–E`, each `{R,G,B}`, adjacent-differ → n=5, d=3, work ≈ `n·d² = 5·9 = 45`, no backtracking; Australia isn't a tree (triangle), but removing the single node **SA** makes it one → cutset size 1, solve the tree once per SA colour (the **162 vs 2187** figure in "choosing a method" below). *Aids:* the `X=Y²` prune, the Australia no-backtrack trace, and the graph-shape→method map are tabulated above (bilingual headers), and each weapon's live panel sits in the embedded interactive (§6.2–6.5). Plain analogy for min-conflicts — a table of people seated at random: each round, take whoever clashes most with a neighbour and move them to the emptiest-of-conflict seat; even a million people usually go quiet in tens of rounds.
:::

::: src
出處 Source：AIMA 3rd ed. §6.2（arc consistency / AC-3）、§6.3（backtracking / MRV / LCV / forward checking / MAC）、§6.4（min-conflicts local search）、§6.5（tree-structured CSPs / cutset conditioning），作者改寫重述。實例皆取自 AIMA 標準範例：`X=Y²` 弧相容修剪為 §6.2 原例；澳洲 3 色前向檢查賦值序為作者依地圖鄰接關係推導的無回溯 trace；min-conflicts 百萬皇后 ~50 步為 §6.4 記載之經驗結果；鏈狀樹 O(n·d²)、SA cutset 為 §6.5。Worked examples from R&N's own cases (§6.2 `X=Y²`; §6.4 million-queens ~50 steps; §6.5 tree/cutset); the Australia forward-checking trace is the author's own no-backtrack derivation from the map's adjacencies. 著色樣態圖為作者自製 SVG(標準澳洲鄰接圖 + 上述 trace 產生的合法解),非第三方素材。The coloured-graph SVG is the author's own (standard Australia adjacencies + the solution from the trace above), not third-party.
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

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 440 320" width="100%" role="img" aria-label="WA、NT、SA 三者兩兩相鄰構成三角形 K3；三個點彼此必須不同色，所以至少需要 3 色，2 色無法著色。">
<rect x="0" y="0" width="440" height="320" rx="16" fill="#0F1535"/>
<text x="220" y="32" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">WA - NT - SA : K3 (all mutually adjacent)</text>
<image href="../assets/acro-family.png" x="314" y="46" width="104" height="34"/>
<g stroke="#F2C14E" stroke-width="4" stroke-opacity="0.9">
<line x1="110" y1="225" x2="220" y2="95"/>
<line x1="220" y1="95" x2="330" y2="225"/>
<line x1="110" y1="225" x2="330" y2="225"/>
</g>
<g font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700" text-anchor="middle" fill="#FFFFFF">
<circle cx="110" cy="225" r="32" fill="#E53935" stroke="#0A0A0F" stroke-width="2"/><text x="110" y="231">WA</text>
<circle cx="220" cy="95" r="32" fill="#43A047" stroke="#0A0A0F" stroke-width="2"/><text x="220" y="101">NT</text>
<circle cx="330" cy="225" r="32" fill="#1E88E5" stroke="#0A0A0F" stroke-width="2"/><text x="330" y="231">SA</text>
</g>
<g font-family="Helvetica,Arial,sans-serif" font-size="14" fill="#F2C14E" text-anchor="middle">
<text x="150" y="150">≠</text><text x="290" y="150">≠</text><text x="220" y="250">≠</text>
</g>
<text x="220" y="298" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="13">3 colours OK · 2 colours → one edge clashes → 0 solutions</text>
</svg>
<figcaption>↑ 步驟②的三角形：WA、NT、SA 三者<strong>兩兩相鄰</strong>(三條邊、每條都要求兩端不同色),所以<strong>至少要 3 色</strong>。只給 2 色,三個點塞兩色必有一條邊兩端同色 → 無法著色 → <strong>0 解</strong>。<span class="en">The K₃ triangle from step ②: WA, NT, SA are pairwise adjacent (every edge demands different colours), so you need ≥3 colours; with only 2, two of the three must share a colour on some edge → not colourable → 0 solutions.</span></figcaption>
</figure>

> **③ 圖有三角形＝不是樹,但差一點點。** 樹狀 O(n·d²) 快解需要圖是一棵樹;澳洲圖有迴圈,不是樹。但只要拿掉 **SA 這 1 個點**(它連 5 個鄰居、degree 最高),剩下的圖就變成樹了 → **cutset ＝ {SA}、大小 1**。於是用 **cutset 條件化**:SA 的 **3** 種顏色各解一次樹,每次樹解是多項式級 **O(n·d²) ≈ 6·3² ＝ 54** 的工作量,合計約 **3 × 54 ＝ 162**——用結構把 2187 的指數級壓成 162 的多項式級。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 560 340" width="100%" role="img" aria-label="拿掉 SA 後，剩下的 WA–NT–Q–NSW–V 連成一條鏈（樹），T 孤立，整張圖沒有迴圈。">
<rect x="0" y="0" width="560" height="340" rx="16" fill="#0F1535"/>
<text x="280" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">remove SA (cutset) -&gt; the rest is a tree (a path)</text>
<g opacity="0.33">
<circle cx="500" cy="78" r="26" fill="#1E88E5" stroke="#F5F7FC" stroke-width="2" stroke-dasharray="5 4"/>
<text x="500" y="83" text-anchor="middle" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">SA</text>
</g>
<text x="500" y="122" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="12">cutset removed</text>
<g stroke="#43A047" stroke-width="5" stroke-opacity="0.9">
<line x1="70" y1="175" x2="175" y2="175"/>
<line x1="175" y1="175" x2="280" y2="175"/>
<line x1="280" y1="175" x2="385" y2="175"/>
<line x1="385" y1="175" x2="490" y2="175"/>
</g>
<g font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700" text-anchor="middle" fill="#FFFFFF">
<circle cx="70" cy="175" r="28" fill="#2A3566" stroke="#0A0A0F" stroke-width="2"/><text x="70" y="180">WA</text>
<circle cx="175" cy="175" r="28" fill="#2A3566" stroke="#0A0A0F" stroke-width="2"/><text x="175" y="180">NT</text>
<circle cx="280" cy="175" r="28" fill="#2A3566" stroke="#0A0A0F" stroke-width="2"/><text x="280" y="180">Q</text>
<circle cx="385" cy="175" r="28" fill="#2A3566" stroke="#0A0A0F" stroke-width="2"/><text x="385" y="180" font-size="12">NSW</text>
<circle cx="490" cy="175" r="28" fill="#2A3566" stroke="#0A0A0F" stroke-width="2"/><text x="490" y="180">V</text>
<circle cx="280" cy="268" r="28" fill="#2A3566" stroke="#0A0A0F" stroke-width="2"/><text x="280" y="273">T</text>
</g>
<text x="280" y="314" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="13">chain WA-NT-Q-NSW-V + isolated T = tree (no cycle) -&gt; tree-CSP O(n d^2), no backtracking</text>
<image href="../assets/acro-family.png" x="24" y="250" width="112" height="37"/>
</svg>
<figcaption>↑ 步驟③：拿掉 <strong>SA</strong>(它連 5 個鄰居、degree 最高)後,剩下的 WA–NT–Q–NSW–V 連成<strong>一條鏈</strong>、T 孤立——整張圖<strong>沒有迴圈＝一棵樹</strong>,於是能用樹狀 <strong>O(n·d²)</strong> 無回溯秒解。所以 SA 是天然的 <strong>cutset(大小 1)</strong>。<span class="en">Step ③: remove SA (degree 5, the highest) and WA–NT–Q–NSW–V form a chain with T isolated — no cycle = a tree, solvable by tree O(n·d²) with no backtracking. SA is the natural size-1 cutset.</span></figcaption>
</figure>

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 400" width="100%" role="img" aria-label="cutset 條件化枚舉：固定 SA 的三種顏色各解一次樹。SA=紅時剩下的鏈 WA-NT-Q-NSW-V 用綠藍交替、T 綠；SA=綠時用紅藍交替、T 紅；SA=藍時用紅綠交替、T 紅。每次樹解約 54 工作量，合計 3 乘 54 等於 162，遠小於硬解 3 的 7 次方 2187。">
<rect x="0" y="0" width="720" height="400" rx="16" fill="#0F1535"/>
<text x="340" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">cutset 條件化圖例：固定 SA 每種顏色 → 各解一次樹</text>
<image href="../assets/acro-family.png" x="596" y="34" width="100" height="33"/>
<defs><marker id="arCut" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#8892b0"/></marker></defs>
<text x="40" y="52" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12.5">① 砍掉 cutset {SA}（迴圈上 degree 最高的 1 點）→ 剩下 WA–NT–Q–NSW–V 成鏈、T 孤立 ＝ 樹</text>
<text x="40" y="74" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12.5">② 固定 SA 的每種顏色,各解一次樹（每次 O(n·d²) ≈ 54 工作量）：</text>
<g fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10" text-anchor="middle"><text x="200" y="116">WA</text><text x="262" y="116">NT</text><text x="324" y="116">Q</text><text x="386" y="116">NSW</text><text x="448" y="116">V</text><text x="512" y="116">T</text></g>
<g stroke="#8892b0" stroke-width="3"><line x1="214" y1="146" x2="248" y2="146"/><line x1="276" y1="146" x2="310" y2="146"/><line x1="338" y1="146" x2="372" y2="146"/><line x1="400" y1="146" x2="434" y2="146"/></g>
<text x="40" y="151" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">SA=</text>
<circle cx="92" cy="146" r="18" fill="#E74238" stroke="#F5F7FC" stroke-width="2"/><text x="92" y="151" text-anchor="middle" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">SA</text>
<path d="M118 146 L168 146" stroke="#8892b0" stroke-width="2" fill="none" marker-end="url(#arCut)"/>
<g stroke="#0A0A0F" stroke-width="1.5"><circle cx="200" cy="146" r="14" fill="#34C759"/><circle cx="262" cy="146" r="14" fill="#1E88E5"/><circle cx="324" cy="146" r="14" fill="#34C759"/><circle cx="386" cy="146" r="14" fill="#1E88E5"/><circle cx="448" cy="146" r="14" fill="#34C759"/><circle cx="512" cy="146" r="14" fill="#34C759"/></g>
<text x="548" y="151" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">✓ 解樹 ≈54</text>
<g stroke="#8892b0" stroke-width="3"><line x1="214" y1="210" x2="248" y2="210"/><line x1="276" y1="210" x2="310" y2="210"/><line x1="338" y1="210" x2="372" y2="210"/><line x1="400" y1="210" x2="434" y2="210"/></g>
<text x="40" y="215" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">SA=</text>
<circle cx="92" cy="210" r="18" fill="#34C759" stroke="#F5F7FC" stroke-width="2"/><text x="92" y="215" text-anchor="middle" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">SA</text>
<path d="M118 210 L168 210" stroke="#8892b0" stroke-width="2" fill="none" marker-end="url(#arCut)"/>
<g stroke="#0A0A0F" stroke-width="1.5"><circle cx="200" cy="210" r="14" fill="#E74238"/><circle cx="262" cy="210" r="14" fill="#1E88E5"/><circle cx="324" cy="210" r="14" fill="#E74238"/><circle cx="386" cy="210" r="14" fill="#1E88E5"/><circle cx="448" cy="210" r="14" fill="#E74238"/><circle cx="512" cy="210" r="14" fill="#E74238"/></g>
<text x="548" y="215" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">✓ 解樹 ≈54</text>
<g stroke="#8892b0" stroke-width="3"><line x1="214" y1="274" x2="248" y2="274"/><line x1="276" y1="274" x2="310" y2="274"/><line x1="338" y1="274" x2="372" y2="274"/><line x1="400" y1="274" x2="434" y2="274"/></g>
<text x="40" y="279" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">SA=</text>
<circle cx="92" cy="274" r="18" fill="#1E88E5" stroke="#F5F7FC" stroke-width="2"/><text x="92" y="279" text-anchor="middle" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">SA</text>
<path d="M118 274 L168 274" stroke="#8892b0" stroke-width="2" fill="none" marker-end="url(#arCut)"/>
<g stroke="#0A0A0F" stroke-width="1.5"><circle cx="200" cy="274" r="14" fill="#E74238"/><circle cx="262" cy="274" r="14" fill="#34C759"/><circle cx="324" cy="274" r="14" fill="#E74238"/><circle cx="386" cy="274" r="14" fill="#34C759"/><circle cx="448" cy="274" r="14" fill="#E74238"/><circle cx="512" cy="274" r="14" fill="#E74238"/></g>
<text x="548" y="279" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">✓ 解樹 ≈54</text>
<line x1="40" y1="312" x2="680" y2="312" stroke="#2A3357" stroke-width="1.5"/>
<text x="360" y="340" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">③ 合計 ＝ dᶜ × 樹解 ＝ 3¹ × 54 ＝ 162　≪　硬解 3⁷ ＝ 2187</text>
<text x="360" y="366" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">用結構把指數級（2187）壓成多項式級（162）——這就是 cutset 條件化的省法</text>
</svg>
<figcaption>↑ <strong>cutset 條件化的完整圖例</strong>：把<strong>一道有迴圈的難題</strong>,拆成<strong>幾道簡單的樹問題</strong>。① 砍掉 cutset `{SA}`(1 點)後剩下就是樹;② <strong>SA 只有 3 種顏色</strong>,就固定它、各解一次樹——而且 SA 一旦固定,它 5 個鄰居都只剩 2 色可用,鏈就變成乾淨的<strong>兩色交替</strong>(圖中每列的綠藍／紅藍／紅綠),一遍樹解(≈54)就收;③ 合計 `dᶜ × 樹解 = 3¹ × 54 = 162`,遠小於硬解的 `3⁷ = 2187`。關鍵:<strong>cutset 大小 c 坐在指數上</strong>(代價 `dᶜ ×`),所以要砍「拿掉後能變樹、而且個數最少」的那組點。<span class="en">The full cutset-conditioning picture: turn one cyclic hard problem into a few easy tree problems. ① Removing the size-1 cutset {SA} leaves a tree; ② SA has only 3 colours, so fix each and solve the tree once — once SA is fixed, its 5 neighbours drop to 2 colours each, so the chain becomes a clean two-colour alternation (green/blue, red/blue, red/green in the rows), one tree pass (~54) each; ③ total dᶜ × tree = 3¹ × 54 = 162, far below brute force 3⁷ = 2187. Key: the cutset size c sits in the exponent (cost dᶜ ×), so pick the smallest node set whose removal yields a tree.</span></figcaption>
</figure>

> **④ 若不做 cutset、走標準回溯,排序＋傳播又省多少?** 用 MRV 先挑 SA(它最受限),一指派,**前向檢查**立刻把它 5 個鄰居的值域從 **3 砍到 2**;再用 LCV 挑最不卡鄰居的顏色。效果是:矛盾會在樹根附近就被約束傳播變成一次值域清空(見下方練習 6.11,`Q` 的值域被清成 ∅),而不是深搜老半天才回溯。
>
> **一句話收束**：同一題,「能不能 factor」回答完之後,接著讓約束圖的**結構數字**說話——三角形 → 2 色 0 解、cutset 大小 1 → 162 vs 2187——該用哪招就自己浮出來了。這就是「選方法」實際的推論過程。

**解數到底有幾組?——用「結構」白話數給你看（2 色 0、3 色 18、4 色 768）**

> 前面 step ② 丟了一句「3 色共 18 組」,這個 **18** 是怎麼來的?重點是**完全不用一組一組試**——看懂約束圖長相,解數可以直接乘出來。先記住三個關鍵結構:**WA–NT–SA 兩兩相鄰 ＝ 一個三角形(K₃)**;**SA 另外還與 Q、NSW、V 相鄰(所以 SA 共 5 個鄰居、degree 最高)**;**T(塔斯馬尼亞)與大陸不相鄰、是孤立點**。拿掉 SA,剩下的 WA、NT、Q、NSW、V 剛好串成**一條路徑 WA–NT–Q–NSW–V**(它們彼此只沿這條鏈相鄰)。
>
> - **2 色 → 0 組**:三角形 K₃ 三點兩兩要不同色,3 個點硬塞 2 色,鴿籠原理必有兩點撞色、踩中一條邊 → 根本著不了色。方法選擇到此結束,連搜都不用開。
> - **3 色 → 18 組**:先**固定 SA**(3 種選法)。其餘 WA、NT、Q、NSW、V **每個都要異於 SA → 只剩 2 色可用**;又因為它們沿路徑 WA–NT–Q–NSW–V 相鄰者須不同色,而**長度 5 的路徑用 2 色的正確著色恰 2 種**(第一格選定,後面只能被逼著交替)。所以大陸 ＝ `3 × 2 ＝ 6`;**T 孤立、自由挑 3 色**,再 ×3 → 全圖 `6 × 3 ＝ 18` 組。
> - **4 色 → 768 組**:同一套路,多給一色自由度就暴增。**SA** 有 **4** 種;其餘沿路徑每個異於 SA → 剩 **3** 色,長度 5 的路徑用 3 色 ＝ `3·2⁴ ＝ 48` 種;大陸 ＝ `4 × 48 ＝ 192`;**T** 再 ×4 → 全圖 **768** 組。
>
> **一條通式收束**:`k` 色時,總解數 ＝ `k²·(k−1)·(k−2)⁴`——拆開看就是「SA 的 `k` 種 × 路徑首格 `(k−1)` × 路徑其餘 4 格各 `(k−2)` × T 的 `k`」。代入 `k=2→0`、`k=3→18`、`k=4→768`,完全對上。**教學點**:解數由**約束圖的結構**決定——三角形鎖死 2 色、SA 的高連結度(degree 5)讓它天生是 **cutset 首選**也是 **MRV 首選**。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 420" width="100%" role="img" aria-label="澳洲 7 區合法著色解數的結構數法。2 色：WA-NT-SA 是三角形 K3，3 點塞 2 色必撞色，等於 0 組。3 色：固定 SA 有 3 種，其餘 5 區都要異於 SA 只剩 2 色、沿路徑 WA-NT-Q-NSW-V 兩色交替恰 2 種，T 孤立自由 3 種，3 乘 2 乘 3 等於 18 組。4 色：SA 有 4 種，路徑用剩 3 色等於 3 乘 2 的 4 次方等於 48，T 乘 4，4 乘 48 乘 4 等於 768 組。通式 k 色總解數等於 k 平方乘 k 減 1 乘 k 減 2 的 4 次方。">
<rect x="0" y="0" width="720" height="420" rx="16" fill="#0F1535"/>
<text x="360" y="24" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">有幾組合法著色?用「結構」數出來,不用逐一試</text>
<image href="../assets/acro-family.png" x="604" y="6" width="92" height="30"/>
<rect x="30" y="50" width="660" height="66" rx="10" fill="#141B3A" stroke="#E74238" stroke-width="2"/>
<text x="58" y="88" fill="#E74238" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">2 色</text>
<g font-family="Helvetica,Arial,sans-serif" text-anchor="start"><text x="110" y="80" fill="#E8ECF8" font-size="11">WA·NT·SA 兩兩相鄰 ＝ 三角形 K₃;3 個點硬塞 2 色,鴿籠原理必有兩點撞色 → 踩中一條邊</text><text x="110" y="102" fill="#C8D0E8" font-size="11">→ 根本著不了色,連搜都不用開</text></g>
<text x="662" y="92" text-anchor="end" fill="#E74238" font-family="Helvetica,Arial,sans-serif" font-size="19" font-weight="700">= 0 組</text>
<rect x="30" y="126" width="660" height="152" rx="10" fill="#141B3A" stroke="#34C759" stroke-width="2"/>
<text x="58" y="150" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">3 色</text>
<g font-family="Helvetica,Arial,sans-serif" text-anchor="start" fill="#E8ECF8" font-size="11"><text x="110" y="152">① 固定 SA → 3 種選法(SA 是三角形＋5 鄰居的樞紐,先定它)</text><text x="110" y="174">② 其餘 5 區都 ≠ SA → 只剩 2 色;拿掉 SA 後連成路徑,相鄰不同 → 2 色交替「恰 2 種」</text><text x="110" y="196">③ T 與大陸不相鄰(孤立)→ 自由挑 3 色</text></g>
<text x="110" y="224" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">路徑 WA–NT–Q–NSW–V 的 2 色交替(示意):</text>
<g stroke="#8892b0" stroke-width="2"><line x1="182" y1="246" x2="250" y2="246"/><line x1="250" y1="246" x2="318" y2="246"/><line x1="318" y1="246" x2="386" y2="246"/><line x1="386" y1="246" x2="454" y2="246"/></g>
<g font-family="Helvetica,Arial,sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="#0A0A0F"><circle cx="182" cy="246" r="12" fill="#34C759"/><text x="182" y="250">WA</text><circle cx="250" cy="246" r="12" fill="#1E88E5"/><text x="250" y="250" fill="#FFFFFF">NT</text><circle cx="318" cy="246" r="12" fill="#34C759"/><text x="318" y="250">Q</text><circle cx="386" cy="246" r="12" fill="#1E88E5"/><text x="386" y="250" fill="#FFFFFF">NSW</text><circle cx="454" cy="246" r="12" fill="#34C759"/><text x="454" y="250">V</text></g>
<text x="662" y="158" text-anchor="end" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="19" font-weight="700">= 18 組</text>
<text x="662" y="182" text-anchor="end" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">3 × 2 × 3</text>
<rect x="30" y="288" width="660" height="86" rx="10" fill="#141B3A" stroke="#F2C14E" stroke-width="2"/>
<text x="58" y="326" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">4 色</text>
<g font-family="Helvetica,Arial,sans-serif" text-anchor="start"><text x="110" y="316" fill="#E8ECF8" font-size="11">SA:4 種 × 路徑用剩 3 色(長度 5 路徑 ＝ 3·2⁴ ＝ 48) × T:4 種</text><text x="110" y="338" fill="#C8D0E8" font-size="11">多給一色,路徑的交替自由度從 2 暴增到 48 → 解數就爆開</text><text x="110" y="358" fill="#8892b0" font-size="10">大陸 ＝ 4 × 48 ＝ 192,再 × T 的 4</text></g>
<text x="662" y="326" text-anchor="end" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="19" font-weight="700">= 768 組</text>
<text x="662" y="350" text-anchor="end" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">4 × 48 × 4</text>
<text x="360" y="402" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12.5" font-weight="700">通式:k 色 → 總解數 ＝ k² · (k−1) · (k−2)⁴    ( k=2 → 0 · k=3 → 18 · k=4 → 768 )</text>
</svg>
<figcaption>↑ <strong>解數用結構「數」出來,不逐一試</strong>。<strong>2 色</strong>:三角形 K₃ 塞 2 色必撞 → <strong>0 組</strong>。<strong>3 色</strong>:固定 <strong>SA</strong>(3 種)→ 其餘 5 區都要異於 SA、只剩 2 色,又沿路徑 WA–NT–Q–NSW–V 相鄰不同 → 2 色交替<strong>恰 2 種</strong>;T 孤立自由 3 種 → `3 × 2 × 3 ＝ `<strong>18 組</strong>。<strong>4 色</strong>:SA(4)× 路徑剩 3 色(`3·2⁴＝48`)× T(4)＝ `4 × 48 × 4 ＝ `<strong>768 組</strong>。<strong>通式</strong> `k²·(k−1)·(k−2)⁴` 代入 k=2/3/4 分別 ＝ 0 / 18 / 768。重點:<strong>解數由約束圖的結構決定</strong>——三角形鎖死 2 色,SA 的 degree 5 讓它天生是 cutset 與 MRV 首選。<span class="en">Counting the colourings by structure, not by trial. <strong>2 colours</strong>: the K₃ triangle can't take 2 colours → <strong>0</strong>. <strong>3 colours</strong>: fix <strong>SA</strong> (3 ways); the other 5 regions must all differ from SA (only 2 colours left) and along the path WA–NT–Q–NSW–V adjacent ones differ → exactly 2 two-colourings; isolated T is free (×3) → `3 × 2 × 3 = `<strong>18</strong>. <strong>4 colours</strong>: SA (4) × path over 3 colours (`3·2⁴=48`) × T (4) = `4 × 48 × 4 = `<strong>768</strong>. General formula `k²·(k−1)·(k−2)⁴` gives 0 / 18 / 768 for k=2/3/4. The point: solution counts are dictated by the constraint-graph shape — the triangle kills 2 colours, and SA's degree 5 makes it the natural cutset and MRV pick.</span></figcaption>
</figure>

> **為什麼 MRV 與 LCV 方向相反卻都對**：**選變數要 fail-first(挑最受限的),選值要 succeed-first(挑最不設限的)**。差別在:變數是「先問哪一題」——問最可能卡住的,好早點剪枝;值是「先試哪個答案」——一個變數只需**一個**值成功,所以先試最可能讓子問題續命的。narrow the tree, then walk the branch most likely to bear fruit。(見 ex 6.9)

::: en
CSP is the turning point of the search line: Ch3–5 treat a state as a black box; CSP first **opens the state's internal structure**, making it a prelude to logic (Ch7+), planning, and probabilistic graphical models — all of which rely on factored/structured representations. **Choosing a method (P-R-E-P), in plain terms:** **Point** — before reaching for an algorithm, ask one plain question: "can this be written as ⟨variables, domains, constraints⟩?" If yes, don't use Ch3's blind, treat-the-state-as-a-black-box search. **Reason** — factoring the state buys two things a black box can't: you can delete impossible values *before* you even start searching (propagation), and you can look inside the state to assign the variable most likely to get stuck first (MRV). No factoring, no tools. **Example** — once it factors, let the *shape of the constraint graph* pick the method: ordinary map/timetabling/Sudoku/frequency-assignment → standard CSP (AC-3 preprocessing + backtracking + MRV + LCV + forward checking); dense constraints, few solutions, large scale (n-queens, big rosters) → min-conflicts local search; a near-tree graph, or one that becomes a tree after removing a few nodes → tree O(n·d²) / cutset conditioning — don't grind generic backtracking. **Point** — replace "should I use CSP?" with "can the state be factored?" and the method surfaces.

**Worked numerical reasoning — Australia's 7 regions: which method?** (running the selection above, with numbers): **(1) Does it factor?** Variables = 7 regions `{WA,NT,Q,NSW,V,SA,T}`, domain = 3 colours, constraint = adjacent-differ → yes. Ch3 blind search would face **3⁷ = 2187** complete colourings to flail through; since it factors, don't. **(2) Let structure answer for free:** `WA–NT–SA` form a triangle (K₃). That triangle alone gives two no-search answers — with **2 colours**, K₃ isn't 2-colourable → **0** solutions (stop, don't even search); with **3 colours**, solutions exist (**18** total, see ex 6.1). **(3) Triangle ⇒ not a tree, but close:** tree O(n·d²) needs a tree; Australia has a cycle. Remove the single node **SA** (degree 5, the highest) and the rest *is* a tree → **cutset = {SA}, size 1**. So cutset-condition: solve the tree once per SA colour, **3 × O(n·d²) ≈ 3 × (6·3²) = 3 × 54 = 162** — structure turns the exponential 2187 into a polynomial 162. **(4) If you skip the cutset and run plain backtracking:** MRV picks SA first (most constrained); one assignment and forward checking shrinks its 5 neighbours' domains **3 → 2**; LCV then picks the colour that boxes neighbours in least. Contradictions collapse to a domain wipe-out near the root (ex 6.11: `Q` empties to ∅) instead of surfacing after a deep, wasted descent. **One line:** after "does it factor?" the *structure numbers* (triangle → 0 solutions at 2 colours; cutset size 1 → 162 vs 2187) make the method obvious — that is what method-selection reasoning actually looks like.

Why MRV and LCV point in opposite directions yet are both right: choose the *variable* fail-first (most-constrained, to prune early) but the *value* succeed-first (least-constraining, since one working value suffices) — narrow the tree, then walk the branch most likely to bear fruit (ex 6.9).
:::

::: src
出處 Source：AIMA 3rd ed. §6.1–6.5 及作者觀點整合（「能否 factor」選型軸、MRV/LCV 的 fail-first vs succeed-first 對比為作者論述）。案例數值皆可溯源：3⁷=2187 為 7 區×3 色全賦值數；2 色 0 組／3 色 18 組同練習 6.1（AIMA 標準結果）；SA 為 §6.5 指定 cutset、樹狀 O(n·d²) 為 §6.5；∅ 清空見練習 6.11。O(n·d²)≈6·3²=54 之 n=6 為移除 SA 後其餘區數，屬作者示例代入。解數計數(2 色 0／3 色 18／4 色 768)：3 色 18 為 AIMA 練習 6.1 標準結果；其結構數法(固定 SA × 路徑 2 色交替 × T 孤立)與通式 `k²·(k−1)·(k−2)⁴` 為作者依標準澳洲鄰接關係自行推導(k=2/3/4 代入 ＝ 0/18/768，與標準結果一致)。Author's synthesis based on R&N §6.1–6.5; worked numbers trace to §6.1/§6.5 and ex 6.1/6.11. The 54/162 arithmetic and the counting derivation (fix SA × 2-colour path alternation × isolated T) with the general formula k²·(k−1)·(k−2)⁴ are the author's own, derived from the standard Australia adjacencies (k=2/3/4 → 0/18/768, matching the standard ex 6.1 result).
:::

---

## CSP 用在哪裡 · 白話範例

> 一句話:只要問題能寫成「**一堆東西要擺、擺法彼此有限制**」,它就是 CSP。把它拆成 **變數(要決定什麼)＋值域(每個有哪些選項)＋約束(誰不能跟誰衝突)**,就能丟給同一套求解器。下面三個看似八竿子打不著的場景,骨子裡其實是同一題:

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 360" width="100%" role="img" aria-label="三個 CSP 白話範例：婚宴排座位(變數=賓客、值域=桌號、約束=前任仇人不同桌、每桌最多10人)、學校排課表(變數=每門課、值域=時段乘教室、約束=同師同班不同時段、體育課要體育館)、編譯器配暫存器(變數=程式變數、值域=暫存器、約束=同時活著的變數不能用同一個)。三者共同套路：變數是要決定的東西、值域是選項、約束是誰不能跟誰衝突，本質都是著色。">
<rect x="0" y="0" width="720" height="360" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">同一招吃三題：都是「變數＋值域＋約束」（本質＝著色）</text>
<rect x="24" y="48" width="212" height="30" rx="6" fill="#E74238"/><text x="130" y="68" text-anchor="middle" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">婚宴排座位</text>
<rect x="24" y="78" width="212" height="168" rx="6" fill="#141B3A" stroke="#E74238" stroke-width="2"/>
<g font-family="Helvetica,Arial,sans-serif" font-size="12" text-anchor="start"><text x="36" y="102" fill="#F2C14E" font-weight="700">變數</text><text x="78" y="102" fill="#E8ECF8">每位賓客</text><text x="36" y="128" fill="#F2C14E" font-weight="700">值域</text><text x="78" y="128" fill="#E8ECF8">桌號 {1,2,3,…}</text><text x="36" y="154" fill="#F2C14E" font-weight="700">約束</text><text x="36" y="176" fill="#C8D0E8" font-size="11">· 前任／仇人 ≠ 同桌</text><text x="36" y="194" fill="#C8D0E8" font-size="11">· 每桌 ≤ 10 人</text></g>
<text x="130" y="230" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10.5">賓客=區域、桌=顏色</text>
<rect x="254" y="48" width="212" height="30" rx="6" fill="#1E88E5"/><text x="360" y="68" text-anchor="middle" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">學校排課表</text>
<rect x="254" y="78" width="212" height="168" rx="6" fill="#141B3A" stroke="#1E88E5" stroke-width="2"/>
<g font-family="Helvetica,Arial,sans-serif" font-size="12" text-anchor="start"><text x="266" y="102" fill="#F2C14E" font-weight="700">變數</text><text x="308" y="102" fill="#E8ECF8">每一門課</text><text x="266" y="128" fill="#F2C14E" font-weight="700">值域</text><text x="308" y="128" fill="#E8ECF8">時段 × 教室</text><text x="266" y="154" fill="#F2C14E" font-weight="700">約束</text><text x="266" y="176" fill="#C8D0E8" font-size="11">· 同師／同班 ≠ 同時段</text><text x="266" y="194" fill="#C8D0E8" font-size="11">· 體育課 → 體育館</text></g>
<text x="360" y="230" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10.5">每室同時段只能 1 課</text>
<rect x="484" y="48" width="212" height="30" rx="6" fill="#34C759"/><text x="590" y="68" text-anchor="middle" fill="#0A1A0E" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">編譯器配暫存器</text>
<rect x="484" y="78" width="212" height="168" rx="6" fill="#141B3A" stroke="#34C759" stroke-width="2"/>
<g font-family="Helvetica,Arial,sans-serif" font-size="12" text-anchor="start"><text x="496" y="102" fill="#F2C14E" font-weight="700">變數</text><text x="538" y="102" fill="#E8ECF8">程式變數</text><text x="496" y="128" fill="#F2C14E" font-weight="700">值域</text><text x="538" y="128" fill="#E8ECF8">暫存器 {R1..R4}</text><text x="496" y="154" fill="#F2C14E" font-weight="700">約束</text><text x="496" y="176" fill="#C8D0E8" font-size="11">· 同時「活著」的 2 變數</text><text x="496" y="194" fill="#C8D0E8" font-size="11">　 ≠ 同一暫存器</text></g>
<text x="590" y="230" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10.5">暫存器=顏色、衝突=相鄰</text>
<rect x="24" y="262" width="580" height="48" rx="8" fill="#182046" stroke="#F2C14E" stroke-width="2"/>
<text x="314" y="283" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="12.5" font-weight="700">共同套路：變數＝要決定的東西 · 值域＝每個的選項 · 約束＝誰不能跟誰衝突</text>
<text x="314" y="301" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11.5">三件套一填,問題就「變成 CSP」→ 剩下丟給求解器</text>
<image href="../assets/acro-family.png" x="612" y="266" width="92" height="40"/>
<text x="360" y="340" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">其他同款：數獨 · 八皇后 · 基地台頻率 · 排班 · 貨櫃裝箱 · 晶片佈線……</text>
</svg>
<figcaption>↑ <strong>三個白話範例,同一個骨架</strong>:①<strong>婚宴排座位</strong>——賓客要分桌,前任／仇人不能同桌、每桌有人數上限;②<strong>學校排課表</strong>——每門課要排進(時段×教室),同老師／同班級的課不能撞時段、體育課只能進體育館;③<strong>編譯器配暫存器</strong>——程式裡的變數要塞進少少幾個 CPU 暫存器,兩個「同時都還要用」的變數不能共用一個。三題看起來毫無關係,但拆開來<strong>全是「變數＋值域＋約束」</strong>,而且本質都等於<strong>地圖著色</strong>(把衝突連成圖、相鄰的塗不同色)。這就是為什麼學 CSP 划算:<strong>一套模型與求解器,通吃排程、配置、佈線一大片真實問題</strong>。<span class="en">Three plain examples, one skeleton. ① Wedding seating — guests go to tables; exes/feuding pairs can't share a table, each table has a capacity. ② School timetable — each class goes to a (slot × room); same-teacher/same-cohort classes can't clash in a slot, PE must go to the gym. ③ Register allocation — program variables must fit into a few CPU registers; two variables "live at the same time" can't share one. Utterly different on the surface, but each factors into variables + domains + constraints, and all reduce to graph colouring (link the conflicts, colour adjacent nodes differently). That's why learning CSP pays off: one model and one solver cover scheduling, configuration, and layout across a huge range of real problems.</span></figcaption>
</figure>

::: src
出處 Source：CSP 應用類別(排程／資源指派／暫存器配置／配置問題等)為標準教材內容(AIMA §6.1 及通識);婚宴排座、排課表、暫存器配置三則白話對照為作者自製類比,暫存器配置化約為圖著色屬編譯器理論常識。Application categories are standard (AIMA §6.1); the three plain-language mappings are the author's own illustrations (register allocation = graph colouring is textbook compiler theory).
:::

---

## CSP 的親戚家族 · Knowledge Map

> CSP 不是孤兒——它是一整支「**約束式思考**」家族的源頭。把約束換個形式,就長出 SAT、SMT、CP、ILP 四個親戚,各管不同種類的約束,撐起現代**驗證**與**最佳化**半邊天。學會 CSP,整個家族都看得懂,因為底層都用同一套「回溯＋約束傳播＋啟發式」。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 400" width="100%" role="img" aria-label="CSP 家族知識地圖：CSP 是源頭，分出四個親戚。SAT 把變數砍到只剩真假、用 DPLL/CDCL 引擎、做形式驗證；SMT 是 SAT 再加算術陣列等理論、工具 Z3、做程式驗證；CP 約束規劃加高階約束與強傳播、工具 OR-Tools、做排班排程；ILP 整數線性規劃加線性目標去找最佳解、做供應鏈與排程最佳化。共同 DNA 是回溯加約束傳播加啟發式，全家都在一堆限制下找合法或最佳的賦值。">
<rect x="0" y="0" width="720" height="400" rx="16" fill="#0F1535"/>
<text x="360" y="24" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">CSP 家族知識地圖：約束滿足的親戚們</text>
<defs><marker id="arKM" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#8892b0"/></marker></defs>
<rect x="285" y="42" width="150" height="38" rx="10" fill="#182046" stroke="#F2C14E" stroke-width="2.5"/><text x="360" y="66" text-anchor="middle" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">CSP 約束滿足</text>
<g stroke="#8892b0" stroke-width="2" fill="none"><path d="M322 80 L140 148" marker-end="url(#arKM)"/><path d="M360 80 L360 148" marker-end="url(#arKM)"/><path d="M398 80 L580 148" marker-end="url(#arKM)"/><path d="M135 228 L135 254" marker-end="url(#arKM)"/></g>
<g fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10" text-anchor="middle"><text x="205" y="112">砍到剩真/假</text><text x="388" y="116">加高階約束</text><text x="512" y="112">加「找最好」</text><text x="168" y="246">加數學理論</text></g>
<rect x="40" y="150" width="190" height="78" rx="8" fill="#141B3A" stroke="#1E88E5" stroke-width="2"/>
<rect x="265" y="150" width="190" height="78" rx="8" fill="#141B3A" stroke="#34C759" stroke-width="2"/>
<rect x="490" y="150" width="190" height="78" rx="8" fill="#141B3A" stroke="#F2C14E" stroke-width="2"/>
<rect x="40" y="256" width="190" height="72" rx="8" fill="#141B3A" stroke="#9B6DFF" stroke-width="2"/>
<g font-family="Helvetica,Arial,sans-serif" text-anchor="start"><text x="52" y="172" fill="#1E88E5" font-size="12.5" font-weight="700">SAT 布林可滿足</text><text x="52" y="192" fill="#E8ECF8" font-size="10.5">變數只有 真/假;公式 AND/OR/NOT</text><text x="52" y="210" fill="#C8D0E8" font-size="10.5">引擎 DPLL/CDCL · 用:形式驗證</text><text x="277" y="172" fill="#34C759" font-size="12.5" font-weight="700">CP 約束規劃</text><text x="277" y="192" fill="#E8ECF8" font-size="10.5">加高階約束(all-different)+強傳播</text><text x="277" y="210" fill="#C8D0E8" font-size="10.5">OR-Tools · 用:排班/排程</text><text x="502" y="172" fill="#F2C14E" font-size="12.5" font-weight="700">ILP 整數線性規劃</text><text x="502" y="192" fill="#E8ECF8" font-size="10.5">加線性目標 → 找「最佳」非只可行</text><text x="502" y="210" fill="#C8D0E8" font-size="10.5">用:供應鏈/排程最佳化</text><text x="52" y="278" fill="#B79BFF" font-size="12.5" font-weight="700">SMT = SAT + 理論</text><text x="52" y="298" fill="#E8ECF8" font-size="10.5">再加算術/陣列/位元向量</text><text x="52" y="316" fill="#C8D0E8" font-size="10.5">工具 Z3 · 用:程式驗證</text></g>
<rect x="265" y="256" width="340" height="72" rx="8" fill="#182046" stroke="#34C759" stroke-width="2"/>
<text x="435" y="282" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="12.5" font-weight="700">共同 DNA：回溯 ＋ 約束傳播 ＋ 聰明啟發式</text>
<text x="435" y="304" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">全家都在「一堆限制下,找合法(或最佳)的賦值」</text>
<text x="435" y="320" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10.5">→ 先學 CSP,整個家族都看得懂</text>
<image href="../assets/acro-family.png" x="612" y="256" width="92" height="38"/>
<text x="658" y="320" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">約束式思考一家</text>
<text x="360" y="356" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11.5" font-weight="700">CSP→SAT(最精簡,引擎最猛) · SAT→SMT(會算數) · CSP→CP(工業版) · CSP→ILP(從「可行」升級到「最佳」)</text>
</svg>
<figcaption>↑ <strong>CSP 家族知識地圖</strong>:以 CSP 為源頭,把「約束」換個形式就長出四個親戚。<strong>SAT</strong>(布林可滿足)＝最精簡版,變數只有真/假、約束是布林公式,靠 <strong>DPLL/CDCL</strong>(衝突時學一條新子句、不再犯)成為超強引擎,主攻**形式驗證**;<strong>SMT</strong>＝SAT 再加「背景理論」(算術、陣列、位元),能處理 `x+y<10` 這種帶數學的約束,代表工具 <strong>Z3</strong>,主攻**程式驗證**;<strong>CP</strong>(約束規劃)＝工業強化版,內建 all-different、累積資源等高階約束與強傳播,代表 <strong>OR-Tools</strong>,是業界**排班排程**主力;<strong>ILP</strong>(整數線性規劃)＝把約束與目標寫成線性式,比 CSP 多一步——不只問「有沒有解」,還要在所有解裡**找最佳**,主攻**供應鏈與排程最佳化**。四者<strong>共同 DNA</strong> 都是「回溯＋約束傳播＋啟發式」,本質都在「一堆限制下找合法或最佳的賦值」——這就是為什麼先學 CSP,整個家族都看得懂。<span class="en">CSP family knowledge map. From CSP, reshaping "constraints" grows four relatives. SAT (boolean satisfiability) is the leanest — variables are just true/false, constraints are boolean formulas, and DPLL/CDCL (learn a new clause on conflict) make it a powerhouse for formal verification. SMT = SAT plus background theories (arithmetic, arrays, bit-vectors), handling constraints like x+y<10; tool: Z3, for program verification. CP (constraint programming) is the industrial version with high-level constraints (all-different, cumulative) and strong propagation; tool: OR-Tools, the workhorse for scheduling/rostering. ILP (integer linear programming) writes constraints and an objective as linear expressions — one step beyond CSP: not just "is there a solution?" but "find the best"; used for supply-chain and scheduling optimisation. All four share the same DNA — backtracking + constraint propagation + heuristics — all finding a legal (or optimal) assignment under constraints, which is why learning CSP lets you read the whole family.</span></figcaption>
</figure>

::: src
出處 Source：SAT/SMT/CP/ILP 與 CSP 的關係為標準教材知識(AIMA §6 延伸、計算理論與最佳化通識);DPLL/CDCL、Z3、OR-Tools 為各領域代表技術/工具。家譜關係與「共同 DNA」串接為作者整理。The CSP↔SAT/SMT/CP/ILP relationships are standard; DPLL/CDCL, Z3, OR-Tools are well-known representatives. The family-tree framing is the author's synthesis.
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

題目取自開源題庫 **aimacode/aima-exercises（MIT）** Ch6。**出處分級（2026-12-28 核對）**：6.1／6.2／6.9／6.11 **四題題庫皆有官方作者解 authorsanswer**，本卡解已逐一比對、**與官方一致**（6.1 的 18／768／0、6.11 的 AC-3 傳播到 Q 清空等關鍵結果皆同）。

**練習 6.1 — 澳洲地圖著色有幾組解？四色？二色？** 〔✅ 官方作者解 authorsanswer〕

> **先搞懂題目:澳洲地圖是什麼、怎麼「著色」。** 澳洲本土分成 6 個區塊——西澳 **WA**、北領地 **NT**、南澳 **SA**、昆士蘭 **Q**、新南威爾斯 **NSW**、維多利亞 **V**,外加一個離島塔斯馬尼亞 **T**,共 7 區。所謂「著色」就是**替每一區塗上一個顏色,規矩只有一條:任何兩個共用邊界(相鄰)的區不能同色**——這樣地圖上鄰邦才分得開。寫成 CSP 就是:**變數**＝7 個區、**值域**＝手上可用的幾種顏色、**約束**＝每對相鄰區「顏色不同」。相鄰關係共 **9 條**:WA–NT、WA–SA、NT–SA、NT–Q、SA–Q、SA–NSW、SA–V、Q–NSW、NSW–V;**T 不與任何大陸區相鄰**。把它畫成約束圖,立刻看出三個關鍵長相:**WA–NT–SA 兩兩相鄰 ＝ 一個三角形(K₃)**、**SA 一口氣連了 5 個鄰居(最忙的樞紐)**、**T 是孤立點**。解有幾組,就看你手上**給幾種顏色**。

> **四色:怎麼一步步產生一組合法解?(流程圖)** 下面是「從零塗出一組合法 4 著色」的實際流程——先填最忙的 SA、靠前向檢查把鄰居值域砍小,再沿路徑一路填、最後補上孤立的 T:

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 534" width="100%" role="img" aria-label="練習 6.1 產生一組合法 4 著色的流程圖。縮寫對照：WA 西澳、NT 北領地、Q 昆士蘭、NSW 新南威爾斯、V 維多利亞、SA 南澳、T 塔斯馬尼亞。步驟①建模：7 區是變數、值域是紅綠藍黃四色、約束是相鄰不同色。②選樞紐 SA（degree 5、MRV 首選）先填，4 色挑 1 設 SA 等於藍。③前向檢查：SA 的 5 個鄰居各刪掉藍，剩 3 色。④沿路徑 WA-NT-Q-NSW-V 逐格上色，每格只要不等於左鄰，例 WA 紅、NT 綠、Q 紅、NSW 綠、V 紅。⑤T 孤立無鄰居，4 色任選設 T 等於紅。⑥驗收 9 條邊兩端皆異色，完成一組合法 4 著色。最後一列顯示這組解：WA 紅、NT 綠、SA 藍、Q 紅、NSW 綠、V 紅、T 紅。">
<rect x="0" y="0" width="720" height="534" rx="16" fill="#0F1535"/>
<text x="360" y="24" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">練習 6.1：產生一組合法「4 著色」的流程</text>
<image href="../assets/acro-family.png" x="602" y="6" width="94" height="31"/>
<defs><marker id="arEx1" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#8892b0"/></marker></defs>
<g stroke="#8892b0" stroke-width="2"><line x1="360" y1="86" x2="360" y2="98" marker-end="url(#arEx1)"/><line x1="360" y1="144" x2="360" y2="156" marker-end="url(#arEx1)"/><line x1="360" y1="202" x2="360" y2="214" marker-end="url(#arEx1)"/><line x1="360" y1="274" x2="360" y2="286" marker-end="url(#arEx1)"/><line x1="360" y1="332" x2="360" y2="344" marker-end="url(#arEx1)"/></g>
<rect x="60" y="40" width="600" height="46" rx="9" fill="#141B3A" stroke="#2A3566" stroke-width="1.5"/>
<text x="360" y="68" text-anchor="middle" fill="#E8ECF8" font-family="Helvetica,Arial,sans-serif" font-size="12">① 建模 — 變數:7 區 · 值域:{紅,綠,藍,黃} 4 色 · 約束:相鄰區不同色</text>
<rect x="60" y="98" width="600" height="46" rx="9" fill="#141B3A" stroke="#2A3566" stroke-width="1.5"/>
<text x="360" y="126" text-anchor="middle" fill="#E8ECF8" font-family="Helvetica,Arial,sans-serif" font-size="12">② 選樞紐 SA 先填(degree 5 最高＝MRV 首選)→ 4 色挑 1,設 SA＝藍</text>
<rect x="60" y="156" width="600" height="46" rx="9" fill="#141B3A" stroke="#2A3566" stroke-width="1.5"/>
<text x="360" y="184" text-anchor="middle" fill="#E8ECF8" font-family="Helvetica,Arial,sans-serif" font-size="12">③ 前向檢查 — SA 的 5 個鄰居各刪掉「藍」→ WA·NT·Q·NSW·V 各剩 3 色</text>
<rect x="60" y="214" width="600" height="60" rx="9" fill="#141B3A" stroke="#2A3566" stroke-width="1.5"/>
<text x="360" y="238" text-anchor="middle" fill="#E8ECF8" font-family="Helvetica,Arial,sans-serif" font-size="12">④ 沿路徑 WA–NT–Q–NSW–V 逐格上色:每格只需「≠ 左鄰」(藍已自動排除)</text>
<text x="360" y="260" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12">例:WA＝紅 → NT＝綠 → Q＝紅 → NSW＝綠 → V＝紅</text>
<rect x="60" y="286" width="600" height="46" rx="9" fill="#141B3A" stroke="#2A3566" stroke-width="1.5"/>
<text x="360" y="314" text-anchor="middle" fill="#E8ECF8" font-family="Helvetica,Arial,sans-serif" font-size="12">⑤ T 孤立、無鄰居 → 4 色任選,設 T＝紅</text>
<rect x="60" y="344" width="600" height="46" rx="9" fill="#182046" stroke="#34C759" stroke-width="2"/>
<text x="360" y="372" text-anchor="middle" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="12.5" font-weight="700">⑥ 驗收 — 9 條邊兩端皆異色 ✓ → 一組合法 4 著色完成</text>
<text x="360" y="420" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">↓ 這組解長這樣(紅/綠/藍/黃 四色,此例只用到三色)</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#FFFFFF"><circle cx="108" cy="452" r="15" fill="#E53935"/><text x="108" y="456">WA</text><circle cx="192" cy="452" r="15" fill="#43A047"/><text x="192" y="456">NT</text><circle cx="276" cy="452" r="15" fill="#1E88E5"/><text x="276" y="456">SA</text><circle cx="360" cy="452" r="15" fill="#E53935"/><text x="360" y="456">Q</text><circle cx="444" cy="452" r="15" fill="#43A047"/><text x="444" y="457" font-size="9">NSW</text><circle cx="528" cy="452" r="15" fill="#E53935"/><text x="528" y="456">V</text><circle cx="612" cy="452" r="15" fill="#E53935"/><text x="612" y="456">T</text></g>
<g font-family="Helvetica,Arial,sans-serif" font-size="10" text-anchor="middle" fill="#C8D0E8"><text x="108" y="480">紅</text><text x="192" y="480">綠</text><text x="276" y="480">藍</text><text x="360" y="480">紅</text><text x="444" y="480">綠</text><text x="528" y="480">紅</text><text x="612" y="480">紅</text></g>
<line x1="60" y1="498" x2="660" y2="498" stroke="#2A3566" stroke-width="1"/>
<text x="360" y="518" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10.5">縮寫對照:WA 西澳 · NT 北領地 · Q 昆士蘭 · NSW 新南威爾斯 · V 維多利亞 · SA 南澳 · T 塔斯馬尼亞</text>
</svg>
<figcaption>↑ <strong>練習 6.1 的 4 著色流程圖</strong>:① 建模(7 區＝變數、4 色＝值域、相鄰不同色＝約束)→ ② 先填最忙的樞紐 <strong>SA</strong>(degree 5、MRV 首選),4 色挑 1 設 <strong>SA＝藍</strong> → ③ <strong>前向檢查</strong>把 SA 的 5 個鄰居值域各刪掉「藍」、剩 3 色 → ④ 沿<strong>路徑</strong> WA–NT–Q–NSW–V 逐格上色,每格只要異於左鄰(例 紅綠紅綠紅)→ ⑤ 孤立的 <strong>T</strong> 任選一色 → ⑥ 驗收 9 條邊兩端皆異色,得一組合法 4 著色。底列是這組解的最終配色。<span class="en">The 4-colouring flow for ex 6.1: ① model it (7 regions = variables, 4 colours = domains, adjacent-differ = constraints) → ② fill the busiest hub <strong>SA</strong> first (degree 5, the MRV pick), choose one of 4 colours, say <strong>SA=blue</strong> → ③ <strong>forward checking</strong> deletes "blue" from SA's 5 neighbours, leaving 3 colours each → ④ colour along the <strong>path</strong> WA–NT–Q–NSW–V, each cell just differs from its left neighbour (e.g. red-green-red-green-red) → ⑤ isolated <strong>T</strong> takes any colour → ⑥ check all 9 edges have different-coloured ends — a valid 4-colouring. The bottom row shows this solution's final colours.</span></figcaption>
</figure>

> **那總共有幾組 4 著色?** 把上面「一組」的自由度乘起來:**SA**(4 種)× 路徑 WA–NT–Q–NSW–V 用剩下 3 色的著色數(長度 5 路徑 ＝ `3·2⁴ ＝ 48`)× **T**(4 種)＝ `4 × 48 × 4 ＝ `**768 組**。(三色同理 ＝ `3 × 2 × 3 ＝ `**18 組**;一般 `k` 色 ＝ `k²·(k−1)·(k−2)⁴`,詳細數法見上方「解數怎麼數出來」。)

> **二色:白話說明為什麼是 0 組。** 想像只給你**兩種顏色**去塗 WA、NT、SA 這三個「兩兩都相鄰」的區:先塗 WA(第 1 色);NT 跟 WA 相鄰,只能用第 2 色;輪到 SA——它**同時**跟 WA、NT 都相鄰,必須跟這兩者都不同色,可是兩種顏色已經被 WA、NT 用光了,**沒有第 3 色可選**。三個兩兩相鄰的區,天生就至少需要 3 種顏色(這就是「K₃ 不可能 2 著色」)。所以整張澳洲地圖只給 2 色 → **0 組解**,連搜尋都不用開。<br>
> 教學點:解數由**約束圖的結構**決定——三角形鎖死二色、SA 的高連結度(degree 5)讓它是天然的 cutset 與 MRV 首選。

**練習 6.2 — 在 n×n 棋盤放 k 個互不攻擊的騎士(knight),如何形式化成 CSP？再用區域搜尋求「能放最多」。** 〔✅ 官方作者解 authorsanswer〕

> **先看題目:騎士(knight)怎麼走、什麼叫「互相攻擊」。** 西洋棋的騎士走「日」字形 L 步——橫 2 直 1、或橫 1 直 2,從一格出發一次有 **8 個落點**(見下圖紅格)。兩個騎士「互相攻擊」就是:其中一個能一步跳到另一個身上。所以「放 k 個互不攻擊的騎士」＝ 在 n×n 盤上擺 k 個騎士,使**任兩個都不差一個 L 步**。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 372" width="100%" role="img" aria-label="騎士走法與 CSP 形式化。左邊 5x5 棋盤，中央 K 是騎士，紅色 8 格是它一步 L 形能攻擊到的落點。右邊形式化成 CSP：變數是 k 個騎士 K1 到 Kk，值域是每個騎士可在盤上 n 平方個格子以 row col 表示，約束是對每一對騎士位置互異且兩格不得差一個騎士步 8 個 L 形之一，滿足全部約束的指派就是一組 k 個互不攻擊的擺法。">
<rect x="0" y="0" width="720" height="372" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">騎士的「日」字走法 → 形式化成 CSP</text>
<image href="../assets/acro-family.png" x="604" y="30" width="92" height="30"/>
<rect x="40" y="70" width="260" height="260" fill="#0A0F28" stroke="#2A3566" stroke-width="1.5"/>
<g fill="#E74238" opacity="0.4"><rect x="92" y="70" width="52" height="52"/><rect x="196" y="70" width="52" height="52"/><rect x="40" y="122" width="52" height="52"/><rect x="248" y="122" width="52" height="52"/><rect x="40" y="226" width="52" height="52"/><rect x="248" y="226" width="52" height="52"/><rect x="92" y="278" width="52" height="52"/><rect x="196" y="278" width="52" height="52"/></g>
<rect x="144" y="174" width="52" height="52" fill="#F2C14E" opacity="0.22"/>
<g stroke="#2A3566" stroke-width="1"><line x1="92" y1="70" x2="92" y2="330"/><line x1="144" y1="70" x2="144" y2="330"/><line x1="196" y1="70" x2="196" y2="330"/><line x1="248" y1="70" x2="248" y2="330"/><line x1="40" y1="122" x2="300" y2="122"/><line x1="40" y1="174" x2="300" y2="174"/><line x1="40" y1="226" x2="300" y2="226"/><line x1="40" y1="278" x2="300" y2="278"/></g>
<circle cx="170" cy="200" r="17" fill="#F2C14E"/><text x="170" y="206" text-anchor="middle" fill="#0A0A0F" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">K</text>
<text x="170" y="352" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10.5">紅格 ＝ 騎士 K 一步 L 形能攻擊到的 8 個落點</text>
<line x1="326" y1="60" x2="326" y2="334" stroke="#2A3566" stroke-width="1"/>
<g font-family="Helvetica,Arial,sans-serif" text-anchor="start"><text x="344" y="80" fill="#F5F7FC" font-size="13" font-weight="700">形式化成 CSP(放 k 個互不攻擊騎士)</text><text x="344" y="118" fill="#34C759" font-size="12" font-weight="700">變數 Variables</text><text x="344" y="138" fill="#E8ECF8" font-size="11.5">K₁ … K_k —— 第 i 個要擺的騎士</text><text x="344" y="170" fill="#1E88E5" font-size="12" font-weight="700">值域 Domain</text><text x="344" y="190" fill="#E8ECF8" font-size="11.5">每個 Kᵢ ∈ 盤上 n² 個格子,寫成 (row, col)</text><text x="344" y="222" fill="#F2C14E" font-size="12" font-weight="700">約束 Constraints(二元,每對 Kᵢ,Kⱼ)</text><text x="344" y="242" fill="#E8ECF8" font-size="11.5">① 位置互異:Kᵢ ≠ Kⱼ(不同格)</text><text x="344" y="262" fill="#E8ECF8" font-size="11.5">② 互不攻擊:兩格不差一個騎士步(非 8 個 L)</text></g>
<rect x="344" y="282" width="344" height="40" rx="8" fill="#182046" stroke="#34C759" stroke-width="1.5"/>
<text x="356" y="307" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11.5">滿足全部約束的一組指派 ＝ 一組 k 個互不攻擊的擺法</text>
</svg>
<figcaption>↑ <strong>騎士走法 → CSP 三件組</strong>。左:5×5 盤中央的 <strong>K</strong> 是騎士,紅色 8 格是它一步 L 形能攻擊到的落點——「互相攻擊」就是兩騎士差一個這種 L 步。右:形式化成 CSP——<strong>變數</strong>＝k 個騎士 `K₁…K_k`、<strong>值域</strong>＝每個騎士可落的 `n²` 個格子 `(row,col)`、<strong>約束</strong>(二元,對每對)＝① 不同格 ② 不差一個騎士步。滿足全部約束的指派,就是一組「k 個互不攻擊」的擺法。<span class="en">Knight moves → the CSP triple. Left: on a 5×5 board the central <strong>K</strong> is a knight; the 8 red squares are where it can leap in one L-shaped move — two knights "attack" when they are exactly one such L-step apart. Right: formalised as a CSP — <strong>variables</strong> = k knights `K₁…K_k`; <strong>domain</strong> = each knight's `n²` squares `(row,col)`; <strong>constraints</strong> (binary, per pair) = ① distinct squares ② not one knight-move apart. Any assignment satisfying all constraints is a placement of k mutually non-attacking knights.</span></figcaption>
</figure>

> **再用區域搜尋求「能放最多」(流程圖)。** 上面是「放固定 k 個」;把問題升級成「**最多能放幾個**」就改用局部搜尋——先隨便撒、再邊修衝突邊加子:

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 438" width="100%" role="img" aria-label="用區域搜尋求最多互不攻擊騎士的流程圖。①初始在盤上隨機撒一批騎士可能互相攻擊。②評估數互相攻擊的對數就是當前衝突數。③min-conflicts 挑被攻擊最多的騎士移到衝突最少的格，②③反覆直到 0 衝突。④想放更多只要還有安全空格就加 1 個騎士回到②繼續修，再也加不了就準備收斂。⑤卡在局部最佳就 random-restart 重撒跳出困局。⑥收斂後對照理論上界天花板 n 平方除以 2 進位，全擺同色格必不攻擊，驗是否最優。">
<rect x="0" y="0" width="720" height="438" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">區域搜尋求「能放最多騎士」的流程</text>
<image href="../assets/acro-family.png" x="604" y="34" width="92" height="30"/>
<defs><marker id="arEx2" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#8892b0"/></marker></defs>
<g stroke="#8892b0" stroke-width="2"><line x1="360" y1="116" x2="360" y2="128" marker-end="url(#arEx2)"/><line x1="360" y1="172" x2="360" y2="184" marker-end="url(#arEx2)"/><line x1="360" y1="228" x2="360" y2="240" marker-end="url(#arEx2)"/><line x1="360" y1="298" x2="360" y2="310" marker-end="url(#arEx2)"/><line x1="360" y1="354" x2="360" y2="366" marker-end="url(#arEx2)"/></g>
<rect x="60" y="72" width="600" height="44" rx="9" fill="#141B3A" stroke="#2A3566" stroke-width="1.5"/>
<text x="360" y="99" text-anchor="middle" fill="#E8ECF8" font-family="Helvetica,Arial,sans-serif" font-size="12">① 初始 — 在盤上隨機撒一批騎士(可能互相攻擊)</text>
<rect x="60" y="128" width="600" height="44" rx="9" fill="#141B3A" stroke="#2A3566" stroke-width="1.5"/>
<text x="360" y="155" text-anchor="middle" fill="#E8ECF8" font-family="Helvetica,Arial,sans-serif" font-size="12">② 評估 — 數「互相攻擊的對數」＝ 當前衝突數</text>
<rect x="60" y="184" width="600" height="44" rx="9" fill="#141B3A" stroke="#2A3566" stroke-width="1.5"/>
<text x="360" y="211" text-anchor="middle" fill="#E8ECF8" font-family="Helvetica,Arial,sans-serif" font-size="12">③ min-conflicts — 挑被攻擊最多的騎士,移到衝突最少的格(②③ 反覆到 0 衝突)</text>
<rect x="60" y="240" width="600" height="58" rx="9" fill="#141B3A" stroke="#2A3566" stroke-width="1.5"/>
<text x="360" y="264" text-anchor="middle" fill="#E8ECF8" font-family="Helvetica,Arial,sans-serif" font-size="12">④ 想放更多 — 只要還有「安全空格」,就加 1 個騎士上去</text>
<text x="360" y="286" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12">加完回 ② 繼續修;再也加不了 → 準備收斂</text>
<rect x="60" y="310" width="600" height="44" rx="9" fill="#141B3A" stroke="#2A3566" stroke-width="1.5"/>
<text x="360" y="337" text-anchor="middle" fill="#E8ECF8" font-family="Helvetica,Arial,sans-serif" font-size="12">⑤ 卡在局部最佳 → random-restart 重撒,跳出困局</text>
<rect x="60" y="366" width="600" height="44" rx="9" fill="#182046" stroke="#34C759" stroke-width="2"/>
<text x="360" y="393" text-anchor="middle" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="12.5" font-weight="700">⑥ 收斂 → 對照理論上界 ⌈n²/2⌉(全擺同色格必不攻擊)驗最優</text>
</svg>
<figcaption>↑ <strong>「能放最多」的區域搜尋流程</strong>:① 隨機撒一批騎士 → ② 數互相攻擊的對數(衝突)→ ③ <strong>min-conflicts</strong> 把最常被攻擊的騎士移到衝突最少的格,②③ 反覆到 0 衝突 → ④ 還有安全空格就再加一個騎士、回 ② 繼續修 → ⑤ 卡住就 <strong>random-restart</strong> → ⑥ 收斂後拿結果對照理論上界。<strong>健全性檢查(對答案)</strong>:騎士每步必從一色格跳到<strong>異色格</strong>,所以把騎士**全放同一種顏色的格子**就絕不互相攻擊 → 上限 ＝ <strong>⌈n²/2⌉</strong>;區域搜尋若收斂到這個數,就知道找到最優。<span class="en">The local-search flow for "place the most": ① scatter knights at random → ② count attacking pairs (conflicts) → ③ <strong>min-conflicts</strong>: move the most-attacked knight to the least-conflicting square, repeat ②③ until zero conflicts → ④ if a safe empty square remains, add a knight and return to ② → ⑤ if stuck, <strong>random-restart</strong> → ⑥ on convergence, compare against the theoretical bound. <strong>Sanity check</strong>: a knight always jumps to the opposite colour, so putting every knight on the <strong>same colour</strong> is automatically non-attacking → upper bound <strong>⌈n²/2⌉</strong>; if local search reaches it, you know it's optimal.</span></figcaption>
</figure>

> **一句話總結:** 固定 k 個 ＝ 標準 CSP(變數＝騎士、值域＝格子、約束＝不同格＋非 L 步);「放最多」＝ 把它當最佳化、用 min-conflicts 局部搜尋,並用 **⌈n²/2⌉(同色格上限)** 當對答案的標尺。

**練習 6.9 — 為什麼「選最受限的變數、卻選最不設限的值」是好啟發式？** 〔✅ 官方作者解 authorsanswer〕

> 兩者**故意反向**,而且都對:<br>
> **MRV(選最受限變數＝剩餘合法值最少):fail-first。** 若某變數只剩 1–2 個值,先指派它——要嘛成功(順便剪掉其餘),要嘛**立刻失敗**,在樹根附近就砍掉大子樹,而不是指派一堆別的變數、走很深才發現死路再全部回溯。選最受限變數＝**最小化搜尋樹的分支因子**。<br>
> **LCV(選最不設限值＝排除鄰居選項最少的值):succeed-first。** 一旦**決定**要賦值某變數,你只需要**一個**值成功即可;所以先試**讓鄰居保留最多選項**的值,最大化「這步能延伸成完整解、不必回溯」的機率。<br>
> **為什麼不對稱?** 選變數是「先問哪一題」——問最會卡的(fail-first,好剪枝);選值是「先試哪個答案」——試最可能成功的(succeed-first,因為一個就夠)。合起來:**把樹變窄,再走最可能開花結果的那一枝。**

**練習 6.11 — 用 AC-3 證明弧相容能偵測出局部賦值 WA=green、V=red 的不一致。** 〔✅ 官方作者解 authorsanswer〕

> 固定 `WA={green}`、`V={red}`,其餘 `{red,green,blue}`,跑 AC-3 傳播:<br>
> ① `WA=green` → 鄰居 NT、SA 去掉 green → NT{red,blue}、SA{red,blue}。<br>
> ② `V=red` → 鄰居 SA、NSW 去掉 red → **SA{blue}**(原 {red,blue} 去 red)、NSW{green,blue}。<br>
> ③ `SA={blue}` → 鄰居 NT、Q、NSW 去掉 blue → **NT{red}**、Q{red,green}、**NSW{green}**。<br>
> ④ `NT={red}` → 鄰居 Q 去掉 red → **Q{green}**。<br>
> ⑤ 但 Q 與 NSW 相鄰,修訂弧 (Q,NSW):Q{green} 在 NSW{green} 裡找不到「不同色」的支持 → **Q 值域清空 ＝ ∅**。<br>
> AC-3 回傳**失敗**——弧相容**在不做任何回溯搜尋**的情況下,就證明了 WA=green、V=red 無法延伸成解。<br>
> 教學點:這正是約束傳播的威力——把「要搜很久才發現的矛盾」提前變成一次值域清空。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 500" width="100%" role="img" aria-label="練習 6.11 的 AC-3 值域收縮追蹤表。左上是澳洲約束圖，WA 固定綠、V 固定紅。右上說明：起始 WA 等於綠、V 等於紅，其餘紅綠藍；AC-3 逐條修訂弧刪掉鄰居找不到不同色支持的值。下方表格逐步追蹤 NT、SA、Q、NSW 四區的值域：①WA 綠觸發後 NT 紅藍、SA 紅藍。②V 紅觸發後 SA 只剩藍、NSW 綠藍。③SA 藍觸發後 NT 只剩紅、Q 紅綠、NSW 只剩綠。④NT 紅觸發後 Q 只剩綠。⑤修訂弧 Q 與 NSW，Q 的綠在 NSW 的綠裡找不到不同色支持，Q 值域清空成空集合，AC-3 回傳失敗。">
<rect x="0" y="0" width="720" height="500" rx="16" fill="#0F1535"/>
<text x="360" y="24" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">練習 6.11:AC-3 值域收縮追蹤 → Q 清空 ∅</text>
<image href="../assets/acro-family.png" x="604" y="30" width="92" height="30"/>
<g stroke="#5566aa" stroke-width="2"><line x1="70" y1="120" x2="150" y2="72"/><line x1="70" y1="120" x2="170" y2="140"/><line x1="150" y1="72" x2="170" y2="140"/><line x1="150" y1="72" x2="255" y2="72"/><line x1="170" y1="140" x2="255" y2="72"/><line x1="170" y1="140" x2="275" y2="145"/><line x1="170" y1="140" x2="235" y2="205"/><line x1="255" y1="72" x2="275" y2="145"/><line x1="275" y1="145" x2="235" y2="205"/></g>
<g font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#FFFFFF"><circle cx="70" cy="120" r="16" fill="#43A047" stroke="#0A0A0F" stroke-width="1.5"/><text x="70" y="124">WA</text><circle cx="150" cy="72" r="16" fill="#2A3566" stroke="#0A0A0F" stroke-width="1.5"/><text x="150" y="76">NT</text><circle cx="170" cy="140" r="16" fill="#2A3566" stroke="#0A0A0F" stroke-width="1.5"/><text x="170" y="144">SA</text><circle cx="255" cy="72" r="16" fill="#2A3566" stroke="#0A0A0F" stroke-width="1.5"/><text x="255" y="76">Q</text><circle cx="275" cy="145" r="16" fill="#2A3566" stroke="#0A0A0F" stroke-width="1.5"/><text x="275" y="149" font-size="9">NSW</text><circle cx="235" cy="205" r="16" fill="#E53935" stroke="#0A0A0F" stroke-width="1.5"/><text x="235" y="209">V</text></g>
<text x="70" y="156" text-anchor="middle" fill="#43A047" font-family="Helvetica,Arial,sans-serif" font-size="10">＝綠(固定)</text>
<text x="235" y="231" text-anchor="middle" fill="#E53935" font-family="Helvetica,Arial,sans-serif" font-size="10">＝紅(固定)</text>
<g font-family="Helvetica,Arial,sans-serif" text-anchor="start"><text x="330" y="62" fill="#F5F7FC" font-size="13" font-weight="700">固定 WA=綠、V=紅 → 跑 AC-3</text><text x="330" y="88" fill="#E8ECF8" font-size="11.5">起始:WA={綠}、V={紅},其餘 ={紅,綠,藍}</text><text x="330" y="112" fill="#C8D0E8" font-size="11.5">AC-3:逐條修訂弧,刪掉在鄰居找不到</text><text x="330" y="130" fill="#C8D0E8" font-size="11.5">「不同色」支持的值(R=紅 G=綠 B=藍)</text><text x="330" y="158" fill="#8892b0" font-size="11">↓ 下表追蹤每步:觸發指派 → 鄰居值域被砍</text></g>
<rect x="330" y="172" width="366" height="30" rx="7" fill="#2A1618" stroke="#E74238" stroke-width="1.5"/>
<text x="336" y="192" fill="#E74238" font-family="Helvetica,Arial,sans-serif" font-size="11.5" font-weight="700">結局:Q → ∅,AC-3 失敗,免搜尋即證無解</text>
<rect x="20" y="222" width="680" height="262" rx="10" fill="#0A0F28" stroke="#2A3566" stroke-width="1.5"/>
<g font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700" fill="#C8D0E8"><text x="34" y="246" text-anchor="start">觸發指派</text><text x="250" y="246" text-anchor="middle">NT</text><text x="390" y="246" text-anchor="middle">SA</text><text x="515" y="246" text-anchor="middle">Q</text><text x="635" y="246" text-anchor="middle">NSW</text></g>
<g stroke="#1E2747" stroke-width="1"><line x1="20" y1="256" x2="700" y2="256"/><line x1="20" y1="292" x2="700" y2="292"/><line x1="20" y1="328" x2="700" y2="328"/><line x1="20" y1="364" x2="700" y2="364"/><line x1="20" y1="402" x2="700" y2="402"/><line x1="200" y1="256" x2="200" y2="484"/></g>
<g font-family="Helvetica,Arial,sans-serif" font-size="11" fill="#E8ECF8" text-anchor="start"><text x="34" y="280">① WA=綠 觸發</text><text x="34" y="316">② V=紅 觸發</text><text x="34" y="352">③ SA=藍 觸發</text><text x="34" y="388">④ NT=紅 觸發</text><text x="34" y="438">⑤ 修訂弧(Q,NSW)</text></g>
<g font-family="Helvetica,Arial,sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="#FFFFFF">
<circle cx="239" cy="276" r="8" fill="#E53935"/><text x="239" y="279">R</text><circle cx="261" cy="276" r="8" fill="#1E88E5"/><text x="261" y="279">B</text>
<circle cx="379" cy="276" r="8" fill="#E53935"/><text x="379" y="279">R</text><circle cx="401" cy="276" r="8" fill="#1E88E5"/><text x="401" y="279">B</text>
<circle cx="493" cy="276" r="8" fill="#E53935"/><text x="493" y="279">R</text><circle cx="515" cy="276" r="8" fill="#43A047"/><text x="515" y="279">G</text><circle cx="537" cy="276" r="8" fill="#1E88E5"/><text x="537" y="279">B</text>
<circle cx="613" cy="276" r="8" fill="#E53935"/><text x="613" y="279">R</text><circle cx="635" cy="276" r="8" fill="#43A047"/><text x="635" y="279">G</text><circle cx="657" cy="276" r="8" fill="#1E88E5"/><text x="657" y="279">B</text>
<circle cx="239" cy="312" r="8" fill="#E53935"/><text x="239" y="315">R</text><circle cx="261" cy="312" r="8" fill="#1E88E5"/><text x="261" y="315">B</text>
<circle cx="390" cy="312" r="8" fill="#1E88E5" stroke="#F5F7FC" stroke-width="1.5"/><text x="390" y="315">B</text>
<circle cx="493" cy="312" r="8" fill="#E53935"/><text x="493" y="315">R</text><circle cx="515" cy="312" r="8" fill="#43A047"/><text x="515" y="315">G</text><circle cx="537" cy="312" r="8" fill="#1E88E5"/><text x="537" y="315">B</text>
<circle cx="624" cy="312" r="8" fill="#43A047"/><text x="624" y="315">G</text><circle cx="646" cy="312" r="8" fill="#1E88E5"/><text x="646" y="315">B</text>
<circle cx="250" cy="348" r="8" fill="#E53935" stroke="#F5F7FC" stroke-width="1.5"/><text x="250" y="351">R</text>
<circle cx="390" cy="348" r="8" fill="#1E88E5"/><text x="390" y="351">B</text>
<circle cx="504" cy="348" r="8" fill="#E53935"/><text x="504" y="351">R</text><circle cx="526" cy="348" r="8" fill="#43A047"/><text x="526" y="351">G</text>
<circle cx="635" cy="348" r="8" fill="#43A047" stroke="#F5F7FC" stroke-width="1.5"/><text x="635" y="351">G</text>
<circle cx="250" cy="384" r="8" fill="#E53935"/><text x="250" y="387">R</text>
<circle cx="390" cy="384" r="8" fill="#1E88E5"/><text x="390" y="387">B</text>
<circle cx="515" cy="384" r="8" fill="#43A047" stroke="#F5F7FC" stroke-width="1.5"/><text x="515" y="387">G</text>
<circle cx="635" cy="384" r="8" fill="#43A047"/><text x="635" y="387">G</text>
</g>
<rect x="488" y="422" width="54" height="26" rx="6" fill="#2A1618" stroke="#E74238" stroke-width="2"/>
<text x="515" y="440" text-anchor="middle" fill="#E74238" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">∅</text>
<text x="212" y="440" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10.5" text-anchor="start">Q 的綠 在 NSW 的綠 裡找不到「不同色」支持</text>
<text x="212" y="458" fill="#E74238" font-family="Helvetica,Arial,sans-serif" font-size="10.5" font-weight="700" text-anchor="start">→ Q 值域清空 = ∅ → AC-3 回傳失敗(零回溯即證無解)</text>
</svg>
<figcaption>↑ <strong>AC-3 值域收縮追蹤表</strong>:左上澳洲約束圖固定 <strong>WA=綠、V=紅</strong>。表格一列一步,看四區值域被連鎖砍小(R=紅/G=綠/B=藍,白圈＝該步被砍成的新值):① WA=綠 → NT、SA 去綠 → 各 {R,B};② V=紅 → SA 去紅剩 <strong>{B}</strong>、NSW {G,B};③ SA=藍 → NT 剩 <strong>{R}</strong>、Q {R,G}、NSW 剩 <strong>{G}</strong>;④ NT=紅 → Q 剩 <strong>{G}</strong>;⑤ 修訂弧 (Q,NSW):Q 的綠在 NSW 的綠裡找不到不同色支持 → <strong>Q 清空 ＝ ∅</strong>。AC-3 回傳失敗——<strong>零回溯</strong>就證明 WA=綠、V=紅 無法延伸成解。<span class="en">AC-3 domain-shrink trace. Top-left: the Australia constraint graph with <strong>WA=green, V=red</strong> fixed. Each table row is one step, showing four regions' domains cascading smaller (R/G/B = red/green/blue; a white ring marks the value a step reduced it to): ① WA=green → NT, SA drop green → each {R,B}; ② V=red → SA drops red to <strong>{B}</strong>, NSW {G,B}; ③ SA=blue → NT {R}, Q {R,G}, NSW {G}; ④ NT=red → Q {G}; ⑤ revise arc (Q,NSW): Q's green has no different-coloured support in NSW's {green} → <strong>Q empties to ∅</strong>. AC-3 returns failure — proving WA=green, V=red unsolvable with <strong>zero backtracking</strong>.</span></figcaption>
</figure>

::: en
Questions from the open-source **aimacode/aima-exercises (MIT)** Ch6. **Provenance (checked 2026-12-28):** 6.1, 6.2, 6.9, 6.11 **all have official author solutions (authorsanswer)** and this card's answers were checked against them and **match** (18/768/0 for 6.1, the AC-3 domain-wipe for 6.11, etc.). **6.1 — Australia solution counts.** Key structure: WA–NT–SA form a triangle (K₃); SA also borders Q, NSW, V (degree 5); T is disconnected. *Three colours:* fix SA (3), the path WA–NT–Q–NSW–V must each differ from SA (2 colours left) and from neighbours — a 5-node path 2-coloured has exactly 2 proper colourings, so mainland = 3×2 = 6; Tasmania ×3 → **18**. *Four colours:* SA (4); path with 3 remaining colours = 3·2⁴ = 48; mainland = 4×48 = 192; T ×4 → **768**. *Two colours:* the triangle WA–NT–SA is not 2-colourable → **0**. Lesson: solution counts follow the constraint-graph structure — the triangle kills 2-colouring, and SA's high degree makes it the natural cutset / MRV pick. **6.2 — k non-attacking knights as a CSP.** Variables = the k knights; domain of each = all n² squares; binary constraints: distinct squares, and no two squares a knight's-move apart (8 L-offsets). Max knights via local search: states = any placement; ACTIONS = add a knight on an empty non-attacked square / remove / move; RESULT applies it; maximise (knights − attacking-pairs penalty) via min-conflicts/hill-climbing with random restarts. Sanity check: knights always move to the opposite colour, so all-same-colour placement is attack-free, bound ⌈n²/2⌉. **6.9 — Most-constrained variable, least-constraining value.** MRV (fewest legal values) is *fail-first*: assign the variable most likely to fail now, pruning big subtrees near the root instead of deep after wasted work — it minimises the branching factor. LCV (rules out fewest neighbour choices) is *succeed-first*: once committed to a variable you need only *one* value to work, so try the one that keeps the subproblem most solvable. Asymmetric on purpose: pick the *variable* to fail fast (prune), the *value* to succeed fast (one suffices) — narrow the tree, then walk the branch most likely to bear fruit. **6.11 — AC-3 detects WA=green, V=red.** Fix WA={green}, V={red}; propagate: WA⇒NT,SA drop green; V⇒SA,NSW drop red ⇒ SA={blue}; SA={blue}⇒NT={red}, NSW={green}, Q drops blue; NT={red}⇒Q={green}; revising arc (Q,NSW) — Q={green} has no support in NSW={green} ⇒ **Q empties to ∅**. AC-3 returns failure: arc consistency proves the partial assignment unsolvable **without any backtracking** — propagation turning a would-be deep contradiction into a single domain wipe-out.
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）Ch6 ex_1 / ex_2 / ex_9 / ex_11（2026-12-08 閱覽，2026-12-28 核對官方解狀態）；**四題題庫皆有官方作者解 authorsanswer，本卡解已比對、與官方一致**。澳洲三色 18 組／四色 768／二色 0 為 AIMA 官方結果。Questions © aima-exercises (MIT); all four match official authorsanswer.
:::

## 📝 考古題對齊練習 · Past-Exam-Aligned Practice

> **這是原創改寫練習題。** 核心考點對齊 NYCU AI 博士班資格考歷屆**概念**（真題不公開、此處**非真題重現**）；題目與參考解為本站原創。

**練習 1 · CSP 三要素〔medium〕** 一個約束滿足問題由哪三個部分定義？用「地圖著色」當例子寫出來。

<details><summary>參考解</summary>

**變量 Variables**（各區域）、**值域 Domains**（可用顏色，如 {紅,綠,藍}）、**約束 Constraints**（相鄰區域不同色）。地圖著色＝找一組賦值使所有「相鄰≠同色」約束同時成立。
</details>

**練習 2 · CSP 啟發式〔medium〕** 說明 MRV、Degree、LCV 三個啟發式各在選什麼、目的為何。

<details><summary>參考解</summary>

**MRV（最少剩餘值）**：選剩合法值最少的**變量**先指派（fail-first，及早偵錯）。**Degree（度）**：平手時選**約束到最多未指派變量**的那個（打破 MRV 平手）。**LCV（最少約束值）**：選**值**時挑對鄰居限制最少的值（保留最多後路）。口訣：**選變量要 fail-first，選值要留後路**。
</details>

**練習 3 · 前向檢查偵測死路〔medium〕** 變量 \(X,Y,Z\) 值域皆 \(\{1,2,3\}\)，約束 \(X<Y<Z\)。指派 \(X=2\) 後做前向檢查(FC)，再指派 \(Y=3\)，會發生什麼？

<details><summary>參考解</summary>

\(X=2\) → FC 由約束 \(X<Y\) 把 \(Y\) 剪成 \(\{3\}\)。指派 \(Y=3\) → FC 由 \(Y<Z\) 要求 \(Z>3\) → \(Z=\varnothing\) **空值域** → **FC 當場偵測到死路、立即回溯**，不必等到全部指派完才失敗。教學點：前向檢查 = 每次指派後把鄰居值域中不相容的值刪掉，提早剪枝。
</details>

::: en
**Past-exam-aligned practice (original, not 真題 reproduction). P1** CSP = variables + domains + constraints (map coloring: regions, colors, adjacent≠same). **P2** MRV picks the variable with fewest legal values (fail-first); Degree breaks ties by most constraints on unassigned vars; LCV picks the value ruling out fewest neighbor options. **P3** domains {1,2,3}, X<Y<Z: X=2 → FC prunes Y to {3}; then Y=3 → Z>3 empties Z → forward checking detects the dead-end immediately and backtracks.
:::

::: src
出處 Source：作者（5A10）原創練習，核心概念對齊 NYCU AI 資格考歷屆考點（CSP 定義、MRV/Degree/LCV、前向檢查，R&N Ch06）；真題未公開、非真題重現。Author-original; no past-exam text or third-party content.
:::

## 一句話帶走 · Takeaway

CSP 不是「又一種搜尋」,而是**換了表示法**:把狀態從原子黑箱拆成〈變數＋值域＋約束〉。一旦狀態被打開,就拿到 Ch3 沒有的四件武器——約束傳播(AC-3,搜尋前就刪死路)、聰明排序(MRV fail-first＋LCV succeed-first)＋前向檢查、min-conflicts 區域搜尋、利用結構(樹狀 O(n·d²)、cutset 條件化)。拿到問題先問「**狀態能不能 factor**」,能就讓 inference 與 search 交織,別再盲目搜。

::: en
A CSP isn't "another search" — it's a *change of representation*: factor the state from an atomic black box into ⟨variables, domains, constraints⟩. Open the state and you gain four weapons Ch3 lacks — constraint propagation (AC-3 deletes dead ends before search), smart ordering (MRV fail-first + LCV succeed-first) with forward checking, min-conflicts local search, and structure exploitation (tree O(n·d²), cutset conditioning). Given a problem, first ask "**can the state be factored?**"; if yes, interleave inference with search instead of searching blindly.
:::
