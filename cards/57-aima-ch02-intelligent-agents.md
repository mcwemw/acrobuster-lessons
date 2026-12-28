---
id: "57"
slug: aima-ch02-intelligent-agents
tag: AI/AIMA
title: "AIMA Ch02：理性代理、PEAS 與代理架構階梯"
title_en: "AIMA Ch02: Rational Agents, PEAS, and the Agent Architecture Ladder"
title_short: AIMA Ch02 代理架構
summary: AI 的統一框架是「代理」：感測環境、依績效量度選行動；PEAS 刻劃任務，七維環境決定選哪種架構——從簡單反射到學習型五級。
summary_en: "The unifying AI framework is 'agent': perceive the environment, select actions to maximise a performance measure. PEAS describes the task; seven environment dimensions determine which architecture—simple reflex through learning agent—is appropriate."
links: []
---
## 是什麼 · What it is

**代理（Agent）** = 透過感測器感知環境、透過致動器行動的系統（AIMA 4th Ed. §2.1）。

**理性代理（Rational Agent, §2.2）**：對每一個可能的感知序列，選擇能最大化**績效量度（performance measure）**期望值的行動——以至今的感知序列及代理人內建的知識為依據。

> 理性 ≠ 全知（omniscience）。理性 = 在**現有資訊與計算資源**下做期望最好的選擇（bounded rationality）。若收集更多資訊能提升績效，理性代理應去收集——即**學習**。

::: en
An **agent** perceives its environment via sensors and acts via actuators (§2.1). A **rational agent** (§2.2) selects, for each possible percept sequence, the action that maximises its **performance measure** in expectation given available percepts and built-in knowledge. Rationality ≠ omniscience: a rational agent acts on the best available expected outcome and should gather more information when doing so improves performance.
:::

::: src
出處 Source：Russell & Norvig, *Artificial Intelligence: A Modern Approach*, 4th Ed., §2.1–2.2（pp. 55–60），作者改寫重述。Paraphrased from R&N AIMA 4th Ed. §2.1–2.2.
:::

---

**PEAS 框架（§2.3）**——設計代理前先回答四個問題：

| 要素 | 說明 | 自駕計程車範例 |
|---|---|---|
| **P**erformance | 績效量度：怎樣算成功 | 安全、合法、快速、乘客舒適、利潤 |
| **E**nvironment | 環境：代理人所在世界 | 道路、其他車輛/行人、天氣、號誌 |
| **A**ctuators | 致動器：可執行的動作 | 方向盤、油門、煞車、喇叭、顯示器 |
| **S**ensors | 感測器：接收環境資訊的管道 | 相機、光達、GPS、速度計、里程計 |

::: en
**PEAS** (§2.3): before designing an agent, specify **P**erformance measure, **E**nvironment, **A**ctuators, and **S**ensors. Example — self-driving taxi: P = safety/legality/speed/comfort/profit; E = roads/vehicles/pedestrians/traffic; A = steering/throttle/brakes/horn; S = cameras/lidar/GPS/speedometer.
:::

::: src
出處 Source：AIMA 4th Ed. §2.3（pp. 60–65），作者改寫重述。Paraphrased from R&N §2.3.
:::

---

**任務環境七維度（§2.3）**——決定要選哪種代理架構：

| 維度 | 選項 | 越難的方向 |
|---|---|---|
| 可觀察性 | 完全 / 部分 | 部分 → 需內部狀態 |
| 代理人數 | 單一 / 多 | 多 → 需博弈推理 |
| 確定性 | 確定 / 隨機（/ 策略性） | 隨機 → 需機率推論 |
| 情節性 | 情節 / 序列 | 序列 → 需規劃 |
| 動態性 | 靜態 / 動態（/ 半動態） | 動態 → 決策時環境在變 |
| 離散性 | 離散 / 連續 | 連續 → 需連續狀態方法 |
| 知識 | 已知 / 未知 | 未知 → 需探索/學習 |

自駕車 = 部分可觀察、多代理、隨機、序列、動態、連續、未知 → **最難象限**，需機率推論 + 規劃 + 強化學習。

::: en
The **seven environment dimensions** (§2.3) determine which algorithm/architecture fits: partially observable → need internal state; multi-agent → game-theoretic reasoning; stochastic → probability; sequential → planning; dynamic → decisions under time pressure; continuous → continuous-state methods; unknown → exploration/learning. Self-driving cars hit all the hard ends simultaneously.
:::

::: src
出處 Source：AIMA 4th Ed. §2.3（pp. 60–65），作者改寫重述。Paraphrased from R&N §2.3.
:::

---

**代理架構五級階梯（§2.4）**：

| 架構 | 核心 | 適用環境 |
|---|---|---|
| 簡單反射（Simple Reflex） | condition-action 規則，只看當前感知 | 完全可觀察 + 無記憶需求 |
| 基於模型反射（Model-based Reflex） | 維護**內部世界模型**補部分可觀察 | 部分可觀察 |
| 基於目標（Goal-based） | 目標 + 搜尋/規劃決定行動序列 | 需達成明確目標 |
| 基於效用（Utility-based） | 效用函數取捨多目標/不確定性 | 多目標衝突或隨機結果 |
| 學習型（Learning） | 以上任一架構 + **學習元件**，從經驗改進 | 未知/非穩態環境 |

> 學習型不是獨立類別，而是**任何架構 + 學習元件**的疊加。

::: en
The **five-level architecture ladder** (§2.4): **Simple Reflex** (condition-action rules, no memory); **Model-based Reflex** (internal world model for partial observability); **Goal-based** (search/planning to reach goals); **Utility-based** (utility function to trade off competing objectives); **Learning agent** (any architecture + learning component that improves with experience). Learning agents are not a separate category — they are an overlay on any of the above.
:::

::: src
出處 Source：AIMA 4th Ed. §2.4（pp. 66–75），作者改寫重述。Paraphrased from R&N §2.4.
:::

## 為什麼重要 · Why it matters

AIMA Ch02 是整本書的**全景索引**：後面每一章（搜尋、邏輯、機率、規劃、學習、強化學習）都是「讓代理在某種環境維度組合下理性行動」的工具。

考試策略：遇到「描述某系統的代理設計」→先填 PEAS → 判定七維度 → 由難易選架構。部分可觀察 + 隨機 → 信念狀態 / MDP；多代理 → 對抗搜尋/機制設計。

**代理設計範例（PREP 論述結構）**

> **Point（論點）**：「外送機器人」在最難維度組合下，需要學習型 + 效用型架構。
>
> **Reason（理由）**：環境維度直接決定演算法工具——部分可觀察逼出內部模型，隨機逼出機率推論，序列性逼出規劃，多代理逼出博弈推理；一個環境若同時觸發多個「難」軸，架構就必須疊加對應能力。
>
> **Example（例證）**：
>
> | PEAS 要素 | 外送機器人 |
> |---|---|
> | **P**erformance | 準時送達、零碰撞、最短路徑、低電耗 |
> | **E**nvironment | 街道、行人、車輛、紅綠燈、天候 |
> | **A**ctuators | 馬達、轉向、剎車、蜂鳴器 |
> | **S**ensors | GPS、相機、距離感測、里程計 |
>
> 七維度判定：**部分可觀察**（無法看到所有行人意圖）、**多代理**（其他車輛/行人）、**隨機**（天候/行人路徑不可預期）、**序列**（路線決策影響後續）、**動態**（即時交通持續變化）、**連續**（位置/速度）、**未知**（首次跑的新路段）→ 7/7 全命中難側。
>
> 架構選型：簡單反射不夠（部分可觀察）→ 需**基於模型**（維護世界狀態）；多目標衝突（速度 vs 安全）→ 需**效用函數**；新環境動態未知 → 需**學習元件**。最終：**學習型效用代理 + 信念狀態 + 規劃**。
>
> **Point（結論）**：PEAS → 七維 → 架構這條流程，讓申論題有系統性骨幹，不必靠直覺列舉；每個維度都對應一個「不夠就升架構」的充分理由。

LLM agent 的現代對應：感知 = prompt/工具回傳，行動 = 工具呼叫，記憶 = context/向量庫，學習 = fine-tuning/RLHF。ReAct（推理+行動交錯）正是本章「基於目標 + 學習型」在 LLM 時代的體現。

::: en
Exam strategy for "describe the agent design of a system" — use the **P-R-E-P** structure:

**Point**: A food-delivery robot operating in a fully hard environment requires a learning + utility-based architecture.

**Reason**: Environment dimensions directly map to algorithm needs — partial observability demands an internal model; stochasticity demands probabilistic reasoning; sequential decisions demand planning; multi-agent settings demand game-theoretic reasoning. When multiple "hard" dimensions fire simultaneously, the architecture must stack corresponding capabilities.

**Example** — Food Delivery Robot: P = on-time/collision-free/shortest path/low battery; E = streets/pedestrians/vehicles/traffic lights/weather; A = motors/steering/brakes/horn; S = GPS/cameras/range sensors/odometer. All 7 dimensions hit the "hard" end: partially observable, multi-agent, stochastic, sequential, dynamic, continuous, unknown. Architecture chain: simple reflex insufficient → model-based (track world state) → utility (trade off speed vs safety) → learning (handle unknown routes). Result: **learning + utility-based agent with belief state and planning**.

**Point**: The PEAS → dimensions → architecture pipeline gives exam answers a systematic skeleton rather than an ad-hoc list; each hard dimension is a justified reason to move one step up the architecture ladder.
:::

::: src
出處 Source：AIMA 4th Ed. §2.1–2.4（pp. 55–75）及作者觀點整合。Author's synthesis based on R&N §2.1–2.4.
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

**jsurrea AIMA Visualizations — Chapter 02** 提供 6 個互動模組，把本章核心概念帶進可操作的動態環境。下方為內嵌於本站的即時版本，可直接操作：

<figure class="lesson-hero" style="margin-top:14px">
<iframe src="/acrobuster-lessons/aima-viz/chapter-02/" title="AIMA Ch02 互動視覺化 (jsurrea, MIT)" loading="lazy" style="width:100%;height:760px;border:3px solid #182046;border-radius:14px;background:#0A0A0F" allowfullscreen></iframe>
<figcaption>↑ 現場操作：切換三種評分規則看理性如何被績效定義扭曲、用 PEAS Builder 填五種代理、拖七維度難度條看架構推薦、逐級看五種代理架構、並排比較簡單反射 vs 模型式吸塵代理。載不出就<a href="/acrobuster-lessons/aima-viz/chapter-02/" target="_blank" rel="noopener">另開新視窗</a>。此動畫由 <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a>（MIT）建置後內嵌於本站，非本站作者原創。<span class="en">Interact live: toggle three performance measures to see how the definition drives behaviour, fill PEAS for five agents, slide the seven-dimension difficulty bars for an architecture recommendation, browse the five agent-architecture tiers, and compare simple-reflex vs model-based vacuum agents side by side. If it does not load, <a href="/acrobuster-lessons/aima-viz/chapter-02/" target="_blank" rel="noopener">open in a new tab</a>. Built from <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a> (MIT) and self-hosted here; not this author's original work.</span></figcaption>
</figure>

下表為各模組導覽：

| # | 模組 | 核心互動 | 關鍵學習點 |
|---|---|---|---|
| 1 | **Rationality & Performance Measures** | 切換三種評分規則 × 四種初始狀態 | ①「+1/clean room」→正確；②「+10/Suck」→ King Midas 誘因扭曲；③「−1/action」→代理選 NoOp 躺平。理性≠好績效，**績效定義決定一切** |
| 2 | **PEAS Framework Builder** | 點選 5 種代理（Taxi/醫療/影像/購物/西洋棋）→即時渲染 4 欄表格 | 練習「先填 PEAS 再設計」的工程直覺；看各欄如何因任務而異 |
| 3 | **Environment Properties** | ①書中範例 + 難度條；②🔧自訂七維度 → 自動推薦架構 | 七維度難易如何映射到架構選型；`n/7 hard` 視覺化讓「越難越往上爬」直觀呈現 |
| 4 | **Agent Type Explorer** | 點選五級架構查組件與範例 | 每級「多了什麼」（+model / +goals / +utility / +learning）逐層累積 |
| 5 | **Vacuum World — Simple Reflex** | play/pause/step；調初始狀態看不同路徑 | Condition-action 規則的極限：完全可觀察才有效；若遮蔽一格即失敗 |
| 6 | **Vacuum World — Model-Based** | 與模組 5 並排對比 | 內部模型如何彌補部分可觀察缺口；兩者行為差異清楚說明「模型」的價值 |

**設計特點**：每組件均含教學說明文字 + 可逐步播放的動畫 + 鍵盤導航；評分動畫特別適合解釋「理性代理不是最優解，是期望最優解」。

::: en
The jsurrea AIMA Visualizations site (chapter-02) has six interactive modules: (1) **Rationality & Performance Measures** — toggle three scoring rules (correct / King Midas perverse-incentive / action-minimising misalignment) across four initial states to see how the performance measure definition drives agent behaviour; (2) **PEAS Framework Builder** — click five canonical agents to explore their four-column PEAS tables; (3) **Environment Properties** — classify book examples by their seven dimensions, or build a custom environment and get an architecture recommendation; (4) **Agent Type Explorer** — browse all five architecture tiers with component lists and real-world examples; (5–6) **Vacuum World (Simple Reflex vs Model-Based)** — step-by-step animation comparing the two architectures side by side, illustrating exactly how an internal world model compensates for partial observability.
:::

::: src
出處 Source：jsurrea, *AIMA Visualizations*, Chapter 02 — Intelligent Agents，開源 MIT，`github.com/jsurrea/aima-visualizations`（2026-11-22 閱覽），作者觀點重述。Open-source MIT project; author's paraphrase of visualisation content.
:::

## 練習題與解答 · Exercises & Answers

題目取自開源題庫 **aimacode/aima-exercises（MIT）** Ch2。這四題正好覆蓋本章四個最常考的觀念點：理性的時間相依性、理性≠全知/全勝、agent function vs. program、以及架構分類。**出處分級**：練習 2.1 / 2.4 題庫**僅有社群解、無官方作者解**，本卡解為作者推導；2.8 / 2.10 題庫有官方作者解 authorsanswer，本卡多數小題與官方一致，但各有**一處 ⚠️ 與官方分歧並已誠實標示**（2.8 (d) 程式數官方 2ⁿ vs 本卡嚴謹計數；2.10 分類官方「簡單反射」vs 本卡「反射↔基於模型邊界」較細）。

**練習 2.1 — 若績效量度只看前 T 步，證明理性代理的行動可能不只取決於環境狀態,還取決於「現在是第幾步」。** 〔社群解 community；本卡解為作者推導〕

> **論證**：有限且在縮短的視界(horizon)讓最佳行動在**同一個環境狀態**下隨剩餘步數而變。<br>
> **例子**：某狀態下代理可選 (A)「立刻拿小獎勵 +1」或 (B)「做一個 5 步後才兌現 +10 的佈局」。若 t 離 T 還遠(剩 >5 步)→ 理性選 B；若 t 已逼近 T(剩 <5 步)→ 大獎勵落在 T 之後不被計分 → 理性翻轉成選 A。**同狀態、不同時步 → 不同最佳行動。**<br>
> **結論**:所以理性 agent function 的輸入必須含「時步(或剩餘步數)」,不能只看當前感知。形式上:agent function 是從感知**序列**映到行動,時步隱含在序列長度裡;有限視界下最佳策略是**非穩態(non-stationary)**的。

**練習 2.4 — 判斷真偽(節錄四小題)。** 〔社群解 community；本卡解為作者推導〕

> **(1)「只能感知部分狀態的代理不可能是完美理性的。」→ 假。** 理性是相對於「給定感知下可達成的期望最佳」。部分可觀察會**壓低可達成的績效上限**,但代理仍能相對那個上限完美理性。反例:看不到另一格的吸塵代理,對自己的感知仍可做期望最佳動作。**完美理性 ≠ 全知。**<br>
> **(2)「存在沒有任何純反射代理能理性行動的任務環境。」→ 真。** 任何需要記憶/狀態的環境即是。例:移動要扣分的吸塵世界(ex 2.13)——純反射代理(當前感知→動作、無狀態)無從得知另一格是否已清,只能繼續移動(白扣分)或冒險留髒;沒有無狀態映射是理性的。<br>
> **(8)「在不可觀察的環境裡,每個代理都是理性的。」→ 假。** 不可觀察不等於「怎麼做都行」。即使零感知,一條固定動作序列仍有好壞之分;理性代理挑期望績效最高的序列(無感測吸塵:[Suck, Right, Suck] 保證兩格都清;什麼都不做就不理性)。<br>
> **(9)「完美理性的撲克代理永不輸。」→ 假。** 理性是最大化**期望**結果;撲克有隨機(發牌)與隱藏資訊,即使最佳策略也會因變異數輸掉個別牌局。**理性 ≠ 保證獲勝**(呼應本卡「理性≠全知」與 ex 5.7 的「保證 vs 剝削」)。

**練習 2.8 — agent function 與 agent program 的差別(五小題)。** 〔✅ 官方作者解 authorsanswer；(a)(b)(c)(e) 一致，⚠️ (d) 程式數與官方分歧（已內文標示）〕

> **(1) 同一個 agent function 能否有多個 program 實作?能。** function 是「外部輸入→輸出」的映射;多種 program 可算出同一映射。例:簡單反射吸塵代理寫成**查表**,或寫成**兩條 if 規則**——外部行為(function)完全相同。<br>
> **(2) 有沒有任何 program 都無法實作的 agent function?有。** agent function 是從感知序列(可數無限的定義域)到行動的映射,這種函數有**不可數**多個,而 program 只有**可數**多個 → 絕大多數 function 不可計算。具體如「當且僅當某任意程式停機時才做 X」(訴諸停機問題)就無法實作。<br>
> **(3) 固定機器架構下,每個 program 是否恰好實作一個 agent function?是。** 確定性 program 在固定架構上,對每段輸入歷史都有明確輸出 → 恰一個 function。(前提:若用到隨機或讀時鐘,得把它們算進「架構」;架構一固定,function 就固定。)<br>
> **(4) 架構有 n 位元儲存,有多少種 program?** 設有 P 種感知、A 種動作。program ＝ 從「(2ⁿ 個記憶狀態 × P 種感知)」映到「(2ⁿ 個新狀態 × A 種動作)」的函數,數目 ＝ **(A·2ⁿ)^(P·2ⁿ)**。關鍵教學點:這對 n 是**雙重指數**——少少幾個位元就撐出天文數字般多的 program。<br>
> ⚠️ **與官方解的差異（誠實標示）**：aima-exercises 官方解此題僅寫 **2ⁿ**（實為「可區分的記憶狀態數」,被當成程式數）；本站保留更嚴謹的組合計數 **(A·2ⁿ)^(P·2ⁿ)**＝所有「(狀態×感知)→(狀態×動作)」轉移表的數目。官方「2ⁿ」偏簡化、學界亦多質疑,此處標明差異供參。<br>
> **(5) program 不變、機器加速兩倍,agent function 會變嗎?** 在**靜態**環境不變(同輸入→同輸出)。但在**動態/即時**環境**會變**——agent function 是在真實時間上對感知序列定義的;跑快兩倍 → 在不同的真實時刻感知與行動,外部實現的行為因而不同。這正是「動態環境裡時間也是感知的一部分」。

**練習 2.10 — 溫控器(±3°C 死區)是簡單反射、基於模型反射、還是基於目標代理?** 〔✅ 官方作者解 authorsanswer；⚠️ 本卡分類較官方細（已內文標示）〕

> **核心是簡單反射**:動作只靠當前感知(溫度相對設定值)的 condition-action 規則——「溫度 ≤ 設定−3 → 開爐;溫度 ≥ 設定+3 → 關爐」。<br>
> **但死區(hysteresis)使它多帶「一個位元」的狀態**:在 [設定−3, 設定+3] 區間內,它維持**先前的開/關動作**,這個「目前爐子開著還是關著」就是內部狀態 → 嚴格說是**最小的基於模型反射代理**(1 bit 狀態)。<br>
> **絕不是基於目標**:設定值是**寫死在反射規則裡**,沒有被表徵成「目標」去搜尋/規劃達成。<br>
> ⚠️ **與官方解的差異（誠實標示）**：官方解把溫控器直接歸為**簡單反射代理**；本站同意「核心是簡單反射」,但指出 ±3° 死區(hysteresis)需記住「目前開/關」1 bit → 嚴格說是**最小的基於模型反射**。此為更細緻的分類、非與官方矛盾,在此標明。<br>
> 教學點:這題把架構階梯的頭兩級(簡單反射↔基於模型)擺在一個日常裝置上——「要不要記住一點點過去」正是兩級的分界線,呼應本卡「部分可觀察→需內部狀態」。

::: en
Questions from the open-source **aimacode/aima-exercises (MIT)** Ch2; answers are the author's own derivations from AIMA §2.2–2.4, covering the four most-examined ideas: time-dependence of rationality, rationality ≠ omniscience/winning, agent function vs. program, and architecture classification. **2.1 — Finite horizon T:** a finite, shrinking horizon makes the optimal action at the *same* environment state depend on steps remaining. E.g. "take +1 now" vs "set up a +10 that pays in 5 steps": far from T → set up; within 5 of T → the big payoff falls outside the measured window, so grab +1. Same state, different time step → different optimal action; hence the agent function needs the time step (the optimal policy is *non-stationary*). **2.4 — True/False (selected):** (1) "A partially-sensing agent cannot be perfectly rational." **False** — rationality is relative to the achievable expected best given percepts; partial observability lowers the ceiling but the agent can still be perfectly rational relative to it (perfect rationality ≠ omniscience). (2) "Some environments admit no rational pure-reflex agent." **True** — any environment needing memory, e.g. the movement-penalty vacuum: a stateless percept→action map can't know whether the other square is already clean. (8) "Every agent is rational in an unobservable environment." **False** — even with no percepts a fixed action sequence has quality; the rational agent picks the best (sensorless vacuum: [Suck, Right, Suck] guarantees both clean). (9) "A perfectly rational poker agent never loses." **False** — rationality maximises *expected* outcome; stochastic deals + hidden info mean even optimal play loses hands to variance. **2.8 — function vs program:** (1) Multiple programs for one function? **Yes** (lookup table vs two if-rules realise the same reflex map). (2) Functions no program can implement? **Yes** — uncountably many functions from percept sequences, only countably many programs; most are uncomputable (e.g. one encoding the halting problem). (3) On a fixed architecture, one program → exactly one function? **Yes** (a deterministic program gives a well-defined output per input history). (4) With n storage bits, P percepts, A actions: a program maps (2ⁿ states × P percepts) → (2ⁿ states × A actions), so there are **(A·2ⁿ)^(P·2ⁿ)** programs — *doubly exponential* in n. (Note: the official aima-exercises answer gives a terse *2ⁿ* here, really the number of distinguishable memory states; we keep the rigorous transition-table count and flag the divergence.) (5) Double the speed, same program — does the function change? **No in a static environment; yes in a dynamic/real-time one**, since the function is defined over real-time percept sequences. **2.10 — Thermostat (±3° deadband):** essentially a **simple reflex agent** (condition-action rules on current temperature), but the hysteresis keeps **one bit of state** (current furnace on/off) between −3 and +3, making it a *minimal* model-based reflex agent; it is **not** goal-based (the setpoint is wired into reflex rules, not represented as a goal to plan toward). It sits exactly on the simple-reflex ↔ model-based boundary: "must it remember a little of the past?" (Note: the official answer classifies it simply as a *simple reflex agent*; we keep the finer hysteresis-based reading and flag the divergence — a refinement, not a contradiction.)
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）Ch2 ex_1 / ex_4 / ex_8 / ex_10（2026-12-28 核對官方解狀態）。**ex_1 / ex_4 僅社群解、無官方**，本卡解為作者依 §2.2–2.4 推導；**ex_8 / ex_10 題庫有官方作者解 authorsanswer，本卡多數與官方一致**，惟各有一處已內文誠實標示的 ⚠️ 分歧：2.8 (d) 程式數官方寫 2ⁿ（可區分記憶狀態數）、本卡採更嚴謹 (A·2ⁿ)^(P·2ⁿ)；2.10 官方歸「簡單反射」、本卡指出 ±3° 死區需 1 bit 狀態→「最小基於模型反射」較細（refinement 非矛盾）。Questions © aima-exercises (MIT); ex_8/10 match the official authorsanswer except one flagged divergence each, ex_1/4 community-only (author-derived).
:::

---

## 一句話帶走 · Takeaway

PEAS 先填、七維度判環境、五級架構選設計；越難（部分可觀察 + 隨機 + 動態）就往架構階梯上爬。整個 AIMA 都是這張表的具體化。

::: en
Fill PEAS first, classify environment dimensions second, pick architecture tier third. The harder the environment (partially observable + stochastic + dynamic), the higher up the ladder you go. All of AIMA is an elaboration of this single table.
:::
