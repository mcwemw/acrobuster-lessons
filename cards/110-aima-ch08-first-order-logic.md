---
id: "110"
slug: aima-ch08-first-order-logic
tag: AI/AIMA
title: "AIMA Ch08：一階邏輯——從「談事實」升級到「談物件與關係」，一條量化公理替代指數多命題"
title_en: "AIMA Ch08: First-Order Logic — From Talking About Facts to Talking About Objects and Relations; One Quantified Axiom for Exponentially Many Propositions"
title_short: AIMA Ch08 一階邏輯
summary: 我的統整觀點：Ch7 把知識寫成宣告式句子，但那些句子只能在一組固定命題上開關真假；Ch8 的真正突破是換了本體論承諾（ontological commitment）——承認世界由物件、關係、函數組成，於是可以量化（∀／∃）。一旦能量化，一條公理 ∀x,y Sibling(x,y)⇔… 就替代了指數多條命題 ground facts。全章四件事：①表示法階梯（命題⊂一階⊂高階，一階剛好夠用又不過貴）；②語法與語義（項/原子/量詞、自由 vs 約束變數）；③合一（unification 找最一般合一子 MGU，就是變數綁定的祖先）；④知識工程六步（§8.4，先定詞彙再推理——這是今天 context/schema engineering 的祖先）。代價：一階邏輯的蘊涵只半可判定。一句話：承諾物件與關係，就換到量化這把替代指數的槓桿。
summary_en: "My unifying view: Ch7 made knowledge declarative sentences, but those sentences only flip truth over a fixed set of propositions; Ch8's real breakthrough is a change of ontological commitment — admit that the world is made of objects, relations, and functions, so you can quantify (∀/∃). Once you can quantify, one axiom ∀x,y Sibling(x,y)⇔… replaces exponentially many propositional ground facts. Four things: (1) the representation ladder (propositional ⊂ first-order ⊂ higher-order; FOL is just enough without being too costly); (2) syntax & semantics (terms/atoms/quantifiers, free vs bound variables); (3) unification (finding the most general unifier, MGU — the ancestor of variable binding); (4) the six-step knowledge-engineering process (§8.4 — decide vocabulary before you reason; the ancestor of today's context/schema engineering). The price: first-order entailment is only semi-decidable. In one line: commit to objects and relations and you buy quantification — the lever that replaces the exponential."
links: []
---
## 🦞 5A10 縱貫導覽 · 5A10's Through-Line

**🦞 嗨，我是 5A10。** 開始這一章前，先給你一條**縱貫線**——看 Ch8 在整套 AIMA 的哪裡、從哪來、往哪去。這套講義是一條連續的故事，不是零散章節：

<figure class="lesson-hero" style="margin:8px 0 14px">
<svg viewBox="0 0 720 240" width="100%" role="img" aria-label="5A10 的 AIMA 縱貫導覽:全書是一條表示法階梯。左段是邏輯的起點 第 7 章 邏輯代理,把知識寫成宣告式句子,但只能在一組固定命題上開關真假。中間經過一個轉折 換本體論承諾、承認世界由物件關係函數組成,來到你現在這一章 第 8 章 一階邏輯,於是可以量化。右段往一階推論第 9 章、知識表示第 10 章、自動規劃第 11 章延伸,再跨進機率 第 12 章。5A10 在最左邊帶路。">
<rect x="0" y="0" width="720" height="240" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">5A10 的 AIMA 縱貫導覽：全書是一條「表示法階梯」</text>
<g font-family="Helvetica,Arial,sans-serif">
<image href="../assets/acro-5a10.png" x="18" y="92" width="74" height="80"/>
<text x="55" y="186" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">5A10 帶路</text>
<!-- spine -->
<line x1="104" y1="118" x2="700" y2="118" stroke="#2A335E" stroke-width="3"/>
<!-- left: Ch7 propositional start -->
<rect x="110" y="80" width="200" height="76" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="210" y="102" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">Ch7 邏輯代理</text>
<text x="210" y="122" text-anchor="middle" fill="#8892b0" font-size="10">知識＝宣告式句子</text>
<text x="210" y="138" text-anchor="middle" fill="#8892b0" font-size="10">固定命題開關真假</text>
<text x="210" y="152" text-anchor="middle" fill="#e39a95" font-size="10">只能談事實真假</text>
<!-- transition arrow -->
<path d="M312,118 H346" fill="none" stroke="#F2C14E" stroke-width="2.5" marker-end="url(#tl8)"/>
<defs><marker id="tl8" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#F2C14E"/></marker></defs>
<text x="358" y="70" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">換本體論承諾</text>
<text x="358" y="172" text-anchor="middle" fill="#e6cf92" font-size="9">承認物件×關係</text>
<!-- center: Ch8 YOU ARE HERE -->
<rect x="350" y="82" width="158" height="72" rx="10" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="429" y="104" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">Ch8 一階邏輯</text>
<text x="429" y="122" text-anchor="middle" fill="#9fd9b0" font-size="10">能量化（∀／∃）</text>
<text x="429" y="142" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">【你在這】</text>
<path d="M510,118 H540" fill="none" stroke="#6b76a8" stroke-width="2.5" marker-end="url(#tr8)"/>
<defs><marker id="tr8" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#6b76a8"/></marker></defs>
<!-- right: Ch9-11 then prob -->
<rect x="544" y="80" width="160" height="76" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="624" y="102" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">Ch9→11</text>
<text x="624" y="122" text-anchor="middle" fill="#8892b0" font-size="10">FOL推論→知識表示</text>
<text x="624" y="138" text-anchor="middle" fill="#8892b0" font-size="10">→自動規劃</text>
<text x="624" y="152" text-anchor="middle" fill="#9fd9b0" font-size="10">→ Ch12 跨進機率</text>
<text x="360" y="212" text-anchor="middle" fill="#8892b0" font-size="10">同一條主線：每一章都在升級「能表示什麼」——從真假、到物件關係、到帶信念度、再到帶因果結構的信念網路。</text>
</g>
</svg>
<figcaption>↑ <strong>縱貫線</strong>：AIMA 是一條連續的<strong>表示法階梯</strong>。<strong>從哪來</strong>→ <a href="/acrobuster-lessons/lessons/109-aima-ch07-logical-agents.html">Ch7 邏輯代理</a>（知識＝宣告式句子，但只能在固定命題上開關真假）；<strong style="color:#34C759">你在這</strong>→ Ch8 換本體論承諾，承認世界由**物件×關係×函數**組成，於是能量化（∀／∃），一條公理替代指數多命題；<strong>往哪去</strong>→ <a href="/acrobuster-lessons/lessons/111-aima-ch09-inference-fol.html">Ch9 一階推論</a>（把合一變成推論引擎）→ Ch10 知識表示 → Ch11 自動規劃 → Ch12 跨進機率。<span class="en">The through-line: AIMA is one continuous representation ladder. From: <a href="/acrobuster-lessons/lessons/109-aima-ch07-logical-agents.html">Ch7 logical agents</a> (knowledge as declarative sentences over a fixed set of propositions). You are here: Ch8 changes the ontological commitment to objects × relations × functions, so you can quantify. To: <a href="/acrobuster-lessons/lessons/111-aima-ch09-inference-fol.html">Ch9 FOL inference</a> → knowledge representation → planning → then Ch12 crosses into probability.</span></figcaption>
</figure>

**🦞 5A10 的三句話導覽** — **① 從哪來**：Ch7 的邏輯代理把知識寫成**宣告式句子**，但那些句子只能在**一組固定命題**上開關真假——想說「所有手足都共有父母」，得把每一對人的 ground 事實一條條寫出來。**② 你在這**：Ch8 的突破不是「又一種邏輯」，而是**換了本體論承諾**——承認世界由**物件、關係、函數**組成，於是能用 ∀／∃ **量化**；一旦能量化，**一條**量化公理就替代了**指數多條**命題（代價：蘊涵只半可判定）。**③ 往哪去**：Ch9 把**合一**升級成完整的一階推論引擎；Ch10 談知識表示、Ch11 談規劃；再往後（Ch12）世界不再非真即假，改用**機率**記信念。**一句話**：全書是一條**表示法階梯**，每一章都在升級「能表示什麼」，而 Ch8 是從「談事實」跨進「談物件與關係」的那一階。

::: en
**🦞 Hi, I'm 5A10.** Before we start, here's the *through-line* — where Ch8 sits in the whole AIMA arc. This course is one continuous story, not scattered chapters. **① From:** the logical agents of Ch7 make knowledge *declarative sentences*, but only over a *fixed set of propositions* — to say "all siblings share a parent" you'd spell out ground facts for every pair. **② You are here:** Ch8's breakthrough isn't "another logic" but a *change of ontological commitment* — admit objects, relations, functions, and you can *quantify* (∀/∃); one axiom then replaces exponentially many propositions (at the price that entailment is only semi-decidable). **③ To:** Ch9 upgrades unification into a full FOL inference engine; Ch10 covers knowledge representation and Ch11 planning; later (Ch12) the world stops being true/false and switches to *probability* for belief. In one line: the whole book is a *representation ladder*, each chapter upgrading *what you can represent*, and Ch8 is the step that crosses from talking about facts to talking about objects and relations.
:::

::: src
出處 Source：縱貫導覽為本站作者原創的全書脈絡統整（5A10 敘事），對應 AIMA 4th ed. 各章定位；表示法階梯觀點為作者論述。Author's original through-line overview (5A10 narration) of the AIMA 4e arc; the representation-ladder framing is the author's.
:::

## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/110-aima-ch08-first-order-logic.png?v=1" alt="ACROBUSTER AIMA Ch08 圖卡：一階邏輯＝換本體論承諾。命題邏輯只承諾事實(真/假)；一階邏輯承諾物件×關係×函數→可量化(∀/∃)。一條量化公理 ∀x,y Sibling(x,y)⇔∃z Parent(z,x)∧Parent(z,y)∧x≠y 替代指數多條 ground 命題。四件事：①表示法階梯 命題⊂一階⊂高階(一階剛好夠用)；②語法/語義 項·原子·量詞·自由 vs 約束變數；③合一 unification 找最一般合一子 MGU(=變數綁定祖先)；④知識工程六步(先定詞彙再推理)。代價：蘊涵只半可判定。" />
<figcaption>一階邏輯＝換掉本體論承諾：不只談「事實真假」，而是談「物件×關係×函數」，於是能量化。一條量化公理替代指數多命題。<span class="en">First-order logic changes the ontological commitment: not just facts being true/false, but objects × relations × functions — so you can quantify. One quantified axiom replaces exponentially many propositions.</span></figcaption>
</figure>

**本體論承諾的階梯（§8.1）**——不同邏輯語言「承諾世界由什麼組成」：

| 語言 | 承諾世界有… | 能表達 | 代價 |
|---|---|---|---|
| **命題邏輯** | 只有**事實**（真/假） | 「下雨」為真 | 無法談物件之間的關係 |
| **一階邏輯** | **物件＋關係＋函數**，可量化 | ∀x (King(x)∧Greedy(x)⇒Evil(x)) | 蘊涵**只半可判定** |
| **高階邏輯** | 還能對**關係與函數本身**量化 | ∀P∀Q (P⊆Q⇒…) | 更難處理 |

> 我的統整：Ch7 把知識變成**宣告式句子**，但那些句子只能在**一組固定命題**上開關真假——想說「所有手足都共有父母」，你得把每一對人的 ground 事實一條條寫出來。Ch8 的突破不是「又一種邏輯」，而是**換了本體論承諾**：承認世界由**物件、關係、函數**組成，於是能用 ∀／∃ **量化**。一旦能量化，**一條** `∀x,y Sibling(x,y)⇔∃z (Parent(z,x)∧Parent(z,y)∧x≠y)` 就替代了**指數多條**命題。這就是從「談事實」升級到「談物件與關係」——表示法變了，槓桿就出現。一階邏輯剛好**夠用又不過貴**（高階更強但更難搞），這是它成為知識表示主力的原因。

::: en
**The ontological-commitment ladder (§8.1):** propositional logic commits only to *facts* (true/false) and can't talk about relations between objects; first-order logic commits to *objects + relations + functions* and can quantify (∀x (King(x)∧Greedy(x)⇒Evil(x))) — at the price that entailment is only *semi-decidable*; higher-order logic can even quantify over relations/functions themselves, harder still. My point: Ch7 made knowledge declarative sentences, but over a *fixed set of propositions* — to say "all siblings share a parent" you'd spell out ground facts for every pair. Ch8's breakthrough isn't "another logic" but a *change of ontological commitment*: admit objects, relations, functions, and you can *quantify*. One axiom `∀x,y Sibling(x,y)⇔∃z (Parent(z,x)∧Parent(z,y)∧x≠y)` then replaces *exponentially many* propositions. That's the upgrade from talking about facts to talking about objects and relations — change the representation and the lever appears. FOL is *just enough without being too costly*, which is why it's the workhorse of knowledge representation.
:::

::: src
出處 Source：Russell & Norvig, *AIMA* 3rd ed., §8.1（representation revisited / ontological & epistemological commitment），作者改寫重述與統整。「換本體論承諾→買到量化」為作者論述軸。Paraphrased/synthesised from R&N §8.1; the "change ontological commitment → buy quantification" axis is the author's framing.
:::

---

**語法、語義、合一（§8.2）**——有了物件與關係，句子由**項（term）**與**原子（atom）**組成，用**量詞**綁變數；推論的核心機械是**合一**。

- **項**：常數（`John`）、變數（`x`）、函數應用（`FatherOf(John)`）——指向**物件**。
- **原子**：謂詞應用（`Sibling(x, y)`）或等式（`x = y`）——有真值。
- **量詞**：`∀x`（全稱，對所有物件）、`∃x`（存在，至少一個物件）；一個變數被最近的量詞**約束（bound）**，否則**自由（free）**。
- **合一 unification（Robinson）**：找兩個項的**最一般合一子（MGU）**——一組變數→項的替換 θ，使兩項相等。`f(x, g(y))` 與 `f(a, g(b))` 合一成功得 `θ={x/a, y/b}`；`f(x, x)` 與 `f(a, b)` **失敗**（x 不能同時綁 a 又綁 b）。

> 我的統整：**合一就是「變數綁定」的祖先。** MGU 把「這個模板的哪個洞該填什麼值」算出來——這正是後來邏輯程式（Prolog）、型別推論、乃至今天**結構化提示／工具呼叫**裡「把 template 的 slot 綁到檢索到的值」的同一件事。還有一個初學者最常摔的坑：**∀ 要配 ⇒，∃ 要配 ∧**。寫 `∀x (Student(x) ∧ Smart(x))` 是在說「天下人人都是聰明學生」（太強、幾乎必假）；你要的是 `∀x (Student(x) ⇒ Smart(x))`。對偶地，`∃x (Student(x) ⇒ Smart(x))` 幾乎恆真（找個非學生就滿足前件假），你要的是 `∃x (Student(x) ∧ Smart(x))`。**量詞的精確性，正是語言模型「大概對」時最容易失手的地方。**

::: en
**Syntax, semantics, unification (§8.2).** Sentences are built from *terms* (constants `John`, variables `x`, function applications `FatherOf(John)` — pointing at objects) and *atoms* (predicate applications `Sibling(x,y)` or equalities `x=y` — truth-valued), with *quantifiers* binding variables (`∀x` universal, `∃x` existential; a variable is *bound* by the nearest quantifier else *free*). The core machinery is *unification*: Robinson's algorithm finds the *most general unifier* (MGU) θ — a variable→term substitution making two terms equal. `f(x,g(y))` unifies with `f(a,g(b))` giving `θ={x/a,y/b}`; `f(x,x)` with `f(a,b)` *fails* (x can't bind both a and b). My point: **unification is the ancestor of variable binding** — it computes which slot of a template takes which value, exactly what logic programming (Prolog), type inference, and today's structured prompting / tool-calling do when they bind template slots to retrieved values. And the classic beginner trap: **∀ pairs with ⇒, ∃ pairs with ∧.** `∀x (Student(x)∧Smart(x))` says everyone is a smart student (too strong, usually false); you want `∀x (Student(x)⇒Smart(x))`. Dually `∃x (Student(x)⇒Smart(x))` is almost always vacuously true; you want `∃x (Student(x)∧Smart(x))`. Quantifier precision is exactly where language models slip when they are "mostly" right.
:::

::: src
出處 Source：AIMA 3rd ed. §8.2（syntax & semantics of FOL, terms/atoms/quantifiers；unification, MGU；Robinson's algorithm），作者改寫重述。「unification＝變數綁定祖先」「∀配⇒、∃配∧」為作者論述。Paraphrased from R&N §8.2; the "unification = ancestor of variable binding" and the ∀/∃ pairing gloss are the author's.
:::

---

**知識工程六步（§8.4）**——把一個領域寫成 KB 的系統化流程：①界定任務（KB 要回答什麼）→②彙整相關知識→③**決定詞彙**（謂詞/函數/常數＝本體論承諾）→④編碼一般知識（公理）→⑤編碼特定實例（ground 事實）→⑥提查詢並除錯。

> 我的統整：**第 3 步「決定詞彙」就是今天 context／schema engineering 的祖先。** 在任何代理能「忠實地」推理或檢索之前，得先有人決定本體——實體、關係、謂詞叫什麼。選錯詞彙，後面公理再漂亮也白搭。這和 RAG 系統「先設計檢索 schema／知識庫結構，才決定系統到底能說什麼」是同一回事。Ch8 用邏輯把這個流程**顯式化、可檢查**；今天我們做 context engineering，其實是在重走這六步，只是常常沒把它寫下來。

**白話**：知識工程六步＝**先想清楚要回答什麼、再決定用什麼詞彙、最後才寫規則填事實**。順序不能顛倒——詞彙（第 3 步）沒定好，後面公理寫得再漂亮也接不起來。

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 500" width="100%" role="img" aria-label="知識工程六步流程圖（§8.4）：1 界定任務（KB 要回答哪類問題）→ 2 彙整相關知識（蒐集領域事實與規律、問專家）→ 3 決定詞彙【關鍵步】（謂詞/函數/常數要叫什麼，等於本體論承諾）→ 4 編碼一般知識（把規律寫成通則公理）→ 5 編碼特定實例（填入具體 ground 事實）→ 6 提查詢並除錯（問 KB、回頭修詞彙與公理）。第 3 步以綠框標示，等於今天的 context 與 schema engineering 的祖先：選錯詞彙全盤白搭。5A10 負責決定詞彙。">
<rect x="0" y="0" width="720" height="500" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">知識工程六步：先定詞彙，再推理（§8.4）</text>
<defs><marker id="keArr" markerWidth="11" markerHeight="11" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#8892b0"/></marker>
<marker id="keGrn" markerWidth="11" markerHeight="11" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#34C759"/></marker></defs>
<g font-family="Helvetica,Arial,sans-serif">
<image href="../assets/acro-5a10.png" x="16" y="166" width="94" height="104"/>
<text x="63" y="284" text-anchor="middle" fill="#8892b0" font-size="10">5A10 定詞彙</text>
<!-- step 1 -->
<rect x="120" y="44" width="380" height="56" rx="11" fill="#F5F7FC"/>
<circle cx="150" cy="72" r="15" fill="#182046"/><text x="150" y="77" text-anchor="middle" fill="#F5F7FC" font-size="15" font-weight="700">1</text>
<text x="315" y="68" text-anchor="middle" fill="#182046" font-size="14" font-weight="700">界定任務</text>
<text x="315" y="87" text-anchor="middle" fill="#5a6687" font-size="11">KB 要回答哪類問題？</text>
<line x1="310" y1="100" x2="310" y2="114" stroke="#8892b0" stroke-width="2" marker-end="url(#keArr)"/>
<!-- step 2 -->
<rect x="120" y="114" width="380" height="56" rx="11" fill="#F5F7FC"/>
<circle cx="150" cy="142" r="15" fill="#182046"/><text x="150" y="147" text-anchor="middle" fill="#F5F7FC" font-size="15" font-weight="700">2</text>
<text x="315" y="138" text-anchor="middle" fill="#182046" font-size="14" font-weight="700">彙整相關知識</text>
<text x="315" y="157" text-anchor="middle" fill="#5a6687" font-size="11">蒐集領域事實與規律（問專家）</text>
<line x1="310" y1="170" x2="310" y2="184" stroke="#8892b0" stroke-width="2" marker-end="url(#keArr)"/>
<!-- step 3 KEY -->
<rect x="120" y="184" width="380" height="56" rx="11" fill="#F5F7FC" stroke="#34C759" stroke-width="3"/>
<circle cx="150" cy="212" r="15" fill="#34C759"/><text x="150" y="217" text-anchor="middle" fill="#0F1535" font-size="15" font-weight="700">3</text>
<text x="315" y="208" text-anchor="middle" fill="#182046" font-size="14" font-weight="700">決定詞彙　【關鍵步】</text>
<text x="315" y="227" text-anchor="middle" fill="#1a7e38" font-size="11">謂詞／函數／常數叫什麼 = 本體論承諾</text>
<line x1="500" y1="212" x2="518" y2="212" stroke="#34C759" stroke-width="2" marker-end="url(#keGrn)"/>
<rect x="520" y="180" width="188" height="64" rx="10" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="614" y="202" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">= 今天的</text>
<text x="614" y="219" text-anchor="middle" fill="#9fd9b0" font-size="11">context／schema eng. 祖先</text>
<text x="614" y="235" text-anchor="middle" fill="#e39a95" font-size="10">選錯詞彙 → 全盤白搭</text>
<line x1="310" y1="240" x2="310" y2="254" stroke="#8892b0" stroke-width="2" marker-end="url(#keArr)"/>
<!-- step 4 -->
<rect x="120" y="254" width="380" height="56" rx="11" fill="#F5F7FC"/>
<circle cx="150" cy="282" r="15" fill="#182046"/><text x="150" y="287" text-anchor="middle" fill="#F5F7FC" font-size="15" font-weight="700">4</text>
<text x="315" y="278" text-anchor="middle" fill="#182046" font-size="14" font-weight="700">編碼一般知識</text>
<text x="315" y="297" text-anchor="middle" fill="#5a6687" font-size="11">把規律寫成通則公理（一條蓋所有實例）</text>
<line x1="310" y1="310" x2="310" y2="324" stroke="#8892b0" stroke-width="2" marker-end="url(#keArr)"/>
<!-- step 5 -->
<rect x="120" y="324" width="380" height="56" rx="11" fill="#F5F7FC"/>
<circle cx="150" cy="352" r="15" fill="#182046"/><text x="150" y="357" text-anchor="middle" fill="#F5F7FC" font-size="15" font-weight="700">5</text>
<text x="315" y="348" text-anchor="middle" fill="#182046" font-size="14" font-weight="700">編碼特定實例</text>
<text x="315" y="367" text-anchor="middle" fill="#5a6687" font-size="11">填入具體事實（ground facts）</text>
<line x1="310" y1="380" x2="310" y2="394" stroke="#8892b0" stroke-width="2" marker-end="url(#keArr)"/>
<!-- step 6 -->
<rect x="120" y="394" width="380" height="56" rx="11" fill="#F5F7FC"/>
<circle cx="150" cy="422" r="15" fill="#182046"/><text x="150" y="427" text-anchor="middle" fill="#F5F7FC" font-size="15" font-weight="700">6</text>
<text x="315" y="418" text-anchor="middle" fill="#182046" font-size="14" font-weight="700">提查詢 + 除錯</text>
<text x="315" y="437" text-anchor="middle" fill="#5a6687" font-size="11">問 KB、回頭修詞彙／公理</text>
<!-- loopback hint 6 -> 3 -->
<path d="M520,422 H560 V212 H502" fill="none" stroke="#F2C14E" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#keArr)"/>
<text x="566" y="330" fill="#F2C14E" font-size="10" transform="rotate(90 566 330)">除錯常要回去改詞彙</text>
<!-- legend -->
<rect x="24" y="464" width="672" height="26" rx="6" fill="#101838" stroke="#2A335E" stroke-width="1"/>
<rect x="38" y="470" width="16" height="14" rx="3" fill="#F5F7FC" stroke="#34C759" stroke-width="2"/>
<text x="62" y="481" fill="#9fd9b0" font-size="11">綠框＝決定「系統能說什麼」的那一步（詞彙／schema）</text>
<line x1="470" y1="477" x2="492" y2="477" stroke="#F2C14E" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="500" y="481" fill="#e6cf92" font-size="11">黃虛線＝除錯回修詞彙／公理</text>
</g>
</svg>
<figcaption>↑ <strong>知識工程六步</strong>：一條把領域「寫成 KB」的流水線。1 界定任務 → 2 彙整知識 → <strong style="color:#34C759">3 決定詞彙（關鍵步）</strong> → 4 編碼通則公理 → 5 填具體事實 → 6 查詢並除錯（<strong style="color:#F2C14E">常要回去改第 3 步</strong>）。<strong>第 3 步定生死</strong>：詞彙＝本體論承諾，決定系統到底「能說什麼」——這正是今天 <strong>context／schema engineering</strong> 的祖先，選錯了後面公理再漂亮也白搭。<span class="en">The six knowledge-engineering steps as a pipeline from domain to KB: 1 identify the task → 2 assemble knowledge → <strong>3 decide the vocabulary (the key step)</strong> → 4 encode general axioms → 5 encode ground facts → 6 pose queries & debug (debugging often loops back to step 3). Step 3 is decisive: the vocabulary is the ontological commitment that fixes what the system <em>can even say</em> — the ancestor of today's context/schema engineering; pick it wrong and no elegant axiom saves you. Author's original figure of R&N §8.4.</span></figcaption>
</figure>

**六步對照表：經典 KB ↔ 今天的 context／schema engineering**

| 步 | 做什麼 | 產出 | 今天的對應 |
|---|---|---|---|
| 1 界定任務 | KB 要回答哪類問題 | 任務邊界 | 定義 agent 要解的查詢範圍 |
| 2 彙整知識 | 蒐集領域事實與規律 | 原始素材 | 收集語料／文件／專家訪談 |
| **3 決定詞彙** ★ | 定謂詞／函數／常數 | <span class="tag-pass">本體論承諾</span> | 檢索 schema／欄位／工具參數 |
| 4 編碼通則 | 把規律寫成公理 | 一般公理 | 系統規則／prompt 契約 |
| 5 編碼實例 | 填 ground 事實 | 具體事實 | 知識庫內容／索引 |
| 6 查詢＋除錯 | 問 KB、修錯 | 可用的 KB | eval＋迭代修 schema |

> ★ 第 3 步是唯一「決定系統能說什麼」的一步；其餘五步都在它定下的詞彙上運作。這就是為什麼 context engineering 做不好，往往不是模型爛，而是**詞彙／schema 一開始就選錯**。

**🦞 真實演練：替萌蝦家族寫一套「誰跟誰是手足」KB**　照六步走一遍——

- **① 界定任務（Manten）**：想讓 KB 回答「哪兩隻蝦是手足」。
- **② 彙整知識（IKARI）**：手上事實——IKARI、5A10、Manten 同屬 ACROBUSTER 家族；手足＝同家族、且不是自己。
- **③ 決定詞彙（5A10）★**：定 `Family(x)`（x 屬本家族）、`Sibling(x,y)`、常數 `IKARI／5A10／Manten`。**這步定生死**——若把「同住」和「手足」混成一個謂詞，後面全崩。
- **④ 編碼通則公理**：`∀x,y ( Family(x) ∧ Family(y) ∧ x≠y ) ⇒ Sibling(x,y)`。**一條**量化公理蓋住所有配對，不必逐對列。
- **⑤ 編碼實例（ground）**：`Family(IKARI)`、`Family(5A10)`、`Family(Manten)`。
- **⑥ 提查詢＋除錯**：問 `Sibling(IKARI, Manten)?` → **真 ✓**。若④漏了 `x≠y`，會推出 `Sibling(IKARI, IKARI)`（自己是自己的手足）→ 回**第 3／4 步**補上「不是自己」。這就是圖上那條黃虛線的回修。

> 📌 **教學點**：整條線的成敗壓在**第 3 步選詞彙**——`Sibling` 的「不是自己」要不要進詞彙、`Family` 要不要分「本家族 vs 其他家族」，都在這步定。詞彙選對，公理一條就夠；選錯，公理再多也補不回。這正是 context／schema engineering 的本質。

::: en
**Knowledge engineering, six steps (§8.4):** (1) identify the task → (2) assemble relevant knowledge → (3) *decide the vocabulary* (predicates/functions/constants = the ontological commitment) → (4) encode general knowledge (axioms) → (5) encode specific instances (ground facts) → (6) pose queries and debug. My point: **step 3 is the ancestor of today's context/schema engineering.** Before any agent can reason or retrieve *faithfully*, someone must fix the ontology — what the entities, relations and predicates are called. Pick the wrong vocabulary and no amount of elegant axioms saves you. This is the same act as designing a RAG system's retrieval schema / KB structure, which governs what the system can even say. Ch8 makes the process *explicit and checkable* with logic; today's context engineering is re-walking these six steps, often without writing them down.
:::

::: src
出處 Source：AIMA 3rd ed. §8.4（the knowledge-engineering process），作者改寫重述。「決定詞彙＝context/schema engineering 祖先」為作者原創論述。Paraphrased from R&N §8.4; the "decide-the-vocabulary = ancestor of context/schema engineering" bridge is the author's.
:::

## 為什麼重要 · Why it matters

Ch8 是「命題邏輯」到「一階邏輯」的門檻，也是 Ch9（一階推論）、Ch10（知識表示）、規劃的直接前奏。它延續了全書那條**表示法階梯**：原子黑箱（Ch3）→〈變數＋值域＋約束〉的 factored 狀態（Ch6）→宣告式句子（Ch7）→**能談物件×關係、可量化的句子（Ch8）**。每上一階，都買到更多**重用**。

**選邏輯（PREP 論述結構）**

> **Point（論點）**：拿到一個推理任務，先問「我的領域裡**有沒有物件、以及會重複出現的關係**？」有，就別硬用命題邏輯——升到一階，用量化換重用。
>
> **Reason（理由）**：因為命題邏輯要把每個物件、每條關係 ground 成一條條命題，物件一多就**指數爆炸**（見練習 6：模型數隨 D、符號數組合爆炸）。一階邏輯用**一條量化公理**涵蓋所有實例——但代價是蘊涵**只半可判定**（能證的終會證出，不成立的可能永不停機）。表達力與可判定性是**此消彼長**。
>
> **Example（例證）**：親屬/電路/地圖這種「物件多、關係反覆」的領域（`∀x,y Sibling(x,y)⇔…`）→ **一階邏輯**；只有少數扁平命題、且要**保證判定**（像踩地雷單格安不安全的 SAT 查詢）→ 退回**命題邏輯＋DPLL**（Ch7，可判定）；要對「關係本身」量化（如「存在一個遞移關係使…」）→ 才動用**高階**。
>
> **Point（結論）**：把「要不要用一階邏輯」換成「**我的領域有沒有可量化的物件與關係**」，答案就浮出來：有且會重複 → 一階（量化換重用）；扁平、要判定 → 命題。

> **一個我想接起來的橋：ontological commitment 就是 schema engineering 的祖先，unification 就是 variable binding 的祖先。** 一階邏輯逼你**先決定詞彙再推理**（§8.4 第 3 步）——這正是今天做 RAG／agent 要先設計知識 schema、檢索欄位、工具參數的那件事；詞彙決定了系統**能說什麼**。而合一（把 template 的洞綁到值）正是結構化提示、工具呼叫參數綁定、函式簽章對齊的底層動作。經典 AI 把這些做成**可證明、可檢查**；生成式時代我們退而用 schema 設計與驗證去近似。這條「承諾→詞彙→綁定」的線，是我把 Ch8 接回自己 trustworthy／context engineering 研究的主軸。

::: en
Ch8 is the threshold from propositional to first-order logic, and the direct prelude to FOL inference (Ch9), knowledge representation (Ch10), and planning. It continues the book's representation ladder: atomic black box (Ch3) → factored state ⟨vars, domains, constraints⟩ (Ch6) → declarative sentences (Ch7) → **quantified sentences over objects and relations (Ch8)** — each rung buys more reuse. **P-R-E-P:** **Point** — ask "does my domain have objects and relations that recur?"; if yes, don't force propositional logic — go first-order and trade quantification for reuse. **Reason** — propositional logic must ground every object/relation into separate propositions, exploding exponentially as objects grow (ex 6: the model count blows up in D and the symbol counts), whereas one quantified axiom covers all instances — at the price that entailment is only *semi-decidable* (provable things are eventually proved; non-entailments may never halt). Expressiveness and decidability trade off. **Example** — object-rich, relation-repeating domains (kinship/circuits/maps, `∀x,y Sibling(x,y)⇔…`) → first-order; a few flat propositions needing *guaranteed decidability* (a minesweeper "is this cell safe" SAT query) → propositional + DPLL (Ch7, decidable); quantifying over relations themselves → higher-order. **Point** — replace "should I use FOL?" with "does my domain have quantifiable objects and relations?" and the answer surfaces. **A bridge I want to draw: ontological commitment is the ancestor of schema engineering, and unification is the ancestor of variable binding.** FOL forces you to *decide the vocabulary before reasoning* (§8.4 step 3) — exactly what building a RAG/agent needs (design the knowledge schema, retrieval fields, tool parameters); the vocabulary decides what the system *can say*. And unification (binding template slots to values) is the underlying act of structured prompting, tool-call argument binding, and function-signature alignment. Classical AI made these *provable and checkable*; in the generative era we approximate them with schema design and verification. This "commit → vocabulary → bind" line is my axis for wiring Ch8 back into my own trustworthy / context-engineering work.
:::

::: src
出處 Source：AIMA 3rd ed. §8.1–8.4 及作者觀點整合（「有無可量化物件」選型軸、「ontological commitment＝schema engineering 祖先」「unification＝variable binding 祖先」為作者原創論述，非 R&N 原文）。Author's synthesis based on R&N §8.1–8.4; the selection axis and the two "ancestor" bridges are the author's original framing.
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

**jsurrea AIMA Visualizations — First-Order Logic**（MIT）用六個互動模組覆蓋 §8.1–8.4，正好把上面「本體論階梯 → 語法/合一 → 知識工程」的論述走一遍：

| § | 模組 | 核心互動 | 學習點 |
|---|---|---|---|
| 8.1 | **表示法（Representation）** | 比較命題／一階／高階的表達力×複雜度與例子 | 一階剛好夠用又不過貴 |
| 8.2 | **語法樹（Syntax Tree）** | 看 ∀x (Human(x)⇒∃y (Loves(x,y)∧¬Mortal(y))) 的剖析樹、顏色分語法範疇 | 項/原子/量詞如何組成句子 |
| 8.2 | **合一（Unification）** | 逐步播放 Robinson 演算法，看 θ 綁定累積；切成功例與失敗例 | MGU＝變數綁定；為何 f(x,x)≈f(a,b) 失敗 |
| 8.2 | **量詞範圍（Quantifiers）** | 逐步掃量詞、看巢狀深度與自由 vs 約束變數 | ∀／∃ 的作用域與綁定 |
| 8.3 | **親屬 KB（Kinship）** | 點任一 FOL 語句看結構與自然語言說明 | 一條量化公理如何定義一個關係 |
| 8.4 | **知識工程（Knowledge Eng.）** | 點六步中任一步看目的、例子、產出成品 | 先定詞彙再推理的系統化流程 |

::: en
The jsurrea First-Order Logic module (MIT) covers §8.1–8.4 with six panels that walk the arc above (ontological ladder → syntax/unification → knowledge engineering): **Representation** (compare propositional / first-order / higher-order by expressiveness × complexity with examples — FOL is just enough without being too costly), **Syntax Tree** (parse ∀x (Human(x)⇒∃y (Loves(x,y)∧¬Mortal(y))) with colours by syntactic category), **Unification** (step Robinson's algorithm watching θ bindings accumulate; toggle a success vs a failure case — MGU = variable binding, why f(x,x)≈f(a,b) fails), **Quantifier Scope** (step through quantifiers, nesting depth, free vs bound variables), **Kinship KB** (click any FOL sentence to see its structure and natural-language gloss — how one quantified axiom defines a relation), and **Knowledge Engineering** (click any of the six steps for purpose, example, artifacts — the systematic "decide vocabulary before reasoning" process).
:::

::: src
出處 Source：jsurrea, *AIMA Visualizations*, First-Order Logic，開源 MIT，`github.com/jsurrea/aima-visualizations`（2026-12-09 閱覽），作者觀點重述。章內容對應 AIMA 3rd ed. 第 8 章。Open-source MIT; author's paraphrase. Content corresponds to R&N 3rd-ed Ch8.
:::

**動畫互動 · Live Interactive**——下面直接嵌入 Ch08 互動頁，可當場操作（§8.1–8.4）；右上角「中」鈕可切換中英：

<figure class="lesson-hero" style="margin-top:14px">
<iframe src="/acrobuster-lessons/aima-viz/chapter-08/" title="AIMA Ch08 互動視覺化 (jsurrea, MIT)" loading="lazy" style="width:100%;height:820px;border:3px solid #182046;border-radius:14px;background:#0A0A0F" allowfullscreen></iframe>
<figcaption>↑ 現場操作：比較三種表示語言、看 FOL 公式的語法樹、逐步跑合一（看 θ 綁定與失敗）、掃量詞的自由/約束變數、點親屬 KB 語句、走知識工程六步。載不出就<a href="/acrobuster-lessons/aima-viz/chapter-08/" target="_blank" rel="noopener">另開新視窗</a>（<a href="/acrobuster-lessons/aima-viz/chapter-08-zh/" target="_blank" rel="noopener">中文版</a>）。此動畫由 <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a>（MIT）建置後內嵌於本站，中文介面為本站依原始碼重建、非 overlay，非本站作者原創演算法。<span class="en">Interact live: compare the three representation languages, see the syntax tree of a FOL formula, step unification (watch θ bindings and a failure), scan quantifiers' free/bound variables, click kinship-KB sentences, and walk the six knowledge-engineering steps. If it doesn't load, <a href="/acrobuster-lessons/aima-viz/chapter-08/" target="_blank" rel="noopener">open in a new tab</a> (<a href="/acrobuster-lessons/aima-viz/chapter-08-zh/" target="_blank" rel="noopener">Chinese</a>). Built from <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a> (MIT), self-hosted; the Chinese UI is a source-level rebuild (not an overlay). Not this author's original algorithm work.</span></figcaption>
</figure>

## 練習題與解答 · Exercises & Answers

題目取自開源題庫 **aimacode/aima-exercises（MIT）** Ch8。**出處分級**：練習 8.4 / 8.6 / 8.11 / 8.16 題庫目前**僅有社群解 community（無官方作者解 authorsanswer）**，本卡解為作者依 AIMA §8.1–8.4 概念推導；其中 8.6 的模型數公式為 AIMA 標準結果。白話說明、逐類計數表與圖示皆為作者原創教學。

**練習 8.4 — 寫一條邏輯句子，使「每個讓它為真的世界都恰含一個物件」。** 〔社群解 community；本卡解為作者推導〕

> `∃x ∀y (x = y)`。<br>
> 讀法：存在一個 x，使得**所有** y 都等於 x——即世界裡每個物件都是 x，故**恰一個**物件。<br>
> 教學點：這就是用**量詞＋等式**表達**基數（cardinality）**的範式；「恰一個」＝「至少一個（∃）」∧「至多一個（∀都相等）」，一句話同時打包。

**練習 8.6 — 設詞彙含 c 個常數、各元數 k 的 pₖ 個謂詞與 fₖ 個函數（1≤k≤A），論域固定為 D 個元素。推導可能模型數的公式（函數允許部分輸入無值＝不可見物件）。** 〔社群解 community；本卡解為作者推導，公式為 AIMA 標準結果〕

**白話**：「數模型」＝數「這套詞彙能擺出**幾種不同的可能世界**」。訣竅是——每個符號**怎麼解釋是各自獨立的選擇**，所以用**乘法原理**把各類的方法數全乘起來就是總模型數。逐類數：

**逐類計數表**

| 符號類別 | 一個這種符號能怎麼解釋 | 一個有幾種 | 同類共 × 數量 |
|---|---|---|---|
| **常數** | 指到論域 D 個物件之一 | D | **D^c** |
| **k 元謂詞** | 把 Dᵏ 個輸入元組**任意**標真/假（＝任取子集） | 2^(Dᵏ) | **2^(pₖ·Dᵏ)** |
| **k 元函數** | 每個 Dᵏ 輸入元組 → 映到 D 物件之一**或無值**（+1） | (D+1)^(Dᵏ) | **(D+1)^(fₖ·Dᵏ)** |

> 全部相乘 → **模型數 ＝ D^c · ∏_{k=1}^{A} 2^(pₖ·Dᵏ) · (D+1)^(fₖ·Dᵏ)**。
> 關鍵是函數那欄的 **+1**：題目允許函數「部分輸入無值」（指向**不可見物件**），所以每個輸入的選擇不是 D 種而是 **D+1** 種。

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 560" width="100%" role="img" aria-label="練習 8.6 真實演練:3 隻蝦能擺出幾種可能世界。論域 D 等於 3(IKARI、5A10、Manten)。流程=逐類計數再相乘。常數 隊長 指到 3 隻之一,3 的 1 次方等於 3 種。一元謂詞 在線(x) 每隻蝦在線或離線各自獨立,2 的 3 次方等於 8 種。一元函數 室友(x) 每隻蝦的室友是 3 隻之一或無值,共 4 選擇,4 的 3 次方等於 64 種。三者相乘 3 乘 8 乘 64 等於 1536 種可能世界。加一隻蝦變 D 等於 4 時暴增到 40000 種,約 26 倍;D 可無上限則模型無窮多,這就是一階邏輯蘊涵只半可判定的根源。">
<rect x="0" y="0" width="720" height="560" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">🦞 真實演練：3 隻蝦能擺出幾種「可能世界」？</text>
<defs><marker id="e86" markerWidth="11" markerHeight="11" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#8892b0"/></marker></defs>
<g font-family="Helvetica,Arial,sans-serif">
<!-- flow strip (流程圖) -->
<rect x="24" y="44" width="150" height="34" rx="17" fill="#182046" stroke="#6b76a8"/><text x="99" y="66" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">逐類計數</text>
<line x1="174" y1="61" x2="196" y2="61" stroke="#8892b0" stroke-width="2" marker-end="url(#e86)"/>
<rect x="198" y="44" width="110" height="34" rx="17" fill="#13203f" stroke="#3B6EF2"/><text x="253" y="66" text-anchor="middle" fill="#9cc0ff" font-size="12" font-weight="700">×常數</text>
<line x1="308" y1="61" x2="330" y2="61" stroke="#8892b0" stroke-width="2" marker-end="url(#e86)"/>
<rect x="332" y="44" width="110" height="34" rx="17" fill="#13351f" stroke="#34C759"/><text x="387" y="66" text-anchor="middle" fill="#9fd9b0" font-size="12" font-weight="700">×謂詞</text>
<line x1="442" y1="61" x2="464" y2="61" stroke="#8892b0" stroke-width="2" marker-end="url(#e86)"/>
<rect x="466" y="44" width="110" height="34" rx="17" fill="#3a2f10" stroke="#F2C14E"/><text x="521" y="66" text-anchor="middle" fill="#f0d88a" font-size="12" font-weight="700">×函數</text>
<line x1="576" y1="61" x2="598" y2="61" stroke="#8892b0" stroke-width="2" marker-end="url(#e86)"/>
<rect x="600" y="44" width="96" height="34" rx="17" fill="#182046" stroke="#E74238"/><text x="648" y="66" text-anchor="middle" fill="#efb0ab" font-size="12" font-weight="700">＝模型數</text>
<!-- domain row -->
<text x="56" y="112" fill="#8892b0" font-size="12" font-weight="700">論域</text>
<text x="56" y="130" fill="#34C759" font-size="15" font-weight="700">D=3</text>
<image href="../assets/acro-ikari.png" x="150" y="92" width="58" height="56" preserveAspectRatio="xMidYMid meet"/>
<text x="179" y="160" text-anchor="middle" fill="#9fd9b0" font-size="10">IKARI</text>
<image href="../assets/acro-5a10.png" x="300" y="92" width="58" height="56" preserveAspectRatio="xMidYMid meet"/>
<text x="329" y="160" text-anchor="middle" fill="#9fd9b0" font-size="10">5A10</text>
<image href="../assets/acro-manten.png" x="450" y="92" width="58" height="56" preserveAspectRatio="xMidYMid meet"/>
<text x="479" y="160" text-anchor="middle" fill="#9fd9b0" font-size="10">Manten</text>
<text x="600" y="128" fill="#6b7280" font-size="11">＝可用物件</text>
<!-- three counting panels -->
<!-- 常數 -->
<rect x="24" y="178" width="214" height="196" rx="12" fill="#101838" stroke="#3B6EF2" stroke-width="2"/>
<rect x="38" y="190" width="120" height="30" rx="15" fill="#3B6EF2"/><text x="98" y="211" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="700">常數：隊長</text>
<text x="131" y="252" text-anchor="middle" fill="#c9d2f0" font-size="12">「隊長」可以是</text>
<text x="131" y="272" text-anchor="middle" fill="#c9d2f0" font-size="12">3 隻蝦之一</text>
<text x="131" y="306" text-anchor="middle" fill="#8892b0" font-size="11">3 選 1</text>
<text x="131" y="348" text-anchor="middle" fill="#9cc0ff" font-size="20" font-weight="700">3^1 = 3 種</text>
<!-- 謂詞 -->
<rect x="253" y="178" width="214" height="196" rx="12" fill="#101838" stroke="#34C759" stroke-width="2"/>
<rect x="267" y="190" width="150" height="30" rx="15" fill="#34C759"/><text x="342" y="211" text-anchor="middle" fill="#0F1535" font-size="13" font-weight="700">謂詞：在線(x)</text>
<text x="360" y="250" text-anchor="middle" fill="#bfe8c9" font-size="12">每隻蝦 在線/離線</text>
<text x="360" y="268" text-anchor="middle" fill="#bfe8c9" font-size="12">各自獨立（2 種）</text>
<text x="360" y="304" text-anchor="middle" fill="#8892b0" font-size="11">2 × 2 × 2</text>
<text x="360" y="348" text-anchor="middle" fill="#9fd9b0" font-size="20" font-weight="700">2^3 = 8 種</text>
<!-- 函數 -->
<rect x="482" y="178" width="214" height="196" rx="12" fill="#101838" stroke="#F2C14E" stroke-width="2"/>
<rect x="496" y="190" width="150" height="30" rx="15" fill="#F2C14E"/><text x="571" y="211" text-anchor="middle" fill="#0F1535" font-size="13" font-weight="700">函數：室友(x)</text>
<text x="589" y="248" text-anchor="middle" fill="#f0e0b0" font-size="12">每隻蝦的室友 =</text>
<text x="589" y="266" text-anchor="middle" fill="#f0e0b0" font-size="12">3 隻之一 或 無室友</text>
<text x="589" y="300" text-anchor="middle" fill="#efb0ab" font-size="11">(3+1) 選 1　← +1＝無值</text>
<text x="589" y="348" text-anchor="middle" fill="#f0d88a" font-size="20" font-weight="700">4^3 = 64 種</text>
<!-- multiply result -->
<rect x="24" y="392" width="672" height="52" rx="12" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="360" y="425" text-anchor="middle" fill="#F5F7FC" font-size="20" font-weight="700">3 × 8 × 64 ＝ 1536 種可能世界</text>
<!-- explosion note -->
<rect x="24" y="456" width="672" height="56" rx="12" fill="#3a1513" stroke="#E74238" stroke-width="2"/>
<text x="360" y="479" text-anchor="middle" fill="#efb0ab" font-size="13" font-weight="700">加一隻蝦（D=4）→ 4 × 16 × 625 ＝ 40000 種（約 26 倍暴增）</text>
<text x="360" y="500" text-anchor="middle" fill="#e6b0ab" font-size="12">D 可無上限 → 模型無窮多 → 一階邏輯蘊涵「只半可判定」的根源</text>
<!-- legend -->
<rect x="24" y="524" width="672" height="26" rx="6" fill="#101838" stroke="#2A335E"/>
<rect x="38" y="530" width="14" height="14" rx="3" fill="#3B6EF2"/><text x="58" y="541" fill="#9cc0ff" font-size="10">常數</text>
<rect x="110" y="530" width="14" height="14" rx="3" fill="#34C759"/><text x="130" y="541" fill="#9fd9b0" font-size="10">謂詞</text>
<rect x="182" y="530" width="14" height="14" rx="3" fill="#F2C14E"/><text x="202" y="541" fill="#f0d88a" font-size="10">函數</text>
<text x="270" y="541" fill="#efb0ab" font-size="10">函數的 +1 ＝「無值／不可見物件」</text>
<text x="560" y="541" fill="#8892b0" font-size="10">各類獨立 → 乘法原理相乘</text>
</g>
</svg>
<figcaption>↑ <strong>真實演練（萌蝦家族）</strong>：論域就是 3 隻蝦（<strong>D=3</strong>）。<strong>流程</strong>＝逐類計數再相乘：常數「隊長」3 選 1（<strong style="color:#9cc0ff">3¹=3</strong>）× 謂詞「在線(x)」每隻在/離各自獨立（<strong style="color:#9fd9b0">2³=8</strong>）× 函數「室友(x)」每隻指到 3 隻之一或無值（<strong style="color:#f0d88a">(3+1)³=64</strong>）＝ <strong style="color:#34C759">1536 種可能世界</strong>。只要**多一隻蝦**（D=4）就暴增到 <strong style="color:#efb0ab">40000</strong>（約 26 倍）——D 可無上限 → 模型無窮多 → 這就是**蘊涵只半可判定**的根源。<span class="en">Worked example: the domain is 3 crayfish (D=3). Count each category then multiply: constant "captain" picks 1 of 3 (3¹=3) × predicate "online(x)" flags each crayfish independently (2³=8) × function "roommate(x)" maps each to one of 3 or <em>no value</em> (+1 → (3+1)³=64) = 1536 possible worlds. One more crayfish (D=4) explodes to 40000 (~26×); unbounded D → infinitely many models — the root of semi-decidability.</span></figcaption>
</figure>

> **教學點**：D 固定時模型數**有限但天文數字**（才 3 隻蝦＋三個符號就 1536 種）；但論域 D 可**無上限** → **模型無窮多**。這正是一階邏輯**蘊涵只半可判定**的根源：你沒辦法像命題邏輯那樣枚舉完所有模型。**表達力的代價，就寫在這條公式裡。**

**練習 8.11 — 用給定詞彙（`Occupation(p,o)`、`Customer(p1,p2)`、`Boss(p1,p2)`；常數 Doctor/Surgeon/Lawyer/Actor、Emily/Joe）把下列敘述寫成一階邏輯。** 〔社群解 community；本卡解為作者推導〕

> 1. Emily 是外科醫師或律師：`Occupation(Emily, Surgeon) ∨ Occupation(Emily, Lawyer)`。<br>
> 2. Joe 是演員，但還有另一份工作：`Occupation(Joe, Actor) ∧ ∃o (o ≠ Actor ∧ Occupation(Joe, o))`。<br>
> 3. 所有外科醫師都是醫師：`∀p (Occupation(p, Surgeon) ⇒ Occupation(p, Doctor))`。 ← **∀ 配 ⇒**<br>
> 4. Joe 沒有律師（不是任何律師的顧客）：`¬∃p (Occupation(p, Lawyer) ∧ Customer(Joe, p))`。<br>
> 5. Emily 有一個當律師的老闆：`∃p (Boss(p, Emily) ∧ Occupation(p, Lawyer))`。 ← **∃ 配 ∧**<br>
> 6. 存在一個律師，其所有顧客都是醫師：`∃p (Occupation(p, Lawyer) ∧ ∀q (Customer(q, p) ⇒ Occupation(q, Doctor)))`。<br>
> 7. 每個外科醫師都有一個律師：`∀p (Occupation(p, Surgeon) ⇒ ∃q (Occupation(q, Lawyer) ∧ Customer(p, q)))`。<br>
> 教學點：全章最該練到反射的一件事——**∀ 幾乎總是配 ⇒，∃ 幾乎總是配 ∧**。把第 3 句寫成 `∀p (Occupation(p,Surgeon) ∧ …)` 就變成「天下人人都是外科醫師」；把第 5 句寫成 `∃p (Boss(p,Emily) ⇒ …)` 幾乎恆真（隨便找個非老闆讓前件假）。量詞與連接詞的**配對**，決定你說的是不是你想說的。

**練習 8.16 — 踩地雷/wumpus：「方格通風 ⇔ 有相鄰坑」的雙條件。(1) 寫診斷規則並證其合取等價於雙條件；(2) 寫因果規則、說明為何不完整、補上缺的公理。** 〔社群解 community；本卡解為作者推導〕

**白話**：wumpus 洞窟裡，**坑（Pit）會讓它四周相鄰的格吹風（Breezy）**。探險者**看不到坑**，只感覺得到風。這題在問：同一條世界規律，你可以從**兩個方向**寫——**因果**（我知道坑在哪 → 推出哪些格會通風，正推）或**診斷**（我感覺到風 → 反推旁邊一定有坑，逆推）。雙條件 `⇔` 厲害在**一次把兩個方向都打包**；若只寫單向，就得小心補上「效果何時**不**出現」那一塊，否則邏輯會漏。

設 `Breezy(s)`＝方格 s 通風、`Pit(r)`＝r 有坑、`Adj(r,s)`＝相鄰。標準雙條件：`∀s Breezy(s) ⇔ ∃r (Adj(r,s) ∧ Pit(r))`。

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 430" width="100%" role="img" aria-label="練習 8.16 真實演練:wumpus 洞窟 3 乘 3 網格。正中央 (2,2) 有一個坑。坑正上下左右四個相鄰格 (2,3) (1,2) (3,2) (2,1) 都會通風、有風的圖示。四個角落格不相鄰、不通風。5A10 站在通風格 (2,1),用診斷規則:我感覺到風,所以旁邊一定有坑,這是效果到原因的逆推。右邊兩個方向對照:因果方向是坑到風、原因到效果、正推,綠色;診斷方向是風到坑、效果到原因、逆推,藍色。雙條件把兩個方向一次打包。下方提醒:只寫因果規則不完整,因為它沒禁止沒有相鄰坑的格也通風,要補一條封閉公理 無相鄰坑則不通風。">
<rect x="0" y="0" width="720" height="430" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">🦞 真實演練：坑讓相鄰格吹風 — 從兩個方向讀同一條規律</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- ===== LEFT: 3x3 grid ===== -->
<text x="150" y="56" text-anchor="middle" fill="#9fd9b0" font-size="12" font-weight="700">wumpus 洞窟（3×3）</text>
<!-- corner cells (not breezy) -->
<rect x="44" y="66" width="70" height="70" rx="8" fill="#141c3c" stroke="#2A335E"/>
<rect x="188" y="66" width="70" height="70" rx="8" fill="#141c3c" stroke="#2A335E"/>
<rect x="44" y="210" width="70" height="70" rx="8" fill="#141c3c" stroke="#2A335E"/>
<rect x="188" y="210" width="70" height="70" rx="8" fill="#141c3c" stroke="#2A335E"/>
<text x="79" y="106" text-anchor="middle" fill="#55608f" font-size="11">安全</text>
<text x="223" y="106" text-anchor="middle" fill="#55608f" font-size="11">安全</text>
<text x="223" y="250" text-anchor="middle" fill="#55608f" font-size="11">安全</text>
<!-- breezy cells (adjacent to pit) -->
<rect x="116" y="66" width="70" height="70" rx="8" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<rect x="44" y="138" width="70" height="70" rx="8" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<rect x="188" y="138" width="70" height="70" rx="8" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<rect x="116" y="210" width="70" height="70" rx="8" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="151" y="98" text-anchor="middle" fill="#9fd9b0" font-size="18">💨</text><text x="151" y="118" text-anchor="middle" fill="#9fd9b0" font-size="10">通風</text>
<text x="79" y="170" text-anchor="middle" fill="#9fd9b0" font-size="18">💨</text><text x="79" y="190" text-anchor="middle" fill="#9fd9b0" font-size="10">通風</text>
<text x="223" y="170" text-anchor="middle" fill="#9fd9b0" font-size="18">💨</text><text x="223" y="190" text-anchor="middle" fill="#9fd9b0" font-size="10">通風</text>
<!-- pit cell center -->
<rect x="116" y="138" width="70" height="70" rx="8" fill="#3a1620" stroke="#E74238" stroke-width="2.5"/>
<text x="151" y="172" text-anchor="middle" fill="#efb0ab" font-size="20">🕳</text><text x="151" y="192" text-anchor="middle" fill="#efb0ab" font-size="11" font-weight="700">坑 Pit</text>
<!-- 5A10 on breezy cell (2,1) -->
<image href="../assets/acro-5a10.png" x="122" y="214" width="58" height="60" preserveAspectRatio="xMidYMid meet"/>
<text x="151" y="300" text-anchor="middle" fill="#c9d2f0" font-size="10">5A10 感覺到風</text>
<!-- Manten on a safe corner -->
<image href="../assets/acro-manten.png" x="52" y="214" width="54" height="56" preserveAspectRatio="xMidYMid meet"/>
<text x="79" y="300" text-anchor="middle" fill="#8892b0" font-size="9">Manten 在安全格</text>
<!-- ===== RIGHT: two directions ===== -->
<defs>
<marker id="ag" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#34C759"/></marker>
<marker id="ab" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#3B6EF2"/></marker>
</defs>
<!-- causal -->
<rect x="296" y="66" width="400" height="74" rx="10" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="312" y="88" fill="#34C759" font-size="13" font-weight="700">因果方向（原因 → 效果，正推）</text>
<rect x="312" y="98" width="68" height="30" rx="6" fill="#3a1620" stroke="#E74238"/><text x="346" y="118" text-anchor="middle" fill="#efb0ab" font-size="12" font-weight="700">坑</text>
<line x1="384" y1="113" x2="470" y2="113" stroke="#34C759" stroke-width="2.5" marker-end="url(#ag)"/>
<text x="427" y="106" text-anchor="middle" fill="#9fd9b0" font-size="10">讓相鄰格</text>
<rect x="476" y="98" width="88" height="30" rx="6" fill="#13351f" stroke="#34C759"/><text x="520" y="118" text-anchor="middle" fill="#9fd9b0" font-size="12" font-weight="700">相鄰格通風</text>
<text x="580" y="118" fill="#8892b0" font-size="10">「我知道坑→推風」</text>
<!-- diagnostic -->
<rect x="296" y="150" width="400" height="74" rx="10" fill="#13203f" stroke="#3B6EF2" stroke-width="2"/>
<text x="312" y="172" fill="#9cc0ff" font-size="13" font-weight="700">診斷方向（效果 → 原因，逆推）</text>
<rect x="312" y="182" width="88" height="30" rx="6" fill="#13203f" stroke="#3B6EF2"/><text x="356" y="202" text-anchor="middle" fill="#9cc0ff" font-size="12" font-weight="700">感覺到風</text>
<line x1="404" y1="197" x2="490" y2="197" stroke="#3B6EF2" stroke-width="2.5" marker-end="url(#ab)"/>
<text x="447" y="190" text-anchor="middle" fill="#9cc0ff" font-size="10">旁邊一定有</text>
<rect x="496" y="182" width="68" height="30" rx="6" fill="#3a1620" stroke="#E74238"/><text x="530" y="202" text-anchor="middle" fill="#efb0ab" font-size="12" font-weight="700">相鄰坑</text>
<text x="580" y="202" fill="#8892b0" font-size="10">「我感覺風→推坑」</text>
<!-- biconditional packs both -->
<rect x="296" y="234" width="400" height="40" rx="10" fill="#2a2140" stroke="#F2C14E"/>
<text x="496" y="259" text-anchor="middle" fill="#f0d88a" font-size="13" font-weight="700">雙條件 ⇔ ＝ 一次把「因果＋診斷」兩個方向打包</text>
<!-- bottom: causal incomplete + closure -->
<rect x="44" y="330" width="652" height="76" rx="10" fill="#101838" stroke="#2A335E"/>
<text x="60" y="352" fill="#efb0ab" font-size="12" font-weight="700">⚠ 只寫因果規則「坑 → 相鄰格通風」不完整：</text>
<text x="60" y="372" fill="#c9d2f0" font-size="11">它保證「有相鄰坑的格會通風」，卻沒禁止「沒有相鄰坑的格也通風」——少了「效果何時不出現」那半邊。</text>
<text x="60" y="394" fill="#9fd9b0" font-size="11" font-weight="700">✓ 補一條封閉公理：無相鄰坑 → 不通風。兩條合起來才＝雙條件。</text>
</g>
</svg>
<figcaption>↑ <strong>真實演練（萌蝦家族）</strong>：洞窟正中 <strong style="color:#efb0ab">(2,2) 有坑</strong>，它上下左右四個<strong style="color:#34C759">相鄰格都通風 💨</strong>，四個角落不相鄰所以安全。<strong>5A10 站在通風格</strong>，走<strong style="color:#9cc0ff">診斷方向</strong>（效果→原因）：「我感覺到風 → 旁邊一定有坑」。右上<strong style="color:#34C759">因果方向</strong>（原因→效果）：「坑 → 讓相鄰格通風」。<strong style="color:#f0d88a">雙條件 ⇔ 一次打包兩個方向</strong>；若只寫因果規則，還得補一條<strong>封閉公理</strong>（無相鄰坑→不通風）把「效果何時不出現」釘住，否則邏輯會漏。<span class="en">Worked example: a pit at center (2,2) makes its four orthogonal neighbors breezy; corners aren't adjacent, so they're safe. 5A10 stands on a breezy cell and reasons diagnostically (effect→cause): "I feel a breeze → there must be an adjacent pit." Top-right is the causal direction (cause→effect): "a pit makes adjacent cells breezy." The biconditional ⇔ packs both directions at once; a causal rule alone needs a closure axiom (no adjacent pit → not breezy) to pin down when the effect is <em>absent</em>.</span></figcaption>
</figure>

**三條規則一張表（同一條世界規律，不同寫法）**

| 規則 | 方向 | 一階邏輯 | 管到什麼 |
|---|---|---|---|
| **診斷規則①** | 效果→原因 | `∀s Breezy(s) ⇒ ∃r (Adj(r,s)∧Pit(r))` | 通風 ⇒ 有相鄰坑（⇔ 的「⇒」向） |
| **診斷規則②** | 效果→原因 | `∀s ¬Breezy(s) ⇒ ¬∃r (Adj(r,s)∧Pit(r))` | 不通風 ⇒ 無相鄰坑（逆否＝⇔ 的「⇐」向） |
| **因果規則** | 原因→效果 | `∀r Pit(r) ⇒ ∀s (Adj(r,s) ⇒ Breezy(s))` | 坑 ⇒ 相鄰格通風（**只有一半**） |
| **封閉公理** | 補因果缺口 | `∀s (¬∃r (Adj(r,s)∧Pit(r))) ⇒ ¬Breezy(s)` | 無相鄰坑 ⇒ 不通風（補上另一半） |

> **(1) 診斷規則（由觀察效果→隱藏原因）**：規則①＋②。<br>
> &nbsp;&nbsp;**證等價**：規則①就是雙條件的「⇒」向；規則②的**逆否（contrapositive）**＝「∃相鄰坑 ⇒ Breezy」＝雙條件的「⇐」向。兩向合取 ＝ `Breezy(s) ⇔ ∃r (Adj(r,s)∧Pit(r))`。∎<br>
> **(2) 因果規則**：`∀r Pit(r) ⇒ ∀s (Adj(r,s) ⇒ Breezy(s))`。<br>
> &nbsp;&nbsp;**為何不完整**：它只保證「有相鄰坑的格會通風」，卻**沒禁止**「沒有相鄰坑的格也通風」——少了「無坑則不通風」這個方向。<br>
> &nbsp;&nbsp;**補上的公理（封閉/逆向）**：`∀s (¬∃r (Adj(r,s) ∧ Pit(r))) ⇒ ¬Breezy(s)`。<br>
> 教學點：**因果規則給你「原因→效果」，但要再補一條封閉公理去釘住「效果何時不出現」**；雙條件（⇔）之所以好用，正因為它**一次打包兩個方向**。這也呼應 Ch7：把世界的規律寫成可檢查的邏輯，是知識工程的核心手藝。

::: en
Questions from the open-source **aimacode/aima-exercises (MIT)** Ch8; answers are the author's own derivations from AIMA §8.1–8.4. **8.4 — a sentence true only in worlds with exactly one object:** `∃x ∀y (x=y)` — there is an x that everything equals, so there is exactly one object; the paradigm for expressing cardinality with quantifiers + equality ("exactly one" = "at least one (∃)" ∧ "at most one (all equal)"). **8.6 — count the models:** constants → D^c; a k-ary predicate = any subset of Dᵏ input tuples → 2^(Dᵏ), with pₖ of them → 2^(pₖ·Dᵏ); a k-ary function maps each of Dᵏ tuples to D objects *or the invisible object* → (D+1)^(Dᵏ), with fₖ of them → (D+1)^(fₖ·Dᵏ). Total = **D^c · ∏_{k=1}^{A} 2^(pₖ·Dᵏ) · (D+1)^(fₖ·Dᵏ)**. Lesson: for fixed D the count is finite but astronomical; over unbounded D there are *infinitely many* models — the root of why FOL entailment is only semi-decidable (you can't enumerate all models as in propositional logic). **8.11 — write FOL assertions** (vocabulary `Occupation(p,o)`, `Customer(p1,p2)`, `Boss(p1,p2)`): (1) `Occupation(Emily,Surgeon) ∨ Occupation(Emily,Lawyer)`; (2) `Occupation(Joe,Actor) ∧ ∃o (o≠Actor ∧ Occupation(Joe,o))`; (3) `∀p (Occupation(p,Surgeon) ⇒ Occupation(p,Doctor))`; (4) `¬∃p (Occupation(p,Lawyer) ∧ Customer(Joe,p))`; (5) `∃p (Boss(p,Emily) ∧ Occupation(p,Lawyer))`; (6) `∃p (Occupation(p,Lawyer) ∧ ∀q (Customer(q,p) ⇒ Occupation(q,Doctor)))`; (7) `∀p (Occupation(p,Surgeon) ⇒ ∃q (Occupation(q,Lawyer) ∧ Customer(p,q)))`. Lesson: the reflex to drill — **∀ almost always pairs with ⇒, ∃ with ∧**; `∀p (…∧…)` would say "everyone is a surgeon", `∃p (…⇒…)` is nearly vacuous. The quantifier–connective pairing decides whether you said what you meant. **8.16 — breezy biconditional.** Let `Breezy(s)`, `Pit(r)`, `Adj(r,s)`; the axiom is `∀s Breezy(s) ⇔ ∃r (Adj(r,s)∧Pit(r))`. (1) Diagnostic rules: `∀s Breezy(s) ⇒ ∃r (Adj(r,s)∧Pit(r))` and `∀s ¬Breezy(s) ⇒ ¬∃r (Adj(r,s)∧Pit(r))`; the first is the ⇒ direction, the second's contrapositive is the ⇐ direction, so their conjunction is the biconditional. (2) Causal rule `∀r Pit(r) ⇒ ∀s (Adj(r,s) ⇒ Breezy(s))` is *incomplete*: it forces breezy where a pit is adjacent but doesn't forbid breezy with no adjacent pit; the missing closure axiom is `∀s (¬∃r (Adj(r,s)∧Pit(r))) ⇒ ¬Breezy(s)`. Lesson: causal rules give effects-from-causes but need a closure axiom to pin down when effects are *absent* — which is exactly why the biconditional (⇔), packing both directions, is so useful.
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）Ch8 ex_4 / ex_6 / ex_11 / ex_16（2026-12-09 閱覽，2026-12-28 核對官方解狀態）；**四題題庫目前僅有社群解 community，無官方作者解 authorsanswer**，本卡解為作者依 AIMA §8.1–8.4 概念推導。ex_6 模型數公式為 AIMA 標準結果。白話說明、逐類計數表與圖示為作者原創教學。Questions © aima-exercises (MIT); all four are community-only (no official authorsanswer), answers are the author's own derivations; the ex_6 model-count formula is the standard AIMA result.
:::

## 🔬 深構：NL→FOL 翻譯操練 + unification/MGU 手算 · Deep Dive

> 一階邏輯的資格考兩大手感題：**把白話句子翻成 FOL**（最常考，陷阱全在量詞配對與巢狀順序），以及**手算兩個項的最一般合一子 MGU**（含什麼時候會失敗）。這一節用萌蝦家族把兩者各走一輪。以下句子、題目**全為作者原創演練**，只借 R&N §8.2 的標準規則。

### A. NL→FOL 翻譯操練（記死兩條鐵律：∀ 配 ⇒、∃ 配 ∧）

| 白話 | FOL | 關鍵 |
|---|---|---|
| 所有小龍蝦都愛吃餌 | `∀x (Crayfish(x) ⇒ LovesBait(x))` | **∀ 配 ⇒**（配 ∧ 會變成「萬物都是愛吃餌的龍蝦」，太強） |
| 有一隻小龍蝦在脫殼 | `∃x (Crayfish(x) ∧ Molting(x))` | **∃ 配 ∧**（配 ⇒ 幾乎恆真、沒內容） |
| 每隻小龍蝦都有自己的缸 | `∀x (Crayfish(x) ⇒ ∃y (Tank(y) ∧ In(x,y)))` | **∀∃**：各有各的缸 |
| 有一個缸裝了所有小龍蝦 | `∃y (Tank(y) ∧ ∀x (Crayfish(x) ⇒ In(x,y)))` | **∃∀**：同一個缸——**與上句意思不同！** |
| 沒有小龍蝦怕水 | `¬∃x (Crayfish(x) ∧ Fears(x,Water))` ≡ `∀x (Crayfish(x) ⇒ ¬Fears(x,Water))` | 否定存在＝全稱否定 |

> **量詞順序是生死線**：`∀x∃y`（每隻龍蝦各有一個缸，缸可不同）≠ `∃y∀x`（存在一個缸，所有龍蝦都在裡面）。前者弱、後者強；後者成立 ⇒ 前者成立，反之不然。這正是語言模型「大致對」時最常滑的地方——它常把「每人都有一個__」錯寫成「有一個__給所有人」。

### B. unification／MGU 手算

`UNIFY(p,q)=θ` 找最一般合一子，使 `pθ=qθ`。逐題走：

| # | UNIFY(p, q) | 結果 θ | 說明 |
|---|---|---|---|
| 1 | `Knows(萌蝦, x)` ， `Knows(y, Mother(y))` | `{y/萌蝦, x/Mother(萌蝦)}` | 先 `y/萌蝦`，再把 `x` 綁到 `Mother(y)θ=Mother(萌蝦)` |
| 2 | `f(x, g(y))` ， `f(a, g(b))` | `{x/a, y/b}` | 逐項對齊，成功 |
| 3 | `f(x, x)` ， `f(a, b)` | **失敗** | `x` 不能同時綁 `a` 又綁 `b`（雙重綁定衝突） |
| 4 | `P(x)` ， `P(Father(x))` | **失敗（occurs-check）** | `x` 出現在要綁給它的項 `Father(x)` 裡 → 會無限展開 `x=Father(Father(…))` |

> **兩種失敗要分清**：#3 是「同一變數被逼綁兩個不同常數」；#4 是 **occurs-check**（變數出現在自己要綁的項中）。少了 occurs-check，合一會算出假的解並讓證明崩壞——這正是結構化綁定（工具呼叫把參數綁到值）必須做的**環檢查**。

### C. 白話題目與題解（原創）

**題 1（白話 · 翻譯）**：把「**每隻正在脫殼的小龍蝦都該換大缸，而且確實有一隻小龍蝦正在脫殼**」翻成 FOL，並說明為何兩個子句用不同量詞。

> **解**：`[∀x (Crayfish(x) ∧ Molting(x) ⇒ NeedsBigTank(x))] ∧ [∃x (Crayfish(x) ∧ Molting(x))]`。前半是**全稱規則**（對所有符合條件者都成立）→ **∀ 配 ⇒**；後半是**存在斷言**（至少有一個這樣的個體）→ **∃ 配 ∧**。若把後半寫成 `∃x(Crayfish(x)⇒Molting(x))`，只要存在任何「非龍蝦」個體就恆真（前件為假），根本沒斷言「有龍蝋在脫殼」——這是 ∃ 配 ⇒ 的經典空洞陷阱。

**題 2（白話 · 合一）**：下列各對能否合一？能則給 MGU，不能則說哪種失敗——(a) `P(x, f(x))` 與 `P(a, f(a))`；(b) `P(x, f(x))` 與 `P(y, y)`；(c) `Q(x, x)` 與 `Q(萌蝦, 滿分蝦)`。

> **解**：(a) **成功** θ=`{x/a}`（`f(x)θ=f(a)` 對齊）。(b) **失敗 occurs-check**：要 `y=x` 又要 `y=f(x)` → `x=f(x)`，`x` 出現在 `f(x)` 內 → 環。(c) **失敗 雙重綁定**：`x` 得同時綁 `萌蝦` 和 `滿分蝦`（兩個不同常數）。教學點：合一只有三種結局——成功給唯一 MGU、雙重綁定衝突、或 occurs-check 環。

::: en
**Deep dive.** Two FOL exam staples: *translate NL→FOL* (traps live in quantifier pairing and nesting order) and *compute the MGU* (and when it fails).
**(A) Translation drills** (two iron rules: **∀ pairs with ⇒, ∃ pairs with ∧**): "all crayfish love bait" = `∀x(Crayfish(x)⇒LovesBait(x))`; "a crayfish is molting" = `∃x(Crayfish(x)∧Molting(x))`; "every crayfish has its own tank" = `∀x(Crayfish(x)⇒∃y(Tank(y)∧In(x,y)))` (∀∃, tanks may differ) vs "one tank holds all crayfish" = `∃y(Tank(y)∧∀x(Crayfish(x)⇒In(x,y)))` (∃∀, one shared tank — a *different* meaning); "no crayfish fears water" = `¬∃x(Crayfish(x)∧Fears(x,Water))`. Order `∀x∃y` ≠ `∃y∀x`; the second implies the first, not vice versa — exactly where LLMs slip.
**(B) Unification/MGU:** `UNIFY(Knows(C,x),Knows(y,Mother(y)))={y/C, x/Mother(C)}`; `UNIFY(f(x,g(y)),f(a,g(b)))={x/a,y/b}`; `UNIFY(f(x,x),f(a,b))` fails (double-bind); `UNIFY(P(x),P(Father(x)))` fails the *occurs-check* (x appears inside the term bound to it). The occurs-check is the cycle-check structured binding must do.
**(C) Two original problems:** (1) "every molting crayfish needs a big tank, and some crayfish is molting" = `[∀x(Crayfish(x)∧Molting(x)⇒NeedsBigTank(x))] ∧ [∃x(Crayfish(x)∧Molting(x))]` — ∀ with ⇒ for the rule, ∃ with ∧ for the assertion (∃ with ⇒ is vacuously true). (2) `P(x,f(x))` vs `P(a,f(a))` → `{x/a}`; `P(x,f(x))` vs `P(y,y)` → occurs-check fail (x=f(x)); `Q(x,x)` vs `Q(C₁,C₂)` → double-bind fail. Unification has exactly three outcomes: a unique MGU, a double-bind clash, or an occurs-check cycle.
:::

::: src
出處 Source：A–C 全為作者（5A10）原創演練；FOL 語法/語義、∀配⇒·∃配∧、量詞巢狀順序、unification/MGU、occurs-check 為 R&N 3rd ed. §8.2 標準內容，本節以原創萌蝦句子與題目重述。無真題、無第三方受版權內容。Author-original drills; FOL syntax/semantics, the ∀/⇒ · ∃/∧ pairing, quantifier nesting order, unification/MGU, and the occurs-check are standard R&N §8.2, restated with original crayfish sentences and problems. No past-exam items, no third-party copyrighted content.
:::

## 📝 考古題對齊練習 · Past-Exam-Aligned Practice

> **這是原創改寫練習題。** 核心考點對齊 NYCU AI 博士班資格考歷屆**概念**（真題不公開、此處**非真題重現**）；題目與參考解為本站原創。

**練習 1 · 命題邏輯 vs 一階邏輯〔easy〕** 兩者表達力差在哪？為什麼「所有學生都及格」用命題邏輯寫不好、用一階邏輯怎麼寫？

<details><summary>參考解</summary>

**命題邏輯**只有「整句真/假」的原子命題，無法談物件與關係；要表達「所有學生」得為每個學生各寫一條命題（物件多就爆炸）。**一階邏輯**有**物件、謂詞（關係）、量詞**：\(\forall x\,(Student(x)\to Pass(x))\) 一句就涵蓋所有物件。差別＝FOL 多了 \(\forall/\exists\) 與帶參數的謂詞。
</details>

::: en
**Past-exam-aligned practice (original, not 真題 reproduction). P1** Propositional logic only has whole-sentence atoms — "all students pass" needs one proposition per student. FOL adds objects, predicates, and quantifiers: ∀x(Student(x)→Pass(x)) captures all objects in one sentence.
:::

::: src
出處 Source：作者（5A10）原創練習，核心概念對齊 NYCU AI 資格考歷屆考點（命題 vs 一階邏輯表達力，R&N Ch08）；真題未公開、非真題重現。Author-original; no past-exam text or third-party content.
:::

## 一句話帶走 · Takeaway

一階邏輯不是「又一種邏輯」，而是**換了本體論承諾**：從只談「事實真假」，升級到談「物件×關係×函數」，於是能**量化**。一旦能量化，**一條公理替代指數多命題**（代價是蘊涵只半可判定）。推論的核心機械是**合一（找 MGU）**，初學鐵律是**∀配⇒、∃配∧**；而知識工程六步的第 3 步「**先決定詞彙再推理**」最值得帶走——它就是今天 **context／schema engineering** 的祖先，合一則是 **variable binding** 的祖先。拿到領域先問一句「**有沒有可量化的物件與關係**」，有就升一階、用量化換重用。

::: en
First-order logic isn't "another logic" — it's a *change of ontological commitment*: from facts being true/false to objects × relations × functions, so you can *quantify*. Once you can, *one axiom replaces exponentially many propositions* (at the price that entailment is only semi-decidable). The core machinery is *unification* (find the MGU), the beginner's iron rule is *∀ with ⇒, ∃ with ∧*, and the one to keep from the six-step knowledge-engineering process is step 3 — *decide the vocabulary before you reason* — the ancestor of today's context/schema engineering, with unification the ancestor of variable binding. Given a domain, ask "are there quantifiable objects and relations?"; if yes, go first-order and trade quantification for reuse.
:::
