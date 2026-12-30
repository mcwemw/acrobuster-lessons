---
id: "112"
slug: aima-ch10-knowledge-representation
tag: AI/AIMA
title: "AIMA Ch10：知識表示——真實知識是「有結構且可廢止的」；工程化詞彙（本體論）、推理知識本身（模態）、信多數但遇證據就收回（預設／TMS）"
title_en: "AIMA Ch10: Knowledge Representation — Real Knowledge Is Structured and Defeasible; Engineer the Vocabulary (Ontology), Reason About Knowledge Itself (Modal), Believe the Typical but Retract on Evidence (Defaults/TMS)"
title_short: AIMA Ch10 知識表示
summary: 我的統整觀點：Ch8 買到量化、Ch9 買到推論，但兩者都假設知識是「單調的」——加公理只會讓結論變多、不會推翻舊的。Ch10 直面真實世界知識的兩個硬事實：①它有結構（世界由範疇組成，該用階層重用），②它可廢止（defeasible：鳥會飛，但企鵝不會——多數「知識」是預設、可被新證據推翻）。全章四條線：①本體論工程（§10.1–10.2，上層本體論＋範疇的成員/子集/互斥/劃分——這是 schema 與型別階層的祖先）；②事件與時間（§10.3，Allen 13 種區間關係＋事件演算，描述流變量隨事件起訖）；③心智物件與模態邏輯（§10.4，可能世界語義、K 運算子、指稱不透明——「知道 Superman 會飛」不等於「知道 Clark 會飛」）；④範疇推理系統＋預設推理（§10.5–10.6，語意網路的繼承與例外覆寫、描述邏輯 DL 刻意限縮 FOL 換回可判定、Reiter 預設邏輯／Nixon 菱形多重延伸／JTMS 真值維護）。一句話：真實知識有結構又可廢止，所以你需要階層來重用、模態來談「誰知道什麼」、預設＋理由追溯來「信多數但能乾淨地收回」。
summary_en: "My unifying view: Ch8 bought quantification and Ch9 bought inference, but both assume knowledge is monotonic — adding axioms only adds conclusions, never overturns old ones. Ch10 confronts two hard facts about real-world knowledge: (1) it is structured (the world is made of categories; use hierarchy to reuse), and (2) it is defeasible (birds fly, but penguins don't — most 'knowledge' is default, revisable by new evidence). Four threads: (1) ontological engineering (§10.1–10.2: an upper ontology plus category membership/subset/disjoint/partition — the ancestor of schemas and type hierarchies); (2) events and time (§10.3: Allen's 13 interval relations plus event calculus describing fluents starting/ending with events); (3) mental objects and modal logic (§10.4: possible-worlds semantics, the K operator, referential opacity — knowing Superman flies ≠ knowing Clark flies); (4) reasoning systems for categories plus default reasoning (§10.5–10.6: semantic-network inheritance with exception override, Description Logic that deliberately restricts FOL to regain decidability, Reiter default logic / the Nixon diamond's multiple extensions / JTMS truth maintenance). In one line: real knowledge is both structured and defeasible, so you need hierarchy to reuse, modality to talk about who knows what, and defaults + justification tracking to believe the typical case yet retract it cleanly."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/112-aima-ch10-knowledge-representation.png?v=1" alt="ACROBUSTER AIMA Ch10 圖卡：知識表示。Ch8/9 給你 FOL+推論但假設知識單調；真實知識有結構又可廢止(defeasible)。四條線：①本體論工程 上層本體論+範疇成員/子集/互斥/劃分(=schema/型別階層祖先)；②事件與時間 Allen 13 區間關係+事件演算；③模態邏輯 可能世界+K 運算子+指稱不透明(知道 Superman 飛≠知道 Clark 飛)；④範疇推理+預設 語意網路繼承與例外覆寫、DL 限縮 FOL 換回可判定、Reiter 預設/Nixon 菱形/JTMS。信多數但遇證據就收回。" />
<figcaption>Ch8/9 假設知識單調；Ch10 面對真實知識「有結構又可廢止」：用階層重用、用模態談誰知道什麼、用預設＋理由追溯信多數但能乾淨收回。<span class="en">Ch8/9 assume monotonic knowledge; Ch10 faces that real knowledge is structured and defeasible: use hierarchy to reuse, modality to talk about who knows what, defaults + justification tracking to believe the typical yet retract cleanly.</span></figcaption>
</figure>

**本體論工程與範疇（§10.1–10.2）**——真實知識的第一個事實：世界由**範疇**組成，該用**階層**重用。上層本體論把「萬物」切成 AbstractObjects／GeneralizedEvents／…，再往下細分。範疇之間用四種關係扣起來：

| 關係 | 意思 | 形式 |
|---|---|---|
| **成員 Member** | 個體屬於某範疇 | x ∈ C |
| **子集 Subset** | C₁ 的所有成員都在 C₂ | C₁ ⊂ C₂ |
| **互斥 Disjoint** | 無共同成員 | C₁ ∩ C₂ = ∅ |
| **劃分 Partition** | 互斥 + 窮盡覆蓋父範疇 | Disjoint + ExhaustiveDecomposition |

> 我的統整：**本體論工程就是 schema 設計與型別階層的祖先。** 上層本體論做的事，和今天設計資料庫 schema、型別系統、或 RAG 知識圖譜的 node/edge 分類是同一件——**先決定世界由哪些範疇組成，才能談論與重用**（延續 Ch8 §8.4「決定詞彙」那條線）。而**繼承**（子範疇自動拿到父範疇的屬性）正是物件導向**類別繼承**的祖先：定義一次 `Animal.isAlive`，所有子類免費拿到。這是 KR 給軟體工程的禮物，只是後來大家忘了它生在這。

::: en
**Ontological engineering and categories (§10.1–10.2).** The first fact about real knowledge: the world is made of *categories*, so use *hierarchy* to reuse. An upper ontology carves "everything" into AbstractObjects / GeneralizedEvents / … and refines downward. Categories link via four relations: *Member* (x ∈ C), *Subset* (C₁ ⊂ C₂), *Disjoint* (C₁ ∩ C₂ = ∅), *Partition* (Disjoint + exhaustive cover of the parent). My point: **ontological engineering is the ancestor of schema design and type hierarchies.** What an upper ontology does is the same act as designing a database schema, a type system, or the node/edge taxonomy of a RAG knowledge graph — *decide what categories the world is made of before you can talk about or reuse anything* (continuing Ch8 §8.4's "decide the vocabulary"). And *inheritance* (a subcategory automatically gets its parent's properties) is the ancestor of object-oriented *class inheritance*: define `Animal.isAlive` once, every subclass gets it free. KR's gift to software engineering — people just forgot where it was born.
:::

::: src
出處 Source：Russell & Norvig, *AIMA* 3rd ed., §10.1–10.2（ontological engineering；categories, membership, subset, disjoint, exhaustive decomposition, partition），作者改寫重述與統整。「本體論工程＝schema/型別階層祖先」「繼承＝OOP 類別繼承祖先」為作者論述。Paraphrased from R&N §10.1–10.2; the two "ancestor" bridges are the author's framing.
:::

---

**事件、時間、模態（§10.3–10.4）**——真實知識要談**何時**（時間）與**誰知道**（心智）。

- **Allen 13 種區間關係（§10.3）**：任兩個時間區間之間，恰好成立 13 種關係之一（precedes/meets/overlaps/starts/during/finishes/equals 及其逆向）。**事件演算**用「流變量（fluent）」描述會隨時間變真假的性質：事件 **initiates/terminates** 流變量（如 `Fly(Shankar,SF,DC)` 啟動 `At(Shankar,DC)`）。
- **模態邏輯與指稱不透明（§10.4）**：要談「主體知道什麼」，用**可能世界語義**——主體 a **知道** P（記 `K_a P`）當且僅當 P 在 a 所有**可及世界**中都成立。關鍵現象是**指稱不透明（referential opacity）**：即使現實世界 `Superman = ClarkKent`，`K(Lois, CanFly(Superman))` **推不出** `K(Lois, CanFly(Clark))`——因為在 Lois 可及的某個世界裡兩者不是同一人。**在模態 K 運算子內，等量代換會失效。**

> 我的統整：**指稱不透明是今天 agent 推理「別人知道什麼」時最容易踩的坑的祖先。** 一個 agent 知道某事實「以某個名字」，不代表它知道「同一事實的別名／等價形式」——這正是工具呼叫快取用表面字串當 key、或 RAG 以某實體名檢索卻漏掉其別名時，會漏掉本該命中的知識的根源。經典 KR 用「可能世界」把這件事**形式化、可檢查**；今天我們多半只能靠 entity linking／alias 正規化去近似。而 Allen 的 13 關係則是任何「時間軸推理」（排程、時序事件關聯、log 因果）繞不開的完備分類。

::: en
**Events, time, modality (§10.3–10.4).** Real knowledge must say *when* (time) and *who knows* (mind). *Allen's 13 interval relations (§10.3):* between any two intervals exactly one of 13 relations holds (precedes/meets/overlaps/starts/during/finishes/equals and their inverses). *Event calculus* uses *fluents* — properties whose truth changes over time — which events *initiate/terminate* (e.g. `Fly(Shankar,SF,DC)` initiates `At(Shankar,DC)`). *Modal logic and referential opacity (§10.4):* to talk about what an agent knows, use *possible-worlds semantics* — agent a *knows* P (written `K_a P`) iff P holds in all of a's *accessible worlds*. The key phenomenon is *referential opacity*: even if in the real world `Superman = ClarkKent`, `K(Lois, CanFly(Superman))` does *not* entail `K(Lois, CanFly(Clark))`, because in some world accessible to Lois they are not the same person. *Inside the modal K operator, substitution of equals fails.* My point: **referential opacity is the ancestor of the classic trap in agents reasoning about what others know.** An agent knowing a fact *under one name* doesn't mean it knows *the same fact under an alias/equivalent form* — exactly why a tool-call cache keyed on surface strings, or a RAG retrieval that fetches by one entity name but misses its alias, drops knowledge it should have hit. Classical KR *formalizes and checks* this with possible worlds; today we mostly approximate it with entity linking / alias normalization. And Allen's 13 relations are the complete classification any timeline reasoning (scheduling, temporal event correlation, log causality) can't avoid.
:::

::: src
出處 Source：AIMA 3rd ed. §10.3（Allen's interval algebra；event calculus, fluents, initiates/terminates）、§10.4（mental objects；modal logic；possible worlds；K operator；referential opacity；logical omniscience），作者改寫重述。「指稱不透明＝agent 別名知識漏失祖先」為作者原創論述。Paraphrased from R&N §10.3–10.4; the "referential opacity ≈ agent alias-knowledge trap" bridge is the author's.
:::

---

**範疇推理系統與預設推理（§10.5–10.6）**——真實知識的第二個事實：它**可廢止（defeasible）**。

- **語意網路＋描述邏輯（§10.5）**：語意網路用圖做**繼承**（屬性沿 ⊂／∈ 邊往上查），並允許**例外覆寫**（John 預設 2 條腿，但可覆寫成 4 條）。**描述邏輯（DL，如 CLASSIC）**把範疇寫成可組合的概念定義（`Bachelor ≡ Unmarried ⊓ Adult ⊓ Male`），核心運算是**分類（classification）/ 包攝（subsumption）**。
- **預設推理（§10.6）**：真實規則多半是「典型情況成立」。**限制推論（circumscription）**：假設「除非必要，述詞盡量為假」。**Reiter 預設邏輯**：規則 `前提 : 理由 / 結論`（鳥通常會飛）。**Nixon 菱形**：Nixon 同時是 Quaker（預設和平）與 Republican（預設不和平）→ **兩個互不相容的延伸**（非單調邏輯的招牌難題），要靠**優先序**才能選一。**JTMS（真值維護）**：每個信念記住它的**理由（justification）**；抽掉前提就**沿理由鏈傳播收回**。

> 我的統整：這一段藏著全章接回我研究的三條最重要的橋。**① DL 刻意限縮 FOL 換回可判定——這是對 Ch9「一階蘊涵只半可判定」的工程答案。** 當你願意放棄部分表達力（只准 ⊓、∀role、數量限制等受控建構子），subsumption 就變回**可判定**；這就是 OWL／知識圖譜／語意搜尋能實際跑的原因，也是「限縮語言換回可終止」這條設計紀律的範本。**② 非單調性就是 agent／RAG 的日常：** 新檢索到的證據**應該推翻**先前的暫定結論（企鵝證據一來，`Flies(Tweety)` 就得收回）——這正是 belief revision，而純單調的 FOL 做不到。**③ JTMS 的「每個信念都記住理由、前提一撤就乾淨地收回」就是 provenance／faithfulness 的祖先。** 我做可信 RAG 時那條「每條主張都要能追回來源、來源變了結論要可修正」的紀律，邏輯上就是 justification-based truth maintenance。經典 KR 把「可修正 + 可追溯」做成機制；生成式時代我們用 grounding 與引用去近似同一件事。

::: en
**Reasoning systems for categories and default reasoning (§10.5–10.6).** The second fact about real knowledge: it is *defeasible*. *Semantic networks + Description Logic (§10.5):* semantic networks do *inheritance* over a graph (look properties up along ⊂/∈ edges) and allow *exception override* (John defaults to 2 legs but can be overridden to 4). *Description Logic (DL, e.g. CLASSIC)* writes categories as composable concept definitions (`Bachelor ≡ Unmarried ⊓ Adult ⊓ Male`); its core operation is *classification / subsumption*. *Default reasoning (§10.6):* real rules usually hold "in the typical case." *Circumscription*: assume predicates are false unless forced otherwise. *Reiter default logic*: rules `prerequisite : justification / conclusion` (birds normally fly). The *Nixon diamond*: Nixon is both a Quaker (default pacifist) and a Republican (default non-pacifist) → *two incompatible extensions* (non-monotonic logic's signature puzzle), resolved only by *priority*. *JTMS (truth maintenance)*: each belief remembers its *justification*; withdraw a premise and the retraction *propagates along the justification chain*. My point: this section hides the chapter's three most important bridges back to my work. **(1) DL deliberately restricts FOL to regain decidability — the engineering answer to Ch9's "first-order entailment is only semi-decidable."** Give up some expressiveness (only ⊓, ∀role, number restrictions, etc.) and subsumption becomes *decidable* again; that's why OWL / knowledge graphs / semantic search actually run, and the template for the "restrict the language to regain termination" discipline. **(2) Non-monotonicity is the daily life of agents/RAG:** newly retrieved evidence *should overturn* prior tentative conclusions (once the penguin evidence arrives, retract `Flies(Tweety)`) — that's belief revision, which pure monotonic FOL can't do. **(3) JTMS's "every belief remembers its justification, retract cleanly when a premise is withdrawn" is the ancestor of provenance / faithfulness.** The discipline in my trustworthy-RAG work — every claim must trace to a source, and conclusions must be revisable when the source changes — is logically justification-based truth maintenance. Classical KR made "revisable + traceable" a mechanism; the generative era approximates the same with grounding and citation.
:::

::: src
出處 Source：AIMA 3rd ed. §10.5（semantic networks, inheritance, defaults/override；description logic, subsumption/classification, CLASSIC）、§10.6（circumscription；Reiter default logic；Nixon diamond / multiple extensions；truth maintenance systems, JTMS），作者改寫重述。「DL 限縮換可判定＝Ch9 半可判定的工程答案」「非單調＝agent belief revision」「JTMS＝provenance/faithfulness 祖先」為作者原創論述。Paraphrased from R&N §10.5–10.6; the three bridges are the author's original framing.
:::

## 為什麼重要 · Why it matters

Ch10 是全書從「邏輯機制」轉向「**真實世界知識怎麼工程化**」的轉折章，也是語意網（Semantic Web）／OWL／知識圖譜／本體論驅動系統的直接源頭。它補上 Ch8–9 的兩個隱藏假設：知識**不是**扁平的（要階層與結構），也**不是**單調的（要預設與修正）。

**選表示工具（PREP 論述結構）**

> **Point（論點）**：拿到一塊要表示的知識，先問三件事：「它**單調還是可廢止**？**扁平還是階層**？要不要**推理誰知道什麼**？」——答案直接選出工具。
>
> **Reason（理由）**：因為各工具買到的東西不同、代價也不同。**階層（本體論／語意網）** 用繼承換重用，但得處理**例外覆寫**；**描述邏輯** 放棄部分 FOL 表達力，換回 subsumption **可判定**（呼應 Ch9：全 FOL 只半可判定）；**模態邏輯** 能談知識但引入**指稱不透明**（不能在信念內代換）；**預設邏輯／circumscription** 能信「典型情況」，代價是**非單調**（可能多重延伸、需優先序）；**TMS** 讓信念可乾淨收回，代價是要**記錄每條理由**。
>
> **Example（例證）**：產品分類、知識圖譜、型別系統 → **本體論＋DL**（要可判定的分類）；排程、時序事件、log 因果 → **Allen 區間代數＋事件演算**；多代理、賽局、談「對手知道什麼」→ **模態邏輯**；常識推理（鳥會飛、除非企鵝）、或檢索證據會推翻舊結論的 agent → **預設邏輯＋JTMS**。
>
> **Point（結論）**：把「用哪種 KR」換成「**單調/可廢止、扁平/階層、是否談知識**」三問，工具自己浮出來。

> **一個我想接起來的橋：Ch10 的三樣東西——DL 的「限縮換可判定」、預設邏輯的「非單調」、JTMS 的「理由追溯」——合起來就是我做可信 RAG／agent 的理論骨架。** 真實 agent 面對的知識永遠是**可廢止的**（新證據推翻舊結論）、**需要可判定地推理**（否則不停機）、且**每條結論都該可追溯**（否則無法稽核）。經典 KR 在 1980 年代就把這三件事做成**機制**（circumscription／DL／TMS）；生成式時代我們用 grounding、受控檢索、引用去**近似**同一組保證。這條「結構＋可廢止＋可追溯」的線，是我把 Ch10 接回 trustworthy AI 研究的主軸——也解釋了為什麼「faithfulness／provenance」不是新發明，而是 JTMS 的現代轉世。

::: en
Ch10 is the book's pivot from "logical machinery" to "how to *engineer* real-world knowledge," and the direct source of the Semantic Web / OWL / knowledge graphs / ontology-driven systems. It supplies Ch8–9's two hidden assumptions: knowledge is *not* flat (needs hierarchy and structure) and *not* monotonic (needs defaults and revision). **P-R-E-P:** **Point** — given knowledge to represent, ask: "is it *monotonic or defeasible*? *flat or hierarchical*? do I need to *reason about who knows what*?" — the answers pick the tool. **Reason** — each tool buys something at a cost: *hierarchy (ontology/semantic nets)* trades inheritance for reuse but must handle *exception override*; *Description Logic* gives up some FOL expressiveness to make subsumption *decidable* (echoing Ch9: full FOL is only semi-decidable); *modal logic* talks about knowledge but introduces *referential opacity* (no substitution inside beliefs); *default logic/circumscription* lets you believe the "typical case" at the price of *non-monotonicity* (possible multiple extensions, needing priority); *TMS* makes beliefs cleanly retractable at the price of *recording every justification*. **Example** — product taxonomies, knowledge graphs, type systems → ontology + DL (decidable classification); scheduling, temporal events, log causality → Allen's interval algebra + event calculus; multi-agent, games, "what the opponent knows" → modal logic; commonsense (birds fly, unless penguin), or an agent whose retrieved evidence overturns prior conclusions → default logic + JTMS. **Point** — replace "which KR?" with the three questions (monotonic/defeasible, flat/hierarchical, reasoning about knowledge) and the tool surfaces. **A bridge I want to draw: Ch10's three things — DL's "restrict to regain decidability," default logic's "non-monotonicity," and JTMS's "justification tracking" — together form the theoretical backbone of my trustworthy-RAG/agent work.** Real agents always face knowledge that is *defeasible* (new evidence overturns old conclusions), must *reason decidably* (else non-termination), and should keep *every conclusion traceable* (else no audit). Classical KR made all three *mechanisms* back in the 1980s (circumscription / DL / TMS); the generative era *approximates* the same guarantees with grounding, controlled retrieval, and citation. This "structured + defeasible + traceable" line is my axis for wiring Ch10 back into trustworthy AI — and explains why faithfulness/provenance isn't a new invention but the modern reincarnation of JTMS.
:::

::: src
出處 Source：AIMA 3rd ed. §10.1–10.6 及作者觀點整合（三問選型軸、「DL 限縮換可判定呼應 Ch9」「非單調＝belief revision」「JTMS＝faithfulness/provenance 祖先」為作者原創論述，非 R&N 原文）。Author's synthesis based on R&N §10.1–10.6; the selection axis and the three bridges are the author's original framing.
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

**jsurrea AIMA Visualizations — Knowledge Representation**（MIT）用五個互動模組覆蓋 §10.1–10.6，正好把上面「本體論 → 時間/模態 → 範疇系統/預設」的論述走一遍：

| § | 模組 | 核心互動 | 學習點 |
|---|---|---|---|
| 10.1–2 | **本體論工程** | 點上層本體論的節點，看祖先鏈與繼承來的屬性；可加自訂範疇 | 階層＋成員/子集/互斥/劃分 |
| 10.3 | **事件與時間** | 拖兩個區間端點即時判定 13 種 Allen 關係之一；或走事件演算時間軸看流變量起訖 | 區間代數＋fluent |
| 10.4 | **模態邏輯** | 切主體、調可及世界，看它「知道」哪些事實；加事實觀察指稱不透明 | 可能世界＋K 運算子 |
| 10.5 | **語意網路／描述邏輯** | 跑繼承查詢（含 John 的例外覆寫）；用 DL 把個體對概念定義分類 | 繼承/例外＋subsumption |
| 10.6 | **預設推理** | 看 Nixon 菱形的兩個延伸、Reiter 預設邏輯的 Tweety、JTMS 收回信念的傳播 | 非單調＋理由維護 |

::: en
The jsurrea Knowledge Representation module (MIT) covers §10.1–10.6 with five panels that walk the arc above (ontology → time/modality → category systems/defaults): **Ontological Engineering** (click upper-ontology nodes to see ancestor chains and inherited properties; add custom categories — hierarchy + member/subset/disjoint/partition), **Events & Time** (drag two interval endpoints to classify one of the 13 Allen relations live, or step the event-calculus timeline watching fluents start/end — interval algebra + fluents), **Modal Logic** (switch agents, toggle accessible worlds to see what each "knows"; add a fact to observe referential opacity — possible worlds + K operator), **Semantic Networks / Description Logic** (run inheritance queries including John's exception override; classify individuals against DL concept definitions — inheritance/exception + subsumption), and **Default Reasoning** (see the Nixon diamond's two extensions, Reiter default logic on Tweety, and JTMS retraction propagation — non-monotonic + truth maintenance).
:::

::: src
出處 Source：jsurrea, *AIMA Visualizations*, Knowledge Representation，開源 MIT，`github.com/jsurrea/aima-visualizations`（2026-12-09 閱覽），作者觀點重述。章內容對應 AIMA 3rd ed. 第 10（12）章。Open-source MIT; author's paraphrase. Content corresponds to R&N 3rd-ed Ch10 (Ch12 in 4th-ed numbering).
:::

**動畫互動 · Live Interactive**——下面直接嵌入 Ch10 互動頁，可當場操作（§10.1–10.6）；右上角「中」鈕可切換中英：

<figure class="lesson-hero" style="margin-top:14px">
<iframe src="/acrobuster-lessons/aima-viz/chapter-10/" title="AIMA Ch10 互動視覺化 (jsurrea, MIT)" loading="lazy" style="width:100%;height:820px;border:3px solid #182046;border-radius:14px;background:#0A0A0F" allowfullscreen></iframe>
<figcaption>↑ 現場操作：點本體論節點看繼承、拖區間端點判 Allen 關係、切主體看模態知識與指稱不透明、跑語意網繼承（含例外覆寫）與 DL 分類、看 Nixon 菱形雙延伸與 JTMS 收回傳播。載不出就<a href="/acrobuster-lessons/aima-viz/chapter-10/" target="_blank" rel="noopener">另開新視窗</a>（<a href="/acrobuster-lessons/aima-viz/chapter-10-zh/" target="_blank" rel="noopener">中文版</a>）。此動畫由 <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a>（MIT）建置後內嵌於本站，中文介面為本站依原始碼重建、非 overlay，非本站作者原創演算法。<span class="en">Interact live: click ontology nodes for inheritance, drag interval endpoints to classify Allen relations, switch agents to see modal knowledge and referential opacity, run semantic-net inheritance (with exception override) and DL classification, and watch the Nixon diamond's two extensions and JTMS retraction propagation. If it doesn't load, <a href="/acrobuster-lessons/aima-viz/chapter-10/" target="_blank" rel="noopener">open in a new tab</a> (<a href="/acrobuster-lessons/aima-viz/chapter-10-zh/" target="_blank" rel="noopener">Chinese</a>). Built from <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a> (MIT), self-hosted; the Chinese UI is a source-level rebuild (not an overlay). Not this author's original algorithm work.</span></figcaption>
</figure>

## 練習題與解答 · Exercises & Answers

題目取自開源題庫 **aimacode/aima-exercises（MIT）** Ch12（＝3rd-ed Ch10）。**出處分級**：12.4（部件分解）題庫**有官方作者解 authorsanswer**，本卡解已逐一比對、與官方一致；12.8／12.16／12.27 題庫**僅有社群解（community）、無官方解**，本卡解為作者依 AIMA §10.1–10.6 概念推導（已標明，不冒稱官方）。（另註：§10.6 預設推理在該題庫僅留「待補」註記、無正式題，故此處不杜撰 Nixon／TMS 題。）

**練習 12.4（part-decomposition）— 仿照 ExhaustiveDecomposition／Partition／Disjoint，定義 ExhaustivePartDecomposition／PartPartition／PartwiseDisjoint。並問：是否 PartPartition(s, BunchOf(s))？** 〔✅ 官方作者解 authorsanswer〕

**白話**：原本談「一個集合的*成員*怎麼劃分它所屬的範疇」，這題改談「一個東西的*部分*怎麼劃分它整體」。核心動作只有一個——**把「屬於（Member／∈）」整個換成「是部分（PartOf）」**，定義就平移過去了。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 250" width="100%" role="img" aria-label="同構平移:範疇版(成員∈)三件組 Disjoint/ExhaustiveDecomposition/Partition,把∈換成PartOf,得組合版 PartwiseDisjoint/ExhaustivePartDecomposition/PartPartition。結構一樣,只換一個關係。">
<rect x="0" y="0" width="720" height="250" rx="16" fill="#0F1535"/>
<text x="360" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">同構平移：只把「∈」換成「PartOf」</text>
<rect x="28" y="50" width="280" height="170" rx="12" fill="#12243A" stroke="#5BC0EB" stroke-width="2"/>
<text x="168" y="74" text-anchor="middle" fill="#8FD3F4" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">範疇版（成員 ∈）</text>
<g fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12"><text x="46" y="104">Disjoint（兩兩無共同成員）</text><text x="46" y="134">ExhaustiveDecomposition</text><text x="62" y="152">（成員窮盡覆蓋父範疇）</text><text x="46" y="184">Partition ＝ 前兩者</text></g>
<image href="../assets/acro-5a10.png" x="262" y="188" width="40" height="26"/>
<line x1="312" y1="135" x2="406" y2="135" stroke="#34C759" stroke-width="3" marker-end="url(#ar124)"/>
<text x="359" y="124" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">∈ → PartOf</text>
<text x="359" y="152" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">結構不變</text>
<rect x="412" y="50" width="280" height="170" rx="12" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="552" y="74" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">組合版（部分 PartOf）</text>
<g fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12"><text x="430" y="104">PartwiseDisjoint（兩兩無共同部分）</text><text x="430" y="134">ExhaustivePartDecomposition</text><text x="446" y="152">（部分窮盡覆蓋整體）</text><text x="430" y="184">PartPartition ＝ 前兩者</text></g>
<image href="../assets/acro-manten.png" x="646" y="188" width="40" height="26"/>
<defs><marker id="ar124" markerWidth="9" markerHeight="9" refX="5" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#34C759"/></marker></defs>
</svg>
<figcaption>↑ 範疇版三件組（左，5A10）把「屬於 ∈」整個換成「是部分 PartOf」，就得組合版（右，Manten）。完全同構，只換一個關係。<span class="en">Replace Member/∈ wholesale with PartOf and the category triple (left) becomes the part triple (right) — structurally isomorphic, one relation swapped.</span></figcaption>
</figure>

**三個定義（白話＋形式）：**

| 名稱 | 白話 | 形式（把 ∈ 換成 PartOf 即得） |
|---|---|---|
| **PartwiseDisjoint(s)** | s 裡的東西**兩兩不共享任何部分** | `∀o₁,o₂ (o₁∈s ∧ o₂∈s ∧ o₁≠o₂) ⇒ ¬∃p (PartOf(p,o₁) ∧ PartOf(p,o₂))` |
| **ExhaustivePartDecomposition(s, o)** | o 的部分**恰好**是 s 各元素部分的**聯集** | `∀p (PartOf(p,o) ⇔ ∃o₂ (o₂∈s ∧ PartOf(p,o₂)))` |
| **PartPartition(s, o)** | 上面兩個**同時**成立 | `ExhaustivePartDecomposition(s,o) ∧ PartwiseDisjoint(s)` |

**核心問題：是否 PartPartition(s, BunchOf(s))？** `BunchOf(s)` 就是「把 s 中**所有元素的所有部分**都收進來當自己部分」的整體——順定義推：

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 300" width="100%" role="img" aria-label="流程圖:問 PartPartition(s, BunchOf(s))? → ①ExhaustivePartDecomposition因BunchOf定義恆成立(免費) → ②PartwiseDisjoint:元素兩兩共享部分嗎? 不共享→是劃分;共享→不是劃分。結論 iff PartwiseDisjoint(s)。">
<rect x="0" y="0" width="720" height="300" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">流程圖：PartPartition(s, BunchOf(s)) 成立嗎？</text>
<rect x="250" y="44" width="220" height="38" rx="19" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="360" y="68" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="12.5" font-weight="700">問：PartPartition(s, BunchOf(s))?</text>
<line x1="360" y1="82" x2="360" y2="100" stroke="#8892b0" stroke-width="2" marker-end="url(#ar124b)"/>
<rect x="160" y="100" width="400" height="48" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="360" y="120" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="12.5" font-weight="700">① 窮盡覆蓋 ExhaustivePartDecomposition？</text>
<text x="360" y="138" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">BunchOf 定義上就收齊所有部分 → 恆成立（免費 ✓）</text>
<line x1="360" y1="148" x2="360" y2="166" stroke="#8892b0" stroke-width="2" marker-end="url(#ar124b)"/>
<rect x="210" y="166" width="300" height="44" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="360" y="186" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="12.5" font-weight="700">② 互斥 PartwiseDisjoint？</text>
<text x="360" y="203" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">s 的元素兩兩共享部分嗎？（這條才可能壞）</text>
<line x1="300" y1="210" x2="200" y2="242" stroke="#34C759" stroke-width="2" marker-end="url(#ar124b)"/>
<text x="214" y="230" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">不共享</text>
<rect x="70" y="244" width="240" height="44" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="190" y="264" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">✅ 是劃分 PartPartition</text>
<text x="190" y="281" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10.5">兩條件都成立</text>
<line x1="420" y1="210" x2="520" y2="242" stroke="#E74238" stroke-width="2" marker-end="url(#ar124b)"/>
<text x="508" y="230" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">共享</text>
<rect x="410" y="244" width="240" height="44" rx="10" fill="#2A1620" stroke="#E74238" stroke-width="2"/>
<text x="530" y="264" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">❌ 不是劃分</text>
<text x="530" y="281" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10.5">覆蓋✓但重疊，互斥✗</text>
<defs><marker id="ar124b" markerWidth="8" markerHeight="8" refX="4.5" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#8892b0"/></marker></defs>
</svg>
<figcaption>↑ ①窮盡覆蓋因 BunchOf 的定義<strong>恆成立（免費）</strong>；成敗全看 ②互斥——s 的元素<strong>兩兩共享部分嗎</strong>？不共享＝劃分，共享＝只覆蓋不劃分。<span class="en">Exhaustive cover always holds by BunchOf's definition (free); success hinges on disjointness — do s's elements share any part pairwise? No = partition, yes = covers but not a partition.</span></figcaption>
</figure>

**真實演練：萌蝦分蛋糕**——

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 230" width="100%" role="img" aria-label="蛋糕反例:整塊蛋糕分三段。5A10拿左2/3(左+中),Manten拿右2/3(中+右),中1/3兩人都算=共享部分。合起來=整塊(窮盡✓)但重疊(互斥✗)→不是劃分。">
<rect x="0" y="0" width="720" height="230" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">s = { 左 2/3 塊、右 2/3 塊 }，是整塊蛋糕的劃分嗎？</text>
<rect x="160" y="70" width="133" height="70" fill="#6B4226" stroke="#F5F7FC" stroke-width="1.5"/>
<rect x="293" y="70" width="134" height="70" fill="#A86B3C" stroke="#F5F7FC" stroke-width="1.5"/>
<rect x="427" y="70" width="133" height="70" fill="#6B4226" stroke="#F5F7FC" stroke-width="1.5"/>
<text x="226" y="110" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">左 1/3</text>
<text x="360" y="105" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">中 1/3</text>
<text x="360" y="122" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="10">（被共享）</text>
<text x="493" y="110" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">右 1/3</text>
<path d="M160 64 L160 56 L427 56 L427 64" fill="none" stroke="#5BC0EB" stroke-width="2"/>
<text x="293" y="50" text-anchor="middle" fill="#8FD3F4" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">5A10 拿「左 2/3」＝左+中</text>
<image href="../assets/acro-5a10.png" x="120" y="86" width="40" height="26"/>
<path d="M293 146 L293 154 L560 154 L560 146" fill="none" stroke="#F2C14E" stroke-width="2"/>
<text x="426" y="170" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">Manten 拿「右 2/3」＝中+右</text>
<image href="../assets/acro-manten.png" x="562" y="86" width="40" height="26"/>
<rect x="110" y="186" width="500" height="34" rx="8" fill="#2A1620" stroke="#E74238" stroke-width="1.5"/>
<text x="360" y="207" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">合起來＝整塊蛋糕（窮盡 ✓）但中段被兩人共享（互斥 ✗）→ 不是劃分</text>
<image href="../assets/acro-ikari.png" x="616" y="188" width="46" height="30"/>
</svg>
<figcaption>↑ 5A10 宣稱「左 2/3」、Manten 宣稱「右 2/3」，中間 1/3 兩隻都算進自己那塊＝**共享部分**。合起來確實是整塊蛋糕（<code>BunchOf</code> 窮盡 ✓），但因重疊**不是劃分**（互斥 ✗）——IKARI 抓包。這正是官方「手掌被各手指共享」反例的等價版。<span class="en">5A10 claims the left 2/3, Manten the right 2/3; the middle third is counted by both = a shared part. Together the whole cake (exhaustive ✓) but the overlap means not a partition (disjoint ✗) — equivalent to the official "palm shared by the fingers" counterexample.</span></figcaption>
</figure>

**動手玩：這樣分，是 PartPartition 嗎？**

<figure class="lesson-hero" style="margin:10px 0">
<div id="pp124" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：窮盡常常免費，互斥才是真考點</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: exhaustive is free, disjoint is the real test</div>
<div id="pp124-chips" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:12px"></div>
<div id="pp124-panel" style="background:#1A2140;border-radius:10px;padding:14px;min-height:150px"></div>
</div>
<script>
(function(){
  var T=[
    {n:"s = { 左 1/2、右 1/2 }（正中一刀）",ok:true,cover:"✓ 窮盡",dis:"✓ 互斥",note:"乾淨對半、不重疊、也沒遺漏→兩條件都過。是 PartPartition。這就是『切一刀』的理想劃分。"},
    {n:"s = { 左 2/3、右 2/3 }（兩隻都想多拿）",ok:false,cover:"✓ 窮盡",dis:"✗ 共享中段",note:"合起來還是整塊(窮盡✓),但中間 1/3 被兩塊共享(互斥✗)→不是劃分。覆蓋騙過你,互斥才是破綻。(＝本題主反例／官方手指反例)"},
    {n:"s = { 左 1/3、右 1/3 }（只切兩小塊）",ok:false,cover:"✗ 漏中段",dis:"✓ 互斥",note:"這兩塊不重疊(互斥✓),但中間 1/3 沒被任何一塊收到→對『整塊蛋糕』不窮盡(注意:BunchOf(s)=左+右兩段,對『這個 BunchOf』它其實仍是劃分;窮盡是『相對於哪個整體』)。"},
    {n:"s = { 上半、下半、左半 }",ok:false,cover:"✓ 窮盡",dis:"✗ 大量重疊",note:"三塊蓋滿整塊(窮盡✓),但左上角同時屬於『上半』『左半』→嚴重共享(互斥✗)。塊數多不等於劃分,重疊才是關鍵。"}
  ];
  var chips=document.getElementById("pp124-chips"), panel=document.getElementById("pp124-panel"); var cur=0;
  function render(){
    var t=T[cur]; var col=t.ok?"#34C759":"#E74238"; var tag=t.ok?"✅ 是 PartPartition":"❌ 不是 PartPartition";
    panel.innerHTML=
      '<div style="font-size:14px;font-weight:700;line-height:1.5">'+t.n+'</div>'+
      '<div style="margin:10px 0;display:flex;gap:10px;flex-wrap:wrap"><span style="font-size:12px;padding:3px 9px;border-radius:12px;background:#16351F;color:#80E0A0;font-weight:700">窮盡覆蓋 '+t.cover+'</span><span style="font-size:12px;padding:3px 9px;border-radius:12px;background:#2A2410;color:#FFD166;font-weight:700">互斥 '+t.dis+'</span></div>'+
      '<div style="font-size:17px;font-weight:700;color:'+col+';margin-bottom:6px">'+tag+'</div>'+
      '<div style="font-size:13px;line-height:1.65;color:#E8ECF7">'+t.note+'</div>';
  }
  T.forEach(function(t,i){
    var b=document.createElement("button"); b.type="button"; b.textContent=(i+1); b.title=t.n;
    b.style.cssText="width:34px;height:34px;border:2px solid #2A3357;border-radius:17px;background:#141A33;color:#F5F7FC;font-weight:700;cursor:pointer;font-size:13px;font-family:Helvetica,Arial,sans-serif";
    b.onclick=function(){ cur=i; Array.prototype.forEach.call(chips.children,function(x,j){ var c=T[j].ok?"#34C759":"#E74238"; x.style.background=(j===i)?c:"#141A33"; x.style.color=(j===i)?"#0F1535":"#F5F7FC"; }); render(); };
    chips.appendChild(b);
  });
  chips.children[0].style.background="#34C759"; chips.children[0].style.color="#0F1535"; render();
})();
</script>
<figcaption>↑ 點編號 1–4：對半一刀＝劃分；左 2/3+右 2/3＝重疊不劃分；左 1/3+右 1/3＝漏中段；上半+下半+左半＝塊數多但重疊。口訣：窮盡常常免費，互斥才是你要盯的那條。<span class="en">Click 1–4: clean halves = partition; left-2/3 + right-2/3 = overlap; left-1/3 + right-1/3 = misses middle; top+bottom+left = many pieces but overlap. Maxim: exhaustive cover is often free; disjointness is the one to watch.</span></figcaption>
</figure>

**形式解（精簡）：**

> 把「成員（Member／∈）」換成「部分（PartOf）」即得組合版定義：<br>
> • **PartwiseDisjoint(s)**：`∀o₁,o₂ (o₁∈s ∧ o₂∈s ∧ o₁≠o₂) ⇒ ¬∃p (PartOf(p,o₁) ∧ PartOf(p,o₂))`。<br>
> • **ExhaustivePartDecomposition(s, o)**：`∀p (PartOf(p,o) ⇔ ∃o₂ (o₂∈s ∧ PartOf(p,o₂)))`。<br>
> • **PartPartition(s, o)**：＝ ExhaustivePartDecomposition(s,o) ∧ PartwiseDisjoint(s)。<br>
> **是否 PartPartition(s, BunchOf(s))？** BunchOf(s) 定義上就「以 s 中元素的所有部分為部分」，故 ExhaustivePartDecomposition(s, BunchOf(s)) **恆成立**；但 PartwiseDisjoint(s) **不一定**（元素可能共享部分）。<br>
> 結論：**PartPartition(s, BunchOf(s)) 當且僅當 PartwiseDisjoint(s)。** 反例：s = { 蛋糕左 2/3、右 2/3 }，中 1/3 共享 → 是整塊但非劃分。<br>
> 教學點：Member 版與 PartOf 版結構**同構**（只換「屬於↔是部分」）；「窮盡覆蓋」容易成立、「互斥」才是真正的約束——和範疇 Partition 一模一樣。<br>
> ✅ **與官方解比對**：三個定義與充分條件 `PartwiseDisjoint(s) ⇒ PartPartition(s, BunchOf(s))` 皆與題庫**官方作者解 authorsanswer 一致**；官方反例用「手與手指」（手指共享手掌），本卡改用蛋糕左 2/3、右 2/3 共享中段，**等價**。

**練習（點選即時對錯）：**

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz124" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：為什麼 PartPartition(s, BunchOf(s)) 的成敗只看 PartwiseDisjoint(s)？</div>
<div id="qz124-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz124-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz124-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="BunchOf(s) 的定義是『以 s 中所有元素的所有部分為自己部分』的整體。問:為什麼成敗只取決於互斥、與窮盡覆蓋無關？";
  var OPT=[
    "因為 ExhaustivePartDecomposition(s, BunchOf(s)) 依 BunchOf 的定義『恆成立』(BunchOf 就是收齊 s 元素所有部分的整體,故『o 的部分恰好是各元素部分的聯集』自動為真);PartPartition=窮盡∧互斥,窮盡那半被定義白送,剩下唯一可能壞的就是互斥 PartwiseDisjoint",
    "因為 PartwiseDisjoint 本來就蘊含 ExhaustivePartDecomposition，互斥成立覆蓋就自動成立",
    "因為 BunchOf(s) 永遠讓 s 的元素互不共享部分，所以兩條件永遠同時成立",
    "因為窮盡覆蓋根本不是劃分的必要條件，可以直接忽略"
  ]; var ANS=0;
  var EXP="【正解】A。關鍵在 BunchOf 的定義:它就是『把 s 裡每個元素的每個部分都收進來』的整體 o。於是 ExhaustivePartDecomposition(s,o) 兩個方向都由定義直接成立(⇐:元素的部分當然是 BunchOf 的部分;⇒:BunchOf 沒多出來的部分)→窮盡那半永遠為真、不花力氣。PartPartition=窮盡∧互斥,前者恆真→整個合取等價於後者→iff PartwiseDisjoint(s)。B 錯:互斥不蘊含窮盡(例:s={左1/3,右1/3}互斥但對整塊不窮盡)。C 錯:BunchOf 完全不保證互斥——反例就是左2/3+右2/3共享中段。D 錯:窮盡是劃分定義的一半,不能忽略;只是此題因 BunchOf 讓它恰好免費成立。口訣:窮盡被定義白送,互斥才是你要戳的那條。";
  var qEl=document.getElementById("qz124-q"), oEl=document.getElementById("qz124-opts"), eEl=document.getElementById("qz124-exp");
  qEl.innerHTML=Q; var done=false;
  OPT.forEach(function(txt,idx){
    var b=document.createElement("button");
    b.type="button"; b.innerHTML=String.fromCharCode(65+idx)+". "+txt;
    b.style.cssText="text-align:left;padding:9px 12px;border:none;border-radius:8px;background:#2A3357;color:#F5F7FC;font-weight:700;cursor:pointer;font-family:Helvetica,Arial,sans-serif;font-size:13px;line-height:1.5";
    b.onclick=function(){
      if(done)return; done=true; var ok=(idx===ANS);
      b.style.background=ok?"#34C759":"#E74238"; b.style.color=ok?"#0F1535":"#FFFFFF";
      if(!ok){oEl.children[ANS].style.background="#34C759"; oEl.children[ANS].style.color="#0F1535";}
      eEl.innerHTML='<span style="color:'+(ok?"#34C759":"#F2C14E")+';font-weight:700">'+(ok?"答對了！":"再想想，看解析：")+'</span><br>'+EXP;
    };
    oEl.appendChild(b);
  });
})();
</script>
<figcaption>↑ 點一個選項即時對錯＋解析。口訣：BunchOf 讓窮盡覆蓋被定義白送，所以 PartPartition 成敗只剩互斥這一條。<span class="en">Click for feedback; the maxim: BunchOf makes exhaustive cover free by definition, so PartPartition hinges only on PartwiseDisjoint.</span></figcaption>
</figure>

**練習 12.8 — 說出下列每對真實事件之間成立的區間代數關係：LK（甘迺迪的一生）、IK（甘迺迪的嬰兒期）、PK（甘迺迪的總統任期）、LJ（詹森的一生）、PJ（詹森的總統任期）、LO（歐巴馬的一生）。** 〔社群解 community；本卡解為作者推導〕

**白話**：Allen 區間代數說——任意兩個「時間區間」之間，**恰好**成立 13 種關係之一（precedes/meets/overlaps/starts/during/finishes/equals 及其 6 個逆向）。判斷方法就一句：**比兩個區間的「起點」與「終點」誰先誰後、是否重合**。先把史實畫成時間軸：

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 320" width="100%" role="img" aria-label="時間軸甘特圖:LJ詹森一生1908-1973、LK甘迺迪一生1917-1963、IK嬰兒期1917-1919、PK甘迺迪任期1961-1963、PJ詹森任期1963-1969、LO歐巴馬1961至今。1963-11遇刺那條垂直線上:LK與PK同時結束(finishes)、PJ同刻開始(meets)。">
<rect x="0" y="0" width="720" height="320" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">史實時間軸（甘特圖）：六個區間</text>
<!-- axis -->
<line x1="110" y1="258" x2="690" y2="258" stroke="#5B6480" stroke-width="1.5"/>
<g fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10" text-anchor="middle">
<line x1="110" y1="254" x2="110" y2="262" stroke="#5B6480"/><text x="110" y="276">1908</text>
<line x1="154" y1="254" x2="154" y2="262" stroke="#5B6480"/><text x="154" y="276">1917</text>
<line x1="380" y1="254" x2="380" y2="262" stroke="#5B6480"/><text x="380" y="276">1963</text>
<line x1="429" y1="254" x2="429" y2="262" stroke="#5B6480"/><text x="429" y="276">1973</text>
<line x1="690" y1="254" x2="690" y2="262" stroke="#5B6480"/><text x="690" y="276">2026</text>
</g>
<!-- 1963-11 pivotal vertical line -->
<line x1="380" y1="56" x2="380" y2="258" stroke="#F2C14E" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="384" y="52" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="10" font-weight="700">1963-11 遇刺那一刻</text>
<!-- bars -->
<rect x="110" y="64" width="319" height="18" rx="4" fill="#5BC0EB"/><text x="116" y="78" fill="#0F1535" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">LJ 詹森一生 1908–1973</text>
<rect x="154" y="90" width="226" height="18" rx="4" fill="#80E0A0"/><text x="160" y="104" fill="#0F1535" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">LK 甘迺迪一生 1917–1963</text>
<rect x="154" y="116" width="12" height="18" rx="3" fill="#A78BFA"/><text x="172" y="130" fill="#C4B5FD" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">IK 嬰兒期 1917–1919</text>
<rect x="368" y="142" width="12" height="18" rx="3" fill="#F2C14E"/><text x="300" y="156" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700" text-anchor="end">PK 甘迺迪任期 1961–1963　</text>
<rect x="380" y="168" width="30" height="18" rx="4" fill="#FF8A80"/><text x="416" y="182" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">PJ 詹森任期 1963–1969</text>
<rect x="370" y="194" width="320" height="18" rx="4" fill="#E0A458"/><text x="376" y="208" fill="#0F1535" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">LO 歐巴馬 1961–迄今</text>
<text x="230" y="232" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10.5">↑ 1963 那條線上：LK 與 PK 同刻結束＝finishes；PJ 同刻起＝meets</text>
<image href="../assets/acro-5a10.png" x="636" y="60" width="40" height="26"/>
<image href="../assets/acro-manten.png" x="636" y="190" width="40" height="26"/>
</svg>
<figcaption>↑ 把六個事件畫成時間軸：bar 的左端＝起點、右端＝終點。看兩個 bar 的端點對齊關係，就能讀出 Allen 關係。黃色虛線＝1963-11 遇刺那一刻（LK 生命與 PK 任期同刻終、PJ 任期同刻起——一次看到 finishes 與 meets）。<span class="en">Draw the six events as a timeline: a bar's left edge = start, right edge = end. Reading how two bars' endpoints align gives the Allen relation. The yellow dashed line = the 1963 assassination instant (LK's life and PK's term both end, PJ's term begins — finishes and meets in one glance).</span></figcaption>
</figure>

**表：六對最具教學性的關係**

| 配對 | 關係 | 白話理由 |
|---|---|---|
| IK vs LK | `starts` | 嬰兒期與生命**同刻開始**（出生），但 IK 先結束 |
| PK vs LK | `finishes` | 任期與生命**同刻結束**（遇刺），但 PK 晚於生命起點才開始 |
| IK vs PK | `precedes` | 嬰兒期整段在總統任期開始**之前**就結束（中間有空檔） |
| LK vs LJ | `during` | 甘迺迪一生**完全落在**詹森一生（1908–1973）之內 |
| PK vs PJ | `meets` | 甘迺迪任期結束的**同一刻**詹森任期開始（無縫接替、不重疊） |
| PK vs LO | `overlaps` | 任期 1961 起、歐巴馬生於 1961-08、任期 1963 止＝**真的重疊一段**（歐巴馬生於甘迺迪任內，最反直覺） |

**流程圖：怎麼判兩區間 A、B 的關係（完整判定樹，設 A 起點不晚於 B）**

> **三個問題就定關係**：① A 的終點 vs B 的起點（碰不碰得到）→ ② 若重疊，兩段同一刻開始嗎 → ③ 若不同刻開始（A 先開始），再比兩段的終點誰先。每個終點結果都是一個明確的關係，下圖把它們全畫出來（不再只用一行文字帶過）。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 384" width="100%" role="img" aria-label="Allen完整判定樹(設A起點≤B起點):問①A終vs B起:A終<B起→precedes(中間有空檔);A終=B起→meets(接觸不重疊);A終>B起→重疊,問②。問②起點同刻嗎:A起=B起→starts(A先結束)或equals(同結束);A起<B起→問③。問③A先開始,比終點:A終<B終→overlaps(錯開重疊,PK與LO);A終=B終→finished-by(尾端對齊,=PK finishes LK的逆);A終>B終→contains(A整個包住B,=LK during LJ的逆)。7基本+6逆向=13種,完備互斥。">
<rect x="0" y="0" width="720" height="384" rx="16" fill="#0F1535"/>
<text x="360" y="24" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">完整判定樹：三個問題定出 13 種關係（設 A 起點 ≤ B 起點）</text>
<!-- Q1 -->
<rect x="268" y="38" width="184" height="34" rx="8" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/><text x="360" y="54" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="11.5" font-weight="700">問①：A 的終點 vs B 的起點？</text><text x="360" y="67" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">碰不碰得到？</text>
<!-- Q1 branches -->
<line x1="300" y1="72" x2="120" y2="96" stroke="#8892b0" stroke-width="2" marker-end="url(#ar128)"/><text x="170" y="86" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="9.5">A終 &lt; B起</text>
<line x1="360" y1="72" x2="360" y2="96" stroke="#8892b0" stroke-width="2" marker-end="url(#ar128)"/><text x="392" y="86" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="9.5">A終 = B起</text>
<line x1="420" y1="72" x2="602" y2="96" stroke="#8892b0" stroke-width="2" marker-end="url(#ar128)"/><text x="548" y="86" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="9.5">A終 &gt; B起</text>
<!-- precedes -->
<rect x="20" y="98" width="196" height="44" rx="8" fill="#16351F" stroke="#34C759" stroke-width="1.5"/><text x="118" y="116" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">precedes（p）</text><text x="118" y="132" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9.5">A 完全在 B 之前，中間有空檔（IK→PK）</text>
<!-- meets -->
<rect x="262" y="98" width="196" height="44" rx="8" fill="#16351F" stroke="#34C759" stroke-width="1.5"/><text x="360" y="116" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">meets（m）</text><text x="360" y="132" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9.5">剛好接上、不重疊（PK→PJ）</text>
<!-- Q2 -->
<rect x="504" y="98" width="196" height="44" rx="8" fill="#2A2410" stroke="#F2C14E" stroke-width="1.5"/><text x="602" y="116" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="11.5" font-weight="700">重疊 → 問②</text><text x="602" y="132" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9.5">兩段同一刻開始嗎？A起 = B起？</text>
<!-- Q2 branches -->
<line x1="560" y1="142" x2="440" y2="166" stroke="#8892b0" stroke-width="2" marker-end="url(#ar128)"/><text x="452" y="158" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="9.5">同刻起</text>
<line x1="644" y1="142" x2="644" y2="166" stroke="#8892b0" stroke-width="2" marker-end="url(#ar128)"/><text x="648" y="158" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="9.5">A起 &lt; B起</text>
<!-- starts/equals -->
<rect x="336" y="168" width="208" height="44" rx="8" fill="#16351F" stroke="#34C759" stroke-width="1.5"/><text x="440" y="186" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="11.5" font-weight="700">starts（s）／ equals</text><text x="440" y="202" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9.5">A 先結束＝starts（IK→LK）；同結束＝equals</text>
<!-- Q3 -->
<rect x="556" y="168" width="152" height="44" rx="8" fill="#2A2410" stroke="#F2C14E" stroke-width="1.5"/><text x="632" y="186" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">問③：比終點</text><text x="632" y="202" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9.5">A 先開始，A終 vs B終？</text>
<!-- Q3 rail: from Q3 down then fan to 3 leaves -->
<line x1="632" y1="212" x2="632" y2="228" stroke="#8892b0" stroke-width="2"/>
<line x1="134" y1="228" x2="632" y2="228" stroke="#8892b0" stroke-width="2"/>
<line x1="134" y1="228" x2="134" y2="248" stroke="#8892b0" stroke-width="2" marker-end="url(#ar128)"/><text x="134" y="242" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="9.5">A終 &lt; B終</text>
<line x1="360" y1="228" x2="360" y2="248" stroke="#8892b0" stroke-width="2" marker-end="url(#ar128)"/><text x="360" y="242" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="9.5">A終 = B終</text>
<line x1="586" y1="228" x2="586" y2="248" stroke="#8892b0" stroke-width="2" marker-end="url(#ar128)"/><text x="586" y="242" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="9.5">A終 &gt; B終</text>
<!-- overlaps leaf -->
<rect x="24" y="250" width="220" height="70" rx="8" fill="#16351F" stroke="#34C759" stroke-width="1.5"/><text x="134" y="268" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">overlaps（o）</text><text x="134" y="285" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9.5">A 先開始也先結束，中間真的交疊</text><text x="134" y="301" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9.5">（像兩段錯開搭接）</text><text x="134" y="315" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="9.5">例：PK→LO（歐巴馬生於甘迺迪任期內）</text>
<!-- finished-by leaf -->
<rect x="250" y="250" width="220" height="70" rx="8" fill="#16351F" stroke="#34C759" stroke-width="1.5"/><text x="360" y="268" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">finished-by（fi）</text><text x="360" y="285" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9.5">A 先開始，但兩段同一刻結束</text><text x="360" y="301" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9.5">（尾端對齊）</text><text x="360" y="315" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="9.5">＝「PK finishes LK」的逆（同在1963結束）</text>
<!-- contains leaf -->
<rect x="476" y="250" width="220" height="70" rx="8" fill="#16351F" stroke="#34C759" stroke-width="1.5"/><text x="586" y="268" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">contains（di）</text><text x="586" y="285" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9.5">A 先開始、也較晚結束 → A 把 B 整個包住</text><text x="586" y="301" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9.5">（B 完全在 A 之內）</text><text x="586" y="315" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="9.5">＝「LK during LJ」的逆（詹森一生包住甘迺迪）</text>
<!-- footer -->
<rect x="40" y="334" width="640" height="34" rx="8" fill="#141A33" stroke="#2A3357" stroke-width="1"/><text x="360" y="355" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10.5">7 個基本關係（precedes／meets／overlaps／starts／during／finishes／equals）＋ 6 個逆向 ＝ 13 種，完備且互斥</text>
<defs><marker id="ar128" markerWidth="8" markerHeight="8" refX="4.5" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#8892b0"/></marker></defs>
</svg>
<figcaption>↑ 完整判定樹：三問到底。① A 終 vs B 起 → precedes（有空檔）／meets（剛接上）／重疊；② 重疊再問「同刻開始嗎」→ starts（A 先結束）或 equals（同結束）；③ 不同刻（A 先開始）再比終點 → **A 終較早＝overlaps（錯開交疊，PK與LO）、同時結束＝finished-by（尾端對齊）、A 終較晚＝contains（A 包住 B）**。7 基本＋6 逆向＝13 種，完備互斥。<span class="en">Complete decision tree, three questions deep. ① A's end vs B's start → precedes (gap) / meets (just touching) / overlap; ② if overlapping, "same start?" → starts (A ends first) or equals (same end); ③ if not (A starts first), compare ends → <b>A ends earlier = overlaps (staggered, PK & LO), same end = finished-by (tails aligned), A ends later = contains (A engulfs B)</b>. 7 base + 6 inverse = 13 relations, complete and mutually exclusive.</span></figcaption>
</figure>

**萌蝦生活化演練（互動）**：把「排會議/任務時段」當成區間——這正是排程器每天在做的事。點一對，看關係＋迷你圖：

<figure class="lesson-hero" style="margin:10px 0">
<div id="t128" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：點一對，讀出 Allen 關係</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: pick a pair, see the interval relation</div>
<div id="t128-chips" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:12px"></div>
<div id="t128-panel" style="background:#1A2140;border-radius:10px;padding:14px;min-height:170px"></div>
</div>
<script>
(function(){
  // a=[start%,end%], b=[start%,end%] on a 0..100 track
  var T=[
    {n:"IK vs LK",rel:"starts",col:"#A78BFA",a:[0,18],b:[0,82],an:"IK 嬰兒期",bn:"LK 一生",note:"兩者同刻『開始』(出生),但 IK 先結束 → starts。生活版:兩個任務同一秒開工,一個先收工。"},
    {n:"PK vs LK",rel:"finishes",col:"#F2C14E",a:[55,82],b:[0,82],an:"PK 任期",bn:"LK 一生",note:"兩者同刻『結束』(遇刺),但 PK 晚才開始 → finishes。生活版:兩個任務同一秒收工,一個晚點才開工。"},
    {n:"IK vs PK",rel:"precedes",col:"#34C759",a:[0,18],b:[55,78],an:"IK 嬰兒期",bn:"PK 任期",note:"IK 整段在 PK 開始前就結束,中間有空檔 → precedes。生活版:上午會先散了,下午會還沒開始。"},
    {n:"LK vs LJ",rel:"during",col:"#5BC0EB",a:[18,78],b:[0,100],an:"LK 一生",bn:"LJ 一生",note:"LK 完全被 LJ 包住(起點晚、終點早) → during。生活版:短會完全落在一場長會的中間。"},
    {n:"PK vs PJ",rel:"meets",col:"#FF8A80",a:[0,50],b:[50,85],an:"PK 任期",bn:"PJ 任期",note:"PK 結束的同一刻 PJ 開始,接觸但不重疊 → meets。生活版:前一場一結束、下一場立刻接上,中間零秒。"},
    {n:"PK vs LO",rel:"overlaps",col:"#E0A458",a:[0,50],b:[35,100],an:"PK 任期",bn:"LO 一生",note:"PK 先開始,結束時 LO 仍進行,且重疊一段(35–50) → overlaps。生活版:你的會還沒散,同事的會已經開始了。⚠️ 與 meets 的差別=有沒有真的重疊。"}
  ];
  var chips=document.getElementById("t128-chips"), panel=document.getElementById("t128-panel"); var cur=0;
  function bar(seg,color,label){
    return '<div style="position:relative;height:22px;margin:4px 0;background:#0F1535;border-radius:5px">'+
      '<div style="position:absolute;left:'+seg[0]+'%;width:'+(seg[1]-seg[0])+'%;top:0;bottom:0;background:'+color+';border-radius:5px"></div>'+
      '<span style="position:absolute;left:4px;top:3px;font-size:10px;color:#C8D0E8">'+label+'</span></div>';
  }
  function render(){
    var t=T[cur];
    panel.innerHTML=
      '<div style="font-size:15px;font-weight:700">'+t.n+' → <span style="color:'+t.col+'">`'+t.rel+'`</span></div>'+
      '<div style="margin:10px 0">'+bar(t.a,t.col,t.an)+bar(t.b,"#3A4668",t.bn)+'</div>'+
      '<div style="font-size:13px;line-height:1.65;color:#E8ECF7">'+t.note+'</div>';
  }
  T.forEach(function(t,i){
    var b=document.createElement("button"); b.type="button"; b.textContent=t.n;
    b.style.cssText="padding:7px 11px;border:2px solid #2A3357;border-radius:16px;background:#141A33;color:#F5F7FC;font-weight:700;cursor:pointer;font-size:11px;font-family:Helvetica,Arial,sans-serif";
    b.onclick=function(){ cur=i; Array.prototype.forEach.call(chips.children,function(x,j){ x.style.background=(j===i)?T[j].col:"#141A33"; x.style.color=(j===i)?"#0F1535":"#F5F7FC"; }); render(); };
    chips.appendChild(b);
  });
  chips.children[0].style.background=T[0].col; chips.children[0].style.color="#0F1535"; render();
})();
</script>
<figcaption>↑ 點不同配對：上面彩色 bar＝前一個事件、下面灰 bar＝後一個，看兩條的端點對齊就讀出關係。把事件換成「會議/任務時段」，這張表就是排程器的底層邏輯。<span class="en">Click a pair: the colored bar = the first event, the grey bar = the second; read the relation from how their endpoints align. Swap events for meeting/task slots and this table is a scheduler's underlying logic.</span></figcaption>
</figure>

**練習（點選即時對錯）：**

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz128" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：meets 還是 overlaps？最容易混的一題</div>
<div id="qz128-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz128-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz128-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="甘迺迪總統任期(PK, 1961-01 ~ 1963-11)與歐巴馬一生(LO, 1961-08 起迄今)之間,成立哪個 Allen 關係？";
  var OPT=[
    "overlaps——PK 先開始(1961-01)，歐巴馬 1961-08 出生時 PK 仍進行，而 PK 於 1963-11 結束時 LO 仍continues：兩區間真的『重疊』一段(1961-08~1963-11)，但誰也不包含誰、起訖都不重合",
    "meets——PK 結束的同一刻 LO 才開始",
    "precedes——PK 整段在 LO 之前",
    "during——PK 完全落在 LO 之內"
  ]; var ANS=0;
  var EXP="【正解】A overlaps。關鍵在判端點:PK 起 1961-01 早於 LO 起 1961-08(PK 先開始);LO 起 1961-08 又早於 PK 終 1963-11(所以有真正重疊的一段 1961-08~1963-11);PK 終 1963-11 又早於 LO 終(迄今)。起點不重合、終點不重合、但中間有交集→overlaps。B meets 錯:meets 是『A 終點=B 起點、接觸但零重疊』(像 PK→PJ 無縫接替);這裡 LO 在 PK 還沒結束前就開始了,有實際重疊,不是接觸。這正是最常被混的 meets vs overlaps:接觸 vs 真重疊。C precedes 錯:PK 沒有在 LO 開始前結束(反而重疊)。D during 錯:PK 不被 LO 包住(PK 起點 1961-01 早於 LO 起點 1961-08)。有趣史實:歐巴馬生於甘迺迪總統任內。口訣:先看有沒有『真的重疊一段』——有=overlaps,只碰到一點=meets。";
  var qEl=document.getElementById("qz128-q"), oEl=document.getElementById("qz128-opts"), eEl=document.getElementById("qz128-exp");
  qEl.innerHTML=Q; var done=false;
  OPT.forEach(function(txt,idx){
    var b=document.createElement("button");
    b.type="button"; b.innerHTML=String.fromCharCode(65+idx)+". "+txt;
    b.style.cssText="text-align:left;padding:9px 12px;border:none;border-radius:8px;background:#2A3357;color:#F5F7FC;font-weight:700;cursor:pointer;font-family:Helvetica,Arial,sans-serif;font-size:13px;line-height:1.5";
    b.onclick=function(){
      if(done)return; done=true; var ok=(idx===ANS);
      b.style.background=ok?"#34C759":"#E74238"; b.style.color=ok?"#0F1535":"#FFFFFF";
      if(!ok){oEl.children[ANS].style.background="#34C759"; oEl.children[ANS].style.color="#0F1535";}
      eEl.innerHTML='<span style="color:'+(ok?"#34C759":"#F2C14E")+';font-weight:700">'+(ok?"答對了！":"再想想，看解析：")+'</span><br>'+EXP;
    };
    oEl.appendChild(b);
  });
})();
</script>
<figcaption>↑ 點一個選項即時對錯＋解析。口訣：先看有沒有「真的重疊一段」——有＝overlaps，只碰到一點＝meets。<span class="en">Click for feedback; the maxim: check for a genuine overlap span — if there is one it's overlaps, if they only touch at a point it's meets.</span></figcaption>
</figure>

> **教學點**：13 種關係**完備且互斥**（任兩區間恰落一種），所以「時間推理」可化約成在這張關係表上做**約束傳播**——這正是排程、時序事件關聯、log 因果分析的底層。最容易混的是 `meets`（接觸但不重疊）與 `overlaps`（真的重疊）之差。〔本題題庫僅社群解、無官方解，本卡解為作者依 AIMA §10.3 推導；史實日期為公開常識。〕

**練習 12.16 — 把下列描述邏輯運算式翻成一階邏輯並評論：** `And(Man, AtLeast(3,Son), AtMost(2,Daughter), All(Son, And(Unemployed, Married, All(Spouse, Doctor))), All(Daughter, And(Professor, Fills(Department, Physics, Math))))`。 〔社群解 community；本卡解為作者推導〕

**白話**：描述邏輯（DL）的一條概念，就像用積木「拼出一種 x 的規格」——`And(…)` 疊條件、`AtLeast(3,Son)` 講數量、`All(Son,…)` 講「所有兒子都要…」。翻成一階邏輯（FOL）不難，但你會發現**同一件事，FOL 寫起來爆長**——因為 DL 的每個簡潔建構子，到 FOL 都要攤成一串量詞。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 230" width="100%" role="img" aria-label="DL一行vs FOL爆長:DL的AtLeast(3,Son)只要一塊積木,FOL要3個相異存在量詞+3條不等式。DL刻意只准受控建構子換來subsumption可判定(綠);裸FOL表達力全開但只半可判定(紅)。">
<rect x="0" y="0" width="720" height="230" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">同一件事：DL 一塊積木 ⇄ FOL 一串量詞</text>
<rect x="28" y="48" width="300" height="80" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="178" y="70" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">DL（受控建構子）</text>
<text x="178" y="98" text-anchor="middle" fill="#F5F7FC" font-family="ui-monospace,monospace" font-size="13" font-weight="700">AtLeast(3, Son)</text>
<text x="178" y="117" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10.5">一塊積木、一眼讀懂</text>
<image href="../assets/acro-5a10.png" x="286" y="100" width="38" height="24"/>
<line x1="330" y1="88" x2="388" y2="88" stroke="#F2C14E" stroke-width="2" marker-end="url(#ar1216)"/>
<text x="359" y="80" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="10">展開</text>
<rect x="392" y="48" width="300" height="80" rx="10" fill="#2A1620" stroke="#E74238" stroke-width="2"/>
<text x="542" y="68" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">FOL（攤成量詞）</text>
<text x="542" y="90" text-anchor="middle" fill="#F5F7FC" font-family="ui-monospace,monospace" font-size="10.5">∃s₁,s₂,s₃ (Son(x,s₁)∧Son(x,s₂)</text>
<text x="542" y="105" text-anchor="middle" fill="#F5F7FC" font-family="ui-monospace,monospace" font-size="10.5">∧Son(x,s₃)∧s₁≠s₂∧s₁≠s₃∧s₂≠s₃)</text>
<text x="542" y="121" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">3 個相異 ∃ ＋ 3 條不等式</text>
<image href="../assets/acro-manten.png" x="650" y="100" width="38" height="24"/>
<rect x="28" y="142" width="664" height="68" rx="10" fill="#141A33" stroke="#2A3357" stroke-width="1"/>
<text x="360" y="164" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">為什麼不乾脆全用更強的 FOL？因為限縮語言買到了「可判定」：</text>
<rect x="60" y="176" width="280" height="26" rx="13" fill="#16351F" stroke="#34C759" stroke-width="1.5"/><text x="200" y="193" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="11.5" font-weight="700">DL 受控建構子 → subsumption 可判定 ✓</text>
<rect x="380" y="176" width="280" height="26" rx="13" fill="#2A1620" stroke="#E74238" stroke-width="1.5"/><text x="520" y="193" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="11.5" font-weight="700">裸 FOL 表達力全開 → 只半可判定 ✗</text>
<defs><marker id="ar1216" markerWidth="9" markerHeight="9" refX="5" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#F2C14E"/></marker></defs>
</svg>
<figcaption>↑ DL 的 `AtLeast(3,Son)`（左，一塊積木）到 FOL（右）要攤成「3 個相異存在量詞＋3 條不等式」。但 DL 的冗長換來關鍵好處：**刻意只准受控建構子 → subsumption（分類/包攝）可判定**；裸 FOL 表達力全開卻掉回 Ch9 的**只半可判定**。<span class="en">DL's AtLeast(3,Son) (left, one block) unfolds into "3 distinct existentials + 3 inequalities" in FOL (right). But DL's verbosity buys the key win: deliberately allowing only controlled constructors makes subsumption (classification) decidable; full FOL is expressive but falls back to Ch9's semi-decidability.</span></figcaption>
</figure>

**表：DL 建構子 → FOL 展開**

| DL 建構子 | 白話 | FOL 展開（對 x） |
|---|---|---|
| `And(C, D)` ＝ ⊓ | 同時滿足 | `C(x) ∧ D(x)` |
| `AtLeast(3, Son)` | 至少 3 個兒子 | `∃s₁,s₂,s₃ (…相異的 Son…)` |
| `AtMost(2, Daughter)` | 至多 2 個女兒 | `∀d₁,d₂,d₃ (…⇒ 必有兩個相等)` |
| `All(Son, C)` | 所有兒子都是 C | `∀s (Son(x,s) ⇒ C(s))` |
| `Fills(Department, Physics, Math)` | 角色恰由這兩者充填 | `Dept(x,Phys) ∧ Dept(x,Math) ∧ ∀z(Dept(x,z)⇒z=Phys∨z=Math)` |

**流程圖：這個建模需求，該用 DL 還是裸 FOL？**

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 210" width="100%" role="img" aria-label="選型流程:建模需求→只用⊓/All-role/數量限制/Fills這些受控建構子就夠嗎? 夠→DL(subsumption可判定,KG/OWL/語意搜尋跑得動);不夠(要任意n元關係/遞迴/完整一階)→FOL(表達力全開但只半可判定,不保證停機)。">
<rect x="0" y="0" width="720" height="210" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">選型：DL（限縮換可判定）還是裸 FOL（全表達力）？</text>
<rect x="210" y="42" width="300" height="42" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/><text x="360" y="60" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">只用 ⊓／All-role／數量限制／Fills</text><text x="360" y="77" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">這些受控建構子就夠嗎？</text>
<line x1="300" y1="84" x2="190" y2="118" stroke="#34C759" stroke-width="2" marker-end="url(#ar1216b)"/><text x="214" y="104" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">夠</text>
<rect x="40" y="118" width="300" height="70" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/><text x="190" y="140" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">用 DL（如 OWL）</text><text x="190" y="160" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10.5">subsumption/分類 可判定、保證停機</text><text x="190" y="177" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10.5">知識圖譜／語意搜尋跑得動</text>
<line x1="420" y1="84" x2="530" y2="118" stroke="#E74238" stroke-width="2" marker-end="url(#ar1216b)"/><text x="500" y="104" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">不夠（要任意關係/遞迴）</text>
<rect x="380" y="118" width="300" height="70" rx="10" fill="#2A1620" stroke="#E74238" stroke-width="2"/><text x="530" y="140" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">用完整 FOL</text><text x="530" y="160" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10.5">表達力全開，但只半可判定</text><text x="530" y="177" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10.5">推理可能不停機（Ch9）</text>
<defs><marker id="ar1216b" markerWidth="8" markerHeight="8" refX="4.5" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#8892b0"/></marker></defs>
</svg>
<figcaption>↑ 選型其實是一條「表達力 ↔ 可判定」的取捨線：需求落在 DL 的受控建構子內 → 用 DL，換到可判定分類（KG/OWL 的基礎）；需要任意關係／遞迴／完整一階 → 用 FOL，表達力全開但掉回半可判定。<span class="en">The choice is a trade line between expressiveness and decidability: if the need fits DL's controlled constructors, use DL for decidable classification (the basis of KGs/OWL); if you need arbitrary relations/recursion/full first-order, use FOL — full expressiveness but back to semi-decidability.</span></figcaption>
</figure>

**動手玩：點一個 DL 建構子，看它在 FOL 怎麼爆開**

<figure class="lesson-hero" style="margin:10px 0">
<div id="t1216" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：DL 建構子 → FOL 展開</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: a DL block and its FOL blow-up</div>
<div id="t1216-chips" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:12px"></div>
<div id="t1216-panel" style="background:#1A2140;border-radius:10px;padding:14px;min-height:150px"></div>
</div>
<script>
(function(){
  var T=[
    {n:"And(C, D)",dl:"And(C, D)",fol:"C(x) ∧ D(x)",note:"最單純:交集。DL 的 ⊓ 直接對應 FOL 的 ∧。這塊幾乎不膨脹。"},
    {n:"AtLeast(3, Son)",dl:"AtLeast(3, Son)",fol:"∃s₁,s₂,s₃ (Son(x,s₁)∧Son(x,s₂)∧Son(x,s₃) ∧ s₁≠s₂ ∧ s₁≠s₃ ∧ s₂≠s₃)",note:"數量下限:要 3 個『相異』見證者,所以除了 3 個 ∃,還要 3 條不等式保證兩兩不同。一塊積木→6 個子句。"},
    {n:"AtMost(2, Daughter)",dl:"AtMost(2, Daughter)",fol:"∀d₁,d₂,d₃ (Daughter(x,d₁)∧Daughter(x,d₂)∧Daughter(x,d₃) ⇒ d₁=d₂ ∨ d₁=d₃ ∨ d₂=d₃)",note:"數量上限最反直覺:『至多 2 個』＝『任取 3 個,必有兩個其實相等』(鴿籠原理)。這是 DL 能一行、FOL 最繞的地方。"},
    {n:"All(Son, Doctor)",dl:"All(Son, Doctor)",fol:"∀s (Son(x,s) ⇒ Doctor(s))",note:"全稱角色限制:所有兒子都是醫生。乾淨對應 ∀…⇒…。可巢狀(本題 All(Son, All(Spouse, Doctor)))。"},
    {n:"Fills(Dept, Physics, Math)",dl:"Fills(Department, Physics, Math)",fol:"Dept(x,Phys) ∧ Dept(x,Math) ∧ ∀z (Dept(x,z) ⇒ z=Phys ∨ z=Math)",note:"角色充填:Department 這個角色『恰好』由 Physics 與 Math 充填＝既含兩者(前兩條)、又僅限兩者(第三條封閉)。"}
  ];
  var chips=document.getElementById("t1216-chips"), panel=document.getElementById("t1216-panel"); var cur=0;
  function render(){
    var t=T[cur];
    panel.innerHTML=
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span style="font-family:ui-monospace,monospace;font-size:13px;font-weight:700;color:#80E0A0;background:#16351F;padding:4px 8px;border-radius:6px">'+t.dl+'</span><span style="color:#F2C14E;font-weight:700">→ FOL →</span></div>'+
      '<div style="font-family:ui-monospace,monospace;font-size:12.5px;line-height:1.6;color:#F5F7FC;background:#0F1535;border-radius:8px;padding:10px;margin:8px 0;white-space:pre-wrap">'+t.fol+'</div>'+
      '<div style="font-size:13px;line-height:1.65;color:#C8D0E8">'+t.note+'</div>';
  }
  T.forEach(function(t,i){
    var b=document.createElement("button"); b.type="button"; b.textContent=t.n;
    b.style.cssText="padding:7px 10px;border:2px solid #2A3357;border-radius:16px;background:#141A33;color:#F5F7FC;font-weight:700;cursor:pointer;font-size:10.5px;font-family:ui-monospace,monospace";
    b.onclick=function(){ cur=i; Array.prototype.forEach.call(chips.children,function(x,j){ x.style.background=(j===i)?"#34C759":"#141A33"; x.style.color=(j===i)?"#0F1535":"#F5F7FC"; }); render(); };
    chips.appendChild(b);
  });
  chips.children[1].style.background="#34C759"; chips.children[1].style.color="#0F1535"; cur=1; render();
})();
</script>
<figcaption>↑ 點不同建構子看 FOL 展開：`And`幾乎不膨脹、`AtLeast/AtMost` 爆成一串量詞與不等式、`Fills` 要「含兩者＋僅限兩者」三條。DL 用這些受控積木換到可判定。<span class="en">Click a constructor to see the FOL blow-up: And barely grows, AtLeast/AtMost explode into quantifiers and inequalities, Fills needs "contains both + only those" in three clauses. DL trades these controlled blocks for decidability.</span></figcaption>
</figure>

**形式解（精簡）：** 整條概念描述「滿足下列條件的 x」——

> `Man(x)`<br>
> `∧ ∃s₁,s₂,s₃ (Son(x,s₁)∧Son(x,s₂)∧Son(x,s₃) ∧ s₁≠s₂ ∧ s₁≠s₃ ∧ s₂≠s₃)`　（至少 3 子）<br>
> `∧ ∀d₁,d₂,d₃ (Daughter(x,d₁)∧Daughter(x,d₂)∧Daughter(x,d₃) ⇒ d₁=d₂ ∨ d₁=d₃ ∨ d₂=d₃)`　（至多 2 女）<br>
> `∧ ∀s (Son(x,s) ⇒ (Unemployed(s) ∧ Married(s) ∧ ∀p (Spouse(s,p) ⇒ Doctor(p))))`<br>
> `∧ ∀d (Daughter(x,d) ⇒ (Professor(d) ∧ ∀z (Department(d,z) ⇒ z=Physics ∨ z=Math) ∧ Department(d,Physics) ∧ Department(d,Math)))`<br>
> **評論**：FOL 版**冗長得多**（`AtLeast(3)`→3 個相異 ∃、`AtMost(2)`→任 3 必有兩同）。關鍵：DL **刻意只准受控建構子**，換來 **subsumption 可判定**；攤回完整 FOL 就掉回 Ch9 的**只半可判定**。這就是知識圖譜用 DL／OWL 而非裸 FOL 的原因——**可讀性與可判定性，正是限縮語言買到的。**

**練習（點選即時對錯）：**

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz1216" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：為什麼知識圖譜／OWL 用 DL，而不用表達力更強的裸 FOL？</div>
<div id="qz1216-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz1216-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz1216-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="DL 的表達力其實比完整 FOL 弱(它是 FOL 的受控片段)。既然 FOL 更強,為什麼 OWL／知識圖譜／語意搜尋反而選 DL？";
  var OPT=[
    "因為 DL 刻意限縮到受控建構子(⊓、All-role、數量限制、Fills…),換來 subsumption/分類『可判定且保證停機』;完整 FOL 的蘊涵只『半可判定』,推理可能不終止——對要線上實時分類、必須回得了話的系統是致命的。這就是『限縮語言換回可終止』的設計紀律",
    "因為 DL 比 FOL 表達力更強，能講 FOL 講不出的東西",
    "因為 DL 寫起來比 FOL 短，純粹為了省打字",
    "因為 FOL 不能表達『所有兒子都是醫生』這種全稱句"
  ]; var ANS=0;
  var EXP="【正解】A。這題的反直覺點:選 DL 不是因為它強,恰恰因為它『弱得剛剛好』。完整一階邏輯的蘊涵只是半可判定(semi-decidable,Ch9)——真命題保證找得到證明,但假命題可能永遠跑不完、不停機。對一個要『線上把個體分類到概念、即時回答 subsumption』的系統(KG/OWL/語意搜尋),不保證停機是致命的。DL 的作法:刻意只准受控建構子(⊓、All-role、數量限制、Fills…),放棄部分表達力,換回『分類可判定且一定停機』。這正是 §10.5 的核心,也是對 Ch9 半可判定的工程答案:限縮語言換回可終止。B 錯:DL 是 FOL 的『子集/片段』,表達力更弱不是更強。C 錯:短只是副作用,真正買到的是可判定性(本題展開器已顯示 DL 其實對應一串 FOL)。D 錯:FOL 完全能表達全稱句(∀s Son(x,s)⇒Doctor(s)),這不是差別所在。口訣:DL＝為了可判定,主動放棄表達力。";
  var qEl=document.getElementById("qz1216-q"), oEl=document.getElementById("qz1216-opts"), eEl=document.getElementById("qz1216-exp");
  qEl.innerHTML=Q; var done=false;
  OPT.forEach(function(txt,idx){
    var b=document.createElement("button");
    b.type="button"; b.innerHTML=String.fromCharCode(65+idx)+". "+txt;
    b.style.cssText="text-align:left;padding:9px 12px;border:none;border-radius:8px;background:#2A3357;color:#F5F7FC;font-weight:700;cursor:pointer;font-family:Helvetica,Arial,sans-serif;font-size:13px;line-height:1.5";
    b.onclick=function(){
      if(done)return; done=true; var ok=(idx===ANS);
      b.style.background=ok?"#34C759":"#E74238"; b.style.color=ok?"#0F1535":"#FFFFFF";
      if(!ok){oEl.children[ANS].style.background="#34C759"; oEl.children[ANS].style.color="#0F1535";}
      eEl.innerHTML='<span style="color:'+(ok?"#34C759":"#F2C14E")+';font-weight:700">'+(ok?"答對了！":"再想想，看解析：")+'</span><br>'+EXP;
    };
    oEl.appendChild(b);
  });
})();
</script>
<figcaption>↑ 點一個選項即時對錯＋解析。口訣：DL 是「為了可判定，主動放棄表達力」——限縮語言換回保證停機。<span class="en">Click for feedback; the maxim: DL deliberately gives up expressiveness to regain decidability — restrict the language to guarantee termination.</span></figcaption>
</figure>

**練習 12.27（natural-stupidity）— 有人主張：語意網中「未框連結 vs 單框連結」的語法區分多此一舉，因為單框連結總是接在範疇上，繼承演算法大可假設「接在範疇上的未框連結＝適用於該範疇所有成員」。證明此論點謬誤，舉出會產生的錯誤。** 〔社群解 community；本卡解為作者推導〕

**白話**：語意網（semantic network）裡，從一個「範疇節點」拉出去的箭頭，**長得一樣、意思卻不同**。有人想偷懶：「反正都接在範疇上，繼承時一律當『對所有成員成立』就好」。這個偷懶會鬧笑話——因為同樣接在 `蝦` 這個範疇上的三種連結，一旦無腦下放到「每一隻蝦」，有的只是錯殺例外、有的直接荒謬、有的根本型別錯誤。這題標題 **natural stupidity**（自然愚蠢，對 artificial intelligence 的反諷）講的正是：**把語法上的細微區分抹掉，推理就會蠢。**

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 300" width="100%" role="img" aria-label="三種連結都從蝦範疇拉出,但下放到單一隻蝦旺蝦的後果不同:①成員預設(蝦→10隻腳)下放=錯殺例外(受傷的蝦8隻腳);②範疇性質(蝦→全球約4000種)下放=荒謬(這隻蝦有4000種?);③範疇關係(蝦⊂甲殼類)下放=型別錯誤(一隻蝦變成一個集合的子集)。只有①能有條件下放,②③絕不可下放。">
<rect x="0" y="0" width="720" height="300" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">同樣接在「蝦」範疇上的三種箭頭，下放到「這一隻蝦」結果天差地遠</text>
<rect x="300" y="44" width="120" height="44" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="360" y="66" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">範疇：蝦</text>
<text x="360" y="82" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">Category</text>
<image href="../assets/acro-family.png" x="332" y="90" width="56" height="34"/>
<line x1="320" y1="88" x2="150" y2="146" stroke="#34C759" stroke-width="2" marker-end="url(#ar1227)"/>
<line x1="360" y1="124" x2="360" y2="146" stroke="#E74238" stroke-width="2" marker-end="url(#ar1227)"/>
<line x1="400" y1="88" x2="570" y2="146" stroke="#E74238" stroke-width="2" marker-end="url(#ar1227)"/>
<rect x="24" y="148" width="210" height="128" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="129" y="168" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">① 成員的預設（未框）</text>
<text x="129" y="188" text-anchor="middle" fill="#F5F7FC" font-family="ui-monospace,monospace" font-size="11">蝦 → 10 隻腳</text>
<text x="129" y="210" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10.5">下放到這隻蝦：大多對</text>
<text x="129" y="226" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10.5">但可廢止＝有例外</text>
<text x="129" y="248" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="10.5">受傷的蝦只剩 8 隻腳</text>
<text x="129" y="265" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">✓ 可有條件下放</text>
<rect x="255" y="148" width="210" height="128" rx="10" fill="#2A1620" stroke="#E74238" stroke-width="2"/>
<text x="360" y="168" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">② 範疇本身的性質</text>
<text x="360" y="188" text-anchor="middle" fill="#F5F7FC" font-family="ui-monospace,monospace" font-size="11">蝦 → 全球約 4000 種</text>
<text x="360" y="210" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10.5">下放到這隻蝦：</text>
<text x="360" y="230" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="10.5">「這一隻蝦有 4000 種？」</text>
<text x="360" y="265" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">✗ 荒謬，絕不可下放</text>
<rect x="486" y="148" width="210" height="128" rx="10" fill="#2A1620" stroke="#E74238" stroke-width="2"/>
<text x="591" y="168" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">③ 範疇間的關係</text>
<text x="591" y="188" text-anchor="middle" fill="#F5F7FC" font-family="ui-monospace,monospace" font-size="11">蝦 ⊂ 甲殼類</text>
<text x="591" y="210" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10.5">下放到這隻蝦：</text>
<text x="591" y="230" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="10.5">「一隻蝦 ⊂ 甲殼類」</text>
<text x="591" y="248" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">個體被當成集合</text>
<text x="591" y="265" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">✗ 型別錯誤</text>
<defs><marker id="ar1227" markerWidth="8" markerHeight="8" refX="4.5" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#8892b0"/></marker></defs>
</svg>
<figcaption>↑ 三個箭頭都接在「蝦」範疇上，無腦當「對所有成員成立」就出三種錯：① 成員預設可下放但**有例外**（受傷的蝦）；② 範疇性質下放到個體**荒謬**（這隻蝦不會有 4000 種）；③ 範疇關係下放**型別錯誤**（個體不是集合）。<span class="en">All three arrows attach to the "Shrimp" category; blindly treating them as "true of every member" fails three ways: ① a member default is defeasible (an injured shrimp is the exception); ② a category property is absurd per-individual (one shrimp isn't 4000 species); ③ a category relation is a type error (an individual is not a subset).</span></figcaption>
</figure>

**表：三種連結 → 正確語意 → 無腦下放的後果**

| 連結（都接在範疇上） | 這是什麼 | 錯誤下放會推出 | 可下放嗎？ |
|---|---|---|---|
| `蝦 → 10 隻腳`（未框） | 關於**成員**的預設（可廢止） | 大多對，但錯殺例外（受傷的蝦） | ✓ 可，但要容例外（§10.5） |
| `蝦 → 全球約 4000 種` | 關於**範疇本身**的性質 | 「這一隻蝦有 4000 種」荒謬 | ✗ 絕不可 |
| `蝦 → 最早出現 ~5 億年前` | 關於**範疇本身**的性質 | 「這隻蝦 5 億歲」荒謬 | ✗ 絕不可 |
| `蝦 ⊂ 甲殼類` | **範疇間**的子集關係 | 「一隻蝦是一個集合的子集」型別錯誤 | ✗ 絕不可 |

**流程圖：拿到一條接在範疇上的連結，繼承演算法該怎麼辦？**

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 230" width="100%" role="img" aria-label="繼承決策:這條連結斷言的是?(a)成員的預設性質→有條件下放給成員,但容許例外覆寫(§10.5);(b)範疇自己的性質(數量/起源/統計)→留在範疇層,絕不下放;(c)範疇間的關係(子集/分類)→是範疇對範疇,下放給個體會型別錯誤。只有(a)繼承。">
<rect x="0" y="0" width="720" height="230" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">繼承前先問：這條連結到底在斷言什麼？</text>
<rect x="250" y="40" width="220" height="40" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/><text x="360" y="64" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="12.5" font-weight="700">這條連結斷言的是…？</text>
<line x1="280" y1="80" x2="140" y2="112" stroke="#34C759" stroke-width="2" marker-end="url(#ar1227b)"/>
<line x1="360" y1="80" x2="360" y2="112" stroke="#8892b0" stroke-width="2" marker-end="url(#ar1227b)"/>
<line x1="440" y1="80" x2="580" y2="112" stroke="#8892b0" stroke-width="2" marker-end="url(#ar1227b)"/>
<rect x="20" y="114" width="220" height="96" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/><text x="130" y="134" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="11.5" font-weight="700">(a) 成員的預設性質</text><text x="130" y="154" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10.5">蝦有 10 隻腳</text><text x="130" y="176" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="10.5">→ 有條件下放給成員</text><text x="130" y="194" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="10.5" font-weight="700">但容許例外覆寫 ✓</text>
<rect x="250" y="114" width="220" height="96" rx="10" fill="#2A1620" stroke="#E74238" stroke-width="2"/><text x="360" y="134" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="11.5" font-weight="700">(b) 範疇自己的性質</text><text x="360" y="154" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10.5">數量／起源／統計</text><text x="360" y="176" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="10.5">→ 留在範疇層</text><text x="360" y="194" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="10.5" font-weight="700">絕不下放 ✗</text>
<rect x="480" y="114" width="220" height="96" rx="10" fill="#2A1620" stroke="#E74238" stroke-width="2"/><text x="590" y="134" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="11.5" font-weight="700">(c) 範疇間的關係</text><text x="590" y="154" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10.5">子集／分類 蝦⊂甲殼類</text><text x="590" y="176" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="10.5">→ 範疇對範疇</text><text x="590" y="194" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="10.5" font-weight="700">下放＝型別錯誤 ✗</text>
<defs><marker id="ar1227b" markerWidth="8" markerHeight="8" refX="4.5" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#8892b0"/></marker></defs>
</svg>
<figcaption>↑ 只有 (a) 成員預設能繼承（且要容例外，§10.5）；(b) 範疇性質與 (c) 範疇關係都留在範疇層，下放就出錯。語法上區分「未框／單框」正是為了機器能分辨這三類。<span class="en">Only (a) member defaults inherit (and must allow exceptions, §10.5); (b) category properties and (c) category relations stay at the category level — pushing them down fails. The unboxed/boxed syntactic distinction exists precisely so the machine can tell these three apart.</span></figcaption>
</figure>

**動手玩：把一句話歸到三類，看它下放到「這一隻蝦」會怎樣**

<figure class="lesson-hero" style="margin:10px 0">
<div id="t1227" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：這條連結是哪一類？下放會怎樣？</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: classify a link, then see what inheritance does</div>
<div id="t1227-chips" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:12px"></div>
<div id="t1227-panel" style="background:#1A2140;border-radius:10px;padding:14px;min-height:150px"></div>
</div>
<script>
(function(){
  var T=[
    {n:"蝦 → 10 隻腳",cls:"① 成員的預設（未框）",color:"#34C759",ok:"✓ 可有條件下放",drop:"下放到旺蝦:『旺蝦有 10 隻腳』——大多成立,但這是可廢止預設。若旺蝦受傷斷了兩隻 → 例外覆寫成 8,繼承不該硬壓。",why:"這是對『典型成員』的預設,屬 §10.5 例外覆寫 / §10.6 預設推理的管轄範圍。"},
    {n:"蝦 → 全球約 4000 種",cls:"② 範疇本身的性質",color:"#E74238",ok:"✗ 絕不可下放",drop:"下放到旺蝦:『旺蝦有 4000 種』——荒謬。『4000 種』是對『蝦這個範疇』的統計,不是任何一隻蝦的性質。",why:"數量/統計是範疇層事實。個體根本沒有『我有幾種』這個屬性。"},
    {n:"蝦 → 最早出現 ~5 億年前",cls:"② 範疇本身的性質",color:"#E74238",ok:"✗ 絕不可下放",drop:"下放到旺蝦:『旺蝦 5 億歲』——荒謬。『最早出現時間』講的是物種的演化史,不是個體的年齡。",why:"起源/歷史是範疇層事實,與個體的實例層時間軸是兩回事。"},
    {n:"蝦 ⊂ 甲殼類",cls:"③ 範疇間的關係",color:"#E74238",ok:"✗ 下放＝型別錯誤",drop:"下放到旺蝦:『旺蝦 ⊂ 甲殼類』——型別錯誤。⊂ 是集合對集合;旺蝦是一個『個體/元素』,應寫『旺蝦 ∈ 蝦』,而非『⊂』。",why:"這是兩個範疇之間的子集關係(subclass),不是任何成員的性質。混用 ∈ 與 ⊂ 正是這題要抓的錯。"},
    {n:"蝦 → 住在水裡",cls:"① 成員的預設（未框）",color:"#34C759",ok:"✓ 可有條件下放",drop:"下放到旺蝦:『旺蝦住在水裡』——典型成立,但仍是可廢止預設(標本蝦、料理中的蝦就不在水裡)。",why:"對典型成員的棲地預設,可下放但容例外——與『10 隻腳』同類。"}
  ];
  var chips=document.getElementById("t1227-chips"), panel=document.getElementById("t1227-panel"); var cur=0;
  function render(){
    var t=T[cur];
    panel.innerHTML=
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px"><span style="font-family:ui-monospace,monospace;font-size:13px;font-weight:700;color:#F5F7FC;background:#0F1535;padding:4px 8px;border-radius:6px">'+t.n+'</span><span style="font-weight:700;color:'+t.color+'">'+t.cls+'</span></div>'+
      '<div style="font-size:14px;font-weight:700;color:'+t.color+';margin-bottom:6px">'+t.ok+'</div>'+
      '<div style="font-size:13px;line-height:1.65;color:#F5F7FC;margin-bottom:6px"><b>無腦下放會推出：</b>'+t.drop+'</div>'+
      '<div style="font-size:12.5px;line-height:1.6;color:#C8D0E8"><b>為什麼：</b>'+t.why+'</div>';
  }
  T.forEach(function(t,i){
    var b=document.createElement("button"); b.type="button"; b.textContent=t.n;
    b.style.cssText="padding:7px 10px;border:2px solid #2A3357;border-radius:16px;background:#141A33;color:#F5F7FC;font-weight:700;cursor:pointer;font-size:10.5px;font-family:ui-monospace,monospace";
    b.onclick=function(){ cur=i; Array.prototype.forEach.call(chips.children,function(x,j){ x.style.background=(j===i)?T[j].color:"#141A33"; x.style.color=(j===i)?"#0F1535":"#F5F7FC"; }); render(); };
    chips.appendChild(b);
  });
  chips.children[0].style.background=T[0].color; chips.children[0].style.color="#0F1535"; cur=0; render();
})();
</script>
<figcaption>↑ 點不同連結，看它屬於三類的哪一類、以及無腦下放到單一隻蝦會推出什麼。只有 ① 成員預設能（有條件）繼承。<span class="en">Click a link to see which of the three classes it belongs to and what blind inheritance to one shrimp would derive. Only ① member defaults can (conditionally) inherit.</span></figcaption>
</figure>

**形式解（精簡）：** 此論點把**三種語意不同**的連結混為一談，一律當「對所有成員為真」會出錯——

> 1. **關於成員的預設**（未框，確實對成員）：`Dog → Legs:4`。可廢止、本就有**例外**（三條腿的狗）——當「所有成員」就錯殺例外。<br>
> 2. **關於範疇本身的性質**：`Dog → Population:4 億`、`FirstDomesticated:~15000年前`。套到個體 → 「每隻狗族群數 4 億」「每隻狗一萬五千年前被馴化」——**荒謬**。<br>
> 3. **範疇間的關係**（子集）：`Dog ⊂ Mammal`。當成員性質 → 「每隻狗 ⊂ Mammal（個體是集合的子集）」——**型別錯誤**。<br>
> 結論：語法上**必須**區分「斷言成員性質」（未框）與「斷言範疇性質／關係」（單框），否則繼承會把**範疇層**事實錯誤下放到**個體層**。<br>
> 教學點：這正是**例外覆寫**（§10.5）與**預設推理**（§10.6）存在的理由——繼承不是無條件向下複製；「鳥會飛」是對成員的**可廢止**預設（企鵝例外），「鳥有 10000 種」是對**範疇**的性質（不可下放給單一隻鳥）。混淆兩者，就是 Tweety 問題的根。

**練習（點選即時對錯）：**

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz1227" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：下面哪一條連結，繼承演算法「可以」（有條件地）下放給單一個體？</div>
<div id="qz1227-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz1227-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz1227-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="四條連結都接在『蝦』這個範疇上,語法長得一樣。哪一條『可以』(容許例外地)下放給旺蝦這隻個體,不會鬧笑話?";
  var OPT=[
    "蝦 → 10 隻腳：成員的預設性質。可下放給旺蝦(『旺蝦有 10 隻腳』),但它是可廢止預設——若旺蝦受傷少兩隻,例外覆寫成 8,繼承不硬壓。這就是為什麼要保留『未框＝成員預設』的語法標記",
    "蝦 → 全球約 4000 種：下放成『旺蝦有 4000 種』",
    "蝦 ⊂ 甲殼類：下放成『旺蝦 ⊂ 甲殼類』",
    "蝦 → 最早出現 5 億年前：下放成『旺蝦 5 億歲』"
  ]; var ANS=0;
  var EXP="【正解】A。只有『成員的預設性質』這一類,語意上本來就是在講『典型成員』,所以可以(有條件地)繼承給個體——但必須容許例外覆寫(§10.5):受傷的蝦可能只剩 8 隻腳。這正是題目要的反證:如果像那個偷懶論點一樣,把所有接在範疇上的未框連結都當『對所有成員為真』,就會錯殺例外(連 8 隻腳的蝦都被硬說成 10 隻)。B、D 錯:『種數』『最早出現時間』是對『蝦這個範疇』的統計/演化事實(範疇層性質),下放到單一個體會荒謬——旺蝦不會『有 4000 種』,也不是『5 億歲』。C 錯:『蝦 ⊂ 甲殼類』是兩個範疇之間的子集關係,下放成『旺蝦 ⊂ 甲殼類』是型別錯誤(個體被當成集合;正確是旺蝦 ∈ 蝦)。口訣:只有『成員預設』能繼承,『範疇性質』與『範疇關係』永遠留在範疇層。";
  var qEl=document.getElementById("qz1227-q"), oEl=document.getElementById("qz1227-opts"), eEl=document.getElementById("qz1227-exp");
  qEl.innerHTML=Q; var done=false;
  OPT.forEach(function(txt,idx){
    var b=document.createElement("button");
    b.type="button"; b.innerHTML=String.fromCharCode(65+idx)+". "+txt;
    b.style.cssText="text-align:left;padding:9px 12px;border:none;border-radius:8px;background:#2A3357;color:#F5F7FC;font-weight:700;cursor:pointer;font-family:Helvetica,Arial,sans-serif;font-size:13px;line-height:1.5";
    b.onclick=function(){
      if(done)return; done=true; var ok=(idx===ANS);
      b.style.background=ok?"#34C759":"#E74238"; b.style.color=ok?"#0F1535":"#FFFFFF";
      if(!ok){oEl.children[ANS].style.background="#34C759"; oEl.children[ANS].style.color="#0F1535";}
      eEl.innerHTML='<span style="color:'+(ok?"#34C759":"#F2C14E")+';font-weight:700">'+(ok?"答對了！":"再想想，看解析：")+'</span><br>'+EXP;
    };
    oEl.appendChild(b);
  });
})();
</script>
<figcaption>↑ 點一個選項即時對錯＋解析。口訣：只有「成員預設」能（容例外地）繼承，「範疇性質」與「範疇關係」永遠留在範疇層。<span class="en">Click for feedback; the maxim: only member defaults inherit (allowing exceptions); category properties and category relations always stay at the category level.</span></figcaption>
</figure>

::: en
Questions from the open-source **aimacode/aima-exercises (MIT)** Ch12 (= 3rd-ed Ch10). **Provenance:** 12.4 (part decomposition) **has an official author solution (authorsanswer)** — this card's answer has been checked against it and matches (the official counterexample uses a hand and its fingers; here a cake, equivalent); 12.8 / 12.16 / 12.27 have **only community answers (no official)**, so those answers are the author's own derivations from AIMA §10.1–10.6 (labelled as such, not claimed as official). (Note: the bank leaves §10.6 default reasoning as a "to-be-added" placeholder with no formal exercise, so no Nixon/TMS question is fabricated here.) **12.4 (part decomposition):** replace Member/∈ with PartOf. *PartwiseDisjoint(s)* = `∀o₁,o₂ (o₁∈s ∧ o₂∈s ∧ o₁≠o₂) ⇒ ¬∃p (PartOf(p,o₁) ∧ PartOf(p,o₂))`; *ExhaustivePartDecomposition(s,o)* = `∀p (PartOf(p,o) ⇔ ∃o₂ (o₂∈s ∧ PartOf(p,o₂)))`; *PartPartition(s,o)* = both. Is PartPartition(s, BunchOf(s))? BunchOf(s) is by definition the object whose parts are exactly the parts of s's elements, so ExhaustivePartDecomposition always holds — but PartwiseDisjoint need not (two elements may *share* parts). Hence **PartPartition(s, BunchOf(s)) iff PartwiseDisjoint(s)**; counterexample: s = {left-2/3, right-2/3 of a cake}, sharing the middle third. Lesson: the Member and PartOf versions are *isomorphic*; "exhaustive cover" comes free, "disjoint" is the real constraint — identical to category Partition. **12.8 (interval algebra):** with LK 1917–1963, IK 1917–1919, PK 1961–1963 (ended by assassination = end of life), LJ 1908–1973, PJ 1963–1969, LO 1961–present: **IK starts LK** (same birth start, ends earlier); **PK finishes LK** (both end at the same instant, 1963 assassination; PK starts later); **IK precedes PK**; **LK during LJ** (Kennedy's life entirely within Johnson's); **PK meets PJ** (Johnson's presidency begins the instant Kennedy's ends — seamless succession); **PK overlaps LO** (Obama born Aug 1961, *during* Kennedy's presidency — the most counterintuitive pair). Lesson: the 13 relations are *complete and mutually exclusive*, so temporal reasoning reduces to constraint propagation over this table; note meets (touching, no overlap) vs overlaps (真 overlap). **12.16 (DL → FOL):** the concept describes x with Man(x) ∧ (≥3 distinct sons) ∧ (≤2 daughters: any 3 have two equal) ∧ ∀s(Son(x,s) ⇒ Unemployed(s)∧Married(s)∧∀p(Spouse(s,p)⇒Doctor(p))) ∧ ∀d(Daughter(x,d) ⇒ Professor(d) ∧ ∀z(Department(d,z)⇒z=Physics∨z=Math) ∧ Department(d,Physics) ∧ Department(d,Math)). Comment: the FOL is *far more verbose* — AtLeast(3)/AtMost(2) blow up into distinctness quantifiers — and, crucially, DL *deliberately* allows only controlled constructors (⊓, All-role, number restrictions, Fills) to keep *subsumption decidable*; unfold to full FOL and you fall back to Ch9's *semi-decidability*. That's why knowledge graphs use DL/OWL, not raw FOL — readability and decidability are what restricting the language buys. **12.27 (natural stupidity):** the argument conflates three semantically different links. (1) *Defaults about members* (unboxed): `Dog → Legs:4` — defeasible, with exceptions (3-legged dogs). (2) *Properties of the category itself*: `Dog → Population:400M`, `FirstDomesticated:~15000ya` — applying these to each individual yields "every dog's population is 400M" — absurd. (3) *Relations between categories*: `Dog ⊂ Mammal` — treated per-member gives "each dog is a subset of Mammal" — a type error. So the syntactic distinction is *necessary*; otherwise inheritance wrongly pushes *category-level* facts down to the *individual level*. Lesson: this is exactly why exception override (§10.5) and default reasoning (§10.6) exist — "birds fly" is a defeasible default about *members* (penguins excepted), "birds number ~10000 species" is a property of the *category* (not pushed to any one bird); conflating them is the root of the Tweety problem.
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）Ch12，kr-exercises.tex id=12.4（＝repo ex_10，**有官方作者解 authorsanswer**）/ 12.8（ex_15，社群解）/ 12.16（ex_25，社群解）/ 12.27（ex_27，社群解）（2026-12-09 取得，2026-12-28 核對官方解狀態）。**12.4 本卡解已比對官方 authorsanswer、與官方一致**；其餘三題題庫無官方解，本卡解為作者依 AIMA §10.1–10.6 概念推導。史實日期為公開常識。Questions © aima-exercises (MIT); 12.4 matches official authorsanswer, the rest are author-derived (bank has community answers only). Historical dates are public common knowledge.
:::

## 一句話帶走 · Takeaway

知識表示不是「又一種邏輯」，而是面對真實知識的兩個硬事實：它**有結構**（世界由範疇組成 → 用階層與繼承重用）、它**可廢止**（多數知識是預設，新證據會推翻舊結論 → 要非單調推理）。四條線：**本體論工程**（schema／型別階層的祖先）、**Allen 13 區間關係＋事件演算**（時間推理的完備底）、**模態邏輯**（談誰知道什麼；當心**指稱不透明**——信念內不能代換等量）、**範疇系統＋預設**（DL 限縮 FOL 換回**可判定**＝對 Ch9 半可判定的工程答案；Reiter／Nixon 菱形／JTMS 處理可廢止與收回）。最該帶走的三條橋：**DL＝「限縮語言換可終止」的範本、非單調＝agent／RAG 的 belief revision、JTMS 的理由追溯＝faithfulness／provenance 的祖先。** 拿到知識先問三句：**單調還是可廢止、扁平還是階層、要不要談知識**，工具自己浮出來。

::: en
Knowledge representation isn't "another logic" — it faces two hard facts about real knowledge: it is *structured* (the world is made of categories → use hierarchy and inheritance to reuse) and *defeasible* (most knowledge is default; new evidence overturns old conclusions → needs non-monotonic reasoning). Four threads: *ontological engineering* (the ancestor of schemas/type hierarchies), *Allen's 13 interval relations + event calculus* (the complete substrate of temporal reasoning), *modal logic* (reason about who knows what; beware *referential opacity* — no substituting equals inside beliefs), and *category systems + defaults* (DL restricts FOL to regain *decidability* = the engineering answer to Ch9's semi-decidability; Reiter / the Nixon diamond / JTMS handle defeasibility and retraction). Three bridges to keep: *DL = the template for "restrict the language to regain termination," non-monotonicity = agents'/RAG's belief revision, and JTMS's justification tracking = the ancestor of faithfulness/provenance.* Given knowledge, ask three questions — *monotonic or defeasible, flat or hierarchical, reasoning about knowledge?* — and the tool surfaces.
:::
