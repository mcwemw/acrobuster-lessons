---
id: "111"
slug: aima-ch09-inference-fol
tag: AI/AIMA
title: "AIMA Ch09：一階邏輯推論——Ch8 買到量化，Ch9 付帳；用「提升（lifting）」保留變數、合一即時綁定，別把 ∀ 攤成無窮多命題"
title_en: "AIMA Ch09: Inference in First-Order Logic — Ch8 Bought Quantification, Ch9 Pays the Bill; Lifting Keeps Variables and Binds On Demand Instead of Expanding ∀ into Infinitely Many Propositions"
title_short: AIMA Ch09 一階推論
summary: 我的統整觀點：Ch8 用「換本體論承諾」買到量化（∀／∃），但帳單在 Ch9 來——怎麼在不被無窮多 ground 實例淹死的情況下真的推論出東西。最笨的辦法是命題化（propositionalization）：把每條 ∀ 用全稱實例化攤成所有 ground 句子，再丟給命題求解器；可是只要有函數符號，Herbrand 宇宙就無窮大，攤不完。全章的主角是提升（lifting）：保留變數，用合一（unification）在推論時「即時綁定」只綁證明需要的那一步——廣義 Modus Ponens（GMP）就是提升版的推論規則。由此長出三台引擎：①前向鏈結（資料驅動，從事實往前推到不動點，Datalog）；②後向鏈結（目標驅動，從查詢往回長證明樹，Prolog）；③解消反駁（把 KB∪¬目標 化成 CNF、用單一解消規則推出空子句 ⊥；需要 Skolem 化去掉 ∃）。代價仍在：一階蘊涵只半可判定。一句話：lifting 就是「別把整個 KB ground 出來，只綁你需要的」——這正是 lazy/on-demand binding（RAG retrieve-top-k）與「反證找 ⊥」驗證思路的祖先。
summary_en: "My unifying view: Ch8 bought quantification (∀/∃) by changing the ontological commitment, but the bill arrives in Ch9 — how to actually infer without drowning in infinitely many ground instances. The naive way is propositionalization: use Universal Instantiation to expand every ∀ into all ground sentences and hand them to a propositional solver; but the moment function symbols appear, the Herbrand universe is infinite and you can never finish expanding. The hero of the chapter is lifting: keep variables and use unification to bind on demand — only the step the proof needs — with Generalized Modus Ponens (GMP) as the lifted inference rule. From it grow three engines: (1) forward chaining (data-driven, propagate facts to a fixed point, Datalog); (2) backward chaining (goal-driven, grow a proof tree back from the query, Prolog); (3) resolution refutation (convert KB∪¬goal to CNF and derive the empty clause ⊥ with a single rule; needs Skolemization to remove ∃). The price persists: first-order entailment is only semi-decidable. In one line: lifting means 'don't ground the whole KB — bind only what you need,' the ancestor of lazy/on-demand binding (RAG retrieve-top-k) and of the 'assume the opposite, derive ⊥' style of verification."
links: []
---
## 🦞 5A10 縱貫導覽 · 5A10's Through-Line

**🦞 嗨，我是 5A10。** 進這一章前，先看它在整套 AIMA 的位置——這是一條連續的故事：

<figure class="lesson-hero" style="margin:8px 0 14px">
<svg viewBox="0 0 720 248" width="100%" role="img" aria-label="5A10 的 AIMA 縱貫導覽:第8章一階邏輯買到量化 全稱 存在,第9章要付帳——怎麼在不被無窮多 ground 實例淹死的情況下真的推論。這一章的鑰匙是提升 lifting:保留變數、用合一即時綁定,只綁證明需要的那一步;廣義 Modus Ponens 是它的一次心跳。由此長出三台引擎:前向鏈結、後向鏈結、解消反駁。右邊接往第10章規劃。5A10 在最左邊帶路。">
<rect x="0" y="0" width="720" height="248" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">5A10 的 AIMA 縱貫導覽：Ch8 買到量化，Ch9 付帳</text>
<g font-family="Helvetica,Arial,sans-serif">
<image href="../assets/acro-5a10.png" x="16" y="96" width="70" height="78"/>
<text x="51" y="188" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">5A10 帶路</text>
<line x1="96" y1="120" x2="704" y2="120" stroke="#2A335E" stroke-width="3"/>
<!-- left -->
<rect x="104" y="84" width="176" height="74" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="192" y="106" text-anchor="middle" fill="#F5F7FC" font-size="11.5" font-weight="700">Ch8 一階邏輯（表示）</text>
<text x="192" y="125" text-anchor="middle" fill="#8892b0" font-size="10">換本體論承諾</text>
<text x="192" y="141" text-anchor="middle" fill="#9fd9b0" font-size="10">買到量化 ∀／∃</text>
<!-- transition -->
<path d="M282,120 H312" fill="none" stroke="#F2C14E" stroke-width="2.5" marker-end="url(#tl9)"/>
<defs><marker id="tl9" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#F2C14E"/></marker></defs>
<text x="330" y="66" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">帳單：怎麼真的推論？</text>
<!-- center -->
<rect x="316" y="78" width="226" height="86" rx="10" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="429" y="99" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">Ch9 一階推論【你在這】</text>
<text x="429" y="117" text-anchor="middle" fill="#cfe8d6" font-size="9.5">鑰匙＝提升 lifting：保留變數</text>
<text x="429" y="132" text-anchor="middle" fill="#9fd9b0" font-size="9.5">用合一即時綁定（GMP 是心跳）</text>
<text x="429" y="150" text-anchor="middle" fill="#9fd9b0" font-size="9.5">三引擎：前向 · 後向 · 解消反駁</text>
<!-- right -->
<path d="M544,120 H574" fill="none" stroke="#6b76a8" stroke-width="2.5" marker-end="url(#tr9)"/>
<defs><marker id="tr9" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#6b76a8"/></marker></defs>
<rect x="578" y="86" width="120" height="70" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="638" y="110" text-anchor="middle" fill="#c9d2f0" font-size="11" font-weight="700">Ch10 規劃</text>
<text x="638" y="128" text-anchor="middle" fill="#8892b0" font-size="9.5">邏輯→行動</text>
<text x="638" y="144" text-anchor="middle" fill="#8892b0" font-size="9.5">往後延伸</text>
</g>
</svg>
<figcaption style="font-size:12px;color:#8892b0;margin-top:4px">Ch8 用「換本體論承諾」買到量化（∀／∃）；Ch9 付帳——怎麼不被「∀x 其實是無窮多實例」淹死。答案是提升（lifting）：保留變數、用合一只綁證明需要的那一步，再分成前向／後向／解消三台引擎。</figcaption>
</figure>

本章對應 **R&N 3rd ed. 第 9 章 Inference in First-Order Logic**（4th ed. 同為 Ch9）。以下把「命題化 vs 提升 → 合一／GMP → 三台引擎」走一遍，並用萌蝦家族養殖場把同一個知識庫跑過三台引擎。

::: en
**Hi, I'm 5A10.** Ch8 bought quantification (∀/∃) by changing the ontological commitment; Ch9 pays the bill — how to actually infer without drowning in the fact that "∀x is really infinitely many instances." The key is *lifting*: keep variables and bind on demand with unification, only the step the proof needs — Generalized Modus Ponens is its single heartbeat. From it grow three engines: forward chaining, backward chaining, resolution refutation. This is R&N Ch9 (same in 3rd and 4th ed.).
:::

::: src
來源：Russell & Norvig, *AIMA* 3rd ed., Ch 9「Inference in First-Order Logic」。互動視覺化：jsurrea/aima-visualizations（MIT）。練習題：aimacode/aima-exercises（MIT）Ch9。本卡導覽觀點、縱貫線、SVG 圖與萌蝦家族演練為 5A10 原創；第三方素材僅作引據。
:::

## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/111-aima-ch09-inference-fol.png?v=1" alt="ACROBUSTER AIMA Ch09 圖卡：一階邏輯推論。Ch8 買到量化、Ch9 付帳——怎麼不被無窮 ground 實例淹死。核心＝lifting(提升)：保留變數、用合一即時綁定，別把 ∀ 攤成無窮多 ground 命題。三台引擎：①前向鏈結(資料驅動 Datalog)②後向鏈結(目標驅動 Prolog)③解消反駁(否定目標→化 CNF→單一規則推出空子句 ⊥；Skolem 去 ∃)。代價：蘊涵只半可判定(能證終證出；不成立者可能不停機)。lifting＝lazy/on-demand binding；解消反駁＝反證找 ⊥。" />
<figcaption>一階推論的主角是「提升（lifting）」：保留變數、用合一即時綁定，別把 ∀ 攤成無窮多 ground 命題。三台引擎：前向鏈結、後向鏈結、解消反駁。<span class="en">The hero of first-order inference is lifting: keep variables and bind on demand with unification, instead of expanding ∀ into infinitely many ground propositions. Three engines: forward chaining, backward chaining, resolution refutation.</span></figcaption>
</figure>

**命題化 vs 提升（§9.1）**——有了 ∀／∃（Ch8），第一個問題是「怎麼拿它們做推論」。兩條路：

| 路線 | 做法 | 問題 |
|---|---|---|
| **命題化 Propositionalization** | 用**全稱實例化（UI）**把 `∀x P(x)` 攤成每個 ground 項的 `P(a)、P(b)…`；用**存在實例化（EI）**把 `∃x P(x)` 換成**一個新 Skolem 常數** `P(k)`，再丟給命題求解器 | 有函數符號時 **Herbrand 宇宙無窮大**（`Father(Father(John))…`），攤不完 |
| **提升 Lifting** | **保留變數**，用**合一**在推論時只綁「證明需要的那一步」；**廣義 Modus Ponens（GMP）** 就是提升版規則 | 需要正確的合一與 occurs-check，但**不展開無窮集合** |

> 我的統整：Ch8 用「換本體論承諾」買到量化——但**帳單在 Ch9 來**。量化很強，可是一旦要**真的推論**，你得面對「`∀x` 其實代表無窮多個實例」這件事。命題化是最直覺的笨辦法：把 ∀ 全攤開變回命題邏輯（Ch7 已會解）。問題是 **Herbrand 定理只保證「若蘊涵則有限步可證」，不保證你攤到第幾步會停**——有函數符號時實例集合無窮。**提升（lifting）** 是全章的鑰匙：**別把整個 KB ground 出來，用合一只綁你需要的那一步。** UI／EI 是「展開」，合一是「即時綁定」；前者爆炸，後者精省。這條「展開 vs 綁定」的分野，之後會一路貫穿前向、後向、解消三台引擎。

::: en
**Propositionalization vs lifting (§9.1).** With ∀/∃ in hand (Ch8), the first question is how to infer with them. Two routes: *propositionalization* uses Universal Instantiation (UI) to expand `∀x P(x)` into `P(a), P(b), …` for every ground term and Existential Instantiation (EI) to replace `∃x P(x)` with *one new Skolem constant* `P(k)`, then calls a propositional solver — but with function symbols the *Herbrand universe is infinite* (`Father(Father(John))…`), so expansion never finishes. *Lifting* instead *keeps variables* and uses unification to bind only the step the proof needs; Generalized Modus Ponens (GMP) is the lifted rule. My point: Ch8 bought quantification by changing the ontological commitment — but *the bill arrives in Ch9*. The naive way is to expand ∀ back into propositional logic (which Ch7 can already solve), but Herbrand's theorem only guarantees *if entailed, provable in finitely many steps* — not that you know when to stop, and with functions the instance set is infinite. **Lifting is the chapter's key: don't ground the whole KB — bind only what you need, with unification.** UI/EI "expand"; unification "binds on demand"; the former explodes, the latter is frugal. This "expand vs bind" split runs through all three engines below.
:::

::: src
出處 Source：Russell & Norvig, *AIMA* 3rd ed., §9.1（propositional vs first-order inference；UI/EI；Herbrand & propositionalization），作者改寫重述與統整。「命題化＝展開爆炸 vs lifting＝即時綁定」為作者論述軸。Paraphrased/synthesised from R&N §9.1; the "expand-and-explode vs bind-on-demand" axis is the author's framing.
:::

---

**合一與廣義 Modus Ponens（§9.2）**——提升要能運作，靠兩件事：合一把模板對齊、GMP 一次套用一條規則。

- **合一 UNIFY(p, q)=θ**：找**最一般合一子（MGU）**，使 `pθ = qθ`。`Knows(John, x)` 與 `Knows(y, Mother(y))` 合一得 `θ={y/John, x/Mother(John)}`。**occurs-check**：`x` 不能綁到含 `x` 的項（如 `Knows(x,x)` 對 `Knows(y, Father(y))` 失敗，否則 `x=Father(x)` 無窮）。
- **廣義 Modus Ponens（GMP）**：對規則 `p₁∧…∧pₙ ⇒ q` 與已知 `p₁'…pₙ'`，若存在 θ 使每個 `pᵢθ = pᵢ'θ`，則推出 `qθ`。這就是把命題 Modus Ponens **提升**成「帶變數、用合一對齊前提」的版本。
- 要高效：需要**標準化分離（standardizing apart，把不同句子的變數改名避免撞名）** 與（可選的）**索引**（把可能合一的子句找出來，別線性掃全 KB）。

> 我的統整：**合一就是 lifting 的引擎，GMP 是它的一次心跳。** 命題 Modus Ponens 要「字面完全相同」才能接；GMP 放寬成「**能合一就能接**」，於是一條帶變數的規則可以**一次**服務無窮多實例——這正是 Ch8「一條量化公理替代指數多命題」在**推論層**的兌現。我想接的橋：GMP 的「前提用合一對齊、再綁定輸出」就是今天**工具呼叫**裡「把函式簽章的參數綁到檢索到的值、再執行」的同構動作；標準化分離則對應**變數作用域隔離**（別讓兩次呼叫的 `x` 互相污染）。經典 AI 把這套做成**可證明正確**；生成式時代我們用 schema 驗證去近似同一件事。

::: en
**Unification and Generalized Modus Ponens (§9.2).** Lifting runs on two things: unification aligns templates, GMP applies one rule at a time. *UNIFY(p,q)=θ* finds the most general unifier so `pθ=qθ`: `Knows(John,x)` and `Knows(y,Mother(y))` give `θ={y/John, x/Mother(John)}`; the *occurs-check* forbids binding `x` to a term containing `x` (`Knows(x,x)` vs `Knows(y,Father(y))` fails, else `x=Father(x)` loops). *GMP*: for a rule `p₁∧…∧pₙ⇒q` and known `p₁'…pₙ'`, if some θ makes every `pᵢθ=pᵢ'θ`, infer `qθ` — propositional Modus Ponens *lifted* to "variables, premises aligned by unification." Efficiency needs *standardizing apart* (rename variables across sentences to avoid clashes) and optional *indexing* (fetch only clauses that might unify, not a linear scan). My point: **unification is lifting's engine and GMP its single heartbeat.** Propositional MP needs literal identity; GMP relaxes it to "if they unify, they connect," so one variable-carrying rule serves infinitely many instances *at once* — Ch8's "one axiom replaces exponentially many propositions," cashed out at the *inference* layer. A bridge I want to draw: GMP's "align premises by unification, then bind the output" is isomorphic to tool-calling today (bind a function signature's parameters to retrieved values, then execute); standardizing apart corresponds to *variable-scope isolation* (don't let two calls' `x` pollute each other). Classical AI made this *provably correct*; the generative era approximates the same with schema validation.
:::

::: src
出處 Source：AIMA 3rd ed. §9.2（unification & MGU；occurs-check；Generalized Modus Ponens；standardizing apart；indexing），作者改寫重述。「GMP＝工具呼叫參數綁定的同構」為作者原創論述。Paraphrased from R&N §9.2; the "GMP ≅ tool-call argument binding" bridge is the author's.
:::

---

**三台推論引擎（§9.3–9.5）**——提升之後，怎麼組織搜尋？三種互補策略：

- **前向鏈結（§9.3，資料驅動）**：從已知事實出發，反覆用 GMP 觸發規則、加入新事實，直到查詢被證明或到**不動點**（推不出新事實）。Datalog（無函數符號）保證**有限、多項式時間**終止。適合「事實一直進來、要推出所有後果」的場景。
- **後向鏈結（§9.4，目標驅動）**：從查詢出發，找**結論能和目標合一**的規則，遞迴去證每個前提，長出一棵**證明樹**（深度優先）。這就是 **Prolog／邏輯程式**的執行模型。適合「只想回答這一個查詢、別算無關的東西」。
- **解消反駁（§9.5，一條規則全包）**：把 KB 與**否定後的目標**全化成 **CNF 子句**（過程含 **Skolem 化**去掉 ∃、把蘊涵拆成析取），然後**只用一條解消規則**反覆消解互補字面，目標是推出**空子句 ⊥（矛盾）**。推出 ⊥ ⟺ 原目標被蘊涵。解消對一階邏輯是**反駁完備（refutation-complete）** 的。

> 我的統整：三台引擎其實是同一條搜尋，差在**從哪頭推、怎麼組織**。前向＝**eager／push**（先把能推的都推出來，像物化視圖）；後向＝**lazy／pull**（要什麼才算，像查詢時計算）——這組對立和系統設計裡 eager vs lazy、proactive vs reactive agent 是同一個。解消則把「證明」化約成**一條規則＋一個目標：找出 ⊥**。而解消的招式——**「假設結論不成立，推出矛盾」**——就是**反證法的機械化**。我想接的橋：這正是我做 trustworthy／驗證時那條 **X-driven 紀律**的祖先——**別只想著「確認它對」，要主動「找反例、推出矛盾」**；一個測試證不出 bug 不等於沒 bug，就像解消推不出 ⊥ 不等於目標不被蘊涵（可能只是還沒停機）。

::: en
**Three inference engines (§9.3–9.5).** After lifting, how do you organize the search? Three complementary strategies. *Forward chaining (§9.3, data-driven):* start from known facts, repeatedly fire rules via GMP adding new facts until the query is proved or you hit a *fixed point*; Datalog (no function symbols) guarantees *finite, polynomial-time* termination — good when facts stream in and you want all consequences. *Backward chaining (§9.4, goal-driven):* start from the query, pick rules whose *conclusion unifies with the goal*, recursively prove each premise, growing a *proof tree* depth-first — the execution model of *Prolog / logic programming* — good when you want just this one answer and nothing irrelevant. *Resolution refutation (§9.5, one rule for everything):* convert the KB and the *negated goal* to *CNF clauses* (including *Skolemization* to remove ∃ and turning implications into disjunctions), then use the *single resolution rule* to cancel complementary literals, aiming to derive the *empty clause ⊥ (contradiction)*; deriving ⊥ ⟺ the goal is entailed. Resolution is *refutation-complete* for FOL. My point: the three engines are one search differing in *which end you push from*. Forward = *eager/push* (derive everything derivable, like a materialized view); backward = *lazy/pull* (compute only on demand, like query-time evaluation) — the same opposition as eager vs lazy, proactive vs reactive agents. Resolution reduces "proof" to *one rule and one goal: find ⊥*. And resolution's move — *assume the conclusion fails, derive a contradiction* — is *proof by contradiction, mechanized*. A bridge I want to draw: this is the ancestor of my *X-driven verification* discipline — don't just try to *confirm* a claim, actively *hunt counterexamples and derive contradictions*; a test failing to find a bug ≠ no bug, just as resolution not yet deriving ⊥ ≠ goal not entailed (it may simply not have halted).
:::

::: src
出處 Source：AIMA 3rd ed. §9.3（forward chaining, Datalog）、§9.4（backward chaining, logic programming）、§9.5（resolution, CNF, Skolemization, refutation completeness），作者改寫重述。「前向/後向＝eager/lazy」「解消＝反證機械化＝X-driven 驗證祖先」為作者原創論述。Paraphrased from R&N §9.3–9.5; the "forward/backward = eager/lazy" and "resolution = mechanized refutation ≈ ancestor of X-driven verification" bridges are the author's.
:::

<figure style="margin:14px 0">
<svg viewBox="0 0 720 320" width="100%" role="img" aria-label="三台一階推論引擎流程對照。前向鏈結 9.3 資料驅動 eager push:從事實出發,反覆用 GMP 觸發規則、加入新事實,直到不動點;Datalog 無函數符號保證多項式時間終止。後向鏈結 9.4 目標驅動 lazy pull:從查詢出發,找結論能和目標合一的規則,遞迴證每個前提,長出深度優先證明樹;這是 Prolog 的執行模型。解消反駁 9.5 一條規則全包:把 KB 與否定後的目標化成 CNF 子句 含 Skolem 化去掉存在量詞,反覆消解互補字面,直到推出空子句 ⊥;反駁完備。底部:三者底層都是 lifting 加合一,差在搜尋方向;一階蘊涵只半可判定,成立終會證出、不成立可能不停機。">
<rect x="0" y="0" width="720" height="320" rx="14" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">三台引擎＝同一條搜尋，差在從哪頭推</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- forward -->
<rect x="16" y="44" width="222" height="218" rx="10" fill="#101c3a" stroke="#4FC3F7" stroke-width="1.5"/>
<text x="127" y="66" text-anchor="middle" fill="#4FC3F7" font-size="13" font-weight="700">前向鏈結 §9.3</text>
<text x="127" y="83" text-anchor="middle" fill="#cfe8d6" font-size="10">資料驅動 · eager／push</text>
<rect x="34" y="94" width="186" height="26" rx="6" fill="#0c1430" stroke="#415089"/>
<text x="127" y="111" text-anchor="middle" fill="#c9d2f0" font-size="10">① 從已知事實出發</text>
<text x="127" y="136" text-anchor="middle" fill="#8892b0" font-size="13">↓ GMP 觸發規則</text>
<rect x="34" y="144" width="186" height="26" rx="6" fill="#0c1430" stroke="#415089"/>
<text x="127" y="161" text-anchor="middle" fill="#c9d2f0" font-size="10">② 加入新事實，反覆</text>
<text x="127" y="186" text-anchor="middle" fill="#8892b0" font-size="13">↓ 推不出新的為止</text>
<rect x="34" y="194" width="186" height="26" rx="6" fill="#13351f" stroke="#34C759"/>
<text x="127" y="211" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">③ 到不動點</text>
<text x="127" y="238" text-anchor="middle" fill="#7fc7e8" font-size="9.5" font-weight="700">Datalog 多項式終止</text>
<text x="127" y="253" text-anchor="middle" fill="#8892b0" font-size="9">會算出你沒問的事實</text>
<!-- backward -->
<rect x="249" y="44" width="222" height="218" rx="10" fill="#101c3a" stroke="#34C759" stroke-width="1.5"/>
<text x="360" y="66" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">後向鏈結 §9.4</text>
<text x="360" y="83" text-anchor="middle" fill="#cfe8d6" font-size="10">目標驅動 · lazy／pull</text>
<rect x="267" y="94" width="186" height="26" rx="6" fill="#0c1430" stroke="#415089"/>
<text x="360" y="111" text-anchor="middle" fill="#c9d2f0" font-size="10">① 從查詢出發</text>
<text x="360" y="136" text-anchor="middle" fill="#8892b0" font-size="11">↓ 找結論能合一的規則</text>
<rect x="267" y="144" width="186" height="26" rx="6" fill="#0c1430" stroke="#415089"/>
<text x="360" y="161" text-anchor="middle" fill="#c9d2f0" font-size="10">② 遞迴證每個前提</text>
<text x="360" y="186" text-anchor="middle" fill="#8892b0" font-size="11">↓ 深度優先</text>
<rect x="267" y="194" width="186" height="26" rx="6" fill="#13351f" stroke="#34C759"/>
<text x="360" y="211" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">③ 長出證明樹</text>
<text x="360" y="238" text-anchor="middle" fill="#7ee0a0" font-size="9.5" font-weight="700">Prolog 的執行模型</text>
<text x="360" y="253" text-anchor="middle" fill="#8892b0" font-size="9">只碰與查詢相關的子句</text>
<!-- resolution -->
<rect x="482" y="44" width="222" height="218" rx="10" fill="#101c3a" stroke="#F2C14E" stroke-width="1.5"/>
<text x="593" y="66" text-anchor="middle" fill="#F2C14E" font-size="13" font-weight="700">解消反駁 §9.5</text>
<text x="593" y="83" text-anchor="middle" fill="#cfe8d6" font-size="10">一條規則全包</text>
<rect x="500" y="94" width="186" height="26" rx="6" fill="#0c1430" stroke="#415089"/>
<text x="593" y="111" text-anchor="middle" fill="#c9d2f0" font-size="9.5">① KB ∪ ¬目標 → CNF</text>
<text x="593" y="136" text-anchor="middle" fill="#8892b0" font-size="10.5">↓ Skolem 化去掉 ∃</text>
<rect x="500" y="144" width="186" height="26" rx="6" fill="#0c1430" stroke="#415089"/>
<text x="593" y="161" text-anchor="middle" fill="#c9d2f0" font-size="9.5">② 反覆消解互補字面</text>
<text x="593" y="186" text-anchor="middle" fill="#8892b0" font-size="11">↓ 一條解消規則</text>
<rect x="500" y="194" width="186" height="26" rx="6" fill="#3a1f1f" stroke="#E74238"/>
<text x="593" y="211" text-anchor="middle" fill="#f0a9a4" font-size="10" font-weight="700">③ 推出空子句 ⊥</text>
<text x="593" y="238" text-anchor="middle" fill="#e6cf92" font-size="9.5" font-weight="700">反駁完備 ⊥ ⟺ 蘊涵</text>
<text x="593" y="253" text-anchor="middle" fill="#8892b0" font-size="9">假設反面、推出矛盾</text>
<!-- bottom banner -->
<rect x="16" y="272" width="688" height="36" rx="8" fill="#131a3d" stroke="#2A335E"/>
<text x="360" y="289" text-anchor="middle" fill="#cfe8d6" font-size="10.5" font-weight="700">三者底層都是 lifting＋合一，差別只在搜尋的方向與組織</text>
<text x="360" y="303" text-anchor="middle" fill="#e39a95" font-size="9.5">代價：一階蘊涵只「半可判定」——成立者終會證出；不成立者可能永不停機</text>
</g>
</svg>
<figcaption style="font-size:12px;color:#8892b0;margin-top:4px">前向＝把能推的都推出來（物化視圖）；後向＝要什麼才算（查詢時計算）；解消＝否定目標、找 ⊥。三者是同一條搜尋的不同方向，底層都靠提升＋合一。</figcaption>
</figure>

### 🦞 萌蝦家族養殖場：同一個知識庫，跑過三台引擎

萌蝦養殖場有條規則：**大龍蝦且快脫殼的，該換大缸**。寫成一階邏輯 KB（變數 `x` 讓規則一次服務所有蝦，不用為每隻蝦各寫一條——這就是**提升**）：

```
規則 R1：大龍蝦(x) ∧ 快脫殼(x) ⇒ 該搬大缸(x)
規則 R2：殼變緊(x) ⇒ 快脫殼(x)
事實：  大龍蝦(5A10)、殼變緊(5A10)
查詢：  該搬大缸(5A10)？
```

**① 前向鏈結（資料驅動）**：從事實往前推。`殼變緊(5A10)` 觸發 R2（`θ={x/5A10}`）→ 得 `快脫殼(5A10)`；現在 `大龍蝦(5A10) ∧ 快脫殼(5A10)` 觸發 R1 → 得 `該搬大缸(5A10)`。沒有新事實可推 → **到不動點**，查詢順帶被證出。缺點：若場裡還有「滿分級」「恆錨」等蝦的事實，前向鏈結會把**牠們**的衍生結論也一併推出來（你沒問也算）。

**② 後向鏈結（目標驅動）**：從查詢 `該搬大缸(5A10)` 往回。只有 R1 的結論能和它合一（`θ={x/5A10}`）→ 轉成證兩個前提：`大龍蝦(5A10)`（**事實，✓**）與 `快脫殼(5A10)`；後者只有 R2 的結論能合一 → 轉成證 `殼變緊(5A10)`（**事實，✓**）。證明樹長完、深度優先，綁定 `x/5A10` 沿樹上傳。**全程不碰其他蝦**——這就是 lazy／pull。

**③ 解消反駁（否定目標、找 ⊥）**：先把 KB 化成子句、再把目標**取反**加進去：
```
C1：¬大龍蝦(x) ∨ ¬快脫殼(x) ∨ 該搬大缸(x)      (R1)
C2：¬殼變緊(x) ∨ 快脫殼(x)                       (R2)
C3：大龍蝦(5A10)      C4：殼變緊(5A10)
C5：¬該搬大缸(5A10)                              ← 否定後的目標
```
消解：C5 + C1（`x/5A10`）→ `¬大龍蝦(5A10) ∨ ¬快脫殼(5A10)`；再 + C3 → `¬快脫殼(5A10)`；再 + C2（`x/5A10`）→ `¬殼變緊(5A10)`；再 + C4 → **空子句 ⊥**。推出 ⊥ ⟺ 原查詢被蘊涵，`該搬大缸(5A10)` 得證。

把上面兩段「文字走查」畫成圖，一眼看出**後向＝從結論拆回事實的樹**、**解消＝把否定目標逐步消解到 ⊥ 的鏈**：

<figure style="margin:14px 0">
<svg viewBox="0 0 720 300" width="100%" role="img" aria-label="後向鏈結證明樹:從查詢 該搬大缸(5A10) 出發,用規則 R1 綁定 x=5A10,拆成兩個子目標 大龍蝦(5A10) 是事實直接成立、與 快脫殼(5A10);快脫殼再用 R2 綁定 x=5A10 拆成 殼變緊(5A10) 也是事實。深度優先,綁定沿樹上傳。">
<rect x="0" y="0" width="720" height="300" rx="14" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">後向鏈結：該搬大缸(5A10) 的證明樹（目標驅動，深度優先）</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- root goal -->
<rect x="266" y="42" width="188" height="36" rx="8" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="360" y="60" text-anchor="middle" fill="#9fd9b0" font-size="11" font-weight="700">查詢 該搬大缸(5A10)</text>
<text x="360" y="73" text-anchor="middle" fill="#cfe8d6" font-size="8.5">goal</text>
<!-- R1 split -->
<text x="360" y="98" text-anchor="middle" fill="#F2C14E" font-size="9.5" font-weight="700">用 R1，合一 {x/5A10}</text>
<path d="M330,78 C300,100 230,104 205,120" fill="none" stroke="#6b76a8" stroke-width="2"/>
<path d="M390,78 C420,100 490,104 515,120" fill="none" stroke="#6b76a8" stroke-width="2"/>
<!-- left child: fact -->
<rect x="112" y="122" width="186" height="38" rx="8" fill="#13351f" stroke="#34C759"/>
<text x="205" y="140" text-anchor="middle" fill="#9fd9b0" font-size="10.5" font-weight="700">大龍蝦(5A10)</text>
<text x="205" y="153" text-anchor="middle" fill="#7ee0a0" font-size="9">✓ 事實，立刻成立</text>
<!-- right child: subgoal -->
<rect x="422" y="122" width="186" height="38" rx="8" fill="#101c3a" stroke="#4FC3F7"/>
<text x="515" y="140" text-anchor="middle" fill="#9cd4f5" font-size="10.5" font-weight="700">快脫殼(5A10)</text>
<text x="515" y="153" text-anchor="middle" fill="#8892b0" font-size="9">子目標，繼續拆</text>
<!-- R2 -->
<text x="515" y="182" text-anchor="middle" fill="#F2C14E" font-size="9.5" font-weight="700">用 R2，合一 {x/5A10}</text>
<path d="M515,160 V196" fill="none" stroke="#6b76a8" stroke-width="2" marker-end="url(#bcarr)"/>
<defs><marker id="bcarr" markerWidth="11" markerHeight="11" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#6b76a8"/></marker></defs>
<rect x="422" y="198" width="186" height="38" rx="8" fill="#13351f" stroke="#34C759"/>
<text x="515" y="216" text-anchor="middle" fill="#9fd9b0" font-size="10.5" font-weight="700">殼變緊(5A10)</text>
<text x="515" y="229" text-anchor="middle" fill="#7ee0a0" font-size="9">✓ 事實，立刻成立</text>
<!-- all green -> proved -->
<rect x="112" y="258" width="496" height="30" rx="8" fill="#0c1430" stroke="#2A335E"/>
<text x="360" y="277" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">四個葉子全是事實（綠）→ 該搬大缸(5A10) 得證；綁定 x/5A10 沿樹上傳。只碰與查詢相關的子句。</text>
</g>
</svg>
<figcaption style="font-size:12px;color:#8892b0;margin-top:4px">後向鏈結：從查詢往回拆，每個目標換成子目標，直到全部落在事實上；全程不碰養殖場裡其他蝦的事實（lazy／pull）。</figcaption>
</figure>

<figure style="margin:14px 0">
<svg viewBox="0 0 720 352" width="100%" role="img" aria-label="解消反駁鏈:從否定後的目標 ¬該搬大缸(5A10) 開始,依序與 C1 消解得 ¬大龍蝦∨¬快脫殼、與 C3 大龍蝦 消解得 ¬快脫殼、與 C2 消解得 ¬殼變緊、與 C4 殼變緊 消解得空子句 ⊥。推出 ⊥ 等價於原目標被蘊涵。">
<rect x="0" y="0" width="720" height="352" rx="14" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">解消反駁：否定目標，逐步消解到空子句 ⊥</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- row1 negated goal -->
<rect x="30" y="42" width="300" height="30" rx="7" fill="#3a1f1f" stroke="#E74238"/>
<text x="180" y="61" text-anchor="middle" fill="#f0a9a4" font-size="10.5" font-weight="700">¬該搬大缸(5A10)　（C5＝否定後的目標）</text>
<path d="M180,72 V94" fill="none" stroke="#6b76a8" stroke-width="2" marker-end="url(#rarr)"/>
<defs><marker id="rarr" markerWidth="11" markerHeight="11" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#6b76a8"/></marker></defs>
<text x="360" y="88" text-anchor="start" fill="#8892b0" font-size="9">⊕ C1：¬大龍蝦(x)∨¬快脫殼(x)∨該搬大缸(x)，{x/5A10}</text>
<!-- row2 -->
<rect x="30" y="96" width="300" height="30" rx="7" fill="#101c3a" stroke="#415089"/>
<text x="180" y="115" text-anchor="middle" fill="#c9d2f0" font-size="10.5">¬大龍蝦(5A10) ∨ ¬快脫殼(5A10)</text>
<path d="M180,126 V148" fill="none" stroke="#6b76a8" stroke-width="2" marker-end="url(#rarr)"/>
<text x="360" y="142" text-anchor="start" fill="#8892b0" font-size="9">⊕ C3：大龍蝦(5A10)　（事實）</text>
<!-- row3 -->
<rect x="30" y="150" width="300" height="30" rx="7" fill="#101c3a" stroke="#415089"/>
<text x="180" y="169" text-anchor="middle" fill="#c9d2f0" font-size="10.5">¬快脫殼(5A10)</text>
<path d="M180,180 V202" fill="none" stroke="#6b76a8" stroke-width="2" marker-end="url(#rarr)"/>
<text x="360" y="196" text-anchor="start" fill="#8892b0" font-size="9">⊕ C2：¬殼變緊(x)∨快脫殼(x)，{x/5A10}</text>
<!-- row4 -->
<rect x="30" y="204" width="300" height="30" rx="7" fill="#101c3a" stroke="#415089"/>
<text x="180" y="223" text-anchor="middle" fill="#c9d2f0" font-size="10.5">¬殼變緊(5A10)</text>
<path d="M180,234 V256" fill="none" stroke="#6b76a8" stroke-width="2" marker-end="url(#rarr)"/>
<text x="360" y="250" text-anchor="start" fill="#8892b0" font-size="9">⊕ C4：殼變緊(5A10)　（事實）</text>
<!-- row5 empty clause -->
<rect x="30" y="258" width="300" height="34" rx="7" fill="#3a1f1f" stroke="#E74238" stroke-width="2"/>
<text x="180" y="280" text-anchor="middle" fill="#f0a9a4" font-size="13" font-weight="700">空子句 ⊥（矛盾）</text>
<!-- conclusion banner -->
<rect x="30" y="304" width="660" height="34" rx="8" fill="#0c1430" stroke="#2A335E"/>
<text x="360" y="325" text-anchor="middle" fill="#9fd9b0" font-size="10.5" font-weight="700">推出 ⊥ ⟺ 原目標被蘊涵 → 該搬大缸(5A10) 得證（反駁完備）</text>
</g>
</svg>
<figcaption style="font-size:12px;color:#8892b0;margin-top:4px">解消反駁：把目標取反加進子句集，每步只做一件事——消掉一對互補字面；推到空子句 ⊥ 就代表「假設目標為假」會矛盾，故目標必為真。</figcaption>
</figure>

> **🦞 一次看懂**：三台引擎在**同一個 KB、同一個答案**上，只是走法不同——前向從事實「推到」結論，後向從結論「拆回」事實，解消假設結論為假、「逼出」矛盾。變數 `x` 在三者裡都靠**合一即時綁定**到 `5A10`，從沒把規則對全場每隻蝦展開——這就是提升省下的無窮功夫。

## 為什麼重要 · Why it matters

Ch9 是把 Ch8 的「能寫出量化知識」變成「能真的從中推論」的那一步，也是 Prolog／Datalog／現代規則引擎與**邏輯式知識庫問答**的直接源頭。它延續全書的**表示法階梯**，但重點從「怎麼表示」轉到「**怎麼在不可窮舉的空間裡有效搜尋證明**」。

**選推論引擎（PREP 論述結構）**

> **Point（論點）**：拿到一個一階推論任務，先問「我是**資料驅動還是目標驅動**？要**所有後果**還是**單一答案**？要**保證終止**還是**要完備**？」——答案直接選出前向／後向／解消。
>
> **Reason（理由）**：因為三者的**終止性與適用面**不同。前向鏈結在 **Datalog（無函數）** 下保證多項式終止，但會算出一堆你沒問的事實；後向鏈結只算與查詢相關的，但**可能無窮遞迴**（左遞迴規則）；解消**反駁完備**（只要蘊涵就終會推出 ⊥），但**不成立時可能不停機**——這就是一階蘊涵**只半可判定**的臉。表達力、完備性、可終止性三者**不可兼得**。
>
> **Example（例證）**：事實不斷進來、要維護所有衍生結論（如即時合規檢查、物化視圖）→ **前向鏈結／Datalog**；只想回答一條查詢、KB 大而查詢窄（如 Prolog 問「Criminal(West)?」）→ **後向鏈結**；要一個**通用、完備**的證明程序、或要證「不存在」這種需要反駁的命題（如 Curiosity 是否殺了貓）→ **解消反駁**。
>
> **Point（結論）**：把「用哪台引擎」換成「**資料 vs 目標、全部 vs 單一、終止 vs 完備**」三問，引擎自己浮出來。而**三者底層都是提升＋合一**——差別只在搜尋的方向與組織。

把上面的 PREP 選型論述畫成**決策流程圖**：從左邊的任務出發、依序問三句話，每問一個「是」就岔到對應的引擎（右欄），一路問到底自然落在解消反駁：

<figure style="margin:14px 0">
<svg viewBox="0 0 720 344" width="100%" role="img" aria-label="選推論引擎決策流程圖。從拿到一階推論任務出發,依序問三件事。問① 要所有衍生後果都維護嗎(資料驅動、事實一直進來、eager push)?是→前向鏈結 9.3 Datalog,多項式終止但會算你沒問的事實。否則往下問② 只回答單一窄查詢嗎(目標驅動、只算相關、lazy pull)?是→後向鏈結 9.4 Prolog,只碰相關子句但可能無窮遞迴。否則問③ 要通用完備的證明程序、或要證不存在這種需要反駁的命題嗎(否定目標找空子句 ⊥)?→解消反駁 9.5,反駁完備 ⊥ 等價於蘊涵,但目標不成立時可能不停機。底部:三台引擎底層都是 lifting 提升加合一,差別只在搜尋的方向與組織;表達力、完備性、可終止性三者不可兼得,因為一階蘊涵只半可判定。">
<rect x="0" y="0" width="720" height="344" rx="14" fill="#0F1535"/>
<text x="360" y="25" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">選推論引擎：三問 → 前向／後向／解消</text>
<g font-family="Helvetica,Arial,sans-serif">
<defs><marker id="pe" markerWidth="11" markerHeight="11" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#9aa3cf"/></marker></defs>
<!-- start -->
<rect x="30" y="38" width="320" height="28" rx="8" fill="#131a3d" stroke="#6b76a8"/>
<text x="190" y="56" text-anchor="middle" fill="#F5F7FC" font-size="11" font-weight="700">拿到一階推論任務 → 先問三件事</text>
<path d="M190,66 V80" fill="none" stroke="#9aa3cf" stroke-width="2" marker-end="url(#pe)"/>
<!-- Q1 -->
<rect x="30" y="82" width="320" height="50" rx="10" fill="#2a2416" stroke="#F2C14E" stroke-width="1.5"/>
<text x="190" y="102" text-anchor="middle" fill="#F2C14E" font-size="11" font-weight="700">① 要維護「所有」衍生後果嗎？（資料驅動）</text>
<text x="190" y="120" text-anchor="middle" fill="#cdd5f0" font-size="9.5">事實一直進來 · eager／push · 物化視圖</text>
<!-- Q1 yes -> forward -->
<path d="M350,100 H388" fill="none" stroke="#9aa3cf" stroke-width="2" marker-end="url(#pe)"/>
<text x="369" y="94" text-anchor="middle" fill="#7ee0a0" font-size="9" font-weight="700">是</text>
<rect x="392" y="80" width="300" height="52" rx="10" fill="#101c3a" stroke="#4FC3F7" stroke-width="1.5"/>
<text x="542" y="100" text-anchor="middle" fill="#4FC3F7" font-size="11.5" font-weight="700">前向鏈結 §9.3 · Datalog</text>
<text x="542" y="117" text-anchor="middle" fill="#cfe8d6" font-size="9">多項式終止，但會算出你沒問的事實</text>
<!-- Q1 no -> Q2 -->
<path d="M190,132 V148" fill="none" stroke="#9aa3cf" stroke-width="2" marker-end="url(#pe)"/>
<text x="202" y="145" text-anchor="start" fill="#e39a95" font-size="9" font-weight="700">否</text>
<!-- Q2 -->
<rect x="30" y="150" width="320" height="50" rx="10" fill="#2a2416" stroke="#F2C14E" stroke-width="1.5"/>
<text x="190" y="170" text-anchor="middle" fill="#F2C14E" font-size="11" font-weight="700">② 只想回答「單一」窄查詢嗎？（目標驅動）</text>
<text x="190" y="188" text-anchor="middle" fill="#cdd5f0" font-size="9.5">KB 大、查詢窄 · lazy／pull · 只算相關</text>
<!-- Q2 yes -> backward -->
<path d="M350,168 H388" fill="none" stroke="#9aa3cf" stroke-width="2" marker-end="url(#pe)"/>
<text x="369" y="162" text-anchor="middle" fill="#7ee0a0" font-size="9" font-weight="700">是</text>
<rect x="392" y="148" width="300" height="52" rx="10" fill="#101c3a" stroke="#34C759" stroke-width="1.5"/>
<text x="542" y="168" text-anchor="middle" fill="#34C759" font-size="11.5" font-weight="700">後向鏈結 §9.4 · Prolog</text>
<text x="542" y="185" text-anchor="middle" fill="#cfe8d6" font-size="9">只碰相關子句，但可能無窮遞迴（左遞迴）</text>
<!-- Q2 no -> Q3 -->
<path d="M190,200 V216" fill="none" stroke="#9aa3cf" stroke-width="2" marker-end="url(#pe)"/>
<text x="202" y="213" text-anchor="start" fill="#e39a95" font-size="9" font-weight="700">否</text>
<!-- Q3 -->
<rect x="30" y="218" width="320" height="50" rx="10" fill="#2a2416" stroke="#F2C14E" stroke-width="1.5"/>
<text x="190" y="238" text-anchor="middle" fill="#F2C14E" font-size="10.5" font-weight="700">③ 要通用完備／證「不存在」（需反駁）？</text>
<text x="190" y="256" text-anchor="middle" fill="#cdd5f0" font-size="9.5">否定目標 → 化 CNF → 找空子句 ⊥</text>
<!-- Q3 -> resolution -->
<path d="M350,243 H388" fill="none" stroke="#9aa3cf" stroke-width="2" marker-end="url(#pe)"/>
<rect x="392" y="216" width="300" height="52" rx="10" fill="#101c3a" stroke="#E74238" stroke-width="1.5"/>
<text x="542" y="236" text-anchor="middle" fill="#f0a9a4" font-size="11.5" font-weight="700">解消反駁 §9.5</text>
<text x="542" y="253" text-anchor="middle" fill="#cfe8d6" font-size="9">反駁完備 ⊥⟺蘊涵，但不成立時可能不停機</text>
<!-- bottom banners -->
<rect x="30" y="280" width="662" height="26" rx="8" fill="#131a3d" stroke="#2A335E"/>
<text x="361" y="297" text-anchor="middle" fill="#cfe8d6" font-size="10" font-weight="700">三台引擎底層都是提升（lifting）＋合一，差別只在搜尋的方向與組織</text>
<rect x="30" y="310" width="662" height="24" rx="8" fill="#1a1230" stroke="#2A335E"/>
<text x="361" y="326" text-anchor="middle" fill="#e39a95" font-size="9.5" font-weight="700">表達力 × 完備性 × 可終止性：三者不可兼得（一階蘊涵只「半可判定」）</text>
</g>
</svg>
<figcaption style="font-size:12px;color:#8892b0;margin-top:4px">選推論引擎＝依序問三句話：要所有後果（前向）？只要單一答案（後向）？要完備或要證「不存在」（解消）？三者底層都是提升＋合一，差別只在搜尋方向；而表達力、完備性、可終止性不可兼得。<span class="en">Picking an engine = ask three questions in order: all consequences (forward)? a single answer (backward)? completeness or proving "does not exist" (resolution)? All three rest on lifting + unification, differing only in search direction — and expressiveness, completeness, and termination can't all be had at once.</span></figcaption>
</figure>

> **一個我想接起來的橋：lifting 就是 lazy／on-demand binding 的祖先，解消反駁就是「反證找 ⊥」驗證紀律的祖先。** 命題化（把整個 KB ground 出來）在生成式時代的對應，是「把整個知識庫塞進 prompt」——必然爆 context；lifting（只綁證明需要的那一步）則對應 **RAG 的 retrieve-top-k-and-bind**：別物化全部，只取回並綁定相關的。而解消「假設反面、推出矛盾」是**反證法機械化**，正是我做驗證時「**別急著確認它對，去找能打死它的反例**」那條 X-driven 紀律的邏輯祖先。最後那個**半可判定**的誠實限制也要帶走：一個推論迴圈在**不可答**的查詢上可能永不停機——所以 agent 要配**資源上限**，把「還沒答出來」和「答案是否」**分開**，不要把不停機誤讀成否定。
>
> 這條「命題化→lifting→合一綁定」與「解消→反證→X-driven 驗證」的線，是我把 Ch9 接回自己 **檢索（RAG）× 可信推論** 研究的主軸。

::: en
Ch9 turns Ch8's "you can write quantified knowledge" into "you can actually infer from it," and is the direct source of Prolog / Datalog / modern rule engines and logic-based KB question answering. It continues the representation ladder but shifts focus from *how to represent* to *how to search for proofs efficiently in a space you can't enumerate*. **P-R-E-P:** **Point** — ask "am I *data-driven or goal-driven*? do I want *all consequences or a single answer*? do I need *guaranteed termination or completeness*?" — the answers pick forward / backward / resolution. **Reason** — they differ in *termination and scope*: forward chaining in *Datalog (no functions)* guarantees polynomial termination but computes many facts you never asked for; backward chaining computes only query-relevant work but *may recurse forever* (left-recursive rules); resolution is *refutation-complete* (if entailed, it will derive ⊥) but *may not halt when the goal is false* — the face of FOL entailment being only *semi-decidable*. Expressiveness, completeness, and termination can't all be had at once. **Example** — streaming facts needing all derived consequences maintained (live compliance checks, materialized views) → forward / Datalog; one query against a big KB (Prolog asking `Criminal(West)?`) → backward; a general, complete prover, or proving something that needs refutation like "did Curiosity kill the cat?" → resolution. **Point** — replace "which engine?" with the three questions (data vs goal, all vs one, terminate vs complete) and the engine surfaces — while *all three rest on lifting + unification*, differing only in search direction and organization. **A bridge I want to draw: lifting is the ancestor of lazy/on-demand binding, and resolution refutation the ancestor of "assume the opposite, derive ⊥" verification.** Propositionalization (grounding the whole KB) corresponds in the generative era to "stuff the entire knowledge base into the prompt" — guaranteed to blow the context window; lifting (bind only the step the proof needs) corresponds to *RAG's retrieve-top-k-and-bind*: don't materialize everything, fetch and bind only what's relevant. And resolution's "assume the negation, derive a contradiction" is proof-by-contradiction mechanized — the logical ancestor of my X-driven discipline: *don't rush to confirm; hunt the counterexample that would kill it.* Finally, keep the honest *semi-decidability* limit: an inference loop may never halt on an *unanswerable* query — so agents need *resource bounds* and must separate "not yet answered" from "answer is no," never misreading non-termination as a negation. This "propositionalize → lift → unify-bind" line, together with "resolution → refutation → X-driven verification," is my axis for wiring Ch9 back into my own retrieval (RAG) × trustworthy-inference work.
:::

::: src
出處 Source：AIMA 3rd ed. §9.3–9.5 及作者觀點整合（三問選型軸、「lifting＝lazy/on-demand binding（RAG retrieve-top-k）祖先」「解消反駁＝X-driven 驗證祖先」「半可判定→agent 需資源上限」為作者原創論述，非 R&N 原文）。Author's synthesis based on R&N §9.3–9.5; the three-question selection axis and the two "ancestor" bridges are the author's original framing.
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

**jsurrea AIMA Visualizations — Inference in First-Order Logic**（MIT）用五個互動模組覆蓋 §9.1–9.5，正好把上面「命題化 vs 提升 → 合一 → 前向／後向／解消」的論述走一遍：

| § | 模組 | 核心互動 | 學習點 |
|---|---|---|---|
| 9.1 | **命題 vs 一階（Prop. vs FOL）** | 點一個替換，看 `∀x` 經全稱實例化變成命題句子；示範有函數符號時實例集合無窮 | 命題化為何在有函數時攤不完 |
| 9.2 | **合一（Unification）** | 逐步播放 Robinson 演算法，看 θ 綁定累積、剩餘配對變化；切成功例與失敗例 | MGU＝提升的引擎；occurs-check |
| 9.3 | **前向鏈結（Forward Chaining）** | 看已知事實沿 Horn 子句往前傳播、規則被觸發、新事實加入，直到不動點 | 資料驅動；推到不再有新事實 |
| 9.4 | **後向鏈結（Backward Chaining）** | 從查詢（如 `Criminal(West)`）往回長證明樹，看作用中綁定與每步經由哪條規則 | 目標驅動；Prolog 的執行模型 |
| 9.5 | **解消反駁（Resolution Refutation）** | 看 KB∪¬目標 化成子句、逐步解消互補字面、新子句加入，直到推出空子句 ⊥ | 否定目標 → 找 ⊥；反駁完備 |

::: en
The jsurrea Inference-in-FOL module (MIT) covers §9.1–9.5 with five panels that walk the arc above (propositionalize vs lift → unify → forward/backward/resolution): **Prop. vs FOL** (click a substitution to watch `∀x` become a propositional sentence via Universal Instantiation; see the instance set go infinite with function symbols — why propositionalization can't finish), **Unification** (step Robinson's algorithm watching θ bindings accumulate and remaining pairs shrink; toggle a success vs a failure case — MGU = lifting's engine, occurs-check), **Forward Chaining** (watch known facts propagate through Horn clauses, rules fire, new facts added, up to the fixed point — data-driven), **Backward Chaining** (grow a proof tree back from a query like `Criminal(West)`, seeing active bindings and which rule each step came via — goal-driven, the Prolog model), and **Resolution Refutation** (watch KB∪¬goal turn into clauses, complementary literals resolve step by step, new clauses added until the empty clause ⊥ appears — negate the goal, find ⊥, refutation-complete).
:::

::: src
出處 Source：jsurrea, *AIMA Visualizations*, Inference in First-Order Logic，開源 MIT，`github.com/jsurrea/aima-visualizations`（2026-12-09 閱覽），作者觀點重述。章內容對應 AIMA 3rd ed. 第 9 章。Open-source MIT; author's paraphrase. Content corresponds to R&N 3rd-ed Ch9.
:::

**動畫互動 · Live Interactive**——下面直接嵌入 Ch09 互動頁，可當場操作（§9.1–9.5）；右上角「中」鈕可切換中英：

<figure class="lesson-hero" style="margin-top:14px">
<iframe src="/acrobuster-lessons/aima-viz/chapter-09/" title="AIMA Ch09 互動視覺化 (jsurrea, MIT)" loading="lazy" style="width:100%;height:820px;border:3px solid #182046;border-radius:14px;background:#0A0A0F" allowfullscreen></iframe>
<figcaption>↑ 現場操作：點替換看全稱實例化把 ∀ 變成命題句、逐步跑合一（看 θ 綁定與失敗）、看前向鏈結推到不動點、從查詢往回長後向證明樹、逐步解消推出空子句 ⊥。載不出就<a href="/acrobuster-lessons/aima-viz/chapter-09/" target="_blank" rel="noopener">另開新視窗</a>（<a href="/acrobuster-lessons/aima-viz/chapter-09-zh/" target="_blank" rel="noopener">中文版</a>）。此動畫由 <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a>（MIT）建置後內嵌於本站，中文介面為本站依原始碼重建、非 overlay，非本站作者原創演算法。<span class="en">Interact live: click a substitution to see Universal Instantiation turn ∀ into a propositional sentence, step unification (watch θ bindings and a failure), watch forward chaining reach a fixed point, grow a backward proof tree from a query, and resolve clauses step by step to the empty clause ⊥. If it doesn't load, <a href="/acrobuster-lessons/aima-viz/chapter-09/" target="_blank" rel="noopener">open in a new tab</a> (<a href="/acrobuster-lessons/aima-viz/chapter-09-zh/" target="_blank" rel="noopener">Chinese</a>). Built from <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a> (MIT), self-hosted; the Chinese UI is a source-level rebuild (not an overlay). Not this author's original algorithm work.</span></figcaption>
</figure>

## 練習題與解答 · Exercises & Answers

題目取自開源題庫 **aimacode/aima-exercises（MIT）** Ch9。**出處分級**：練習 9.3 題庫有官方作者解 authorsanswer，本卡 (a)(b) 與官方一致，惟 **(c) 的判定與官方／社群解不同（見該題內文「官方分歧」註）**；練習 9.4 / 9.6 題庫目前僅有社群解（無官方），本卡解為作者依 AIMA §9.1–9.5 推導。Colonel West KB 為 §9.3 標準範例，萌蝦分工與圖示為作者原創教學。

**練習 9.3 — KB 只含一句 `∃x AsHighAs(x, Everest)`。下列哪些是合法的存在實例化（EI）結果？** 〔⚠️ (a)(b) 與官方一致；(c) 判定與官方／社群解不同，見下方「官方分歧」註〕 (a) `AsHighAs(Everest, Everest)`；(b) `AsHighAs(Kilimanjaro, Everest)`；(c) `AsHighAs(Kilimanjaro, Everest) ∧ AsHighAs(BenNevis, Everest)`。

> EI 的規則：把 `∃x` 換成**一個全新、KB 中未出現過的 Skolem 常數**，且**只換一次**。<br>
> • (a) **不合法**——`Everest` 已經出現在 KB 裡，不是新常數（會錯誤斷言「Everest 和自己一樣高且就是那個見證者」）。<br>
> • (b) **合法**——**前提是** `Kilimanjaro` 是一個全新、先前未用過的常數（當成 Skolem 常數）。<br>
> • (c) **不合法**——一個 `∃` 只能實例化出**一個**見證者；這裡用兩個常數做了兩次斷言，超出 `∃x` 所保證的。<br>
> 教學點：EI 和 UI 的**非對稱**——UI 可對 `∀` 實例化出**任意多**個 ground 項（都為真）；EI 只能換**一個新常數**（因為「存在一個」不告訴你是誰，只能給它取個沒用過的名字）。這個「新常數」正是 §9.5 **Skolem 化**的種子。

> **⚠️ 官方分歧（faithfulness 揭露）**：本卡依「EI 規則**單次套用、只換一個新常數**」的標準教法，把 (c)（兩個常數的**合取**）判為**不合法**——因為它不是一次 EI 規則所能產生的單一結果。但題庫**官方作者解 authorsanswer 與社群解都判 (c) 為 sound（合法但無用）**：由於一階邏輯**不採唯一命名假設**，`Kilimanjaro` 與 `BenNevis` 可指向**同一個**見證者，故此合取並未「過度斷言」，只是冗餘、實務上不會這樣做。兩種判法對應**不同定義**——本卡問「是否為合法的 EI *規則結果*」，官方問「是否為 inferentially *sound* 的結論」。**若以官方為錨，(c) 應視為 sound-but-useless。**<span class="en">⚠️ Divergence from the official answer: this card judges (c) *illegitimate* under the standard teaching that EI applies once with one new constant (a two-constant conjunction isn't a single EI result). The repository's official authorsanswer and community answer both judge (c) *sound (but useless)*: without a unique-names assumption, `Kilimanjaro` and `BenNevis` may denote the same witness, so the conjunction does not over-assert — it is merely redundant. The two verdicts answer different questions (a legitimate EI *rule result* vs an inferentially *sound* conclusion); taking the official as anchor, (c) is sound-but-useless.</span>

**練習 9.4 — 對下列每對原子句，給出最一般合一子（MGU），若不存在則說明。** 〔社群解 community；本卡解為作者推導〕 (a) `P(A,B,B)` 與 `P(x,y,z)`；(b) `Q(y, G(A,B))` 與 `Q(G(x,x), y)`；(c) `Older(Father(y), y)` 與 `Older(Father(x), John)`；(d) `Knows(Father(y), y)` 與 `Knows(x, x)`。

> (a) `θ = {x/A, y/B, z/B}`。逐位合一：x/A、y/B、z 要同時等 B → z/B。成功。<br>
> (b) **失敗**。首位 `y = G(x,x)`；次位 `G(A,B) = y = G(x,x)` → 要 `x/A` 又要 `x/B`，衝突。無合一子。<br>
> (c) `θ = {y/John, x/John}`。次位 `y = John`；首位 `Father(y) = Father(x)` → `x = y = John`。成功。<br>
> (d) **失敗（occurs-check）**。`x = Father(y)` 且 `x = y` → `y = Father(y)`，y 出現在要綁給它的項裡 → 無窮項，occurs-check 擋下。<br>
> 教學點：(b) 是**一致性衝突**（同一變數被迫綁兩個不同項），(d) 是**occurs-check 失敗**（變數綁到含自己的項）——兩種失敗來源不同。少了 occurs-check 的實作（如標準 Prolog 為了速度預設關掉它）會在 (d) 這種情形**悄悄產生無窮結構或錯誤證明**；這是「效率 vs 正確性」的經典取捨。

**練習 9.6（風味版）— 用後向鏈結證「Criminal(West)」（Colonel West 範例）走一遍，說明證明樹怎麼長。** 〔社群解 community；本卡解為作者推導〕 KB：`American(x)∧Weapon(y)∧Sells(x,y,z)∧Hostile(z) ⇒ Criminal(x)`；`Owns(Nono,M₁)`、`Missile(M₁)`；`Missile(x)∧Owns(Nono,x) ⇒ Sells(West,x,Nono)`；`Missile(x) ⇒ Weapon(x)`；`Enemy(x,America) ⇒ Hostile(x)`；`American(West)`、`Enemy(Nono,America)`。

> 從目標 `Criminal(West)` 往回：與結論合一的規則是那條大蘊涵，`θ={x/West}`，於是要證四個前提：<br>
> &nbsp;&nbsp;1. `American(West)` — **事實**，立刻成立。<br>
> &nbsp;&nbsp;2. `Weapon(y)` — 用 `Missile(x)⇒Weapon(x)`，轉成證 `Missile(y)`；`Missile(M₁)` 是事實 → `y/M₁`。<br>
> &nbsp;&nbsp;3. `Sells(West, M₁, z)` — 用 `Missile(x)∧Owns(Nono,x)⇒Sells(West,x,Nono)`；`Missile(M₁)`、`Owns(Nono,M₁)` 皆事實 → `z/Nono`。<br>
> &nbsp;&nbsp;4. `Hostile(Nono)` — 用 `Enemy(x,America)⇒Hostile(x)`，轉成證 `Enemy(Nono,America)`；是事實 → 成立。<br>
> 四前提全綠，`Criminal(West)` 得證。證明樹是**深度優先**長出來的：每個目標換成子目標，綁定（`y/M₁`、`z/Nono`）**沿樹向上傳**。<br>
> 教學點：後向鏈結只碰**與查詢相關**的子句——它**從不**去證 `Criminal(Nono)` 或其他無關事實。這就是「目標驅動＝lazy／pull」的精神，對比前向鏈結會把所有可推的事實（含你沒問的）都推出來。Prolog 就是這套，差別是它用**深度優先＋回溯**且預設**不做 occurs-check**。

::: en
Questions from the open-source **aimacode/aima-exercises (MIT)** Ch9; answers are the author's own derivations from AIMA §9.1–9.5. **9.3 — legitimate Existential Instantiation** of `∃x AsHighAs(x,Everest)`: EI replaces `∃x` with *one brand-new constant not already in the KB*, exactly once. (a) *illegitimate* — `Everest` already occurs, not new. (b) *legitimate* — provided `Kilimanjaro` is a fresh, previously unused constant (a Skolem constant). (c) *illegitimate* — one `∃` yields *one* witness; two constants over-assert. Lesson: UI/EI are asymmetric — UI can instantiate `∀` with *arbitrarily many* ground terms (all true), EI only *one new constant* ("there exists" doesn't say who, so you coin an unused name); that new constant is the seed of §9.5 Skolemization. **9.4 — MGUs:** (a) `{x/A, y/B, z/B}` (success); (b) *fail* — `y=G(x,x)` then `G(A,B)=G(x,x)` forces `x/A` and `x/B`, a clash; (c) `{y/John, x/John}` (success); (d) *fail (occurs-check)* — `x=Father(y)` and `x=y` give `y=Father(y)`, y inside the term bound to it → infinite term. Lesson: (b) is a *consistency clash*, (d) an *occurs-check failure* — different failure sources; dropping occurs-check (as standard Prolog does for speed) silently builds infinite structures or wrong proofs in cases like (d) — the classic efficiency-vs-correctness trade-off. **9.6 (flavored) — backward-chain `Criminal(West)`** (Colonel West): from the goal, unify with the big implication (`θ={x/West}`) and prove four premises — `American(West)` (fact); `Weapon(y)` via `Missile(x)⇒Weapon(x)` reducing to `Missile(y)`, fact `Missile(M₁)` → `y/M₁`; `Sells(West,M₁,z)` via `Missile(x)∧Owns(Nono,x)⇒Sells(West,x,Nono)`, facts give `z/Nono`; `Hostile(Nono)` via `Enemy(x,America)⇒Hostile(x)` reducing to fact `Enemy(Nono,America)`. All four hold → `Criminal(West)` proved; the proof tree grows depth-first, bindings (`y/M₁`, `z/Nono`) propagating up. Lesson: backward chaining touches only *query-relevant* clauses — it never proves `Criminal(Nono)` or unrelated facts; that's goal-driven = lazy/pull, versus forward chaining deriving everything (including what you never asked). Prolog is this, with depth-first + backtracking and occurs-check off by default.
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）Ch9 ex_3 / ex_4 / ex_6（Colonel West，2026-12-09 閱覽，2026-12-28 核對官方解狀態）；**ex_3 題庫有官方作者解 authorsanswer——本卡 (a)(b) 與官方一致，惟 (c) 判定與官方／社群解不同，已於該題內文揭露「官方分歧」**；**ex_4 / ex_6 題庫目前僅有社群解（無官方）**，本卡解為作者依 AIMA §9.1–9.5 推導。Colonel West KB 為 AIMA §9.3 標準範例。Questions © aima-exercises (MIT); for ex_3 parts (a)(b) match the official authorsanswer while (c) diverges (disclosed in-line); ex_4/ex_6 are community-only (author's own derivations). The Colonel West KB is R&N's standard §9.3 example.
:::

## 🔬 深構：FOL resolution 反駁手走一遍（CNF＋Skolem＋合一→∅）+ 前向鏈結 · Deep Dive

> 一階推論的資格考重點：**把 KB＋否定目標化成 CNF（含 Skolem 化去掉 ∃），用合一一步步解消到空子句 ⊥**；以及**跑前向鏈結到不動點**。這一節用萌蝦養殖場的同一個 KB 把兩條引擎都走一遍——重點看 **lifting**（保留變數、用合一即時綁定，不把 ∀ 攤成無窮多 ground 句）。以下 KB、步驟、題目**全為作者原創演練**，只借 R&N §9.2–9.5 標準規則。

### A. Resolution 反駁，手走一遍（含 Skolem 化）

萌蝦養殖場 KB＋想證的結論 β：
- R1：`∀x (脫殼(x) ⇒ 需換缸(x))`
- R2：`∀x (需換缸(x) ⇒ 被照顧(x))`
- E：`∃x 脫殼(x)`　（存在一隻正在脫殼）
- **β（想證）**：`∃x 被照顧(x)`　（有蝦會被照顧）

**步驟 1 — 化 CNF**。去掉全稱量詞（變數隱含全稱）、**存在量詞 Skolem 化**（`∃x 脫殼(x)` → 引入**Skolem 常數** `K`＝「某隻特定的脫殼蝦」→ `脫殼(K)`）、**否定目標**（`¬∃x 被照顧(x)` ≡ `∀z ¬被照顧(z)` → `¬被照顧(z)`）：

| 子句 | 來源 |
|---|---|
| `¬脫殼(x) ∨ 需換缸(x)` | R1 |
| `¬需換缸(y) ∨ 被照顧(y)` | R2（**standardize apart**：變數改名 y 避免撞 x） |
| `脫殼(K)` | E（Skolem 常數 K） |
| `¬被照顧(z)` | ¬β |

**步驟 2 — 解消，每步用合一即時綁定（lifting）**：

1. `脫殼(K)` ⊕ `¬脫殼(x) ∨ 需換缸(x)`，合一 `{x/K}` → **`需換缸(K)`**
2. `需換缸(K)` ⊕ `¬需換缸(y) ∨ 被照顧(y)`，合一 `{y/K}` → **`被照顧(K)`**
3. `被照顧(K)` ⊕ `¬被照顧(z)`，合一 `{z/K}` → **`∅`（空子句 ⊥）**

推出 `∅` → `KB ∧ ¬β` 不可滿足 → **`KB ⊨ ∃x 被照顧(x)`**。∎　**關鍵**：我們從沒把 R1/R2 對「所有蝦」展開；只在證明需要的那一步，用合一把變數綁到 `K`——這就是 **lifting**（別 ground 整個 KB，只綁你需要的）。

### B. 前向鏈結 trace（同一個 KB，資料驅動）

從事實出發，用廣義 Modus Ponens（GMP）一路觸發到不動點：

| 步 | 觸發規則 | 合一 | 新事實 |
|---|---|---|---|
| 0 | —（初始事實） | — | `脫殼(K)` |
| 1 | R1 `脫殼(x)⇒需換缸(x)` | `{x/K}` | `需換缸(K)` |
| 2 | R2 `需換缸(y)⇒被照顧(y)` | `{y/K}` | `被照顧(K)` |
| 3 | 無新規則可觸發 → **不動點** | — | 查詢 `∃x 被照顧(x)` 由 `K` 滿足 ✓ |

沒有函數符號（Datalog）→ **保證有限、多項式時間終止**。對照：**後向鏈結**會從目標 `被照顧(?)` 往回長證明樹（Prolog 模式），只算這一個答案；**前向＝eager/push**（把能推的都推出來），**後向＝lazy/pull**（要才算）。

### C. 白話題目與題解（原創）

**題 1（白話 · 為何要 lifting）**：若 KB 有帶函數符號的規則 `∀x 父親(爸(x), x)`，為何「命題化」（把 ∀ 攤成所有 ground 實例再丟命題求解器）可能**永遠跑不完**？lifting 怎麼救？

> **解**：有函數符號時 **Herbrand 宇宙無窮大**——`爸(萌蝦)`、`爸(爸(萌蝦))`、`爸(爸(爸(萌蝦)))`… 無限生成，命題化要攤的 ground 句子攤不完，可能永遠不停。**lifting** 不展開：保留變數，用**合一只綁證明當下需要的那一項**，所以一條帶變數的規則一次服務無窮多實例、且只碰到有限幾步。教學點：這正是「別 ground 整個 KB，只綁你需要的」＝今天 RAG 的 lazy/on-demand retrieve-top-k 的祖先。

**題 2（白話 · 一步 lifted resolution）**：對子句 `¬狗(x) ∨ 動物(x)` 與 `狗(萌蝦狗)` 做一步解消，結果是什麼？

> **解**：互補文字 `¬狗(x)` 與 `狗(萌蝦狗)`，合一 `{x/萌蝦狗}` → 消去後得 **`動物(萌蝦狗)`**。教學點：這就是 GMP 的 resolution 版——propositional MP 要文字完全相同，lifted 版只要**能合一就能接**，一條 `¬狗(x)∨動物(x)` 規則對任何狗都成立，不必為每隻狗各寫一條。

::: en
**Deep dive.** FOL inference exam focus: convert KB + negated goal to CNF (with Skolemization to drop ∃), resolve with unification to the empty clause ⊥; and run forward chaining to a fixed point — all showcasing *lifting* (keep variables, bind on demand).
**(A) Resolution refutation.** KB: `∀x(Molting(x)⇒NeedsTank(x))`, `∀x(NeedsTank(x)⇒CaredFor(x))`, `∃x Molting(x)`; goal β=`∃x CaredFor(x)`. CNF: Skolemize `∃x Molting(x)` → `Molting(K)` (Skolem constant); standardize apart; negate goal → `¬CaredFor(z)`. Resolve: `Molting(K)`⊕`¬Molting(x)∨NeedsTank(x)` with `{x/K}` → `NeedsTank(K)`; ⊕`¬NeedsTank(y)∨CaredFor(y)` with `{y/K}` → `CaredFor(K)`; ⊕`¬CaredFor(z)` with `{z/K}` → `∅`. Hence `KB⊨∃x CaredFor(x)`. ∎ We never expanded the rules over all crayfish — unification bound variables to `K` only at the needed step: *lifting*.
**(B) Forward chaining** on the same KB: fact `Molting(K)` → R1 `{x/K}` → `NeedsTank(K)` → R2 `{y/K}` → `CaredFor(K)` → fixed point; no function symbols (Datalog) ⇒ finite, polynomial termination. Forward = eager/push; backward (Prolog) = lazy/pull.
**(C) Two original problems:** (1) With a function-symbol rule like `∀x Parent(Dad(x),x)`, propositionalization may never terminate — the Herbrand universe is infinite (`Dad(Dad(…))`); lifting keeps variables and binds only what the proof needs, the ancestor of RAG's lazy retrieve-top-k. (2) Resolve `¬Dog(x)∨Animal(x)` with `Dog(Rex)`: unify `{x/Rex}` → `Animal(Rex)` — lifted MP connects whatever *unifies*, so one rule serves every dog.
:::

::: src
出處 Source：A–C 全為作者（5A10）原創演練；CNF 轉換、Skolem 化、standardize apart、合一、GMP、resolution 反駁完備、前向鏈結/Datalog、命題化 vs lifting、Herbrand 宇宙為 R&N 3rd ed. §9.2–9.5 標準內容，本節以原創萌蝦 KB、步驟、題目重述。無真題、無第三方受版權內容。Author-original walkthroughs; CNF, Skolemization, standardizing apart, unification, GMP, resolution refutation-completeness, forward chaining/Datalog, and propositionalization-vs-lifting are standard R&N §9.2–9.5, restated via an original crayfish KB, steps, and problems. No past-exam items, no third-party copyrighted content.
:::

## 📝 考古題對齊練習 · Past-Exam-Aligned Practice

> **這是原創改寫練習題。** 核心考點對齊 NYCU AI 博士班資格考歷屆**概念**（真題不公開、此處**非真題重現**）；題目與參考解為本站原創。

**練習 1 · 演繹推理與蘊涵〔medium〕** (a) 什麼叫 \(KB\models\alpha\)（蘊涵）？(b) 用 Modus Ponens 從「所有人都會死」「蘇格拉底是人」推出什麼？(c) 演繹與歸納的關鍵差別？

<details><summary>參考解</summary>

(a) \(KB\models\alpha\)：**在所有使 KB 為真的模型裡 \(\alpha\) 也必為真**（語意蘊涵）。(b) \(\forall x(Human(x)\to Mortal(x))\) 配 \(Human(Socrates)\)，以 \(\{x/Socrates\}\) 合一 + MP → \(Mortal(Socrates)\)。(c) **演繹**：前提真則結論**必然**真（保真）；**歸納**：由例子推一般規律，結論**只是可能**真（可被新例推翻）。
</details>

::: en
**Past-exam-aligned practice (original, not 真題 reproduction). P1** (a) KB⊨α means α is true in every model where KB is true (semantic entailment). (b) ∀x(Human(x)→Mortal(x)) + Human(Socrates), unify {x/Socrates}, Modus Ponens ⇒ Mortal(Socrates). (c) Deduction is truth-preserving (premises true ⇒ conclusion necessarily true); induction generalizes from examples (conclusion only probable, defeasible).
:::

::: src
出處 Source：作者（5A10）原創練習，核心概念對齊 NYCU AI 資格考歷屆考點（蘊涵、Modus Ponens/合一、演繹 vs 歸納，R&N Ch09）；真題未公開、非真題重現。Author-original; no past-exam text or third-party content.
:::

## 一句話帶走 · Takeaway

一階推論不是「又學一套規則」，而是解一個**代價**：Ch8 讓你寫出量化知識（`∀`／`∃`），Ch9 面對「`∀x` 其實是無窮多實例」。笨辦法是**命題化**（全攤成命題），但有函數符號就攤不完；全章的鑰匙是**提升（lifting）**——**保留變數、用合一只綁證明需要的那一步**，廣義 Modus Ponens 就是它的一次心跳。由此長出**前向（資料驅動／Datalog）、後向（目標驅動／Prolog）、解消反駁（否定目標→化 CNF→推出空子句 ⊥）** 三台引擎；代價始終在：蘊涵**只半可判定**。最該帶走的兩條橋：**lifting＝lazy／on-demand binding**（別把整個 KB ground 出來，只綁需要的——RAG retrieve-top-k 的祖先），**解消反駁＝「反證找 ⊥」**（別急著確認它對，去找能打死它的矛盾——X-driven 驗證的祖先）。拿到推論任務先問三句：**資料 vs 目標、全部 vs 單一、終止 vs 完備**，引擎自己浮出來。

::: en
First-order inference isn't "another rule set" — it's paying a *price*: Ch8 let you write quantified knowledge (`∀`/`∃`), Ch9 faces that "`∀x` is really infinitely many instances." The naive way is *propositionalization* (expand to propositions), but function symbols make it never finish; the chapter's key is *lifting* — *keep variables and use unification to bind only the step the proof needs*, with Generalized Modus Ponens as its single heartbeat. From it grow three engines — *forward (data-driven/Datalog), backward (goal-driven/Prolog), resolution refutation (negate the goal → CNF → derive the empty clause ⊥)* — and the price persists: entailment is only *semi-decidable*. Two bridges to keep: *lifting = lazy/on-demand binding* (don't ground the whole KB, bind only what you need — the ancestor of RAG's retrieve-top-k) and *resolution refutation = "assume the opposite, derive ⊥"* (don't rush to confirm; hunt the contradiction that kills it — the ancestor of X-driven verification). Given an inference task, ask three questions — *data vs goal, all vs one, terminate vs complete* — and the engine surfaces.
:::
