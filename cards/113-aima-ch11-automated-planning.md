---
id: "113"
slug: aima-ch11-automated-planning
tag: AI/AIMA
title: "AIMA Ch11：自動規劃——把狀態「因子化」（PDDL）換到免費的啟發式；把專家知識寫成階層（HTN）換到目標分解。規劃=搜尋，但贏在暴露結構"
title_en: "AIMA Ch11: Automated Planning — Factor the State (PDDL) to Get Heuristics for Free; Encode Expert Knowledge as Hierarchy (HTN) to Decompose the Goal. Planning Is Search That Wins by Exposing Structure"
title_short: AIMA Ch11 自動規劃
summary: 我的統整觀點：Ch8 買到量化、Ch9 買到推論、Ch10 把知識工程化——Ch11 問的是「拿到這些知識後怎麼行動」。規劃本質上還是搜尋，但它贏在一件事：把狀態從「原子黑盒」換成「因子化（factored）的流變量集合」，再把動作寫成帶前提/增刪清單的 schema。這個表示上的選擇一次買到三樣東西：①可以對 schema 做鬆弛（relaxation）而自動導出領域無關的啟發式（忽略前提 h₁、忽略刪除清單 h₂）——啟發式不再要手刻；②可以反向（regression）從目標回推，因為目標是「明確的描述」不是黑盒測試；③可以偵測子問題互動（Sussman 異常）。全章四條線：①古典規劃與 PDDL（§11.1，因子化狀態＋動作 schema＝這一切的地基）；②演算法與啟發式（§11.2–11.3，前向/後向搜尋＋鬆弛換免費啟發式——全章的槓桿點）；③階層任務網路 HTN（§11.4，把專家知識寫成 HLA→精煉的分解——這是「plan-and-execute」agent 的祖先）；④不確定與資源（§11.5–11.7，無感測/條件式規劃用信念狀態、CPM 排程、各法完備性/複雜度分析）。一句話：規劃=搜尋＋暴露結構；最該帶走的橋是「HTN 的高階動作→精煉，就是今天 LLM agent 把大目標拆成子任務的祖先」。
summary_en: "My unifying view: Ch8 bought quantification, Ch9 bought inference, Ch10 engineered knowledge — Ch11 asks how to *act* on it. Planning is still search, but it wins by one move: swap the state from an *atomic black box* to a *factored set of fluents*, and write actions as schemas with preconditions / add–delete lists. That representational choice buys three things at once: (1) you can *relax* the schema to derive domain-independent heuristics automatically (ignore-preconditions h₁, ignore-delete-lists h₂) — no hand-tuned heuristic; (2) you can search *backward* (regression) from the goal, because the goal is an explicit *description*, not a black-box test; (3) you can detect subgoal interaction (the Sussman anomaly). Four threads: (1) Classical planning & PDDL (§11.1: factored state + action schemas — the foundation of all of it); (2) Algorithms & heuristics (§11.2–11.3: forward/backward search + relaxation-for-free-heuristics — the chapter's lever); (3) Hierarchical Task Networks, HTN (§11.4: expert knowledge as HLA→refinement decomposition — the ancestor of the plan-and-execute agent); (4) Uncertainty & resources (§11.5–11.7: sensorless/contingent planning over belief states, CPM scheduling, completeness/complexity analysis). In one line: planning = search + exposing structure; the bridge to keep is that *HTN's high-level-action → refinement is the ancestor of today's LLM agent decomposing a big goal into sub-tasks*."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/113-aima-ch11-automated-planning.png?v=1" alt="ACROBUSTER AIMA Ch11 圖卡：自動規劃。規劃=搜尋，但贏在把狀態因子化(PDDL 流變量集合)+動作寫成 precond/add/delete schema。一次買到三樣：①鬆弛 schema→自動導出領域無關啟發式(忽略前提 h₁、忽略刪除 h₂)；②反向 regression 從目標回推；③偵測子問題互動(Sussman 異常)。四條線：①古典規劃與 PDDL；②前向/後向搜尋+鬆弛換免費啟發式；③HTN 階層分解(HLA→精煉)=plan-and-execute agent 祖先；④信念狀態規劃+CPM 排程。" />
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

**階層任務網路 HTN，與不確定／資源（§11.4–11.7）**——把專家知識寫成階層，並處理現實的部分可觀察與時間。

- **HTN（§11.4）**：把**高階動作（HLA）** 用**精煉（refinement）** 展開成子動作序列，直到全部是基本動作。`HIERARCHICAL-SEARCH` 對計畫做 BFS，一次展開一個 HLA。HTN 的威力在於**把領域專家知識編碼進分解結構**，大幅縮小搜尋空間（用於 NASA 的任務規劃與許多工業系統）。
- **無感測／條件式規劃（§11.5）**：沒有感測器時，agent 維護**信念狀態（belief state）**——一組可能的世界狀態；動作更新信念：已知為真的確定、已知為假的確定不存在、其餘未知。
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

題目取自開源題庫 **aimacode/aima-exercises（MIT）** planning-exercises（＝3rd-ed Ch10 / 4th-ed Ch11）；解答為作者依 AIMA §10–11 概念推導的原創版本。

**練習 10.0 — 描述「問題求解（problem solving）」與「規劃（planning）」的異同。**

> **相同**：兩者都在搜尋一串從初始狀態到目標的動作序列，都受狀態空間大小與分支因子所苦，都能套用啟發式搜尋。<br>
> **不同（關鍵在表示）**：<br>
> • **狀態**：問題求解用**原子/黑盒**狀態；規劃用**因子化**狀態（流變量集合）。<br>
> • **動作與目標**：問題求解的後繼函數與 goal-test 是**黑盒**；規劃的動作是**可讀 schema**（前提/增/刪），目標是**明確描述**。<br>
> • **啟發式從哪來**：問題求解的啟發式**每個問題要人手刻**；規劃能**自動由鬆弛**導出領域無關啟發式（忽略前提/忽略刪除）。<br>
> • **搜尋方向與分解**：規劃因目標明確，可做**後向回歸**只追相關動作，也能偵測**子問題互動**。<br>
> 教學點：規劃＝問題求解＋**把狀態與動作因子化**。這一步不改變「找動作序列」的本質，但把「結構」交到求解器手上，於是啟發式、反向搜尋、子問題分析全部解鎖——這就是規劃值得獨立成章的理由。

**練習 10.1（airport）— 在狀態 `At(P₁,JFK) ∧ At(P₂,SFO) ∧ Plane(P₁) ∧ Plane(P₂) ∧ Airport(JFK) ∧ Airport(SFO)` 下，動作 `Fly(p,from,to)` 的所有「可套用的具體實例」有哪些？**

> `Fly(p,from,to)` 的前提是 `At(p,from) ∧ Plane(p) ∧ Airport(from) ∧ Airport(to)`。把變數對當前狀態合一：`p∈{P₁,P₂}`，且 `from` 必須是 p 當前所在機場，`to` 是任一機場。<br>
> • `p=P₁`（在 JFK）→ from=JFK，to∈{JFK,SFO}：**Fly(P₁,JFK,JFK)**、**Fly(P₁,JFK,SFO)**。<br>
> • `p=P₂`（在 SFO）→ from=SFO，to∈{JFK,SFO}：**Fly(P₂,SFO,JFK)**、**Fly(P₂,SFO,SFO)**。<br>
> 共 **4 個語法上可套用**的實例。但其中 **Fly(P₁,JFK,JFK)** 與 **Fly(P₂,SFO,SFO)**（from=to）是**退化的**：效果 `¬At(p,from) ∧ At(p,to)` 在 from=to 時自相矛盾（同時刪又加 `At(p,JFK)`），毫無意義。<br>
> 結論：若 schema 不含 `from≠to`，形式上有 4 個；**有意義的只有 2 個**：`Fly(P₁,JFK,SFO)`、`Fly(P₂,SFO,JFK)`。<br>
> 教學點：這題示範 PDDL「可套用動作」就是**前提對當前狀態合一的所有具體代入**——這正是 §11.1 互動裡「APPLICABLE ACTIONS」清單在做的事；也提醒實務上 schema 常要補 `from≠to` 這類不等式約束來排掉退化動作。

**練習 10.3（negative-effects）— 證明：只要前提與目標只含正文字（positive literals），把每個動作 schema 的「負效果（刪除清單）」丟掉，就得到一個鬆弛問題。**（這正是 h₂「忽略刪除清單」啟發式的依據。）

> 設鬆弛問題 R＝把原問題每個動作的刪除清單清空（動作只增不刪）。要證：**原問題的任何解也是 R 的解**（故 R 的最佳成本 ≤ 原問題，啟發式可採納）。<br>
> **① 單調性**：在 R 裡，流變量一旦為真就永遠為真（沒有東西會刪它）→ 真流變量集合只增不減。<br>
> **② 超集不變量（歸納）**：沿同一動作序列，令 `sᵢ`＝原問題第 i 步狀態、`s'ᵢ`＝R 第 i 步狀態。基底 `s'₀ = s₀`。歸納步：若 `s'ᵢ ⊇ sᵢ`，則下一個動作 a 在原問題可套用（前提是正文字、在 sᵢ 為真）→ 在 s'ᵢ 也為真（超集）→ **a 在 R 也可套用**；套用後 `s'ᵢ₊₁ = s'ᵢ ∪ add(a) ⊇ (sᵢ \ del(a)) ∪ add(a) = sᵢ₊₁`。故 `s'ᵢ₊₁ ⊇ sᵢ₊₁`。<br>
> **③ 目標保存**：目標是正文字，在原問題終狀態 `s_n` 為真 → 因 `s'_n ⊇ s_n` → 在 R 終狀態也為真。<br>
> 所以原解在 R 裡**仍達標**，且 R 不會更難 → **h₂ = R 的最佳解成本 ≤ h***，**可採納**。<br>
> 教學點：這題是全章「鬆弛換免費啟發式」的**形式骨架**。關鍵前提是「前提/目標只含正文字」——否則刪除某流變量可能是**達成某個負目標**所必需，丟掉刪除清單就不再是鬆弛。這也說明為什麼現代規劃器偏好正文字編碼。

**練習 10.8（Sussman 異常）— 寫出積木世界 Sussman 異常的問題定義並求解；「非交錯（noninterleaved）」規劃器能解嗎？為什麼？**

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

::: en
Questions from the open-source **aimacode/aima-exercises (MIT)** planning-exercises (= 3rd-ed Ch10 / 4th-ed Ch11); answers are the author's own derivations from AIMA §10–11. **10.0 (problem solving vs planning):** *Similar* — both search for an action sequence from initial state to goal, both suffer from state-space size and branching, both admit heuristic search. *Different (the key is representation)* — states: atomic/black-box vs *factored* (sets of fluents); actions/goals: black-box successor + goal-test vs *readable schemas* (precond/add/delete) + *explicit goal description*; heuristics: *hand-tuned per problem* vs *auto-derived from relaxation* (ignore-preconditions / ignore-delete); search direction: an explicit goal lets planning run *backward regression* over goal-relevant actions and detect *subgoal interaction*. Lesson: planning = problem solving + *factoring states and actions*; that step doesn't change the "find an action sequence" essence but hands *structure* to the solver, unlocking heuristics, backward search, and subgoal analysis — which is why planning earns its own chapter. **10.1 (airport):** `Fly(p,from,to)` has precondition `At(p,from) ∧ Plane(p) ∧ Airport(from) ∧ Airport(to)`. Unifying with the state: `p∈{P₁,P₂}`, `from` = p's current airport, `to` = any airport → **Fly(P₁,JFK,JFK), Fly(P₁,JFK,SFO), Fly(P₂,SFO,JFK), Fly(P₂,SFO,SFO)** — 4 syntactically applicable. But `Fly(P₁,JFK,JFK)` and `Fly(P₂,SFO,SFO)` (from=to) are *degenerate* — the effect `¬At(p,from) ∧ At(p,to)` is self-contradictory. So if the schema lacks `from≠to`, there are 4 formally but **only 2 meaningful**: `Fly(P₁,JFK,SFO)`, `Fly(P₂,SFO,JFK)`. Lesson: "applicable actions" = all concrete substitutions whose preconditions unify with the current state — exactly what §11.1's "APPLICABLE ACTIONS" list computes; and schemas often need a `from≠to` inequality to exclude degenerate actions. **10.3 (negative effects → relaxed, the basis of h₂ ignore-delete-lists):** let R empty every action's delete list (add-only). Claim: any solution to the original also solves R (so R's optimal cost ≤ original → admissible). *(1) Monotonicity:* in R a fluent once true stays true. *(2) Superset invariant (induction):* with `sᵢ` the original state and `s'ᵢ` the R state after step i, base `s'₀=s₀`; if `s'ᵢ ⊇ sᵢ`, the next action a is applicable in the original (positive preconditions true in sᵢ) → true in the superset `s'ᵢ` → applicable in R, and `s'ᵢ₊₁ = s'ᵢ ∪ add(a) ⊇ (sᵢ∖del(a)) ∪ add(a) = sᵢ₊₁`. *(3) Goal preservation:* the goal is positive literals, true in `s_n` → true in `s'_n ⊇ s_n`. Hence the original solution still reaches the goal in R and R is no harder → **h₂ ≤ h\***, admissible. Lesson: this is the formal skeleton of "relaxation for free heuristics." The *positive-literals* premise is essential — otherwise deleting a fluent may be *required* to achieve a negative goal, and dropping delete lists is no longer a relaxation; this is why modern planners prefer positive-literal encodings. **10.8 (Sussman anomaly):** *Problem:* initial `On(C,A) ∧ On(A,Table) ∧ On(B,Table) ∧ Clear(C) ∧ Clear(B)`; goal `On(A,B) ∧ On(B,C)`. *Correct interleaved solution (3 steps):* MoveToTable(C,A) → Clear(A); Move(B,Table,C) → On(B,C); Move(A,Table,B) → On(A,B). *Can a noninterleaved planner solve it? No.* Noninterleaved = do all of G₁ then all of G₂ (or vice versa), no interleaving. If On(A,B) first, then On(B,C) needs B clear but A is on B → must undo G₁. If On(B,C) first, then On(A,B) needs A clear but C (on A) is pinned under B → can't move C → can't clear A without undoing On(B,C). Both orders fail — the "anomaly." *Root cause: the subgoals aren't independent* — "clear A" logically belongs to the On(A,B) subgoal yet must happen *before* On(B,C) completes; only *interleaving* the subgoals' steps solves it. Lesson: the Sussman anomaly is the classic counterexample to "planning = solve subgoals separately then concatenate," and the graveyard of 1970s noninterleaved planners. It directly echoes the "why it matters" point: *bad decomposition makes you incomplete*; a good planner must allow subgoal interleaving — the same reason HTN refinement and modern agent task-decomposition must handle sub-task dependencies carefully.
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）planning-exercises.tex id=10.0 / strips-airport-exercise(10.1) / negative-effects-exercise(10.3) / sussman-anomaly-exercise(10.8)（2026-12-09 由 raw.githubusercontent.com 取得）；解答為作者原創，依 AIMA §10–11 概念推導。Questions © aima-exercises (MIT); answers authored here.
:::

## 一句話帶走 · Takeaway

自動規劃不是「又一種搜尋」，而是搜尋＋**把狀態因子化**：把狀態寫成流變量集合、動作寫成可讀 schema（前提/增/刪）、目標寫成明確描述。這一步一次買到三樣：**①鬆弛 schema → 自動導出領域無關啟發式**（h₁ 忽略前提、h₂ 忽略刪除清單，皆可採納）；**②反向回歸** 只追目標相關動作；**③看得見子問題互動**（Sussman 異常：子目標不獨立，非交錯規劃器解不開）。四條線：**古典規劃與 PDDL**（因子化地基）、**前向/後向搜尋＋鬆弛啟發式**（全章槓桿）、**HTN 階層分解**（HLA→精煉）、**信念狀態規劃＋CPM 排程**（不確定與資源）。最該帶走的橋：**HTN 的「高階動作→精煉到基元」就是今天 plan-and-execute／task-decomposition LLM agent 的祖先；鬆弛啟發式就是 agent「離目標多遠」進度訊號的祖先。** 拿到規劃問題先問三句：**能否因子化、目標明不明確、有無分解知識**，方法自己浮出來——而只要能因子化，**啟發式就讓鬆弛自動生，別手刻。**

::: en
Automated planning isn't "another search" — it's search plus *factoring the state*: write the state as a set of fluents, actions as readable schemas (precond/add/delete), and the goal as an explicit description. That one step buys three things: *(1) relax the schema → auto-derive domain-independent heuristics* (h₁ ignore-preconditions, h₂ ignore-delete-lists, both admissible); *(2) backward regression* chasing only goal-relevant actions; *(3) visible subgoal interaction* (the Sussman anomaly: subgoals aren't independent, and noninterleaved planners can't solve it). Four threads: *classical planning & PDDL* (the factored foundation), *forward/backward search + relaxed heuristics* (the chapter's lever), *HTN hierarchical decomposition* (HLA→refinement), and *belief-state planning + CPM scheduling* (uncertainty and resources). The bridge to keep: *HTN's "high-level action → refine to primitives" is the ancestor of today's plan-and-execute / task-decomposition LLM agents, and relaxed heuristics are the ancestor of an agent's "how far from the goal" progress signal.* Given a planning problem, ask three questions — *factorable, explicit goal, decomposition knowledge?* — and the method surfaces; and whenever you *can* factor, *let relaxation generate the heuristic — don't hand-tune it.*
:::
