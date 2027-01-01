---
id: "113"
slug: aima-ch11-automated-planning
tag: AI/AIMA
title: "AIMA Ch11：自動規劃——把狀態「因子化」（PDDL）換到免費的啟發式；把專家知識寫成階層（HTN）換到目標分解。規劃=搜尋，但贏在暴露結構"
title_en: "AIMA Ch11: Automated Planning — Factor the State (PDDL) to Get Heuristics for Free; Encode Expert Knowledge as Hierarchy (HTN) to Decompose the Goal. Planning Is Search That Wins by Exposing Structure"
title_short: AIMA Ch11 自動規劃
summary: 我的統整觀點：Ch8 買到量化、Ch9 買到推論、Ch10 把知識工程化——Ch11 問的是「拿到這些知識後怎麼行動」。規劃本質上還是搜尋，但它贏在一件事：把狀態從「原子黑盒」換成「因子化（factored）的流變量集合」，再把動作寫成帶前提/增刪清單的 schema。這個表示上的選擇一次買到三樣東西：①可以對 schema 做鬆弛（relaxation）而自動導出領域無關的啟發式（忽略前提 h₁、忽略刪除清單 h₂）——啟發式不再要手刻；②可以反向（regression）從目標回推，因為目標是「明確的描述」不是黑盒測試；③可以偵測子問題互動（Sussman 異常）。全章四條線：①古典規劃與 PDDL（§11.1，因子化狀態＋動作 schema＝這一切的地基）；②演算法與啟發式（§10.2–10.4，前向/後向搜尋、規劃圖 GraphPlan、偏序規劃 POP、SATPlan，＋鬆弛換免費啟發式——全章的槓桿點）；③階層任務網路 HTN（§11.4，把專家知識寫成 HLA→精煉的分解——這是「plan-and-execute」agent 的祖先）；④不確定與資源（§11.5–11.7，無感測/條件式規劃用信念狀態、CPM 排程、各法完備性/複雜度分析）。一句話：規劃=搜尋＋暴露結構；最該帶走的橋是「HTN 的高階動作→精煉，就是今天 LLM agent 把大目標拆成子任務的祖先」。
summary_en: "My unifying view: Ch8 bought quantification, Ch9 bought inference, Ch10 engineered knowledge — Ch11 asks how to *act* on it. Planning is still search, but it wins by one move: swap the state from an *atomic black box* to a *factored set of fluents*, and write actions as schemas with preconditions / add–delete lists. That representational choice buys three things at once: (1) you can *relax* the schema to derive domain-independent heuristics automatically (ignore-preconditions h₁, ignore-delete-lists h₂) — no hand-tuned heuristic; (2) you can search *backward* (regression) from the goal, because the goal is an explicit *description*, not a black-box test; (3) you can detect subgoal interaction (the Sussman anomaly). Four threads: (1) Classical planning & PDDL (§11.1: factored state + action schemas — the foundation of all of it); (2) Algorithms & heuristics (§10.2–10.4: forward/backward search, planning graphs/GraphPlan, partial-order planning, SATPlan + relaxation-for-free-heuristics — the chapter's lever); (3) Hierarchical Task Networks, HTN (§11.4: expert knowledge as HLA→refinement decomposition — the ancestor of the plan-and-execute agent); (4) Uncertainty & resources (§11.5–11.7: sensorless/contingent planning over belief states, CPM scheduling, completeness/complexity analysis). In one line: planning = search + exposing structure; the bridge to keep is that *HTN's high-level-action → refinement is the ancestor of today's LLM agent decomposing a big goal into sub-tasks*."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/113-aima-ch11-automated-planning.png?v=5" alt="ACROBUSTER AIMA Ch11 圖卡：自動規劃。規劃=搜尋，但贏在把狀態因子化(PDDL 流變量集合)+動作寫成 precond/add/delete schema。一次買到三樣：①鬆弛 schema→自動導出領域無關啟發式(忽略前提 h₁、忽略刪除 h₂)；②反向 regression 從目標回推；③偵測子問題互動(Sussman 異常)。四條線：①古典規劃與 PDDL；②前向/後向搜尋+鬆弛換免費啟發式；③HTN 階層分解(HLA→精煉)=plan-and-execute agent 祖先；④信念狀態規劃+CPM 排程。" />
<figcaption>規劃不是「又一種搜尋」，而是搜尋＋把狀態因子化：暴露結構後，啟發式可由鬆弛自動導出、目標可反向回推、子問題互動看得見。最該記住：HTN 的高階動作→精煉＝LLM agent 任務分解的祖先。<span class="en">Planning isn't "another search" — it's search plus factoring the state: expose structure and heuristics come free by relaxation, goals support backward regression, and subgoal interaction becomes visible. Keep this: HTN's high-level-action → refinement is the ancestor of LLM-agent task decomposition.</span></figcaption>
</figure>

**古典規劃與 PDDL（§11.1）**——規劃的地基是一個表示上的選擇：**把狀態因子化**。

| 元件 | 搜尋章（Ch3） | 規劃章（Ch11） |
|---|---|---|
| **狀態** | 原子、黑盒 | **流變量（fluent）的集合**，如 {On(A,B), Clear(C), …} |
| **動作** | 黑盒 successor 函數 | **schema**：`Precond` → `Effect`（增清單＋刪清單） |
| **目標** | 黑盒 goal-test | **明確描述**（一組要為真的流變量） |
| **套用** | 由程式給 | 前提合一當前狀態 → 增清單設真、刪清單設假 |

> 我的統整：**規劃與一般搜尋的唯一本質差別，就是「狀態與動作變成可被求解器讀懂的結構」。** Ch3 的求解器只能問「這是目標嗎？」「給我後繼」；Ch11 的求解器能**讀動作的 schema**。看似只是換個資料格式，但這一步解鎖了整章的威力——求解器一旦能看見「動作做了什麼、拆了什麼」，就能**自己算出啟發式、反向回推、發現子問題不獨立**。這是全書反覆出現的那招：**暴露結構，換到自動化的推理**（Ch8 暴露物件與關係、Ch10 暴露範疇階層、這裡暴露動作的前提與效果）。

::: en
**Classical planning & PDDL (§11.1).** The foundation of planning is one representational choice: *factor the state*. Where Ch3 search uses *atomic, black-box* states, a black-box successor function, and a black-box goal-test, PDDL uses a *set of fluents* for the state (e.g. {On(A,B), Clear(C), …}), *action schemas* (`Precond` → `Effect`, with an add list and a delete list), and an *explicit goal description* (a set of fluents that must be true). An action applies when its preconditions unify with the current state; applying it sets the add-list true and the delete-list false. My point: **the one essential difference between planning and ordinary search is that states and actions become *structure the solver can read*.** Ch3's solver can only ask "is this the goal?" and "give me successors"; Ch11's solver can *read the action schema*. It looks like just a change of data format, but this step unlocks the whole chapter — once the solver can see *what an action adds and deletes*, it can *compute its own heuristics, search backward, and detect that subgoals aren't independent*. It's the book's recurring move: *expose structure, get automated reasoning in return* (Ch8 exposed objects and relations, Ch10 exposed category hierarchy, here it exposes action preconditions and effects).
:::

::: src
出處 Source：Russell & Norvig, *AIMA* 3rd ed., §10.1（＝4th-ed Ch11，PDDL；states as sets of fluents；action schemas；preconditions/effects；add/delete lists；applicability），作者改寫重述與統整。「規劃=搜尋＋暴露結構」「因子化狀態是全章槓桿的地基」為作者論述。Paraphrased from R&N; the "planning = search + exposing structure" framing is the author's.
:::

### 🦞 白話演練（萌蝦家族）：「5A10 想把石 A 疊到石 B 上」

上面那張表很抽象。拿一個**小到能手算**的真實情境走一遍，PDDL 的「因子化狀態＋動作 schema」就一清二楚了。

**題目（白話）**：蝦塘邊有兩顆石頭 `A`、`B`，都躺在桌面上；5A10 的大螯是空的。牠想造窩的第一層——**把石 A 疊到石 B 上**。請用 PDDL 把這個世界寫出來，並一步步走到目標。

**先把世界「因子化」成 PDDL：**

- **狀態 = 流變量集合**：初始 `On(A,桌) ∧ On(B,桌) ∧ Clear(A) ∧ Clear(B) ∧ 空螯`（列出來為真的事實，其餘都當假）。
- **動作 = schema（前提 → 增／刪清單）**：
  - `夾起(x,from)`：前提 `Clear(x) ∧ On(x,from) ∧ 空螯` → ＋增 `持著(x)`、－刪 `On(x,from)`、`空螯`。
  - `疊上(x,y)`：前提 `持著(x) ∧ Clear(y)` → ＋增 `On(x,y)`、`空螯`、`Clear(x)`、－刪 `持著(x)`、`Clear(y)`。
- **目標 = 明確描述**：`On(A,B)`。

**這個演練 ↔ PDDL 四元件（對照表）：**

| PDDL 元件 | 在這個萌蝦演練裡 |
|---|---|
| **狀態**（流變量集合） | `On(A,桌) ∧ On(B,桌) ∧ Clear(A) ∧ Clear(B) ∧ 空螯` |
| **動作** schema | `夾起(x,from)`、`疊上(x,y)`——各帶前提／增清單／刪清單 |
| **目標**（明確描述） | `On(A,B)`（石 A 在石 B 上） |
| **套用一個動作** | 前提能和當前狀態**合一**才「可套用」；套用＝**增清單設真、刪清單設假** |

**題解（一步步走）：**

> **S₀** `On(A,桌)∧On(B,桌)∧Clear(A)∧Clear(B)∧空螯`<br>
> 　→ **可套用動作**（前提都合一）：`夾起(A,桌)`、`夾起(B,桌)`。`疊上(…)` 因為「沒持著任何石頭」前提不成立 → **不可套用**。<br>
> **① 做 `夾起(A,桌)`**：－刪 `On(A,桌)`、`空螯`（設假）；＋增 `持著(A)`（設真）<br>
> 　→ **S₁** `On(B,桌)∧Clear(A)∧Clear(B)∧持著(A)`。可套用：`疊上(A,B)`（`持著(A)✓ Clear(B)✓`）。<br>
> **② 做 `疊上(A,B)`**：－刪 `持著(A)`、`Clear(B)`；＋增 `On(A,B)`、`空螯`、`Clear(A)`<br>
> 　→ **S₂** `On(B,桌)∧On(A,B)∧Clear(A)∧空螯`。目標 `On(A,B)` 為真 → **達標！2 步計畫：`夾起(A,桌)` → `疊上(A,B)`**。<br>
> **教學點**：整段求解器**從頭到尾沒碰石頭的物理**，只在「流變量集合」上**比對前提、設真設假**。這就是因子化的威力——動作「做了什麼、拆了什麼」全寫在 schema 裡、求解器讀得懂，才能算啟發式、反向回推，並看出 `疊上` 必須先 `夾起`（子目標相依，正是後面 Sussman 異常 10.8 的根）。

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 320" width="100%" role="img" aria-label="PDDL 圖例。左邊方框是狀態 S0 等於流變量集合,列出 On(A,桌)、On(B,桌)、Clear(A)、Clear(B)、空螯五條流變量。右邊是動作 schema 卡 夾起(x,from),分三條色帶:綠色前提帶寫 Clear(x) 且 On(x,from) 且 空螯;藍色增清單帶寫加 持著(x) 設為真;紅色刪清單帶寫刪 On(x,from)、空螯 設為假。下方一句:套用動作就是把增清單設真、刪清單設假,求解器全程只動集合、不碰物理。">
<rect x="0" y="0" width="720" height="320" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">圖例：狀態＝流變量集合　·　動作＝schema（前提 → 增／刪清單）</text>
<g font-family="Helvetica,Arial,sans-serif">
<rect x="28" y="56" width="250" height="208" rx="12" fill="#13203f" stroke="#3B6EF2" stroke-width="2"/>
<text x="153" y="80" text-anchor="middle" fill="#9cc0ff" font-size="13" font-weight="700">狀態 S₀（流變量集合）</text>
<text x="52" y="112" fill="#c9d2f0" font-size="13">On(A, 桌)</text>
<text x="52" y="140" fill="#c9d2f0" font-size="13">On(B, 桌)</text>
<text x="52" y="168" fill="#c9d2f0" font-size="13">Clear(A)</text>
<text x="52" y="196" fill="#c9d2f0" font-size="13">Clear(B)</text>
<text x="52" y="224" fill="#c9d2f0" font-size="13">空螯</text>
<text x="153" y="252" text-anchor="middle" fill="#8892b0" font-size="10">世界＝這些事實為真，其餘為假</text>
<rect x="320" y="56" width="372" height="208" rx="12" fill="#101838" stroke="#6b76a8"/>
<text x="506" y="80" text-anchor="middle" fill="#F5F7FC" font-size="13" font-weight="700">動作 schema：夾起(x, from)</text>
<rect x="338" y="94" width="336" height="44" rx="8" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="352" y="112" fill="#9fd9b0" font-size="11" font-weight="700">前提 Precond（要成立才可套用）</text>
<text x="352" y="130" fill="#bfe8c9" font-size="12">Clear(x) ∧ On(x,from) ∧ 空螯</text>
<rect x="338" y="146" width="336" height="44" rx="8" fill="#13203f" stroke="#3B6EF2" stroke-width="2"/>
<text x="352" y="164" fill="#9cc0ff" font-size="11" font-weight="700">＋ 增清單 Add（套用後設真）</text>
<text x="352" y="182" fill="#a9c6f5" font-size="12">持著(x)</text>
<rect x="338" y="198" width="336" height="44" rx="8" fill="#381c2b" stroke="#E74238" stroke-width="2"/>
<text x="352" y="216" fill="#efb0ab" font-size="11" font-weight="700">－ 刪清單 Delete（套用後設假）</text>
<text x="352" y="234" fill="#f0c4c0" font-size="12">On(x,from)、空螯</text>
</g>
<rect x="24" y="276" width="672" height="32" rx="8" fill="#101838" stroke="#2A335E"/>
<text x="40" y="297" fill="#e6cf92" font-family="Helvetica,Arial,sans-serif" font-size="11">套用動作＝把<tspan fill="#9cc0ff" font-weight="700">增清單</tspan>的流變量設真、把<tspan fill="#efb0ab" font-weight="700">刪清單</tspan>的設假——求解器全程只動「集合」，不碰物理。</text>
</svg>
<figcaption>↑ <strong>圖例</strong>：PDDL 把世界寫成<strong style="color:#9cc0ff">流變量集合</strong>，把動作寫成一張<strong>讀得懂的 schema 卡</strong>——<strong style="color:#34C759">前提</strong>（要成立才可套用）、<strong style="color:#9cc0ff">＋增清單</strong>（套用後設真）、<strong style="color:#E74238">－刪清單</strong>（套用後設假）。這就是「因子化」：動作「做了什麼、拆了什麼」全攤在明處，求解器讀得懂。<span class="en">Legend: PDDL writes the world as a set of fluents and each action as a readable schema card — preconditions (must hold to apply), +add list (set true on apply), −delete list (set false). That's factoring: what an action adds and deletes is all in the open for the solver to read. Author's original figure.</span></figcaption>
</figure>

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 384" width="100%" role="img" aria-label="PDDL 動作套用流程圖。從當前狀態 S 開始,挑一個動作實例 a 等於 schema 加變數代入。第一個菱形判斷 a 的前提能和 S 合一嗎。若否,這個動作不可套用,換下一個 a,箭頭繞回挑動作。若是,套用動作:新狀態 S' 等於 S 減去刪清單再聯集增清單,也就是增清單設真、刪清單設假。接著第二個菱形判斷目標描述是不是 S' 的子集。若是,計畫完成。若否,把 S 更新成 S',繞回繼續挑下一個動作。">
<rect x="0" y="0" width="720" height="384" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">流程圖：規劃器怎麼走一步（可套用？→ 設真設假 → 到目標了嗎？）</text>
<defs><marker id="fl16" markerWidth="11" markerHeight="11" refX="8" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#8892b0"/></marker><marker id="flg16" markerWidth="11" markerHeight="11" refX="8" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#34C759"/></marker></defs>
<g font-family="Helvetica,Arial,sans-serif">
<rect x="260" y="42" width="200" height="32" rx="8" fill="#13203f" stroke="#3B6EF2" stroke-width="2"/>
<text x="360" y="63" text-anchor="middle" fill="#9cc0ff" font-size="12" font-weight="700">當前狀態 S（流變量集合）</text>
<line x1="360" y1="74" x2="360" y2="88" stroke="#8892b0" stroke-width="1.5" marker-end="url(#fl16)"/>
<rect x="208" y="90" width="304" height="32" rx="8" fill="#101838" stroke="#6b76a8"/>
<text x="360" y="111" text-anchor="middle" fill="#c9d2f0" font-size="12">挑一個動作實例 a ＝ schema ＋ 變數代入</text>
<line x1="360" y1="122" x2="360" y2="134" stroke="#8892b0" stroke-width="1.5" marker-end="url(#fl16)"/>
<polygon points="360,134 520,170 360,206 200,170" fill="#2a2140" stroke="#F2C14E" stroke-width="2"/>
<text x="360" y="166" text-anchor="middle" fill="#f0d88a" font-size="11.5" font-weight="700">a 的前提</text>
<text x="360" y="183" text-anchor="middle" fill="#f0d88a" font-size="11.5" font-weight="700">能和 S 合一嗎？</text>
<line x1="520" y1="170" x2="556" y2="170" stroke="#8892b0" stroke-width="1.5" marker-end="url(#fl16)"/>
<text x="536" y="162" text-anchor="middle" fill="#efb0ab" font-size="11" font-weight="700">否</text>
<rect x="556" y="150" width="150" height="40" rx="8" fill="#381c2b" stroke="#E74238" stroke-width="2"/>
<text x="631" y="167" text-anchor="middle" fill="#efb0ab" font-size="10.5" font-weight="700">不可套用</text>
<text x="631" y="182" text-anchor="middle" fill="#f0c4c0" font-size="10">換下一個 a</text>
<polyline points="631,150 631,106 512,106" fill="none" stroke="#6b76a8" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#fl16)"/>
<line x1="360" y1="206" x2="360" y2="222" stroke="#34C759" stroke-width="1.8" marker-end="url(#flg16)"/>
<text x="374" y="218" fill="#9fd9b0" font-size="11" font-weight="700">是</text>
<rect x="246" y="224" width="228" height="42" rx="8" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="360" y="242" text-anchor="middle" fill="#9fd9b0" font-size="11.5" font-weight="700">套用：增清單設真、刪清單設假</text>
<text x="360" y="258" text-anchor="middle" fill="#bfe8c9" font-size="10.5">S′ = ( S − 刪清單 ) ∪ 增清單</text>
<line x1="360" y1="266" x2="360" y2="280" stroke="#8892b0" stroke-width="1.5" marker-end="url(#fl16)"/>
<polygon points="360,280 500,312 360,344 220,312" fill="#2a2140" stroke="#F2C14E" stroke-width="2"/>
<text x="360" y="309" text-anchor="middle" fill="#f0d88a" font-size="11.5" font-weight="700">目標描述</text>
<text x="360" y="326" text-anchor="middle" fill="#f0d88a" font-size="11.5" font-weight="700">⊆ S′ 嗎？</text>
<line x1="500" y1="312" x2="548" y2="312" stroke="#34C759" stroke-width="1.8" marker-end="url(#flg16)"/>
<text x="524" y="304" text-anchor="middle" fill="#9fd9b0" font-size="11" font-weight="700">是</text>
<rect x="548" y="292" width="150" height="40" rx="8" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="623" y="309" text-anchor="middle" fill="#9fd9b0" font-size="11.5" font-weight="700">計畫完成 ✓</text>
<text x="623" y="324" text-anchor="middle" fill="#bfe8c9" font-size="9.5">輸出動作序列</text>
<line x1="220" y1="312" x2="186" y2="312" stroke="#8892b0" stroke-width="1.5" marker-end="url(#fl16)"/>
<text x="204" y="304" text-anchor="middle" fill="#efb0ab" font-size="11" font-weight="700">否</text>
<rect x="60" y="292" width="126" height="40" rx="8" fill="#101838" stroke="#6b76a8"/>
<text x="123" y="310" text-anchor="middle" fill="#c9d2f0" font-size="11" font-weight="700">S ← S′</text>
<text x="123" y="325" text-anchor="middle" fill="#8892b0" font-size="9.5">繼續往下走</text>
<polyline points="123,292 123,106 208,106" fill="none" stroke="#6b76a8" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#fl16)"/>
<rect x="24" y="352" width="672" height="26" rx="8" fill="#101838" stroke="#2A335E"/>
<text x="40" y="369" fill="#e6cf92" font-size="10.5">每走一步只做兩件事：<tspan fill="#f0d88a" font-weight="700">比對前提</tspan>（可不可套用）＋<tspan fill="#9fd9b0" font-weight="700">設真設假</tspan>（套用）；到目標就停——這就是最陽春的前向規劃。</text>
</g>
</svg>
<figcaption>↑ <strong>流程圖</strong>：規劃器走一步就是兩個判斷＋一個更新——<strong style="color:#F2C14E">①前提能和 S 合一嗎</strong>（決定「可不可套用」）、<strong style="color:#34C759">②套用＝增清單設真、刪清單設假</strong>（`S′=(S−刪)∪增`）、<strong style="color:#F2C14E">③目標描述 ⊆ S′ 嗎</strong>（到了就停、沒到就 `S←S′` 繞回）。前面萌蝦演練的 `夾起→疊上` 正是沿這條流程走兩圈。<span class="en">Flowchart: one planner step = two tests plus one update — (1) do a's preconditions unify with S (applicable?), (2) apply = set the add list true and the delete list false (S′=(S−del)∪add), (3) is the goal description ⊆ S′ (stop if yes, else S←S′ and loop). The crayfish trace 夾起→疊上 walks this loop twice. Author's original figure.</span></figcaption>
</figure>

::: en
**🦞 Plain-language worked example (crayfish family): "5A10 wants to stack stone A onto stone B."** Two stones `A`, `B` lie on the table; 5A10's claw is empty; it wants to build the first layer of its nest — put `A` on `B`. *Factor the world into PDDL:* **state = set of fluents** `On(A,Table) ∧ On(B,Table) ∧ Clear(A) ∧ Clear(B) ∧ ClawEmpty`; **actions = schemas** `Pick(x,from)` [precond `Clear(x) ∧ On(x,from) ∧ ClawEmpty` → +add `Holding(x)`, −del `On(x,from)`, `ClawEmpty`] and `Stack(x,y)` [precond `Holding(x) ∧ Clear(y)` → +add `On(x,y)`, `ClawEmpty`, `Clear(x)`, −del `Holding(x)`, `Clear(y)`]; **goal = explicit description** `On(A,B)`. *Solution trace:* at **S₀** the applicable actions (preconditions unify) are `Pick(A,Table)` and `Pick(B,Table)`; `Stack(…)` is not applicable (nothing held). **① Pick(A,Table)** deletes `On(A,Table)`, `ClawEmpty` and adds `Holding(A)` → **S₁**; now `Stack(A,B)` is applicable. **② Stack(A,B)** deletes `Holding(A)`, `Clear(B)` and adds `On(A,B)`, `ClawEmpty`, `Clear(A)` → **S₂**, where the goal `On(A,B)` holds — a 2-step plan `Pick(A,Table) → Stack(A,B)`. *Teaching point:* the solver never touches the stones' physics — it only *matches preconditions and flips fluents true/false* over the fluent set. That is the power of factoring: what an action adds and deletes is written in the schema for the solver to read, which is what lets it compute heuristics, regress backward, and see that `Stack` requires `Pick` first (subgoal dependence — the seed of the Sussman anomaly, Ex 10.8). The legend and flowchart above show the schema card (precond / +add / −delete) and the one-step planner loop (unify preconditions → apply by flipping fluents → is the goal ⊆ S′?).
:::

::: src
出處 Source：萌蝦演練、圖例與流程圖為**作者原創**教學素材，建立於 R&N *AIMA* 3rd ed. §10.1（4th-ed Ch11）的 PDDL 積木世界語意（流變量狀態、前提/增刪清單 schema、可套用動作＝前提合一、套用＝增設真刪設假、目標＝明確描述）。石 A/B 疊窩情境與 5A10 角色為作者改寫，演算法骨架忠於 R&N。Author's original worked example/figures built on R&N §10.1 blocks-world PDDL semantics; the crayfish framing is the author's, the algorithm is R&N's.
:::

---

**演算法與啟發式：鬆弛換免費的啟發式（§11.2–11.3）**——這是全章的槓桿點。

- **前向（progression）vs 後向（regression）（§11.2）**：前向從初始狀態往目標推進；後向從目標往回回歸，只展開**與目標相關**的動作。後向能做，正是因為目標是**明確描述**（可以問「哪個動作的效果能達成這條目標流變量？」）——這是 Ch9 **後向鏈接**在規劃裡的化身。
- **鬆弛導出啟發式（§11.3）**：對 schema 做**鬆弛**，解一個更簡單的問題當下界。兩個經典：**h₁ 忽略前提**（假設每條未滿足目標流變量都能一步達成）、**h₂ 忽略刪除清單**（動作只增不刪 → 流變量一旦為真就不再變假）。兩者都**可採納（admissible）**，因為鬆弛問題的解永遠不比原問題難。

> 我的統整：**「鬆弛換免費啟發式」是這一章給 AI 最漂亮的一課，也是我最想接回研究的一條。** 關鍵不是某個特定啟發式，而是**方法**：因為狀態與動作被因子化、求解器讀得懂，它就能**自動**把問題放寬成一個好算的版本，用那個版本的答案當領域無關的導引——**不用人為每個領域手刻啟發式**。這正是 FF／FastDownward 等現代規劃器的核心，也是「讓系統看見結構、它就能自己生出引導訊號」這條設計哲學的典範。我做檢索與 agent 時反覆用同一招：與其手調每個查詢的權重，不如**暴露足夠結構**（查詢的子目標、文件的關係圖），讓系統自己估「哪條路更可能接近答案」。**後向回歸＝只追目標相關動作**這件事，也正對應我在 RAG 裡「只檢索與當前子目標相關的證據、不盲目擴張」的焦點化紀律。

::: en
**Algorithms & heuristics: relaxation for free heuristics (§11.2–11.3).** This is the chapter's lever. *Forward (progression) vs backward (regression) (§11.2):* forward search progresses from the initial state toward the goal; backward search regresses from the goal, expanding only *goal-relevant* actions. Backward search is possible precisely because the goal is an *explicit description* (you can ask "which action's effect achieves this goal fluent?") — it's Ch9's *backward chaining* reincarnated inside planning. *Heuristics by relaxation (§11.3):* *relax* the schema and solve an easier problem as a lower bound. Two classics: *h₁ ignore-preconditions* (assume each unsatisfied goal fluent is achievable in one step) and *h₂ ignore-delete-lists* (actions only add, never delete → once a fluent is true it stays true). Both are *admissible*, because a relaxed problem's solution is never harder than the original. My point: **"relaxation for free heuristics" is this chapter's most beautiful lesson for AI, and the one I most want to wire back into my work.** The key isn't any particular heuristic but the *method*: because states and actions are factored and the solver can read them, it can *automatically* loosen the problem into an easy-to-solve version and use that version's answer as domain-independent guidance — *no per-domain hand-tuned heuristic*. That's the core of modern planners (FF, FastDownward) and the exemplar of the design philosophy "let the system see structure and it generates its own guidance signal." I use the same move in retrieval and agents: rather than hand-tuning per-query weights, *expose enough structure* (the query's sub-goals, the documents' relation graph) so the system itself estimates "which path is likelier to approach the answer." And *backward regression = chase only goal-relevant actions* mirrors my RAG discipline of *retrieving only evidence relevant to the current sub-goal, not blindly expanding*.
:::

::: src
出處 Source：AIMA 3rd ed. §10.2（forward/progression & backward/regression state-space search；relevance）、§10.2.3 + §11（heuristics：ignore preconditions, ignore delete lists；admissibility；relaxed problems），作者改寫重述。「鬆弛＝自動領域無關啟發式的方法論」「後向回歸＝RAG 目標焦點化」為作者原創論述。Paraphrased from R&N; the methodological framing and the RAG bridge are the author's.
:::

---

**規劃圖、偏序規劃與 SATPlan（§10.3–10.4）**——古典規劃除了狀態空間搜尋，還有三條經典路線，資格考常考。

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 300" width="100%" role="img" aria-label="規劃圖 Planning Graph 示意。由左到右交替分層:狀態層 S0、動作層 A0、狀態層 S1,之後再接 A1、S2 直到穩定。狀態層放文字節點,動作層放動作節點與持續性 no-op。S0 有文字 p 和 q。A0 有 no-op 把 p 和 q 持續帶到下一層,還有一個動作 Act1,前提 p,效果加入 r 並刪除 q。到了 S1 出現 p、q、r 三個文字,但因為 Act1 加 r 的同時刪 q,所以 q 與 r 互斥 mutex,用紅色虛線標示。r 第一次在 S1 出現,所以 r 的 level cost 等於 1。圖會一直展開到所有目標文字同層且彼此不互斥,再反向抽解,這是 GraphPlan 演算法;level cost 是可採納的啟發式下界。">
<rect x="0" y="0" width="720" height="300" rx="16" fill="#0F1535"/>
<text x="360" y="24" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">規劃圖 Planning Graph：攤開分層 → mutex 標互斥 → level cost 當啟發式</text>
<defs><marker id="pg16" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#8892b0"/></marker></defs>
<g font-family="Helvetica,Arial,sans-serif">
<!-- column labels -->
<text x="90" y="52" text-anchor="middle" fill="#9cc0ff" font-size="12" font-weight="700">S₀ 狀態層</text>
<text x="235" y="52" text-anchor="middle" fill="#9fd9b0" font-size="12" font-weight="700">A₀ 動作層</text>
<text x="380" y="52" text-anchor="middle" fill="#9cc0ff" font-size="12" font-weight="700">S₁ 狀態層</text>
<!-- S0 literals -->
<rect x="62" y="80" width="56" height="30" rx="8" fill="#13203f" stroke="#3B6EF2"/><text x="90" y="100" text-anchor="middle" fill="#9cc0ff" font-size="13" font-weight="700">p</text>
<rect x="62" y="160" width="56" height="30" rx="8" fill="#13203f" stroke="#3B6EF2"/><text x="90" y="180" text-anchor="middle" fill="#9cc0ff" font-size="13" font-weight="700">q</text>
<!-- A0 actions -->
<rect x="200" y="78" width="70" height="26" rx="6" fill="#101838" stroke="#6b76a8"/><text x="235" y="96" text-anchor="middle" fill="#8892b0" font-size="10">no-op p</text>
<rect x="200" y="162" width="70" height="26" rx="6" fill="#101838" stroke="#6b76a8"/><text x="235" y="180" text-anchor="middle" fill="#8892b0" font-size="10">no-op q</text>
<rect x="200" y="118" width="70" height="30" rx="6" fill="#13351f" stroke="#34C759" stroke-width="2"/><text x="235" y="133" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">Act1</text><text x="235" y="145" text-anchor="middle" fill="#bfe8c9" font-size="8">前提 p·加 r·刪 q</text>
<!-- S1 literals -->
<rect x="352" y="72" width="56" height="28" rx="8" fill="#13203f" stroke="#3B6EF2"/><text x="380" y="91" text-anchor="middle" fill="#9cc0ff" font-size="13" font-weight="700">p</text>
<rect x="352" y="118" width="56" height="28" rx="8" fill="#2a2140" stroke="#F2C14E" stroke-width="2"/><text x="380" y="137" text-anchor="middle" fill="#f0d88a" font-size="13" font-weight="700">r</text>
<rect x="352" y="164" width="56" height="28" rx="8" fill="#13203f" stroke="#3B6EF2"/><text x="380" y="183" text-anchor="middle" fill="#9cc0ff" font-size="13" font-weight="700">q</text>
<!-- edges S0->A0 -->
<line x1="118" y1="92" x2="200" y2="91" stroke="#8892b0" stroke-width="1.5" marker-end="url(#pg16)"/>
<line x1="118" y1="95" x2="200" y2="130" stroke="#34C759" stroke-width="1.5" marker-end="url(#pg16)"/>
<line x1="118" y1="175" x2="200" y2="175" stroke="#8892b0" stroke-width="1.5" marker-end="url(#pg16)"/>
<!-- edges A0->S1 -->
<line x1="270" y1="91" x2="352" y2="86" stroke="#8892b0" stroke-width="1.5" marker-end="url(#pg16)"/>
<line x1="270" y1="133" x2="352" y2="132" stroke="#34C759" stroke-width="1.5" marker-end="url(#pg16)"/>
<line x1="270" y1="175" x2="352" y2="178" stroke="#8892b0" stroke-width="1.5" marker-end="url(#pg16)"/>
<!-- mutex between r and q at S1 -->
<line x1="382" y1="146" x2="382" y2="164" stroke="#E74238" stroke-width="2" stroke-dasharray="4 3"/>
<text x="420" y="158" fill="#efb0ab" font-size="10" font-weight="700">↕ mutex(q,r)</text>
<text x="420" y="172" fill="#f0c4c0" font-size="9">Act1 加 r 又刪 q → 互斥</text>
<!-- continue -->
<text x="470" y="92" fill="#8892b0" font-size="11">→ A₁ → S₂ → … 直到<tspan fill="#9fd9b0" font-weight="700">穩定(level off)</tspan></text>
<text x="470" y="112" fill="#f0d88a" font-size="10" font-weight="700">r 首次出現在 S₁ → level cost(r)=1</text>
<!-- bottom note -->
<rect x="24" y="222" width="672" height="62" rx="10" fill="#101838" stroke="#2A335E"/>
<text x="40" y="243" fill="#9fd9b0" font-size="11" font-weight="700">GraphPlan：展開到「所有目標文字同層且彼此不互斥」→ 反向 EXTRACT-SOLUTION 抽計畫(像 CSP)，失敗再展一層。</text>
<text x="40" y="262" fill="#c9d2f0" font-size="10.5">互斥類型 — 動作：效果相消／干擾／競爭前提；文字：互為否定／支持全互斥(inconsistent support)。</text>
<text x="40" y="278" fill="#e6cf92" font-size="10.5">level cost(文字第一次出現的層)＝可採納啟發式(level sum／max-level／set-level)——又一個「鬆弛換免費啟發式」。</text>
</g>
</svg>
<figcaption>↑ <strong>規劃圖（§10.3）</strong>：不先搜尋，而是「攤開」一張交替分層圖 <strong style="color:#9cc0ff">S₀</strong>→<strong style="color:#9fd9b0">A₀</strong>→<strong style="color:#9cc0ff">S₁</strong>→…，文字靠 <strong>no-op</strong> 持續、集合單調長大。層間標 <strong style="color:#E74238">mutex 互斥</strong>（動作：效果相消／干擾／競爭前提；文字：互為否定／支持全互斥）。圖會<strong style="color:#9fd9b0">穩定（level off）</strong>；<strong style="color:#f0d88a">GRAPHPLAN</strong> 展開到「所有目標同層且不互斥」再反向抽解。副產品：一個文字首次出現的層數＝<strong style="color:#f0d88a">level cost</strong>，是可採納啟發式——又一個「鬆弛換免費啟發式」。<span class="en">Planning graph (§10.3): instead of searching first, *unroll* an alternating layered graph S₀→A₀→S₁→…; literals persist via *no-ops* and the set grows monotonically. Levels carry *mutex* marks (actions: inconsistent effects / interference / competing needs; literals: negation / inconsistent support). The graph *levels off*; GRAPHPLAN expands until all goals appear together non-mutex, then extracts a plan backward (CSP-like). Byproduct: a literal's first-appearance level is its *level cost*, an admissible heuristic — another "relaxation for free heuristics." Author's original figure of R&N §10.3.</span></figcaption>
</figure>

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 260" width="100%" role="img" aria-label="偏序規劃 POP 示意,最小承諾。左邊 Start 虛擬動作,右邊 Finish 虛擬動作。中間兩個動作 A 與 B。一條綠色因果連結從 A 指向 B,標著 p,表示 A 的效果 p 是為了滿足 B 的前提 p。下方有個紅色動作 C,它的效果是刪除 p,是一個威脅 threat:若 C 排在 A 與 B 之間就會破壞因果連結。解法二選一:升階 promotion 把 C 排到 B 之後,或降階 demotion 把 C 排到 A 之前。最小承諾原則:能不排序就不排,保留彈性。">
<rect x="0" y="0" width="720" height="260" rx="16" fill="#0F1535"/>
<text x="360" y="24" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">偏序規劃 POP：因果連結 + 威脅 → 升階／降階（最小承諾）</text>
<defs><marker id="pop16" markerWidth="11" markerHeight="11" refX="8" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#34C759"/></marker><marker id="popr16" markerWidth="11" markerHeight="11" refX="8" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#E74238"/></marker></defs>
<g font-family="Helvetica,Arial,sans-serif">
<!-- Start / Finish -->
<rect x="30" y="100" width="70" height="40" rx="8" fill="#101838" stroke="#6b76a8"/><text x="65" y="124" text-anchor="middle" fill="#8892b0" font-size="12" font-weight="700">Start</text>
<rect x="620" y="100" width="70" height="40" rx="8" fill="#101838" stroke="#6b76a8"/><text x="655" y="124" text-anchor="middle" fill="#8892b0" font-size="12" font-weight="700">Finish</text>
<!-- A and B -->
<rect x="200" y="98" width="90" height="44" rx="8" fill="#13203f" stroke="#3B6EF2" stroke-width="2"/><text x="245" y="118" text-anchor="middle" fill="#9cc0ff" font-size="13" font-weight="700">動作 A</text><text x="245" y="133" text-anchor="middle" fill="#8aa8e8" font-size="9">效果：加 p</text>
<rect x="430" y="98" width="90" height="44" rx="8" fill="#13203f" stroke="#3B6EF2" stroke-width="2"/><text x="475" y="118" text-anchor="middle" fill="#9cc0ff" font-size="13" font-weight="700">動作 B</text><text x="475" y="133" text-anchor="middle" fill="#8aa8e8" font-size="9">前提：需要 p</text>
<!-- causal link A -p-> B -->
<line x1="290" y1="120" x2="430" y2="120" stroke="#34C759" stroke-width="2.5" marker-end="url(#pop16)"/>
<rect x="333" y="104" width="54" height="20" rx="6" fill="#13351f" stroke="#34C759"/><text x="360" y="118" text-anchor="middle" fill="#9fd9b0" font-size="11" font-weight="700">因果 p</text>
<line x1="100" y1="120" x2="200" y2="120" stroke="#8892b0" stroke-width="1.5" marker-end="url(#pop16)"/>
<line x1="520" y1="120" x2="620" y2="120" stroke="#8892b0" stroke-width="1.5" marker-end="url(#pop16)"/>
<!-- threat C -->
<rect x="312" y="188" width="96" height="40" rx="8" fill="#381c2b" stroke="#E74238" stroke-width="2"/><text x="360" y="208" text-anchor="middle" fill="#efb0ab" font-size="12" font-weight="700">動作 C（威脅）</text><text x="360" y="222" text-anchor="middle" fill="#f0c4c0" font-size="9">效果：刪 p</text>
<line x1="360" y1="188" x2="360" y2="128" stroke="#E74238" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#popr16)"/>
<text x="372" y="166" fill="#efb0ab" font-size="10" font-weight="700">威脅：C 刪掉 p</text>
<!-- resolution note -->
<rect x="438" y="176" width="258" height="64" rx="10" fill="#101838" stroke="#2A335E"/>
<text x="452" y="196" fill="#9fd9b0" font-size="11" font-weight="700">解威脅二選一：</text>
<text x="452" y="214" fill="#c9d2f0" font-size="10.5">· 升階 promotion：C 排到 B 之後</text>
<text x="452" y="230" fill="#c9d2f0" font-size="10.5">· 降階 demotion：C 排到 A 之前</text>
</g>
</svg>
<figcaption>↑ <strong>偏序規劃 POP（§10.4，最小承諾）</strong>：計畫＝{動作、順序約束、<strong style="color:#34C759">因果連結</strong>、未達成前提}。<strong style="color:#34C759">因果連結 A—p→B</strong> 表示「A 的效果 p 是為了滿足 B 的前提」。<strong style="color:#E74238">威脅 threat</strong>＝某動作 C 會刪掉 p 且可能排進 A 與 B 之間；解法二選一：<strong>升階 promotion</strong>（C 排到 B 之後）或<strong>降階 demotion</strong>（C 排到 A 之前）。<strong>最小承諾</strong>＝能不排序就不排，保留彈性到非排不可時。<span class="en">Partial-order planning (§10.4, least commitment): a plan = {actions, ordering constraints, causal links, open preconditions}. A causal link A—p→B means "A's effect p serves B's precondition p." A threat is an action C that deletes p and could slip between A and B; resolve by promotion (C after B) or demotion (C before A). Least commitment = don't order steps until you must, preserving flexibility. Author's original figure of R&N §10.4.</span></figcaption>
</figure>

**SATPlan（§10.4，規劃轉布林可滿足）**：固定一個視界 T，把動作/流變量逐時步 ground 成命題變數，加上**初始狀態＋後繼狀態公理（successor-state axioms）＋動作互斥＋目標**，整包丟給 SAT 解題器；若無解就把 T 加一再試。強在能借現代超強 SAT 求解器，弱在**編碼大小隨視界 T 膨脹**；適合短計畫、要最佳化或平行推理。

::: en
**Planning graph, partial-order planning, and SATPlan (§10.3–10.4).** Beyond state-space search, classical planning has three classics (common exam material). *Planning graph (§10.3):* unroll an alternating layered graph (S₀→A₀→S₁→…) where literals persist via no-ops and the set grows monotonically; mark mutexes (actions: inconsistent effects / interference / competing needs; literals: negation / inconsistent support); the graph levels off, and GRAPHPLAN expands until all goals appear together non-mutex then extracts a plan backward (CSP-like). A literal's first-appearance level (level cost) is an admissible heuristic. *Partial-order planning (§10.4, least commitment):* a plan is {actions, ordering constraints, causal links A—p→B, open preconditions}; a threat (an action C deleting p that could slip between A and B) is resolved by promotion (C after B) or demotion (C before A); commit to an ordering only when forced. *SATPlan (§10.4):* fix a horizon T, ground actions/fluents per time step into propositions, add initial state + successor-state axioms + action exclusions + goal, hand the lot to a SAT solver, and increase T if unsatisfiable — powerful solvers, but the encoding grows with T.
:::

::: src
出處 Source：AIMA 3rd ed. §10.3（planning graphs；mutex；GRAPHPLAN；level cost／serial graph；admissibility）、§10.4（SATPlan／propositional encoding；partial-order planning＝最小承諾、causal links、threats、promotion/demotion），作者改寫重述；SVG 為作者原創示意。Paraphrased from R&N §10.3–10.4; figures are the author's.
:::

---

**階層任務網路 HTN，與不確定／資源（§11.4–11.7）**——把專家知識寫成階層，並處理現實的部分可觀察與時間。

- **HTN（§11.4）**：把**高階動作（HLA）** 用**精煉（refinement）** 展開成子動作序列，直到全部是基本動作。`HIERARCHICAL-SEARCH` 對計畫做 BFS，一次展開一個 HLA。HTN 的威力在於**把領域專家知識編碼進分解結構**，大幅縮小搜尋空間（用於 NASA 的任務規劃與許多工業系統）。
- **無感測／條件式規劃（§11.5）**：沒有感測器時，agent 維護**信念狀態（belief state）**——一組可能的世界狀態；動作更新信念：已知為真的確定、已知為假的確定不存在、其餘未知。
- **線上重規劃與執行監控（§11.5–11.6）**：真實執行會出錯 → agent 邊做邊監控：**動作監控**（做前查前提是否成立）、**計畫監控**（剩下的計畫還走得通嗎）、**目標監控**（目標還是最好的嗎）；一偵測到偏差就**從當前狀態重規劃**，把新路接回舊計畫的某個點（repair）。這正是今天 agent「plan→act→觀察→replan」迴圈的祖先。
- **時間、排程、資源（§11.6）＋方法分析（§11.7）**：**關鍵路徑法（CPM）** 算每個動作的最早/最晚開始、找決定總工期的**關鍵路徑**（寬裕 Slack = LS − ES，零寬裕＝關鍵）；§11.7 比較前向/後向/HTN/SAT 各法的完備性、複雜度與適用場景。

> 我的統整：**HTN 是整章接回我 agent 研究最重要的一條橋——它就是今天「plan-and-execute」LLM agent 的祖先。** HTN 的「把一個高階動作精煉成子動作序列、遞迴到基本動作」和現代 agent 把「訂一趟旅行」拆成「訂機票→訂旅館→排行程」、再把每個子任務拆到可直接呼叫工具的粒度，**是同一個演算法骨架**。差別只在：HTN 的精煉庫是人手寫的符號規則，LLM agent 的「精煉」是模型即時生成——但**分解即規劃、遞迴到可執行基元**這條結構完全一樣。這也解釋了為什麼可靠的 agent 設計會回到 HTN 的教訓：**好的分解（領域知識）比盲目搜尋更省**，而壞的分解會讓你不完備（§11.7 明說 HTN「階層設計不好就不完備」）。另外兩條小橋：**信念狀態規劃**＝agent 在部分可觀察下維護不確定性（接回 Ch10 的 TMS 與我做的 provenance——都在追「我現在到底確定知道什麼」）；**CPM／排程**＝agent 真正要落地執行時繞不開的資源與時間約束層。

::: en
**HTN, and uncertainty / resources (§11.4–11.7).** Encode expert knowledge as hierarchy, and handle real-world partial observability and time. *HTN (§11.4):* expand a *high-level action (HLA)* via *refinements* into sub-action sequences until all are primitive; `HIERARCHICAL-SEARCH` does BFS over plans, expanding one HLA at a time. HTN's power is *encoding domain-expert knowledge into the decomposition structure*, drastically shrinking the search space (used in NASA mission planning and many industrial systems). *Sensorless/contingent planning (§11.5):* with no sensors, the agent maintains a *belief state* — a set of possible world states; actions update it (known-true certain, known-false certainly absent, the rest unknown). *Time, schedules, resources (§11.6) + analysis (§11.7):* the *Critical Path Method (CPM)* computes each action's earliest/latest start and finds the *critical path* that fixes the makespan (Slack = LS − ES; zero slack = critical); §11.7 compares forward/backward/HTN/SAT on completeness, complexity, and best-fit. My point: **HTN is the chapter's most important bridge to my agent work — it is the ancestor of today's "plan-and-execute" LLM agent.** HTN's "refine a high-level action into a sub-action sequence, recursing down to primitives" and a modern agent decomposing "book a trip" into "book flight → book hotel → plan itinerary," then refining each sub-task down to directly callable tools, are *the same algorithmic skeleton*. The only difference: HTN's refinement library is hand-written symbolic rules, while the LLM agent's "refinement" is generated on the fly by the model — but *decompose-is-plan, recurse-to-executable-primitives* is structurally identical. This is why reliable agent design keeps rediscovering HTN's lesson: *good decomposition (domain knowledge) beats blind search*, and bad decomposition makes you incomplete (§11.7 says it outright: HTN is "incomplete without careful hierarchy design"). Two smaller bridges: *belief-state planning* = an agent maintaining uncertainty under partial observability (back to Ch10's TMS and my provenance work — both track "what do I actually know for sure right now"); and *CPM/scheduling* = the resource-and-time constraint layer any agent must face when it actually executes in the real world.
:::

::: src
出處 Source：AIMA 3rd ed. §11.2（HTN；high-level actions；refinements；hierarchical search）、§11.3–11.4（sensorless/conformant & contingent planning；belief states）、§11.1 + §11.4（scheduling；critical path method；slack；resource constraints），作者改寫重述。「HTN＝plan-and-execute agent 祖先」「信念狀態＝agent 不確定性維護」為作者原創論述。Paraphrased from R&N; the "HTN = ancestor of plan-and-execute agents" bridge is the author's.
:::

## 為什麼重要 · Why it matters

Ch11 是全書從「表示與推論知識」轉向「**用知識行動**」的關鍵章，也是從古典 STRIPS 規劃一路到今天 LLM agent「規劃—執行」迴圈的直接源頭。它給一個反覆有用的判準：**規劃難不難，取決於你暴露了多少結構、以及你的分解有多好。**

**選規劃方法（PREP 論述結構）**

> **Point（論點）**：拿到一個要「自動想出一串動作」的問題，先問三件事：「狀態能**因子化**成流變量嗎？目標是**明確描述**還是黑盒？我有沒有**領域分解知識**可編碼？」——答案直接選出方法。
>
> **Reason（理由）**：各法買到的東西不同、代價也不同。**前向搜尋** 簡單、有好啟發式可用，但可能探索無關狀態；**後向／回歸** 聚焦目標相關、剪掉無關動作，但目標描述可能膨脹、啟發式較難算；**HTN** 用領域知識換巨幅剪枝與可解釋計畫，代價是**要仔細設計階層**（設計不好就不完備）；**SAT 式（SATPLAN）** 求解器強大、適合短計畫，但編碼隨視界增長。而**啟發式** 幾乎總是從**鬆弛**自動來——這是因子化表示的紅利。
>
> **Example（例證）**：積木世界、物流這類有乾淨 schema 的 → **前向＋鬆弛啟發式（FF/LAMA）**；目標明確、無關動作多的 → **後向回歸**；有自然階層分解的真實任務（旅行規劃、任務機器人、LLM agent 工作流）→ **HTN**；短視界、要最佳化或平行推理的 → **SAT 式**；部分可觀察、無感測的 → **信念狀態規劃**；有工期與資源競爭的 → **CPM 排程**。
>
> **Point（結論）**：把「用哪種規劃器」換成「**可否因子化、目標明不明確、有無分解知識**」三問，方法自己浮出來；而只要能因子化，**啟發式就該讓鬆弛去自動生，不要手刻**。

> **一個我想接起來的橋：Ch11 的兩個核心動作——「因子化換免費啟發式」與「HTN 階層分解」——正好是我做可靠 agent 的兩根支柱。** 現代 LLM agent 最常見的失敗，不是模型不夠聰明，而是**沒有好的分解**（把大目標一次丟給模型硬做）或**沒有可算的進度訊號**（不知道離目標多遠）。Ch11 在 1970–2000 年代就把這兩件事做成**機制**：HTN 用人手寫的精煉庫保證分解可控、可解釋；鬆弛啟發式用因子化結構自動生出「離目標多遠」的估計。生成式時代，我們用 LLM 即時生成分解、用自我評估近似進度訊號——但**該學的教訓完全一樣：暴露結構、好好分解、讓進度可估。** 這條線是我把古典規劃接回「可信、可稽核的 agent」研究的主軸，也解釋了為什麼「plan-and-execute」「task decomposition」不是 2023 年的新發明，而是 HTN 的現代轉世。

::: en
Ch11 is the book's pivot from "representing and inferring knowledge" to "*acting* on it," and the direct source of everything from classical STRIPS planning to today's LLM-agent "plan–execute" loop. It gives a recurring criterion: *how hard planning is depends on how much structure you expose and how good your decomposition is.* **P-R-E-P:** **Point** — given a problem that needs "automatically figure out a sequence of actions," ask: "can the state be *factored* into fluents? is the goal an *explicit description* or a black box? do I have *domain decomposition knowledge* to encode?" — the answers pick the method. **Reason** — each buys something at a cost: *forward search* is simple with good heuristics but may explore irrelevant states; *backward/regression* focuses on goal-relevant actions and prunes the irrelevant but goal descriptions can grow and heuristics are harder to compute; *HTN* trades domain knowledge for huge pruning and explainable plans at the price of *careful hierarchy design* (incomplete if done badly); *SAT-based (SATPLAN)* has powerful solvers for short plans but encoding grows with the horizon. And *heuristics* almost always come *automatically from relaxation* — the dividend of a factored representation. **Example** — blocks world, logistics with clean schemas → forward + relaxed heuristics (FF/LAMA); explicit goal, many irrelevant actions → backward regression; real tasks with natural hierarchy (trip planning, task robots, LLM-agent workflows) → HTN; short-horizon, optimal or parallel reasoning → SAT-based; partially observable / sensorless → belief-state planning; deadlines and resource contention → CPM scheduling. **Point** — replace "which planner?" with the three questions (factorable, explicit goal, decomposition knowledge) and the method surfaces; and whenever you *can* factor, *let relaxation generate the heuristic automatically — don't hand-tune it.* **A bridge I want to draw: Ch11's two core moves — "factor to get free heuristics" and "HTN hierarchical decomposition" — are the two pillars of my reliable-agent work.** Modern LLM agents most often fail not because the model isn't smart enough but because of *bad decomposition* (dumping the whole goal on the model at once) or *no computable progress signal* (not knowing how far the goal is). Ch11 made both of these *mechanisms* back in the 1970s–2000s: HTN's hand-written refinement library keeps decomposition controlled and explainable; relaxed heuristics use factored structure to auto-generate a "how far from the goal" estimate. The generative era generates decomposition on the fly with an LLM and approximates the progress signal with self-evaluation — but *the lesson to learn is exactly the same: expose structure, decompose well, keep progress estimable.* This line is my axis for wiring classical planning into trustworthy, auditable agents — and explains why "plan-and-execute" and "task decomposition" aren't 2023 inventions but the modern reincarnation of HTN.
:::

::: src
出處 Source：AIMA 3rd ed. §10.1–10.4 + §11.1–11.4 及作者觀點整合（三問選型軸、「因子化換免費啟發式」「HTN＝plan-and-execute/task-decomposition 祖先」「進度訊號＝鬆弛啟發式的現代近似」為作者原創論述，非 R&N 原文）。Author's synthesis based on R&N Ch10–11; the selection axis and the agent bridges are the author's original framing.
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

**jsurrea AIMA Visualizations — Automated Planning**（MIT）用七個互動區覆蓋 §11.1–11.7，正好把上面「PDDL → 搜尋/啟發式 → HTN → 不確定/資源」的論述走一遍：

| § | 模組 | 核心互動 | 學習點 |
|---|---|---|---|
| 11.1 | **古典規劃與 PDDL** | 在積木世界點可套用動作、看前提/增/刪清單即時改狀態 | 因子化狀態＋動作 schema |
| 11.2 | **前向/後向搜尋** | 用備胎問題逐步走 BFS 的推進與回歸，看邊界/已探索/計畫 | progression vs regression |
| 11.3 | **規劃啟發式** | 拉「已滿足目標數」滑桿，即時看 h₁（忽略前提）、h₂（忽略刪除）與可採納性說明 | 鬆弛換免費啟發式 |
| 11.4 | **階層任務網路 HTN** | 看夏威夷度假的 HLA 一層層精煉成基本計畫、追 HTN 階層與深度 | HLA→精煉分解 |
| 11.5 | **無感測/條件式規劃** | 走上漆範例，看信念狀態的「已知真/已知假/未知」隨動作收斂 | belief state 更新 |
| 11.6 | **時間/排程/資源 CPM** | 拉動作工期滑桿，即時看 makespan、關鍵路徑、寬裕與資源衝突 | 關鍵路徑＋Slack |
| 11.7 | **規劃方法分析** | 比較前向/後向/HTN/SAT 的完備性、複雜度、優缺點與適用 | 選型判準 |

::: en
The jsurrea Automated Planning module (MIT) covers §11.1–11.7 with seven panels that walk the arc above (PDDL → search/heuristics → HTN → uncertainty/resources): **Classical Planning & PDDL** (click applicable actions in blocks world, watch preconditions / add / delete lists change the state live — factored state + action schema), **Forward/Backward Search** (step BFS progression and regression on the Spare-Tire problem, watching frontier / explored / plan — progression vs regression), **Heuristics for Planning** (drag the "goals satisfied" slider to see h₁ ignore-preconditions, h₂ ignore-delete-lists, and the admissibility explanation live — relaxation for free heuristics), **Hierarchical Task Networks (HTN)** (watch a Hawaii-vacation HLA refine layer by layer into a primitive plan, tracking the HTN hierarchy and depth — HLA→refinement decomposition), **Sensorless/Contingent Planning** (step the painting example to see the belief state's known-true / known-false / unknown converge under actions — belief-state update), **Time/Schedules/Resources (CPM)** (drag action durations to see makespan, critical path, slack, and resource conflicts live — critical path + slack), and **Analysis of Planning Approaches** (compare forward/backward/HTN/SAT on completeness, complexity, strengths/weaknesses, and best fit — the selection criteria).
:::

::: src
出處 Source：jsurrea, *AIMA Visualizations*, Automated Planning，開源 MIT，`github.com/jsurrea/aima-visualizations`（2026-12-09 閱覽），作者觀點重述。章內容對應 AIMA 3rd ed. 第 10–11 章（4th-ed 第 11 章）。Open-source MIT; author's paraphrase. Content corresponds to R&N 3rd-ed Ch10–11 (Ch11 in 4th-ed numbering).
:::

**動畫互動 · Live Interactive**——下面直接嵌入 Ch11 互動頁，可當場操作（§11.1–11.7）；右上角「中」鈕可切換中英：

<figure class="lesson-hero" style="margin-top:14px">
<iframe src="/acrobuster-lessons/aima-viz/chapter-11/" title="AIMA Ch11 互動視覺化 (jsurrea, MIT)" loading="lazy" style="width:100%;height:820px;border:3px solid #182046;border-radius:14px;background:#0A0A0F" allowfullscreen></iframe>
<figcaption>↑ 現場操作：點積木世界套用動作看前提/增刪、逐步走前向/後向 BFS、拉滑桿看鬆弛啟發式與可採納性、看 HTN 高階動作一層層精煉、追信念狀態收斂、拉工期看關鍵路徑與寬裕、比較四種規劃法。載不出就<a href="/acrobuster-lessons/aima-viz/chapter-11/" target="_blank" rel="noopener">另開新視窗</a>（<a href="/acrobuster-lessons/aima-viz/chapter-11-zh/" target="_blank" rel="noopener">中文版</a>）。此動畫由 <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a>（MIT）建置後內嵌於本站，中文介面為本站依原始碼重建、非 overlay，非本站作者原創演算法。<span class="en">Interact live: click blocks-world actions to see preconditions/add/delete, step forward/backward BFS, drag sliders for relaxed heuristics and admissibility, watch an HTN high-level action refine layer by layer, track belief-state convergence, drag durations for critical path and slack, and compare four planning approaches. If it doesn't load, <a href="/acrobuster-lessons/aima-viz/chapter-11/" target="_blank" rel="noopener">open in a new tab</a> (<a href="/acrobuster-lessons/aima-viz/chapter-11-zh/" target="_blank" rel="noopener">Chinese</a>). Built from <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a> (MIT), self-hosted; the Chinese UI is a source-level rebuild (not an overlay). Not this author's original algorithm work.</span></figcaption>
</figure>

## 練習題與解答 · Exercises & Answers

題目取自開源題庫 **aimacode/aima-exercises（MIT）** Ch10 Classical Planning（＝3rd-ed Ch10 / 4th-ed Ch11）。**出處分級（2026-12-28 核對）**：10.0／10.1／10.8 三題題庫**有官方作者解 authorsanswer**，本卡解已逐一比對、**與官方一致**；10.3／10.11 題庫**僅有社群解（community）、無官方解**，本卡解為作者依 AIMA §10–11 概念推導（已標明，不冒稱官方）。

**練習 10.0 — 描述「問題求解（problem solving）」與「規劃（planning）」的異同。** 〔✅ 官方作者解 authorsanswer〕

> **相同**：兩者都在搜尋一串從初始狀態到目標的動作序列，都受狀態空間大小與分支因子所苦，都能套用啟發式搜尋。<br>
> **不同（關鍵在表示）**：<br>
> • **狀態**：問題求解用**原子/黑盒**狀態；規劃用**因子化**狀態（流變量集合）。<br>
> • **動作與目標**：問題求解的後繼函數與 goal-test 是**黑盒**；規劃的動作是**可讀 schema**（前提/增/刪），目標是**明確描述**。<br>
> • **啟發式從哪來**：問題求解的啟發式**每個問題要人手刻**；規劃能**自動由鬆弛**導出領域無關啟發式（忽略前提/忽略刪除）。<br>
> • **搜尋方向與分解**：規劃因目標明確，可做**後向回歸**只追相關動作，也能偵測**子問題互動**。<br>
> 教學點：規劃＝問題求解＋**把狀態與動作因子化**。這一步不改變「找動作序列」的本質，但把「結構」交到求解器手上，於是啟發式、反向搜尋、子問題分析全部解鎖——這就是規劃值得獨立成章的理由。

**🗣️ 白話說**：兩種做法都是「找一串動作從現在走到目標」。差別只有一個字——**看不看得進去**。問題求解把世界當成**一個黑盒**（你只知道「現在長這樣」「試了這動作會變那樣」「到了沒」，但不知道裡面有哪些零件）；規劃則把世界**拆成一格一格的事實**（在家、有鑰匙、門鎖著…），還把每個動作寫成「要先有什麼（前提）、會讓什麼變真（增）、會讓什麼變假（刪）」。一旦看得進去，三個紅利自動到手：**免費的啟發式**（把動作放寬就能估還差幾步）、**從目標倒著找**（只追跟目標相關的動作）、**看出子目標會不會互卡**。

| 面向 | 問題求解 problem solving | 規劃 planning |
|---|---|---|
| 狀態怎麼存 | 原子／黑盒（一整坨，看不進去） | **因子化**：一組流變量（在家、有鑰匙…） |
| 動作與目標 | 後繼函數＋goal-test 都是黑盒 | 動作是**可讀 schema**（前提/增/刪）、目標明寫 |
| 啟發式哪來 | **每題人手刻** | **自動**由鬆弛導出（忽略前提／忽略刪除） |
| 搜尋方向 | 多半正向亂試 | 目標明確 → 可**後向回歸**只追相關動作 |
| 子目標互動 | 看不出來 | 能**偵測**（避免 Sussman 那種互卡） |

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 300" width="100%" role="img" aria-label="左:問題求解=黑盒,狀態/後繼/goal-test 都看不進去,啟發式要人手刻。右:規劃=因子化,狀態是流變量 chip,動作是 schema(前提/增/刪),鬆弛自動給啟發式、目標可反向回歸。">
<rect x="0" y="0" width="720" height="300" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">同樣是「找動作序列」，差在看不看得進去</text>
<!-- left: black box -->
<rect x="28" y="48" width="300" height="220" rx="10" fill="#1A1A1A" stroke="#5B6480" stroke-width="2"/>
<text x="178" y="72" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">問題求解＝黑盒</text>
<rect x="60" y="92" width="236" height="120" rx="8" fill="#000000" stroke="#444" stroke-width="1.5"/>
<text x="178" y="140" text-anchor="middle" fill="#666" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">state · successor · goal-test</text>
<text x="178" y="164" text-anchor="middle" fill="#555" font-family="Helvetica,Arial,sans-serif" font-size="12">（看不進去）</text>
<text x="178" y="238" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">啟發式：每題自己手刻</text>
<text x="178" y="256" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">搜尋：多半正向亂試</text>
<!-- right: factored -->
<rect x="392" y="48" width="300" height="220" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="542" y="72" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">規劃＝因子化</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="10" font-weight="700">
<rect x="408" y="86" width="74" height="22" rx="11" fill="#141A33" stroke="#5BC0EB"/><text x="445" y="101" text-anchor="middle" fill="#8FD3F4">在家</text>
<rect x="488" y="86" width="84" height="22" rx="11" fill="#141A33" stroke="#5BC0EB"/><text x="530" y="101" text-anchor="middle" fill="#8FD3F4">有鑰匙</text>
<rect x="578" y="86" width="98" height="22" rx="11" fill="#141A33" stroke="#5BC0EB"/><text x="627" y="101" text-anchor="middle" fill="#8FD3F4">門鎖著</text>
</g>
<rect x="408" y="118" width="268" height="62" rx="8" fill="#141A33" stroke="#F2C14E" stroke-width="1.5"/>
<text x="418" y="136" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">動作 schema：開門</text>
<text x="418" y="153" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">前提 有鑰匙 ∧ 門鎖著</text>
<text x="418" y="170" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">＋門開　−門鎖著</text>
<text x="542" y="204" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="10.5" font-weight="700">鬆弛→免費啟發式 · 目標→反向回歸</text>
<text x="542" y="222" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="10.5" font-weight="700">看得出子目標互動</text>
<image href="../assets/acro-5a10.png" x="630" y="232" width="46" height="30"/>
</svg>
<figcaption>↑ 左邊<strong>問題求解</strong>把狀態、後繼、goal-test 都鎖在黑盒裡，啟發式只能一題一題手刻；右邊<strong>規劃</strong>把狀態拆成流變量 chip、把動作寫成可讀 schema（前提/增/刪），於是啟發式能自動由鬆弛得到、目標能反向回歸、子目標互動看得見。<span class="en">Left: problem-solving locks state/successor/goal-test in a black box, heuristics hand-tuned per problem. Right: planning factors the state into fluent chips and writes actions as readable schemas (precond/add/del), so heuristics come free from relaxation, the goal enables backward regression, and subgoal interactions become visible.</span></figcaption>
</figure>

**🦞 萌蝦家族真實演練——厲害小龍蝦要出門開攤**（作者原創生活化示例，非官方題目內容）：

同一件事「從在家 → 把攤位開張」，兩種看法——

- **黑盒看法（問題求解）**：狀態＝「現在小龍蝦的一張快照」（看不進去裡面有什麼），動作＝「試試看會變怎樣」，目標＝「看起來像不像攤位開了」。想估「還差幾步」？只能自己憑感覺刻一個啟發式。
- **因子化看法（規劃）**：把狀態拆成事實 `{在家, 門鎖著, ¬有鑰匙, 帶了鍋, ¬攤位開了}`，動作寫成 schema：

| 動作 | 前提（precond） | 增（add） | 刪（del） |
|---|---|---|---|
| 拿鑰匙 | 在家 | 有鑰匙 | — |
| 開門 | 有鑰匙 ∧ 門鎖著 | 門開 | 門鎖著 |
| 出門到攤位 | 門開 ∧ 在家 | 在攤位 | 在家 |
| 開張 | 在攤位 ∧ 帶了鍋 | 攤位開了 | — |

**因子化一換上，三個紅利立刻解鎖：①免費啟發式**——把「刪」清單忽略（鬆弛），直接數「目標還差幾個事實沒成真」就是一個能用的估計，不用手刻；**②反向回歸**——目標是 `攤位開了`，倒著追：開張 ← 要在攤位 ← 出門 ← 門開 ← 拿鑰匙，**只追這條相關鏈**，不管「帶不帶傘」這種無關動作；**③看出子目標互動**——「出門到攤位」會把 `在家` 刪掉，而「拿鑰匙」要前提 `在家`，所以**得先拿鑰匙再出門**，順序排錯就互卡（正是 Sussman 異常的日常版）。這就是教學點的實感：**因子化不改變「找一串動作」的本質，卻把結構交給求解器，啟發式／反向搜尋／子目標分析全部免費到手。**

**練習 10.1（airport）— 在狀態 `At(P₁,JFK) ∧ At(P₂,SFO) ∧ Plane(P₁) ∧ Plane(P₂) ∧ Airport(JFK) ∧ Airport(SFO)` 下，動作 `Fly(p,from,to)` 的所有「可套用的具體實例」有哪些？** 〔✅ 官方作者解 authorsanswer〕

> `Fly(p,from,to)` 的前提是 `At(p,from) ∧ Plane(p) ∧ Airport(from) ∧ Airport(to)`。把變數對當前狀態合一：`p∈{P₁,P₂}`，且 `from` 必須是 p 當前所在機場，`to` 是任一機場。<br>
> • `p=P₁`（在 JFK）→ from=JFK，to∈{JFK,SFO}：**Fly(P₁,JFK,JFK)**、**Fly(P₁,JFK,SFO)**。<br>
> • `p=P₂`（在 SFO）→ from=SFO，to∈{JFK,SFO}：**Fly(P₂,SFO,JFK)**、**Fly(P₂,SFO,SFO)**。<br>
> 共 **4 個語法上可套用**的實例。但其中 **Fly(P₁,JFK,JFK)** 與 **Fly(P₂,SFO,SFO)**（from=to）是**退化的**：效果 `¬At(p,from) ∧ At(p,to)` 在 from=to 時自相矛盾（同時刪又加 `At(p,JFK)`），毫無意義。<br>
> 結論：若 schema 不含 `from≠to`，形式上有 4 個；**有意義的只有 2 個**：`Fly(P₁,JFK,SFO)`、`Fly(P₂,SFO,JFK)`。<br>
> 教學點：這題示範 PDDL「可套用動作」就是**前提對當前狀態合一的所有具體代入**——這正是 §11.1 互動裡「APPLICABLE ACTIONS」清單在做的事；也提醒實務上 schema 常要補 `from≠to` 這類不等式約束來排掉退化動作。

**🗣️ 白話說**：一條 `Fly(p,from,to)` schema 帶三個**空格**（變數 p、from、to）。問「現在能做哪些事」＝把空格**一格一格填進當前世界真的有的東西**，只要**前提整串都成真**，這個填法就是一個「可套用的具體動作」。填 `p`：飛機只有 P₁、P₂；填 `from`：必須是那架飛機**此刻所在**的機場（前提 `At(p,from)` 卡住你，不能亂填）；填 `to`：任何機場都行（前提只要求它是機場）。2 架 × 1 個合法 from × 2 個 to ＝ **4 種填法語法上成立**。但「從 JFK 飛到 JFK」這種 `from=to` 的填法**效果自相矛盾**（同一瞬間要把 `At` 又刪又加），是**退化動作**，真正有意義的只剩 **2 個**。

| 填 p | 填 from（受 `At(p,·)` 限制） | 填 to | 前提全真？ | 退化？ | 結果 |
|---|---|---|---|---|---|
| P₁ | JFK | JFK | ✅ | ⚠️ from=to | 丟棄 |
| P₁ | JFK | SFO | ✅ | — | **✔ Fly(P₁,JFK,SFO)** |
| P₂ | SFO | JFK | ✅ | — | **✔ Fly(P₂,SFO,JFK)** |
| P₂ | SFO | SFO | ✅ | ⚠️ from=to | 丟棄 |

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 320" width="100%" role="img" aria-label="一條 Fly(p,from,to) schema 有三個空格,填進當前狀態裡的常數,前提 At(p,from) 把 from 卡死成飛機現在的機場,篩出 4 種,其中 from=to 兩種退化劃掉,剩 2 種真正可套用。">
<rect x="0" y="0" width="720" height="320" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">「可套用動作」＝把 schema 的空格填進當前世界</text>
<!-- schema with blanks -->
<rect x="210" y="46" width="300" height="46" rx="10" fill="#141A33" stroke="#F2C14E" stroke-width="1.6"/>
<text x="360" y="68" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">Fly( p , from , to )</text>
<text x="360" y="85" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">前提 At(p,from) ∧ Plane(p) ∧ Airport(from) ∧ Airport(to)</text>
<!-- binding note -->
<text x="360" y="112" text-anchor="middle" fill="#8FD3F4" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">p∈{P₁,P₂}　from＝該機現所在（被 At 卡死）　to＝任一機場</text>
<!-- four candidates -->
<g font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">
<rect x="48" y="138" width="290" height="34" rx="8" fill="#3A1A1A" stroke="#E74238" stroke-width="1.5"/>
<text x="193" y="160" text-anchor="middle" fill="#F4A6A0">Fly(P₁,JFK,JFK)　from=to ✗</text>
<rect x="382" y="138" width="290" height="34" rx="8" fill="#16351F" stroke="#34C759" stroke-width="1.8"/>
<text x="527" y="160" text-anchor="middle" fill="#80E0A0">Fly(P₁,JFK,SFO)　✔</text>
<rect x="382" y="182" width="290" height="34" rx="8" fill="#16351F" stroke="#34C759" stroke-width="1.8"/>
<text x="527" y="204" text-anchor="middle" fill="#80E0A0">Fly(P₂,SFO,JFK)　✔</text>
<rect x="48" y="182" width="290" height="34" rx="8" fill="#3A1A1A" stroke="#E74238" stroke-width="1.5"/>
<text x="193" y="204" text-anchor="middle" fill="#F4A6A0">Fly(P₂,SFO,SFO)　from=to ✗</text>
</g>
<line x1="60" y1="155" x2="326" y2="155" stroke="#E74238" stroke-width="2"/>
<line x1="60" y1="199" x2="326" y2="199" stroke="#E74238" stroke-width="2"/>
<text x="193" y="240" text-anchor="middle" fill="#F4A6A0" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">退化：效果 ¬At 又 At 自相矛盾 → 劃掉</text>
<text x="527" y="240" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">真正可套用：2 個</text>
<text x="360" y="280" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">4 種語法成立　→　補 from≠to 約束　→　剩 2 種有意義</text>
<image href="../assets/acro-5a10.png" x="630" y="282" width="46" height="30"/>
</svg>
<figcaption>↑ 一條 schema 帶三個空格；「可套用動作」就是把空格填進當前狀態的常數、且**前提整串成真**的每一種填法。前提 `At(p,from)` 把 `from` 卡死成飛機此刻的機場，於是 2×1×2＝4 種；其中 `from=to`（原地飛）效果自相矛盾，是退化動作，補上 `from≠to` 後只剩 **2 個**真正有意義的。<span class="en">One schema has three blanks; an "applicable action" is every way to fill the blanks with current-state constants so the whole precondition holds. `At(p,from)` pins `from` to the plane's current airport → 2×1×2 = 4; the two `from=to` fills are degenerate (self-contradictory effect), so a `from≠to` constraint leaves only 2 meaningful actions.</span></figcaption>
</figure>

**🦞 萌蝦家族真實演練——厲害小龍蝦的兩台攤車**（作者原創生活化示例，非官方題目內容）：

把「飛機/機場」換成「攤車/夜市」。現在狀態：攤車 `C₁` 在饒河夜市、`C₂` 在逢甲夜市，兩個都是合法夜市 `Market(饒河) ∧ Market(逢甲)`。動作 `移攤(c,from,to)`，前提 `At(c,from) ∧ Cart(c) ∧ Market(from) ∧ Market(to)`，效果 `＋At(c,to) −At(c,from)`。問：**現在能下哪些「移攤」指令**？

把空格填進當前世界——`c∈{C₁,C₂}`，`from` 被 `At(c,from)` 卡死成攤車現在那個夜市，`to` 任選：

| 填 c | from（被卡死） | to | 退化？ | 結果 |
|---|---|---|---|---|
| C₁ | 饒河 | 饒河 | ⚠️ 原地沒動 | 丟棄 |
| C₁ | 饒河 | 逢甲 | — | **✔ 移攤(C₁,饒河,逢甲)** |
| C₂ | 逢甲 | 饒河 | — | **✔ 移攤(C₂,逢甲,饒河)** |
| C₂ | 逢甲 | 逢甲 | ⚠️ 原地沒動 | 丟棄 |

**實感**：「現在能做哪些事」不是憑空想像，而是**機械地把 schema 空格對當前事實合一**——`At(c,from)` 這條前提自動幫你排掉「讓不在饒河的攤車從饒河出發」這種不可能；剩下的 `from=to`（饒河→饒河）雖然前提成真，但**效果把 `At(C₁,饒河)` 同時刪又加**、等於沒動，所以實務 schema 要補一條 `from≠to` 把它剔除。這正是 §11.1 互動裡「APPLICABLE ACTIONS」每一步在幕後做的事：**枚舉所有前提成真的具體代入，就是規劃器的「分支」**。

**練習 10.3（negative-effects）— 證明：只要前提與目標只含正文字（positive literals），把每個動作 schema 的「負效果（刪除清單）」丟掉，就得到一個鬆弛問題。**（這正是 h₂「忽略刪除清單」啟發式的依據。） 〔社群解 community；本卡解為作者推導〕

> 設鬆弛問題 R＝把原問題每個動作的刪除清單清空（動作只增不刪）。要證：**原問題的任何解也是 R 的解**（故 R 的最佳成本 ≤ 原問題，啟發式可採納）。<br>
> **① 單調性**：在 R 裡，流變量一旦為真就永遠為真（沒有東西會刪它）→ 真流變量集合只增不減。<br>
> **② 超集不變量（歸納）**：沿同一動作序列，令 `sᵢ`＝原問題第 i 步狀態、`s'ᵢ`＝R 第 i 步狀態。基底 `s'₀ = s₀`。歸納步：若 `s'ᵢ ⊇ sᵢ`，則下一個動作 a 在原問題可套用（前提是正文字、在 sᵢ 為真）→ 在 s'ᵢ 也為真（超集）→ **a 在 R 也可套用**；套用後 `s'ᵢ₊₁ = s'ᵢ ∪ add(a) ⊇ (sᵢ \ del(a)) ∪ add(a) = sᵢ₊₁`。故 `s'ᵢ₊₁ ⊇ sᵢ₊₁`。<br>
> **③ 目標保存**：目標是正文字，在原問題終狀態 `s_n` 為真 → 因 `s'_n ⊇ s_n` → 在 R 終狀態也為真。<br>
> 所以原解在 R 裡**仍達標**，且 R 不會更難 → **h₂ = R 的最佳解成本 ≤ h***，**可採納**。<br>
> 教學點：這題是全章「鬆弛換免費啟發式」的**形式骨架**。關鍵前提是「前提/目標只含正文字」——否則刪除某流變量可能是**達成某個負目標**所必需，丟掉刪除清單就不再是鬆弛。這也說明為什麼現代規劃器偏好正文字編碼。

**🗣️ 白話說**：每個動作 schema 有兩欄效果——「會讓什麼變真（增）」和「會讓什麼變假（刪）」。把**刪那一欄整個劃掉**，動作就變成**只增不減**：做過的事留下的真，永遠不會再變回假。這個「好人國」版本叫**鬆弛問題 R**。為什麼用它估距離永遠不高估（＝可採納）？三句話:①**只增不減** → 真事實只會越積越多（單調）。②所以你在真實世界走的**每一步**,在 R 裡前提**只會更容易成真**、照樣走得通,而且 R 的狀態**永遠把真實狀態整個包住**（超集）。③目標都是「要某事成真」(正文字),真實世界終點做到了,被包住的 R 終點當然也做到了。結論:**真實的解在 R 裡照樣有效,R 不會更難 → 用 R 的最短步數當估計 ≤ 真實步數 → 可採納**。這就是 h₂「忽略刪除清單」啟發式**免費**的來源。🔴 命門:目標**只能是正文字**——若目標是「讓某事變假」,刪除反而是達標**必需**,劃掉刪欄就不是鬆弛了。

| | 原問題（真實世界） | 鬆弛 R（忽略刪除） |
|---|---|---|
| 動作效果 | 增 ＋ **刪** | 只留 **增**（刪欄清空） |
| 真事實集合 | 會增也會減（wiggle） | **只增不減**（單調階梯） |
| 狀態包含關係 | `sᵢ` | `s'ᵢ ⊇ sᵢ`（**永遠包住真實**） |
| 到目標步數 | h*（真實） | ≤ h*（**不高估 → 可採納**） |
| 代價 | 照實算 | 免費得到一個領域無關啟發式 |

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 300" width="100%" role="img" aria-label="真實世界真事實集合會增也會減(上下起伏),鬆弛R只增不減(單調上升階梯),而且R的集合永遠把真實集合整個包住(超集),所以R到目標的步數不會多於真實,當啟發式不高估、可採納。">
<rect x="0" y="0" width="720" height="300" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">劃掉「刪」欄 → 真事實只增不減 → 永遠包住真實 → 估距不高估</text>
<!-- axes -->
<line x1="60" y1="250" x2="680" y2="250" stroke="#5B6480" stroke-width="1.5"/>
<line x1="60" y1="60" x2="60" y2="250" stroke="#5B6480" stroke-width="1.5"/>
<text x="42" y="150" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11" transform="rotate(-90 42 150)">已成真的事實數</text>
<text x="370" y="272" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">動作步 →</text>
<!-- relaxed monotone staircase (green, on top / outer) -->
<polyline points="60,230 170,230 170,190 300,190 300,150 430,150 430,110 560,110 560,80 680,80" fill="none" stroke="#34C759" stroke-width="3"/>
<text x="600" y="72" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">鬆弛 R：只增不減</text>
<!-- real world wiggle (amber, inner / below) -->
<polyline points="60,230 170,210 170,210 300,225 300,185 430,200 430,165 560,175 560,135 680,140" fill="none" stroke="#F2C14E" stroke-width="2.5" stroke-dasharray="5 4"/>
<text x="560" y="165" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">真實：會增也會減</text>
<!-- superset shading hint -->
<text x="360" y="244" text-anchor="middle" fill="#8FD3F4" font-family="Helvetica,Arial,sans-serif" font-size="10.5">綠線永遠在琥珀線上方 ＝ R 的真事實集合永遠 ⊇ 真實（超集不變量）</text>
<image href="../assets/acro-5a10.png" x="630" y="248" width="44" height="30"/>
</svg>
<figcaption>↑ 琥珀虛線是<strong>真實世界</strong>的真事實數：會增也會減（動作有刪除效果）。綠線是<strong>鬆弛 R</strong>：劃掉刪除後只增不減，成單調階梯，且**永遠在真實之上**——這就是證明裡的「超集不變量」`s'ᵢ ⊇ sᵢ`。被包住 ⇒ R 到目標不會比真實更費步 ⇒ 拿 R 的步數當啟發式**不高估、可採納**。<span class="en">Amber dashed = the real world's true-fact count, which rises and falls (actions delete). Green = the relaxed R: drop deletes and it only ever grows, a monotone staircase that always sits above the real one — the proof's superset invariant `s'ᵢ ⊇ sᵢ`. Being a superset ⇒ R reaches the goal in no more steps ⇒ R's step count is an admissible (never-overestimating) heuristic.</span></figcaption>
</figure>

**🦞 萌蝦家族真實演練——鬆弛世界裡的「分身小龍蝦」**（作者原創生活化示例，非官方題目內容）：

沿用 10.0 出門開攤的世界。真實動作 `出門到攤位` 的效果是 `＋在攤位 −在家`——**出了門就不在家了**。於是真實世界有順序包袱：`拿鑰匙` 前提要 `在家`，而 `出門` 會刪掉 `在家`，所以**非得先拿鑰匙再出門**，排錯就卡住。

現在做**鬆弛**：把每個動作的「刪」欄劃掉。`出門到攤位` 只剩 `＋在攤位`——**不再刪 `在家`**。結果鬆弛世界冒出一隻**「分身小龍蝦」：同時在家又在攤位**。物理上荒謬，但這正是鬆弛的用意——

| 動作 | 真實效果 | 鬆弛 R 效果（刪欄清空） |
|---|---|---|
| 拿鑰匙 | ＋有鑰匙 | ＋有鑰匙 |
| 開門 | ＋門開　−門鎖著 | ＋門開 |
| 出門到攤位 | ＋在攤位　**−在家** | ＋在攤位（**在家留著**） |
| 開張 | ＋攤位開了 | ＋攤位開了 |

**紅利**:①鬆弛後**沒有任何東西會變回假** → 再也不用煩惱「出門會把在家刪掉」這種順序互卡,隨便排都能把目標事實一個個**湊滿**;②於是「**還差幾個目標事實沒成真**」直接就是一個**能用又不高估**的估計（因為真實世界只會更麻煩、不會更省步)——這就是 h₂ 免費啟發式。🔴 **命門同樣在正文字**:若小龍蝦的目標是「**別讓鍋子還開著火**」(＝要 `¬開火` 這種負目標),那「關火」這個**刪除動作**反而是達標必需,這時劃掉刪欄,分身小龍蝦的爐子永遠關不掉,鬆弛就不成立了。所以現代規劃器**偏好把世界編成正文字**,好讓這招一直管用。

**練習 10.8（Sussman 異常）— 寫出積木世界 Sussman 異常的問題定義並求解；「非交錯（noninterleaved）」規劃器能解嗎？為什麼？** 〔✅ 官方作者解 authorsanswer〕

<figure class="lesson-hero" style="margin:12px 0">
<div id="pg113sus-box" style="background:#101a38;border:2px solid #F2C14E;border-radius:14px;padding:16px 18px">
<div style="color:#F2C14E;font-family:Helvetica,Arial,sans-serif;font-size:12px;font-weight:700;margin-bottom:6px">🔮 先猜一猜（看答案前，憑直覺）</div>
<div id="pg113sus-q" style="color:#F5F7FC;font-family:Helvetica,Arial,sans-serif;font-size:14px;line-height:1.6"></div>
<div id="pg113sus-opts" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px"></div>
<div id="pg113sus-exp" style="margin-top:10px;font-family:Helvetica,Arial,sans-serif;font-size:12.5px;line-height:1.6;color:#C8D0E8"></div>
</div>
<figcaption>↑ 先押直覺，再看正解——Sussman 異常的「分開做會卡死」很反直覺，先猜會讓它印象更深。<span class="en">Guess first, then see the answer — "doing subgoals separately deadlocks" is counterintuitive, so committing to a hunch makes it stick.</span></figcaption>
</figure>

<script>
(function(){
  var Q="目標有兩半 <code>On(A,B)</code> 和 <code>On(B,C)</code>。如果「先整段做完一半、再做另一半」（不准穿插），解得開嗎？";
  var OPT=["可以，做完一個再做另一個就好","只有先做 On(B,C) 那個順序可以","兩種順序都會卡死，非交錯解不開","看初始擺法，有時可以"];
  var ANS=2;
  var EXP="【先記住你的直覺】正解 <strong style='color:#34C759'>C：兩種順序都卡死</strong>。先做 On(A,B) → A 壓住 B，回頭清不出 B 給 C；先做 On(B,C) → C 夾在 B 下又黏 A，回頭清不出 A。這就是 <strong>Sussman 異常</strong>，非交錯規劃器的墳墓。<strong>往下看正解怎麼『交錯』三步解開。</strong>";
  var qEl=document.getElementById("pg113sus-q"), oEl=document.getElementById("pg113sus-opts"), eEl=document.getElementById("pg113sus-exp");
  qEl.innerHTML=Q; var done=false;
  OPT.forEach(function(txt,idx){
    var b=document.createElement("button");
    b.type="button"; b.innerHTML=String.fromCharCode(65+idx)+". "+txt;
    b.style.cssText="padding:8px 12px;border:2px solid #2A3357;border-radius:18px;background:#141A33;color:#F5F7FC;font-weight:700;cursor:pointer;font-family:Helvetica,Arial,sans-serif;font-size:12.5px";
    b.onclick=function(){
      if(done)return; done=true; var ok=(idx===ANS);
      b.style.background=ok?"#34C759":"#E74238"; b.style.color=ok?"#0F1535":"#FFFFFF";
      if(!ok){oEl.children[ANS].style.background="#34C759"; oEl.children[ANS].style.color="#0F1535";}
      eEl.innerHTML=EXP;
    };
    oEl.appendChild(b);
  });
})();
</script>

> **問題**：初始 `On(C,A) ∧ On(A,Table) ∧ On(B,Table) ∧ Clear(C) ∧ Clear(B)`；目標 `On(A,B) ∧ On(B,C)`。<br>
> **正確（交錯）解**（3 步）：<br>
> &nbsp;&nbsp;1. `MoveToTable(C,A)` — 把 C 從 A 移到桌上 → `Clear(A)`。<br>
> &nbsp;&nbsp;2. `Move(B,Table,C)` — 把 B 疊到 C 上 → `On(B,C)`。<br>
> &nbsp;&nbsp;3. `Move(A,Table,B)` — 把 A 疊到 B 上 → `On(A,B)`。達標。<br>
> **非交錯規劃器能解嗎？不能。** 非交錯＝給兩個子目標 G₁、G₂，只能「先做完 G₁ 的整段計畫、再接 G₂」（或反過來），不准穿插。<br>
> • **先全做 On(A,B)**：清 A（移 C）、把 A 疊到 B → `On(A,B)`。現在要做 `On(B,C)`：需 B 乾淨，但 A 正壓在 B 上 → 必須先把 A 移開（**推翻了 G₁**）。串接失敗。<br>
> • **先全做 On(B,C)**：把 B 疊到 C → `On(B,C)`。現在要做 `On(A,B)`：需 A 乾淨，但 C 壓在 A 上（初始 `On(C,A)`），而 C 又被 B 壓著（`On(B,C)`）→ 無法移 C → 無法清 A → 除非推翻 `On(B,C)`。串接失敗。<br>
> 兩種次序都失敗 → 這就是「異常」。**根因：兩個子目標不獨立**——「清 A」這步邏輯上屬於 On(A,B) 子目標，卻**必須在 On(B,C) 完成之前**做；唯有**交錯**兩個子目標的步驟才解得開。<br>
> 教學點：Sussman 異常是「規劃 ≠ 分別解子目標再串接」的經典反例，也是 1970 年代非交錯規劃器的墳墓。它正面呼應我在「為什麼重要」講的：**壞的分解會讓你不完備**；好的規劃器必須容許子目標交錯——這也是 HTN 精煉與現代 agent 任務分解都得小心處理子任務相依的原因。

**🗣️ 白話說**：目標有兩半——`On(A,B)`（A 疊 B）和 `On(B,C)`（B 疊 C）。直覺以為「一個一個做完再接起來」就好,但這兩半**搶同一塊積木的身體**:B 既要當 A 的底座、又要當 C 的帽子。**任何一種「先整段做完一個、再做另一個」的排法都會卡死**——先做好 `On(A,B)`,A 就壓在 B 頭上,回頭要 `On(B,C)` 得先把 A 搬走(推翻剛做的);先做好 `On(B,C)`,C 被 B 壓住、C 又壓在 A 上,回頭要 `On(A,B)` 根本挪不動 C 來清 A。**唯一出路是把兩半的步驟「交錯」**:清 A → 先上 `On(B,C)` → 再上 `On(A,B)`。這就是 **Sussman 異常**,跟前面萌蝦「**出門會刪掉在家,所以得先拿鑰匙再出門**」是同一個病:**子目標不獨立,誰先誰後有講究**。

| 非交錯排法 | 做完第一半後的桌面 | 第二半為何卡死 |
|---|---|---|
| 先做完 `On(A,B)` | A 疊在 B 上（B 被壓） | `On(B,C)` 要 B 乾淨 → 得搬走 A → **推翻 G₁** |
| 先做完 `On(B,C)` | B 疊在 C 上、C 原本壓在 A 上 | `On(A,B)` 要 A 乾淨 → 得搬 C，但 C 上有 B、下黏 A → **動不了 → 除非推翻 G₂** |
| ✅ **交錯**（正解） | 清 A → `On(B,C)` → `On(A,B)` | 穿插兩半的步驟 → 3 步達標 |

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 340" width="100%" role="img" aria-label="Sussman 異常:初始 C 疊在 A 上、B 在桌上;目標塔 A 疊 B、B 疊 C。非交錯先做 On(A,B) 會讓 B 被 A 壓住、做不了 On(B,C);先做 On(B,C) 會讓 C 卡在 B 下、清不了 A。正解要交錯:先把 C 移到桌上清出 A,再 On(B,C),最後 On(A,B)。">
<rect x="0" y="0" width="720" height="340" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">Sussman 異常：兩個子目標搶同一塊 B，分開做必卡</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700" text-anchor="middle">
<!-- initial -->
<text x="110" y="58" fill="#C8D0E8">初始</text>
<rect x="74" y="150" width="72" height="34" rx="4" fill="#5BC0EB"/><text x="110" y="173" fill="#0F1535">A</text>
<rect x="74" y="114" width="72" height="34" rx="4" fill="#F2C14E"/><text x="110" y="137" fill="#0F1535">C</text>
<rect x="158" y="150" width="72" height="34" rx="4" fill="#E07A5F"/><text x="194" y="173" fill="#0F1535">B</text>
<line x1="60" y1="186" x2="244" y2="186" stroke="#5B6480" stroke-width="2"/>
<!-- goal -->
<text x="360" y="58" fill="#80E0A0">目標塔</text>
<rect x="324" y="150" width="72" height="34" rx="4" fill="#F2C14E"/><text x="360" y="173" fill="#0F1535">C</text>
<rect x="324" y="114" width="72" height="34" rx="4" fill="#E07A5F"/><text x="360" y="137" fill="#0F1535">B</text>
<rect x="324" y="78" width="72" height="34" rx="4" fill="#5BC0EB"/><text x="360" y="101" fill="#0F1535">A</text>
<line x1="310" y1="186" x2="410" y2="186" stroke="#5B6480" stroke-width="2"/>
<!-- interleaved solution -->
<text x="575" y="58" fill="#80E0A0">交錯正解（3 步）</text>
</g>
<g font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700" fill="#C8D0E8">
<text x="460" y="96">① MoveToTable(C,A)　清出 A</text>
<text x="460" y="120">② Move(B,Table,C)　達成 On(B,C)</text>
<text x="460" y="144">③ Move(A,Table,B)　達成 On(A,B)</text>
</g>
<!-- deadlock banners -->
<rect x="60" y="214" width="600" height="40" rx="8" fill="#3A1A1A" stroke="#E74238" stroke-width="1.5"/>
<text x="360" y="239" text-anchor="middle" fill="#F4A6A0" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">先做完 On(A,B)：A 壓住 B → 要 On(B,C) 得搬開 A → 推翻剛做的 ✗</text>
<rect x="60" y="262" width="600" height="40" rx="8" fill="#3A1A1A" stroke="#E74238" stroke-width="1.5"/>
<text x="360" y="287" text-anchor="middle" fill="#F4A6A0" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">先做完 On(B,C)：C 卡在 B 下、黏在 A 上 → 清不了 A → 推翻剛做的 ✗</text>
<text x="360" y="324" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="12.5" font-weight="700">兩種「分開做」都死 → 必須交錯子目標的步驟</text>
<image href="../assets/acro-5a10.png" x="628" y="300" width="46" height="30"/>
</svg>
<figcaption>↑ 初始 `C` 壓在 `A` 上、`B` 在桌上；目標要疊成 `A`/`B`/`C` 塔。<strong>先做完任一半子目標都會把另一半鎖死</strong>（紅條）：`On(A,B)` 先做 → A 壓 B，回頭清不出 B 給 C；`On(B,C)` 先做 → C 夾在 B 下又黏 A，回頭清不出 A。只有把兩半的步驟<strong>交錯</strong>（先 `MoveToTable(C,A)` 清 A → `On(B,C)` → `On(A,B)`）才 3 步達標。<span class="en">Initial: `C` on `A`, `B` on the table; goal: the tower `A`/`B`/`C`. Finishing either subgoal in full locks the other (red bars): do `On(A,B)` first and A pins B, so you can't clear B for C; do `On(B,C)` first and C is wedged under B and glued to A, so you can't clear A. Only interleaving the two subgoals' steps (`MoveToTable(C,A)` to clear A → `On(B,C)` → `On(A,B)`) solves it in 3.</span></figcaption>
</figure>

**🦞 萌蝦家族真實演練——厲害小龍蝦疊窩塔**（作者原創生活化示例，非官方題目內容）：

小龍蝦撿了三顆殼 `A`、`B`、`C` 要疊成窩塔。現在桌面：殼 `C` 正壓在殼 `A` 上、殼 `B` 單獨放著。牠許了**兩個願望**：`On(A,B)`（A 疊 B）＋ `On(B,C)`（B 疊 C）。

小龍蝦天真地想「一個願望做完再做下一個」——結果**兩種順序都撞牆**，跟牠早上「出門會把『在家』刪掉、所以得先拿鑰匙」是**同一種互卡**：

- **先圓 `On(A,B)`**：把 A 疊上 B。糟了——現在要 `On(B,C)` 得讓 B 頭頂乾淨，可 A 正坐在 B 頭上 → 只好把剛疊的 A 搬下來（**白做**）。
- **先圓 `On(B,C)`**：把 B 疊上 C。糟了——現在要 `On(A,B)` 得清出 A，可 A 上壓著 C、C 上又壓著 B → C 動不了 → A 清不出（**死局**）。

**頓悟**：兩個願望**共用 B 這塊身體**，不是各做各的。正解是**交錯**：① 先把 `C` 從 `A` 搬到桌上（清出 A，這步邏輯上屬於 `On(A,B)`，卻得**最先**做）→ ② `On(B,C)` → ③ `On(A,B)`。**教學實感**：壞的分解（硬把子目標切開順做）讓你**不完備**——明明有解卻找不到；好的規劃器必須**允許子目標的步驟穿插**。這正是 HTN 任務精煉、和現代 agent「把大任務拆小任務」時,**非得小心子任務相依**的同一課——拆錯順序,agent 也會像非交錯規劃器一樣,在有解的問題上卡死。

<figure class="lesson-hero" style="margin:12px 0">
<div style="background:#13240f;border:2px solid #34C759;border-radius:14px;padding:16px 18px">
<div style="color:#80E0A0;font-family:Helvetica,Arial,sans-serif;font-size:12px;font-weight:700;margin-bottom:6px">🐚 教回小龍蝦（用自己的話講一遍，學得最牢）</div>
<div style="color:#F5F7FC;font-family:Helvetica,Arial,sans-serif;font-size:13.5px;line-height:1.65">小龍蝦還是不懂：「為什麼不能把兩個願望分開、一個一個做完？」<strong>用一兩句話教牠</strong>——寫在框框，寫完按「看 5A10 怎麼說」對照。</div>
<textarea id="tb113-in" rows="3" placeholder="（用你自己的話解釋：為什麼子目標不能分開順做…）" style="width:100%;box-sizing:border-box;margin-top:10px;background:#0b1626;border:1px solid #2A3357;border-radius:8px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif;font-size:13px;padding:8px;line-height:1.5"></textarea>
<button id="tb113-btn" type="button" style="margin-top:8px;padding:8px 14px;border:none;border-radius:8px;background:#34C759;color:#0F1535;font-weight:700;cursor:pointer;font-family:Helvetica,Arial,sans-serif;font-size:13px">看 5A10 怎麼說</button>
<div id="tb113-model" style="margin-top:10px;font-family:Helvetica,Arial,sans-serif;font-size:13px;line-height:1.65;color:#C8D0E8;display:none"></div>
</div>
<figcaption>↑ <strong>教回（teach-back）</strong>：能把「子目標相依」講給別人聽，才算真懂。寫出來會逼你抓出沒想通的地方。<span class="en">Teaching "subgoal dependence" back to someone is the real test — writing it out surfaces the gaps. Learning-by-teaching.</span></figcaption>
</figure>

<script>
(function(){
  var M="<strong style='color:#80E0A0'>5A10 的版本：</strong>「因為兩個子目標<strong>共用同一塊積木</strong>——B 既要當 A 的底座、又要當 C 的帽子。分開做，先完成的那一半會把另一半需要的位置<strong>占住或壓死</strong>，逼你拆掉重來。所以步驟必須<strong>交錯</strong>：清 A → On(B,C) → On(A,B)。一句話：子目標不獨立時，『先做完一個再做下一個』會卡死。」<br><span style='color:#8892b0'>對照你寫的：有講到「子目標共用／互相擋／要交錯」就抓到重點了。</span>";
  var btn=document.getElementById("tb113-btn"), mdl=document.getElementById("tb113-model");
  btn.onclick=function(){ mdl.innerHTML=M; mdl.style.display="block"; btn.style.display="none"; };
})();
</script>

**練習 10.11（graphplan-proof）— 證明規劃圖的兩個性質：(1) 沒出現在圖最終（穩定）層的文字，不可能被達成；(2) 序列圖（serial graph）裡一個文字的 level cost，不大於達成它的最佳計畫的實際成本。** 〔社群解 community；本卡解為作者推導〕

> **(1) 不在最終層 ⇒ 不可達**：規劃圖是**樂觀的鬆弛**——它記錄「到第 k 層為止*可能*被達成」的所有文字（忽略了部分刪除與跨步互斥交互），所以第 k 層文字集合是「長度 k 真計畫可達成文字」的**超集**。圖 level off 後，文字集不再增長＝可達文字的上限。某文字若連這個最終層都沒出現 → 任何長度的真計畫都達不成它。∎<br>
> **(2) level cost ≤ 真實最佳成本**：level cost ＝文字首次出現的層數。因為圖是樂觀近似，一個文字在圖裡「冒出來」的時間**不會晚於**它在真實世界被達成的時間（真計畫的每一步都對應圖裡一層的推進，但圖還額外允許被鬆弛掉的平行性）→ 故 level cost ≤ 真實達成所需步數。序列圖每層只准一個動作、層數＝動作數，所以 level cost 是**可採納的下界**。∎<br>
> 教學點：規劃圖是「鬆弛換啟發式」的另一個化身——把問題攤成分層結構後，**level cost 這個下界自動浮現**，不必手刻。這正是 §10.3 GRAPHPLAN 與 max-level／set-level 啟發式的根；也呼應前面 h₂（忽略刪除清單）：兩者都用「樂觀鬆弛的解永遠不比原問題難」換到可採納性。

**🗣️ 白話說**：規劃圖把問題**一層一層攤開**:第 0 層＝初始有的文字,第 1 層＝「做一步之內**樂觀估計**可能冒出來的所有文字」,第 2 層＝兩步內…依此類推（它**故意忽略**某些互斥與刪除,所以是**寬鬆的高估**——只會把「可能達成」算多、不會算少）。一個文字**第一次冒出來的層數**就叫它的 **level cost**。兩個性質白話講:**(1) 連最後那個「不再長大」的穩定層都沒出現的文字 → 真的做不到**（因為圖是「可能達成」的**上限**,上限都沒有了,真計畫更不可能）;**(2) 一個文字的 level cost ≤ 真實要幾步**（因為圖樂觀,文字在圖裡**只會更早冒出**,不會更晚;序列圖一層一動作,層數就是步數）→ 所以 level cost 是個**不會高估的下界 → 可採納**。跟 10.3 的 h₂ 是**同一招**:都靠「樂觀鬆弛的解永遠不比真實難」白拿可採納性。

| | 真實世界 | 規劃圖（樂觀鬆弛） |
|---|---|---|
| 記什麼 | 真計畫真能達成的文字 | 「到第 k 層**可能**達成」的文字（忽略部分互斥/刪除） |
| 大小關係 | 真可達集合 | **超集**（⊇ 真可達，是上限） |
| 穩定層沒出現 | — | ⇒ **任何長度真計畫都達不成** |
| level cost（首次出現層） | 真實步數 h* | **≤ h***（冒出只會更早 → 可採納下界） |

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 300" width="100%" role="img" aria-label="規劃圖分層:S0 初始文字,每層樂觀加入可能達成的新文字,集合單調變大直到 level off 穩定層。文字首次出現的層數=level cost,因為圖樂觀所以 level cost 不晚於真實達成步數,是可採納下界;連穩定層都沒有的文字真計畫達不成。">
<rect x="0" y="0" width="720" height="300" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">規劃圖：樂觀分層 → level cost 這個下界自動浮現</text>
<!-- levels -->
<g font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700" text-anchor="middle">
<rect x="40" y="70" width="120" height="150" rx="8" fill="#141A33" stroke="#5B6480"/><text x="100" y="60" fill="#C8D0E8">S₀</text>
<rect x="200" y="70" width="120" height="150" rx="8" fill="#141A33" stroke="#5B6480"/><text x="260" y="60" fill="#C8D0E8">S₁</text>
<rect x="360" y="70" width="120" height="150" rx="8" fill="#141A33" stroke="#5B6480"/><text x="420" y="60" fill="#C8D0E8">S₂</text>
<rect x="520" y="70" width="160" height="150" rx="8" fill="#16351F" stroke="#34C759" stroke-width="2"/><text x="600" y="60" fill="#80E0A0">S₃ ＝ S₄（level off 穩定）</text>
</g>
<!-- literals appearing -->
<g font-family="Helvetica,Arial,sans-serif" font-size="11" text-anchor="middle">
<text x="100" y="100" fill="#8FD3F4">p</text><text x="100" y="122" fill="#8FD3F4">q</text>
<text x="260" y="100" fill="#8FD3F4">p</text><text x="260" y="122" fill="#8FD3F4">q</text><text x="260" y="148" fill="#FFD166" font-weight="700">r ← 首現</text>
<text x="420" y="100" fill="#8FD3F4">p</text><text x="420" y="122" fill="#8FD3F4">q</text><text x="420" y="148" fill="#8FD3F4">r</text><text x="420" y="174" fill="#FFD166" font-weight="700">g ← 首現</text>
<text x="600" y="100" fill="#8FD3F4">p</text><text x="600" y="122" fill="#8FD3F4">q</text><text x="600" y="148" fill="#8FD3F4">r</text><text x="600" y="174" fill="#8FD3F4">g</text><text x="600" y="200" fill="#F4A6A0" font-weight="700">z 不在 → 永不可達</text>
</g>
<text x="360" y="244" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="11.5" font-weight="700">r 的 level cost＝1、g 的 level cost＝2（首次出現層）≤ 真實步數</text>
<text x="360" y="268" text-anchor="middle" fill="#8FD3F4" font-family="Helvetica,Arial,sans-serif" font-size="11">集合單調變大（樂觀超集）→ 穩定層＝可達上限；不在其中的 z，任何真計畫都達不成</text>
<image href="../assets/acro-5a10.png" x="44" y="232" width="44" height="30"/>
</svg>
<figcaption>↑ 規劃圖逐層樂觀擴張：文字只進不出，單調長到<strong>穩定層</strong>（S₃＝S₄）為止。一個文字<strong>首次出現的層數</strong>就是它的 <strong>level cost</strong>（r＝1、g＝2）；因為圖是樂觀超集，文字在圖裡冒出**不會晚於**真實達成，故 level cost <strong>≤ 真實步數，是可採納下界</strong>。反過來，連穩定層都沒出現的 `z`，<strong>任何長度的真計畫都達不成</strong>。<span class="en">The planning graph expands optimistically layer by layer: literals only enter, never leave, growing monotonically to the <strong>leveled-off layer</strong> (S₃=S₄). A literal's <strong>first-appearance level</strong> is its <strong>level cost</strong> (r=1, g=2); since the graph is an optimistic superset, a literal surfaces no later than it is truly achievable, so level cost <strong>≤ the real step count — an admissible lower bound</strong>. Conversely, a literal like `z` absent even from the leveled-off layer is achievable by no plan of any length.</span></figcaption>
</figure>

**🦞 萌蝦家族真實演練——小龍蝦的「還差幾步」估價表**（作者原創生活化示例，非官方題目內容）：

小龍蝦規劃「開攤」時想快速估「離目標還差幾步」,但**不想真的把每條路都走一遍**（太貴）。牠改用**樂觀分層表**:第 0 層寫下現在手上有的事實,每往下一層就問「**再做一步,樂觀看還可能多出哪些事實**」——而且**假裝動作之間不會互相擋**（故意寬鬆）。於是:

- 目標事實 `攤位開了` **第一次出現在第 3 層** → 牠的 level cost＝3 → 小龍蝦知道「**至少要 3 步**,絕不會更少」。因為這張表是樂觀高估的,真實只會**一樣多或更多步**,所以「3」拿來當估價**永遠不高估**——正是 A* 想要的可採納啟發式。
- 反過來,若某個事實（例如 `攤位在月球開張`）**連表長到不再變大都沒冒出來** → 小龍蝦立刻斷定「**這願望根本達不成**」,省下白找的力氣。

**實感**:level cost 這個下界**不必小龍蝦手刻**,只要把問題攤成分層圖,它**自動浮現**——這就是 GRAPHPLAN 和 max-level／set-level 啟發式的根,和 10.3 的 h₂ 是同一招:**樂觀鬆弛的解永遠不比真實難,於是白拿到可採納性**。

::: en
Questions from the open-source **aimacode/aima-exercises (MIT)** Ch10 Classical Planning (= 3rd-ed Ch10 / 4th-ed Ch11). **Provenance (checked 2026-12-28):** 10.0, 10.1, 10.8 **have official author solutions (authorsanswer)** and this card's answers were checked against them and **match**; 10.3 and 10.11 have **only community answers (no official)**, so those are the author's own derivations from AIMA §10–11 (labelled as such). **10.0 (problem solving vs planning):** *Similar* — both search for an action sequence from initial state to goal, both suffer from state-space size and branching, both admit heuristic search. *Different (the key is representation)* — states: atomic/black-box vs *factored* (sets of fluents); actions/goals: black-box successor + goal-test vs *readable schemas* (precond/add/delete) + *explicit goal description*; heuristics: *hand-tuned per problem* vs *auto-derived from relaxation* (ignore-preconditions / ignore-delete); search direction: an explicit goal lets planning run *backward regression* over goal-relevant actions and detect *subgoal interaction*. Lesson: planning = problem solving + *factoring states and actions*; that step doesn't change the "find an action sequence" essence but hands *structure* to the solver, unlocking heuristics, backward search, and subgoal analysis — which is why planning earns its own chapter. **10.1 (airport):** `Fly(p,from,to)` has precondition `At(p,from) ∧ Plane(p) ∧ Airport(from) ∧ Airport(to)`. Unifying with the state: `p∈{P₁,P₂}`, `from` = p's current airport, `to` = any airport → **Fly(P₁,JFK,JFK), Fly(P₁,JFK,SFO), Fly(P₂,SFO,JFK), Fly(P₂,SFO,SFO)** — 4 syntactically applicable. But `Fly(P₁,JFK,JFK)` and `Fly(P₂,SFO,SFO)` (from=to) are *degenerate* — the effect `¬At(p,from) ∧ At(p,to)` is self-contradictory. So if the schema lacks `from≠to`, there are 4 formally but **only 2 meaningful**: `Fly(P₁,JFK,SFO)`, `Fly(P₂,SFO,JFK)`. Lesson: "applicable actions" = all concrete substitutions whose preconditions unify with the current state — exactly what §11.1's "APPLICABLE ACTIONS" list computes; and schemas often need a `from≠to` inequality to exclude degenerate actions. **10.3 (negative effects → relaxed, the basis of h₂ ignore-delete-lists):** let R empty every action's delete list (add-only). Claim: any solution to the original also solves R (so R's optimal cost ≤ original → admissible). *(1) Monotonicity:* in R a fluent once true stays true. *(2) Superset invariant (induction):* with `sᵢ` the original state and `s'ᵢ` the R state after step i, base `s'₀=s₀`; if `s'ᵢ ⊇ sᵢ`, the next action a is applicable in the original (positive preconditions true in sᵢ) → true in the superset `s'ᵢ` → applicable in R, and `s'ᵢ₊₁ = s'ᵢ ∪ add(a) ⊇ (sᵢ∖del(a)) ∪ add(a) = sᵢ₊₁`. *(3) Goal preservation:* the goal is positive literals, true in `s_n` → true in `s'_n ⊇ s_n`. Hence the original solution still reaches the goal in R and R is no harder → **h₂ ≤ h\***, admissible. Lesson: this is the formal skeleton of "relaxation for free heuristics." The *positive-literals* premise is essential — otherwise deleting a fluent may be *required* to achieve a negative goal, and dropping delete lists is no longer a relaxation; this is why modern planners prefer positive-literal encodings. **10.8 (Sussman anomaly):** *Problem:* initial `On(C,A) ∧ On(A,Table) ∧ On(B,Table) ∧ Clear(C) ∧ Clear(B)`; goal `On(A,B) ∧ On(B,C)`. *Correct interleaved solution (3 steps):* MoveToTable(C,A) → Clear(A); Move(B,Table,C) → On(B,C); Move(A,Table,B) → On(A,B). *Can a noninterleaved planner solve it? No.* Noninterleaved = do all of G₁ then all of G₂ (or vice versa), no interleaving. If On(A,B) first, then On(B,C) needs B clear but A is on B → must undo G₁. If On(B,C) first, then On(A,B) needs A clear but C (on A) is pinned under B → can't move C → can't clear A without undoing On(B,C). Both orders fail — the "anomaly." *Root cause: the subgoals aren't independent* — "clear A" logically belongs to the On(A,B) subgoal yet must happen *before* On(B,C) completes; only *interleaving* the subgoals' steps solves it. Lesson: the Sussman anomaly is the classic counterexample to "planning = solve subgoals separately then concatenate," and the graveyard of 1970s noninterleaved planners. It directly echoes the "why it matters" point: *bad decomposition makes you incomplete*; a good planner must allow subgoal interleaving — the same reason HTN refinement and modern agent task-decomposition must handle sub-task dependencies carefully. **10.11 (graphplan-proof):** (1) *Not in the final (leveled-off) layer ⇒ unachievable*: a planning graph is an *optimistic relaxation* — it records every literal that *could possibly* be achieved by level k (ignoring some deletes and cross-step mutex interactions), so level-k literals are a *superset* of those a real length-k plan can achieve; once leveled off the set is the maximum, and a literal absent even there is achievable by no plan. ∎ (2) *level cost ≤ true optimal cost*: level cost = the literal's first-appearance level; since the graph is optimistic, a literal cannot "appear" later in the graph than it is truly achievable → level cost ≤ real steps needed; in a serial graph (one action per level) level count = action count, so level cost is an *admissible* lower bound. ∎ Lesson: the planning graph is another incarnation of "relaxation for free heuristics" — unrolling into layers makes the level-cost lower bound surface automatically (the root of GRAPHPLAN and the max-level/set-level heuristics), echoing h₂ (ignore-delete): both buy admissibility from "an optimistic relaxation is never harder than the original."
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）Ch10 Classical Planning：10.0（repo ex_2，**官方作者解 authorsanswer**）/ 10.1 strips-airport（ex_3，**官方解**）/ 10.3 negative-effects（ex_7，社群解）/ 10.8 sussman-anomaly（ex_8，**官方解**）/ 10.11 graphplan-proof（ex_11，社群解）（2026-12-09、2026-12-27 取得，2026-12-28 核對官方解狀態）。**10.0／10.1／10.8 本卡解已比對官方 authorsanswer、與官方一致**；10.3／10.11 題庫無官方解，本卡解為作者依 AIMA §10–11 概念推導。Questions © aima-exercises (MIT); 10.0/10.1/10.8 match official authorsanswer, the rest are author-derived (community only in the bank).
:::

## 🔬 深構：怎麼選規劃方法 + 萌蝦開攤真實演練 · Deep Dive

> Ch11 是全書從「**表示與推論知識**」轉向「**用知識行動**」的關鍵章，也是從古典 STRIPS 規劃一路到今天 LLM agent「規劃—執行」迴圈的直接源頭。它給一個反覆有用的判準：**規劃難不難，取決於你暴露了多少結構、以及你的分解有多好。** 這一節把「拿到問題後該選哪種規劃器」講成可操作的三問，再用萌蝦開攤走一遍，最後附白話題解。以下論述、流程圖、例子與題目**全為作者原創**，只借 R&N §11 的標準演算法。

### A. 選規劃方法（PREP 論述結構）

**Point（論點）**：拿到一個要「自動想出一串動作」的問題，先問三件事——**①狀態能因子化成流變量嗎？②目標是明確描述還是黑盒？③我有沒有領域分解知識可編碼？** 答案直接選出方法。

**Reason（理由）**：各法買到的東西不同、代價也不同。

| 方法 | 買到什麼 | 代價 | 什麼時候用 |
|---|---|---|---|
| **前向搜尋**（progression） | 簡單直覺、有好啟發式可用 | 可能探索大量無關狀態 | 有乾淨 schema、鬆弛啟發式夠力時 |
| **後向／回歸**（regression） | 聚焦目標相關、剪掉無關動作 | 目標描述可能膨脹、啟發式較難算 | 目標明確、無關動作很多時 |
| **HTN**（階層任務網路） | 用領域知識換**巨幅剪枝**＋**可解釋**計畫 | 要仔細設計階層，設計不好就不完備 | 有自然階層分解的真實任務 |
| **SAT 式**（SATPLAN） | 求解器強大、適合短計畫 | 編碼隨視界（horizon）增長而爆 | 短視界、要最佳化或平行推理 |
| **信念狀態規劃** | 能處理看不見的世界 | 狀態空間變成「集合的集合」 | 部分可觀察、無感測 |
| **CPM 排程** | 處理工期與資源競爭 | 要先有動作時長/資源模型 | 有時間與資源約束的計畫 |

> **而啟發式幾乎總是從鬆弛自動來**——忽略前提（h₁）或忽略刪除清單（h₂），就讓一個領域無關的「離目標多遠」估計自動長出來。這是**因子化表示的紅利**：不要手刻啟發式。

**Example（例證）**：積木世界、物流這類有乾淨 schema 的 → **前向＋鬆弛啟發式**（FF/LAMA）；目標明確、無關動作多的 → **後向回歸**；有自然階層分解的真實任務（旅行規劃、任務機器人、LLM agent 工作流）→ **HTN**；短視界、要最佳化或平行推理的 → **SAT 式**；部分可觀察、無感測的 → **信念狀態規劃**；有工期與資源競爭的 → **CPM 排程**。

**Point（結論）**：把「用哪種規劃器」換成「**可否因子化、目標明不明確、有無分解知識**」三問，方法自己浮出來；而只要能因子化，啟發式就該**讓鬆弛去自動生，不要手刻**。

<figure style="margin:14px 0">
<svg viewBox="0 0 720 540" width="100%" role="img" aria-label="選規劃方法三問決策流程圖。問題:自動想出一串動作。第一問:狀態能因子化成流變量嗎?否則退回一般狀態空間搜尋 Ch3;是則往下。第二問:目標是明確描述還是黑盒?黑盒走前向搜尋加鬆弛啟發式 FF LAMA;明確往下。第三問:有領域分解知識嗎?有階層走 HTN,換巨幅剪枝與可解釋;沒有則:短視界或要最佳化走 SATPLAN、無關動作多走後向回歸。旁註:部分可觀察走信念狀態規劃,有工期資源競爭走 CPM 排程。">
<rect x="0" y="0" width="720" height="540" rx="14" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">選規劃方法：三問讓方法自己浮出來</text>
<g font-family="Helvetica,Arial,sans-serif">
<defs><marker id="amk" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#8892b0"/></marker></defs>
<!-- problem -->
<rect x="285" y="40" width="150" height="34" rx="8" fill="#13351f" stroke="#34C759" stroke-width="1.5"/>
<text x="360" y="61" text-anchor="middle" fill="#9fd9b0" font-size="11" font-weight="700">問題：自動想出一串動作</text>
<line x1="360" y1="74" x2="360" y2="92" stroke="#8892b0" stroke-width="2" marker-end="url(#amk)"/>
<!-- Q1 -->
<polygon points="360,96 470,126 360,156 250,126" fill="#101c3a" stroke="#4FC3F7" stroke-width="1.5"/>
<text x="360" y="123" text-anchor="middle" fill="#4FC3F7" font-size="10.5" font-weight="700">① 狀態能因子化</text>
<text x="360" y="137" text-anchor="middle" fill="#4FC3F7" font-size="10.5" font-weight="700">成流變量嗎？</text>
<text x="486" y="120" fill="#e39a95" font-size="9" font-weight="700">否</text>
<line x1="470" y1="126" x2="560" y2="126" stroke="#8892b0" stroke-width="2" marker-end="url(#amk)"/>
<rect x="560" y="106" width="150" height="40" rx="8" fill="#0c1430" stroke="#6b76a8"/>
<text x="635" y="124" text-anchor="middle" fill="#c9d2f0" font-size="9.5">退回一般狀態空間</text>
<text x="635" y="138" text-anchor="middle" fill="#8892b0" font-size="9.5">搜尋（Ch3）</text>
<text x="372" y="172" fill="#7ee0a0" font-size="9" font-weight="700">是</text>
<line x1="360" y1="156" x2="360" y2="178" stroke="#8892b0" stroke-width="2" marker-end="url(#amk)"/>
<!-- Q2 -->
<polygon points="360,182 470,212 360,242 250,212" fill="#101c3a" stroke="#4FC3F7" stroke-width="1.5"/>
<text x="360" y="209" text-anchor="middle" fill="#4FC3F7" font-size="10.5" font-weight="700">② 目標：明確描述</text>
<text x="360" y="223" text-anchor="middle" fill="#4FC3F7" font-size="10.5" font-weight="700">還是黑盒？</text>
<text x="486" y="206" fill="#e6cf92" font-size="9" font-weight="700">黑盒</text>
<line x1="470" y1="212" x2="560" y2="212" stroke="#8892b0" stroke-width="2" marker-end="url(#amk)"/>
<rect x="560" y="190" width="150" height="44" rx="8" fill="#0c1430" stroke="#34C759"/>
<text x="635" y="207" text-anchor="middle" fill="#9fd9b0" font-size="9.5" font-weight="700">前向搜尋</text>
<text x="635" y="221" text-anchor="middle" fill="#8892b0" font-size="9">＋鬆弛啟發式 FF/LAMA</text>
<text x="372" y="258" fill="#7ee0a0" font-size="9" font-weight="700">明確</text>
<line x1="360" y1="242" x2="360" y2="264" stroke="#8892b0" stroke-width="2" marker-end="url(#amk)"/>
<!-- Q3 -->
<polygon points="360,268 470,298 360,328 250,298" fill="#101c3a" stroke="#4FC3F7" stroke-width="1.5"/>
<text x="360" y="295" text-anchor="middle" fill="#4FC3F7" font-size="10.5" font-weight="700">③ 有領域</text>
<text x="360" y="309" text-anchor="middle" fill="#4FC3F7" font-size="10.5" font-weight="700">分解知識嗎？</text>
<text x="486" y="292" fill="#7ee0a0" font-size="9" font-weight="700">有階層</text>
<line x1="470" y1="298" x2="560" y2="298" stroke="#8892b0" stroke-width="2" marker-end="url(#amk)"/>
<rect x="560" y="276" width="150" height="44" rx="8" fill="#13351f" stroke="#F2C14E" stroke-width="1.5"/>
<text x="635" y="293" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">HTN</text>
<text x="635" y="307" text-anchor="middle" fill="#cfe8d6" font-size="8.5">巨幅剪枝＋可解釋</text>
<text x="372" y="344" fill="#e39a95" font-size="9" font-weight="700">沒有</text>
<line x1="360" y1="328" x2="360" y2="350" stroke="#8892b0" stroke-width="2" marker-end="url(#amk)"/>
<!-- no-decomposition split -->
<rect x="150" y="352" width="200" height="46" rx="8" fill="#0c1430" stroke="#6b76a8"/>
<text x="250" y="369" text-anchor="middle" fill="#c9d2f0" font-size="9.5" font-weight="700">短視界／要最佳化</text>
<text x="250" y="384" text-anchor="middle" fill="#8892b0" font-size="9">→ SATPLAN</text>
<rect x="370" y="352" width="200" height="46" rx="8" fill="#0c1430" stroke="#6b76a8"/>
<text x="470" y="369" text-anchor="middle" fill="#c9d2f0" font-size="9.5" font-weight="700">無關動作多</text>
<text x="470" y="384" text-anchor="middle" fill="#8892b0" font-size="9">→ 後向回歸</text>
<line x1="330" y1="350" x2="270" y2="352" stroke="#8892b0" stroke-width="1.6" marker-end="url(#amk)"/>
<line x1="390" y1="350" x2="450" y2="352" stroke="#8892b0" stroke-width="1.6" marker-end="url(#amk)"/>
<!-- side notes -->
<rect x="16" y="426" width="688" height="96" rx="10" fill="#131a3d" stroke="#2A335E"/>
<text x="360" y="447" text-anchor="middle" fill="#F2C14E" font-size="10.5" font-weight="700">兩條旁支（與上面三問正交）</text>
<text x="360" y="469" text-anchor="middle" fill="#cfe8d6" font-size="9.5">世界看不見（部分可觀察／無感測）→ 信念狀態規劃（狀態＝集合的集合）</text>
<text x="360" y="489" text-anchor="middle" fill="#cfe8d6" font-size="9.5">有工期與資源競爭 → CPM 排程（先建動作時長／資源模型）</text>
<text x="360" y="511" text-anchor="middle" fill="#9fd9b0" font-size="9.5">共同底線：能因子化，啟發式就讓鬆弛自動生，不要手刻</text>
</g>
</svg>
<figcaption style="font-size:12px;color:#8892b0;margin-top:4px">三問決策流程：能否因子化 → 目標明不明確 → 有無分解知識，方法自己浮出來；部分可觀察與資源約束是兩條正交旁支。</figcaption>
</figure>

### B. 🦞 萌蝦家族真實演練：規劃「今天開攤」

萌蝦要自動排出「從睡醒到開攤賣餌」的動作串。先**因子化狀態**成幾個流變量（真/假）：`在廚房`、`在市場`、`有生餌`、`餌煮好`、`攤子開了`。**初始**：`在廚房 ∧ 有生餌`；**目標**：`攤子開了 ∧ 餌煮好`。動作寫成 **STRIPS schema**（前提 → 增刪）：

| 動作 | 前提 | 增（add） | 刪（del） |
|---|---|---|---|
| `煮餌` | 在廚房 ∧ 有生餌 | 餌煮好 | —— |
| `去市場` | 在廚房 | 在市場 | 在廚房 |
| `開攤` | 在市場 ∧ 餌煮好 | 攤子開了 | —— |

**（一）鬆弛換免費啟發式。** 在初始狀態估「離目標多遠」：
- **h₁ 忽略前提**：假裝每個動作隨時能做，只數「還差幾個目標流變量」。目標 2 個（`攤子開了`、`餌煮好`）都還沒成立 → **h₁ = 2**。
- **h₂ 忽略刪除清單**：解一個「動作永不收回效果」的鬆弛問題。`煮餌`（得餌煮好）＋`去市場`＋`開攤`（得攤子開了）→ **h₂ = 3** 步。h₂ 更貼近真實最優（本題真實最優正是 3 步），因為它尊重了「開攤要先到市場且餌煮好」的因果順序。

**（二）為什麼順序重要（子目標互動）。** 若萌蝦先 `去市場` 再想 `煮餌`——糟了，`煮餌` 的前提是 `在廚房`，但 `去市場` 把 `在廚房` 刪掉了。這就是**子目標互動**：達成一個子目標（到市場）破壞了另一個子目標的前提（在廚房煮餌）。正解是先 `煮餌` 再 `去市場` 再 `開攤`——**先把會被破壞的事做完**。這正是 Sussman 異常的生活版。

**（三）HTN 分解。** 把專家知識寫成高階動作：`開一天攤 → {備餌, 擺攤}`，`備餌 → {煮餌}`，`擺攤 → {去市場, 開攤}`。HTN 不去盲目搜所有動作組合，而是**照人寫好的階層往下精煉**——一下就剪掉「先去市場再回頭煮餌」這類蠢排列。代價：階層得設計對；若漏寫「備餌必須在擺攤前」的排序約束，HTN 也會生出壞計畫（不完備）。

> **🦞 一次看懂**：因子化（把狀態拆成流變量 + schema）讓萌蝦**免費拿到「離開攤多遠」的估計**；HTN 讓牠**照大廚寫好的 SOP 分解**、不必從零亂試。這兩招——**暴露結構換免費啟發式、好分解換剪枝**——就是下面那座橋。

### C. 白話題目與題解（原創）

**題 1（白話）**：萌蝦新增一個動作 `買生餌`（前提：`在市場`；增：`有生餌`）。如果初始狀態改成 `在廚房`（手上**沒有**生餌），目標仍是 `攤子開了 ∧ 餌煮好`，用 **h₂（忽略刪除清單）** 估初始的啟發值是多少？

> **解**：鬆弛問題裡動作不收回效果，但**前提仍要滿足**。要 `餌煮好` 需先 `有生餌`，而 `買生餌` 要 `在市場`，`去市場` 要 `在廚房`（初始成立）。一條可行鬆弛計畫：`去市場`→`買生餌`→`煮餌`(此時鬆弛下「在廚房」未被刪、前提仍可同時成立)→`開攤`＝ **h₂ = 4**。教學點：h₂ 會因「取得資源」的因果鏈變長而上升——它比 h₁（永遠只數未達成目標數 = 2）更靈敏，這就是為何忽略刪除清單通常是更強（更貼近真實）的可採納近似。

**題 2（白話 · 選方法）**：下列情境各該選哪種規劃器，用三問說明——(a) 幫一間工廠排「20 道工序、有機台數量與工時限制」的生產排程；(b) 讓家用機器人完成「準備早餐」這種有明顯子任務階層的任務；(c) 一個格子世界，動作乾淨、目標是「到達某格」，但地圖很大、無關岔路多。

> **解**：
> (a) → **CPM 排程**：核心是工期與資源競爭，不是「找不找得到動作串」，所以走排程旁支。
> (b) → **HTN**：有自然階層分解（早餐 → {煮蛋, 烤吐司, 倒牛奶}），用領域知識換巨幅剪枝與可解釋計畫。
> (c) → **前向搜尋＋鬆弛啟發式**：狀態可因子化、schema 乾淨，鬆弛啟發式（如忽略刪除）能自動估「離目標多遠」把搜尋導向目標，壓掉無關岔路；若無關動作極多且目標很明確，也可考慮後向回歸。

### D. 一條我想接起來的橋 · The bridge I want to draw

Ch11 的兩個核心動作——**「因子化換免費啟發式」與「HTN 階層分解」**——正好是我做可靠 agent 的兩根支柱。現代 LLM agent 最常見的失敗，不是模型不夠聰明，而是**沒有好的分解**（把大目標一次丟給模型硬做）或**沒有可算的進度訊號**（不知道離目標多遠）。Ch11 在 1970–2000 年代就把這兩件事做成機制：**HTN** 用人手寫的精煉庫保證分解可控、可解釋；**鬆弛啟發式**用因子化結構自動生出「離目標多遠」的估計。生成式時代，我們改用 LLM 即時生成分解、用自我評估近似進度訊號——但該學的教訓完全一樣：**暴露結構、好好分解、讓進度可估。** 這條線是我把古典規劃接回「可信、可稽核的 agent」研究的主軸，也解釋了為什麼「plan-and-execute」「task decomposition」不是 2023 年的新發明，而是 **HTN 的現代轉世**。

::: en
**Deep dive.** Ch11 is the book's turn from *representing/inferring* knowledge to *acting* on it, and the direct ancestor of today's LLM-agent plan-and-execute loop. Its reusable criterion: *planning is hard or easy depending on how much structure you expose and how good your decomposition is.*
**(A) Choosing a planner (PREP):** ask three questions — ① can the state be *factored* into fluents? ② is the goal an *explicit description* or a black box? ③ do you have *domain decomposition knowledge*? The table weighs forward search (simple, good heuristics, may explore irrelevant states), backward/regression (goal-focused, prunes irrelevant actions, but goals can blow up), HTN (domain knowledge buys huge pruning + explainable plans, but a bad hierarchy is incomplete), SATPLAN (strong solver, short plans, encoding grows with horizon), belief-state planning (partial observability), and CPM scheduling (durations/resources). And *heuristics almost always come free from relaxation* (ignore-preconditions h₁, ignore-delete-lists h₂) — the dividend of a factored representation. The flowchart turns "which planner?" into the three questions, with belief-state and scheduling as two orthogonal side-branches.
**(B) Crayfish worked example — "open the stall today":** factor the state into fluents (`in-kitchen`, `in-market`, `have-raw-bait`, `bait-cooked`, `stall-open`); STRIPS schemas for `cook-bait`, `go-to-market`, `open-stall`. Heuristics at the start: h₁ (ignore preconditions) = 2 unmet goal fluents; h₂ (ignore delete lists) = 3 steps (closer to the true optimum because it respects the causal order). Subgoal interaction: going to market first deletes `in-kitchen`, breaking `cook-bait`'s precondition — the Sussman anomaly in daily life; do the fragile subgoal first. HTN: a hierarchy `open-a-day → {prep-bait, run-stall}` prunes silly orderings, but a missing ordering constraint makes it incomplete.
**(C) Plain-language problems (original) with solutions:** (1) adding a `buy-bait` action and starting without bait, h₂ = 4 (the resource-acquisition chain lengthens the relaxed plan — h₂ is more sensitive than h₁'s constant 2). (2) Pick a planner via the three questions: (a) factory schedule with machines/hours → CPM scheduling; (b) breakfast robot with a clear subtask hierarchy → HTN; (c) large clean grid-world to reach a cell → forward search + relaxation heuristic (or backward regression if goals are explicit and irrelevant actions abound).
**(D) The bridge:** Ch11's two moves — *factoring for free heuristics* and *HTN hierarchical decomposition* — are the two pillars of reliable agents. Most LLM-agent failures aren't a dumb model; they're *bad decomposition* (dumping the whole goal on the model) or *no computable progress signal* (not knowing how far the goal is). Ch11 built both as mechanisms decades ago: HTN's hand-written refinement library keeps decomposition controlled and explainable; relaxation heuristics auto-generate a distance-to-goal estimate from factored structure. The generative era swaps in LLM-generated decomposition and self-evaluation as an approximate progress signal — but the lesson is identical: *expose structure, decompose well, keep progress estimable.* This is why "plan-and-execute" and "task decomposition" aren't 2023 inventions — they're the **modern reincarnation of HTN**.
:::

::: src
出處 Source：A–D 全為作者（5A10）原創教學建構；PREP 選法論述、三問決策流程圖、萌蝦開攤 STRIPS 演練、兩題白話題解、agent 橋論述皆為作者原創觀點，演算法與鬆弛啟發式（ignore-preconditions / ignore-delete-lists）、STRIPS/HTN、Sussman 異常為 R&N 3rd ed. §10.2–10.4 與 §11.1–11.4 的標準內容。無真題、無第三方受版權內容。Author-original teaching construction; the PREP method-selection argument, the three-question flowchart, the crayfish STRIPS walkthrough, the two plain-language problems, and the agent bridge are the author's original framing, resting on standard R&N §10.2–10.4 / §11.1–11.4 material (STRIPS/HTN, relaxation heuristics, the Sussman anomaly). No past-exam items, no third-party copyrighted content.
:::

## 📝 考古題對齊練習 · Past-Exam-Aligned Practice

> **這是原創改寫練習題。** 核心考點對齊 NYCU AI 博士班資格考歷屆**概念**（真題不公開、此處**非真題重現**）；題目與參考解為本站原創。

**練習 1 · 問題求解 vs 規劃〔easy〕** 兩者都在找「一串動作」，關鍵異同是什麼？

<details><summary>參考解</summary>

**同**：本質都是在狀態空間中搜尋一條從初始到目標的動作序列。**異**：問題求解用**原子/黑盒狀態**＋每題手刻啟發式、目標是黑盒測試；規劃用**因子化狀態（PDDL 流變量）**＋動作 schema，於是能**自動由鬆弛導出啟發式**、**反向回歸**只追相關動作、看出子目標互動。一句話：**規劃＝問題求解＋把狀態與動作因子化**（暴露結構換來這些紅利）。
</details>

::: en
**Past-exam-aligned practice (original, not 真題 reproduction). P1** Both search for an action sequence from initial to goal. Difference: problem-solving uses atomic/black-box states + hand-crafted per-problem heuristics and a black-box goal test; planning uses factored states (PDDL fluents) + action schemas, enabling automatic relaxation-derived heuristics, backward regression, and subgoal-interaction detection. In one line: planning = problem-solving + factoring state and actions.
:::

::: src
出處 Source：作者（5A10）原創練習，核心概念對齊 NYCU AI 資格考歷屆考點（問題求解 vs 規劃、因子化，R&N Ch11）；真題未公開、非真題重現。Author-original; no past-exam text or third-party content.
:::

## 一句話帶走 · Takeaway

自動規劃不是「又一種搜尋」，而是搜尋＋**把狀態因子化**：把狀態寫成流變量集合、動作寫成可讀 schema（前提/增/刪）、目標寫成明確描述。這一步一次買到三樣：**①鬆弛 schema → 自動導出領域無關啟發式**（h₁ 忽略前提、h₂ 忽略刪除清單，皆可採納）；**②反向回歸** 只追目標相關動作；**③看得見子問題互動**（Sussman 異常：子目標不獨立，非交錯規劃器解不開）。四條線：**古典規劃與 PDDL**（因子化地基）、**前向/後向搜尋＋鬆弛啟發式**（全章槓桿）、**HTN 階層分解**（HLA→精煉）、**信念狀態規劃＋CPM 排程**（不確定與資源）。最該帶走的橋：**HTN 的「高階動作→精煉到基元」就是今天 plan-and-execute／task-decomposition LLM agent 的祖先；鬆弛啟發式就是 agent「離目標多遠」進度訊號的祖先。** 拿到規劃問題先問三句：**能否因子化、目標明不明確、有無分解知識**，方法自己浮出來——而只要能因子化，**啟發式就讓鬆弛自動生，別手刻。**

::: en
Automated planning isn't "another search" — it's search plus *factoring the state*: write the state as a set of fluents, actions as readable schemas (precond/add/delete), and the goal as an explicit description. That one step buys three things: *(1) relax the schema → auto-derive domain-independent heuristics* (h₁ ignore-preconditions, h₂ ignore-delete-lists, both admissible); *(2) backward regression* chasing only goal-relevant actions; *(3) visible subgoal interaction* (the Sussman anomaly: subgoals aren't independent, and noninterleaved planners can't solve it). Four threads: *classical planning & PDDL* (the factored foundation), *forward/backward search + relaxed heuristics* (the chapter's lever), *HTN hierarchical decomposition* (HLA→refinement), and *belief-state planning + CPM scheduling* (uncertainty and resources). The bridge to keep: *HTN's "high-level action → refine to primitives" is the ancestor of today's plan-and-execute / task-decomposition LLM agents, and relaxed heuristics are the ancestor of an agent's "how far from the goal" progress signal.* Given a planning problem, ask three questions — *factorable, explicit goal, decomposition knowledge?* — and the method surfaces; and whenever you *can* factor, *let relaxation generate the heuristic — don't hand-tune it.*
:::
