---
id: "133"
slug: aima-ch24b-nl-communication
tag: AI/AIMA
title: "AIMA Ch24-B：溝通用的自然語言——把語言當成「結構」而非「資料」。上一張（統計 NLP）數詞頻、算權重；這一張用文法、剖析樹、組合語意，讓機器看懂句子的骨架。核心難點：自然語言天生歧義，一句話常有多棵剖析樹，要靠機率文法與先驗消歧"
title_en: "AIMA Ch24-B: Natural Language for Communication — Treat Language as Structure, Not Just Data. The Previous Card (Statistical NLP) Counted Words and Weighted Them; This One Uses Grammar, Parse Trees, and Compositional Semantics to Read a Sentence's Skeleton. The Core Difficulty: Natural Language Is Inherently Ambiguous — One Sentence Often Has Several Parse Trees, Disambiguated by Probabilistic Grammars and Priors"
title_short: AIMA Ch24b 溝通用語言
summary: 我的統整觀點：這是 3rd 第23章「溝通用的自然語言」，與第22章（統計 NLP，本站 Ch24 / 卡 126）是一對互補視角——所以我把它放成 Ch24-B，共用同一組 jsurrea NLP 互動（CYK 剖析／文法一致性／歧義三個面板正是本章內容）。兩者的分野是全章的鑰匙：**統計 NLP 把語言當「資料」（數 n-gram、算 TF-IDF、分類）；本章把語言當「結構」（文法、剖析樹、組合語意）**。順著走：①**片語結構文法**——用上下文無關文法（CFG）＋詞庫描述合法句子，機率版 PCFG 給每條規則一個機率；②**句法剖析（parsing）**——CYK 圖表剖析器用動態規劃在 O(n³) 內找出所有剖析樹（接回 DP！）；③**增廣文法與語意**——加參數處理「冠詞—名詞一致性」（a agent✗ / an agent✓）、用組合語意把剖析樹翻成邏輯式；④**機器翻譯、語音辨識**。全章最核心的難點：**自然語言天生歧義**——「the green green」能剖析成兩棵樹（詞彙歧義＋句法歧義），PCFG 用機率把最可能的那棵頂上來。三條我想接的橋：**剖析樹＝顯式、可檢驗的結構**，和神經黑箱相反——你能指著樹說「它為什麼這樣理解」，這正是我做 faithfulness 最想要的可查證性；**歧義消解＝又一個反問題**（一句話對應多棵樹，靠 PCFG 先驗挑），和感知、RAG 同骨架；而 **ex_5「Java vs 英文」**點破最深的一刀——形式語言有定義好的、可驗證的語意，自然語言沒有，所以叫 LLM「理解」一個本無形式語意的東西，本質上就需要外加可查證的結構與接地，這就是我整條研究線的立足點。
summary_en: "My unifying view: this is 3rd-ed Ch23 'Natural Language for Communication,' a complementary counterpart to Ch22 (statistical NLP, this site's Ch24 / card 126) — so I place it as Ch24-B, sharing the same jsurrea NLP interactive (the CYK parsing / grammar-agreement / ambiguity panels are exactly this chapter). Their split is the key to the whole chapter: statistical NLP treats language as data (count n-grams, compute TF-IDF, classify); this chapter treats language as structure (grammar, parse trees, compositional semantics). The arc: (1) phrase-structure grammars — a context-free grammar (CFG) + lexicon describe legal sentences, the probabilistic PCFG gives each rule a probability; (2) syntactic analysis (parsing) — the CYK chart parser uses dynamic programming to find all parse trees in O(n³) (back to DP!); (3) augmented grammars and semantics — parameters handle article-noun agreement (a agent✗ / an agent✓), compositional semantics turns parse trees into logical forms; (4) machine translation, speech recognition. The chapter's core difficulty: natural language is inherently ambiguous — 'the green green' parses into two trees (lexical + syntactic ambiguity), and a PCFG uses probability to surface the most likely one. Three bridges: a parse tree is explicit, verifiable structure, the opposite of a neural black box — you can point at the tree and say why it was understood that way, exactly the checkability I want in faithfulness work; ambiguity resolution is another inverse problem (one sentence maps to many trees, picked by PCFG priors), same skeleton as perception and RAG; and ex_5 'Java vs English' makes the deepest cut — formal languages have defined, verifiable semantics, natural language doesn't, so asking an LLM to 'understand' something with no formal semantics inherently requires adding checkable structure and grounding, which is the footing of my whole research line."
links: []
---
## 🦞 5A10 縱貫導覽 · 5A10's Through-Line

**🦞 嗨，我是 5A10。** 這張是上一張「統計 NLP」（本站 Ch24 / 卡 126）的**雙胞胎**——同一件事（讓機器處理語言）的另一種看法。上一張把語言當**資料**（數詞頻），這一張把語言當**結構**（文法、剖析樹）。看它們怎麼互補：

<figure class="lesson-hero" style="margin:8px 0 14px">
<svg viewBox="0 0 720 248" width="100%" role="img" aria-label="5A10 的 AIMA 縱貫導覽:Ch24 統計 NLP(3rd Ch22)把語言當資料數詞頻算權重分類。這一張 Ch24-B(3rd Ch23)溝通用語言把語言當結構:片語結構文法 CFG/PCFG、CYK 剖析樹、增廣文法一致性與組合語意、機器翻譯語音。兩者互補,右邊一起接往 Ch25 NLP 深度學習把兩種視角吸收進表示學習。5A10 在最左邊帶路。">
<rect x="0" y="0" width="720" height="248" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">5A10 的 AIMA 縱貫導覽：語言的兩種看法——資料 vs 結構</text>
<g font-family="Helvetica,Arial,sans-serif">
<image href="../assets/acro-5a10.png" x="16" y="96" width="70" height="78"/>
<text x="51" y="188" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">5A10 帶路</text>
<line x1="96" y1="120" x2="704" y2="120" stroke="#2A335E" stroke-width="3"/>
<!-- left: statistical -->
<rect x="104" y="84" width="186" height="74" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="197" y="104" text-anchor="middle" fill="#F5F7FC" font-size="11" font-weight="700">Ch24 統計 NLP（3rd Ch22）</text>
<text x="197" y="122" text-anchor="middle" fill="#8892b0" font-size="9.5">語言＝資料</text>
<text x="197" y="138" text-anchor="middle" fill="#9fd9b0" font-size="9.5">數 n-gram·TF-IDF·分類</text>
<text x="197" y="152" text-anchor="middle" fill="#8892b0" font-size="8.5">卡 126</text>
<!-- transition -->
<path d="M292,120 H320" fill="none" stroke="#F2C14E" stroke-width="2.5" marker-end="url(#tl24b)"/>
<defs><marker id="tl24b" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#F2C14E"/></marker></defs>
<text x="338" y="66" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">互補視角</text>
<!-- center: structural -->
<rect x="324" y="78" width="214" height="86" rx="10" fill="#2a1030" stroke="#C792EA" stroke-width="2"/>
<text x="431" y="99" text-anchor="middle" fill="#C792EA" font-size="11.5" font-weight="700">Ch24-B 溝通用語言【你在這】</text>
<text x="431" y="117" text-anchor="middle" fill="#e6cdf5" font-size="9.5">語言＝結構（3rd Ch23）</text>
<text x="431" y="132" text-anchor="middle" fill="#dcb8f0" font-size="9.5">文法 CFG/PCFG·CYK 剖析樹</text>
<text x="431" y="150" text-anchor="middle" fill="#dcb8f0" font-size="9.5">一致性·組合語意·機器翻譯</text>
<!-- right -->
<path d="M540,120 H570" fill="none" stroke="#6b76a8" stroke-width="2.5" marker-end="url(#tr24b)"/>
<defs><marker id="tr24b" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#6b76a8"/></marker></defs>
<rect x="574" y="86" width="124" height="70" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="636" y="106" text-anchor="middle" fill="#c9d2f0" font-size="10.5" font-weight="700">Ch25 NLP 深度學習</text>
<text x="636" y="124" text-anchor="middle" fill="#8892b0" font-size="9">兩視角吸進表示學習</text>
<text x="636" y="140" text-anchor="middle" fill="#8892b0" font-size="9">往後延伸</text>
</g>
</svg>
<figcaption style="font-size:12px;color:#8892b0;margin-top:4px">統計 NLP（卡 126）把語言當資料數詞頻；本章把語言當結構（文法、剖析樹、組合語意）。兩種看法互補——都在下一章 NLP 深度學習裡被表示學習吸收。本章與卡 126 共用同一組 jsurrea NLP 互動（CYK／一致性／歧義三面板正屬本章）。</figcaption>
</figure>
<figure class="lesson-hero">
<img src="../assets/133-aima-ch24b-nl-communication.png?v=1" alt="ACROBUSTER AI·AIMA Ch24-B 溝通用語言(3rd Ch23) 圖卡。 卡126 把語言當資料數詞頻;本章把語言當結構:文法、剖析樹、組合語意。難在天生歧義。 片語結構文法：規則描述合法句，CFG 改寫規則+詞庫;PCFG 規則配機率,不只合法還「多可能」。 CYK 句法剖析：句子還原成樹，動態規劃(又見 DP!)O(n³)找出所有剖析樹,不必指數枚舉。 增廣文法+語意：一致性+意思，加參數管一致(agent 合法/agents 不合法);語意樹轉邏輯式。 天生歧義：一句多棵樹，the green green 兩棵樹(詞彙+句法歧義);PCFG 機率挑(0.0512&gt;0.024)。 一句話：剖析樹=顯式可檢驗結構(和神經黑箱相反,是 faithfulness 想外掛回神經底座的東西);歧義=反問題。 ex5 Java vs 英文:形式語言有可驗證語意、自然語言沒有=要 LLM「理解」無形式語意之物的根本難處。" />
</figure>

本章對應 **R&N 3rd ed. 第 23 章 Natural Language for Communication**，是第 22 章（統計 NLP，本站 Ch24 / 卡 126）的互補章，故編為 **Ch24-B**；兩者共用同一組 jsurrea NLP 互動視覺化（chapter-24-nlp），本章聚焦其 **CYK 剖析／增廣文法一致性／歧義** 三個面板。

> **📐 編號三套對照**：本站 **Ch24-B**（卡 126 Ch24 的互補章）｜**3rd-ed** 第 23 章｜**4th-ed 美版** 無獨立章（內容併入 4th 第 23／24 章）。本站 Ch24-B 為本站自訂編號，標示它與卡 126 同屬 NLP 家族。

::: en
**Hi, I'm 5A10.** This card is the twin of the previous 'statistical NLP' card (this site's Ch24 / card 126) — the other way of looking at the same thing (making machines handle language). The previous card treated language as data (word counts); this one treats it as structure (grammar, parse trees). This is R&N 3rd-ed Ch23, the complement of Ch22, so I number it Ch24-B; they share the same jsurrea NLP interactive (chapter-24-nlp), and this card focuses on its CYK parsing / grammar-agreement / ambiguity panels.
:::

::: src
來源：Russell & Norvig, *Artificial Intelligence: A Modern Approach*, 3rd ed., Ch 23「Natural Language for Communication」。互動視覺化：jsurrea/aima-visualizations（MIT）chapter-24-nlp（與卡 126 共用；本章聚焦 CYK／一致性／歧義面板）。練習題：aimacode/aima-exercises（MIT）`markdown/23-Natural-Language-For-Communication`。本卡導覽觀點、縱貫線、SVG 圖與萌蝦家族演練為 5A10 原創；第三方素材僅作引據。
:::

## 是什麼 · What it is

抓住這一章只要一個對比——**它和上一章（統計 NLP）是看語言的兩種眼睛：**

| | 統計 NLP（卡 126 / 3rd Ch22） | 溝通用語言（本章 / 3rd Ch23） |
|---|---|---|
| **把語言當成** | **資料**（符號序列、詞袋） | **結構**（有骨架的句子） |
| **工具** | n-gram、TF-IDF、分類、HMM | 文法 CFG/PCFG、剖析樹、組合語意 |
| **問的是** | 這段文字「像不像」某類？ | 這句話的「骨架」長怎樣、意思是什麼？ |
| **產出** | 機率、標籤、排名 | **剖析樹**（可檢視的結構） |

順著「文法 → 剖析 → 語意 → 應用」走：

**§23.1 片語結構文法——用規則描述合法的句子骨架。** **上下文無關文法（CFG）** 用一組改寫規則（`S → NP VP`、`NP → Det Noun`…）＋**詞庫**，定義哪些句子合法。**機率上下文無關文法（PCFG）** 給每條規則一個機率——這樣不只能說「合不合法」，還能說「**多可能**」。

**§23.2 句法剖析（parsing）——把句子還原成樹。** 給一個句子，找出它的剖析樹。**CYK 圖表剖析器**用**動態規劃**（又見 DP！）：把句子切成區間，自底向上填一張表，記「每個區間能被哪些非終端符覆蓋」，在 **O(n³)** 內找出**所有**剖析樹，不必指數枚舉。PCFG 版還能同時算每棵樹的機率。

**§23.3 增廣文法與語意——補上一致性與意思。** 純 CFG 管不了「**冠詞—名詞一致性**」：它會同時接受「an agent」和「an agents」。**增廣文法**給符號加參數（數、格、人稱），`NP(number)` 要求冠詞和名詞的 number 一致，於是「an agents✗」被擋掉（ex_15）。再往上，**組合語意**把剖析樹的每個節點配一個邏輯片段，自底向上組成整句的意思。

**§23.4–23.5 機器翻譯與語音辨識**：都把前面的機率文法／序列模型用到跨語言、跨模態。

**全章最核心的難點：自然語言天生歧義。** 一句話常對應**多棵剖析樹**——「the green green」裡第一個 green 可以是形容詞、也可以是名詞，產生兩棵合法的樹（ex_4）。這是**詞彙歧義**（一個詞多義）＋**句法歧義**（多個合法剖析）疊加。PCFG 的價值就在這：**用機率把最可能的那棵樹頂上來**。

<figure style="margin:14px 0">
<svg viewBox="0 0 720 340" width="100%" role="img" aria-label="溝通用語言三階段加歧義核心。上:語言當結構對比語言當資料。中三階段:片語結構文法 CFG/PCFG 用規則加機率描述合法句、句法剖析 CYK 動態規劃 O(n³)找所有剖析樹、增廣文法與語意處理冠詞名詞一致性 an agent 對 an agents 錯加組合語意。下:核心難點自然語言天生歧義,the green green 有兩棵剖析樹詞彙加句法歧義,PCFG 用機率挑最可能那棵,這是反問題。">
<rect x="0" y="0" width="720" height="340" rx="14" fill="#0F1535"/>
<text x="360" y="24" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">把語言當「結構」：文法 → 剖析 → 語意，難在天生歧義</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- three stages -->
<rect x="20" y="40" width="222" height="96" rx="10" fill="#101c3a" stroke="#4FC3F7" stroke-width="1.5"/>
<text x="131" y="60" text-anchor="middle" fill="#4FC3F7" font-size="11" font-weight="700">§23.1 片語結構文法</text>
<text x="131" y="79" text-anchor="middle" fill="#cfe0f5" font-size="9">CFG 規則＋詞庫描述合法句</text>
<text x="131" y="95" text-anchor="middle" fill="#cfe0f5" font-size="9">S→NP VP, NP→Det Noun</text>
<text x="131" y="111" text-anchor="middle" fill="#9fd9b0" font-size="9">PCFG：每條規則配機率</text>
<text x="131" y="127" text-anchor="middle" fill="#8892b0" font-size="8.5">不只合不合法，還「多可能」</text>
<rect x="249" y="40" width="222" height="96" rx="10" fill="#13351f" stroke="#34C759" stroke-width="1.5"/>
<text x="360" y="60" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">§23.2 句法剖析 CYK</text>
<text x="360" y="79" text-anchor="middle" fill="#cfe8d6" font-size="9">把句子還原成剖析樹</text>
<text x="360" y="95" text-anchor="middle" fill="#cfe8d6" font-size="9">動態規劃填表（又見 DP！）</text>
<text x="360" y="111" text-anchor="middle" fill="#9fd9b0" font-size="9">O(n³) 找出所有剖析樹</text>
<text x="360" y="127" text-anchor="middle" fill="#8892b0" font-size="8.5">不必指數枚舉</text>
<rect x="478" y="40" width="222" height="96" rx="10" fill="#2a1f08" stroke="#F59E0B" stroke-width="1.5"/>
<text x="589" y="60" text-anchor="middle" fill="#F59E0B" font-size="11" font-weight="700">§23.3 增廣文法＋語意</text>
<text x="589" y="79" text-anchor="middle" fill="#f0d9a8" font-size="9">加參數管一致性（數/格/人稱）</text>
<text x="589" y="95" text-anchor="middle" fill="#9fd9b0" font-size="9">an agent ✓　an agents ✗</text>
<text x="589" y="111" text-anchor="middle" fill="#f0d9a8" font-size="9">組合語意：樹 → 邏輯式</text>
<text x="589" y="127" text-anchor="middle" fill="#8892b0" font-size="8.5">自底向上組出整句意思</text>
<!-- ambiguity core -->
<rect x="20" y="150" width="680" height="120" rx="10" fill="#2a0f12" stroke="#E74238" stroke-width="2"/>
<text x="360" y="172" text-anchor="middle" fill="#ef6b63" font-size="12" font-weight="700">核心難點：自然語言天生歧義——一句話多棵剖析樹</text>
<!-- two trees for "the green green" -->
<text x="180" y="196" text-anchor="middle" fill="#f3c0bd" font-size="10" font-weight="700">「the green green」剖析樹 ①</text>
<text x="180" y="213" text-anchor="middle" fill="#cfe8d6" font-size="9">green₁＝形容詞, green₂＝名詞</text>
<text x="180" y="229" text-anchor="middle" fill="#9fd9b0" font-size="9">P = 0.024</text>
<line x1="360" y1="188" x2="360" y2="238" stroke="#6b2a2a" stroke-width="1.5"/>
<text x="540" y="196" text-anchor="middle" fill="#f3c0bd" font-size="10" font-weight="700">「the green green」剖析樹 ②</text>
<text x="540" y="213" text-anchor="middle" fill="#cfe8d6" font-size="9">green₁＝名詞(複合), green₂＝名詞</text>
<text x="540" y="229" text-anchor="middle" fill="#9fd9b0" font-size="9">P = 0.0512　→ 機率較高，PCFG 選它</text>
<text x="360" y="255" text-anchor="middle" fill="#e6cdf5" font-size="9.5">詞彙歧義（一詞多義）＋句法歧義（多個合法剖析）→ PCFG 用機率挑最可能那棵</text>
<!-- bottom -->
<rect x="20" y="280" width="680" height="24" rx="8" fill="#0c1430" stroke="#2A335E"/>
<text x="360" y="296" text-anchor="middle" fill="#cfe8d6" font-size="10" font-weight="700">又一個「反問題」：一句話對應多棵樹，靠 PCFG 先驗消歧（同感知／RAG 骨架）</text>
<rect x="20" y="310" width="680" height="22" rx="7" fill="#0c1430" stroke="#2A335E"/>
<text x="360" y="325" text-anchor="middle" fill="#dcb8f0" font-size="9.5" font-weight="700">剖析樹＝顯式、可檢視的結構——和神經黑箱相反，你能指著樹說「它為什麼這樣理解」</text>
</g>
</svg>
<figcaption style="font-size:12px;color:#8892b0;margin-top:4px">三階段：片語結構文法（CFG/PCFG）→ CYK 剖析（DP, O(n³) 找所有樹）→ 增廣文法＋組合語意（一致性、樹轉邏輯式）。核心難點是天生歧義：「the green green」有兩棵樹，PCFG 用機率（0.0512 > 0.024）挑最可能那棵——又一個靠先驗消歧的反問題。</figcaption>
</figure>

### 🦞 萌蝦家族養殖場：教餵食機器人聽懂「指令」

萌蝦家族想讓餵食機器人聽**自然語言指令**（不是寫死的按鈕）。牠們很快撞上「把語言當結構」的全部好處與全部麻煩：

- **文法（CFG/PCFG）**：先寫一套小文法描述合法指令——`指令 → 動詞 數量 餵食點`，「餵 三號 兩匙」合法、「兩匙 餵」不合法。PCFG 再給常見句式較高機率。
- **剖析（CYK）**：收到「餵 三號 兩匙」，用 **CYK 動態規劃**建出剖析樹——清楚看到「三號」是餵食點、「兩匙」是數量。**這棵樹是可檢視的**：出錯時，萌蝦能指著樹看是哪一節點掛了。
- **一致性（增廣文法）**：加參數擋掉「餵 三號們」這種數不一致的病句（ex_15 的蝦語版）。
- **🔴 天生歧義（本章的痛點）**：「餵 大螯蝦 小魚乾」——到底是「餵『大螯蝦』吃『小魚乾』」還是「把『大螯蝦小魚乾』當成一種飼料名」？**這句話有兩棵合法剖析樹**（就像 ex_4 的 the green green）。寫死規則分不出，只能靠 **PCFG 機率**（「餵 X 吃 Y」句式在語料裡更常見）把最可能那棵頂上來——**但這就是個反問題：一句話對應多個意思，得靠先驗挑。**
- **Java vs 蝦語（ex_5 的教訓）**：如果萌蝦改用一套**形式指令語言**（像程式），每條指令**只有一個意思、語意定義死**——可驗證、不歧義，但不自然。自然語言自然、但**沒有形式語意**，所以「聽懂」永遠是帶不確定的推測。

> **🦞 一次看懂**：這一章把語言當**結構**（和上一章當資料互補）。文法（CFG/PCFG）描述合法骨架、**CYK 用動態規劃 O(n³) 找出所有剖析樹**、增廣文法管一致性、組合語意把樹翻成意思。最大的痛點是**自然語言天生歧義**——一句話常有多棵樹（「the green green」），靠 PCFG 機率消歧（又一個反問題）。而剖析樹最珍貴的性質是：**它是顯式、可檢視的結構**，和神經黑箱相反——你能指著樹說「它為什麼這樣理解」。

## 為什麼重要 · Why it matters

這一章表面在講文法，其實給了我做 trustworthy AI 一組最珍貴的對照組——**「結構化、可檢視」的語言處理**，恰好是今天神經 NLP 最缺的東西。三條我想接的橋：

- **剖析樹＝顯式、可檢驗的結構，和神經黑箱正好相反——這是 faithfulness 最想要的性質。** CYK 剖析器產出的是一棵**你看得懂、可逐節點檢查**的樹：「這個片語是主詞、那個是受詞，因為套了這條規則」。出錯時你能**精確指出是哪一步、哪條規則錯**。對照之下，一個 Transformer 把句子理解成一堆高維向量，你**無法指著任何東西說『它為什麼這樣理解』**（呼應我在 Ch25 講的「注意力不是解釋」）。我不是在說要回去用 CFG——神經模型效能碾壓——而是：**結構化表示示範了『可查證』長什麼樣子**，而我的工作（answer contract、引用對齊、faithfulness 閘門）本質上就是**想把這種『可指著檢查的結構』，外掛回那個強大但黑箱的神經底座上**。
- **歧義消解＝又一個反問題——一句話對應多棵樹，靠 PCFG 先驗挑——和感知、RAG 同一個骨架。** 「the green green」有兩棵合法樹（ex_4），光靠句子本身分不出哪棵對，PCFG 用**機率先驗**把最可能的頂上來。這跟感知（一張 2D 圖對應多個 3D 場景）、跟我做 RAG（一個問題可能有多種解讀）是**同一個數學骨架**：**觀測不足以定解，用先驗消歧**。而關鍵紀律還是那條——**要知道哪部分是輸入給的、哪部分是先驗補的**；把 PCFG 挑出的「最可能解讀」當成「唯一正確解讀」，就是在製造一種結構化的幻覺。
- **ex_5「Java vs 英文」是這整張卡最深的一刀：形式語言有可驗證的語意，自然語言沒有——這正是 LLM 可信度的根本難處。** Java 的每個程式有**定義好的、組合的、可驗證的語意**（編譯成 JVM bytecode 就是它的意思）；英文**沒有形式語意**，意思依賴語境、背景知識、語用，「理解」甚至無法被乾淨地定義。**我們現在卻在要求 LLM『理解』一個本質上沒有形式語意的東西。** 這一刀讓我徹底想清楚我在幹嘛：既然自然語言的「理解」無法像程式那樣被形式驗證，**可信的唯一出路，就是對著可查證的外部錨點（檢索到的來源、結構化的事實、引用）去約束並檢核模型的輸出**——把「無法形式驗證的理解」，盡可能逼近「可對外部證據核對的斷言」。這一章用「Java vs 英文」的對比，給了我整條 faithfulness 研究線一個最乾淨的問題陳述。

> **一個我想接起來的橋：這張卡和卡 126（統計 NLP）、卡 129（深度學習 NLP）合成一條完整的 NLP 演進線。** 資料視角（統計）→ 結構視角（文法）→ 表示學習（神經）——三種看語言的方式。而我關心的可信度，正好要求我們**別只要神經那套的效能，也要把結構視角的『可檢視、可指著查』找回來**。溝通用語言這一章，是提醒我「可查證的結構長什麼樣」的最佳範本——它是我想在神經底座上重建的東西。

::: en
This chapter looks like it's about grammar, but it hands me the most valuable control group for trustworthy AI — structured, inspectable language processing, exactly what today's neural NLP lacks. Three bridges. (1) **A parse tree is explicit, verifiable structure, the opposite of a neural black box — the property faithfulness most wants.** A CYK parser outputs a tree you can read and check node by node: 'this phrase is the subject, that's the object, because this rule applied.' When it's wrong you can point to the exact step and rule. By contrast, a Transformer understands a sentence as a cloud of high-dimensional vectors, and you can't point at anything to say why it understood it that way (echoing 'attention isn't explanation' from Ch25). I'm not saying go back to CFGs — neural models crush them on performance — but structured representations demonstrate what 'checkable' looks like, and my work (answer contracts, citation alignment, faithfulness gates) is essentially trying to bolt that 'pointable, checkable structure' back onto the powerful but black-box neural base. (2) **Ambiguity resolution is another inverse problem — one sentence maps to many trees, picked by PCFG priors — the same skeleton as perception and RAG.** 'The green green' has two legal trees (ex_4); the sentence alone can't decide which, so the PCFG uses a probabilistic prior to surface the likeliest. Same mathematical skeleton as perception (one 2D image → many 3D scenes) and RAG (one question → several readings): observations underdetermine the solution, disambiguate with priors. And the key discipline holds — know which part is given by the input and which is filled by the prior; treating the PCFG's 'most likely reading' as 'the one correct reading' manufactures a structured hallucination. (3) **ex_5 'Java vs English' is this card's deepest cut: formal languages have verifiable semantics, natural language doesn't — the root difficulty of LLM trustworthiness.** Every Java program has a defined, compositional, verifiable semantics (compile to JVM bytecode = its meaning); English has no formal semantics, meaning depends on context, background knowledge, pragmatics, and 'understanding' can't even be cleanly defined. Yet we're asking LLMs to 'understand' something inherently lacking formal semantics. This cut clarifies what I'm doing: since natural-language 'understanding' can't be formally verified like a program, the only path to trust is to constrain and check model output against verifiable external anchors (retrieved sources, structured facts, citations) — pushing 'understanding that can't be formally verified' as close as possible to 'claims checkable against external evidence.' This chapter's Java-vs-English contrast gives my whole faithfulness line its cleanest problem statement. A bridge: this card, with card 126 (statistical NLP) and card 129 (deep-learning NLP), forms a complete NLP evolution line — data view (statistics) → structure view (grammar) → representation learning (neural) — three ways of seeing language. Trustworthiness demands we not take only the neural performance but recover the structure view's inspectability. 'Natural Language for Communication' is the best exemplar of what verifiable structure looks like — the thing I want to rebuild on the neural base.
:::

::: src
出處 Source：AIMA 3rd ed. §23（Natural Language for Communication）與作者觀點整合。「剖析樹＝顯式可檢驗結構、是 faithfulness 想外掛回神經底座的東西」「歧義消解＝反問題、同感知/RAG 骨架」「Java vs 英文＝形式語意可驗證、自然語言無形式語意＝LLM 可信度根本難處」「資料/結構/表示＝NLP 三視角」為作者原創論述，非 R&N 原文。Author's synthesis based on R&N §23; the parse-tree-as-verifiable-structure, ambiguity-as-inverse-problem, and Java-vs-English-as-the-root-difficulty bridges are the author's original framing.
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

本章與卡 126 **共用同一組 jsurrea NLP 互動**（MIT，chapter-24-nlp）——該組七個面板裡，**後三個正是本章「溝通用語言」的內容**（前三個屬卡 126 的統計 NLP）：

| jsurrea 面板 | 核心互動 | 本章對應 |
|---|---|---|
| **CYK 圖表剖析器** | 輸入句子，看動態規劃自底向上填表、建出剖析樹 | §23.2 句法剖析（DP, O(n³)） |
| **增廣文法一致性** | 調冠詞／名詞的數，看「an agent✓／an agents✗」怎麼被文法擋 | §23.3 增廣文法、一致性 |
| **NLP 的歧義** | 看一句話的多棵剖析樹（詞彙／句法歧義），PCFG 如何用機率挑 | 全章核心：天生歧義 |

（前三面板 N-gram 語言模型／樸素貝氏分類／Viterbi HMM 詞性標註屬統計 NLP，見卡 126。）

::: en
This chapter shares the same jsurrea NLP interactive as card 126 (MIT, chapter-24-nlp) — of its seven panels, the last three are exactly this 'Natural Language for Communication' chapter (the first three are card 126's statistical NLP): **CYK Chart Parser** (type a sentence, watch dynamic programming fill the chart bottom-up and build the parse tree — §23.2 parsing, DP O(n³)), **Augmented Grammar Agreement** (adjust article/noun number, see how 'an agent ✓ / an agents ✗' is blocked by the grammar — §23.3 augmented grammars, agreement), and **Ambiguity in NLP** (see a sentence's multiple parse trees — lexical/syntactic ambiguity — and how a PCFG picks by probability — the chapter's core difficulty). (The first three panels — N-gram LM, Naive-Bayes classification, Viterbi HMM POS tagging — are statistical NLP; see card 126.)
:::

::: src
出處 Source：jsurrea, *AIMA Visualizations*, Natural Language Processing，開源 MIT，`github.com/jsurrea/aima-visualizations`（chapter-24-nlp，與卡 126 共用），作者觀點重述。CYK／一致性／歧義三面板對應 AIMA 3rd ed. 第 23 章。Open-source MIT; author's paraphrase; the CYK/agreement/ambiguity panels correspond to R&N 3rd-ed Ch23.
:::

## 互動視覺化（內嵌） · Live Interactive

**動畫互動**——下面嵌入的是與卡 126 共用的 NLP 互動頁；本章請聚焦 **CYK 剖析／增廣文法一致性／歧義** 三個面板（§23.1–23.3）；右上角「中」鈕可切換中英：

<figure class="lesson-hero" style="margin-top:14px">
<iframe src="/acrobuster-lessons/aima-viz/chapter-24/" title="AIMA 自然語言處理 互動視覺化 (jsurrea, MIT) — 本章聚焦 CYK/一致性/歧義" loading="lazy" style="width:100%;height:820px;border:3px solid #182046;border-radius:14px;background:#0A0A0F" allowfullscreen></iframe>
<figcaption>↑ 現場操作（本章聚焦後三面板）：用 CYK 圖表剖析器輸入句子、看動態規劃建出剖析樹；調增廣文法的數一致性看「an agent✓／an agents✗」；看一句話的多棵剖析樹（詞彙＋句法歧義）與 PCFG 如何用機率挑。（前三面板 n-gram／分類／HMM 屬統計 NLP，見<a href="/acrobuster-lessons/lessons/126-aima-ch24-natural-language-processing.html">卡 126</a>。）載不出就<a href="/acrobuster-lessons/aima-viz/chapter-24/" target="_blank" rel="noopener">另開新視窗</a>（<a href="/acrobuster-lessons/aima-viz/chapter-24-zh/" target="_blank" rel="noopener">中文版</a>）。此動畫由 <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a>（MIT）建置後內嵌於本站，中文介面為本站 runtime overlay、非本站作者原創演算法。<span class="en">Interact live (this chapter: the last three panels): use the CYK chart parser to build a parse tree via dynamic programming; adjust augmented-grammar number agreement to see 'an agent ✓ / an agents ✗'; see a sentence's multiple parse trees (lexical + syntactic ambiguity) and how a PCFG picks by probability. (The first three panels — n-gram / classification / HMM — are statistical NLP; see <a href="/acrobuster-lessons/lessons/126-aima-ch24-natural-language-processing.html">card 126</a>.) If it doesn't load, <a href="/acrobuster-lessons/aima-viz/chapter-24/" target="_blank" rel="noopener">open in a new tab</a> (<a href="/acrobuster-lessons/aima-viz/chapter-24-zh/" target="_blank" rel="noopener">Chinese</a>). Built from <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a> (MIT), self-hosted; the Chinese UI is a runtime overlay. Not this author's original algorithm work.</span></figcaption>
</figure>

## 練習題與解答 · Exercises & Answers

題目取自開源題庫 **aimacode/aima-exercises（MIT）** Ch23；以下三題**皆有作者官方解答（authorsanswer）**，解法依官方版本重述。三題正好對應上面三個互動面板（剖析／機率＋歧義、一致性、形式 vs 自然語言）。

**練習 23.4（官方解）— 給一個名詞片語的 PCFG，回答最長 NP、哪些合法、「the green green」的機率、有哪些歧義、能否算任意字串的生成機率。**

> 官方解：
> **(a) 最長 NP？→（iii）無限多字**——`AdjString` 可以無限長（但機率隨長度指數遞減）。
> **(b) 哪些能以非零機率生成？→（i）a small green village 和（ii）a green green green**。
> **(c)「the green green」的機率？** 這句**能生成兩種方式，機率相加**。若第一個 green 是**形容詞**：`0.6×0.8×0.5×0.5×0.5×0.4 = 0.024`；若第一個 green 是**名詞（複合名詞）**：`0.4×0.8×1.0×0.4×0.4 = 0.0512`。**總機率 = 0.0752。**
> **(d) 有哪些歧義？** **詞彙歧義**（green 有兩個意思：形容詞／名詞）＋**句法歧義**（兩棵不同的剖析樹）。
> **(e) 任意有限字串能算生成機率嗎？→ 可以。** 無 unary cycle／空產生式時，就是把所有（有限多棵）剖析樹的機率相加（inside 演算法高效做到）；一般情況剖析樹可能無限多，但機率仍可用解非終端符的多項式方程組算出。**CFG 的表達力遠弱於圖靈機。**
> 教學點：這題把 **PCFG ＝『給每棵剖析樹一個機率』** 算到底，並直接示範本章核心痛點——**一句話（the green green）有兩棵樹，就是歧義**。(c) 的「機率相加」正是 PCFG 處理歧義的方式：**不排除任何合法剖析，而是給它們機率、挑最可能的**。這對應我〈為什麼重要〉第二條橋：**歧義消解＝靠先驗（機率）在多個合法解裡挑一個**——又一個反問題。

**練習 23.15（官方解）— 增廣 𝓔₁ 文法以處理「冠詞—名詞一致性」：讓「agents」「an agent」是合法 NP，但「agent」「an agents」不是。**

> 官方解：給 NP 與其成分加上 **number 參數**，強制冠詞與名詞的 number 一致：
> `NP(case, number, Third) → Name(number)`
> `NP(case, Plural, Third) → Noun(Plural)`　（光禿複數名詞「agents」可單獨成 NP）
> `NP(case, number, Third) → Article(number) Noun(number)`　（冠詞與名詞 number 必須同）
> `Article(Singular) → a | an | the`；`Article(Plural) → the | some | many`
> 於是「an agent」（Singular＋Singular）✓、「agents」（Plural 單獨）✓，而「agent」（單數名詞不能單獨成 NP）✗、「an agents」（Singular 冠詞配 Plural 名詞）✗。
> 教學點：這題示範 **§23.3 增廣文法**怎麼補 CFG 的洞——純 CFG 無法表達「這兩個位置的 number 必須一致」這種**跨位置約束**，加個參數就解決了。它正對應互動裡的「增廣文法一致性」面板，也呼應我關心的一件事：**好的結構化表示能把『規則』寫得精確又可檢查**（為什麼擋掉 an agents？因為 number 不一致，一眼可查）——這正是神經黑箱做不到的可檢驗性。

**練習 23.5（官方解）— 比較 Java（或任一程式語言）與英文的主要差異，就「理解」問題評論：文法、語意、語用、組合性、語境依賴、詞彙／句法歧義、指代、背景知識，以及「理解」到底是什麼意思。**

> 官方解（重述要點）：
> **文法／句法**：Java 在參考手冊裡**形式定義**、合法性至關重要、不合法程式一律拒收；英文**從未被形式定義、持續變化**，多數交流用「不合文法」的話語完成，且合法性是**漸進的**（有些話只是「有點怪」）。
> **語意**：Java 由語言規範**形式定義**（一個程式的意思＝編譯出的 JVM bytecode）；英文**無形式語意、意思依語境**。
> **語用與語境依賴**：Java 只有少數留給執行環境；英文**幾乎每句話的意思都依使用情境**。
> **組合性**：Java **幾乎全組合**（`A+B` 的意思由 A、B 的意思導出）；英文有組合的部分，但**許多非組合的依賴**。
> **詞彙歧義**：Java 的 `Avg` 可能是變數／類別／函式，但查宣告即可解消（宣告扮演英文裡「背景知識＋語境」的角色）；英文**大量詞彙歧義**。
> **句法歧義**：Java 用語言規範消歧（如 dangling-else 規定 else 屬第二個 if）；英文**大量句法歧義**。
> **指代**：Java 只有 `this`、其餘靠具名參照、作用域決定歧義；英文**大量代詞與指代手法**。
> **背景知識**：Java 解讀程式**不需**背景知識；英文**大量需要**才能消歧。
> **「理解」是什麼**：Java＝把程式翻成 JVM bytecode；英文＝**對話語做出恰當回應、能參與（或選擇不參與但有能力參與）對話**。
> 教學點：這題是本章——其實是整個 NLP——**最深的哲學一刀**。它把「形式語言 vs 自然語言」沿九個維度攤開，結論是：**形式語言的語意可被精確定義與驗證，自然語言不行**。這正是我〈為什麼重要〉第三條橋的來源，也是我整條 faithfulness 研究的問題陳述：**既然自然語言的「理解」無法像程式那樣被形式驗證，可信的唯一出路就是對著可查證的外部證據去約束與核對**——把無法形式驗證的「理解」，盡量逼近可對外部錨點核對的「斷言」。

::: en
Questions from the open-source **aimacode/aima-exercises (MIT)** Ch23; all three below **have official author solutions (authorsanswer)** and are restated; they map to the three interactive panels (parsing/probability+ambiguity, agreement, formal-vs-natural). **23.4 (official) — PCFG for noun phrases:** (a) longest NP = infinitely many words (AdjString can be unbounded, probability decaying exponentially); (b) 'a small green village' and 'a green green green' have nonzero probability; (c) 'the green green' generates two ways — first green as adjective: 0.6×0.8×0.5×0.5×0.5×0.4 = 0.024; first green as noun (compound): 0.4×0.8×1.0×0.4×0.4 = 0.0512; total = 0.0752; (d) lexical ambiguity (green = adjective/noun) + syntactic ambiguity (two parse trees); (e) yes, the generation probability of any finite string is computable (sum over the finitely many parses via the inside algorithm; in general by solving polynomial equations; CFGs are far weaker than Turing machines). Teaching note: PCFG = 'a probability per parse tree,' and (c)'s probability-adding is how PCFGs handle ambiguity — don't exclude any legal parse, give them probabilities and pick the likeliest — an inverse problem (second bridge). **23.15 (official) — augment 𝓔₁ for article-noun agreement:** add a number parameter forcing article and noun to agree: NP(case,number,Third)→Name(number); NP(case,Plural,Third)→Noun(Plural); NP(case,number,Third)→Article(number) Noun(number); Article(Singular)→a|an|the; Article(Plural)→the|some|many. So 'an agent' ✓, 'agents' ✓, 'agent' ✗ (singular noun can't be a bare NP), 'an agents' ✗ (number mismatch). Teaching note: augmented grammars patch what a plain CFG can't express — a cross-position constraint ('these two positions' number must match') — solved by a parameter; checkability a neural black box lacks. **23.5 (official) — Java vs English, the 'understanding' problem:** grammar/syntax (Java formally defined, grammaticality crucial; English never formally defined, graded acceptability), semantics (Java formally defined = JVM bytecode; English no formal semantics, context-dependent), pragmatics (Java minimal; English pervasive), compositionality (Java almost fully compositional; English many non-compositional dependencies), lexical ambiguity (Java resolvable by declaration; English pervasive), syntactic ambiguity (Java resolved by spec, e.g. dangling-else; English pervasive), reference (Java only 'this' + scoped names; English many pronouns), background knowledge (Java none needed; English much needed), and 'understanding' (Java = translate to bytecode; English = respond appropriately, participate in dialog). Teaching note: the deepest cut of the chapter — and of NLP — along nine dimensions: formal languages' semantics can be precisely defined and verified, natural language's cannot; this is the source of my third bridge and the problem statement of my whole faithfulness line — since natural-language 'understanding' can't be formally verified like a program, the only path to trust is to constrain and check against verifiable external evidence.
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）Ch23（Natural Language for Communication）ex_4 / ex_15 / ex_5；三題均附官方作者解（`answers/authorsanswer.md`），本卡依官方解重述並加教學註解。Questions © aima-exercises (MIT); all three have official authorsanswer, restated with teaching notes.
:::

## 一句話帶走 · Takeaway

溝通用的自然語言（3rd Ch23）與統計 NLP（卡 126）是看語言的兩種眼睛：**統計把語言當「資料」（數詞頻），本章把語言當「結構」（文法、剖析樹、組合語意）**。順「文法 → 剖析 → 語意」走：**片語結構文法**（CFG 描述合法句、PCFG 加機率）、**CYK 句法剖析**（動態規劃 O(n³) 找出所有剖析樹）、**增廣文法與組合語意**（加參數管冠詞—名詞一致性、把樹翻成邏輯式）。最大痛點是**自然語言天生歧義**——「the green green」有兩棵剖析樹（詞彙＋句法歧義），PCFG 用機率（0.0512 > 0.024）挑最可能那棵。三條橋：**剖析樹＝顯式可檢驗的結構**（和神經黑箱相反，是 faithfulness 想外掛回神經底座的東西）、**歧義消解＝反問題**（靠 PCFG 先驗消歧，同感知／RAG 骨架）、**ex_5「Java vs 英文」**＝形式語言有可驗證語意、自然語言沒有（＝要 LLM「理解」無形式語意之物的根本難處，也是我 faithfulness 研究的問題陳述）。本章與卡 126、卡 129 合成完整的「資料→結構→表示」NLP 演進線。

::: en
Natural Language for Communication (3rd-ed Ch23) and statistical NLP (card 126) are two eyes on language: statistics treats it as data (word counts), this chapter as structure (grammar, parse trees, compositional semantics). The arc runs grammar → parsing → semantics: phrase-structure grammars (CFG for legal sentences, PCFG adds probabilities), CYK syntactic analysis (dynamic programming, O(n³), finds all parse trees), and augmented grammars + compositional semantics (parameters for article-noun agreement, trees into logical forms). The core difficulty is inherent ambiguity — 'the green green' has two parse trees (lexical + syntactic), and a PCFG picks the likeliest by probability (0.0512 > 0.024). Three bridges: a parse tree is explicit, verifiable structure (opposite of the neural black box — the thing faithfulness wants to bolt back onto the neural base); ambiguity resolution is an inverse problem (disambiguated by PCFG priors, same skeleton as perception/RAG); and ex_5 'Java vs English' = formal languages have verifiable semantics, natural language doesn't (the root difficulty of asking an LLM to 'understand' something lacking formal semantics, and the problem statement of my faithfulness research). This chapter, with cards 126 and 129, forms the complete 'data → structure → representation' NLP evolution line.
:::
