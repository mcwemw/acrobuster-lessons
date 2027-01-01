---
id: "115"
slug: aima-ch12-quantifying-uncertainty
tag: AI/AIMA
title: "AIMA Ch12：量化不確定性——用機率把「不知道」變成數字；full joint 是地基但會爆炸，靠獨立性與貝氏規則把它壓小"
title_en: "AIMA Ch12: Quantifying Uncertainty — Turn \"I Don't Know\" into a Number with Probability; the Full Joint Is the Foundation but Explodes, so Independence and Bayes' Rule Shrink It"
title_short: AIMA Ch12 量化不確定性
summary: 我的統整觀點：Ch7–11 的邏輯代理假設世界非真即假；但真實代理面對的是不確定——不是世界模糊，而是我們又懶（laziness，寫不完所有例外）又無知（ignorance，資訊不全）。Ch12 的突破是換了一把尺：用機率把「我有多相信」變成 0–1 的數字，再用期望效用（MEU）接到決策。全章的地基是 full joint distribution（把所有變數組合的機率列成一張大表）——理論上萬能：任何查詢都能用邊際化（加掉不管的變數）＋正規化（除以證據機率）算出。但它的格數隨變數指數爆炸，根本存不下。於是兩把剪刀登場：①獨立性（independence）把大聯合拆成小因子相乘；②貝氏規則（Bayes' rule）`P(因|果)=P(果|因)P(因)/P(果)`，讓你用「容易取得的方向」算「想要的方向」，並一條條把證據乘進來（naive Bayes）。一句話：機率是把不確定數字化的語言，full joint 是定義、獨立性與貝氏是讓它算得動的工程——這正是今天「校準信心」「用證據更新信念」的 RAG／trustworthy 代理的祖先。
summary_en: "My unifying view: the logical agents of Ch7–11 assume the world is simply true or false; a real agent faces uncertainty — not because the world is fuzzy, but because we are both lazy (can't enumerate every exception) and ignorant (information is incomplete). Ch12's move is to change the ruler: use probability to turn 'how much do I believe this' into a number in 0–1, then connect it to decisions via maximum expected utility (MEU). The foundation is the full joint distribution (a giant table of the probability of every combination of variables) — in theory omnipotent: any query is answered by marginalization (sum out the variables you don't care about) + normalization (divide by the evidence probability). But its cells explode exponentially in the number of variables, so it can't be stored. Two scissors follow: (1) independence factors the big joint into a product of small factors; (2) Bayes' rule `P(cause|effect)=P(effect|cause)P(cause)/P(effect)` lets you compute the direction you want from the direction that's easy to get, and multiply evidence in one piece at a time (naive Bayes). In one line: probability is the language that quantifies uncertainty, the full joint is the definition, and independence + Bayes are the engineering that makes it tractable — the ancestor of today's calibrated-confidence, evidence-updates-belief RAG / trustworthy agents."
links: []
---
## 🦞 5A10 縱貫導覽 · 5A10's Through-Line

**🦞 嗨，我是 5A10。** 開始這一章前，先給你一條**縱貫線**——看 Ch12 在整套 AIMA 的哪裡、從哪來、往哪去。這套講義是一條連續的故事，不是零散章節：

<figure class="lesson-hero" style="margin:8px 0 14px">
<svg viewBox="0 0 720 240" width="100%" role="img" aria-label="5A10 的 AIMA 縱貫導覽:全書是一條表示法階梯。左段是邏輯代理時期第 7 到 11 章(命題邏輯、一階邏輯、FOL 推論、知識表示、自動規劃),世界被當成非真即假。中間經過一個轉折 換一把尺、改用信念度,來到你現在這一章 第 12 章 量化不確定性,是機率的地基。右段往機率推理時期第 13 到 17 章(貝氏網路、時序推理、決策)延伸。5A10 在最左邊帶路。">
<rect x="0" y="0" width="720" height="240" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">5A10 的 AIMA 縱貫導覽：全書是一條「表示法階梯」</text>
<g font-family="Helvetica,Arial,sans-serif">
<image href="../assets/acro-5a10.png" x="18" y="92" width="74" height="80"/>
<text x="55" y="186" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">5A10 帶路</text>
<!-- spine -->
<line x1="104" y1="118" x2="700" y2="118" stroke="#2A335E" stroke-width="3"/>
<!-- left: logic era -->
<rect x="110" y="78" width="210" height="80" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="215" y="100" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">邏輯代理 Ch7–11</text>
<text x="215" y="120" text-anchor="middle" fill="#8892b0" font-size="10">命題→一階→FOL推論→</text>
<text x="215" y="136" text-anchor="middle" fill="#8892b0" font-size="10">知識表示→自動規劃</text>
<text x="215" y="152" text-anchor="middle" fill="#e39a95" font-size="10">世界＝非真即假</text>
<!-- transition arrow -->
<path d="M322,118 H352" fill="none" stroke="#F2C14E" stroke-width="2.5" marker-end="url(#tl)"/>
<defs><marker id="tl" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#F2C14E"/></marker></defs>
<text x="360" y="70" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">換一把尺</text>
<text x="360" y="172" text-anchor="middle" fill="#e6cf92" font-size="9">改用信念度</text>
<!-- center: Ch12 YOU ARE HERE -->
<rect x="356" y="84" width="150" height="68" rx="10" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="431" y="106" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">Ch12 量化不確定性</text>
<text x="431" y="124" text-anchor="middle" fill="#9fd9b0" font-size="10">機率的地基</text>
<text x="431" y="142" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">【你在這】</text>
<path d="M508,118 H538" fill="none" stroke="#34C759" stroke-width="2.5" marker-end="url(#tr)"/>
<defs><marker id="tr" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#34C759"/></marker></defs>
<text x="545" y="70" text-anchor="middle" fill="#34C759" font-size="10" font-weight="700">把獨立性畫成圖</text>
<!-- right: prob era -->
<rect x="542" y="82" width="162" height="72" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="623" y="104" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">機率推理 Ch13→17</text>
<text x="623" y="124" text-anchor="middle" fill="#8892b0" font-size="10">貝氏網路→時序推理</text>
<text x="623" y="140" text-anchor="middle" fill="#8892b0" font-size="10">→決策</text>
<text x="360" y="212" text-anchor="middle" fill="#8892b0" font-size="10">同一條主線：每一章都在升級「能表示什麼」——從真假、到物件關係、到帶信念度、再到帶因果結構的信念網路。</text>
</g>
</svg>
<figcaption>↑ <strong>縱貫線</strong>：AIMA 是一條連續的<strong>表示法階梯</strong>。<strong>從哪來</strong>→ 邏輯代理（<a href="/acrobuster-lessons/lessons/113-aima-ch11-automated-planning.html">Ch11 自動規劃</a> 等 Ch7–11，世界非真即假）；<strong style="color:#34C759">你在這</strong>→ Ch12 換一把尺，用機率記「我有多相信」；<strong>往哪去</strong>→ <a href="/acrobuster-lessons/lessons/116-aima-ch13-probabilistic-reasoning.html">Ch13 貝氏網路</a>（把獨立性畫成圖）→ 時序推理 → 決策。<span class="en">The through-line: AIMA is one continuous representation ladder. From: logical agents (<a href="/acrobuster-lessons/lessons/113-aima-ch11-automated-planning.html">Ch11</a> etc., a true/false world). You are here: Ch12 changes the ruler to probability. To: <a href="/acrobuster-lessons/lessons/116-aima-ch13-probabilistic-reasoning.html">Ch13 Bayesian networks</a> → temporal reasoning → decisions.</span></figcaption>
</figure>

**🦞 5A10 的三句話導覽** — **① 從哪來**：Ch7–11 的邏輯代理把世界當成**非真即假**，用宣告式句子＋推論演算法做事。**② 你在這**：真實代理面對的是不確定——不是世界模糊，而是我們**又懶又無知**；Ch12 換一把尺，用機率把「我有多相信」變成 0–1 的數字（這是機率的**地基**）。**③ 往哪去**：Ch13 把「獨立性」畫成一張圖（貝氏網路），讓機率算得動；再接時序推理（Ch14）與決策（Ch15–17）。**一句話**：全書是一條**表示法階梯**，每一章都在升級「能表示什麼」，而 Ch12 是從「邏輯」跨進「機率」的那一階。

::: en
**🦞 Hi, I'm 5A10.** Before we start, here's the *through-line* — where Ch12 sits in the whole AIMA arc. This course is one continuous story, not scattered chapters. **① From:** the logical agents of Ch7–11 treat the world as crisply true/false, using declarative sentences + inference. **② You are here:** a real agent faces uncertainty — not a fuzzy world but our own laziness and ignorance; Ch12 changes the ruler, turning "how much I believe" into a 0–1 number (the foundation of probability). **③ To:** Ch13 draws independence as a graph (Bayesian networks) to make probability tractable, then temporal reasoning (Ch14) and decisions (Ch15–17). In one line: the whole book is a *representation ladder*, each chapter upgrading *what you can represent*, and Ch12 is the step that crosses from logic into probability.
:::

::: src
出處 Source：縱貫導覽為本站作者原創的全書脈絡統整（5A10 敘事），對應 AIMA 4th ed. 各章定位；表示法階梯觀點為作者論述。Author's original through-line overview (5A10 narration) of the AIMA 4e arc; the representation-ladder framing is the author's.
:::

## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/115-aima-ch12-quantifying-uncertainty.png?v=5" alt="ACROBUSTER AIMA Ch12 圖卡：不確定＝又懶又無知，改用機率當尺；full joint 是萬能地基但 2ⁿ 爆炸，靠獨立性拆因子與貝氏換方向兩把剪刀壓小。四格重點：機率＝信念度＋MEU、full joint 萬能但會爆炸、獨立性拆成小因子相乘、貝氏用證據更新信念（後驗正比先驗×概似，naive Bayes 一條條乘）。一句話：貝氏＝用證據更新信念＝RAG／trustworthy 代理校準信心的祖先。" />
</figure>

<figure class="lesson-hero">
<svg viewBox="0 0 720 240" width="100%" role="img" aria-label="量化不確定性概觀圖：把『我有多相信』放上一條 0 到 1 的機率尺(0=一定不、0.5=對半、1=一定)。不確定來自兩個人為原因：laziness 懶得寫完所有例外、ignorance 資訊不全。地基是 full joint distribution 大表,任何查詢用邊際化加正規化算出;但格數指數爆炸,靠獨立性拆成小因子、貝氏規則換方向把它壓小。">
<rect x="0" y="0" width="720" height="240" rx="16" fill="#0F1535"/>
<text x="360" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">量化不確定性：把「我有多相信」變成 0–1 的數字</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- probability ruler -->
<rect x="80" y="58" width="560" height="18" rx="9" fill="#182046" stroke="#2A335E"/>
<rect x="80" y="58" width="560" height="18" rx="9" fill="url(#pg)"/>
<defs><linearGradient id="pg" x1="0" x2="1"><stop offset="0" stop-color="#E74238"/><stop offset="0.5" stop-color="#F2C14E"/><stop offset="1" stop-color="#34C759"/></linearGradient></defs>
<text x="80" y="96" text-anchor="middle" fill="#e39a95" font-size="11">0 一定不</text>
<text x="360" y="96" text-anchor="middle" fill="#e6cf92" font-size="11">0.5 對半</text>
<text x="640" y="96" text-anchor="middle" fill="#9fd9b0" font-size="11">1 一定會</text>
<!-- two causes -->
<rect x="80" y="118" width="250" height="44" rx="10" fill="#101838" stroke="#2A335E"/>
<text x="205" y="138" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">懶 laziness</text>
<text x="205" y="154" text-anchor="middle" fill="#8892b0" font-size="10">寫不完所有例外規則</text>
<rect x="390" y="118" width="250" height="44" rx="10" fill="#101838" stroke="#2A335E"/>
<text x="515" y="138" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">無知 ignorance</text>
<text x="515" y="154" text-anchor="middle" fill="#8892b0" font-size="10">資訊天生不完整</text>
<!-- foundation -> scissors -->
<rect x="80" y="178" width="250" height="44" rx="10" fill="#1b2550" stroke="#2A335E"/>
<text x="205" y="198" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">地基：full joint 大表</text>
<text x="205" y="214" text-anchor="middle" fill="#8892b0" font-size="10">萬能但格數指數爆炸</text>
<text x="348" y="204" text-anchor="middle" fill="#F2C14E" font-size="18" font-weight="700">→</text>
<rect x="390" y="178" width="250" height="44" rx="10" fill="#13351f" stroke="#34C759"/>
<text x="515" y="198" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">兩把剪刀壓小</text>
<text x="515" y="214" text-anchor="middle" fill="#9fd9b0" font-size="10">獨立性拆因子 · 貝氏換方向</text>
</g>
</svg>
<figcaption>不確定不是世界模糊，而是我們<strong>又懶又無知</strong>；機率把「我有多相信」放上一條 0–1 的尺。地基是 <strong>full joint 大表</strong>（萬能但指數爆炸），靠<strong>獨立性</strong>與<strong>貝氏規則</strong>兩把剪刀壓小才算得動。<span class="en">Uncertainty isn't a fuzzy world but our own laziness and ignorance; probability puts "how much I believe" on a 0–1 ruler. The full joint distribution is the foundation (omnipotent but exponentially large); independence and Bayes' rule are the two scissors that make it tractable.</span></figcaption>
</figure>

**為何用機率（§12.1）**——邏輯的毛病是**資格問題（qualification problem）**：想寫「牙痛⇒蛀牙」，但牙痛也可能是牙齦病、膿腫……窮舉不完；寫成雙條件又得補無數例外。機率換個做法：不保證「一定」，而給一個**信念度** `P(蛀牙|牙痛)=0.8`。做決定時配上**效用**，選**期望效用最大（MEU）**的行動——這就是理性代理在不確定下的判準。

> 我的統整：不確定的來源是**人為的**，不是世界的——**laziness**（規則寫不完）＋**ignorance**（資訊不全）。機率不是「世界很玄」，而是「我對命題的信念度」。這條 Bayesian 觀點（機率＝degree of belief，不是長期頻率）正是今天我們談 LLM**「校準信心」**的底：一個 trustworthy 代理不只要答對，還要**知道自己有多確定**。

::: en
**Why probability (§12.1).** Logic's flaw is the *qualification problem*: to write "toothache ⇒ cavity" you'd have to enumerate endless exceptions (gum disease, abscess…). Probability instead gives a *degree of belief* `P(cavity|toothache)=0.8` rather than a guarantee. Paired with *utilities*, a rational agent chooses the action of *maximum expected utility (MEU)* — the decision criterion under uncertainty. My point: uncertainty is *ours*, not the world's — laziness (can't finish the rules) + ignorance (incomplete information). Probability is a *degree of belief in a proposition*, not a long-run frequency; this Bayesian stance is the foundation of today's talk of *calibrated confidence* in LLMs — a trustworthy agent must not only be right but *know how sure it is*.
:::

::: src
出處 Source：AIMA 4th ed. §12.1（acting under uncertainty, MEU）／§12.2（basic probability notation），作者改寫重述。「不確定＝laziness＋ignorance，機率＝信念度，是校準信心的祖先」為作者論述軸。Paraphrased from R&N 4e §12.1–12.2; the "uncertainty = laziness + ignorance; probability as degree of belief = ancestor of calibrated confidence" framing is the author's.
:::

---

**Full joint distribution ＝萬能地基（§12.3）**——把所有變數的每個組合各給一格機率，整張表加總＝1。任何查詢都能從它算出，靠兩個動作：**邊際化（marginalization）**＝把不管的變數「加掉」；**正規化（normalization）**＝算條件機率時除以證據機率（或把比例調到加總為 1）。

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 300" width="100%" role="img" aria-label="full joint 推論示意：兩個布林變數 蛀牙 Cavity 與 牙痛 Toothache 的 2x2 聯合機率表,四格 0.12 0.08 0.08 0.72 加總為 1。想算 P(Cavity) 就把該列兩格相加(邊際化)=0.2。想算 P(Cavity 真 | Toothache 真)=該格 0.12 除以 Toothache 那欄合計 0.2 等於 0.6(正規化)。">
<rect x="0" y="0" width="720" height="300" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">從 full joint 算查詢：邊際化（加掉）＋正規化（除證據）</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="13">
<!-- table -->
<text x="250" y="66" text-anchor="middle" fill="#8892b0" font-size="11">牙痛 Toothache = 真</text>
<text x="370" y="66" text-anchor="middle" fill="#8892b0" font-size="11">牙痛 = 假</text>
<text x="90" y="92" fill="#8892b0" font-size="11">蛀牙 Cavity=真</text>
<rect x="200" y="78" width="100" height="40" rx="6" fill="#13351f" stroke="#34C759" stroke-width="2"/><text x="250" y="103" text-anchor="middle" fill="#34C759" font-size="14" font-weight="700">0.12</text>
<rect x="320" y="78" width="100" height="40" rx="6" fill="#101838" stroke="#2A335E"/><text x="370" y="103" text-anchor="middle" fill="#F5F7FC">0.08</text>
<text x="90" y="140" fill="#8892b0" font-size="11">蛀牙 Cavity=假</text>
<rect x="200" y="126" width="100" height="40" rx="6" fill="#101838" stroke="#2A335E"/><text x="250" y="151" text-anchor="middle" fill="#F5F7FC">0.08</text>
<rect x="320" y="126" width="100" height="40" rx="6" fill="#101838" stroke="#2A335E"/><text x="370" y="151" text-anchor="middle" fill="#F5F7FC">0.72</text>
<text x="434" y="103" fill="#8892b0" font-size="10">列加=0.20</text>
<text x="434" y="151" fill="#8892b0" font-size="10">列加=0.80</text>
<line x1="200" y1="174" x2="420" y2="174" stroke="#2A335E"/>
<text x="250" y="190" text-anchor="middle" fill="#F2C14E" font-size="11" font-weight="700">欄加=0.20</text>
<text x="370" y="190" text-anchor="middle" fill="#8892b0" font-size="10">欄加=0.80</text>
<!-- ops -->
<rect x="60" y="214" width="290" height="68" rx="10" fill="#101838" stroke="#2A335E"/>
<text x="205" y="236" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">邊際化：P(蛀牙)</text>
<text x="205" y="256" text-anchor="middle" fill="#9fd9b0" font-size="11">把「牙痛真/假」兩格加掉</text>
<text x="205" y="274" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">0.12 + 0.08 = 0.20</text>
<rect x="370" y="214" width="290" height="68" rx="10" fill="#13351f" stroke="#34C759"/>
<text x="515" y="236" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">正規化：P(蛀牙|牙痛)</text>
<text x="515" y="256" text-anchor="middle" fill="#9fd9b0" font-size="11">該格 ÷ 證據(牙痛)那欄合計</text>
<text x="515" y="274" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">0.12 ÷ 0.20 = 0.60</text>
</g>
</svg>
<figcaption>↑ 一張 2×2 <strong>full joint</strong>（蛀牙×牙痛）。想要什麼都從它算：<strong>P(蛀牙)</strong> 把「牙痛真/假」<strong>加掉</strong>（邊際化）＝0.2；<strong>P(蛀牙|牙痛)</strong> 把該格除以「牙痛」那欄合計（<strong>正規化</strong>）＝0.12/0.2＝<strong style="color:#34C759">0.6</strong>。問題：n 個布林變數就要 2ⁿ 格 → 指數爆炸、存不下、也估不準。<span class="en">A 2×2 full joint (Cavity × Toothache). Every query comes from it: P(Cavity) sums out Toothache (marginalization) = 0.2; P(Cavity|Toothache) divides the cell by the Toothache column total (normalization) = 0.12/0.2 = 0.6. The catch: n Boolean variables need 2ⁿ cells → exponential, unstorable, and impossible to estimate well. Author's original figure of R&N 4e §12.3.</span></figcaption>
</figure>

::: en
**The full joint distribution (§12.3)** assigns a probability to every combination of variables (summing to 1). Any query follows by two moves: *marginalization* (sum out variables you don't care about) and *normalization* (divide by the evidence probability, or rescale to sum to 1). But n Boolean variables need 2ⁿ cells — the table explodes, cannot be stored, and cannot be estimated from finite data. The rest of the chapter is about escaping this table.
:::

::: src
出處 Source：AIMA 4th ed. §12.3（inference using full joint distributions）；蛀牙/牙痛數值為課本經典示例，作者重繪為決定性小表。Figure redrawn by the author from R&N 4e §12.3's canonical dentistry example.
:::

**為什麼 full joint 會「爆炸」· the 2ⁿ blow-up**——萬能的代價是**大小**：n 個布林變數的 full joint 要 `2ⁿ` 格。看著小，長得快——

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 230" width="100%" role="img" aria-label="full joint 格數隨變數數目指數成長:1 個變數 2 格、2 個 4 格、3 個 8 格、10 個 1024 格、20 個 約 100 萬格、30 個 約 10 億格。長條以對數高度呈現,說明 full joint 理論萬能但實務存不下、也估不準。">
<rect x="0" y="0" width="720" height="230" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">full joint 格數 ＝ 2ⁿ：變數一多就存不下</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="11">
<rect x="70" y="150" width="60" height="30" rx="4" fill="#34C759"/><text x="100" y="170" text-anchor="middle" fill="#0F1535" font-weight="700">2</text><text x="100" y="198" text-anchor="middle" fill="#8892b0">n=1</text>
<rect x="170" y="134" width="60" height="46" rx="4" fill="#34C759"/><text x="200" y="162" text-anchor="middle" fill="#0F1535" font-weight="700">4</text><text x="200" y="198" text-anchor="middle" fill="#8892b0">n=2</text>
<rect x="270" y="116" width="60" height="64" rx="4" fill="#6fcf97"/><text x="300" y="150" text-anchor="middle" fill="#0F1535" font-weight="700">8</text><text x="300" y="198" text-anchor="middle" fill="#8892b0">n=3</text>
<rect x="370" y="92" width="60" height="88" rx="4" fill="#F2C14E"/><text x="400" y="118" text-anchor="middle" fill="#0F1535" font-weight="700">1024</text><text x="400" y="198" text-anchor="middle" fill="#8892b0">n=10</text>
<rect x="470" y="70" width="60" height="110" rx="4" fill="#e0943a"/><text x="500" y="92" text-anchor="middle" fill="#0F1535" font-weight="700">約100萬</text><text x="500" y="198" text-anchor="middle" fill="#8892b0">n=20</text>
<rect x="570" y="52" width="60" height="128" rx="4" fill="#E74238"/><text x="600" y="74" text-anchor="middle" fill="#F5F7FC" font-weight="700">約10億</text><text x="600" y="198" text-anchor="middle" fill="#8892b0">n=30</text>
<text x="360" y="222" text-anchor="middle" fill="#8892b0" font-size="10">（長條高度為示意對數尺；格數隨 n 指數成長）</text>
</g>
</svg>
<figcaption>↑ 才 30 個布林變數，full joint 就要 <strong style="color:#E74238">約 10 億格</strong>——存不下、也沒有那麼多資料把每格估準。這就是為何「萬能的定義」救不了實務，必須靠下一段的兩把剪刀。<span class="en">Just 30 Boolean variables already need ~1 billion cells — unstorable, and you'll never have enough data to estimate each one. That's why the "omnipotent definition" fails in practice and we need the two scissors next. Author's figure.</span></figcaption>
</figure>

**🦞 白話版演練：萌蝦家族今晚誰值夜班？· marginalize & normalize, crayfish-style**——把 §12.3 的兩個動作用一桌生活資料跑一次。家裡記錄了「**當晚是否下雨 Rain**」與「**IKARI 是否值夜班 Duty**」兩件事長期一起出現的頻率，湊成一張 2×2 full joint：

| | Duty＝值班 | Duty＝沒值 | 列加（邊際） |
|---|---|---|---|
| **Rain＝下雨** | 0.20 | 0.10 | **P(下雨)=0.30** |
| **Rain＝沒雨** | 0.30 | 0.40 | **P(沒雨)=0.70** |
| **欄加（邊際）** | **P(值班)=0.50** | P(沒值)=0.50 | 合計 1.00 |

- **5A10 問邊際化**：「不管下不下雨，IKARI 今晚值班的機率？」→ 把 Rain 兩列**加掉**：`P(值班)=0.20+0.30=0.50`。
- **Manten 問正規化**：「**已知今晚在下雨**，IKARI 值班的機率？」→ 取該格除以證據（下雨）那列合計：`P(值班|下雨)=0.20 / 0.30 ≈ 0.67`。
- **一句話**：邊際化＝「把不關心的變數加掉」；正規化＝「把焦點縮到證據成立的那一塊、再把機率調到加總為 1」。**所有機率查詢都是這兩招的組合**——full joint 只要存在，答案就在裡面。

::: en
**Why the full joint blows up.** The price of omnipotence is *size*: n Boolean variables need `2ⁿ` cells — 30 variables already ≈ 1 billion. **🦞 Plain-language run: who's on night duty tonight?** From a 2×2 joint over Rain and IKARI's night Duty: *marginalize* "P(duty) ignoring rain" = sum out Rain = 0.20+0.30 = 0.50; *normalize* "P(duty | raining)" = the cell over the evidence row = 0.20/0.30 ≈ 0.67. Marginalization sums out what you don't care about; normalization restricts to the evidence slice and rescales to sum to 1 — every probabilistic query is a combination of these two, and the answer is already inside the full joint if it exists.
:::

::: src
出處 Source：2ⁿ 成長圖與萌蝦家族「下雨×值班」小表為作者原創教學示例，示範 §12.3 邊際化/正規化；數值為教學虛構。Author's original figure and mascot example of R&N 4e §12.3 (illustrative numbers).
:::

---

**獨立性＋貝氏規則＝兩把剪刀（§12.4–12.5）**——**獨立性**：若 X、Y 獨立，`P(X,Y)=P(X)P(Y)`，大聯合就拆成小因子相乘，格數從相乘變相加。**貝氏規則**：`P(因|果) = P(果|因)·P(因) / P(果)`——讓你用「**容易量的方向**」（看了病因，症狀多常出現＝因果知識）算出「**想要的方向**」（看到症狀，多可能是這個病＝診斷）。多個條件獨立的證據可**一條條乘進來**＝**naive Bayes**：`P(因|證據_1,…,證據_n) ∝ P(因)·∏ P(證據_i|因)`。

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 250" width="100%" role="img" aria-label="貝氏規則換方向示意：左邊是容易取得的因果方向 P(症狀|病因)與先驗 P(病因);右邊是想要的診斷方向 P(病因|症狀)。中間貝氏規則把左邊翻成右邊:後驗正比於 先驗乘上概似。多個條件獨立證據可一條條相乘(naive Bayes)。">
<rect x="0" y="0" width="720" height="250" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">貝氏規則：用「容易量的方向」算「想要的方向」</text>
<g font-family="Helvetica,Arial,sans-serif">
<rect x="40" y="58" width="220" height="110" rx="10" fill="#101838" stroke="#2A335E"/>
<text x="150" y="82" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">容易量（因果）</text>
<text x="150" y="108" text-anchor="middle" fill="#9fd9b0" font-size="12">概似 P(症狀 | 病因)</text>
<text x="150" y="132" text-anchor="middle" fill="#9fd9b0" font-size="12">先驗 P(病因)</text>
<text x="150" y="154" text-anchor="middle" fill="#8892b0" font-size="10">「這病通常有什麼症狀」</text>
<path d="M268,113 H330" fill="none" stroke="#F2C14E" stroke-width="2.5" marker-end="url(#bA)"/>
<defs><marker id="bA" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#F2C14E"/></marker></defs>
<rect x="338" y="92" width="110" height="44" rx="8" fill="#3a2f10" stroke="#F2C14E"/>
<text x="393" y="110" text-anchor="middle" fill="#F2C14E" font-size="11" font-weight="700">貝氏規則</text>
<text x="393" y="126" text-anchor="middle" fill="#e6cf92" font-size="10">翻方向</text>
<path d="M456,113 H520" fill="none" stroke="#34C759" stroke-width="2.5" marker-end="url(#bG)"/>
<defs><marker id="bG" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#34C759"/></marker></defs>
<rect x="528" y="58" width="160" height="110" rx="10" fill="#13351f" stroke="#34C759"/>
<text x="608" y="86" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">想要（診斷）</text>
<text x="608" y="112" text-anchor="middle" fill="#9fd9b0" font-size="12">後驗 P(病因|症狀)</text>
<text x="608" y="140" text-anchor="middle" fill="#8892b0" font-size="10">「看到症狀，多可能是這病」</text>
<rect x="40" y="188" width="648" height="44" rx="10" fill="#101838" stroke="#2A335E"/>
<text x="360" y="208" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">後驗 正比 先驗 × 概似　→　多個條件獨立證據一條條乘進來（naive Bayes）</text>
<text x="360" y="225" text-anchor="middle" fill="#8892b0" font-size="10">P(因 | 證據1..n) 正比 P(因) × P(證據1|因) × … × P(證據n|因)</text>
</g>
</svg>
<figcaption>↑ <strong>貝氏規則</strong>把「<strong style="color:#F2C14E">容易量的因果方向</strong>」`P(症狀|病因)`翻成「<strong style="color:#34C759">想要的診斷方向</strong>」`P(病因|症狀)`：<strong>後驗 ∝ 先驗 × 概似</strong>。證據彼此條件獨立時，就能**一條條乘進來**（naive Bayes），不必存整張 full joint。<span class="en">Bayes' rule flips the easy causal direction P(symptom|cause) into the wanted diagnostic direction P(cause|symptom): posterior ∝ prior × likelihood. When evidence is conditionally independent, you multiply it in one piece at a time (naive Bayes) — no full joint needed. Author's original figure of R&N 4e §12.5.</span></figcaption>
</figure>

> 我的統整：貝氏規則就是**「用證據更新信念」的數學**——先驗是你原本的猜，概似是新證據多符合，後驗是更新後的信念。這正是 RAG／trustworthy 代理的核心動作：**檢索到的證據該把答案的信念往哪調、調多少**。naive Bayes 的「一條條乘證據」也是**重排序（re-ranking）／證據聚合**的祖先。獨立性假設則是**所有可行機率系統的工程命脈**——full joint 存不下，是「假設某些東西獨立」才讓 Ch13 的貝氏網路、今天的機率圖模型算得動。

::: en
**Independence + Bayes' rule (§12.4–12.5).** *Independence*: if X, Y are independent, `P(X,Y)=P(X)P(Y)`, factoring the big joint into small factors (multiplication of sizes becomes addition). *Bayes' rule*: `P(cause|effect)=P(effect|cause)P(cause)/P(effect)` computes the *wanted* direction from the *easy-to-measure* one. Conditionally independent evidence multiplies in one piece at a time — *naive Bayes*: `P(cause|e_1,…,e_n) ∝ P(cause)·∏ P(e_i|cause)`. My point: Bayes' rule is the mathematics of *updating belief with evidence* — prior = your initial guess, likelihood = how well new evidence fits, posterior = the updated belief. This is the core act of a RAG / trustworthy agent: how far and in which direction should retrieved evidence move the answer's belief. Naive Bayes' "multiply evidence in" is the ancestor of re-ranking / evidence aggregation; and the independence assumption is the lifeblood of every tractable probabilistic system — the full joint can't be stored, so assuming some things independent is what makes Ch13's Bayesian networks (and today's probabilistic graphical models) computable.
:::

::: src
出處 Source：AIMA 4th ed. §12.4（independence）／§12.5（Bayes' rule, combining evidence, naive Bayes），作者改寫重述。「貝氏＝用證據更新信念＝RAG 證據聚合祖先」為作者原創論述。Paraphrased from R&N 4e §12.4–12.5; the "Bayes = updating belief with evidence = ancestor of RAG evidence aggregation" bridge is the author's.
:::

**🦞 naive Bayes 特寫：Manten 幫家族信箱擋垃圾信 · multiply evidence in, crayfish-style**——naive Bayes 最經典的應用就是垃圾信過濾。把「這封信是不是垃圾」當 cause，信裡出現的每個字當一條條**條件獨立**的證據，乘進去就好：

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 250" width="100%" role="img" aria-label="naive Bayes 垃圾信過濾示意:先驗 P(垃圾)=0.4。信裡出現三個字 中獎、免費、連結,各自在垃圾信/正常信的出現率當概似,一條條乘進先驗。後驗正比先驗乘上三個概似連乘,再對垃圾與正常兩類正規化,得到這封信約 95 趴是垃圾。重點是條件獨立假設讓證據可分開相乘。">
<rect x="0" y="0" width="720" height="250" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">naive Bayes：先驗 × 一字一條概似，乘進來</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="11">
<rect x="36" y="56" width="120" height="70" rx="10" fill="#1b2550" stroke="#2A335E"/>
<text x="96" y="80" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">先驗</text>
<text x="96" y="100" text-anchor="middle" fill="#9fd9b0" font-size="12">P(垃圾)=0.4</text>
<text x="96" y="118" text-anchor="middle" fill="#8892b0" font-size="10">還沒看內容的猜</text>
<text x="168" y="95" text-anchor="middle" fill="#F2C14E" font-size="18" font-weight="700">×</text>
<rect x="186" y="50" width="150" height="82" rx="10" fill="#101838" stroke="#2A335E"/>
<text x="261" y="70" text-anchor="middle" fill="#F5F7FC" font-size="11" font-weight="700">概似（每字出現率）</text>
<text x="261" y="90" text-anchor="middle" fill="#9fd9b0" font-size="10">「中獎」 垃圾0.6／正常0.02</text>
<text x="261" y="106" text-anchor="middle" fill="#9fd9b0" font-size="10">「免費」 垃圾0.5／正常0.05</text>
<text x="261" y="122" text-anchor="middle" fill="#9fd9b0" font-size="10">「連結」 垃圾0.4／正常0.1</text>
<text x="348" y="95" text-anchor="middle" fill="#F2C14E" font-size="18" font-weight="700">→</text>
<rect x="366" y="50" width="150" height="82" rx="10" fill="#3a2f10" stroke="#F2C14E"/>
<text x="441" y="74" text-anchor="middle" fill="#F2C14E" font-size="11" font-weight="700">連乘（未正規化）</text>
<text x="441" y="96" text-anchor="middle" fill="#e6cf92" font-size="10">垃圾：0.4·0.6·0.5·0.4</text>
<text x="441" y="110" text-anchor="middle" fill="#e6cf92" font-size="10">正常：0.6·0.02·0.05·0.1</text>
<text x="441" y="126" text-anchor="middle" fill="#e6cf92" font-size="10">=0.048 vs 0.0000006</text>
<text x="528" y="95" text-anchor="middle" fill="#34C759" font-size="18" font-weight="700">→</text>
<rect x="546" y="56" width="140" height="70" rx="10" fill="#13351f" stroke="#34C759"/>
<text x="616" y="80" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">後驗（正規化）</text>
<text x="616" y="102" text-anchor="middle" fill="#9fd9b0" font-size="13" font-weight="700">P(垃圾|三字)≈0.99</text>
<text x="616" y="120" text-anchor="middle" fill="#8892b0" font-size="10">擋下</text>
<rect x="36" y="150" width="650" height="78" rx="10" fill="#101838" stroke="#2A335E"/>
<text x="360" y="172" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">naive ＝「天真地」假設：給定類別後，每個字彼此條件獨立</text>
<text x="360" y="194" text-anchor="middle" fill="#8892b0" font-size="10">所以能把每個字的概似「分開相乘」，不必存「字與字一起出現」的巨大聯合表</text>
<text x="360" y="214" text-anchor="middle" fill="#9fd9b0" font-size="10">假設常不完全真，但便宜又夠好——這正是 full joint 存不下時的務實妥協</text>
</g>
</svg>
<figcaption>↑ 一封信出現「中獎／免費／連結」三字。把<strong>先驗 P(垃圾)</strong>乘上每個字的<strong>概似</strong>（該字在垃圾信 vs 正常信的出現率），兩類各連乘再<strong>正規化</strong>，後驗 `P(垃圾|三字)≈0.99`。<strong>naive（天真）</strong>＝假設給定類別後字與字條件獨立，才能「一字一條、分開相乘」。假設常不全真，但便宜又夠好。<span class="en">An email contains "prize/free/link". Multiply the prior P(spam) by each word's likelihood (its rate in spam vs ham), take the product per class and normalize: P(spam|words) ≈ 0.99. "Naive" = assuming words are conditionally independent given the class, which is what lets you multiply them in one at a time. Often not fully true, but cheap and good enough. Author's figure of R&N 4e §12.6.</span></figcaption>
</figure>

::: src
出處 Source：naive Bayes 垃圾信特寫為作者原創教學示例（萌蝦家族），示範 §12.5–12.6 條件獨立與證據連乘；數值為教學虛構。Author's original mascot spam-filter example of R&N 4e §12.5–12.6 (illustrative numbers).
:::

## 為什麼重要 · Why it matters

Ch12 是全書從「邏輯」跨到「機率」的門檻，直接鋪路給 Ch13 貝氏網路、Ch14 時序推理、Ch16–17 決策。它延續表示法階梯：命題（Ch7）→ 物件關係（Ch8）→ **帶信念度的命題（Ch12）**——每一階都在換「能表示什麼」。**P-R-E-P**：**Point**——拿到問題先問「我是真的確定，還是只是又懶又無知？」若是後者，別硬寫邏輯規則，改用機率記信念度、用 MEU 做決定。**Reason**——邏輯的雙條件要窮舉例外（資格問題），機率用一個數字包住所有例外；而 full joint 雖萬能卻 2ⁿ 爆炸，所以真正的工程是**獨立性假設**與**貝氏換方向**。**Example**——醫療診斷、垃圾信過濾（naive Bayes）、感測器融合都靠它；而「每個命題非真即假、且資訊完整」的場合才留給純邏輯（Ch7）。**Point**——把「要不要用機率」換成「我的不確定是不是人為的 laziness/ignorance」，答案就浮出來。

> **一個我想接起來的橋：機率是「校準信心」的祖先，貝氏規則是「用證據更新信念」的祖先。** 一個 trustworthy 代理不能只輸出答案，還要輸出**我有多確定**，並在**檢索到證據時乾淨地更新**這個信念——這正是 §12 的 posterior。今天 RAG 的 re-ranking、confidence calibration、evidence aggregation，底層都是這一章：先驗×概似→後驗、條件獨立讓證據可分開乘。經典 AI 把它寫成**可計算、可檢查**的公式；生成式時代我們還在想辦法讓模型的「信心」真的對得上。這條「不確定→數字→用證據更新」的線，是我把 Ch12 接回 trustworthy／faithfulness 研究的主軸。

::: en
Ch12 is the book's threshold from logic to probability and the direct prelude to Bayesian networks (Ch13), temporal reasoning (Ch14), and decisions (Ch16–17). It continues the representation ladder: propositions (Ch7) → objects & relations (Ch8) → **propositions with a degree of belief (Ch12)**. **P-R-E-P: Point** — ask "am I truly certain, or just lazy and ignorant?"; if the latter, don't force logical rules — use probability for belief and MEU for decisions. **Reason** — logic's biconditionals must enumerate exceptions (the qualification problem); probability wraps them in one number, but the full joint, though omnipotent, is 2ⁿ, so the real engineering is the independence assumption and Bayes' direction-flip. **Example** — medical diagnosis, spam filtering (naive Bayes), sensor fusion all rely on it; pure logic (Ch7) is reserved for domains where every proposition is crisply true/false with complete information. **Point** — replace "should I use probability?" with "is my uncertainty the man-made laziness/ignorance kind?" and the answer surfaces. **A bridge I want to draw:** probability is the ancestor of *calibrated confidence*, and Bayes' rule the ancestor of *updating belief with evidence*. A trustworthy agent must emit not only an answer but *how sure it is*, and update that belief *cleanly when evidence is retrieved* — exactly the §12 posterior. Today's RAG re-ranking, confidence calibration, and evidence aggregation are this chapter underneath; classical AI made it *computable and checkable*, and the generative era is still trying to make a model's "confidence" actually match reality. This "uncertainty → number → update with evidence" line is my axis for wiring Ch12 back into trustworthy / faithfulness work.
:::

::: src
出處 Source：AIMA 4th ed. §12（quantifying uncertainty）整章綜述，作者改寫重述與統整。P-R-E-P 結構與「機率＝校準信心祖先、貝氏＝證據更新信念祖先」為作者論述。Synthesised from R&N 4e Ch12; the P-R-E-P framing and the calibration/belief-update bridges are the author's.
:::

**🦞 白話版：萌蝦家族怎麼選「邏輯 or 機率」· pick the ruler, crayfish-style**——PREP 的精神就一句：**先問「我的不確定是哪一種」，工具自己浮出來**——

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 270" width="100%" role="img" aria-label="選工具決策圖:問一句 這件事我是真的確定嗎。若命題非真即假且資訊完整,走純邏輯 Ch7(IKARI 查門鎖開沒開,TELL/ASK)。若又懶又無知、資訊不全,走機率 Ch12:證據單一且想換方向用貝氏(5A10 煙霧偵測器),多條證據且可假設條件獨立用 naive Bayes(Manten 擋垃圾信)。底線:別硬寫窮舉不完的邏輯例外,改用一個機率數字包住。">
<rect x="0" y="0" width="720" height="270" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">選尺：先問「我的不確定是哪一種？」</text>
<g font-family="Helvetica,Arial,sans-serif">
<rect x="250" y="44" width="220" height="40" rx="10" fill="#3a2f10" stroke="#F2C14E"/>
<text x="360" y="62" text-anchor="middle" fill="#F2C14E" font-size="12" font-weight="700">這件事我「真的確定」嗎？</text>
<text x="360" y="78" text-anchor="middle" fill="#e6cf92" font-size="10">非真即假 ＆ 資訊完整？</text>
<path d="M300,84 L150,112" fill="none" stroke="#34C759" stroke-width="2"/><text x="205" y="100" fill="#34C759" font-size="10" font-weight="700">是→純邏輯</text>
<path d="M420,84 L560,112" fill="none" stroke="#E74238" stroke-width="2"/><text x="505" y="100" fill="#e39a95" font-size="10" font-weight="700">否→機率</text>
<rect x="40" y="114" width="230" height="64" rx="10" fill="#101838" stroke="#2A335E"/>
<image href="../assets/acro-ikari.png" x="226" y="120" width="38" height="45"/>
<text x="150" y="136" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">純邏輯 Ch7（IKARI）</text>
<text x="155" y="156" text-anchor="middle" fill="#8892b0" font-size="10">門鎖開沒開、規則清楚可窮舉</text>
<text x="155" y="171" text-anchor="middle" fill="#8892b0" font-size="10">TELL/ASK，答案非真即假</text>
<rect x="300" y="114" width="380" height="36" rx="10" fill="#1b2550" stroke="#2A335E"/>
<text x="490" y="137" text-anchor="middle" fill="#F5F7FC" font-size="11" font-weight="700">機率 Ch12：又懶又無知、資訊不全 → 用信念度＋MEU</text>
<rect x="300" y="158" width="185" height="78" rx="10" fill="#13351f" stroke="#34C759"/>
<image href="../assets/acro-5a10.png" x="446" y="190" width="34" height="41"/>
<text x="382" y="180" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">單一證據・想換方向</text>
<text x="392" y="200" text-anchor="middle" fill="#9fd9b0" font-size="10">貝氏規則（5A10）</text>
<text x="392" y="216" text-anchor="middle" fill="#8892b0" font-size="10">煙霧偵測器響→算真失火</text>
<text x="392" y="230" text-anchor="middle" fill="#8892b0" font-size="10">後驗 正比 先驗 × 概似</text>
<rect x="495" y="158" width="185" height="78" rx="10" fill="#13351f" stroke="#34C759"/>
<image href="../assets/acro-manten.png" x="642" y="190" width="34" height="41"/>
<text x="577" y="180" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">多證據・可假設獨立</text>
<text x="587" y="200" text-anchor="middle" fill="#9fd9b0" font-size="10">naive Bayes（Manten）</text>
<text x="587" y="216" text-anchor="middle" fill="#8892b0" font-size="10">信裡多個字→擋垃圾信</text>
<text x="587" y="230" text-anchor="middle" fill="#8892b0" font-size="10">一字一條概似連乘</text>
<text x="360" y="258" text-anchor="middle" fill="#8892b0" font-size="10">底線：別硬寫窮舉不完的邏輯例外（資格問題），改用一個機率數字把例外包住。</text>
</g>
</svg>
<figcaption>↑ <strong>先問不確定的種類，再選尺</strong>：命題非真即假且資訊完整 → <strong>純邏輯</strong>（Ch7，IKARI 查門鎖）；又懶又無知 → <strong>機率</strong>（Ch12）——單一證據想換方向用<strong style="color:#34C759">貝氏</strong>（5A10 煙霧偵測器），多條可假設獨立的證據用<strong style="color:#34C759">naive Bayes</strong>（Manten 擋垃圾信）。<span class="en">Ask what kind of uncertainty first: crisp true/false with complete info → pure logic (Ch7); lazy & ignorant → probability (Ch12) — one piece of evidence to flip direction → Bayes (5A10's alarm), many conditionally-independent pieces → naive Bayes (Manten's spam filter). Author's figure.</span></figcaption>
</figure>

::: src
出處 Source：選工具決策圖為作者原創教學統整（萌蝦家族），對照 Ch7 純邏輯與 Ch12 機率的適用時機。Author's original decision figure contrasting Ch7 logic with Ch12 probability.
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

**🦞 真實演練：IKARI 的煙霧偵測器響了——家裡失火了嗎？（貝氏一次更新）**　把 §12.5 跑成一個生活場景，看「用證據更新信念」實際怎麼算——

<figure class="lesson-hero" style="margin:12px 0">
<div id="pg115fire-box" style="background:#101a38;border:2px solid #F2C14E;border-radius:14px;padding:16px 18px">
<div style="color:#F2C14E;font-family:Helvetica,Arial,sans-serif;font-size:12px;font-weight:700;margin-bottom:6px">🔮 先猜一猜（不用算，憑直覺）</div>
<div id="pg115fire-q" style="color:#F5F7FC;font-family:Helvetica,Arial,sans-serif;font-size:14px;line-height:1.6"></div>
<div id="pg115fire-opts" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px"></div>
<div id="pg115fire-exp" style="margin-top:10px;font-family:Helvetica,Arial,sans-serif;font-size:12.5px;line-height:1.6;color:#C8D0E8"></div>
</div>
<figcaption>↑ 先押一個直覺答案，再往下看算式——「先猜」會逼出你的 base-rate 盲點，比直接讀答案印象深。<span class="en">Guess first, then read the math below — committing to a hunch surfaces your base-rate blind spot and makes the answer stick. Predict-then-verify.</span></figcaption>
</figure>

<script>
(function(){
  var Q="偵測器很準（真失火時 99% 會響），而且它剛剛<strong>響了</strong>。你覺得「家裡真的失火」的機率最接近？";
  var OPT=["約 99%（它那麼準）","約 77%","約 50%（響了就一半一半吧）","約 2%"];
  var ANS=3;
  var EXP="【先記住你的直覺】正解是 <strong style='color:#34C759'>約 2%</strong>——是不是跟你猜的差很多？這就是 base-rate 盲點：偵測器再準，也擋不住「真失火太罕見（先驗 0.001）＋ 誤報太多」。<strong>往下看算式，看 2% 怎麼跑出來的。</strong>";
  var qEl=document.getElementById("pg115fire-q"), oEl=document.getElementById("pg115fire-opts"), eEl=document.getElementById("pg115fire-exp");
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

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 340" width="100%" role="img" aria-label="萌蝦家族跑一次貝氏更新:IKARI 聽到煙霧偵測器響了,這是證據,但偵測器不完美,煮菜油煙也會誤響。5A10 套貝氏規則:先驗 P(火)等於 0.001,乘上概似 P(響給定火)等於 0.99,並對照沒失火的誤響率 0.05。Manten 做正規化,得到後驗 P(火給定響)約 0.019,也就是響了但真失火仍只有約百分之二。底部教訓是 base-rate 忽略:先驗太低時就算偵測器很準,後驗仍很低,要更確定就再乘一條獨立證據。">
<rect x="0" y="0" width="720" height="340" rx="16" fill="#0F1535"/>
<text x="360" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">萌蝦家族跑一次貝氏：偵測器響了，真失火嗎？</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- IKARI: evidence -->
<rect x="24" y="52" width="208" height="236" rx="12" fill="#101838" stroke="#2A335E"/>
<image href="../assets/acro-ikari.png" x="84" y="64" width="88" height="104"/>
<text x="128" y="192" text-anchor="middle" fill="#F5F7FC" font-size="13" font-weight="700">IKARI：拿到證據</text>
<text x="128" y="214" text-anchor="middle" fill="#9fd9b0" font-size="11">聽到偵測器「響了」</text>
<text x="128" y="236" text-anchor="middle" fill="#8892b0" font-size="10">但偵測器不完美——</text>
<text x="128" y="252" text-anchor="middle" fill="#8892b0" font-size="10">煮菜油煙也會誤響</text>
<text x="246" y="172" text-anchor="middle" fill="#F2C14E" font-size="22" font-weight="700">→</text>
<!-- 5A10: apply Bayes -->
<rect x="258" y="52" width="208" height="236" rx="12" fill="#101838" stroke="#2A335E"/>
<image href="../assets/acro-5a10.png" x="313" y="64" width="98" height="104"/>
<text x="362" y="192" text-anchor="middle" fill="#F5F7FC" font-size="13" font-weight="700">5A10：套貝氏</text>
<text x="362" y="214" text-anchor="middle" fill="#9fd9b0" font-size="11">先驗 P(火)=0.001</text>
<text x="362" y="234" text-anchor="middle" fill="#9fd9b0" font-size="11">概似 P(響|火)=0.99</text>
<text x="362" y="254" text-anchor="middle" fill="#8892b0" font-size="10">誤響 P(響|沒火)=0.05</text>
<text x="480" y="172" text-anchor="middle" fill="#34C759" font-size="22" font-weight="700">→</text>
<!-- Manten: normalize -->
<rect x="492" y="52" width="204" height="236" rx="12" fill="#13351f" stroke="#34C759"/>
<image href="../assets/acro-manten.png" x="540" y="64" width="108" height="104"/>
<text x="594" y="192" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">Manten：正規化</text>
<text x="594" y="214" text-anchor="middle" fill="#9fd9b0" font-size="12" font-weight="700">後驗 P(火|響)≈0.019</text>
<text x="594" y="236" text-anchor="middle" fill="#F5F7FC" font-size="11">響了，真失火仍只約 2%</text>
<text x="594" y="256" text-anchor="middle" fill="#8892b0" font-size="10">先驗太低、誤報太多</text>
<rect x="24" y="300" width="672" height="30" rx="8" fill="#3a2f10" stroke="#F2C14E"/>
<text x="360" y="320" text-anchor="middle" fill="#F2C14E" font-size="11" font-weight="700">教訓 base-rate 忽略：先驗太低時，就算偵測器很準，後驗仍很低。要更確定？再乘一條獨立證據（naive Bayes）。</text>
</g>
</svg>
<figcaption>↑ <strong>萌蝦家族一次貝氏更新</strong>：<strong>IKARI</strong> 拿到證據（偵測器響了，但它會誤報）→ <strong>5A10</strong> 套貝氏（先驗 P(火) × 概似 P(響|火)，對照誤響率）→ <strong>Manten</strong> 正規化得後驗 <strong style="color:#34C759">P(火|響)≈0.019</strong>。響了卻只有 ~2%，因為<strong>先驗（base rate）太低</strong>——這就是 base-rate 忽略。<span class="en">One Bayes update by the crayfish family: IKARI brings the evidence (the alarm beeped, but it false-alarms) → 5A10 applies Bayes (prior × likelihood, against the false-alarm rate) → Manten normalizes to the posterior P(fire|beep) ≈ 0.019. It beeped yet is only ~2%, because the base rate is tiny — the classic base-rate neglect. Author's original mascot figure of R&N 4e §12.5.</span></figcaption>
</figure>

<figure class="lesson-hero" style="margin:12px 0">
<div style="background:#0F1535;border-radius:14px;padding:18px 20px;font-family:'SFMono-Regular',Menlo,Consolas,monospace;line-height:1.85">
<div style="color:#8892b0;font-size:12px;margin-bottom:10px;font-family:Helvetica,Arial,sans-serif;font-weight:700">0.019 是怎麼算出來的（貝氏正規化明算式）</div>
<div style="color:#F2C14E">分子 ＝ P(響|火)·P(火)　＝ 0.99 × 0.001　＝ <strong>0.00099</strong>　<span style="color:#8892b0">（真失火且響）</span></div>
<div style="color:#5BC0EB">分母 ＝ P(響) ＝ 0.00099 ＋ (0.05 × 0.999)　＝ 0.00099 ＋ 0.04995　＝ <strong>0.05094</strong>　<span style="color:#8892b0">（真失火響 ＋ 沒火誤響）</span></div>
<div style="color:#34C759">相除 ＝ P(火|響) ＝ 0.00099 ÷ 0.05094　≈ <strong>0.0194 ≈ 0.019</strong></div>
<div style="color:#F4A6A0;margin-top:12px;font-family:Helvetica,Arial,sans-serif;font-size:12.5px;font-weight:700">50 倍誤報直覺：分母兩條路一比，「沒火卻誤響」0.04995 是「真失火」0.00099 的 <strong>約 50 倍</strong>（0.04995 ÷ 0.00099 ≈ 50.5）。響鈴幾乎全來自誤報 → 真失火只占 1⁄51 ≈ 2%。偵測器很準（真火時 99% 會響）也救不了它，因為先驗 0.001 太稀。</div>
</div>
<figcaption>↑ 把 <strong>P(火|響)</strong> 拆成三行：<strong style="color:#F2C14E">分子</strong>＝唯一「真失火且響」那條路；<strong style="color:#5BC0EB">分母</strong>＝全機率＝「真失火響 ＋ 沒火誤響」兩條路相加（就是正規化常數 P(響)）；<strong style="color:#34C759">相除</strong>得後驗 ≈0.019。關鍵在分母：誤報路是真失火路的 <strong>約 50 倍</strong>，把後驗稀釋到 ~2%。<span class="en">Splitting P(fire|beep) into three lines: numerator = the single "real fire & beep" path; denominator = total probability = "fire-beep + no-fire-false-alarm" (the normalizing constant P(beep)); divide to get the posterior ≈ 0.019. The denominator is the crux — the false-alarm path is ~50× the true-fire path, diluting the posterior to ~2%. Author's worked arithmetic of R&N 4e §12.5.</span></figcaption>
</figure>


- **先驗（prior）**：家裡此刻真失火很罕見，`P(火)=0.001`。
- **概似（likelihood）**：偵測器不完美——真失火時它響 `P(響|火)=0.99`；沒失火但煮菜油煙也會誤響 `P(響|沒火)=0.05`。
- **證據**：IKARI 聽到偵測器**響了**。問：現在真失火的機率 `P(火|響)=?`
- **5A10 套貝氏**：`P(火|響) ∝ P(響|火)·P(火) = 0.99×0.001 = 0.00099`；`P(沒火|響) ∝ 0.05×0.999 = 0.04995`。
- **Manten 正規化**：`P(火|響) = 0.00099 ÷ (0.00099+0.04995) ≈ 0.019`。**響了，但真失火仍只有約 2%**——因為先驗太低、誤報太多。
- **教學點**：這就是有名的 **base-rate 忽略**——別被「偵測器準不準（概似）」騙了，**先驗（base rate）** 一樣決定後驗。要更確定？**再加一個條件獨立證據**（例如 5A10 的溫度感測器也報高溫），用 naive Bayes 把第二條概似乘進去，後驗就會被推高——這正是「多證據聚合」。

<figure class="lesson-hero" style="margin:12px 0">
<div style="background:#13240f;border:2px solid #34C759;border-radius:14px;padding:16px 18px">
<div style="color:#80E0A0;font-family:Helvetica,Arial,sans-serif;font-size:12px;font-weight:700;margin-bottom:6px">🐚 教回小龍蝦（用自己的話講一遍，學得最牢）</div>
<div style="color:#F5F7FC;font-family:Helvetica,Arial,sans-serif;font-size:13.5px;line-height:1.65">IKARI 還是想不通：「偵測器 99% 準，響了怎麼才 2%？」<strong>用一兩句話教牠</strong>——寫在下面框框，寫完再按「看 5A10 怎麼說」對照。</div>
<textarea id="tb115-in" rows="3" placeholder="（在這裡用你自己的話解釋給 IKARI 聽…）" style="width:100%;box-sizing:border-box;margin-top:10px;background:#0b1626;border:1px solid #2A3357;border-radius:8px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif;font-size:13px;padding:8px;line-height:1.5"></textarea>
<button id="tb115-btn" type="button" style="margin-top:8px;padding:8px 14px;border:none;border-radius:8px;background:#34C759;color:#0F1535;font-weight:700;cursor:pointer;font-family:Helvetica,Arial,sans-serif;font-size:13px">看 5A10 怎麼說</button>
<div id="tb115-model" style="margin-top:10px;font-family:Helvetica,Arial,sans-serif;font-size:13px;line-height:1.65;color:#C8D0E8;display:none"></div>
</div>
<figcaption>↑ <strong>教回（teach-back）</strong>：能把一個概念「教給別人」才算真懂——寫出來會逼你抓出自己沒想通的地方。這是 learning-by-teaching。<span class="en">Teaching a concept back is the real test of understanding — writing it out forces you to find the gaps. Learning-by-teaching.</span></figcaption>
</figure>

<script>
(function(){
  var M="<strong style='color:#80E0A0'>5A10 的版本：</strong>「準不準是在『真的失火時』它會不會響（99%）；但失火本身超罕見（1000 次裡才 1 次）。所以響鈴裡，絕大多數其實是『沒失火的誤報』——誤報那條路是真失火的約 50 倍。偵測器很準救不了一個太稀的先驗。」<br><span style='color:#8892b0'>對照你寫的：有講到「先驗太低／誤報佔多數」就抓到重點了。</span>";
  var btn=document.getElementById("tb115-btn"), mdl=document.getElementById("tb115-model");
  btn.onclick=function(){ mdl.innerHTML=M; mdl.style.display="block"; btn.style.display="none"; };
})();
</script>

::: en
**🦞 Worked example: IKARI's smoke alarm goes off — is the house on fire? (one Bayes update).** *Prior*: a real fire right now is rare, `P(fire)=0.001`. *Likelihood*: the alarm is imperfect — `P(beep|fire)=0.99`, but cooking fumes also trip it `P(beep|no-fire)=0.05`. *Evidence*: IKARI hears the alarm *beep*; find `P(fire|beep)`. 5A10 applies Bayes: `P(fire|beep) ∝ 0.99×0.001 = 0.00099`; `P(no-fire|beep) ∝ 0.05×0.999 = 0.04995`. Manten normalizes: `P(fire|beep) ≈ 0.00099/(0.00099+0.04995) ≈ 0.019`. It beeped, yet a real fire is still only ~2% — because the prior is tiny and false alarms are common. The lesson is the classic *base-rate neglect*: don't be fooled by how accurate the detector is (the likelihood); the base rate governs the posterior too. Want more certainty? Multiply in a second conditionally-independent piece of evidence (say 5A10's heat sensor also reads high) via naive Bayes, and the posterior climbs — this is multi-evidence aggregation.
:::

::: src
出處 Source：作者原創生活化比喻（萌蝦家族煙霧偵測器），示範 §12.5 貝氏單次更新與 base-rate 忽略；數值為教學虛構。Author's original mascot analogy of R&N 4e §12.5 (illustrative numbers).
:::

**jsurrea AIMA Visualizations — Quantifying Uncertainty**（MIT）用六個互動模組覆蓋 §12.1–12.7，正好把上面「機率公理 → full joint → 獨立性 → 貝氏 → naive Bayes」的論述走一遍：

| § | 模組 | 核心互動 | 學習點 |
|---|---|---|---|
| 12.1–2 | **Probability Axiom Explorer** | 拉 P(A)、P(B)、P(A∩B) 滑桿，看柯氏三公理與排容原理即時成立/違反 | 機率是 0–1 的度量，公理約束它 |
| 12.3 | **Joint Distribution Table** | 點 2×2×2（蛀牙×牙痛×探針）聯合表的格子下條件，看邊際化/正規化 | 任何查詢都從 full joint 算出 |
| 12.4 | **Independence Explorer** | 調「相依偏移」，比較「獨立聯合 P(A)P(B)」與「實際聯合」 | 獨立 ⟺ 聯合可拆成因子相乘 |
| 12.5 | **Bayes' Rule Demo** | 逐步跑腦膜炎例：先驗→概似→證據→後驗，五步動畫 | 後驗 ∝ 先驗 × 概似，用證據更新信念 |
| 12.6 | **Naive Bayes Classifier** | 勾選特徵詞（選舉/股票/降雨…），看四類別後驗長條即時更新 | 條件獨立證據一條條乘進來 |
| 12.7 | **Wumpus World Uncertainty** | 標微風/安全格，看各格 P(陷阱) 用邊界列舉更新 | 機率版知識庫推論在測試床運作 |

::: en
The jsurrea Quantifying Uncertainty module (MIT) covers §12.1–12.7 with six panels that walk the whole arc above (probability axioms → full joint → independence → Bayes → naive Bayes): **Probability Axiom Explorer** (drag P(A), P(B), P(A∩B) and watch the Kolmogorov axioms and inclusion–exclusion hold or break), **Joint Distribution Table** (click cells of the 2×2×2 Cavity×Toothache×Catch joint to condition, and see marginalization/normalization), **Independence Explorer** (tune a dependency offset and compare the independent joint P(A)P(B) against the actual joint), **Bayes' Rule Demo** (step through the meningitis example: prior→likelihood→evidence→posterior), **Naive Bayes Classifier** (toggle feature words and watch the four class posteriors update — conditionally independent evidence multiplied in), and **Wumpus World Uncertainty** (mark breeze/safe cells and watch each cell's P(pit) update by frontier enumeration — probabilistic KB inference on the classic testbed).
:::

::: src
出處 Source：jsurrea, *AIMA Visualizations*, `chapter-12-uncertainty`，開源 MIT，`github.com/jsurrea/aima-visualizations`（2026-12-26 閱覽），作者觀點重述。jsurrea 以 4th ed. 編號為第 12 章（Quantifying Uncertainty），與本站第 12 章同內容。Open-source MIT; author's paraphrase. Ch12 numbering matches across the site.
:::

**動畫互動 · Live Interactive**——下面直接嵌入 Ch12 互動頁，可當場操作（§12.1–12.7）；右上角「中」鈕可切換中英：

<figure class="lesson-hero" style="margin-top:14px">
<iframe src="/acrobuster-lessons/aima-viz/chapter-12/" title="AIMA Ch12 互動視覺化 (jsurrea, MIT)" loading="lazy" style="width:100%;height:820px;border:3px solid #182046;border-radius:14px;background:#0A0A0F" allowfullscreen></iframe>
<figcaption>↑ 現場操作：拉機率公理滑桿、點 full joint 格子做邊際化/正規化、調獨立性偏移、逐步跑貝氏腦膜炎五步、勾特徵詞看 naive Bayes 分類、在 Wumpus 世界看 P(陷阱) 更新。載不出就<a href="/acrobuster-lessons/aima-viz/chapter-12/" target="_blank" rel="noopener">另開新視窗</a>（<a href="/acrobuster-lessons/aima-viz/chapter-12-zh/" target="_blank" rel="noopener">中文版</a>）。此動畫由 <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a>（MIT）建置後內嵌於本站；中文介面為本站以 runtime overlay（`aima-viz/i18n.js` 就地替換文字節點、不動 React 原始碼與 KaTeX 公式）呈現，非本站作者原創演算法。<span class="en">Interact live: drag the probability-axiom sliders, click full-joint cells to marginalize/normalize, tune the independence offset, step through the five-stage Bayes meningitis demo, toggle feature words for naive Bayes classification, and watch P(pit) update in the Wumpus world. If it doesn't load, <a href="/acrobuster-lessons/aima-viz/chapter-12/" target="_blank" rel="noopener">open in a new tab</a> (<a href="/acrobuster-lessons/aima-viz/chapter-12-zh/" target="_blank" rel="noopener">Chinese</a>). Built from <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a> (MIT), self-hosted; the Chinese UI is a runtime overlay (`aima-viz/i18n.js` swaps text nodes in place, leaving the React source and KaTeX math untouched). Not this author's original algorithm work.</span></figcaption>
</figure>

## 練習題與解答 · Exercises & Answers

**練習 12.1（3rd ed 13.1）— 從定義證明 `P(a | b∧a) = 1`。** 〔社群解 community；本卡解為作者推導〕

🦞 **解**：照條件機率定義 `P(a|b∧a) = P(a ∧ (b∧a)) / P(b∧a)`。而 `a ∧ b ∧ a ＝ a ∧ b ＝ b ∧ a`（合取冪等＋交換），所以分子＝分母＝`P(b∧a)`，比值＝**1**（前提 `P(b∧a)>0`）。白話：**「已知 b 且 a 成立」的前提裡已經放進 a，再問 a 當然必真。**

**🗣️ 白話題目**：條件機率 `P(a|條件)` 問的是「**在條件那塊世界裡**，a 有多常成立」。這題的條件是 `b∧a`——**條件本身就已經把 a 寫進去了**。那在「a 一定成立」的世界裡再問 a 的機率，當然是 **100%**。整題是條件機率定義的一個「廢話但嚴謹」的邊界檢查。

| 步驟 | 式子 | 依據 |
|---|---|---|
| ① 套定義 | `P(a\|b∧a) = P(a ∧ b ∧ a) / P(b∧a)` | 條件機率定義 |
| ② 化簡分子 | `a ∧ b ∧ a ＝ a ∧ b ＝ b ∧ a` | 合取**冪等**（a∧a=a）＋**交換** |
| ③ 相除 | 分子 `P(b∧a)` ÷ 分母 `P(b∧a)` ＝ **1** | 前提 `P(b∧a)>0` |

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 260" width="100%" role="img" aria-label="條件機率的世界縮放示意:整個樣本空間裡 a 是一塊圓,條件 b∧a 是落在 a 內部的一小塊。把世界縮到『條件 b∧a』那塊後,這整塊都在 a 裡面,所以 a 佔 100%,故 P(a 給定 b∧a)=1。">
<rect x="0" y="0" width="720" height="260" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">條件機率＝把世界縮到「條件」那塊，再看 a 佔多少</text>
<!-- whole space -->
<rect x="40" y="52" width="300" height="180" rx="8" fill="#101838" stroke="#2A335E"/>
<text x="190" y="72" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">整個世界 Ω</text>
<circle cx="165" cy="150" r="62" fill="#1b2a4a" stroke="#5BC0EB" stroke-width="2"/>
<text x="150" y="120" fill="#8FD3F4" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">a</text>
<ellipse cx="185" cy="160" rx="30" ry="24" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="185" y="164" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="10" font-weight="700">b∧a</text>
<text x="190" y="214" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">b∧a 整塊都躺在 a 裡面</text>
<text x="360" y="150" text-anchor="middle" fill="#F2C14E" font-size="24" font-weight="700">→</text>
<!-- zoomed to condition -->
<rect x="392" y="52" width="288" height="180" rx="8" fill="#101838" stroke="#34C759" stroke-width="2"/>
<text x="536" y="72" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">把世界縮到條件 b∧a</text>
<rect x="430" y="92" width="212" height="110" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="536" y="140" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">這整塊都在 a 之內</text>
<text x="536" y="164" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="12">a 佔滿 → P(a|b∧a)=1</text>
<image href="../assets/acro-5a10.png" x="628" y="204" width="46" height="30"/>
</svg>
<figcaption>↑ <strong>條件機率</strong>就是「把整個世界縮到<strong>條件成立</strong>的那塊，再量 a 佔多少」。這裡條件 `b∧a` 整塊都躺在 `a` 內部，縮進去後 a <strong>佔滿 100%</strong>，所以 `P(a|b∧a)=1`。<span class="en">Conditioning = shrink the whole world to the slice where the condition holds, then measure a's share. Here the condition `b∧a` lies entirely inside `a`, so once you zoom in a fills 100% → `P(a|b∧a)=1`. Author's original figure of R&N §12.4.</span></figcaption>
</figure>

**🦞 萌蝦家族真實演練**（作者原創生活化示例）：問 5A10——「**已知『今晚下雨、而且 IKARI 在值班』，那 IKARI 在值班的機率是多少**？」5A10 秒答：**1**。因為問題的前提裡**已經講明 IKARI 在值班**了，你只是把一個已知條件再問一次。這就是 `P(a|b∧a)=1` 的日常版：**條件裡塞了 a，答案就鎖死在 100%**。延伸直覺——若條件只有 `b`（今晚下雨）沒有 a，那 `P(a|b)` 就不一定是 1 了（下雨不保證 IKARI 值班）；差別全在「**條件有沒有把 a 包進去**」。

**練習 12.2（3rd ed 13.2）— 用機率公理證明：離散隨機變數的機率分布必加總為 1。** 〔社群解 community；本卡解為作者推導〕

🦞 **解**：設變數 X 的值域 `{x_1,…,x_n}`，各值**互斥且窮盡**。窮盡 → `x_1∨…∨x_n` 恆真，由公理 `P(真)=1`。互斥 → 由加法公理（`P(A∨B)=P(A)+P(B)` 當 A、B 互斥）推廣，`P(x_1∨…∨x_n)=∑P(x_i)`。兩者合起來：`∑P(x_i)=1`。

**🗣️ 白話題目**：一個隨機變數（比如「明天天氣」）把所有可能結果列出來，每個結果給一個機率。為什麼這些機率**加起來非得剛好是 1**？靠兩個「顯而易見卻是公理」的性質:**窮盡**（這些值把所有可能都蓋完了，一定會中一個）＋**互斥**（不會同時中兩個）。窮盡保證「全體為真、機率＝1」，互斥保證「算聯集可以直接把機率相加」——兩句一夾，總和就被釘死在 1。

| 性質 | 白話 | 推出 |
|---|---|---|
| **窮盡** exhaustive | 一定會發生其中一個 | `x_1∨…∨x_n` 恆真 → `P(…)=P(真)=1` |
| **互斥** mutually exclusive | 不會同時中兩個 | 加法公理 → `P(x_1∨…∨x_n)=∑P(x_i)` |
| 兩者合併 | — | `∑P(x_i)=1` ∎ |

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 260" width="100%" role="img" aria-label="離散分布加總為一示意:一條長度代表機率 1 的總條,被切成互斥的幾段(開心 0.5、普通 0.3、暴躁 0.2),各段不重疊(互斥)、合起來填滿整條不留空隙(窮盡),所以三段機率加起來等於 1。">
<rect x="0" y="0" width="720" height="260" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">互斥（不重疊）＋窮盡（填滿）→ 總機率恰好 1</text>
<text x="60" y="66" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="12">「明天小龍蝦心情」三種互斥且窮盡的結果：</text>
<!-- the full bar = prob 1 -->
<rect x="60" y="86" width="600" height="60" rx="6" fill="none" stroke="#5B6480" stroke-width="2" stroke-dasharray="4 3"/>
<rect x="60" y="86" width="300" height="60" fill="#34C759"/><text x="210" y="122" text-anchor="middle" fill="#0F1535" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">開心 0.5</text>
<rect x="360" y="86" width="180" height="60" fill="#5BC0EB"/><text x="450" y="122" text-anchor="middle" fill="#0F1535" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">普通 0.3</text>
<rect x="540" y="86" width="120" height="60" fill="#F2C14E"/><text x="600" y="122" text-anchor="middle" fill="#0F1535" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">暴躁 0.2</text>
<text x="360" y="176" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12">段與段不重疊（互斥）＋ 填滿整條不留縫（窮盡）</text>
<text x="360" y="206" text-anchor="middle" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">0.5 ＋ 0.3 ＋ 0.2 ＝ 1.0　←　整條長度＝P(真)=1</text>
<text x="360" y="232" text-anchor="middle" fill="#F4A6A0" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">若加總 ≠ 1：要嘛漏了結果（不窮盡）、要嘛結果會重疊（不互斥）</text>
<image href="../assets/acro-manten.png" x="622" y="196" width="44" height="44"/>
</svg>
<figcaption>↑ 把「總機率 1」想成<strong>一整條長條</strong>，被切成互不重疊（<strong>互斥</strong>）且填滿無縫（<strong>窮盡</strong>）的幾段。互斥 ⇒ 聯集機率可直接<strong>相加</strong>；窮盡 ⇒ 這些段<strong>填滿整條</strong>＝`P(真)=1`。兩者一夾，`∑P(xᵢ)=1`。加總若不等於 1，必然是漏了值或值會重疊。<span class="en">Picture the total probability 1 as one bar, sliced into non-overlapping (mutually exclusive) pieces that fill it with no gaps (exhaustive). Exclusive ⇒ the union's probability is a plain sum; exhaustive ⇒ the pieces fill the whole bar = P(true)=1. Together, ∑P(xᵢ)=1. A sum ≠ 1 means a missing value or overlapping values. Author's original figure of R&N §12.2.</span></figcaption>
</figure>

**🦞 萌蝦家族真實演練**（作者原創生活化示例）：Manten 幫「明天小龍蝦的心情」建一個隨機變數，值域 `{開心, 普通, 暴躁}`——這三種**不會同時發生**（互斥）、而且**明天一定是其中一種**（窮盡）。牠填 `P(開心)=0.5`、`P(普通)=0.3`、`P(暴躁)=0.2`，加起來 **0.5+0.3+0.2=1.0** ✔。假如 Manten 只填了前兩個忘了「暴躁」，加總變 0.8——那不是「機率比較小」，而是**模型漏掉了一個結果（不窮盡），根本不是合法分布**。這條「所有可能加起來＝1」就是後面**正規化**（把任意比例調到加總為 1）和 softmax 輸出層的地基：模型吐出的那排分數，為什麼要除以總和？就是為了逼它變成一個合法的、加總為 1 的機率分布。

**練習 12.10（3rd ed 13.10）— 分賭本（Pascal, 1654）：擲骰，偶數 E 得分、奇數 O 得分，先到 7 分贏整鍋。賽局在 E 領先 4–2 時中止，該怎麼公平分？通式？** 〔✅ 官方作者解 authorsanswer，已比對一致（99/128 = 0.7734375）〕

🦞 **解**：公平分法＝**按「若賽局繼續，各自最終獲勝的機率」分**。E 還差 `r=3` 分、O 還差 `s=5` 分，每回合各 1/2。最多再打 `r+s−1 = 7` 回合必分勝負；**E 獲勝 ⟺ 這 7 回合中 E 至少拿 3 分**（拿到 3 分就先攻頂）。故
`P(E 贏) = Σ_{k=3}^{7} C(7,k)(1/2)⁷ = (35+35+21+7+1)/128 = 99/128`。
→ 鍋子按 **E : O ＝ 99 : 29** 分。**通式**：E 差 r、O 差 s 時，`P(E 贏)=Σ_{k=r}^{r+s−1} C(r+s−1, k)(1/2)^{r+s−1}`。

**🗣️ 白話題目**：兩個人賭錢，先到 7 分的贏走整鍋。打到 **E 領先 4:2** 時被迫中止——鍋子怎麼分才公平？**錯誤直覺**是「照 4:2 比例分」。**正確做法**（Pascal 的洞見）是:**看『如果繼續打完，各自最終會贏的機率』**,照那個機率分。關鍵轉念:領先 4:2 不代表贏面就是 4:2——E 只差 3 分、O 還差 5 分,E 的贏面其實遠大於 4/6。把「還要再打幾回合、各種勝負組合」數清楚,E 的真實贏面是 **99/128 ≈ 77%**,所以該拿 **77%** 不是 67%。

| 步驟 | 內容 |
|---|---|
| 還差幾分 | E 差 `r=3`、O 差 `s=5` |
| 最多再打幾回合必分勝負 | `r+s−1 = 7` 回合 → `2⁷=128` 種等機率結果 |
| E 獲勝條件 | 這 7 回合 E **至少拿 3 分**（先攻頂） |
| 數組合 | `C(7,3)+C(7,4)+…+C(7,7) = 35+35+21+7+1 = 99` |
| 公平分 | E : O ＝ **99 : 29** |

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 230" width="100%" role="img" aria-label="分賭本計算示意:最多再打 7 回合必分勝負,每種結果機率相同共 128 種。E 只要 7 回合中拿到 3 分以上就先攻頂獲勝。拿正好 3 分的組合數 C(7,3)=35、4 分 35、5 分 21、6 分 7、7 分 1,合計 99 種。E 獲勝 99 種、O 獲勝 29 種,故按 99 比 29 分。">
<rect x="0" y="0" width="720" height="230" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">公平分 ＝ 按「若打完，各自獲勝機率」：數組合</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="11">
<text x="360" y="52" text-anchor="middle" fill="#8892b0" font-size="11">最多再打 7 回合必分勝負 → 共 2⁷ = 128 種等機率結果；E 只要拿 ≥ 3 分就先攻頂</text>
<rect x="60" y="72" width="104" height="54" rx="6" fill="#13351f" stroke="#34C759"/><text x="112" y="94" text-anchor="middle" fill="#34C759" font-weight="700">E 拿 3 分</text><text x="112" y="114" text-anchor="middle" fill="#9fd9b0">C(7,3)=35</text>
<rect x="174" y="72" width="104" height="54" rx="6" fill="#13351f" stroke="#34C759"/><text x="226" y="94" text-anchor="middle" fill="#34C759" font-weight="700">E 拿 4 分</text><text x="226" y="114" text-anchor="middle" fill="#9fd9b0">C(7,4)=35</text>
<rect x="288" y="72" width="104" height="54" rx="6" fill="#13351f" stroke="#34C759"/><text x="340" y="94" text-anchor="middle" fill="#34C759" font-weight="700">E 拿 5 分</text><text x="340" y="114" text-anchor="middle" fill="#9fd9b0">C(7,5)=21</text>
<rect x="402" y="72" width="104" height="54" rx="6" fill="#13351f" stroke="#34C759"/><text x="454" y="94" text-anchor="middle" fill="#34C759" font-weight="700">E 拿 6 分</text><text x="454" y="114" text-anchor="middle" fill="#9fd9b0">C(7,6)=7</text>
<rect x="516" y="72" width="104" height="54" rx="6" fill="#13351f" stroke="#34C759"/><text x="568" y="94" text-anchor="middle" fill="#34C759" font-weight="700">E 拿 7 分</text><text x="568" y="114" text-anchor="middle" fill="#9fd9b0">C(7,7)=1</text>
<text x="640" y="104" text-anchor="middle" fill="#F2C14E" font-size="13" font-weight="700">= 99</text>
<rect x="150" y="146" width="200" height="50" rx="10" fill="#13351f" stroke="#34C759"/>
<text x="250" y="168" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">E 獲勝 99 / 128</text>
<text x="250" y="186" text-anchor="middle" fill="#9fd9b0" font-size="10">拿到 3 分以上先攻頂</text>
<rect x="370" y="146" width="200" height="50" rx="10" fill="#3a1513" stroke="#E74238"/>
<text x="470" y="168" text-anchor="middle" fill="#e39a95" font-size="12" font-weight="700">O 獲勝 29 / 128</text>
<text x="470" y="186" text-anchor="middle" fill="#e39a95" font-size="10">128 − 99 = 29</text>
<text x="360" y="218" text-anchor="middle" fill="#F2C14E" font-size="12" font-weight="700">→ 公平分 E : O ＝ 99 : 29</text>
</g>
</svg>
<figcaption>↑ 不是按「目前 4:2」分，而是按<strong>「若繼續打，各自最終獲勝的機率」</strong>分。最多再 7 回合、共 128 種等機率結果；E 只要拿 ≥3 分就贏，組合數 35+35+21+7+1＝<strong style="color:#34C759">99</strong>，O 得 <strong style="color:#E74238">29</strong>。這就是 Pascal 與 Fermat 1654 年開創機率論的那道題。<span class="en">Split not by the current 4:2 but by each player's probability of *eventually* winning. Within 7 more rounds (128 equally-likely outcomes), E wins by scoring ≥3: 35+35+21+7+1 = 99, leaving O with 29 — the very problem that launched probability theory (Pascal & Fermat, 1654). Author's figure.</span></figcaption>
</figure>

**🦞 萌蝦家族真實演練**（作者原創生活化示例）：5A10 和 Manten 各押 100 元（鍋裡 200 元）玩「先贏 7 局」。打到 **5A10 領先 4:2** 時 IKARI 喊停要吃飯,鍋子怎麼分?Manten 喊「照 4:2,我拿 2/6」——5A10 搖頭:**「要算『如果打完我贏面多少』。」** 牠還差 3 局、Manten 差 5 局,最多再 7 局定生死;牠只要 7 局裡贏 3 局就攻頂。數一數組合:99/128。所以 **200 元該分 5A10 ≈ 154.7、Manten ≈ 45.3**(99:29),不是 133:67。**實感**:這題在 1654 年由賭徒寫信問 Pascal、Pascal 再跟 Fermat 通信,**機率論整門學問就這樣誕生**。它的精神也正是本章主軸——**用「未來所有可能結果的機率」來做當下的理性決定**(期望值/MEU 的雛形),而不是被眼前比分的表象騙了。

**練習 12.13（3rd ed 13.13）— 傳 n 位元訊息，每位元獨立以 ε 機率被翻錯；加 1 個同位元後，若「整條訊息（含同位元）至多 1 位元錯」即可糾正。要讓正確收到的機率 ≥ 1−δ，n 的最大可行值？代入 ε=0.001、δ=0.01。** 〔社群解 community；本卡解為作者推導〕

🦞 **解**：總共 `m=n+1` 位元。可糾正 ⟺ 錯 0 或 1 位：
`P(對) = (1−ε)ᵐ + m·ε·(1−ε)^{m−1} = (1−ε)^{m−1}·(1+(m−1)ε)`。
小 ε 近似：`P(對) ≈ 1 − C(m,2)ε² = 1 − m(m−1)/2·ε²`。要 ≥ 1−δ：
`m(m−1)/2 · ε² ≤ δ ⟹ m(m−1) ≤ 2δ/ε² = 2(0.01)/(0.001)² = 20000`。
`m=141 → 141·140 = 19740 ≤ 20000 ✓`；`m=142 → 142·141 = 20022 > 20000 ✗`。故 `m_max=141`，**n_max = m−1 = 140**。（驗算：m=141 時 P≈1−0.00987=0.9901 ≥ 0.99 ✓。）

**🗣️ 白話題目**：傳一串 `n` 位元,每個位元有 `ε=0.1%` 機率被雜訊翻錯。加**一個同位元(parity bit)**後,這種碼只能救「整條(含同位元)最多錯 1 個」的情況(錯 0 個＝本來就對,錯 1 個＝抓得出來改回去;錯 2 個以上就救不了)。要讓「成功收對」的機率 ≥ `1−δ = 99%`,這串訊息最長能多長?**直覺**:位元越多,「同時錯 ≥2 個」的機率越高、越容易超過容錯力;所以 n 有個上限。算出來 **n 最多 140 位元**。

| 步驟 | 式子 | 說明 |
|---|---|---|
| 總位元 | `m = n+1` | 加 1 個同位元 |
| 收對條件 | 錯 **0 或 1** 位 | 這碼的容錯力 |
| 收對機率 | `P=(1−ε)^{m−1}(1+(m−1)ε)` | ＝錯0 ＋ 恰錯1 |
| 小 ε 近似 | `P ≈ 1 − C(m,2)ε²` | 主導失敗項＝「剛好錯 2 個」 |
| 解門檻 | `m(m−1) ≤ 2δ/ε² = 20000` | 要 P ≥ 1−δ |
| 取整 | `m=141` ✓、`142` ✗ | → **n_max = 140** |

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 250" width="100%" role="img" aria-label="同位元糾錯容量示意:加一個同位元只能救最多錯一位。成功機率隨訊息長度 m 變大而下降,因為同時錯兩位以上的機率上升。曲線從接近 1 緩降,在 m=141 跌破 0.99 門檻前的最後安全點是 m=141(P約0.9901),m=142 就低於 0.99,故 n 最多 140。">
<rect x="0" y="0" width="720" height="250" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">訊息越長 → 「同時錯 ≥2 位」越可能 → 收對率掉破門檻</text>
<!-- axes -->
<line x1="70" y1="200" x2="680" y2="200" stroke="#5B6480" stroke-width="1.5"/>
<line x1="70" y1="60" x2="70" y2="200" stroke="#5B6480" stroke-width="1.5"/>
<text x="54" y="70" text-anchor="end" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">1.0</text>
<!-- threshold line -->
<line x1="70" y1="120" x2="680" y2="120" stroke="#F2C14E" stroke-width="1.3" stroke-dasharray="6 4"/>
<text x="680" y="116" text-anchor="end" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="10.5" font-weight="700">門檻 1−δ = 0.99</text>
<!-- descending success curve -->
<path d="M70,70 Q300,78 470,105 T660,178" fill="none" stroke="#34C759" stroke-width="2.5"/>
<text x="150" y="70" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">收對機率 P(m)</text>
<!-- safe point m=141 -->
<circle cx="452" cy="112" r="5" fill="#34C759"/>
<text x="452" y="100" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="10.5" font-weight="700">m=141：P≈0.9901 ✓</text>
<circle cx="486" cy="124" r="5" fill="#E74238"/>
<text x="520" y="142" text-anchor="middle" fill="#F4A6A0" font-family="Helvetica,Arial,sans-serif" font-size="10.5" font-weight="700">m=142：跌破 ✗</text>
<text x="360" y="228" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11.5" font-weight="700">失敗主導項＝「剛好錯 2 位」≈ C(m,2)ε²　→　m(m−1) ≤ 2δ/ε² = 20000　→　n_max = 140</text>
<image href="../assets/acro-5a10.png" x="628" y="204" width="46" height="30"/>
</svg>
<figcaption>↑ 加一個同位元只能救「最多錯 1 位」。訊息越長，<strong>「同時錯 ≥2 位」</strong>越可能 → 收對率 `P(m)` 單調下滑。最大失敗來源是<strong>剛好錯 2 位</strong>（≈`C(m,2)ε²`），令 `P ≥ 0.99` 得 `m(m−1) ≤ 20000`，最後安全點 `m=141`（P≈0.9901），所以 **n 最多 140**。<span class="en">A single parity bit only fixes "at most 1 flipped bit". The longer the message, the more likely <strong>≥2 bits flip at once</strong> → success rate `P(m)` falls monotonically. The dominant failure is <strong>exactly 2 flips</strong> (≈`C(m,2)ε²`); requiring `P ≥ 0.99` gives `m(m−1) ≤ 20000`, last safe point `m=141` (P≈0.9901), so n_max = 140. Author's original figure of R&N §12.x.</span></figcaption>
</figure>

**🦞 萌蝦家族真實演練**（作者原創生活化示例）：5A10 要把一串指令用不穩的無線電傳給 IKARI,每個位元有 0.1% 會被雜訊翻掉。牠加一個**同位元**（全部 XOR 起來湊成偶數個 1）當「檢查碼」——收端一算,**錯 1 位抓得出來**（同位不對）、甚至定位改回;但**錯 2 位就瞞天過海**（同位又變回對的,5A10 以為沒事)。Manten 問:「那我一次最多能傳多長,還保證 99% 收對?」5A10 算:訊息越長、「剛好兩位一起中雷」的機率越高,把門檻一套 → **最多 140 位元**（加同位元共 141）。**實感**:這就是「**越多資料、越容易至少壞兩個**」的機率直覺——單一同位元便宜但容錯力只有 1,要更長更穩就得上更強的碼（Hamming、CRC、里德所羅門），用更多冗餘換更高的容錯階數。這條「**冗餘 ↔ 可靠度**」正是無失真編碼與可信傳輸的地基。

::: en
**12.1** `P(a|b∧a)=P(a∧b∧a)/P(b∧a)=P(a∧b)/P(a∧b)=1` (since a∧b∧a≡a∧b, assuming P(b∧a)>0). **12.2** The domain values `{x_1..x_n}` are mutually exclusive and exhaustive; exhaustive ⇒ `P(x_1∨…∨x_n)=P(true)=1`; mutually exclusive ⇒ by additivity `P(x_1∨…∨x_n)=∑P(x_i)`; hence `∑P(x_i)=1`. **12.10 (Pascal's problem of points)** Split by each player's probability of eventually winning. E needs r=3, O needs s=5; a winner is decided within r+s−1=7 extra fair rounds, and E wins iff E scores ≥3 of them: `P(E)=Σ_{k=3}^{7} C(7,k)(1/2)⁷=99/128`, so split **E:O = 99:29**. General: `P(E)=Σ_{k=r}^{r+s−1} C(r+s−1,k)(1/2)^{r+s−1}`. **12.13** With m=n+1 bits, correctable ⇔ 0 or 1 errors: `P=(1−ε)^{m−1}(1+(m−1)ε) ≈ 1 − (m choose 2)ε²`; require `m(m−1) ≤ 2δ/ε² = 20000` ⇒ m_max=141 ⇒ **n_max=140** (P≈0.9901 ≥ 0.99).
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）3rd-ed Ch13（`13-Quantifying-Uncertainity`）ex_1 / ex_2 / ex_10 / ex_13（＝本卡 12.1 / 12.2 / 12.10 / 12.13；2026-12-26 閱覽，2026-12-28 核對官方解狀態並更正原誤標的 4e-12 引用——4e-12 的 ex_1/ex_2/ex_10 為不同題目）。**ex_10（分賭本）題庫有官方作者解 authorsanswer，本卡 99/128 與官方 w_E(0.5,4,2,7)=0.7734375 一致**（本卡用「打滿 7 回合、E 至少 3 分」等價算法，官方用「按確切比分獲勝」遞迴式，同值）；**ex_1 / ex_2 / ex_13 題庫僅有社群解（無官方）**，本卡解為作者依機率公理推導。本卡屬 4th ed. Ch12（＝3rd ed Ch13 同章改號）。Questions © aima-exercises (MIT); ex_10 matches the official authorsanswer (99/128 = 0.7734375), ex_1/ex_2/ex_13 are community-only (author's own derivations); the earlier 4e-12 citation was corrected as those are different questions.
:::

## 一句話帶走 · Takeaway

量化不確定性不是「世界很玄」，而是承認**我們又懶又無知**，於是改用機率把「我有多相信」變成 0–1 的數字，用**期望效用最大（MEU）** 做決定。地基是 **full joint 大表**——萬能、但 2ⁿ 爆炸，存不下。真正讓它算得動的兩把剪刀是：**獨立性**（把大聯合拆成小因子相乘）與**貝氏規則**（`後驗 ∝ 先驗 × 概似`，用容易量的因果方向算想要的診斷方向，證據條件獨立就一條條乘＝naive Bayes）。最值得帶走的一條：**貝氏＝「用證據更新信念」**——它是今天 RAG／trustworthy 代理「校準信心、用檢索證據更新答案」的祖先。拿到問題先問一句「**我的不確定，是不是人為的 laziness／ignorance？**」，是，就升級到機率。

::: en
Quantifying uncertainty isn't about a mysterious world — it's admitting we're *lazy and ignorant*, so we use probability to turn "how much I believe" into a number in 0–1 and decide by *maximum expected utility (MEU)*. The foundation is the *full joint distribution* — omnipotent but 2ⁿ, unstorable. The two scissors that make it tractable are *independence* (factor the big joint into a product of small factors) and *Bayes' rule* (`posterior ∝ prior × likelihood`; compute the wanted diagnostic direction from the easy causal one, multiplying conditionally-independent evidence in one piece at a time = naive Bayes). The one to keep: **Bayes = updating belief with evidence** — the ancestor of today's RAG / trustworthy agents that *calibrate confidence and update the answer with retrieved evidence*. On any problem, first ask "is my uncertainty the man-made laziness/ignorance kind?" — if so, step up to probability.
:::
