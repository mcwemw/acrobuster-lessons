---
id: "109"
slug: aima-ch07-logical-agents
tag: AI/AIMA
title: "AIMA Ch07：邏輯代理——把「知道什麼」和「怎麼想」拆開，再用健全性把語法釘回語義"
title_en: "AIMA Ch07: Logical Agents — Separate Knowing from Reasoning; Pin Syntax to Semantics with Soundness"
title_short: AIMA Ch07 邏輯代理
summary: 我的統整觀點：Ch3–6 的代理靠「搜尋」找一條路或一組賦值；Ch7 換了一種代理——知識型代理（knowledge-based agent），它把「知道什麼」（宣告式的 KB＝一堆句子）和「怎麼想」（領域無關的推論演算法）徹底拆開，只用 TELL／ASK 介面互動。全章的真正主題是一座橋：語義上的「蘊涵」（entailment，β 在所有讓 KB 為真的模型裡都為真）與語法上的「推導」（derivation，KB⊢β，純符號操作）必須對得上——靠 soundness（推得出的都真，絕不說謊）＋ completeness（真的都推得出，不漏）。工具分兩路：模型檢查（TT 列舉、DPLL、WalkSAT）與定理證明（解消 resolution＝反駁完備、Horn/定句的前向/後向鏈結＝線性）。一句話：把知識宣告出來，讓一個會「只說蘊涵的話」的引擎去想——這正是 faithfulness 的祖先。
summary_en: "My unifying view: Ch3–6 agents *search* for a path or an assignment; Ch7 is a different agent — a knowledge-based agent that cleanly separates *what it knows* (a declarative KB = a set of sentences) from *how it reasons* (a domain-independent inference algorithm), interacting only through TELL/ASK. The chapter's real theme is a bridge: semantic **entailment** (β holds in every model where KB holds) must line up with syntactic **derivation** (KB⊢β by symbol manipulation) — via **soundness** (whatever is derived is true; never lies) and **completeness** (whatever is true can be derived; misses nothing). Two toolchains: model checking (TT-enumeration, DPLL, WalkSAT) and theorem proving (resolution = refutation-complete; forward/backward chaining on Horn/definite clauses = linear). In one line: declare the knowledge and let an engine that *only asserts what is entailed* do the thinking — the ancestor of faithfulness."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/109-aima-ch07-logical-agents.png?v=1" alt="ACROBUSTER AIMA Ch07 圖卡：邏輯代理＝把『知道什麼』（KB，一堆宣告式句子，用 TELL 存入）和『怎麼想』（領域無關的 inference 演算法，用 ASK 查詢）拆開。核心橋：語義 entailment（KB⊨β：β 在所有讓 KB 為真的模型都真）↔ 語法 derivation（KB⊢β：純符號操作）。對齊靠 soundness（推得出→必為真，不說謊）＋completeness（為真→推得出，不漏）。工具兩路：①模型檢查 TT-enumerate／DPLL（單元傳播＋純符號＋回溯）／WalkSAT（區域搜尋、不完備）；②定理證明 resolution（反駁完備）／Horn 定句前向·後向鏈結（線性）。" />
<figcaption>邏輯代理＝把「知道什麼」（KB，宣告式句子，TELL 存入）和「怎麼想」（領域無關推論，ASK 查詢）拆開；再用健全性＋完備性把「語法推導」釘回「語義蘊涵」。<span class="en">A logical agent separates *what it knows* (a declarative KB, added via TELL) from *how it reasons* (domain-independent inference, queried via ASK); soundness + completeness pin syntactic derivation back onto semantic entailment.</span></figcaption>
</figure>

**知識型代理的介面（§7.1–7.3）**——一個 knowledge-based agent 只靠兩個動作與一個 KB 互動：

| 介面 | 做什麼 | 關鍵性質 |
|---|---|---|
| **TELL(KB, 句子)** | 把新知識（感知、公理）加進 KB | 知識是**宣告式**的——說「世界是什麼」，不是「怎麼算」 |
| **ASK(KB, 查詢)** | 問「KB 蘊涵這句嗎？」 | 答案必須只回傳 **KB 蘊涵（entail）** 的結論 |
| **inference 演算法** | 實作 ASK 的那顆引擎 | **領域無關**：同一顆引擎服務任何 KB |

> 我的統整：Ch3–6 的代理把「知識」和「演算法」綁死在一起（搜尋問題的 `RESULT`、CSP 的約束都是寫死的程式）。Ch7 的突破是**把兩者拆開**——知識寫成**宣告式句子**存進 KB，推論交給**一顆領域無關的引擎**。於是「加一條新規則」只要 TELL 一句話，不必改演算法。這就是 declarative 的威力，也是後面邏輯程式、知識庫、乃至今天 RAG「把知識外置、推論內置」的祖型。

::: en
**A knowledge-based agent (§7.1–7.3)** interacts through a KB via two actions: **TELL** (add knowledge — percepts, axioms — as *declarative* sentences describing *what the world is*, not *how to compute*) and **ASK** (query "does the KB entail this?"), with a **domain-independent inference engine** implementing ASK. My unifying point: Ch3–6 fuse knowledge and algorithm (a search problem's `RESULT`, a CSP's constraints are hard-coded); Ch7's breakthrough is to *separate* them — knowledge becomes declarative sentences in a KB, reasoning is one domain-independent engine. Adding a rule is just a TELL, not an algorithm change. That declarative power is the ancestor of logic programming, knowledge bases, and today's RAG ("externalise knowledge, internalise inference").
:::

::: src
出處 Source：Russell & Norvig, *AIMA* 3rd ed., §7.1（knowledge-based agents）、§7.3（TELL/ASK, declarative vs procedural），作者改寫重述與統整。「把知道什麼與怎麼想拆開」為作者論述軸。Paraphrased/synthesised from R&N §7.1–7.3; the "separate knowing from reasoning" axis is the author's framing.
:::

---

**核心橋：蘊涵 ⟷ 推導（§7.4–7.5）**——這是全章的樞紐，也是我認為最該記住的一件事。

- **蘊涵（entailment, KB ⊨ β）＝語義的**：在**每一個**讓 KB 為真的模型裡，β 也為真。它談的是「真值世界」，與任何演算法無關。
- **推導（derivation, KB ⊢_i β）＝語法的**：某個推論程序 `i` 能**純靠符號操作**從 KB 寫出 β。它談的是「紙上搬字」，與真值無關。
- **兩者如何對齊？** 靠一顆引擎的兩個性質：
  - **健全（sound／truth-preserving）**：`KB ⊢_i β ⟹ KB ⊨ β`——**推得出來的，一定是真的**。不健全的引擎會「說謊」（推出不被蘊涵的結論）。
  - **完備（complete）**：`KB ⊨ β ⟹ KB ⊢_i β`——**真的，一定推得出來**。不完備的引擎會「漏」（有些該證的證不到）。

> 我的統整：初學最容易把「β 是真的」和「我證出了 β」混為一談。Ch7 的整個重量就在**把這兩件事分開命名，再用 soundness＋completeness 把它們縫回去**。健全＝不說謊，完備＝不遺漏。一顆既健全又完備的引擎，才讓「語法上搬得出來」正好等於「語義上非真不可」。**記住這個對齊，後面每個演算法都只是它的實作差異。**

::: en
**The core bridge: entailment ⟷ derivation (§7.4–7.5).** *Entailment* (KB ⊨ β) is **semantic**: β is true in *every* model where KB is true — about truth, independent of any algorithm. *Derivation* (KB ⊢_i β) is **syntactic**: a procedure `i` writes β from KB by pure symbol-shuffling — about paper, independent of truth. They align via two properties of the engine: **soundness/truth-preservation** (`⊢_i ⟹ ⊨`: whatever is derived is true — an unsound engine *lies*) and **completeness** (`⊨ ⟹ ⊢_i`: whatever is true is derivable — an incomplete engine *misses*). My point: beginners conflate "β is true" with "I derived β"; the whole weight of Ch7 is to *name these apart* and then *sew them back* with soundness + completeness. Sound = never lies; complete = never misses. Remember this alignment and every algorithm below is just an implementation of it.
:::

::: src
出處 Source：AIMA 3rd ed. §7.4（models, entailment）、§7.5（inference, soundness, completeness），作者改寫重述。「不說謊／不遺漏」與「把對齊當主軸」為作者論述。Paraphrased from R&N §7.4–7.5; the "never lies / never misses" gloss and alignment-as-thesis are the author's.
:::

<figure class="lesson-hero" style="margin:16px 0">
<svg viewBox="0 0 720 400" width="100%" role="img" aria-label="核心橋示意圖：左邊語義世界 entailment KB⊨β（β 在所有讓 KB 為真的模型都真，與演算法無關），右邊語法世界 derivation KB⊢β（某程序純靠符號操作從 KB 寫出 β，與真值無關）。兩條箭頭把兩個世界對齊：完備 complete 由語義指向語法（真的一定推得出、不遺漏，⊨⟹⊢），健全 sound 由語法指向語義（推得出的一定真、不說謊，⊢⟹⊨）。兩性質都有時，⊢ 恰好等於 ⊨。">
<rect x="0" y="0" width="720" height="400" rx="16" fill="#0F1535"/>
<text x="360" y="32" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="18" font-weight="700">核心橋：蘊涵 ⟷ 推導 · the bridge</text>
<text x="360" y="54" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="12">健全＋完備同時成立時，⊢（推得出）恰好 = ⊨（非真不可）</text>
<defs>
<marker id="ah109g" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#34C759"/></marker>
<marker id="ah109a" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#F2C14E"/></marker>
</defs>
<g font-family="Helvetica,Arial,sans-serif">
<rect x="36" y="92" width="250" height="196" rx="14" fill="#F5F7FC" stroke="#34C759" stroke-width="3"/>
<text x="161" y="122" text-anchor="middle" fill="#182046" font-size="15" font-weight="700">語義世界 · semantic</text>
<text x="161" y="160" text-anchor="middle" fill="#182046" font-size="24" font-weight="700">KB ⊨ β</text>
<text x="161" y="188" text-anchor="middle" fill="#1c2538" font-size="12" font-weight="700">蘊涵 entailment</text>
<text x="161" y="214" text-anchor="middle" fill="#1c2538" font-size="11">在每一個讓 KB 為真的模型裡，</text>
<text x="161" y="231" text-anchor="middle" fill="#1c2538" font-size="11">β 也為真</text>
<text x="161" y="262" text-anchor="middle" fill="#5566AA" font-size="11" font-weight="700">＝真值世界，與演算法無關</text>
<rect x="434" y="92" width="250" height="196" rx="14" fill="#F5F7FC" stroke="#182046" stroke-width="3"/>
<text x="559" y="122" text-anchor="middle" fill="#182046" font-size="15" font-weight="700">語法世界 · syntactic</text>
<text x="559" y="160" text-anchor="middle" fill="#182046" font-size="24" font-weight="700">KB ⊢_i β</text>
<text x="559" y="188" text-anchor="middle" fill="#1c2538" font-size="12" font-weight="700">推導 derivation</text>
<text x="559" y="214" text-anchor="middle" fill="#1c2538" font-size="11">某程序 i 純靠符號操作，</text>
<text x="559" y="231" text-anchor="middle" fill="#1c2538" font-size="11">從 KB 寫出 β</text>
<text x="559" y="262" text-anchor="middle" fill="#5566AA" font-size="11" font-weight="700">＝紙上搬字，與真值無關</text>
<text x="360" y="118" text-anchor="middle" fill="#F2C14E" font-size="12" font-weight="700">完備 complete</text>
<text x="360" y="136" text-anchor="middle" fill="#F2C14E" font-size="12" font-weight="700">⊨ ⟹ ⊢</text>
<line x1="292" y1="152" x2="428" y2="152" stroke="#F2C14E" stroke-width="3" marker-end="url(#ah109a)"/>
<text x="360" y="150" text-anchor="middle" fill="#8892b0" font-size="10">真的→推得出（不遺漏）</text>
<line x1="428" y1="236" x2="292" y2="236" stroke="#34C759" stroke-width="3" marker-end="url(#ah109g)"/>
<text x="360" y="234" text-anchor="middle" fill="#8892b0" font-size="10">推得出→真（不說謊）</text>
<text x="360" y="258" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">健全 sound</text>
<text x="360" y="276" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">⊢ ⟹ ⊨</text>
<rect x="36" y="318" width="648" height="62" rx="10" fill="#101838" stroke="#2A335E" stroke-width="1.5"/>
<text x="54" y="340" fill="#C8D0E8" font-size="12" font-weight="700">圖例 legend</text>
<rect x="150" y="330" width="15" height="15" rx="3" fill="#34C759"/>
<text x="172" y="342" fill="#F5F7FC" font-size="12">健全 sound＝不說謊（⊢⟹⊨）</text>
<rect x="420" y="330" width="15" height="15" rx="3" fill="#F2C14E"/>
<text x="442" y="342" fill="#F5F7FC" font-size="12">完備 complete＝不遺漏（⊨⟹⊢）</text>
<text x="54" y="368" fill="#8892b0" font-size="11">⊨ 語義蘊涵（真值世界，看所有模型）　｜　⊢_i 語法推導（引擎 i 的符號操作）　｜　∎ 證畢</text>
</g>
</svg>
<figcaption>↑ <strong>全章樞紐一圖</strong>：左是<strong>語義</strong>的蘊涵（KB⊨β，看「所有讓 KB 真的模型」，與演算法無關），右是<strong>語法</strong>的推導（KB⊢β，某引擎純搬符號，與真值無關）。兩條箭頭把兩個世界縫起來——<strong style="color:#1a7e38">健全 sound</strong>：推得出的一定真（⊢⟹⊨，不說謊）；<strong style="color:#b8860b">完備 complete</strong>：真的一定推得出（⊨⟹⊢，不遺漏）。兩者兼具時，「語法上搬得出來」正好等於「語義上非真不可」。<span class="en">The chapter's hinge in one figure: left is semantic *entailment* (KB⊨β — look at *every* model making KB true, independent of any algorithm); right is syntactic *derivation* (KB⊢β — an engine shuffles symbols, independent of truth). Two arrows sew the worlds together — **soundness**: whatever is derived is true (⊢⟹⊨, never lies); **completeness**: whatever is true is derivable (⊨⟹⊢, never misses). With both, "derivable on paper" coincides exactly with "true in all models." Author's visualisation of R&N §7.4–7.5, not a figure in R&N.</span></figcaption>
</figure>

**健全 × 完備的四格判讀 · the sound × complete quadrant**——同一個問句「這顆引擎可不可信？」拆成兩條**獨立**的閘：會不會**說謊**（健全）、會不會**遺漏**（完備）。四種組合各有名字：

| 健全 ↓ ＼ 完備 → | 完備 ✓（不遺漏） | 完備 ✗（會漏） |
|---|---|---|
| **健全 ✓（不說謊）** | <span class="tag-pass">理想引擎</span> ⊢ 恰好＝⊨：TT-ENTAILS／DPLL／resolution／Horn 鏈結 | <span class="tag-warn">安全但會漏</span> 推出的都對，但有些真的證不到：WalkSAT、短路 PL-TRUE? |
| **健全 ✗（會說謊）** | <span class="tag-fail">完備卻無價值</span> 什麼都「推」得出（含假的），完備等於沒用 | <span class="tag-fail">最糟</span> 又漏又說謊，毫無保證 |

::: en
**The sound × complete quadrant.** The single question "can I trust this engine?" splits into two *independent* gates — does it *lie* (soundness) and does it *miss* (completeness). The four cells: **sound ✓ + complete ✓** = the ideal engine where ⊢ coincides exactly with ⊨ (TT-ENTAILS, DPLL, resolution, Horn chaining); **sound ✓ + complete ✗** = safe but lossy — everything derived is correct, but some true things can't be reached (WalkSAT, the short-circuit PL-TRUE?); **sound ✗ + complete ✓** = complete yet worthless — it can "derive" anything, including falsehoods, so completeness is meaningless; **sound ✗ + complete ✗** = the worst — it both misses and lies, no guarantee at all. The lesson: completeness only has value *on top of* soundness — first never lie, then try not to miss.
:::

::: src
出處 Source：作者依 AIMA 3rd ed. §7.4–7.5（soundness／completeness 定義）製作之視覺化與四格判讀；分類到各演算法為作者整合，非 R&N 原文圖表。Author's visualisation and quadrant built from R&N §7.4–7.5; the mapping of algorithms into cells is the author's synthesis, not a figure in R&N.
:::

---

**推論工具箱兩路（§7.5–7.7）**——有了「要健全且完備」這個標準，剩下就是**怎麼實作** ASK。分兩大路：

**① 模型檢查（model checking）——枚舉真值世界**
- **TT-ENTAILS?（真值表列舉）**：列出所有 2ⁿ 個模型，檢查「每個讓 KB 真的模型是否也讓 β 真」。健全且完備，但 **O(2ⁿ)**。
- **DPLL**：解 CNF 可滿足性的回溯搜尋，三個加速器——**單元子句傳播（unit propagation）**、**純符號（pure symbol）**、**提早終止**。現代 SAT solver 的骨架，健全且完備。
- **WalkSAT**：從隨機完整賦值出發，每步翻一個讓滿足子句變多的符號；**區域搜尋、不完備**（找不到不代表不可滿足），但對大型可滿足問題極快。

**② 定理證明（theorem proving）——不列舉模型，直接推**
- **解消 resolution（§7.5）**：把 KB∧¬β 轉成 CNF，反覆對**互補文字**做 resolution，推到**空子句（∅＝矛盾）**就證明了 KB⊨β。對命題邏輯**反駁完備（refutation-complete）**——這是「要證 β，就證 ¬β 會矛盾」的反證法。
- **前向／後向鏈結（§7.6，限 Horn／定句）**：若 KB 全是**定句（definite clause，恰一個正文字）**，用 forward/backward chaining 可在**線性時間**判定，且健全完備。**前向**＝資料驅動（從已知事實一路觸發規則）；**後向**＝目標驅動（從查詢回推所需前提，這就是 Prolog／邏輯程式的執行模型）。

> 我的統整：**先問「我的 KB 長什麼形狀」，再選工具。** 全是定句 → 別動用 resolution 的大砲，線性的鏈結就夠；一般 CNF 且要完備 → resolution 反證；只需要「找一個滿足的世界」（SAT）→ DPLL（要完備）或 WalkSAT（要快、容忍不完備）。

::: en
**Two inference toolchains (§7.5–7.7).** Given the standard "be sound and complete," the rest is *how to implement* ASK. **(1) Model checking — enumerate truth-worlds:** **TT-ENTAILS?** lists all 2ⁿ models and checks whether every KB-true model is β-true (sound, complete, but O(2ⁿ)); **DPLL** is backtracking SAT on CNF with three accelerators — unit propagation, pure-symbol, early termination (the skeleton of modern SAT solvers, sound+complete); **WalkSAT** flips a symbol to satisfy more clauses from a random full assignment (local search, *incomplete* — failure ≠ unsatisfiable — but very fast on large satisfiable instances). **(2) Theorem proving — derive without enumerating:** **resolution** converts KB∧¬β to CNF and resolves complementary literals until the **empty clause (∅ = contradiction)**, proving KB⊨β — *refutation-complete* for propositional logic (prove β by showing ¬β contradicts); **forward/backward chaining** on **definite clauses** (exactly one positive literal) decides entailment in **linear time**, sound+complete — forward = data-driven (fire rules from known facts), backward = goal-driven (regress from the query — the execution model of Prolog / logic programming). My point: first ask *what shape is my KB*, then pick the tool — all definite clauses → linear chaining, not the resolution cannon; general CNF needing completeness → resolution refutation; just need a satisfying world (SAT) → DPLL (complete) or WalkSAT (fast, incomplete).
:::

::: src
出處 Source：AIMA 3rd ed. §7.5（resolution, refutation-completeness）、§7.6（Horn/definite clauses, forward/backward chaining）、§7.7（DPLL, WalkSAT, local search for SAT），作者改寫重述。「先問 KB 形狀再選工具」為作者論述。Paraphrased from R&N §7.5–7.7; the "ask the KB's shape first" selection axis is the author's.
:::

<figure class="lesson-hero" style="margin:16px 0">
<svg viewBox="0 0 720 486" width="100%" role="img" aria-label="推論兩路全景圖：實作 ASK（要健全且完備）分兩大家族。① 模型檢查 model checking（枚舉真值世界）底下三個演算法：TT-ENTAILS 列 2ⁿ 模型逐一檢查（健全完備、O(2ⁿ)）、DPLL CNF 回溯加單元傳播純符號提早終止（健全完備、現代 SAT 骨架）、WalkSAT 隨機賦值貪婪翻轉（健全但不完備、大型可滿足極快）。② 定理證明 theorem proving（不枚舉直接推）底下兩個：resolution 把 KB∧¬β 轉 CNF 解消到空子句（反駁完備、反證法）、前向／後向鏈結限定句（健全完備、線性時間、後向即 Prolog）。">
<rect x="0" y="0" width="720" height="486" rx="16" fill="#0F1535"/>
<text x="360" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="17" font-weight="700">推論工具箱兩路全景 · two inference toolchains</text>
<defs>
<marker id="tc109" markerWidth="11" markerHeight="11" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#8892b0"/></marker>
</defs>
<g font-family="Helvetica,Arial,sans-serif">
<rect x="246" y="44" width="228" height="40" rx="10" fill="#F5F7FC"/>
<text x="360" y="62" text-anchor="middle" fill="#182046" font-size="12" font-weight="700">實作 ASK · implement ASK</text>
<text x="360" y="78" text-anchor="middle" fill="#1a7e38" font-size="11" font-weight="700">共同標準：要健全且完備</text>
<line x1="360" y1="84" x2="360" y2="96" stroke="#8892b0" stroke-width="2.5"/>
<line x1="180" y1="96" x2="540" y2="96" stroke="#8892b0" stroke-width="2.5"/>
<line x1="180" y1="96" x2="180" y2="112" stroke="#8892b0" stroke-width="2.5" marker-end="url(#tc109)"/>
<line x1="540" y1="96" x2="540" y2="112" stroke="#8892b0" stroke-width="2.5" marker-end="url(#tc109)"/>
<rect x="24" y="114" width="312" height="44" rx="10" fill="#182046" stroke="#C8D0E8" stroke-width="2"/>
<text x="180" y="134" text-anchor="middle" fill="#F5F7FC" font-size="13" font-weight="700">① 模型檢查 model checking</text>
<text x="180" y="150" text-anchor="middle" fill="#C8D0E8" font-size="11">枚舉真值世界 enumerate models</text>
<rect x="384" y="114" width="312" height="44" rx="10" fill="#182046" stroke="#C8D0E8" stroke-width="2"/>
<text x="540" y="134" text-anchor="middle" fill="#F5F7FC" font-size="13" font-weight="700">② 定理證明 theorem proving</text>
<text x="540" y="150" text-anchor="middle" fill="#C8D0E8" font-size="11">不枚舉，直接推 derive</text>
<rect x="24" y="172" width="312" height="60" rx="9" fill="#F5F7FC"/>
<rect x="24" y="172" width="8" height="60" rx="4" fill="#34C759"/>
<text x="42" y="192" fill="#182046" font-size="13" font-weight="700">TT-ENTAILS?</text>
<text x="42" y="210" fill="#1c2538" font-size="11">列所有 2ⁿ 模型逐一檢查</text>
<text x="42" y="226" fill="#1a7e38" font-size="11" font-weight="700">健全✓ 完備✓ · O(2ⁿ)</text>
<rect x="24" y="240" width="312" height="60" rx="9" fill="#F5F7FC"/>
<rect x="24" y="240" width="8" height="60" rx="4" fill="#34C759"/>
<text x="42" y="260" fill="#182046" font-size="13" font-weight="700">DPLL</text>
<text x="42" y="278" fill="#1c2538" font-size="11">CNF 回溯＋單元傳播＋純符號＋提早終止</text>
<text x="42" y="294" fill="#1a7e38" font-size="11" font-weight="700">健全✓ 完備✓ · 現代 SAT solver 骨架</text>
<rect x="24" y="308" width="312" height="60" rx="9" fill="#F5F7FC"/>
<rect x="24" y="308" width="8" height="60" rx="4" fill="#F2C14E"/>
<text x="42" y="328" fill="#182046" font-size="13" font-weight="700">WalkSAT</text>
<text x="42" y="346" fill="#1c2538" font-size="11">隨機賦值，每步翻一符號讓滿足子句變多</text>
<text x="42" y="362" fill="#b8860b" font-size="11" font-weight="700">健全✓ 完備✗ · 大型可滿足極快</text>
<rect x="384" y="172" width="312" height="92" rx="9" fill="#F5F7FC"/>
<rect x="384" y="172" width="8" height="92" rx="4" fill="#182046"/>
<text x="402" y="192" fill="#182046" font-size="13" font-weight="700">resolution 解消（§7.5）</text>
<text x="402" y="212" fill="#1c2538" font-size="11">KB∧¬β → CNF</text>
<text x="402" y="230" fill="#1c2538" font-size="11">對互補文字反覆解消 → 空子句 ∅</text>
<text x="402" y="252" fill="#182046" font-size="11" font-weight="700">反駁完備 refutation-complete · 反證法</text>
<rect x="384" y="272" width="312" height="92" rx="9" fill="#F5F7FC"/>
<rect x="384" y="272" width="8" height="92" rx="4" fill="#34C759"/>
<text x="402" y="292" fill="#182046" font-size="13" font-weight="700">前向／後向鏈結（§7.6）</text>
<text x="402" y="312" fill="#1c2538" font-size="11">限定句；前向＝資料驅動</text>
<text x="402" y="330" fill="#1c2538" font-size="11">後向＝目標驅動（Prolog）</text>
<text x="402" y="352" fill="#1a7e38" font-size="11" font-weight="700">健全✓ 完備✓ · 線性時間</text>
<rect x="24" y="384" width="672" height="82" rx="10" fill="#101838" stroke="#2A335E" stroke-width="1.5"/>
<text x="42" y="406" fill="#C8D0E8" font-size="12" font-weight="700">圖例 legend</text>
<rect x="150" y="396" width="14" height="14" rx="3" fill="#34C759"/>
<text x="171" y="408" fill="#F5F7FC" font-size="11">健全＋完備（可靠）</text>
<rect x="330" y="396" width="14" height="14" rx="3" fill="#F2C14E"/>
<text x="351" y="408" fill="#F5F7FC" font-size="11">健全但不完備（會漏）</text>
<rect x="528" y="396" width="14" height="14" rx="3" fill="#182046" stroke="#C8D0E8" stroke-width="1.5"/>
<text x="549" y="408" fill="#F5F7FC" font-size="11">反駁完備（反證）</text>
<text x="42" y="434" fill="#8892b0" font-size="11">左欄＝枚舉模型（看真值世界）　｜　右欄＝直接推導（搬符號）　｜　∅＝空子句（矛盾）＝證明完成</text>
<text x="42" y="456" fill="#8892b0" font-size="11">複雜度：TT／DPLL／resolution 最壞指數　·　WalkSAT 快但不保證　·　Horn 鏈結線性</text>
</g>
</svg>
<figcaption>↑ <strong>兩路全景</strong>：同一個「實作 ASK、要健全且完備」的標準，分兩大家族落地。<strong>① 模型檢查</strong>（枚舉真值世界）：<strong>TT-ENTAILS</strong>（列 2ⁿ 模型，健全完備但 O(2ⁿ)）、<strong>DPLL</strong>（CNF 回溯＋三加速器，現代 SAT 骨架）、<strong style="color:#b8860b">WalkSAT</strong>（區域搜尋，快但<strong>不完備</strong>）。<strong>② 定理證明</strong>（不枚舉、直接推）：<strong>resolution</strong>（KB∧¬β 解消到空子句 ∅，<strong>反駁完備</strong>的反證法）、<strong style="color:#1a7e38">前向／後向鏈結</strong>（限定句，<strong>線性</strong>、健全完備，後向即 Prolog）。<span class="en">Two-family overview: one standard ("implement ASK, be sound and complete") lands in two families. **(1) Model checking** (enumerate truth-worlds): TT-ENTAILS (list 2ⁿ models — sound+complete but O(2ⁿ)), DPLL (CNF backtracking + three accelerators, the modern SAT skeleton), WalkSAT (local search, fast but *incomplete*). **(2) Theorem proving** (derive, don't enumerate): resolution (resolve KB∧¬β to the empty clause ∅ — a *refutation-complete* proof by contradiction), forward/backward chaining (definite clauses only — *linear*, sound+complete; backward = Prolog). Author's overview of R&N §7.5–7.7.</span></figcaption>
</figure>

**五個推論演算法一表比 · five inference algorithms at a glance**

| 演算法 algorithm | 路 family | 一句話做法 | 健全 | 完備 | 複雜度／特點 |
|---|---|---|---|---|---|
| **TT-ENTAILS?** | 模型檢查 | 列所有 2ⁿ 模型逐一檢查 | <span class="tag-pass">✓</span> | <span class="tag-pass">✓</span> | O(2ⁿ)，概念最乾淨 |
| **DPLL** | 模型檢查 | CNF 回溯＋單元傳播＋純符號＋提早終止 | <span class="tag-pass">✓</span> | <span class="tag-pass">✓</span> | 最壞指數，現代 SAT solver 骨架 |
| **WalkSAT** | 模型檢查 | 隨機賦值，每步翻一符號讓滿足子句變多 | <span class="tag-pass">✓</span> | <span class="tag-fail">✗</span> | 區域搜尋，大型可滿足極快（找不到 ≠ 不可滿足） |
| **resolution 解消** | 定理證明 | KB∧¬β→CNF，對互補文字解消到空子句 ∅ | <span class="tag-pass">✓</span> | <span class="tag-warn">反駁完備</span> | 最壞指數，反證法（證 ¬β 矛盾） |
| **前向／後向鏈結** | 定理證明 | 限定句；前向＝資料驅動／後向＝目標驅動(Prolog) | <span class="tag-pass">✓</span> | <span class="tag-pass">✓</span> | 線性時間（僅限 Horn／定句） |

::: en
**Five inference algorithms at a glance.** *Model checking* — **TT-ENTAILS?** (check all 2ⁿ models; sound+complete; O(2ⁿ), conceptually cleanest), **DPLL** (CNF backtracking + unit propagation + pure symbol + early termination; sound+complete; exponential worst case but the skeleton of modern SAT solvers), **WalkSAT** (random assignment, flip a symbol to satisfy more clauses; sound but **incomplete** — failure ≠ unsatisfiable; local search, very fast on large satisfiable instances). *Theorem proving* — **resolution** (KB∧¬β→CNF, resolve complementary literals to the empty clause ∅; **refutation-complete**; proof by contradiction), **forward/backward chaining** (definite clauses only; sound+complete; **linear time**; backward = Prolog's goal-driven model).
:::

::: src
出處 Source：作者依 AIMA 3rd ed. §7.5–7.7 製作之全景圖與比較表（健全／完備／複雜度為 R&N 結論，整理與視覺化為作者）。Author's overview figure and comparison table built from R&N §7.5–7.7; soundness/completeness/complexity are R&N's results, the layout and visualisation are the author's.
:::

<figure class="lesson-hero" style="margin:16px 0">
<svg viewBox="0 0 720 520" width="100%" role="img" aria-label="選推論法流程圖：先問『能寫成宣告式 KB 嗎』，否→先建模或回搜尋法(Ch3-6)，是→再問『KB 是什麼子句形狀』。三分支：全是定句 definite→前向／後向鏈結(線性、健全完備)；一般 CNF 且要保證完備→resolution 反證(反駁完備)；只需判斷有無滿足世界 SAT→DPLL(完備)或 WalkSAT(快但不完備)。">
<rect x="0" y="0" width="720" height="520" rx="16" fill="#0F1535"/>
<text x="360" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="17" font-weight="700">選推論法：先問 KB 子句形狀 · pick the engine by KB shape</text>
<defs>
<marker id="fl109" markerWidth="11" markerHeight="11" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#8892b0"/></marker>
</defs>
<g font-family="Helvetica,Arial,sans-serif">
<rect x="275" y="46" width="170" height="40" rx="10" fill="#F5F7FC"/>
<text x="360" y="71" text-anchor="middle" fill="#182046" font-size="13" font-weight="700">拿到推理任務</text>
<line x1="360" y1="86" x2="360" y2="106" stroke="#8892b0" stroke-width="2.5" marker-end="url(#fl109)"/>
<polygon points="360,108 472,148 360,188 248,148" fill="#101838" stroke="#C8D0E8" stroke-width="2"/>
<text x="360" y="144" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">能寫成宣告式</text>
<text x="360" y="162" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">KB 嗎？</text>
<line x1="472" y1="148" x2="548" y2="148" stroke="#8892b0" stroke-width="2.5" marker-end="url(#fl109)"/>
<text x="500" y="139" text-anchor="middle" fill="#E74238" font-size="11" font-weight="700">否 No</text>
<rect x="548" y="126" width="156" height="46" rx="10" fill="#2A1618" stroke="#E74238" stroke-width="2"/>
<text x="626" y="146" text-anchor="middle" fill="#F5F7FC" font-size="11" font-weight="700">先建模，或回搜尋法</text>
<text x="626" y="162" text-anchor="middle" fill="#C8D0E8" font-size="11">（Ch3–6）</text>
<line x1="360" y1="188" x2="360" y2="210" stroke="#8892b0" stroke-width="2.5" marker-end="url(#fl109)"/>
<text x="378" y="205" fill="#34C759" font-size="11" font-weight="700">是 Yes</text>
<polygon points="360,212 492,256 360,300 228,256" fill="#101838" stroke="#C8D0E8" stroke-width="2"/>
<text x="360" y="252" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">KB 是什麼</text>
<text x="360" y="270" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">子句形狀？</text>
<line x1="360" y1="300" x2="360" y2="322" stroke="#8892b0" stroke-width="2.5"/>
<line x1="132" y1="322" x2="588" y2="322" stroke="#8892b0" stroke-width="2.5"/>
<line x1="132" y1="322" x2="132" y2="356" stroke="#8892b0" stroke-width="2.5" marker-end="url(#fl109)"/>
<line x1="360" y1="322" x2="360" y2="356" stroke="#8892b0" stroke-width="2.5" marker-end="url(#fl109)"/>
<line x1="588" y1="322" x2="588" y2="356" stroke="#8892b0" stroke-width="2.5" marker-end="url(#fl109)"/>
<text x="132" y="316" text-anchor="middle" fill="#C8D0E8" font-size="11" font-weight="700">全是定句</text>
<text x="360" y="316" text-anchor="middle" fill="#C8D0E8" font-size="11" font-weight="700">一般 CNF＋要完備</text>
<text x="588" y="316" text-anchor="middle" fill="#C8D0E8" font-size="11" font-weight="700">只需判斷 SAT</text>
<rect x="24" y="358" width="216" height="128" rx="12" fill="#F5F7FC"/>
<rect x="24" y="358" width="216" height="30" rx="12" fill="#34C759"/>
<text x="132" y="379" text-anchor="middle" fill="#182046" font-size="13" font-weight="700">定句鏈結 chaining</text>
<text x="132" y="408" text-anchor="middle" fill="#1c2538" font-size="11">定句＝恰一個正文字</text>
<text x="132" y="427" text-anchor="middle" fill="#1c2538" font-size="11">前向＝資料驅動觸發規則</text>
<text x="132" y="446" text-anchor="middle" fill="#1c2538" font-size="11">後向＝目標回推（Prolog）</text>
<text x="132" y="472" text-anchor="middle" fill="#1a7e38" font-size="11" font-weight="700">線性時間 · 健全完備</text>
<rect x="252" y="358" width="216" height="128" rx="12" fill="#F5F7FC"/>
<rect x="252" y="358" width="216" height="30" rx="12" fill="#182046"/>
<text x="360" y="379" text-anchor="middle" fill="#F5F7FC" font-size="13" font-weight="700">resolution 反證</text>
<text x="360" y="408" text-anchor="middle" fill="#1c2538" font-size="11">KB∧¬β → CNF</text>
<text x="360" y="427" text-anchor="middle" fill="#1c2538" font-size="11">對互補文字反覆解消</text>
<text x="360" y="446" text-anchor="middle" fill="#1c2538" font-size="11">推到空子句 ∅＝矛盾</text>
<text x="360" y="472" text-anchor="middle" fill="#182046" font-size="11" font-weight="700">命題邏輯反駁完備</text>
<rect x="480" y="358" width="216" height="128" rx="12" fill="#F5F7FC"/>
<rect x="480" y="358" width="216" height="30" rx="12" fill="#F2C14E"/>
<text x="588" y="379" text-anchor="middle" fill="#182046" font-size="13" font-weight="700">SAT 求解</text>
<text x="588" y="406" text-anchor="middle" fill="#1c2538" font-size="11">DPLL：單元傳播＋純符號</text>
<text x="588" y="423" text-anchor="middle" fill="#1c2538" font-size="11">＋回溯（完備）</text>
<text x="588" y="447" text-anchor="middle" fill="#1c2538" font-size="11">WalkSAT：區域搜尋</text>
<text x="588" y="472" text-anchor="middle" fill="#b8860b" font-size="11" font-weight="700">WalkSAT 快但不完備</text>
</g>
</svg>
<figcaption>↑ <strong>選推論法流程圖</strong>：把「用哪個演算法」換成「<strong>我的 KB 是什麼子句形狀</strong>」，工具就自己浮出來。先確認能寫成宣告式 KB（不能就先建模／回 Ch3–6 搜尋）；能，再看形狀：<strong style="color:#1a7e38">全是定句</strong>→前向／後向<strong>鏈結</strong>（線性、別動 resolution 大砲）；<strong>一般 CNF 且要保證完備</strong>→<strong>resolution 反證</strong>（證 ¬β 矛盾）；<strong style="color:#b8860b">只需判斷存不存在滿足世界</strong>→<strong>DPLL</strong>（要完備）或 <strong>WalkSAT</strong>（規模大、求快、容忍不完備）。<span class="en">Pick-the-engine flowchart: replace "which algorithm?" with "what clause shape is my KB?" First check it can be a declarative KB (if not, model it / fall back to Ch3–6 search); if yes, read the shape — **all definite clauses** → forward/backward **chaining** (linear; don't wheel out the resolution cannon); **general CNF needing guaranteed completeness** → **resolution refutation** (show ¬β contradicts); **just need whether a satisfying world exists** → **DPLL** (complete) or **WalkSAT** (large instances, fast, tolerates incompleteness). Author's decision-flow synthesis of R&N §7.5–7.7.</span></figcaption>
</figure>

**白話版演練：萌蝦家族今晚開得成飯嗎？· the crayfish-family dinner**——先用生活例子把五個方法「怎麼想」講白，下一段再寫成符號 P／Q／R 正式跑一次。

> **家規 KB（白話）**：冰箱**有菜**（事實）；**有菜 → 5A10 就開爐煮**；**開爐煮 → 全家開飯**。問：**今晚開得成飯嗎？**

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 330" width="100%" role="img" aria-label="萌蝦家族晚餐演練圖：家規鏈『冰箱有菜→5A10開爐煮→全家開飯』。IKARI 報告事實冰箱有菜，5A10 依家規開爐煮，Manten 宣布全家開飯。三隻萌蝦分別站在三個階段下方。">
<rect x="0" y="0" width="720" height="330" rx="16" fill="#0F1535"/>
<defs><marker id="fam109" markerWidth="11" markerHeight="11" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#34C759"/></marker></defs>
<text x="360" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">白話演練：萌蝦家族今晚開得成飯嗎？</text>
<text x="360" y="52" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="12">家規鏈：有菜 → 開爐 → 開飯</text>
<g font-family="Helvetica,Arial,sans-serif">
<rect x="20" y="66" width="205" height="62" rx="12" fill="#F5F7FC"/>
<polygon points="110,128 134,128 116,146" fill="#F5F7FC"/>
<text x="122" y="94" text-anchor="middle" fill="#182046" font-size="15" font-weight="700">冰箱有菜！</text>
<text x="122" y="116" text-anchor="middle" fill="#1a7e38" font-size="12" font-weight="700">事實 fact</text>
<rect x="257" y="66" width="205" height="62" rx="12" fill="#F5F7FC"/>
<polygon points="347,128 371,128 353,146" fill="#F5F7FC"/>
<text x="359" y="94" text-anchor="middle" fill="#182046" font-size="15" font-weight="700">有菜 → 我開爐煮</text>
<text x="359" y="116" text-anchor="middle" fill="#182046" font-size="12" font-weight="700">家規 P⇒Q</text>
<rect x="494" y="66" width="206" height="62" rx="12" fill="#F5F7FC"/>
<polygon points="584,128 608,128 590,146" fill="#F5F7FC"/>
<text x="597" y="94" text-anchor="middle" fill="#182046" font-size="15" font-weight="700">煮好 → 全家開飯！</text>
<text x="597" y="116" text-anchor="middle" fill="#E74238" font-size="12" font-weight="700">家規 Q⇒R → 結論 R</text>
<line x1="228" y1="97" x2="254" y2="97" stroke="#34C759" stroke-width="3" marker-end="url(#fam109)"/>
<line x1="465" y1="97" x2="491" y2="97" stroke="#34C759" stroke-width="3" marker-end="url(#fam109)"/>
<image href="../assets/acro-ikari.png" x="62" y="156" width="120" height="132"/>
<image href="../assets/acro-5a10.png" x="300" y="156" width="118" height="132"/>
<image href="../assets/acro-manten.png" x="536" y="156" width="124" height="132"/>
<g font-size="13" font-weight="700" text-anchor="middle" fill="#C8D0E8">
<text x="122" y="308">IKARI：報事實</text>
<text x="359" y="308">5A10：依規則開爐</text>
<text x="597" y="308">Manten：宣布開飯</text>
</g>
</g>
</svg>
<figcaption>↑ <strong>萌蝦家族晚餐</strong>＝一條家規鏈：<strong>冰箱有菜</strong>（事實）→ <strong>5A10 開爐煮</strong>（家規 P⇒Q）→ <strong>全家開飯</strong>（家規 Q⇒R）。<strong>IKARI</strong> 報手上事實、<strong>5A10</strong> 依規則觸發、<strong>Manten</strong> 宣布結論——同一條鏈，下面五種方法只是「怎麼想它」的差別。<span class="en">The crayfish-family dinner is a chain of house rules: ingredients in the fridge (fact) → 5A10 fires up the stove (rule P⇒Q) → the family eats (rule Q⇒R). IKARI reports the fact, 5A10 fires the rule, Manten announces the conclusion — one chain; the five methods below differ only in *how they reason about it*. Author's original mascot analogy.</span></figcaption>
</figure>

五種「怎麼想這題」：

- **全部排出來看（TT-ENTAILS）＝IKARI 穩紮穩打**：IKARI 不投機，把「有沒有菜／有沒有開爐／有沒有開飯」**8 種組合全列**，一一對家規，只有「有菜＋開爐＋開飯」說得通 → 今晚**鐵定開得成飯**。穩，但家規一多就得列 2ⁿ 種，列到天荒地老。
- **順藤摸瓜（DPLL）＝5A10 的巧**：5A10 懶得全列，抓住「冰箱確實有菜」這條**板上釘釘**，順著家規一路推：有菜→必開爐→必開飯，中途**不用分岔亂猜**。
- **亂試快手（WalkSAT）**：急性子作法——隨便先喊個安排（「有菜但不開爐」），哪裡違規改哪裡，幾下湊出可行解；對「湊得出」很快，但要它保證「**怎樣都湊不出**」它<span class="tag-warn">不敢</span>（不完備）。
- **反證法（resolution）＝Manten 龜毛複審**：Manten 最愛反證——**假設「今晚開不成飯」**丟進家規，一路推必跟「冰箱有菜」<span class="tag-fail">撞車（矛盾）</span> → 可見「開不成」站不住 → 今晚**一定開得成**。
- **兩種問法（前向 vs 後向鏈結）**：
  - **前向（看手上有什麼）**：IKARI 報「有菜！」→ 5A10「那我開爐」→ Manten「那開飯！」（事實一路往下觸發）
  - **後向（從目標回推，＝Prolog）**：Manten 問「要開飯缺什麼？」→「要先開爐」→「開爐要先有菜」→ 冰箱真有菜 <span class="tag-pass">✓</span> → 回填成立。

::: en
**The crayfish-family dinner (plain version).** House rules (KB): there *are ingredients* in the fridge (fact); *ingredients → 5A10 fires up the stove*; *stove on → the family eats*. Will we get dinner tonight? Five ways to think about it: **TT-ENTAILS = IKARI, brute force** — list all 8 combinations of (ingredients? / stove? / dinner?) and check each against the rules; only "ingredients+stove+dinner" is consistent → dinner is certain (but 2ⁿ as rules grow). **DPLL = 5A10, smart** — grab the nailed-down fact "there are ingredients" and propagate: ingredients→stove→dinner, no guessing. **WalkSAT** — impatient guessing: blurt out an arrangement, fix whatever breaks a rule, quickly land a feasible one; fast at *finding* a solution but can't promise "impossible" (incomplete). **resolution = Manten, the nitpicky checker** — assume "no dinner tonight," push it through the rules until it crashes into "there are ingredients" (contradiction) → "no dinner" can't stand → dinner is certain. **forward vs backward chaining** — forward (what do we have?): IKARI "ingredients!" → 5A10 "stove on" → Manten "dinner!"; backward (what does the goal need? = Prolog): Manten "dinner needs the stove on" → "stove needs ingredients" → the fridge has ingredients ✓ → filled in.
:::

::: src
出處 Source：作者原創生活化比喻（萌蝦家族晚餐），把 AIMA §7.5–7.7 五個推論法映射到日常推理；角色僅為教學擬人，非 R&N 原文。Author's original everyday analogy (crayfish-family dinner) mapping R&N §7.5–7.7 inference methods to daily reasoning; mascots are pedagogical personification, not from R&N.
:::

**WalkSAT 白話特寫：萌蝦家族亂試湊菜單 · WalkSAT up close**——五法裡 WalkSAT 最難懂（它「不完備」），單獨用一桌菜把它演一遍。WalkSAT ＝「**懶得推理，直接亂試再修**」：

> **情境**：今晚菜單要同時討好三隻——**IKARI 要有湯**、**5A10 別全冷盤**、**Manten 要甜點**（三條偏好＝三個子句）。<br>
> **怎麼走**：隨便先擺一版 → 看誰皺眉 → **翻動一道菜**讓更多隻滿意 → 重複，幾輪就湊到**全員點頭**。

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 312" width="100%" role="img" aria-label="WalkSAT 白話演練圖：三條偏好（IKARI 要有湯、5A10 別全冷盤、Manten 要甜點）。版本①隨機擺只滿足 1/3，翻一道加湯變 2/3，再翻一道加甜點變 3/3 全員滿意。下方提醒：若偏好互斥根本湊不出，WalkSAT 會一直翻、永遠到不了全滿足，也不宣告無解（不完備）。">
<rect x="0" y="0" width="720" height="312" rx="16" fill="#0F1535"/>
<defs><marker id="ws109" markerWidth="11" markerHeight="11" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#34C759"/></marker></defs>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">WalkSAT 白話：亂試湊菜單，翻到全員滿意</text>
<g font-family="Helvetica,Arial,sans-serif">
<rect x="24" y="48" width="188" height="150" rx="11" fill="#F5F7FC"/>
<rect x="24" y="48" width="188" height="28" rx="11" fill="#182046"/>
<text x="118" y="67" text-anchor="middle" fill="#F5F7FC" font-size="13" font-weight="700">① 隨機擺</text>
<text x="40" y="104" fill="#E74238" font-size="12" font-weight="700">✗ 要有湯</text>
<text x="40" y="130" fill="#1a7e38" font-size="12" font-weight="700">✓ 別全冷盤</text>
<text x="40" y="156" fill="#E74238" font-size="12" font-weight="700">✗ 要甜點</text>
<text x="118" y="186" text-anchor="middle" fill="#182046" font-size="13" font-weight="700">滿足 1/3</text>
<rect x="266" y="48" width="188" height="150" rx="11" fill="#F5F7FC"/>
<rect x="266" y="48" width="188" height="28" rx="11" fill="#182046"/>
<text x="360" y="67" text-anchor="middle" fill="#F5F7FC" font-size="13" font-weight="700">② 翻：加一道湯</text>
<text x="282" y="104" fill="#1a7e38" font-size="12" font-weight="700">✓ 要有湯</text>
<text x="282" y="130" fill="#1a7e38" font-size="12" font-weight="700">✓ 別全冷盤</text>
<text x="282" y="156" fill="#E74238" font-size="12" font-weight="700">✗ 要甜點</text>
<text x="360" y="186" text-anchor="middle" fill="#182046" font-size="13" font-weight="700">滿足 2/3</text>
<rect x="508" y="48" width="188" height="150" rx="11" fill="#DDF4E3" stroke="#34C759" stroke-width="2"/>
<rect x="508" y="48" width="188" height="28" rx="11" fill="#34C759"/>
<text x="602" y="67" text-anchor="middle" fill="#0F2E18" font-size="13" font-weight="700">③ 翻：加甜點</text>
<text x="524" y="104" fill="#1a7e38" font-size="12" font-weight="700">✓ 要有湯</text>
<text x="524" y="130" fill="#1a7e38" font-size="12" font-weight="700">✓ 別全冷盤</text>
<text x="524" y="156" fill="#1a7e38" font-size="12" font-weight="700">✓ 要甜點</text>
<text x="602" y="186" text-anchor="middle" fill="#182046" font-size="13" font-weight="700">滿足 3/3 全員 ✓</text>
<line x1="214" y1="123" x2="264" y2="123" stroke="#34C759" stroke-width="3" marker-end="url(#ws109)"/>
<line x1="456" y1="123" x2="506" y2="123" stroke="#34C759" stroke-width="3" marker-end="url(#ws109)"/>
<text x="239" y="113" text-anchor="middle" fill="#8892b0" font-size="10">翻一道</text>
<text x="481" y="113" text-anchor="middle" fill="#8892b0" font-size="10">翻一道</text>
<rect x="24" y="222" width="672" height="72" rx="10" fill="#2A1618" stroke="#E74238" stroke-width="1.5"/>
<text x="40" y="246" fill="#E74238" font-size="13" font-weight="700">🔴 但它不完備</text>
<text x="40" y="270" fill="#F5F7FC" font-size="12">若三條偏好互斥（如「全部冷盤」又「一定要熱湯」）根本湊不出 → WalkSAT 只會一直翻、永遠到不了全 ✓，</text>
<text x="40" y="288" fill="#F5F7FC" font-size="12">也不敢宣布「今晚辦不成」。要確定「真的湊不出」＝改用會窮盡的 DPLL／會證矛盾的 resolution。</text>
</g>
</svg>
<figcaption>↑ <strong>WalkSAT ＝亂試＋局部修</strong>：隨機先擺一版菜單（滿足 1/3）→ 每次<strong>翻動一道菜</strong>讓更多隻滿意（2/3 → 3/3）→ 湊到全員點頭。<strong style="color:#1a7e38">湊得出時超快</strong>（大桌菜不必窮舉）；但<strong style="color:#c0392b">不完備</strong>——若偏好互斥、根本湊不出，它只會一直翻、永遠不敢說「辦不成」（找不到 ≠ 證明無解）。<span class="en">WalkSAT = random guess + local repair: start from a random menu (1/3 satisfied), flip one dish each step to satisfy more crayfish (2/3 → 3/3), until everyone's happy. Very fast when a solution *exists* (no need to enumerate every menu); but **incomplete** — if the preferences are mutually exclusive and no menu works, it just keeps flipping and never dares declare "impossible" (not finding ≠ proving unsatisfiable). To be sure it's truly impossible, switch to DPLL (exhaustive) or resolution (proves the contradiction). Author's original mascot analogy of R&N §7.7.</span></figcaption>
</figure>

- ✅ **湊得出時超快**：大桌菜（很多道、很多偏好）只要「存在一種擺法大家都 OK」，WalkSAT 翻幾下就中，不必像 IKARI 窮舉所有菜單。
- 🔴 **但它不完備**：偏好互相打架、根本湊不出時，WalkSAT <span class="tag-warn">一直翻、永遠到不了全 ✓</span>，也**不敢宣布「辦不成」**——找不到 ≠ 證明無解。
- **要確定「真的湊不出」**：換會窮盡的 **DPLL**／會證矛盾的 **resolution**（＝符號版 ③ 的「證 `KB∧¬R` 不可滿足」）。

::: en
**WalkSAT up close (plain version).** Tonight's menu must please three crayfish at once — IKARI wants soup, 5A10 wants "not all cold dishes," Manten wants dessert (three preferences = three clauses). WalkSAT = *guess then repair*: lay out a random menu (1/3 satisfied), flip one dish each round to satisfy more of them (2/3 → 3/3) until everyone nods. Very fast when a satisfying menu *exists* (no enumerating every menu); but **incomplete** — if the preferences are mutually exclusive so no menu works, WalkSAT just keeps flipping forever and never declares "impossible" (not finding ≠ proving unsatisfiable). To be certain it's truly impossible, use the exhaustive DPLL or the contradiction-proving resolution (the symbolic version's step ③: prove `KB∧¬R` unsatisfiable).
:::

::: src
出處 Source：作者原創生活化比喻（萌蝦家族湊菜單），示範 WalkSAT 的局部搜尋與「不完備」；依 AIMA 3rd ed. §7.7（WalkSAT, local search for SAT）。Author's original crayfish analogy illustrating WalkSAT's local search and incompleteness, per R&N §7.7.
:::

**進階：有別的可以煮嗎？——當「不確定是哪個食材」· reasoning by cases**——把故事升級一格，就能看出「KB 子句形狀」怎麼逼你換工具：

> **升級版 KB**：規則 `有麵 → 能煮`、`有飯 → 能煮`；事實 `有麵 ∨ 有飯`（冰箱**至少有一個，但不知道是哪個**）；查詢：**能煮嗎？**

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 352" width="100%" role="img" aria-label="分情況推理圖：事實『有麵或有飯，不知哪個』。情況A假設有麵，用規則有麵→能煮得能煮；情況B假設有飯，用規則有飯→能煮得能煮。兩種情況殊途同歸都得到能煮，所以不管是麵是飯都能煮。這是 resolution 的分情況推理，前向後向鏈結因事實非定句而卡住。">
<rect x="0" y="0" width="720" height="352" rx="16" fill="#0F1535"/>
<defs><marker id="cs109" markerWidth="11" markerHeight="11" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#8892b0"/></marker></defs>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">進階：不確定是哪個食材——分情況都能煮</text>
<text x="360" y="50" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="12">事實：有麵 ∨ 有飯（至少一個，不知哪個）</text>
<g font-family="Helvetica,Arial,sans-serif">
<rect x="258" y="64" width="204" height="42" rx="11" fill="#F5F7FC"/>
<text x="360" y="90" text-anchor="middle" fill="#182046" font-size="16" font-weight="700">有麵 ∨ 有飯</text>
<line x1="320" y1="106" x2="200" y2="150" stroke="#8892b0" stroke-width="2.5" marker-end="url(#cs109)"/>
<line x1="400" y1="106" x2="520" y2="150" stroke="#8892b0" stroke-width="2.5" marker-end="url(#cs109)"/>
<text x="238" y="130" text-anchor="middle" fill="#C8D0E8" font-size="12" font-weight="700">情況 A</text>
<text x="482" y="130" text-anchor="middle" fill="#C8D0E8" font-size="12" font-weight="700">情況 B</text>
<rect x="60" y="152" width="236" height="56" rx="11" fill="#F5F7FC"/>
<text x="178" y="176" text-anchor="middle" fill="#182046" font-size="14" font-weight="700">假設有麵</text>
<text x="178" y="196" text-anchor="middle" fill="#1c2538" font-size="12">規則：有麵 → 能煮</text>
<rect x="424" y="152" width="236" height="56" rx="11" fill="#F5F7FC"/>
<text x="542" y="176" text-anchor="middle" fill="#182046" font-size="14" font-weight="700">假設有飯</text>
<text x="542" y="196" text-anchor="middle" fill="#1c2538" font-size="12">規則：有飯 → 能煮</text>
<line x1="178" y1="208" x2="178" y2="238" stroke="#8892b0" stroke-width="2.5" marker-end="url(#cs109)"/>
<line x1="542" y1="208" x2="542" y2="238" stroke="#8892b0" stroke-width="2.5" marker-end="url(#cs109)"/>
<rect x="103" y="240" width="150" height="40" rx="10" fill="#DDF4E3" stroke="#34C759" stroke-width="2"/>
<text x="178" y="265" text-anchor="middle" fill="#182046" font-size="14" font-weight="700">能煮 ✓</text>
<rect x="467" y="240" width="150" height="40" rx="10" fill="#DDF4E3" stroke="#34C759" stroke-width="2"/>
<text x="542" y="265" text-anchor="middle" fill="#182046" font-size="14" font-weight="700">能煮 ✓</text>
<line x1="178" y1="280" x2="320" y2="308" stroke="#34C759" stroke-width="2.5" marker-end="url(#cs109)"/>
<line x1="542" y1="280" x2="400" y2="308" stroke="#34C759" stroke-width="2.5" marker-end="url(#cs109)"/>
<rect x="283" y="306" width="154" height="40" rx="10" fill="#34C759"/>
<text x="360" y="331" text-anchor="middle" fill="#0F2E18" font-size="15" font-weight="700">⇒ 能煮</text>
</g>
</svg>
<figcaption>↑ <strong>分情況推理（proof by cases）</strong>：不知是麵是飯，就**兩種情況各推一次**——有麵能煮、有飯也能煮，<strong style="color:#1a7e38">殊途同歸</strong>都得到「能煮」，所以答案就是**能煮**。這正是 resolution 幫你做的事；而前向／後向鏈結因為「有麵∨有飯」不是單一確定事實（非定句）會<strong style="color:#c0392b">卡住</strong>。<span class="en">Proof by cases: not knowing whether it's noodles or rice, reason through *both* cases — noodles→cookable and rice→cookable both land on "cookable," so the answer is cookable. This is exactly what resolution does for you; forward/backward chaining stalls because "noodles∨rice" isn't a single definite fact (not a definite clause). Author's advanced extension of R&N §7.5–7.6.</span></figcaption>
</figure>

- 🔴 **前向／後向鏈結在這卡住**：`有麵∨有飯` **不是定句**（身上沒有單一確定事實能觸發規則），Horn 鏈結只會乾等、<span class="tag-fail">推不出來</span>。
- ✅ **resolution 分情況救回**：`{麵,飯}`＋`{¬麵,能煮}` → `{飯,能煮}`；再＋`{¬飯,能煮}` → `{能煮}`；加否定查詢 `{¬能煮}` → **∅**。證得 <span class="tag-pass">能煮</span>。
- **教學點**：KB 一出現「**不確定的或**」(disjunction) 就離開定句 → 線性鏈結失效，得退到 resolution（或 DPLL／TT）。這正是前面〈選推論法流程圖〉說的「**先看 KB 子句形狀，再選工具**」。

::: en
**Anything else to cook? — reasoning by cases.** Upgraded KB: rules `noodles → cookable`, `rice → cookable`; fact `noodles ∨ rice` (at least one, but we don't know which); query: cookable? **Forward/backward chaining stalls** — `noodles∨rice` is *not a definite clause* (no single fact to fire a rule), so Horn chaining just waits. **Resolution rescues it by cases**: `{noodles,rice}`+`{¬noodles,cookable}`→`{rice,cookable}`, +`{¬rice,cookable}`→`{cookable}`, +`{¬cookable}`→∅ ⇒ cookable. Lesson: the moment the KB contains an *uncertain OR* (disjunction) it leaves the definite-clause world — linear chaining fails and you fall back to resolution (or DPLL/TT). Exactly the "read the KB's clause shape first, then pick the tool" point from the pick-the-engine flowchart.
:::

::: src
出處 Source：作者原創進階案例（延伸萌蝦家族晚餐），示範析取事實使 KB 離開定句、需 resolution 分情況推理；依 AIMA §7.5–7.6。Author's advanced extension (crayfish dinner); disjunctive facts leave the Horn/definite fragment and require resolution / reasoning by cases, per R&N §7.5–7.6.
:::

**符號版演練：同一個 KB 跑五條路 · one KB, five engines (formal)**——把上面的晚餐寫成符號（有菜＝P、開爐＝Q、開飯＝R），五個演算法用**同一個最小 KB**直接對照：

> **共用設定 setup**（命題邏輯，三個符號 P、Q、R）<br>
> 事實 fact：`P`　｜　規則 rules：`P⇒Q`、`Q⇒R`　｜　查詢 query β：`R`——問 **`KB ⊨ R`？**<br>
> 等價 CNF 子句（給 DPLL／resolution 用）：`{P}`、`{¬P, Q}`、`{¬Q, R}`；測蘊涵再加否定查詢 `{¬R}`。

**① TT-ENTAILS?（列真值表）**——3 符號 → 2³＝8 列。只保留讓 KB（＝`P ∧ (P⇒Q) ∧ (Q⇒R)`）為真的列，看 R 是否也真（`–` 表「整組、不必展開」）：

| P | Q | R | KB 為真? | 則 R |
|---|---|---|---|---|
| T | T | T | <span class="tag-pass">✓ 唯一</span> | T |
| T | T | F | <span class="tag-fail">✗</span> Q⇒R 假 | – |
| T | F | – | <span class="tag-fail">✗</span> P⇒Q 假 | – |
| F | – | – | <span class="tag-fail">✗</span> P 假 | – |

> 8 列裡只有 **P=Q=R=T** 一列讓 KB 真，其中 R=T → **KB⊨R**。概念最乾淨，但符號一多就 O(2ⁿ) 爆掉。

**② DPLL（測 `KB∧¬R` 是否 UNSAT）**——子句 `{P} {¬P,Q} {¬Q,R} {¬R}`：

> 單元傳播：`{P}`→**P=T** ⟹ `{¬P,Q}` 塌成單元 `{Q}`→**Q=T** ⟹ `{¬Q,R}` 塌成 `{R}`→**R=T**；但 `{¬R}` 要 R=F → <span class="tag-fail">衝突</span>。一路單元傳播、**零分支**就得 UNSAT → **KB⊨R**。（這就是 DPLL 在定句上退化成線性傳播的樣子。）

**③ WalkSAT（示範：它*證不了*這題）**——

> WalkSAT 只找「滿足賦值」，**不宣告 UNSAT**。對可滿足的 KB 單跑：從隨機賦值 `P=T,Q=F,R=F`（違反 `P⇒Q`）→ 翻 `Q→T`（滿足 P⇒Q、破 Q⇒R）→ 翻 `R→T` → 命中 **P=Q=R=T** 全滿足。但要證蘊涵得判 `KB∧¬R` **不可滿足**——它只會一直翻、永遠找不到，也 <span class="tag-warn">不敢說無解</span>（不完備）。→ 證蘊涵請改用 DPLL／resolution。

**④ resolution（反證：`KB∧¬R` 解消到 ∅）**——

> `{P}`＋`{¬P,Q}` → `{Q}`　；　`{Q}`＋`{¬Q,R}` → `{R}`　；　`{R}`＋`{¬R}` → **∅**（空子句＝矛盾）。推到空子句 → `KB∧¬R` 不可滿足 → **KB⊨R**。∎

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 300" width="100%" role="img" aria-label="resolution 反證樹：底本子句 {P}、{¬P,Q}、{¬Q,R}、{¬R}。{P} 與 {¬P,Q} 解消得 {Q}；{Q} 與 {¬Q,R} 解消得 {R}；{R} 與 {¬R} 解消得空子句 ∅，代表 KB∧¬R 矛盾，故 KB⊨R。">
<rect x="0" y="0" width="720" height="300" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">resolution 反證樹：KB∧¬R → ∅ · refutation to empty clause</text>
<g font-family="Helvetica,Arial,sans-serif" stroke="#5566AA" stroke-width="2">
<line x1="88" y1="80" x2="190" y2="116"/>
<line x1="234" y1="80" x2="190" y2="116"/>
<line x1="190" y1="152" x2="370" y2="188"/>
<line x1="430" y1="80" x2="370" y2="188"/>
<line x1="370" y1="224" x2="565" y2="252"/>
<line x1="616" y1="80" x2="565" y2="252"/>
</g>
<g font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700" text-anchor="middle">
<rect x="50" y="46" width="76" height="34" rx="8" fill="#F5F7FC"/><text x="88" y="68" fill="#182046">{P}</text>
<rect x="176" y="46" width="116" height="34" rx="8" fill="#F5F7FC"/><text x="234" y="68" fill="#182046">{¬P, Q}</text>
<rect x="372" y="46" width="116" height="34" rx="8" fill="#F5F7FC"/><text x="430" y="68" fill="#182046">{¬Q, R}</text>
<rect x="570" y="46" width="92" height="34" rx="8" fill="#F5F7FC"/><text x="616" y="68" fill="#182046">{¬R}</text>
<rect x="150" y="116" width="80" height="34" rx="8" fill="#DDF4E3" stroke="#34C759" stroke-width="2"/><text x="190" y="138" fill="#182046">{Q}</text>
<rect x="330" y="188" width="80" height="34" rx="8" fill="#DDF4E3" stroke="#34C759" stroke-width="2"/><text x="370" y="210" fill="#182046">{R}</text>
<rect x="520" y="250" width="90" height="36" rx="8" fill="#FBE0DE" stroke="#E74238" stroke-width="2.5"/><text x="565" y="273" fill="#E74238">∅ 矛盾</text>
</g>
<text x="300" y="296" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">每步對一組互補文字解消；推到 ∅ = KB∧¬R 不可滿足 = 證得 KB⊨R ∎</text>
</svg>
<figcaption>↑ <strong>resolution 反證樹</strong>：四條底本子句兩兩對<strong>互補文字</strong>解消（消去 P／Q／R），一路併到<strong style="color:#c0392b">空子句 ∅</strong>——代表 `KB∧¬R` 自相矛盾，於是 `KB⊨R` 成立。這就是「要證 β，就證 ¬β 會矛盾」的反證法骨架。<span class="en">Resolution refutation tree: the four base clauses resolve pairwise on complementary literals (cancelling P / Q / R) down to the **empty clause ∅** — meaning KB∧¬R is contradictory, so KB⊨R holds. This is the skeleton of "prove β by showing ¬β contradicts." Author's worked example from R&N §7.5.</span></figcaption>
</figure>

**⑤ 前向／後向鏈結（本例全是定句，皆適用）**——

> **前向 forward（資料驅動）**：已知 `P` → 觸發 `P⇒Q` 得 `Q` → 觸發 `Q⇒R` 得 `R`。查詢 R 出現 → **KB⊨R**。<br>
> **後向 backward（目標驅動，Prolog）**：目標 `R` ← 需 `Q`（規則 `Q⇒R`）← 需 `P`（規則 `P⇒Q`）← `P` 是事實 <span class="tag-pass">✓</span>。回填 Q✓→R✓ → **KB⊨R**。<br>
> 兩向都在**線性時間**走完同一條 P→Q→R 鏈：前向從左推到右、後向從右回推到左。

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 250" width="100%" role="img" aria-label="鏈結演練圖：P⇒Q⇒R 定句鏈。前向鏈結是資料驅動，從事實 P 沿規則推到 Q 再到 R（上方綠色左到右箭頭）。後向鏈結是目標驅動，從查詢目標 R 回推需要 Q、再需要 P，P 是事實即達成（下方琥珀右到左箭頭，即 Prolog 執行模型）。">
<rect x="0" y="0" width="720" height="250" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">鏈結演練：P⇒Q⇒R · forward vs backward chaining</text>
<defs>
<marker id="chF109" markerWidth="11" markerHeight="11" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#34C759"/></marker>
<marker id="chB109" markerWidth="11" markerHeight="11" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#F2C14E"/></marker>
</defs>
<g font-family="Helvetica,Arial,sans-serif">
<circle cx="150" cy="130" r="32" fill="#F5F7FC"/><text x="150" y="138" text-anchor="middle" fill="#182046" font-size="20" font-weight="700">P</text>
<circle cx="360" cy="130" r="32" fill="#F5F7FC"/><text x="360" y="138" text-anchor="middle" fill="#182046" font-size="20" font-weight="700">Q</text>
<circle cx="570" cy="130" r="32" fill="#F5F7FC"/><text x="570" y="138" text-anchor="middle" fill="#182046" font-size="20" font-weight="700">R</text>
<text x="150" y="182" text-anchor="middle" fill="#8892b0" font-size="11">事實 fact</text>
<text x="570" y="182" text-anchor="middle" fill="#8892b0" font-size="11">查詢 query</text>
<text x="255" y="139" text-anchor="middle" fill="#C8D0E8" font-size="12">P⇒Q</text>
<text x="465" y="139" text-anchor="middle" fill="#C8D0E8" font-size="12">Q⇒R</text>
<line x1="188" y1="100" x2="322" y2="100" stroke="#34C759" stroke-width="3" marker-end="url(#chF109)"/>
<line x1="398" y1="100" x2="532" y2="100" stroke="#34C759" stroke-width="3" marker-end="url(#chF109)"/>
<text x="360" y="60" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">前向 forward：資料驅動（P → Q → R）</text>
<line x1="532" y1="165" x2="398" y2="165" stroke="#F2C14E" stroke-width="3" marker-end="url(#chB109)"/>
<line x1="322" y1="165" x2="188" y2="165" stroke="#F2C14E" stroke-width="3" marker-end="url(#chB109)"/>
<text x="360" y="214" text-anchor="middle" fill="#F2C14E" font-size="12" font-weight="700">後向 backward：目標驅動（R → Q → P，Prolog）</text>
</g>
</svg>
<figcaption>↑ <strong>鏈結兩向</strong>：同一條 `P⇒Q⇒R` 定句鏈，<strong style="color:#1a7e38">前向</strong>從事實 `P` 資料驅動、一路觸發規則推到 `R`；<strong style="color:#b8860b">後向</strong>從目標 `R` 目標驅動、回推到需要 `P`，碰到事實即達成（這正是 Prolog／邏輯程式的執行模型）。兩向都線性。<span class="en">Two directions on the same definite-clause chain P⇒Q⇒R: **forward** is data-driven — from fact P, fire rules rightward to R; **backward** is goal-driven — from goal R, regress leftward to the needed P, satisfied at the fact (exactly Prolog's execution model). Both run in linear time. Author's worked example from R&N §7.6.</span></figcaption>
</figure>

::: en
**One KB, five engines.** Shared setup (propositional, symbols P, Q, R): fact `P`; rules `P⇒Q`, `Q⇒R`; query `R` — does `KB ⊨ R`? CNF clauses: `{P} {¬P,Q} {¬Q,R}`, plus `{¬R}` to test entailment. **(1) TT-ENTAILS?** — of the 2³=8 models, only P=Q=R=T makes KB true, and there R=T → KB⊨R (clean, but O(2ⁿ)). **(2) DPLL** on `{P}{¬P,Q}{¬Q,R}{¬R}` — unit-propagate P=T ⟹ Q=T ⟹ R=T, but `{¬R}` forces R=F → conflict → UNSAT → KB⊨R (zero branching; DPLL degenerates to linear propagation on definite clauses). **(3) WalkSAT** — only *finds* satisfying assignments, never declares UNSAT; it can reach P=Q=R=T for a satisfiable KB, but proving entailment needs `KB∧¬R` *unsatisfiable*, which WalkSAT can only keep failing on (incomplete) — use DPLL/resolution instead. **(4) resolution** — `{P}+{¬P,Q}→{Q}`, `{Q}+{¬Q,R}→{R}`, `{R}+{¬R}→∅` (empty clause) → `KB∧¬R` unsatisfiable → KB⊨R ∎. **(5) chaining** (all definite here) — forward: from P fire P⇒Q→Q, Q⇒R→R → KB⊨R (data-driven); backward: goal R ← needs Q ← needs P ← fact ✓ → KB⊨R (goal-driven, Prolog); both linear on the same P→Q→R chain.
:::

::: src
出處 Source：作者原創演練，以單一最小 KB（P；P⇒Q；Q⇒R；查詢 R）依 AIMA 3rd ed. §7.4–7.7 概念逐法推導；演算法性質（健全／完備／複雜度）為 R&N 結論。Author's own worked example on one minimal KB, derived step-by-step from R&N §7.4–7.7; algorithm properties are R&N's results.
:::

## 為什麼重要 · Why it matters

Ch7 是「搜尋線」轉進「知識／推理線」的門檻：Ch3–5 把狀態當原子黑箱、Ch6（CSP）把狀態拆成〈變數＋值域＋約束〉，Ch7 更進一步——用**邏輯句子**表示知識，推論變成一顆**領域無關**的引擎。它也是 Ch8（一階邏輯）、Ch9（一階推論）、知識表示的直接前奏。

**選推論法（PREP 論述結構）**

> **Point（論點）**：拿到一個推理任務，先別急著寫演算法，先問「我的知識能不能寫成宣告式 KB？若能，它是什麼**子句形狀**？」——形狀決定工具。
>
> **Reason（理由）**：因為推論的代價幾乎只由 KB 的**句法形狀**決定：全是**定句**時，前向/後向鏈結是**線性**的；退到一般 CNF 就只能靠 **resolution**（指數最壞但反駁完備）或 **DPLL/WalkSAT**（把蘊涵問題轉成 SAT）。形狀對了，你用線性工具；形狀一般，你付指數代價。
>
> **Example（例證）**：診斷/專家系統規則（`A∧B⇒C` 全是定句）→ **前向鏈結**（資料驅動觸發）或 **後向鏈結**（像 Prolog 從目標回推）；電路/驗證/一般邏輯蘊涵且要**保證完備** → **resolution 反證**（證 ¬β 矛盾）；排程/著色/SAT 編碼、只要「存不存在一個滿足世界」→ **DPLL**（要完備）或 **WalkSAT**（規模大、容忍不完備、求快）。
>
> **Point（結論）**：把「用哪個推論演算法」換成「**我的 KB 是什麼子句形狀**」，工具就自己浮出來：定句→線性鏈結；一般 CNF→resolution／DPLL。

**白話版：萌蝦家族怎麼選工具（PREP 一圖）· pick the tool, crayfish-style**——PREP 的精神就一句：**先問 KB 是什麼形狀，工具自己浮出來**。三種日常任務對三隻蝦：

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 346" width="100%" role="img" aria-label="萌蝦家族選工具流程圖：任務→KB子句形狀→選到的工具。IKARI 當醫生用診斷規則(發燒∧咳嗽⇒感冒)全是定句→前向後向鏈結(線性)。Manten 當稽核要檢查家規有無矛盾且要保證完備→一般CNF→resolution反證(指數但反駁完備)。5A10 當排班長排值日表是SAT編碼→CNF只問有無解→DPLL(完備)或WalkSAT(快但不完備)。">
<rect x="0" y="0" width="720" height="346" rx="16" fill="#0F1535"/>
<defs><marker id="pp109" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#8892b0"/></marker></defs>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">萌蝦家族選工具：先問 KB 形狀，工具自己浮出來</text>
<g font-family="Helvetica,Arial,sans-serif" font-weight="700" fill="#8892b0" font-size="12" text-anchor="middle">
<text x="142" y="60">任務（誰做什麼）</text>
<text x="356" y="60">KB 子句形狀</text>
<text x="574" y="60">選到的工具</text>
</g>
<g font-family="Helvetica,Arial,sans-serif">
<rect x="16" y="90" width="252" height="56" rx="10" fill="#F5F7FC"/>
<image href="../assets/acro-ikari.png" x="22" y="92" width="46" height="52"/>
<text x="78" y="112" fill="#182046" font-size="12" font-weight="700">IKARI 當醫生</text>
<text x="78" y="132" fill="#1c2538" font-size="11">規則「發燒∧咳嗽⇒感冒」</text>
<rect x="288" y="95" width="136" height="46" rx="9" fill="#DDF4E3" stroke="#34C759" stroke-width="2"/>
<text x="356" y="123" text-anchor="middle" fill="#182046" font-size="13" font-weight="700">全是定句</text>
<rect x="444" y="90" width="260" height="56" rx="10" fill="#F5F7FC"/>
<rect x="444" y="90" width="260" height="24" rx="10" fill="#34C759"/>
<text x="574" y="107" text-anchor="middle" fill="#0F2E18" font-size="12" font-weight="700">前向／後向鏈結</text>
<text x="574" y="134" text-anchor="middle" fill="#1a7e38" font-size="12" font-weight="700">線性 ✓（最便宜）</text>
<rect x="16" y="162" width="252" height="56" rx="10" fill="#F5F7FC"/>
<image href="../assets/acro-manten.png" x="22" y="164" width="46" height="52"/>
<text x="78" y="184" fill="#182046" font-size="12" font-weight="700">Manten 當稽核</text>
<text x="78" y="204" fill="#1c2538" font-size="11">家規有無矛盾？要保證完備</text>
<rect x="288" y="167" width="136" height="46" rx="9" fill="#F5F7FC" stroke="#182046" stroke-width="2"/>
<text x="356" y="195" text-anchor="middle" fill="#182046" font-size="13" font-weight="700">一般 CNF</text>
<rect x="444" y="162" width="260" height="56" rx="10" fill="#F5F7FC"/>
<rect x="444" y="162" width="260" height="24" rx="10" fill="#182046"/>
<text x="574" y="179" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">resolution 反證</text>
<text x="574" y="206" text-anchor="middle" fill="#182046" font-size="12" font-weight="700">指數最壞·反駁完備</text>
<rect x="16" y="234" width="252" height="56" rx="10" fill="#F5F7FC"/>
<image href="../assets/acro-5a10.png" x="22" y="236" width="46" height="52"/>
<text x="78" y="256" fill="#182046" font-size="12" font-weight="700">5A10 當排班長</text>
<text x="78" y="276" fill="#1c2538" font-size="11">排值日表／座位（SAT 編碼）</text>
<rect x="288" y="239" width="136" height="46" rx="9" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="356" y="261" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">CNF</text>
<text x="356" y="277" text-anchor="middle" fill="#C8D0E8" font-size="10">只問有無解</text>
<rect x="444" y="234" width="260" height="56" rx="10" fill="#F5F7FC"/>
<rect x="444" y="234" width="260" height="24" rx="10" fill="#F2C14E"/>
<text x="574" y="251" text-anchor="middle" fill="#182046" font-size="12" font-weight="700">DPLL／WalkSAT</text>
<text x="574" y="278" text-anchor="middle" fill="#182046" font-size="11" font-weight="700">DPLL 完備·WalkSAT 快但不完備</text>
<g stroke="#8892b0" stroke-width="2.5">
<line x1="270" y1="118" x2="286" y2="118" marker-end="url(#pp109)"/>
<line x1="426" y1="118" x2="442" y2="118" marker-end="url(#pp109)"/>
<line x1="270" y1="190" x2="286" y2="190" marker-end="url(#pp109)"/>
<line x1="426" y1="190" x2="442" y2="190" marker-end="url(#pp109)"/>
<line x1="270" y1="262" x2="286" y2="262" marker-end="url(#pp109)"/>
<line x1="426" y1="262" x2="442" y2="262" marker-end="url(#pp109)"/>
</g>
<rect x="16" y="302" width="688" height="34" rx="9" fill="#101838" stroke="#2A335E" stroke-width="1.5"/>
<text x="30" y="323" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">圖例 legend：<tspan fill="#34C759">綠＝定句·線性（最便宜）</tspan>　｜　<tspan fill="#F5F7FC">navy＝一般 CNF·resolution</tspan>　｜　<tspan fill="#F2C14E">黃＝SAT·DPLL/WalkSAT（快但不完備）</tspan></text>
</g>
</svg>
<figcaption>↑ <strong>PREP 一圖</strong>：同一條規則——<strong>先問「KB 是什麼子句形狀」，工具就自己浮出來</strong>。<strong>IKARI 診斷</strong>（規則全是定句）→ <strong style="color:#1a7e38">鏈結（線性）</strong>；<strong>Manten 稽核</strong>（一般 CNF、要保證完備）→ <strong>resolution 反證</strong>；<strong>5A10 排班</strong>（SAT、只問有無解）→ <strong style="color:#b8860b">DPLL／WalkSAT</strong>。形狀對了用便宜的線性工具，形狀一般就得付指數代價。<span class="en">PREP in one figure: ask "what clause shape is the KB?" and the tool surfaces. IKARI diagnosing (all definite clauses) → chaining (linear); Manten auditing (general CNF, needs guaranteed completeness) → resolution refutation; 5A10 scheduling (SAT, just "does a solution exist?") → DPLL / WalkSAT. Right shape → cheap linear tool; general shape → pay the exponential price. Author's mascot rendering of the PREP argument, R&N §7.5–7.7.</span></figcaption>
</figure>

| 任務類型（PREP 例證） | KB 子句形狀 | 選到的工具 | 代價 |
|---|---|---|---|
| 診斷／專家系統（`發燒∧咳嗽⇒感冒`，全定句） | 定句 Horn | <span class="tag-pass">前向／後向鏈結</span> | 線性 ✓ |
| 電路／驗證／一般蘊涵且要**保證完備** | 一般 CNF | resolution 反證 | 指數最壞·反駁完備 |
| 排程／著色／SAT（只問有無滿足解） | CNF | <span class="tag-warn">DPLL／WalkSAT</span> | DPLL 完備·WalkSAT 快但不完備 |

::: en
**Pick the tool, crayfish-style (PREP, plain version).** One rule: ask *what clause shape is the KB*, and the tool surfaces. **IKARI the doctor** — diagnostic rules like `fever∧cough⇒flu` are all definite clauses → forward/backward **chaining** (linear). **Manten the auditor** — checking whether the house rules contradict, needing guaranteed completeness → general CNF → **resolution** refutation (exponential worst case but refutation-complete). **5A10 the scheduler** — a duty roster / seating is a SAT encoding, just "does a satisfying world exist?" → **DPLL** (complete) or **WalkSAT** (fast, tolerates incompleteness). Right shape → the cheap linear tool; general shape → pay the exponential price. Replace "which algorithm?" with "what clause shape is my KB?"
:::

::: src
出處 Source：作者將 AIMA §7.5–7.7 的 PREP 選型論述改寫為萌蝦家族生活化流程圖與對照表；角色為教學擬人，演算法性質（線性／指數／完備性）為 R&N 結論。Author's mascot rendering of the PREP selection argument from R&N §7.5–7.7; personification is pedagogical, the complexity/completeness facts are R&N's.
:::

> **一個我想特別接起來的橋：soundness 就是 faithfulness 的祖先。** 知識型代理的鐵律是**只回答 KB 蘊涵的結論（sound＝不說謊）**；大型語言模型的預設卻是**取樣出「看起來合理」的下一個 token**——它沒有 soundness 這條閘。所以 RAG 的忠實度（faithfulness：答案必須被檢索到的證據所支持）本質上就是**把 Ch7 的 soundness 要求，搬到生成式模型上**：別讓模型「說出沒被 KB／證據蘊涵的話」。Ch7 用邏輯把這條閘做成**可證明的**（sound+complete）；RAG 時代我們退而用檢索＋驗證去近似它。這條「蘊涵 vs 取樣」「sound vs plausible」的對照，是我把經典 AI 接回自己 trustworthy 研究的主軸。

::: en
Ch7 is the threshold from the *search* line into the *knowledge/reasoning* line: Ch3–5 treat a state as an atomic black box, Ch6 (CSP) factors it into ⟨variables, domains, constraints⟩, and Ch7 goes further — knowledge as **logical sentences**, reasoning as a **domain-independent** engine; it is the direct prelude to first-order logic (Ch8–9) and knowledge representation. **P-R-E-P:** **Point** — before writing an algorithm, ask "can my knowledge be a declarative KB, and what *clause shape* is it?"; shape picks the tool. **Reason** — inference cost is governed almost entirely by the KB's *syntactic shape*: all **definite clauses** → forward/backward chaining is **linear**; general CNF → resolution (exponential worst case but refutation-complete) or DPLL/WalkSAT (recast entailment as SAT). **Example** — diagnostic/expert-system rules (`A∧B⇒C`, all definite) → forward chaining (data-driven) or backward chaining (Prolog-style goal regression); circuit/verification/general entailment needing **guaranteed completeness** → resolution refutation (show ¬β contradicts); scheduling/colouring/SAT encodings needing just "does a satisfying world exist?" → DPLL (complete) or WalkSAT (large, incomplete, fast). **Point** — replace "which inference algorithm?" with "what clause shape is my KB?" and the tool surfaces. **A bridge I want to draw: soundness is the ancestor of faithfulness.** A logical agent's iron rule is to assert *only entailed* conclusions (sound = never lies); an LLM by default *samples a plausible next token* with no soundness gate. RAG faithfulness (answers must be supported by retrieved evidence) is essentially **Ch7's soundness requirement transplanted onto generative models**: don't let the model say what isn't entailed by the KB/evidence. Ch7 makes that gate *provable* (sound+complete) with logic; in the RAG era we approximate it with retrieval + verification. This "entailment vs sampling / sound vs plausible" contrast is my axis for wiring classical AI back into my own trustworthy-AI work.
:::

::: src
出處 Source：AIMA 3rd ed. §7.5–7.7 及作者觀點整合（「KB 子句形狀」選型軸、「soundness＝faithfulness 祖先」的對照為作者原創論述，非 R&N 原文）。Author's synthesis based on R&N §7.5–7.7; the "soundness = ancestor of faithfulness" bridge is the author's original framing, not from R&N.
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

**jsurrea AIMA Visualizations — Logical Agents**（MIT）用七個互動模組覆蓋 §7.1–7.7，正好把上面「宣告式 KB → 蘊涵/推導對齊 → 兩路工具」的論述走一遍：

| § | 模組 | 核心互動 | 學習點 |
|---|---|---|---|
| 7.1 | **KB-Agent** | 逐步播放 感知→TELL→ASK→動作；切「第 3 步有無微風」看決策分叉 | 宣告式 KB 如何累積事實、驅動動作 |
| 7.2 | **Wumpus World** | 看代理在 4×4 格用命題 KB 推斷安全格、定位 Wumpus、找金子 | 知識庫推論在經典測試床上運作 |
| 7.3–4 | **Logic & Entailment（TT-ENTAILS）** | 切三例（Modus Ponens／反例／恆真式），逐列掃真值表 | 蘊涵＝「每個 KB 為真的列 α 也真」 |
| 7.4 | **Truth Table** | 枚舉 2ⁿ 列判定 (P⇒Q)∧(Q⇒R)⇒(P⇒R) 恆真 | 枚舉真值世界的 O(2ⁿ) 本質 |
| 7.5 | **PL-Resolution** | 看成對子句解消到空子句（已證明）或加不出新子句（否證） | 反證法：證 KB∧¬α 不可滿足 |
| 7.6 | **DPLL** | 看單元傳播、純符號、回溯逐步解 SAT | 現代 SAT solver 的骨架 |
| 7.6–7 | **WalkSAT** | 調雜訊 p，看每步貪婪/隨機翻轉與滿足子句比例 | 區域搜尋：快但不完備 |

::: en
The jsurrea Logical Agents module (MIT) covers §7.1–7.7 with seven panels that walk the whole arc above (declarative KB → aligning entailment/derivation → two toolchains): **KB-Agent** (step percept→TELL→ASK→action; toggle "breeze on step 3" to see the decision fork), **Wumpus World** (infer safe cells, locate the Wumpus and find the gold with a propositional KB), **Logic & Entailment / TT-ENTAILS** (switch Modus Ponens / counter-example / tautology and scan the truth table row by row — entailment = "α true in every KB-true row"), **Truth Table** (enumerate 2ⁿ rows to show (P⇒Q)∧(Q⇒R)⇒(P⇒R) is valid — the O(2ⁿ) nature of enumerating truth-worlds), **PL-Resolution** (resolve clause pairs to the empty clause = proved, or no new clauses = disproved — refutation: show KB∧¬α unsatisfiable), **DPLL** (unit propagation, pure symbol, backtracking — the skeleton of modern SAT solvers), and **WalkSAT** (tune noise p and watch greedy/random flips and the satisfied-clause ratio — local search, fast but incomplete).
:::

::: src
出處 Source：jsurrea, *AIMA Visualizations*, Logical Agents，開源 MIT，`github.com/jsurrea/aima-visualizations`（2026-12-09 閱覽），作者觀點重述。jsurrea 以 4th ed. 編號為第 7 章（Logical Agents），與本站依 AIMA 3rd ed. 的第 7 章同內容。Open-source MIT; author's paraphrase. Ch7 (Logical Agents) is the same content across 3rd/4th-ed numbering.
:::

**動畫互動 · Live Interactive**——下面直接嵌入 Ch07 互動頁，可當場操作（§7.1–7.7）；右上角「中」鈕可切換中英：

<figure class="lesson-hero" style="margin-top:14px">
<iframe src="/acrobuster-lessons/aima-viz/chapter-07/" title="AIMA Ch07 互動視覺化 (jsurrea, MIT)" loading="lazy" style="width:100%;height:820px;border:3px solid #182046;border-radius:14px;background:#0A0A0F" allowfullscreen></iframe>
<figcaption>↑ 現場操作：跑 KB-Agent 的 TELL/ASK 迴圈、在 Wumpus 世界用 KB 推安全格、逐列掃 TT-ENTAILS 真值表、看 PL-Resolution 解消到空子句、跟 DPLL 的單元傳播與回溯、調 WalkSAT 的雜訊 p。載不出就<a href="/acrobuster-lessons/aima-viz/chapter-07/" target="_blank" rel="noopener">另開新視窗</a>（<a href="/acrobuster-lessons/aima-viz/chapter-07-zh/" target="_blank" rel="noopener">中文版</a>）。此動畫由 <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a>（MIT）建置後內嵌於本站，中文介面為本站依原始碼重建、非 overlay，非本站作者原創演算法。<span class="en">Interact live: run the KB-Agent TELL/ASK loop, infer safe cells with a KB in the Wumpus world, scan the TT-ENTAILS truth table row by row, watch PL-Resolution reach the empty clause, follow DPLL's unit propagation and backtracking, and tune WalkSAT's noise p. If it doesn't load, <a href="/acrobuster-lessons/aima-viz/chapter-07/" target="_blank" rel="noopener">open in a new tab</a> (<a href="/acrobuster-lessons/aima-viz/chapter-07-zh/" target="_blank" rel="noopener">Chinese</a>). Built from <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a> (MIT), self-hosted; the Chinese UI is a source-level rebuild (not an overlay). Not this author's original algorithm work.</span></figcaption>
</figure>

## 練習題與解答 · Exercises & Answers

題目取自開源題庫 **aimacode/aima-exercises（MIT）** Ch7。**出處分級**：練習 7.6 / 7.12 / 7.3 題庫均有官方作者解 authorsanswer，本卡解已逐一比對、與官方一致（7.6 聚焦官方 (c)(e) 兩小題）；練習 7.28 題庫僅有社群解（無官方），本卡解為作者依 AIMA §7.4–7.7 概念推導。白話家規例、流程圖與萌蝦分工皆為作者原創教學。

**練習 7.6 — 證明：(3) α⊨β ⟺ (α⇒β) 為有效；(5) α⊨β ⟺ (α∧¬β) 不可滿足。** 〔✅ 官方作者解 authorsanswer，已比對一致〕

> 這兩條是「蘊涵」能被演算法處理的**全部理由**，值得親手推一次。<br>
> **(3) α⊨β ⟺ (α⇒β) valid。** 定義：α⊨β ＝「每個讓 α 真的模型也讓 β 真」。<br>
> （⟹）設 α⊨β。任取模型 m：若 m⊨α 則 m⊨β，故 m⊨(α⇒β)；若 m⊭α 則 α⇒β 因前件假而為真。故**所有** m 都讓 α⇒β 真＝valid。<br>
> （⟸）設 α⇒β valid。任取 m⊨α：因 α⇒β 在 m 為真且前件 α 真，必然後件 β 真。故 α⊨β。∎<br>
> **(5) α⊨β ⟺ (α∧¬β) unsatisfiable。** 由 (3)，α⊨β ⟺ (α⇒β) valid ⟺ ¬(α⇒β) unsatisfiable。而 ¬(α⇒β) ≡ ¬(¬α∨β) ≡ (α∧¬β)。故 α⊨β ⟺ (α∧¬β) 不可滿足。∎<br>
> 教學點：**(5) 就是 resolution／DPLL 能證蘊涵的理論基礎**——要證 α⊨β，不必檢查「所有模型」，只要證明 (α∧¬β) 連**一個**滿足模型都沒有（反證法）。「證 β」被轉成「證 ¬β 會矛盾」。

**白話版：一個「蘊涵」，三種問法（萌蝦家族版）· one entailment, three ways to ask**——同一個問題「α 能不能保證 β」，練習 7.6 告訴你可以**換成三種等價的問法**，而第三種最便宜。拿家規當例子：α＝「冰箱有菜」、β＝「今晚開得成飯」。

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 312" width="100%" role="img" aria-label="蘊涵三種等價問法階梯：第一列 α⊨β 蘊涵本身,白話『凡有菜真的世界開飯都真』,代價是枚舉所有世界很貴。等價(3)往下。第二列 (α⇒β) valid 恆真,白話『把凡則承諾縮成一句話,它在每個世界都真』。等價(5)往下。第三列 (α∧¬β) unsatisfiable 不可滿足,白話『有菜卻開不成飯這種世界根本不存在』,用反證法最便宜,是 resolution 與 DPLL 的地基。左側 Manten 小龍蝦代言反證法。">
<rect x="0" y="0" width="720" height="312" rx="16" fill="#0F1535"/>
<defs><marker id="eq76" markerWidth="10" markerHeight="10" refX="5" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#8892b0"/></marker></defs>
<text x="392" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">同一個「α 保證 β」，三種等價問法——越往下越便宜</text>
<image href="../assets/acro-manten.png" x="14" y="150" width="62" height="70"/>
<text x="45" y="232" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">反證＝</text>
<text x="45" y="245" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">Manten最愛</text>
<g font-family="Helvetica,Arial,sans-serif">
<rect x="92" y="50" width="612" height="56" rx="11" fill="#F5F7FC"/>
<rect x="100" y="58" width="150" height="40" rx="8" fill="#182046"/>
<text x="175" y="76" text-anchor="middle" fill="#F5F7FC" font-size="15" font-weight="700">α ⊨ β</text>
<text x="175" y="93" text-anchor="middle" fill="#C8D0E8" font-size="10">蘊涵本身</text>
<text x="262" y="83" fill="#1c2538" font-size="12.5">凡「有菜」真的世界，「開飯」都真</text>
<rect x="566" y="62" width="130" height="32" rx="8" fill="#2A335E"/>
<text x="631" y="82" text-anchor="middle" fill="#C8D0E8" font-size="11" font-weight="700">枚舉所有世界·貴</text>
<rect x="92" y="128" width="612" height="56" rx="11" fill="#F5F7FC"/>
<rect x="100" y="136" width="150" height="40" rx="8" fill="#DDF4E3" stroke="#34C759" stroke-width="2"/>
<text x="175" y="154" text-anchor="middle" fill="#182046" font-size="14" font-weight="700">(α⇒β) valid</text>
<text x="175" y="171" text-anchor="middle" fill="#1a7e38" font-size="10">(3) 恆真</text>
<text x="262" y="161" fill="#1c2538" font-size="12.5">把「凡…則…」縮成一句話，它在每個世界都真</text>
<rect x="566" y="140" width="130" height="32" rx="8" fill="#34C759"/>
<text x="631" y="160" text-anchor="middle" fill="#0F2E18" font-size="11" font-weight="700">檢查是否恆真</text>
<rect x="92" y="206" width="612" height="56" rx="11" fill="#F5F7FC"/>
<rect x="100" y="214" width="150" height="40" rx="8" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="175" y="232" text-anchor="middle" fill="#F5F7FC" font-size="13" font-weight="700">(α∧¬β) unsat</text>
<text x="175" y="249" text-anchor="middle" fill="#F2C14E" font-size="10">(5) 反證</text>
<text x="262" y="239" fill="#1c2538" font-size="12.5">「有菜卻開不成飯」的世界根本不存在</text>
<rect x="566" y="218" width="130" height="32" rx="8" fill="#F2C14E"/>
<text x="631" y="238" text-anchor="middle" fill="#182046" font-size="11" font-weight="700">反證·最便宜</text>
<g stroke="#8892b0" stroke-width="2.5">
<line x1="398" y1="107" x2="398" y2="127" marker-end="url(#eq76)"/>
<line x1="398" y1="185" x2="398" y2="205" marker-end="url(#eq76)"/>
</g>
<text x="420" y="122" fill="#34C759" font-size="12" font-weight="700">⟺ (3)</text>
<text x="420" y="200" fill="#F2C14E" font-size="12" font-weight="700">⟺ (5)</text>
<rect x="92" y="276" width="612" height="26" rx="8" fill="#101838" stroke="#2A335E" stroke-width="1.5"/>
<text x="106" y="293" fill="#8892b0" font-size="11">圖例 legend：<tspan fill="#2A335E" stroke="#8892b0">■</tspan> 枚舉=貴　｜　<tspan fill="#34C759">綠＝(3) 變恆真</tspan>　｜　<tspan fill="#F2C14E">黃＝(5) 變矛盾·resolution/DPLL 的地基</tspan></text>
</g>
</svg>
<figcaption>↑ <strong>一個蘊涵，三種等價問法</strong>：要證「有菜就保證開得成飯」(α⊨β)，笨辦法是<strong>翻遍所有可能世界</strong>逐一檢查（貴）。練習 7.6 給你兩個等價轉換：<strong style="color:#1a7e38">(3)</strong> 把它變成「<strong>(α⇒β) 這句話恆真</strong>」；<strong style="color:#b8860b">(5)</strong> 再把它變成「<strong>(α∧¬β) 不可滿足</strong>」＝「『有菜卻開不成飯』這種世界連一個都湊不出來」。第三種最好用——這就是 <strong>Manten 的反證法</strong>：假設反例成立，推出矛盾，反例就被否決。<strong>resolution／DPLL 證蘊涵，用的正是第三種問法。</strong><span class="en">One entailment, three equivalent questions: to prove "ingredients guarantee dinner" (α⊨β), the naive way enumerates *every* possible world (expensive). Exercise 7.6 gives two equivalences: <strong>(3)</strong> turn it into "(α⇒β) is valid (true in every world)"; <strong>(5)</strong> turn that into "(α∧¬β) is unsatisfiable" = "a world where ingredients exist but dinner fails can't be built at all." The third is the workhorse — Manten's proof by contradiction: assume a counterexample, derive a contradiction, the counterexample is rejected. resolution / DPLL prove entailment using exactly this third framing. Author's mascot rendering of R&N Exercise 7.6.</span></figcaption>
</figure>

| 問法 | 符號 | 白話（家規版） | 怎麼查 · 代價 |
|---|---|---|---|
| 蘊涵本身 | `α ⊨ β` | 凡「有菜」真的世界，「開飯」都真 | 枚舉所有模型 · 貴 O(2ⁿ) |
| (3) 變恆真 | `(α⇒β)` valid | 把「凡…則…」縮成一句恆真的話 | <span class="tag-pass">檢查是否恆真</span> |
| (5) 變矛盾 | `(α∧¬β)` unsat | 「α 真但 β 假」的世界根本不存在 | <span class="tag-warn">反證法</span>：假設反例→推矛盾（resolution／DPLL 的地基） |

::: en
**Plain version: one entailment, three ways to ask (crayfish family).** The same question "does α guarantee β?" can be rephrased three equivalent ways, and the third is cheapest. House-rule example: α = "fridge has ingredients," β = "dinner happens tonight." **(3)** α⊨β ⟺ (α⇒β) is *valid* — fold "if α then β" into a single sentence that holds in every world. **(5)** α⊨β ⟺ (α∧¬β) is *unsatisfiable* — a world where "ingredients exist but dinner fails" simply cannot be built. The payoff: to prove β you don't enumerate all worlds, you show its negation contradicts (proof by contradiction) — the theoretical floor under resolution and DPLL.
:::

::: src
出處 Source：證明依 AIMA Exercise 7.6（aimacode/aima-exercises, MIT）；白話家規例證、三問法階梯圖與 Manten 反證代言為作者原創教學改寫，概念依 R&N §7.4–7.5。Proof per aima-exercises 7.6 (MIT); the plain-language house-rule example, three-framing ladder figure and Manten reductio personification are the author's pedagogical rendering, concepts per R&N §7.4–7.5.
:::

**為什麼 (P⇒Q)∧(Q⇒R) ⇒ (P⇒R) 恆真？· the hypothetical syllogism, proved by trying to break it**——這正是上面 AIMA-viz「Truth Table」面板在判的恆真式，也就是晚餐鏈 P⇒Q、Q⇒R 的骨幹。不必列滿 8 列真值表，用「**整句何時為假**」反推一次就看穿：

> **鐵律**：`A⇒B` 只有一種情況為假——**前真後假**（T⇒F＝F）；其餘三種（T⇒T／F⇒T／F⇒F）全為真。前件一旦為假，承諾自動成立（空真 vacuously true）。這條要常常回去套。
>
> **反證（想讓整句＝F，看辦不辦得到）**：<br>
> 1. 整句最外層是「**前提 ⇒ 結論**」，前提＝`(P⇒Q)∧(Q⇒R)`、結論＝`P⇒R`。要它為假，唯一路徑＝**前提全真 ∧ 結論假**。<br>
> 2. 先逼**結論** `P⇒R＝F`：套鐵律 → 只能 **P＝T、R＝F**（這兩個值被釘死）。<br>
> 3. P、R 已定，只剩 Q。代回**前提**兩條：<br>
> &nbsp;&nbsp;• Q＝F → `P⇒Q＝T⇒F＝F` → 前提是 AND，一條假則整個前提垮。<br>
> &nbsp;&nbsp;• Q＝T → `Q⇒R＝T⇒F＝F`（R 已釘成 F）→ 前提一樣垮。<br>
> 4. 兩種 Q 都讓**前提（＝最外層 ⇒ 的前件）＝F**；再套鐵律 `F⇒任何＝T` → 整句被逼回 **T**。<br>
> **結論**：怎麼試都做不出「整句為假」——逼出的結論假反過來一定害前提自己垮。**找不到任何 (P,Q,R) 使其為假 → 它恆真（tautology）→ 這個推論有效**。這條就是**假言三段論／蘊涵的遞移性**，也解釋了晚餐鏈為何能「有菜一路傳到開飯」：兩個承諾 P⇒Q、Q⇒R 一旦都成立，就不可能出現「P 成立卻 R 不成立」的破口——那個破口正好會戳破其中一個承諾。

<figure class="lesson-hero" style="margin:16px 0">
<svg viewBox="0 0 720 500" width="100%" role="img" aria-label="真值推演圖：證 (P⇒Q)∧(Q⇒R)⇒(P⇒R) 恆真的反證過程。鐵律：A⇒B 只有前真後假 T⇒F 才為假，前件為假則整句真（空真）。步驟1：要整句（前提⇒結論）為假，需前提全真且結論假。步驟2：逼結論 P⇒R 為假，只能 P=T、R=F。步驟3 兩分支：Q=F 使 P⇒Q=T⇒F=F，Q=T 使 Q⇒R=T⇒F=F，兩者都讓前提（AND）垮。步驟4：前提即前件為假，F⇒任何=T，整句被逼回真。結論：找不到任何賦值使其為假，故恆真、推論有效，即假言三段論／蘊涵遞移。">
<rect x="0" y="0" width="720" height="500" rx="16" fill="#0F1535"/>
<defs><marker id="ts109" markerWidth="11" markerHeight="11" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#8892b0"/></marker></defs>
<g font-family="Helvetica,Arial,sans-serif">
<text x="360" y="30" text-anchor="middle" fill="#F5F7FC" font-size="17" font-weight="700">真值推演：為什麼 (P⇒Q)∧(Q⇒R) ⇒ (P⇒R) 恆真？</text>
<text x="360" y="51" text-anchor="middle" fill="#8892b0" font-size="12">反證法——想讓整句為假卻處處撞牆（＝假言三段論／蘊涵的遞移）</text>
<rect x="24" y="66" width="672" height="36" rx="9" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="360" y="83" text-anchor="middle" fill="#F2C14E" font-size="12" font-weight="700">鐵律　A⇒B 只有「前真後假」T⇒F＝F 才為假</text>
<text x="360" y="97" text-anchor="middle" fill="#C8D0E8" font-size="11">其餘 T⇒T／F⇒T／F⇒F 全真；前件一旦為假，整句自動真（空真）</text>
<rect x="24" y="114" width="672" height="46" rx="10" fill="#F5F7FC"/>
<text x="42" y="135" fill="#182046" font-size="13" font-weight="700">① 要整句為假</text>
<text x="360" y="135" text-anchor="middle" fill="#1c2538" font-size="12">整句＝（前提）⇒（結論）；要它假 → 唯一路徑</text>
<text x="360" y="153" text-anchor="middle" fill="#E74238" font-size="12" font-weight="700">前提全真　∧　結論假</text>
<line x1="360" y1="160" x2="360" y2="172" stroke="#8892b0" stroke-width="2.5" marker-end="url(#ts109)"/>
<rect x="24" y="174" width="672" height="46" rx="10" fill="#F5F7FC"/>
<text x="42" y="195" fill="#182046" font-size="13" font-weight="700">② 逼結論假</text>
<text x="360" y="195" text-anchor="middle" fill="#1c2538" font-size="12">P⇒R＝F，套鐵律只有一種解</text>
<text x="360" y="213" text-anchor="middle" fill="#182046" font-size="13" font-weight="700">釘死 P＝T、R＝F</text>
<line x1="360" y1="220" x2="360" y2="232" stroke="#8892b0" stroke-width="2.5"/>
<line x1="186" y1="232" x2="534" y2="232" stroke="#8892b0" stroke-width="2.5"/>
<line x1="186" y1="232" x2="186" y2="244" stroke="#8892b0" stroke-width="2.5" marker-end="url(#ts109)"/>
<line x1="534" y1="232" x2="534" y2="244" stroke="#8892b0" stroke-width="2.5" marker-end="url(#ts109)"/>
<text x="360" y="229" text-anchor="middle" fill="#C8D0E8" font-size="11" font-weight="700">③ P、R 已定，剩 Q 兩種代回前提</text>
<rect x="24" y="246" width="324" height="70" rx="10" fill="#F5F7FC"/>
<text x="186" y="267" text-anchor="middle" fill="#182046" font-size="13" font-weight="700">分支 Q＝F</text>
<text x="186" y="287" text-anchor="middle" fill="#1c2538" font-size="12">P⇒Q ＝ T⇒F ＝ F</text>
<text x="186" y="307" text-anchor="middle" fill="#E74238" font-size="12" font-weight="700">AND 一條假 → 前提垮</text>
<rect x="372" y="246" width="324" height="70" rx="10" fill="#F5F7FC"/>
<text x="534" y="267" text-anchor="middle" fill="#182046" font-size="13" font-weight="700">分支 Q＝T</text>
<text x="534" y="287" text-anchor="middle" fill="#1c2538" font-size="12">Q⇒R ＝ T⇒F ＝ F</text>
<text x="534" y="307" text-anchor="middle" fill="#E74238" font-size="12" font-weight="700">AND 一條假 → 前提垮</text>
<line x1="186" y1="316" x2="186" y2="332" stroke="#8892b0" stroke-width="2.5"/>
<line x1="534" y1="316" x2="534" y2="332" stroke="#8892b0" stroke-width="2.5"/>
<line x1="186" y1="332" x2="534" y2="332" stroke="#8892b0" stroke-width="2.5"/>
<line x1="360" y1="332" x2="360" y2="344" stroke="#8892b0" stroke-width="2.5" marker-end="url(#ts109)"/>
<rect x="24" y="346" width="672" height="46" rx="10" fill="#F5F7FC"/>
<text x="42" y="367" fill="#182046" font-size="13" font-weight="700">④ 前提垮了</text>
<text x="360" y="367" text-anchor="middle" fill="#1c2538" font-size="12">前提＝最外層 ⇒ 的前件，現在是 F</text>
<text x="360" y="385" text-anchor="middle" fill="#1a7e38" font-size="13" font-weight="700">F⇒任何＝T → 整句被逼回 T</text>
<line x1="360" y1="392" x2="360" y2="404" stroke="#8892b0" stroke-width="2.5" marker-end="url(#ts109)"/>
<rect x="24" y="406" width="672" height="52" rx="10" fill="#0F2E18" stroke="#34C759" stroke-width="2.5"/>
<text x="360" y="428" text-anchor="middle" fill="#F5F7FC" font-size="13" font-weight="700">找不到任何 (P,Q,R) 讓整句為假</text>
<text x="360" y="448" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">∴ 恆真（tautology）→ 推論有效 ∎</text>
<text x="360" y="478" text-anchor="middle" fill="#8892b0" font-size="11">逼出的「結論假」反過來一定害前提自己垮——這就是蘊涵能接力傳遞的原因</text>
</g>
</svg>
<figcaption>↑ <strong>真值推演：恆真式的反證</strong>。想把 <code>(P⇒Q)∧(Q⇒R)⇒(P⇒R)</code> 弄成假，唯一路線（<strong style="color:#c0392b">前提全真＋結論假</strong>）會逼出 P＝T、R＝F，但這反過來讓 <strong>Q 的兩種取值都害前提自己垮</strong>（T⇒F＝F），於是 <strong style="color:#1a7e38">F⇒任何＝T</strong>，整句被彈回真。無一組賦值能使其假 → <strong>恆真、推論有效</strong>，即<strong>假言三段論</strong>。<span class="en">Truth-inference by refutation: the only route to make <code>(P⇒Q)∧(Q⇒R)⇒(P⇒R)</code> false (premises all true + conclusion false) forces P=T, R=F — which in turn makes <em>both</em> values of Q collapse a premise (T⇒F=F), so F⇒anything=T bounces the whole sentence back to true. No assignment falsifies it → valid (the hypothetical syllogism). Author's worked visualisation of the R&N §7.4 / aima-viz Truth-Table tautology.</span></figcaption>
</figure>

::: en
**Why (P⇒Q)∧(Q⇒R) ⇒ (P⇒R) is valid — proved by trying to break it.** This is exactly the tautology the AIMA-viz "Truth Table" panel decides, and the backbone of the dinner chain P⇒Q, Q⇒R. No need for the full 8-row table — reason once from "when is the whole sentence false?" **Rule:** `A⇒B` is false only when **true⇒false** (T⇒F=F); the other three cases are all true, and a false antecedent makes the whole implication vacuously true. **Refutation:** (1) the sentence is (premises)⇒(conclusion); to falsify it you need *premises all true ∧ conclusion false*. (2) Forcing the conclusion `P⇒R=F` leaves only **P=T, R=F**. (3) With P, R fixed, the two cases of Q both break a premise: Q=F ⇒ `P⇒Q=T⇒F=F`; Q=T ⇒ `Q⇒R=T⇒F=F` — either way the AND-premise collapses. (4) A false premise is a false antecedent, so `F⇒anything=T` bounces the whole sentence back to **true**. Conclusion: no (P,Q,R) can falsify it → it is **valid (a tautology)** — the **hypothetical syllogism / transitivity of implication**. That is why the dinner chain carries "ingredients" all the way to "dinner": once both promises P⇒Q and Q⇒R hold, the gap "P holds but R fails" is impossible — it would itself break one of the promises.
:::

::: src
出處 Source：恆真式即 AIMA §7.4 / aima-exercises Ch7（MIT）「Truth Table」示例；以「整句何時為假」反證的逐步推演與真值推演圖為作者原創教學改寫，概念依 R&N §7.4。The tautology is the "Truth Table" example (R&N §7.4 / aima-exercises, MIT); the falsify-attempt walkthrough and the truth-inference figure are the author's pedagogical rendering, concept per R&N §7.4.
:::

**練習 7.12 — 判定下列句子是 valid／unsatisfiable／兩者皆非（Smoke, Fire, Heat, Big, Dumb）。** 〔✅ 官方作者解 authorsanswer，七題判定全對〕

🦞 **萌蝦偵探法：不列滿真值表，改「找反例」。**——判一句話屬哪一類，就當偵探問兩個問題：先找「能不能讓它為**假**」，再找「能不能讓它為**真**」。兩個答案就把它釘進三類之一。

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 404" width="100%" role="img" aria-label="效度判定流程圖（找反例法）：拿到一句話，先問能否讓整句為假。若怎麼試都無法為假＝valid 恆真（綠）。若找得到讓它為假，再問能否讓它為真：也找得到為真＝兩者皆非 neither（黃，可真可假）；怎麼試都無法為真＝unsatisfiable 恆假（紅）。快判鐵律：A⇒B 只有前真後假 T⇒F 才為假。左側 IKARI 小龍蝦當偵探舉反例。">
<rect x="0" y="0" width="720" height="404" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">效度判定＝找反例：問兩次就分完三類</text>
<defs><marker id="v712" markerWidth="11" markerHeight="11" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#8892b0"/></marker></defs>
<g font-family="Helvetica,Arial,sans-serif">
<rect x="288" y="42" width="144" height="34" rx="9" fill="#F5F7FC"/>
<text x="360" y="64" text-anchor="middle" fill="#182046" font-size="13" font-weight="700">拿到一句話</text>
<line x1="360" y1="76" x2="360" y2="98" stroke="#8892b0" stroke-width="2.5" marker-end="url(#v712)"/>
<polygon points="360,100 436,135 360,170 284,135" fill="#101838" stroke="#C8D0E8" stroke-width="2"/>
<text x="360" y="131" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">能讓整句</text>
<text x="360" y="148" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">為假嗎？</text>
<line x1="436" y1="135" x2="518" y2="135" stroke="#8892b0" stroke-width="2.5" marker-end="url(#v712)"/>
<text x="478" y="127" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">否·怎樣都真</text>
<rect x="520" y="113" width="176" height="44" rx="10" fill="#F5F7FC"/><rect x="520" y="113" width="8" height="44" rx="4" fill="#34C759"/>
<text x="612" y="132" text-anchor="middle" fill="#182046" font-size="13" font-weight="700">valid 恆真 🟢</text>
<text x="612" y="149" text-anchor="middle" fill="#1a7e38" font-size="11">怎麼試都為真</text>
<line x1="360" y1="170" x2="360" y2="212" stroke="#8892b0" stroke-width="2.5" marker-end="url(#v712)"/>
<text x="378" y="194" fill="#E74238" font-size="11" font-weight="700">是·找得到反例</text>
<polygon points="360,214 436,249 360,284 284,249" fill="#101838" stroke="#C8D0E8" stroke-width="2"/>
<text x="360" y="245" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">能讓整句</text>
<text x="360" y="262" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">為真嗎？</text>
<line x1="436" y1="249" x2="518" y2="249" stroke="#8892b0" stroke-width="2.5" marker-end="url(#v712)"/>
<text x="478" y="241" text-anchor="middle" fill="#F2C14E" font-size="11" font-weight="700">是</text>
<rect x="520" y="227" width="176" height="44" rx="10" fill="#F5F7FC"/><rect x="520" y="227" width="8" height="44" rx="4" fill="#F2C14E"/>
<text x="612" y="246" text-anchor="middle" fill="#182046" font-size="13" font-weight="700">neither 兩者皆非 🟡</text>
<text x="612" y="263" text-anchor="middle" fill="#b8860b" font-size="11">可真可假</text>
<line x1="360" y1="284" x2="360" y2="320" stroke="#8892b0" stroke-width="2.5" marker-end="url(#v712)"/>
<text x="392" y="306" fill="#E74238" font-size="11" font-weight="700">否·怎樣都假</text>
<rect x="284" y="322" width="152" height="44" rx="10" fill="#F5F7FC"/><rect x="284" y="322" width="8" height="44" rx="4" fill="#E74238"/>
<text x="364" y="341" text-anchor="middle" fill="#182046" font-size="12" font-weight="700">unsatisfiable 恆假 🔴</text>
<text x="364" y="358" text-anchor="middle" fill="#c0392b" font-size="11">怎麼試都為假</text>
<image href="../assets/acro-ikari.png" x="40" y="214" width="92" height="101"/>
<text x="86" y="332" text-anchor="middle" fill="#C8D0E8" font-size="11" font-weight="700">IKARI 偵探</text>
<text x="86" y="348" text-anchor="middle" fill="#8892b0" font-size="10">舉得出反例嗎？</text>
<rect x="24" y="378" width="672" height="20" rx="6" fill="#101838" stroke="#2A335E" stroke-width="1"/>
<text x="36" y="392" fill="#8892b0" font-size="11">快判鐵律：A⇒B 只有「前真後假 T⇒F」才假　｜　🟢valid＝否定不可滿足　🔴unsat＝否定恆真（兩者對偶）</text>
</g>
</svg>
<figcaption>↑ <strong>效度判定＝找反例</strong>：問兩次就把一句話釘進三類。<strong style="color:#1a7e38">怎麼試都無法為假</strong>→<strong>valid 恆真</strong>；<strong>找得到為假、也找得到為真</strong>→<strong style="color:#b8860b">neither 可真可假</strong>；<strong style="color:#c0392b">怎麼試都無法為真</strong>→<strong>unsatisfiable 恆假</strong>。<span class="en">Validity by refutation: two questions sort any sentence into three classes — never falsifiable → valid; falsifiable *and* satisfiable → neither; never satisfiable → unsatisfiable. Key rule: A⇒B is false only when true⇒false. Author's original decision-flow figure.</span></figcaption>
</figure>

**快判鐵律**：`A⇒B` 只有 **前真後假（T⇒F）** 才假，其餘三種都真；`α⇒α`、`Fire∨¬Fire` 一定恆真。抓住這條，七題用眼睛就判得出來：

| # | 句子 | 判定 | 快判（反例 / 恆真理由） |
|---|---|---|---|
| 1 | `Smoke ⇒ Smoke` | 🟢 valid | α⇒α 恆真 |
| 2 | `Smoke ⇒ Fire` | 🟡 兩者皆非 | S=T,F=F→假；S=F→真 |
| 3 | `(Smoke⇒Fire) ⇒ (¬Smoke⇒¬Fire)` | 🟡 兩者皆非 | 反例 S=F,F=T：`T⇒F`=假；S=T,F=T→真 |
| 4 | `Smoke ∨ Fire ∨ ¬Fire` | 🟢 valid | `Fire∨¬Fire` 恆真 |
| 5 | `((S∧H)⇒F) ⇔ ((S⇒F)∨(H⇒F))` | 🟢 valid | 兩邊都**僅在 S=H=T,F=F 為假**→恆等 |
| 6 | `(S⇒F) ⇒ ((S∧H)⇒F)` | 🟢 valid | 加強前件 monotonic（S 已夠推 F，多個 H 仍推 F） |
| 7 | `Big ∨ Dumb ∨ (Big⇒Dumb)` | 🟢 valid | Big=F→蘊涵真；Big=T→Big 真 |

> **對偶教學點**：`α` valid（恆真）⟺ `¬α` unsatisfiable（恆假）——這就是流程圖兩端互為鏡像的原因。七題**沒有一條 unsatisfiable**：要嘛恆真（1,4,5,6,7）、要嘛可真可假（2,3）。<br>
> 🦞 分工：**IKARI** 舉反例（找「為假」）、**5A10** 用鐵律鎖定只需試哪幾組、**Manten** 下最終判定。

::: en
**Ex. 7.12 — valid / unsatisfiable / neither, by refutation (crayfish detective method).** Instead of a full truth table, ask two questions: *can it be false?* then *can it be true?* Never-false → **valid**; false *and* true both reachable → **neither**; never-true → **unsatisfiable**. Key rule: `A⇒B` is false only at **true⇒false**; `α⇒α` and `Fire∨¬Fire` are tautologies. Results: (1) valid; (2) neither (S=T,F=F false; S=F true); (3) neither (counterexample S=F,F=T gives T⇒F=false; S=T,F=T true); (4) valid; (5) valid (both sides false only at S=H=T,F=F); (6) valid (monotonic antecedent strengthening); (7) valid. Dual: `α` valid ⟺ `¬α` unsatisfiable — none here is unsatisfiable. IKARI hunts counterexamples, 5A10 uses the rule to narrow which rows to test, Manten rules on the verdict.
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）Ch7 ex_12；**題庫有官方作者解 authorsanswer，本卡七題判定（valid/neither/neither/valid/valid/valid/valid）已比對、與官方逐題一致**。「找反例」流程圖與萌蝦偵探分工為作者原創教學。Question © aima-exercises (MIT); all seven verdicts match the official authorsanswer; the refutation decision-flow figure and mascot roles are the author's original pedagogy.
:::

**練習 7.3 — 寫一個線性時間的遞迴 `PL-TRUE?(s, m)`；並讓它能從「部分模型」判真。** 〔✅ 官方作者解 authorsanswer，概念一致〕

🦞 **一句話**：`PL-TRUE?` 就是**照句子的「語法樹」由葉往根算真假**——每個節點只做 O(1)、整棵樹走一遍，所以**線性**（O(句子大小)）。碰到「部分模型」（有些符號還沒賦值）時，改回傳三值 `{True, False, Unknown}` 並**短路**：能提早定案就不往下問。

**🦞 生活化：家族查「今晚能不能揪團」**　規則＝`(天氣好 ∨ 有室內場) ∧ 有人有空`。目前只查到「天氣好＝True」：
- `天氣好 ∨ 有室內場`：天氣好＝True → **∨ 一支 True 就短路 True**（省下打電話問室內場 ✅）。
- 但 `有人有空` 還沒問＝Unknown → 整句 `∧(True, Unknown)`＝**Unknown** → 還不能下結論，得再去問。
> 短路幫你**少做事**（跳過室內場），但只要還有未知的「必要條件」卡著，答案就停在 Unknown。

**三值短路規則**（Kleene 強三值；`¬` 把 True/False 對調、Unknown 不變）：

| 連接詞 | 回 **True** 當 | 回 **False** 當 | 否則 |
|---|---|---|---|
| `α∨β` | 任一支 True | 兩支皆 False | Unknown |
| `α∧β` | 兩支皆 True | 任一支 False | Unknown |
| `α⇒β` | 前件 False 或後件 True | 前真後假（T⇒F） | Unknown |

**判定演練**（部分模型 `m` 只給 `A=True`，B/其餘未知）：

| 句子 | 短路結果 | 判得出? | 為什麼 |
|---|---|---|---|
| `A∨B` | **True** | ✅ | `A=True` → 左支短路，不必看 B |
| `A∨¬A` | **True** | ✅ | 因 `A=True` **已知**才短路；**不是**因為它恆真（A 若未知則為 Unknown） |
| `A∧(B∨¬B)` | **Unknown** | ❌ | `B`=?、`¬B`=? → `B∨¬B` 兩支皆非 True → Unknown；再 `A∧Unknown`=Unknown。**逐節點短路看不穿 `B∨¬B` 恆真** |
| `A∨B`（m 全未知） | Unknown | ❌ | 無任一支確定 |
| `(A∨B)∧(¬A∨B)`（語義 ≡ B） | Unknown | ❌ | 跨子式化簡，短路看不穿 |
| `A⇔A`（恆真） | Unknown | ❌ | A 未知時不展開等值化簡 |

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 372" width="100%" role="img" aria-label="語法樹遞迴求值圖：句子 A∧(B∨¬B) 在部分模型 m={A=True} 下用三值短路由下往上算。葉 A=True（綠）；B=Unknown、¬B=Unknown（琥珀）；B∨¬B 兩支皆非 True 故回 Unknown（看不穿 B∨¬B 恆真）；根 A∧Unknown＝Unknown。結論：短路版健全（不確定就回 Unknown、不說謊）但不完備（漏掉語義上已定的恆真句）。">
<rect x="0" y="0" width="720" height="372" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">語法樹由下往上·三值短路：A ∧ (B ∨ ¬B)，m={A=True}</text>
<defs><marker id="t73" markerWidth="11" markerHeight="11" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#8892b0"/></marker></defs>
<g font-family="Helvetica,Arial,sans-serif">
<!-- root AND -->
<rect x="330" y="52" width="60" height="38" rx="9" fill="#F5F7FC"/><rect x="330" y="52" width="8" height="38" rx="4" fill="#F2C14E"/>
<text x="364" y="77" text-anchor="middle" fill="#182046" font-size="18" font-weight="700">∧</text>
<text x="470" y="68" text-anchor="middle" fill="#F2C14E" font-size="12" font-weight="700">Unknown</text>
<text x="470" y="84" text-anchor="middle" fill="#8892b0" font-size="10">True ∧ Unknown：無一支 False</text>
<!-- edges root -> A, root -> OR -->
<line x1="348" y1="90" x2="232" y2="150" stroke="#8892b0" stroke-width="2.5" marker-end="url(#t73)"/>
<line x1="372" y1="90" x2="508" y2="150" stroke="#8892b0" stroke-width="2.5" marker-end="url(#t73)"/>
<!-- A leaf -->
<rect x="188" y="152" width="60" height="38" rx="9" fill="#F5F7FC"/><rect x="188" y="152" width="8" height="38" rx="4" fill="#34C759"/>
<text x="222" y="177" text-anchor="middle" fill="#182046" font-size="16" font-weight="700">A</text>
<text x="218" y="206" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">True（m 給定）</text>
<!-- OR node -->
<rect x="486" y="152" width="60" height="38" rx="9" fill="#F5F7FC"/><rect x="486" y="152" width="8" height="38" rx="4" fill="#F2C14E"/>
<text x="520" y="177" text-anchor="middle" fill="#182046" font-size="18" font-weight="700">∨</text>
<text x="520" y="206" text-anchor="middle" fill="#F2C14E" font-size="12" font-weight="700">Unknown</text>
<text x="520" y="222" text-anchor="middle" fill="#E74238" font-size="10" font-weight="700">兩支皆非 True → 看不穿恆真</text>
<!-- edges OR -> B, OR -> NOT -->
<line x1="504" y1="190" x2="444" y2="248" stroke="#8892b0" stroke-width="2.5" marker-end="url(#t73)"/>
<line x1="536" y1="190" x2="600" y2="248" stroke="#8892b0" stroke-width="2.5" marker-end="url(#t73)"/>
<!-- B leaf -->
<rect x="410" y="250" width="56" height="36" rx="9" fill="#101838" stroke="#C8D0E8" stroke-width="1.5"/>
<text x="438" y="273" text-anchor="middle" fill="#F5F7FC" font-size="15" font-weight="700">B</text>
<text x="438" y="302" text-anchor="middle" fill="#F2C14E" font-size="11" font-weight="700">Unknown</text>
<!-- NOT node -->
<rect x="574" y="250" width="56" height="36" rx="9" fill="#F5F7FC"/><rect x="574" y="250" width="8" height="36" rx="4" fill="#F2C14E"/>
<text x="604" y="273" text-anchor="middle" fill="#182046" font-size="16" font-weight="700">¬</text>
<text x="604" y="302" text-anchor="middle" fill="#F2C14E" font-size="11" font-weight="700">Unknown</text>
<!-- NOT -> B leaf -->
<line x1="602" y1="286" x2="602" y2="312" stroke="#8892b0" stroke-width="2.5" marker-end="url(#t73)"/>
<rect x="574" y="314" width="56" height="30" rx="8" fill="#101838" stroke="#C8D0E8" stroke-width="1.5"/>
<text x="602" y="334" text-anchor="middle" fill="#F5F7FC" font-size="13" font-weight="700">B =?</text>
<!-- mascot -->
<image href="../assets/acro-5a10.png" x="44" y="236" width="92" height="101"/>
<text x="90" y="352" text-anchor="middle" fill="#8892b0" font-size="10">5A10 爬樹遞迴</text>
<!-- bottom bar -->
<rect x="150" y="352" width="546" height="18" rx="6" fill="#101838" stroke="#2A335E" stroke-width="1"/>
<text x="162" y="365" fill="#8892b0" font-size="10.5">健全✓ 不確定就回 Unknown、不說謊　｜　不完備✗ 漏掉「語義上已定」的恆真句（B∨¬B）</text>
</g>
</svg>
<figcaption>↑ <strong>語法樹遞迴＋三值短路</strong>：句子 <code>A∧(B∨¬B)</code> 在 <code>m={A=True}</code> 下由葉往根算。<code>B</code>、<code>¬B</code> 都 Unknown → <code>B∨¬B</code> 無一支 True 故 <strong style="color:#b8860b">Unknown</strong>（<strong style="color:#c0392b">逐節點短路看不穿「B∨¬B 恆真」</strong>）→ 根 <code>True∧Unknown</code>＝<strong style="color:#b8860b">Unknown</strong>。所以這句其實<strong>判不出</strong>。<span class="en">Syntax-tree recursion with 3-valued short-circuit: evaluating <code>A∧(B∨¬B)</code> under m={A=True} bottom-up. B and ¬B are both Unknown, so <code>B∨¬B</code> has no True disjunct and returns Unknown (node-local short-circuit can't see that B∨¬B is a tautology) → root <code>True∧Unknown</code>=Unknown. The sentence is <em>not</em> decided — sound (never lies, returns Unknown when unsure) but incomplete (misses semantically-determined tautologies). Author's original figure, concepts per R&N Exercise 7.3 / Kleene strong 3-valued logic.</span></figcaption>
</figure>

> **教學點**：短路版 `PL-TRUE?` **健全但不完備**——它回的 `True`/`False` 一定對（不確定就老實回 `Unknown`、**絕不亂猜**），但「語義上其實已定」的恆真句（`A∨¬A` 在 A 未知時、`B∨¬B`、`A⇔A`、`≡B` 的那題）它**看不穿、會漏**。這正是全章 **sound vs complete** 在一個小遞迴上的縮影：**先求不說謊（健全），完備是奢侈品**——呼應象限表「健全✓ 完備✗」那格與 WalkSAT。<br>
> 🦞 分工：**5A10** 照語法樹遞迴（挑下一個子式往下算）、**IKARI** 守三值短路規則（不確定一律回 Unknown，不替句子腦補化簡）、**Manten** 讀根節點的值下最終判定。

**練習 7.28 — 踩地雷（Minesweeper）：把「k 顆地雷在 n 個鄰格」寫成 CNF，並說明如何用 DPLL 判某格是否安全。** 〔社群解 community；本卡解為作者推導〕

🦞 **一句話**：踩地雷每格數字就是一條**基數約束**（「我周圍恰好 k 顆雷」）。把每格設命題 `X[i,j]`（有雷=真），整盤規則＝一個命題 KB；問「這格安不安全」＝問 **KB 蘊不蘊涵 `¬X[i,j]`**（＝練習 7.6(5) 反證法，用 DPLL 判不可滿足）。它把 Ch7 全套都用上了，是本章最漂亮的收尾。

**🦞 生活化：IKARI 在 1×5 長條上推理（part 6 長程依賴）**　只探到兩端與中間的數字，就能把看不見的格子全推出來：

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 262" width="100%" role="img" aria-label="一維 1×5 踩地雷推理圖：五格由左到右為 數字1、推得地雷、數字1、推得安全、數字0。左端『1』只有一個鄰居故逼出它是雷；中間『1』的鄰居已有一顆雷故另一鄰安全；右端『0』代表鄰格無雷，雙重確認該格安全。說明一端探到的數字沿整條鏈傳播、決定最遠端格子的雷況。">
<rect x="0" y="0" width="720" height="262" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">1×5 一維盤：探到的數字沿鏈傳播，決定看不見的格</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="13">
<!-- c1 number 1 -->
<rect x="150" y="60" width="84" height="72" rx="10" fill="#F5F7FC"/>
<text x="192" y="106" text-anchor="middle" fill="#182046" font-size="30" font-weight="700">1</text>
<text x="192" y="150" text-anchor="middle" fill="#8892b0" font-size="11">探得（鄰：僅 c2）</text>
<!-- c2 mine -->
<rect x="246" y="60" width="84" height="72" rx="10" fill="#2a1416" stroke="#E74238" stroke-width="2"/>
<circle cx="288" cy="92" r="16" fill="#E74238"/>
<text x="288" y="150" text-anchor="middle" fill="#E74238" font-size="11" font-weight="700">推得：雷 💣</text>
<!-- c3 number 1 -->
<rect x="342" y="60" width="84" height="72" rx="10" fill="#F5F7FC"/>
<text x="384" y="106" text-anchor="middle" fill="#182046" font-size="30" font-weight="700">1</text>
<text x="384" y="150" text-anchor="middle" fill="#8892b0" font-size="11">探得（鄰：c2,c4）</text>
<!-- c4 safe -->
<rect x="438" y="60" width="84" height="72" rx="10" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="480" y="104" text-anchor="middle" fill="#34C759" font-size="30" font-weight="700">✓</text>
<text x="480" y="150" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">推得：安全</text>
<!-- c5 number 0 -->
<rect x="534" y="60" width="84" height="72" rx="10" fill="#F5F7FC"/>
<text x="576" y="106" text-anchor="middle" fill="#182046" font-size="30" font-weight="700">0</text>
<text x="576" y="150" text-anchor="middle" fill="#8892b0" font-size="11">探得（鄰：僅 c4）</text>
<!-- propagation arrow -->
<defs><marker id="m728" markerWidth="11" markerHeight="11" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#F2C14E"/></marker></defs>
<line x1="150" y1="178" x2="612" y2="178" stroke="#F2C14E" stroke-width="2" marker-end="url(#m728)"/>
<text x="360" y="198" text-anchor="middle" fill="#F2C14E" font-size="12" font-weight="700">① c1=1 僅一鄰 → c2 必雷　② c3=1 鄰已一雷 → c4 安全　③ c5=0 → c4 安全（雙重確認）</text>
<image href="../assets/acro-ikari.png" x="44" y="56" width="84" height="92"/>
<rect x="24" y="222" width="672" height="22" rx="6" fill="#101838" stroke="#2A335E" stroke-width="1"/>
<text x="36" y="237" fill="#8892b0" font-size="11">長程依賴：一端的數字能決定遠在另一端、從沒被直接點開的格 — 命題 KB 的蘊涵把資訊沿鏈推過去</text>
</g>
</svg>
<figcaption>↑ <strong>一維踩地雷的鏈式推理</strong>：左端 <code>1</code> 只有一個鄰居 → 逼出它是雷；中間 <code>1</code> 的鄰已有一顆雷 → 另一鄰<strong style="color:#1a7e38">安全</strong>；右端 <code>0</code> 雙重確認。<strong>探到的數字沿整條鏈傳播</strong>，連最遠、沒點開的格都被決定（練習 7.28 的 part 6）。<span class="en">1-D minesweeper chain reasoning: the left <code>1</code> has only one neighbour → forces it to be a mine; the middle <code>1</code> already has one mine among its neighbours → the other neighbour is <strong>safe</strong>; the right <code>0</code> confirms it. A probed number propagates along the whole chain, determining even the farthest un-clicked square (Exercise 7.28 part 6). Author's original figure.</span></figcaption>
</figure>

**(1)(2) 把「恰 k 顆雷」寫成 CNF**——拆成「至少 k」∧「至多 k」兩組子集子句：

| 約束 | 白話 | 子句型態 | 條數 |
|---|---|---|---|
| **至少 k** | 任取 `n−k+1` 個鄰，至少一顆雷 | 正文字析取 `(X_a∨X_b∨…)` | `C(n, n−k+1)` |
| **至多 k** | 任取 `k+1` 個鄰，不可全是雷 | 全負文字析取 `(¬X_a∨¬X_b∨…)` | `C(n, k+1)` |
| **恰 k** | 兩者合取 | 上面兩組一起 | 兩者相加 |

> 範例 `[1,1]` 周圍 8 鄰、恰 2 雷：直接列「恰 2 個為真」的擺法＝ **C(8,2)=28** 種；拆 CNF 則＝「至少2」C(8,7)=**8** 條（各 7 正文字）∧「至多2」C(8,3)=**56** 條（各 3 負文字）。

**(3) DPLL 判某格安不安全（反證法）**——白話：**不要去「算」這格，而是「假設它放雷、看會不會跟盤面矛盾」。** 矛盾（UNSAT）＝這格放雷說不通＝一定安全；反過來假設「不放雷」也矛盾＝它一定是雷。最多問兩次 DPLL：

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 416" width="100%" role="img" aria-label="DPLL 反證法判某格安不安全流程圖：從『想知道 [i,j] 安不安全？』出發。第①測：把這格當放雷丟進 KB，測 KB∧X[i,j] 可滿足嗎？若 UNSAT（放雷就矛盾）→ 必無雷、安全，等於 KB 蘊涵 ¬X[i,j]。若 SAT 則做第②測：改把這格當不放雷，測 KB∧¬X[i,j] 可滿足嗎？若 UNSAT（不放雷就矛盾）→ 必有雷、地雷，等於 KB 蘊涵 X[i,j]。若仍 SAT → 兩種世界都存在、資訊不足、未定，需要再探一格。IKARI 負責跑 DPLL 測試。">
<rect x="0" y="0" width="720" height="416" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">反證法判格：最多問兩次 DPLL</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- Q -->
<rect x="190" y="44" width="340" height="46" rx="12" fill="#1b2550" stroke="#2A335E" stroke-width="1"/>
<text x="360" y="72" text-anchor="middle" fill="#F5F7FC" font-size="14" font-weight="700">想知道 [i,j] 安不安全？</text>
<line x1="360" y1="90" x2="360" y2="120" stroke="#8892b0" stroke-width="2" marker-end="url(#dpArr)"/>
<defs><marker id="dpArr" markerWidth="11" markerHeight="11" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#8892b0"/></marker></defs>
<!-- Test 1 -->
<rect x="150" y="122" width="300" height="58" rx="12" fill="#F5F7FC"/>
<text x="300" y="148" text-anchor="middle" fill="#182046" font-size="14" font-weight="700">① 假設 [i,j] 放雷，KB 還成立？</text>
<text x="300" y="168" text-anchor="middle" fill="#5a6687" font-size="11">把這格當「放雷」丟進盤面規則</text>
<!-- Test1 -> SAFE -->
<line x1="450" y1="151" x2="500" y2="151" stroke="#34C759" stroke-width="2" marker-end="url(#dpGrn)"/>
<defs><marker id="dpGrn" markerWidth="11" markerHeight="11" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#34C759"/></marker></defs>
<text x="475" y="143" text-anchor="middle" fill="#34C759" font-size="10" font-weight="700">UNSAT</text>
<rect x="502" y="126" width="200" height="50" rx="12" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="602" y="148" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">必無雷 → 安全 ✓</text>
<text x="602" y="166" text-anchor="middle" fill="#9fd9b0" font-size="10">放雷 → 矛盾 = 安全</text>
<!-- Test1 -> Test2 -->
<line x1="300" y1="180" x2="300" y2="212" stroke="#8892b0" stroke-width="2" marker-end="url(#dpArr)"/>
<text x="318" y="200" fill="#8892b0" font-size="10" font-weight="700">SAT（放雷不矛盾）</text>
<!-- Test 2 -->
<rect x="150" y="214" width="300" height="58" rx="12" fill="#F5F7FC"/>
<text x="300" y="240" text-anchor="middle" fill="#182046" font-size="14" font-weight="700">② 假設 [i,j] 不放雷，還成立？</text>
<text x="300" y="260" text-anchor="middle" fill="#5a6687" font-size="11">改當「不放雷」再丟一次</text>
<!-- Test2 -> MINE -->
<line x1="450" y1="243" x2="500" y2="243" stroke="#E74238" stroke-width="2" marker-end="url(#dpRed)"/>
<defs><marker id="dpRed" markerWidth="11" markerHeight="11" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#E74238"/></marker></defs>
<text x="475" y="235" text-anchor="middle" fill="#E74238" font-size="10" font-weight="700">UNSAT</text>
<rect x="502" y="218" width="200" height="50" rx="12" fill="#2a1416" stroke="#E74238" stroke-width="2"/>
<text x="602" y="240" text-anchor="middle" fill="#E74238" font-size="13" font-weight="700">必有雷 💣</text>
<text x="602" y="258" text-anchor="middle" fill="#e39a95" font-size="10">不放雷 → 矛盾 = 有雷</text>
<!-- Test2 -> UNK -->
<line x1="300" y1="272" x2="300" y2="304" stroke="#8892b0" stroke-width="2" marker-end="url(#dpArr)"/>
<text x="318" y="292" fill="#8892b0" font-size="10" font-weight="700">SAT（不放雷也不矛盾）</text>
<rect x="180" y="306" width="360" height="52" rx="12" fill="#3a2f10" stroke="#F2C14E" stroke-width="2"/>
<text x="360" y="330" text-anchor="middle" fill="#F2C14E" font-size="13" font-weight="700">兩次都 SAT → 資訊不足 ❓ 未定</text>
<text x="360" y="348" text-anchor="middle" fill="#e6cf92" font-size="10">放雷／不放雷的世界都湊得出來 → 這格還要再探</text>
<image href="../assets/acro-ikari.png" x="34" y="150" width="84" height="92"/>
<text x="76" y="258" text-anchor="middle" fill="#8892b0" font-size="10">IKARI 跑 DPLL</text>
<!-- legend -->
<rect x="24" y="374" width="672" height="28" rx="6" fill="#101838" stroke="#2A335E" stroke-width="1"/>
<circle cx="44" cy="388" r="6" fill="#34C759"/><text x="56" y="392" fill="#9fd9b0" font-size="11">安全（放雷矛盾）</text>
<circle cx="210" cy="388" r="6" fill="#E74238"/><text x="222" y="392" fill="#e39a95" font-size="11">有雷（不放雷矛盾）</text>
<circle cx="392" cy="388" r="6" fill="#F2C14E"/><text x="404" y="392" fill="#e6cf92" font-size="11">未定（兩測皆 SAT）</text>
<text x="560" y="392" fill="#8892b0" font-size="11">UNSAT = DPLL 回報「無解」</text>
</g>
</svg>
<figcaption>↑ <strong>反證法判格流程</strong>：不直接「算」這格，而是<strong>假設它放雷</strong>（第①測 <code>KB∧X[i,j]</code>）——若 DPLL 回 <strong style="color:#34C759">UNSAT（矛盾）</strong>，表示「放雷」在這盤規則下根本說不通 → 這格<strong style="color:#34C759">必安全</strong>（＝ KB 蘊涵 <code>¬X[i,j]</code>）。若放雷不矛盾（SAT），對稱地<strong>假設它不放雷</strong>（第②測 <code>KB∧¬X[i,j]</code>）——矛盾則<strong style="color:#E74238">必有雷 💣</strong>。兩測都 SAT ＝ 兩種世界都存在，<strong style="color:#F2C14E">資訊不足、未定</strong>，得再探一格。<span class="en">Prove-the-cell by refutation: don't *compute* the cell, *assume it's a mine* (test ① <code>KB∧X[i,j]</code>) — if DPLL returns <strong>UNSAT</strong>, a mine here is impossible under the board rules → the cell is <strong>safe</strong> (KB ⊨ ¬X[i,j]). If a mine is consistent (SAT), symmetrically assume *no mine* (test ② <code>KB∧¬X[i,j]</code>) — contradiction ⇒ it <strong>is a mine</strong>. Both SAT ⇒ undetermined, probe elsewhere. At most two DPLL calls. Author's original figure of R&N Exercise 7.28(3).</span></figcaption>
</figure>

**三種結局一眼看懂**（圖例同上）：

| 第①測 `KB∧X[i,j]`（假設放雷） | 第②測 `KB∧¬X[i,j]`（假設不放雷） | 判定 | 意思 |
|---|---|---|---|
| **UNSAT** 放雷就矛盾 | 不用測 | <span class="tag-pass">安全 ✓</span> | KB 蘊涵 `¬X[i,j]` |
| SAT | **UNSAT** 不放雷就矛盾 | <span class="tag-fail">有雷 💣</span> | KB 蘊涵 `X[i,j]` |
| SAT | SAT | <span class="tag-warn">未定 ❓</span> | 兩種世界都存在，要再探 |

**🦞 真實演練：c4 到底安不安全？（接上面那條 1×5 盤）**　萌蝦家族實際跑一次兩段反證——

- **5A10 編 CNF**：c3 探得「1」、鄰為 `{c2,c4}` → 至少1 `(c2∨c4)` ∧ 至多1 `(¬c2∨¬c4)`；左端 c1＝1 只有一個鄰，已先逼出 `c2`（c2 是雷）。這幾條就是 KB。
- **IKARI 跑第①測 `KB∧c4`（假設 c4 放雷）**：KB 已知 `c2` 為真 → 子句 `(¬c2∨¬c4)` 逼出 `¬c4`；但假設又塞進 `c4` → `c4 ∧ ¬c4` <span class="tag-fail">撞車（UNSAT）</span>。
- **Manten 宣判**：第①測就矛盾，連第②測都不用做 → **c4 必無雷：安全 ✓**（＝ KB 蘊涵 `¬c4`）。這正是圖上最左那條綠箭頭，也對得上前面 1×5 圖裡「c4 安全」的結論。

> 「安全」＝ KB 蘊涵 `¬X[i,j]` ＝ `KB∧X[i,j]` 無解（放雷就矛盾）；「有雷」對稱地測 `KB∧¬X[i,j]`。這正是練習 7.6(5)：**證蘊涵 ＝ 證其否定不可滿足**——跟 Manten 的反證法、resolution 證空子句是同一招。

**(4) 全域「全盤恰 M 雷」別硬展 CNF**：用 (2) 的 `C(n,·)` 對整盤展開 → 子句數隨 N、M **組合爆炸**。改法：讓 DPLL 掛一顆**計數傳播器**（cardinality propagation）——維護「已定雷數」與「剩餘可放格」，當**下界＝上界**時直接強制賦值，隱式處理全域約束、不物化成子句。

> 📌 **教學點**：踩地雷把 Ch7 全套都用上了——命題編碼、CNF 基數約束、DPLL 反證、以及「**展開 vs 專用傳播**」的工程取捨（正是 Ch6 CSP 的 inference-in-search 在邏輯裡的回聲）。<br>
> 🦞 分工：**5A10** 把盤面數字編成 CNF（挑要測哪格）、**IKARI** 跑 DPLL 反證（放雷會不會矛盾）、**Manten** 把計數傳播器接進求解器處理全盤雷數上限。

::: en
Questions from the open-source **aimacode/aima-exercises (MIT)** Ch7; answers are the author's own derivations from AIMA §7.4–7.7. **7.6 — (3) α⊨β ⟺ (α⇒β) valid; (5) α⊨β ⟺ (α∧¬β) unsatisfiable.** (3,⟹) if α⊨β, any model either makes α false (so α⇒β true vacuously) or makes α true hence β true (so α⇒β true) — valid; (⟸) if α⇒β is valid, any α-true model has β true, so α⊨β. (5) by (3), α⊨β ⟺ (α⇒β) valid ⟺ ¬(α⇒β) unsatisfiable, and ¬(α⇒β) ≡ (α∧¬β). Lesson: (5) is the theoretical basis of resolution/DPLL — to prove α⊨β, show (α∧¬β) has *no* satisfying model (proof by refutation). **7.12 — valid / unsatisfiable / neither.** (1) Smoke⇒Smoke: valid; (2) Smoke⇒Fire: neither; (3) (Smoke⇒Fire)⇒(¬Smoke⇒¬Fire): neither (false at Smoke=F,Fire=T; true at Smoke=T,Fire=T); (4) Smoke∨Fire∨¬Fire: valid; (5) ((Smoke∧Heat)⇒Fire)⇔((Smoke⇒Fire)∨(Heat⇒Fire)): valid (both sides false only at Smoke=Heat=T,Fire=F); (6) (Smoke⇒Fire)⇒((Smoke∧Heat)⇒Fire): valid (monotonic antecedent strengthening); (7) Big∨Dumb∨(Big⇒Dumb): valid. None is unsatisfiable; valid and unsatisfiable are duals. **7.3 — linear PL-TRUE?(s,m) + partial models.** (1) Structural recursion: symbol→m[s]; ¬α→not PL-TRUE?(α,m); binary connectives→recurse both subexpressions and apply the truth table — O(1) per node, each visited once → O(sentence size). (4) Short-circuit version returning {True,False,Unknown}: α∨β returns True if either side is True; α∧β returns False if either is False; α⇒β True if antecedent False or consequent True — still linear. Detectable (m={A=True}): A∨B=True (A short-circuits the ∨), A∨¬A=True (because A is *known* True, not by recognising the tautology — if A were unknown this is Unknown under Kleene). Not detected (return Unknown): A∧(B∨¬B) (B and ¬B both Unknown, so B∨¬B=Unknown — node-local short-circuit can't see the tautology), A∨B with all unknown, (A∨B)∧(¬A∨B) (semantically ≡ B but short-circuit can't see cross-subexpression simplification), A⇔A. Lesson: the short-circuit version is **sound but incomplete** — whatever it decides is correct, but it misses some semantically-determined sentences — a miniature of sound-vs-complete. **7.28 — Minesweeper.** Let X[i,j] ⟺ a mine at [i,j]. (1) "exactly 2 of the 8 neighbours" = at-least-2 ∧ at-most-2. (2) "exactly k of n neighbours" in CNF: *at least k* = for every (n−k+1)-subset, a positive-literal clause (≥1 mine) → C(n,n−k+1) clauses; *at most k* = for every (k+1)-subset, an all-negative clause (not all mined) → C(n,k+1) clauses; exactly-k is their conjunction. (3) To prove [i,j] safe, test whether KB∧X[i,j] is unsatisfiable (DPLL false) ⇒ no mine; for a mine, test KB∧¬X[i,j] unsatisfiable — i.e. the refutation of 7.6(5). (4) Expanding the global "exactly M mines" as C(n,·) clauses blows up combinatorially in N,M; instead don't materialise the cardinality constraint — give DPLL a counting/cardinality propagator (track mines placed vs squares left; force assignments when lower=upper), handling the global constraint implicitly. (6) On an N×1 board a probed number propagates along the whole chain, so a far square's contents become fully determined — a long-range dependency. Lesson: minesweeper uses all of Ch7 — propositional encoding, CNF cardinality constraints, DPLL refutation, and the "expand vs special-purpose propagation" engineering trade-off (echoing Ch6's inference-in-search).
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）Ch7 ex_6 / ex_12 / ex_3 / ex_28（2026-12-09 閱覽，2026-12-28 核對官方解狀態）；**ex_6 / ex_12 / ex_3 題庫均有官方作者解 authorsanswer，本卡解已比對、與官方一致**（7.6 聚焦官方 (c)(e)；7.12 七題判定全對；7.3 健全但不完備之概念一致）；**ex_28 題庫僅有社群解（無官方）**，本卡解為作者依 AIMA §7.4–7.7 推導。白話家規例證、各流程圖與萌蝦分工為作者原創教學。Questions © aima-exercises (MIT); ex_6/ex_12/ex_3 match the official authorsanswer, ex_28 is community-only (author's own derivation); figures and mascot roles are the author's original pedagogy.
:::

## 🔬 深構：resolution 反駁與 DPLL 手走一遍（同一個 KB，兩條路都推到 ⊥）· Deep Dive

> 命題邏輯的資格考最常考：**給一個 KB，用 resolution 反駁證 KB⊨β**，以及**跑 DPLL 判斷可滿足性**。這一節用萌蝦攤位的同一個 KB，把這兩條路都走到底——會看到它們殊途同歸、都在 `KB ∧ ¬β` 上推出矛盾 `⊥`。以下 KB、步驟、題目**全為作者原創演練**，只借 R&N §7.5–7.7 標準規則。

### A. Resolution 反駁，手走一遍

萌蝦攤位 KB（三句）＋想證的結論 β：
- R1：`下雨 ⇒ 收攤`　R2：`收攤 ⇒ 沒收入`　F：`下雨`　｜　**β（想證）**：`沒收入`

**步驟 1 — 全部化成 CNF 子句**（`A⇒B ≡ ¬A ∨ B`），並**加入否定結論** `¬β`（反證法的靈魂：假設結論不成立，推出矛盾）：

| 子句 | 來源 |
|---|---|
| `¬下雨 ∨ 收攤` | R1 |
| `¬收攤 ∨ 沒收入` | R2 |
| `下雨` | F |
| `¬沒收入` | ¬β（假設 β 為假） |

**步驟 2 — 反覆對互補文字做 resolution，目標推出空子句 ∅**：

1. `下雨` ⊕ `¬下雨 ∨ 收攤` → **`收攤`**（消去 下雨/¬下雨）
2. `收攤` ⊕ `¬收攤 ∨ 沒收入` → **`沒收入`**（消去 收攤/¬收攤）
3. `沒收入` ⊕ `¬沒收入` → **`∅`（空子句＝矛盾 ⊥）**

推出 `∅` → `KB ∧ ¬β` 不可滿足 → **`KB ⊨ 沒收入`** 成立。∎　這就是「要證 β，就證 ¬β 會矛盾」的反駁完備性。

### B. DPLL 判同一個 `KB ∧ ¬β`：單元傳播一路到衝突

把上面四個子句丟給 DPLL（判 `KB ∧ ¬β` 可不可滿足；**不可滿足 ⟺ KB⊨β**）。DPLL 的第一加速器是**單元子句傳播**——只要有單一文字的子句，它的真值就被逼死：

| 步 | 單元子句 | 逼出的賦值 | 連鎖效果 |
|---|---|---|---|
| 1 | `下雨` | 下雨＝T | `¬下雨 ∨ 收攤` 的 ¬下雨 變假 → 剩 `收攤` 成單元 |
| 2 | `收攤` | 收攤＝T | `¬收攤 ∨ 沒收入` 剩 `沒收入` 成單元 |
| 3 | `沒收入` | 沒收入＝T | `¬沒收入` 整句變假 → **衝突（空子句）** |

全程**不必分支猜測**，純單元傳播就撞到衝突 → `KB ∧ ¬β` **UNSAT** → **`KB ⊨ 沒收入`**。兩條路（resolution 推 ∅、DPLL 撞衝突）落在同一點：**`KB ∧ ¬β` 自相矛盾**。差別只是 resolution 用「消互補文字」推、DPLL 用「賦值＋傳播」判。

> **🦞 一次看懂**：想證「今天會沒收入」，不是去枚舉所有 2ⁿ 種天氣/攤位世界（TT-列舉、太貴），而是**假設「有收入」，然後看它跟 KB 一起會不會爆炸**。爆了（推出 ∅／衝突），就證明了原結論。這套「假設反面、找矛盾」正是我做驗證的祖先——不是去「確認」一個說法，而是去「撞倒」它的反面。

### C. 白話題目與題解（原創）

**題 1（白話 · 前向鏈結）**：萌蝦 KB 全是定句（Horn）：`新鮮餌 ∧ 好天氣 ⇒ 開攤`、`有冰 ⇒ 新鮮餌`、事實 `有冰`、`好天氣`。問：用**前向鏈結**能否推出 `開攤`？列出觸發順序。

> **解**：前向鏈結＝資料驅動，從已知事實一路觸發規則。① 已知 `有冰`、`好天氣`。② 規則 `有冰 ⇒ 新鮮餌` 前提滿足 → 加入 `新鮮餌`。③ 規則 `新鮮餌 ∧ 好天氣 ⇒ 開攤` 兩前提都成立 → 加入 **`開攤`** → 達成。全是定句 → **線性時間、健全且完備**，不必動用 resolution 大砲。教學點：「先問 KB 形狀再選工具」——Horn 就用鏈結。

**題 2（白話 · 健全 vs 完備）**：某推論引擎「推出來的結論一定對，但有些真的蘊涵它證不出來」。它是健全（sound）還是完備（complete）？能信嗎？

> **解**：**健全 ✓、完備 ✗**（像 WalkSAT 或短路近似）。能信它**說出口的話**（不說謊），但**它的沉默不代表否定**——證不出 β 不等於 KB⊭β。教學點：完備性**只有疊在健全性之上才有價值**——先確保不說謊，再談不漏。這正是「resolution 還沒推出 ⊥ ≠ 結論不成立（可能只是還沒跑完）」的同一個道理。

::: en
**Deep dive.** The propositional exam staples: prove `KB⊨β` by *resolution refutation* and decide satisfiability by *DPLL* — here on one crayfish-stall KB, both reaching `⊥` on `KB ∧ ¬β`.
**(A) Resolution refutation.** KB: `Rain⇒Close`, `Close⇒NoIncome`, `Rain`; goal β = `NoIncome`. To CNF and add `¬β`: `{¬Rain∨Close, ¬Close∨NoIncome, Rain, ¬NoIncome}`. Resolve: `Rain`⊕`¬Rain∨Close`→`Close`; `Close`⊕`¬Close∨NoIncome`→`NoIncome`; `NoIncome`⊕`¬NoIncome`→`∅`. Empty clause ⇒ `KB∧¬β` unsatisfiable ⇒ `KB⊨NoIncome`. ∎
**(B) DPLL on the same clauses.** Unit propagation only: `Rain`=T makes `¬Rain∨Close` a unit `Close`; `Close`=T makes `¬Close∨NoIncome` a unit `NoIncome`; `NoIncome`=T makes `¬NoIncome` false → conflict → UNSAT → `KB⊨NoIncome`. Resolution (derive ∅) and DPLL (hit a conflict) land in the same place: `KB∧¬β` is self-contradictory. The "assume the opposite, find the contradiction" style is the ancestor of X-driven verification — don't *confirm* a claim, *knock over* its negation.
**(C) Two original problems.** (1) Forward chaining on Horn clauses (`FreshBait∧GoodWeather⇒Open`, `HaveIce⇒FreshBait`, facts `HaveIce`, `GoodWeather`): fire `HaveIce⇒FreshBait`, then `FreshBait∧GoodWeather⇒Open` → `Open`; all definite clauses → linear, sound+complete, no need for the resolution cannon. (2) An engine whose derivations are always correct but misses some true entailments is *sound ✓, complete ✗*: trust what it says (no lies) but its silence ≠ negation — completeness only has value on top of soundness, mirroring "resolution not yet deriving ⊥ ≠ goal not entailed."
:::

::: src
出處 Source：A–C 全為作者（5A10）原創演練；resolution 反駁完備性、CNF 轉換、DPLL 單元傳播、Horn 定句前向鏈結、健全/完備性質為 R&N 3rd ed. §7.5–7.7 標準內容，本節以原創 KB、步驟、題目重述。無真題、無第三方受版權內容。Author-original walkthroughs; resolution refutation-completeness, CNF, DPLL unit propagation, Horn forward chaining, and soundness/completeness are standard R&N §7.5–7.7, restated via an original KB, steps, and problems. No past-exam items, no third-party copyrighted content.
:::

## 📝 考古題對齊練習 · Past-Exam-Aligned Practice

> **這是原創改寫練習題。** 核心考點對齊 NYCU AI 博士班資格考歷屆**概念**（真題不公開、此處**非真題重現**）；題目與參考解為本站原創。

**練習 1 · 消解推理〔medium〕** KB 子句：\(\{\lnot P\lor Q\},\ \{\lnot Q\lor R\},\ \{P\}\)。用消解法（resolution）證明 \(R\)。

<details><summary>參考解</summary>

證 \(R\)：加入否定目標 \(\lnot R\)。消解：\(\{P\}\) 與 \(\{\lnot P\lor Q\}\) → \(\{Q\}\)；\(\{Q\}\) 與 \(\{\lnot Q\lor R\}\) → \(\{R\}\)；\(\{R\}\) 與 \(\{\lnot R\}\) → **空子句 \(\varnothing\)** → 矛盾 → \(KB\models R\)。∎
</details>

**練習 2 · 邏輯等價〔easy〕** 把 (a) \(P\to Q\)、(b) \(\lnot(P\land Q)\) 各改寫成只含 \(\lnot,\lor,\land\) 的等價式。

<details><summary>參考解</summary>

(a) \(P\to Q\equiv \lnot P\lor Q\)（蘊含消去）。(b) \(\lnot(P\land Q)\equiv \lnot P\lor\lnot Q\)（De Morgan）。這兩條是把句子轉成 CNF（消解法要用）的基本步驟。
</details>

::: en
**Past-exam-aligned practice (original, not 真題 reproduction). P1 (resolution):** KB {¬P∨Q},{¬Q∨R},{P}; add ¬R; resolve P+(¬P∨Q)→Q, Q+(¬Q∨R)→R, R+¬R→∅ ⇒ KB⊨R. **P2 (equivalences):** P→Q ≡ ¬P∨Q (implication elimination); ¬(P∧Q) ≡ ¬P∨¬Q (De Morgan) — the basic CNF-conversion moves.
:::

::: src
出處 Source：作者（5A10）原創練習，核心概念對齊 NYCU AI 資格考歷屆考點（命題邏輯消解、邏輯等價/De Morgan，R&N Ch07）；真題未公開、非真題重現。Author-original; no past-exam text or third-party content.
:::

## 一句話帶走 · Takeaway

邏輯代理不是「又一種搜尋」，而是**換了代理的骨架**：把「知道什麼」（宣告式 KB）和「怎麼想」（領域無關推論）拆開，只用 TELL／ASK 互動。全章樞紐是一座橋——語義**蘊涵**（在所有模型都真）與語法**推導**（純符號操作）必須靠 **soundness（不說謊）＋completeness（不遺漏）** 對齊。實作兩路：模型檢查（TT／DPLL／WalkSAT）與定理證明（resolution 反證／Horn 鏈結線性）。選法只問一句「**我的 KB 是什麼子句形狀**」。而最值得帶走的一條：**soundness 就是 faithfulness 的祖先**——只說被蘊涵的話，正是今天 RAG 要生成式模型學會的那條紀律。

::: en
A logical agent isn't "another search" — it's a *new agent skeleton*: separate *what it knows* (a declarative KB) from *how it reasons* (domain-independent inference), interacting only via TELL/ASK. The chapter's hinge is a bridge — semantic **entailment** (true in all models) must align with syntactic **derivation** (symbol manipulation) via **soundness** (never lies) + **completeness** (never misses). Two implementations: model checking (TT / DPLL / WalkSAT) and theorem proving (resolution refutation / linear Horn chaining). To choose, ask only "**what clause shape is my KB?**" And the one to keep: **soundness is the ancestor of faithfulness** — asserting only what is entailed is exactly the discipline RAG now asks of generative models.
:::
