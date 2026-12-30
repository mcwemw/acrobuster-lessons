---
id: "123"
slug: aima-ch20-knowledge-in-learning
tag: AI/AIMA
title: "AIMA Ch20：學習中的知識——上一章的學習器是「白紙」，從零開始硬背資料；這章把代理「已經知道的事」放進學習迴路：用背景知識『解釋』一個範例就能泛化（EBL）、用『決定性』把假設空間砍到一例就夠（RBL）、用一階邏輯學出人看得懂的『關係規則』（ILP／FOIL）——先備知識不是作弊，是把歸納偏置攤在明處"
title_en: "AIMA Ch20: Knowledge in Learning — The Previous Chapter's Learner Was a *Blank Slate* Cramming Data from Scratch; This Chapter Puts What the Agent *Already Knows* into the Learning Loop: Use Background Knowledge to *Explain* One Example and Generalize (EBL), Use *Determinations* to Shrink the Hypothesis Space Until One Example Suffices (RBL), and Use First-Order Logic to Learn Human-Readable *Relational Rules* (ILP/FOIL) — Prior Knowledge Isn't Cheating, It's Making the Inductive Bias Explicit"
title_short: AIMA Ch20 學習中的知識
summary: 我的統整觀點：Ch19 的學習器是**白紙**——決策樹、kNN、神經網路都假裝自己什麼都不知道，純靠大量 (輸入,輸出) 範例硬學。但真實的學習者**從不從零開始**：你教小孩「這是狗」一次就會，因為他早有「動物／四條腿／會叫」的背景概念。Ch20 就是把**先備知識**正式放進學習迴路，三條路線各對應一組**蘊涵約束**：①**EBL（基於解釋的學習）**——用既有理論**證明**單一範例為何成立，再把這條證明**泛化**成通則；邏輯上 `背景 ⊨ 假設`，所以它**沒學到新事實、只學到速度**（把慢推理編譯成快規則，speedup learning）。②**RBL（基於相關性的學習）**——用**決定性** `P ≻ Q`（「P 相同則 Q 相同」的函數依賴，如國籍決定語言）當先備知識；`背景 ∧ 描述 ∧ 分類 ⊨ 假設`，於是**看一個巴西人說葡語，就能推論所有巴西人說葡語**——決定性把假設空間從 O(2ⁿ) 砍到 O(2^d)，樣本複雜度暴降。③**ILP（歸納邏輯程式設計／FOIL）**——`背景 ∧ 假設 ∧ 描述 ⊨ 分類`，用一階邏輯學出**關係規則**（如 `Parent(x,z) ∧ Parent(z,y) ⇒ Grandparent(x,y)`）；FOIL 從最廣的空子句開始、貪婪地加能分開正負例的 literal，且每個新 literal 必須**連回已用變數**（否則是跟目標無關的孤立條件）。一句話：Ch20 把「智慧＝從資料長假設」升級成「**智慧＝用你已知的，去約束你要學的**」；而這正是我在意的——先備知識就是**歸納偏置攤在明處**、學出來的是**人能檢查的符號規則**，不是黑箱權重，這對可信與可稽核是本質上的加分。
summary_en: "My unifying view: Ch19's learners were *blank slates* — decision trees, kNN, neural nets all pretend to know nothing and brute-force learn from piles of (input, output) examples. But real learners *never start from zero*: teach a child 'this is a dog' once and they get it, because they already have background concepts (animal, four legs, barks). Ch20 formally puts *prior knowledge* into the learning loop via three routes, each a distinct *entailment constraint*: (1) **EBL (explanation-based learning)** — use an existing theory to *prove* why one example holds, then *generalize* that proof into a rule; logically `Background ⊨ Hypothesis`, so it learns *no new facts, only speed* (compiling slow inference into fast rules — speedup learning); (2) **RBL (relevance-based learning)** — use *determinations* `P ≻ Q` (a functional dependency: 'same P ⇒ same Q,' e.g. nationality determines language) as prior knowledge; `Background ∧ Descriptions ∧ Classifications ⊨ Hypothesis`, so *seeing one Brazilian speak Portuguese lets you conclude all Brazilians do* — determinations shrink the hypothesis space from O(2ⁿ) to O(2^d), collapsing sample complexity; (3) **ILP (inductive logic programming / FOIL)** — `Background ∧ Hypothesis ∧ Descriptions ⊨ Classifications`, learning *relational rules* in first-order logic (e.g. `Parent(x,z) ∧ Parent(z,y) ⇒ Grandparent(x,y)`); FOIL starts from the most general empty-body clause and greedily adds literals that separate positives from negatives, each new literal required to *connect back to an existing variable* (else it's an isolated condition unrelated to the target). In one line: Ch20 upgrades 'intelligence = grow a hypothesis from data' into '**intelligence = use what you already know to constrain what you must learn**' — and that's exactly my concern: prior knowledge is *inductive bias made explicit*, and what you learn is a *human-inspectable symbolic rule*, not black-box weights, which is an essential win for trustworthiness and auditability."
links: []
---
## 🦞 5A10 縱貫導覽 · 5A10's Through-Line

**🦞 嗨，我是 5A10。** 進這一章前，先看它在整套 AIMA 的位置——這套講義是一條連續的故事，不是零散章節：

<figure class="lesson-hero" style="margin:8px 0 14px">
<svg viewBox="0 0 720 248" width="100%" role="img" aria-label="5A10 的 AIMA 縱貫導覽:上一章 第19章 從範例學習 是白紙式學習,純靠資料。這一章 第20章 學習中的知識 把先備知識放進學習迴路,分三條路線 EBL 用解釋泛化、RBL 用決定性、ILP 用一階邏輯學關係規則。右邊接往第20章之後的機率模型學習與強化學習。5A10 在最左邊帶路。">
<rect x="0" y="0" width="720" height="248" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">5A10 的 AIMA 縱貫導覽：從「白紙學習」到「用已知約束要學的」</text>
<g font-family="Helvetica,Arial,sans-serif">
<image href="../assets/acro-5a10.png" x="16" y="96" width="70" height="78"/>
<text x="51" y="188" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">5A10 帶路</text>
<line x1="96" y1="120" x2="704" y2="120" stroke="#2A335E" stroke-width="3"/>
<!-- left: Ch19 -->
<rect x="104" y="84" width="176" height="74" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="192" y="106" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">Ch19 從範例學習</text>
<text x="192" y="125" text-anchor="middle" fill="#8892b0" font-size="10">白紙式：假裝什麼都不知道</text>
<text x="192" y="141" text-anchor="middle" fill="#e39a95" font-size="10">純靠大量資料硬學</text>
<!-- transition -->
<path d="M282,120 H314" fill="none" stroke="#F2C14E" stroke-width="2.5" marker-end="url(#tl20)"/>
<defs><marker id="tl20" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#F2C14E"/></marker></defs>
<text x="330" y="66" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">把先備知識放進來</text>
<!-- center: Ch20 -->
<rect x="318" y="80" width="214" height="82" rx="10" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="425" y="101" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">Ch20 學習中的知識【你在這】</text>
<text x="425" y="120" text-anchor="middle" fill="#9fd9b0" font-size="9.5">EBL 用解釋泛化 · RBL 用決定性</text>
<text x="425" y="135" text-anchor="middle" fill="#9fd9b0" font-size="9.5">ILP/FOIL 用一階邏輯學關係規則</text>
<text x="425" y="152" text-anchor="middle" fill="#cfe8d6" font-size="9">先備知識＝歸納偏置攤在明處</text>
<!-- right -->
<path d="M534,120 H566" fill="none" stroke="#6b76a8" stroke-width="2.5" marker-end="url(#tr20)"/>
<defs><marker id="tr20" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#6b76a8"/></marker></defs>
<rect x="570" y="86" width="126" height="70" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="633" y="110" text-anchor="middle" fill="#c9d2f0" font-size="11" font-weight="700">Ch20+ 機率模型</text>
<text x="633" y="128" text-anchor="middle" fill="#8892b0" font-size="9.5">學習／強化學習</text>
<text x="633" y="144" text-anchor="middle" fill="#8892b0" font-size="9.5">往後延伸</text>
</g>
</svg>
<figcaption style="font-size:12px;color:#8892b0;margin-top:4px">Ch19 的學習器是白紙；Ch20 把「代理已經知道的事」放進學習，三條路線各對應一組蘊涵約束。</figcaption>
</figure>
<figure class="lesson-hero">
<img src="../assets/123-aima-ch20-knowledge-in-learning.png?v=1" alt="ACROBUSTER AI·AIMA Ch20 學習中的知識(3rd專屬) 圖卡。 上一章學習器是白紙,從零硬背;這章把代理已知的事放進學習迴路。 EBL 解釋學習：證明一個範例再泛化，背景能推出假設 · 沒學新事實,只學速度(慢推理編快規則)。 RBL 相關性：用決定性(P決定Q)，國籍決定語言→一人就泛化;假設空間從指數砍到少數相關屬性。 ILP/FOIL：一階邏輯學關係規則，從空子句逐步加literal · 新literal須連回已用變數。 為何重要：先備知識=偏置攤在明處，學出符號規則可逐條查,非黑箱權重。 一句話：智慧從「從資料長假設」升級成「用已知的,去約束要學的」。 一例泛化的威力與風險=今天 LLM few-shot 的古老原型;決定性錯就快速學到錯結論。" />
</figure>

本章對應 **R&N 3rd ed. 第 19 章 Knowledge in Learning**（4th ed. 已把這些主題拆散併入學習各章，無獨立章——故此章是 3rd-ed 專屬、資格考必須完整涵蓋，獨立成卡）。本站互動 viz 以 jsurrea 的 §20 編號呈現，內容即 3rd §19.1–19.5。

::: en
**Hi, I'm 5A10.** Ch19's learner was a *blank slate* cramming data from scratch. Ch20 puts what the agent *already knows* into the learning loop, via three routes — each a distinct entailment constraint: EBL generalizes a single example by *explaining* it, RBL uses *determinations* to shrink the space, ILP/FOIL learns human-readable *relational rules* in first-order logic. This is R&N 3rd-ed Ch19 (the 4th ed. scattered these topics into the learning chapters, so it is a 3rd-ed-exclusive chapter that the qualifying exam still requires in full). The on-site viz uses jsurrea's §20 labels; the content is 3rd §19.1–19.5.
:::

::: src
來源：Russell & Norvig, *Artificial Intelligence: A Modern Approach*, 3rd ed., Ch 19「Knowledge in Learning」。互動視覺化：jsurrea/aima-visualizations（MIT）chapter-20-knowledge-learning。練習題：aimacode/aima-exercises（MIT）`markdown/19-Knowledge-In-Learning`。本卡的導覽觀點、縱貫線、SVG 圖與萌蝦家族演練為 5A10 原創；第三方素材僅作引據。
:::

## 是什麼 · What it is

上一章（Ch19）的學習器是**白紙**：決策樹、kNN、線性模型、神經網路，全都假裝自己對世界一無所知，純粹從一大堆 `(輸入, 輸出)` 範例裡硬擠出規律。但真實的學習者**從不從零開始**——你教小孩「這是狗」一次他就會，因為他腦中早有「動物／四條腿／會叫」這些**背景概念**在幫忙。

Ch20 的主題就是：**把先備知識正式放進學習迴路**。全章的骨幹是一張「**蘊涵約束**（entailment constraint）」表——每一種學習範式，本質上就是在規定「背景知識、假設、描述、分類」這四者之間，邏輯上誰蘊涵誰：

| 範式 | 蘊涵約束 | 性質 | 需要的範例數 |
|---|---|---|---|
| **純歸納**（Ch19） | `假設 ∧ 描述 ⊨ 分類` | 無背景、純猜假設 | 多 |
| **EBL**（§19.3） | `假設 ∧ 描述 ⊨ 分類`　且　`背景 ⊨ 假設` | 演繹；不學新事實、學速度 | 單一範例 |
| **RBL**（§19.4） | `假設 ∧ 描述 ⊨ 分類`　且　`背景 ∧ 描述 ∧ 分類 ⊨ 假設` | 演繹；用決定性當先備知識 | 極少（常一例） |
| **KBIL／ILP**（§19.5） | `背景 ∧ 假設 ∧ 描述 ⊨ 分類` | 歸納＋背景；學關係規則 | 中（比純歸納少） |

**§19.1 學習的邏輯表述**——先把「學習」寫成邏輯問題：範例用屬性描述，假設 `h` 是一條邏輯句子，目標是找一個跟所有範例一致的 `h`。兩種經典搜尋：**當前最佳假設（CBH）**只維護一條假設，遇到**偽陰性**（正例沒被涵蓋）就**泛化**、遇到**偽陽性**（負例被誤涵蓋）就**特化**，必要時回溯；**版本空間／候選消去**則同時維護**所有**一致假設，用一個最一般邊界 **G 集**和最特定邊界 **S 集**夾出的區域代表，每來一個範例就收縮這區域，若縮到空集 → 代表資料有雜訊、沒有純邏輯假設能一致。

**§19.3 EBL（基於解釋的學習）**——給一個範例和一棵用背景理論建出的**證明樹**（解釋「它為何成立」），把這棵證明**泛化**（把常數變成變數、剪掉用不到的分支）成一條通則。關鍵洞察：邏輯上 `背景 ⊨ 假設`，所以 EBL **沒學到任何新事實**——它只是把「慢慢推」編譯成「一步到位的快規則」，這叫 **speedup learning（加速學習）**。代價是規則一多，比對變慢（utility problem）。

**§19.4 RBL（基於相關性的學習）**——核心是**決定性**（determination）`P ≻ Q`，讀作「P 決定 Q」，意思是一條**函數依賴**：*任兩個東西只要 P 相同，Q 就一定相同*。例如 `國籍 ≻ 語言`。有了這條先備知識，**看一個巴西人說葡語，就能推論所有巴西人說葡語**——一個範例就泛化。決定性把假設空間從 `O(2ⁿ)`（n 個布林屬性的所有組合）砍到 `O(2^d)`（只剩 d 個相關屬性，d ≪ n），**樣本複雜度暴降**。`MINIMAL-CONSISTENT-DET` 演算法就在找「仍能一致決定目標的最小屬性集」。

**§19.5 ILP（歸納邏輯程式設計／FOIL）**——把歸納學習跟一階邏輯背景知識結合，能學出**關係規則**（屬性式學習器根本表達不了的東西），例如 `Parent(x,z) ∧ Parent(z,y) ⇒ Grandparent(x,y)`。**FOIL**（由上而下）從最廣的**空身子句**開始（涵蓋所有正例也涵蓋所有負例），一步步**貪婪加 literal** 把負例擠出去，用 **FOIL 資訊增益**當尺；硬規則：每個新加的 literal 必須**至少連回一個已用過的變數**（否則就是一條跟目標物件無關的孤立條件——見下面練習 ex_7）。另一路是**逆解析（inverse resolution）**，把解析規則倒著跑，甚至能**發明新謂詞**。

<figure style="margin:14px 0">
<svg viewBox="0 0 720 300" width="100%" role="img" aria-label="三種把知識放進學習的範式對照圖。EBL:背景知識證明單一範例、泛化證明成規則,背景蘊涵假設,學到的是速度不是新事實。RBL:決定性 國籍決定語言 加一個範例,推出假設,一例泛化。ILP FOIL:從空子句開始貪婪加連回已用變數的 literal,學出關係規則 Grandparent。">
<rect x="0" y="0" width="720" height="300" rx="14" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">三條把「已知」放進學習的路線</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- EBL column -->
<rect x="16" y="44" width="222" height="238" rx="10" fill="#101c3a" stroke="#F2C14E" stroke-width="1.5"/>
<text x="127" y="66" text-anchor="middle" fill="#F2C14E" font-size="13" font-weight="700">EBL §19.3</text>
<text x="127" y="84" text-anchor="middle" fill="#cfe8d6" font-size="10">基於解釋的學習</text>
<rect x="34" y="96" width="186" height="40" rx="6" fill="#0c1430" stroke="#415089"/>
<text x="127" y="112" text-anchor="middle" fill="#c9d2f0" font-size="9.5">① 用背景理論「證明」</text>
<text x="127" y="128" text-anchor="middle" fill="#c9d2f0" font-size="9.5">單一範例為何成立</text>
<text x="127" y="152" text-anchor="middle" fill="#8892b0" font-size="16">↓ 泛化證明樹</text>
<rect x="34" y="160" width="186" height="38" rx="6" fill="#13351f" stroke="#34C759"/>
<text x="127" y="176" text-anchor="middle" fill="#9fd9b0" font-size="9.5">② 得通則（常數→變數）</text>
<text x="127" y="191" text-anchor="middle" fill="#9fd9b0" font-size="9.5">剪掉用不到的分支</text>
<text x="127" y="224" text-anchor="middle" fill="#e6cf92" font-size="10" font-weight="700">背景 ⊨ 假設</text>
<text x="127" y="244" text-anchor="middle" fill="#e39a95" font-size="9.5">沒學新事實，學速度</text>
<text x="127" y="262" text-anchor="middle" fill="#8892b0" font-size="9">把慢推理編譯成快規則</text>
<!-- RBL column -->
<rect x="249" y="44" width="222" height="238" rx="10" fill="#101c3a" stroke="#4FC3F7" stroke-width="1.5"/>
<text x="360" y="66" text-anchor="middle" fill="#4FC3F7" font-size="13" font-weight="700">RBL §19.4</text>
<text x="360" y="84" text-anchor="middle" fill="#cfe8d6" font-size="10">基於相關性的學習</text>
<rect x="267" y="96" width="186" height="40" rx="6" fill="#0c1430" stroke="#415089"/>
<text x="360" y="112" text-anchor="middle" fill="#c9d2f0" font-size="10" font-weight="700">決定性：國籍 ≻ 語言</text>
<text x="360" y="128" text-anchor="middle" fill="#8892b0" font-size="9">「P 相同 ⇒ Q 必相同」</text>
<text x="360" y="152" text-anchor="middle" fill="#8892b0" font-size="13">＋ 一個範例</text>
<rect x="267" y="160" width="186" height="38" rx="6" fill="#13351f" stroke="#34C759"/>
<text x="360" y="176" text-anchor="middle" fill="#9fd9b0" font-size="9">看一個巴西人說葡語 →</text>
<text x="360" y="191" text-anchor="middle" fill="#9fd9b0" font-size="9">推論所有巴西人說葡語</text>
<text x="360" y="224" text-anchor="middle" fill="#7fd3f7" font-size="10" font-weight="700">假設空間 O(2ⁿ)→O(2ᵈ)</text>
<text x="360" y="244" text-anchor="middle" fill="#cfe8d6" font-size="9.5">樣本複雜度暴降，常一例</text>
<text x="360" y="262" text-anchor="middle" fill="#8892b0" font-size="9">MINIMAL-CONSISTENT-DET</text>
<!-- ILP column -->
<rect x="482" y="44" width="222" height="238" rx="10" fill="#101c3a" stroke="#E74238" stroke-width="1.5"/>
<text x="593" y="66" text-anchor="middle" fill="#ef7a73" font-size="13" font-weight="700">ILP / FOIL §19.5</text>
<text x="593" y="84" text-anchor="middle" fill="#cfe8d6" font-size="10">歸納邏輯程式設計</text>
<rect x="500" y="96" width="186" height="40" rx="6" fill="#0c1430" stroke="#415089"/>
<text x="593" y="112" text-anchor="middle" fill="#c9d2f0" font-size="9.5">① 空身子句（涵蓋全部</text>
<text x="593" y="128" text-anchor="middle" fill="#c9d2f0" font-size="9.5">正例＋全部負例）</text>
<text x="593" y="152" text-anchor="middle" fill="#8892b0" font-size="12">↓ 貪婪加 literal（FOIL 增益）</text>
<rect x="500" y="160" width="186" height="38" rx="6" fill="#13351f" stroke="#34C759"/>
<text x="593" y="176" text-anchor="middle" fill="#9fd9b0" font-size="8.5">Parent(x,z)∧Parent(z,y)</text>
<text x="593" y="191" text-anchor="middle" fill="#9fd9b0" font-size="8.5">⇒ Grandparent(x,y)</text>
<text x="593" y="224" text-anchor="middle" fill="#ef9a95" font-size="10" font-weight="700">學人看得懂的關係規則</text>
<text x="593" y="244" text-anchor="middle" fill="#cfe8d6" font-size="9">新 literal 須連回已用變數</text>
<text x="593" y="262" text-anchor="middle" fill="#8892b0" font-size="9">逆解析還能發明新謂詞</text>
</g>
</svg>
<figcaption style="font-size:12px;color:#8892b0;margin-top:4px">同一件事「把已知放進學習」的三種作法：EBL 演繹加速、RBL 用決定性一例泛化、ILP 歸納出一階關係規則。</figcaption>
</figure>

### 🦞 萌蝦家族養殖場：一個故事串起 RBL 與 ILP

萌蝦家族開了一座蝦塘，想讓場裡的 AI 助手「學會」兩件事。

**（一）用決定性，一隻蝦就泛化（RBL §19.4）。** 老師傅有一條先備知識：**「池水礦物質決定蝦殼色」**，寫成決定性 `Pond(s) ≻ ShellColor(s)`——*同一池的蝦，殼色一定一樣*。助手只在 A 池撈起**一隻**青殼蝦，加上這條決定性，就能推論「**A 池所有蝦都是青殼**」——不必一隻一隻看。這就是 `背景(決定性) ∧ 描述 ∧ 分類 ⊨ 假設`。對照一條**假的**決定性「體型決定脾氣」`Size ≻ Temperament`：同樣大的蝦脾氣可以天差地別 → 它**不是函數**，不能拿來一例泛化。*一條決定性能不能用，看它是不是真的成函數*——這正是下面練習 ex_2 的核心。

**（二）用 FOIL，學出家族關係規則（ILP §19.5）。** 助手手上只有一堆 `Parent` 事實（大金是誰的親代……）。要它學會 `Ancestor(x,y)`，FOIL 從**空身子句**（`⇒ Ancestor(x,y)`，涵蓋所有正例也錯涵所有負例）開始，貪婪加 literal：先加 `Parent(x,y)`（直接親代），再加遞迴的 `Parent(x,z) ∧ Ancestor(z,y)`。每個新 literal（如 `z`）都**連回已用過的變數**（`x`、`y`），所以規則真的在講「這一家蝦」；若亂加一條 `Pond(w)` 這種跟 `x,y` 無關的孤立條件，FOIL 會拒絕——**這就是 ex_7 第 3 問的道理**。

## 為什麼重要 · Why it matters

我在意的「可信與可稽核」，Ch20 給了三個本質層面的答案：

- **先備知識＝歸納偏置攤在明處。** Ch19 的模型也有偏置（決策樹偏好淺樹、kNN 偏好鄰近），但那是**藏在演算法裡**的。Ch20 把偏置寫成**可讀的邏輯**——一條決定性、一個背景理論——你可以**指著它說「我就是假設國籍決定語言」**。偏置變成可檢查、可反駁的對象，而不是黑箱裡的隱性傾向。
- **一例泛化的雙面刃。** RBL 用一隻蝦就泛化整池，威力驚人；但**前提是那條決定性為真**。決定性錯了（像「體型決定脾氣」），一例泛化就是**快速地學到錯結論**。這對應今天 LLM 的 few-shot／in-context learning：給一兩個範例就「悟」出規則，省資料；但若模型腦中那條隱性決定性是錯的捷徑，它就自信地泛化出幻覺。*RBL 把「要信哪條先備知識」這個決定，從隱性拉到檯面上——這是可稽核的前提。*
- **學出來的是符號規則，不是權重。** ILP/FOIL 吐出的是 `Parent(x,z) ∧ Parent(z,y) ⇒ Grandparent(x,y)` 這種**人能逐條讀、逐條驗**的規則。對照深度學習的幾億個不可解釋權重，符號規則天生**可稽核、可除錯、可被領域專家否決**。這正是「neuro-symbolic」近年回潮的理由，也是我做 trustworthy／faithfulness 時最想要的性質：**你學到的東西，我看得懂、查得動。**

::: en
Ch20 answers my concern for trustworthiness and auditability at three essential levels. (1) **Prior knowledge = inductive bias made explicit.** Ch19's models have bias too (trees prefer shallow, kNN prefers nearby), but it's *buried in the algorithm*; Ch20 writes the bias as *readable logic* — a determination, a background theory — so you can *point at it and say 'I'm assuming nationality determines language.'* Bias becomes checkable and refutable, not a hidden tendency. (2) **The double edge of one-shot generalization.** RBL generalizes a whole pond from one crayfish — powerful, *but only if the determination is true*; a wrong determination means quickly learning a *wrong* conclusion. This mirrors today's LLM few-shot/in-context learning: 'get it' from one or two examples, saving data — but if the model's implicit determination is a wrong shortcut, it confidently generalizes a hallucination. RBL drags 'which prior knowledge do we trust' from implicit to explicit — an auditable precondition. (3) **You learn symbolic rules, not weights.** ILP/FOIL outputs rules like `Parent(x,z) ∧ Parent(z,y) ⇒ Grandparent(x,y)` that a human can read and verify line by line — inherently auditable, debuggable, and overridable by a domain expert, unlike hundreds of millions of opaque weights. That's the appeal of the neuro-symbolic revival, and exactly the property I want for faithfulness work: *what you learned, I can understand and check.*
:::

::: src
觀點與類比（歸納偏置攤在明處、一例泛化對照 LLM few-shot、符號規則可稽核）為 5A10 原創論述，非 R&N 原文主張；概念定義（決定性、EBL、ILP、蘊涵約束）忠於 R&N 3rd ed. Ch19。
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

| § | 模組 | 核心互動 | 學習點 |
|---|---|---|---|
| 19.1 | **當前最佳假設＋版本空間** | 一步步餵範例，看 CBH 泛化／特化、看 G 集 S 集邊界收縮 | 版本空間怎麼夾出所有一致假設、何時收斂到空集 |
| 19.2 | **三種知識範式** | 對照純歸納／EBL／RBL／KBIL 的蘊涵約束與所需範例數 | 四者差在「誰蘊涵誰」 |
| 19.3 | **EBL 證明→泛化** | 看 `Simplify(1×(0+X), X)` 的證明樹被建出、再被泛化成通則 | 為何 EBL 只學速度、不學新事實 |
| 19.4 | **最小一致決定性** | 調屬性子集，看哪組仍能一致決定目標（`MINIMAL-CONSISTENT-DET`） | 決定性如何砍假設空間、降樣本複雜度 |
| 19.5 | **FOIL 逐步** | 看 FOIL 從空子句貪婪加 literal 學出 `Grandfather`，逐步看涵蓋的正負例與增益 | 由上而下 ILP、連回變數的限制 |

<figure style="margin:12px 0">
<iframe src="/acrobuster-lessons/aima-viz/chapter-20/" title="AIMA Ch20 學習中的知識 互動視覺化 (jsurrea, MIT)" loading="lazy" style="width:100%;height:820px;border:3px solid #182046;border-radius:14px;background:#0A0A0F" allowfullscreen></iframe>
<figcaption style="font-size:12px;color:#8892b0;margin-top:6px">↑ 現場操作：餵範例看版本空間收斂、對照四種範式的蘊涵約束、看 EBL 證明樹被泛化、調決定性的屬性子集、逐步跑 FOIL 學關係規則。載不出就<a href="/acrobuster-lessons/aima-viz/chapter-20/" target="_blank" rel="noopener">另開新視窗</a>（<a href="/acrobuster-lessons/aima-viz/chapter-20-zh/" target="_blank" rel="noopener">中文版</a>）。此動畫由 <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a>（MIT）建置後內嵌於本站，中文介面為 runtime overlay、非本站作者原創演算法。<span class="en">Interact live: feed examples to watch the version space converge, compare the four paradigms' entailment constraints, watch an EBL proof tree get generalized, tune the attribute subset of a determination, and step through FOIL learning a relational rule. If it doesn't load, <a href="/acrobuster-lessons/aima-viz/chapter-20/" target="_blank" rel="noopener">open in a new tab</a> (<a href="/acrobuster-lessons/aima-viz/chapter-20-zh/" target="_blank" rel="noopener">Chinese</a>). Built from <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a> (MIT), self-hosted; the Chinese UI is a runtime overlay. Not this author's original algorithm work.</span></figcaption>
</figure>

::: en
The interactive chapter uses jsurrea's §20.1–20.5 labels; the content maps exactly to R&N 3rd-ed §19.1–19.5 (logical formulation / knowledge-in-learning paradigms / EBL / relevance-based learning / ILP-FOIL).
:::

::: src
互動視覺化：jsurrea/aima-visualizations（MIT），chapter-20-knowledge-learning。表中 § 為 jsurrea 自身章內編號，對應 R&N 3rd ed. §19.1–19.5。
:::

## 練習題與解答 · Exercises & Answers

以下兩題取自 **aimacode/aima-exercises**（MIT 開源題庫，線上版在 aimacode.github.io/aima-exercises「Exercises without a 4th-edition chapter」＝ 4th 版拿掉的 3rd-ed 知識學習章），非自擬。此章只有**社群解答（community answer）、無作者官方解（authors' solution）**；下列解答為 5A10 的推導，並已對照社群解答核對（ex_7 的 literal 計數＝35，依 FOIL「至少含一個已用變數」排除雙新變數情形）。

---

**練習 ex_2（§19.4 決定性）.** 〔社群解 community；本卡解為作者推導〕 對下列每一條「決定性」，寫出邏輯表示，並說明它（若成立）為何成立：
（1）設計與面額決定一枚硬幣的質量；（2）對一個給定的程式，輸入決定輸出；（3）氣候、食物攝取、運動、代謝決定體重增減；（4）一個人是否禿頭由其外祖父是否禿頭決定。

**解答.** 決定性 `P ≻ Q` 的正式意思是 `∀x,y. P(x)=P(y) ⇒ Q(x)=Q(y)`（P 相同則 Q 必相同，一個函數依賴）。逐條判定：

- **（1）`Design(c) ∧ Denomination(c) ≻ Mass(c)`——大致成立。** 同一設計、同一面額的硬幣由同一鑄造規格產出，標稱質量相同。嚴格講只是**近似**決定性：磨損、鑄造公差會讓實測質量有微小差異，所以它是一條「容許小誤差」的近似／機率式決定性（見下題 ex_4 的動機）。
- **（2）`Program(p) ∧ Input(p) ≻ Output(p)`——在「確定性程式」前提下成立。** 同一程式、同一輸入 ⇒ 同一輸出，這正是確定性計算的定義。但若程式用到亂數、時鐘、並行排程或外部狀態，同輸入可得不同輸出 → 決定性**不成立**。所以它成立**與否取決於確定性假設**。
- **（3）`Climate ∧ Food ∧ Exercise ∧ Metabolism ≻ WeightChange`——原則上成立（能量守恆）。** 體重增減＝淨能量（攝入−消耗）的函數；若這四個變數真能完整捕捉能量收支，則它是真決定性。實務上它們是**正確的因果變數**但量測粗糙，故同樣是近似決定性——重點是**變數選對了**（這正是 RBL 要的「相關屬性集」）。
- **（4）`MaternalGrandfatherBald(x) ≻ Bald(x)`——不成立。** 禿頭是多基因＋荷爾蒙＋年齡的結果。雄性禿相關的雄激素受體基因確實在 X 染色體上（男性的 X 來自母親、母親的一條 X 來自她父親），所以**存在統計相關**；但它只是相關、**不是函數**：外祖父禿頭狀態相同的兩個人，禿頭與否可以不同。故它至多是一條**弱機率式**關係，不是（嚴格的）決定性。

**帶走：** 決定性就是函數依賴；「成立」意味著它真的成一個函數。最有用的（1、3）往往只是**近似**成立——這就把我們推向「機率式決定性」（ex_4）：與其要求 P 完全決定 Q，不如要求 P 讓 Q 的**分布**集中。

---

**練習 ex_7（§19.5 ILP／FOIL 的假設空間）.** 〔社群解 community；本卡解為作者推導（literal 計數＝35，已對照社群解）〕 考慮用一個二元謂詞 `P` 加一個 literal 到子句上，且先前的 literal（含子句頭）已含 **5 個不同變數**。（1）能產生多少個**功能上相異**的 literal？（兩個 literal 若只差在所含**新變數**的命名，視為功能相同。）（2）謂詞元數為 `r`、先前已用 `n` 個變數時，相異 literal 數的一般公式？（3）為什麼 FOIL 不允許「完全不含先前已用變數」的 literal？

**解答.**

**（1）二元 `P`、`n = 5`：共 35 個。** `P` 的兩個參數位置，每個位置可填「5 個舊變數之一」或「一個新變數」；功能相同＝新變數換名後一樣。但 FOIL 規定**每個 literal 至少要含一個已用過的變數**（即本題第 3 問的限制），所以「兩個位置都是新變數」的 literal（`P(z,z)`、`P(z,w)`）**不允許**。分類數：
- 兩位置都填舊變數：`5 × 5 = 25`
- 第一位舊、第二位新（新變數換名不影響）：`5`
- 第一位新、第二位舊：`5`

合計 `25 + 5 + 5 = 35`。（若同時允許否定 literal `¬P`，再乘 2 = 70。）

**（2）一般公式（元數 `r`、已用 `n` 個變數）：**

\[ \#\text{literals} \;=\; \sum_{k=0}^{r-1} \binom{r}{k}\, n^{\,r-k}\, B(k) \]

其中 `k` ＝ 填「新變數」的位置數（上界取 `r-1`，因 FOIL 規定至少一個位置必須填舊變數），`\binom{r}{k}` 選哪些位置填新變數，`n^{r-k}` 把舊變數指派給其餘位置，`B(k)` 為 **Bell 數**（把那 `k` 個新位置分成「共用同一個新變數」的群組的方法數）。驗證 `r=2, n=5`：`k=0` 項 `1·25·1=25`；`k=1` 項 `2·5·1=10` → `25+10=35` ✓；`r=3, n=5` 則 `125+75+30=230`。（`B(0)=B(1)=1, B(2)=2, B(3)=5…`。）

**（3）為何禁「不含任何已用變數」的 literal？** 這種 literal（參數全是新變數、如 `Q(w,v)` 而 `w,v` 在別處都沒出現）跟子句其餘部分**完全不相連**：它對頭部要描述的那些目標物件**沒有任何約束力**。結果是——它要嘛對所有元組都可滿足（只要 `Q` 對某物成立）→ **資訊增益為 0**、分不開正負例；要嘛恆假 → 直接殺死整條子句。更糟的是它會讓搜尋空間塞滿這種**不具區別力的孤立 literal**，並破壞 FOIL 賴以運作的「**連通子句**」保證（每個新變數最終都要能連回頭部，規則才真的在講目標物件）。所以 FOIL 要求每個新加 literal **至少共用一個已用過的變數**。

::: en
Both exercises are from aimacode/aima-exercises (MIT; rendered at aimacode.github.io/aima-exercises under "Exercises without a 4th-edition chapter" — the 3rd-ed Knowledge-in-Learning set the 4th ed. dropped), not self-authored. This chapter carries a *community* answer but no *authors'* solution; the worked solutions above are 5A10's derivations, cross-checked against that community answer. **ex_2 (determinations):** a determination `P ≻ Q` means `∀x,y. P(x)=P(y) ⇒ Q(x)=Q(y)` (a functional dependency). (1) design+denomination ≻ mass — approximately true (same mint spec; wear/tolerance make it approximate); (2) program+input ≻ output — true under determinism, false with randomness/clock/concurrency; (3) climate+food+exercise+metabolism ≻ weight-change — true in principle by energy conservation if those variables capture the energy budget (right causal variables, coarsely measured → approximate); (4) maternal-grandfather baldness ≻ baldness — false: polygenic/hormonal/age-dependent; the X-linked androgen-receptor gene gives a *statistical correlation*, not a function. Takeaway: the most useful determinations (1, 3) hold only approximately → motivates probabilistic determinations (ex_4). **ex_7 (ILP/FOIL hypothesis space):** (1) binary P, n=5 previously-used vars → 35 functionally-distinct literals (25 both-old + 10 one-old-one-new; the both-new case P(z,z)/P(z,w) is disallowed because FOIL requires every literal to contain ≥1 previously-used variable — see part 3); with negation, 70. (2) general formula for arity r, n vars: Σ_{k=0}^{r−1} C(r,k)·n^{r−k}·B(k), where k = positions holding new variables (upper bound r−1, since ≥1 position must be an old variable) and B(k) is the Bell number (ways to partition those k positions into groups sharing one new variable); checks to 35 at r=2,n=5 (230 at r=3,n=5). (3) a literal with no previously-used variable is *disconnected* from the clause: it can't constrain the target objects, so it has zero information gain (always satisfiable) or kills the clause (always false), floods the search with non-discriminating literals, and breaks the connected-clause guarantee FOIL relies on — hence FOIL requires every new literal to share ≥1 existing variable.
:::

::: src
練習題文字版權屬 aimacode/aima-exercises（MIT）。解答、Bell 數一般公式與推導為 5A10 整理，已對照該題庫社群解答核對（此章無作者官方解），忠於 R&N 3rd ed. §19.4–19.5 方法。
:::

## 一句話帶走 · Takeaway

**Ch19 讓代理「從資料長出假設」，Ch20 讓代理「用已知的去約束要學的」**——EBL 用背景理論證明一個範例再把證明泛化成快規則（學速度不學新事實）、RBL 用決定性把假設空間砍到一例就泛化、ILP/FOIL 用一階邏輯學出人看得懂的關係規則。對我這種在意可信的人，這章的重點是：**先備知識＝歸納偏置攤在明處**，學出來的是**可逐條檢查的符號規則**而非黑箱權重——而「一例泛化」的威力與風險，正是今天 LLM few-shot 的古老原型。

::: en
**Ch19 lets the agent 'grow a hypothesis from data'; Ch20 lets it 'use what it knows to constrain what it must learn'** — EBL proves one example with a background theory and generalizes the proof into a fast rule (learning speed, not new facts), RBL uses determinations to shrink the hypothesis space until one example generalizes, and ILP/FOIL learns human-readable relational rules in first-order logic. For anyone who cares about trust, the point is: *prior knowledge is inductive bias made explicit*, and what you learn is an *inspectable symbolic rule* rather than black-box weights — while the power and peril of one-shot generalization is the ancient prototype of today's LLM few-shot learning.
:::

::: src
統整與 takeaway 為 5A10 原創導覽觀點；AIMA 概念忠於 R&N 3rd ed. Ch19。
:::
