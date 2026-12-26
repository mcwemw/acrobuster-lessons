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
## 是什麼 · What it is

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

## 為什麼重要 · Why it matters

Ch12 是全書從「邏輯」跨到「機率」的門檻，直接鋪路給 Ch13 貝氏網路、Ch14 時序推理、Ch16–17 決策。它延續表示法階梯：命題（Ch7）→ 物件關係（Ch8）→ **帶信念度的命題（Ch12）**——每一階都在換「能表示什麼」。**P-R-E-P**：**Point**——拿到問題先問「我是真的確定，還是只是又懶又無知？」若是後者，別硬寫邏輯規則，改用機率記信念度、用 MEU 做決定。**Reason**——邏輯的雙條件要窮舉例外（資格問題），機率用一個數字包住所有例外；而 full joint 雖萬能卻 2ⁿ 爆炸，所以真正的工程是**獨立性假設**與**貝氏換方向**。**Example**——醫療診斷、垃圾信過濾（naive Bayes）、感測器融合都靠它；而「每個命題非真即假、且資訊完整」的場合才留給純邏輯（Ch7）。**Point**——把「要不要用機率」換成「我的不確定是不是人為的 laziness/ignorance」，答案就浮出來。

> **一個我想接起來的橋：機率是「校準信心」的祖先，貝氏規則是「用證據更新信念」的祖先。** 一個 trustworthy 代理不能只輸出答案，還要輸出**我有多確定**，並在**檢索到證據時乾淨地更新**這個信念——這正是 §12 的 posterior。今天 RAG 的 re-ranking、confidence calibration、evidence aggregation，底層都是這一章：先驗×概似→後驗、條件獨立讓證據可分開乘。經典 AI 把它寫成**可計算、可檢查**的公式；生成式時代我們還在想辦法讓模型的「信心」真的對得上。這條「不確定→數字→用證據更新」的線，是我把 Ch12 接回 trustworthy／faithfulness 研究的主軸。

::: en
Ch12 is the book's threshold from logic to probability and the direct prelude to Bayesian networks (Ch13), temporal reasoning (Ch14), and decisions (Ch16–17). It continues the representation ladder: propositions (Ch7) → objects & relations (Ch8) → **propositions with a degree of belief (Ch12)**. **P-R-E-P: Point** — ask "am I truly certain, or just lazy and ignorant?"; if the latter, don't force logical rules — use probability for belief and MEU for decisions. **Reason** — logic's biconditionals must enumerate exceptions (the qualification problem); probability wraps them in one number, but the full joint, though omnipotent, is 2ⁿ, so the real engineering is the independence assumption and Bayes' direction-flip. **Example** — medical diagnosis, spam filtering (naive Bayes), sensor fusion all rely on it; pure logic (Ch7) is reserved for domains where every proposition is crisply true/false with complete information. **Point** — replace "should I use probability?" with "is my uncertainty the man-made laziness/ignorance kind?" and the answer surfaces. **A bridge I want to draw:** probability is the ancestor of *calibrated confidence*, and Bayes' rule the ancestor of *updating belief with evidence*. A trustworthy agent must emit not only an answer but *how sure it is*, and update that belief *cleanly when evidence is retrieved* — exactly the §12 posterior. Today's RAG re-ranking, confidence calibration, and evidence aggregation are this chapter underneath; classical AI made it *computable and checkable*, and the generative era is still trying to make a model's "confidence" actually match reality. This "uncertainty → number → update with evidence" line is my axis for wiring Ch12 back into trustworthy / faithfulness work.
:::

::: src
出處 Source：AIMA 4th ed. §12（quantifying uncertainty）整章綜述，作者改寫重述與統整。P-R-E-P 結構與「機率＝校準信心祖先、貝氏＝證據更新信念祖先」為作者論述。Synthesised from R&N 4e Ch12; the P-R-E-P framing and the calibration/belief-update bridges are the author's.
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

**🦞 真實演練：IKARI 的煙霧偵測器響了——家裡失火了嗎？（貝氏一次更新）**　把 §12.5 跑成一個生活場景，看「用證據更新信念」實際怎麼算——

- **先驗（prior）**：家裡此刻真失火很罕見，`P(火)=0.001`。
- **概似（likelihood）**：偵測器不完美——真失火時它響 `P(響|火)=0.99`；沒失火但煮菜油煙也會誤響 `P(響|沒火)=0.05`。
- **證據**：IKARI 聽到偵測器**響了**。問：現在真失火的機率 `P(火|響)=?`
- **5A10 套貝氏**：`P(火|響) ∝ P(響|火)·P(火) = 0.99×0.001 = 0.00099`；`P(沒火|響) ∝ 0.05×0.999 = 0.04995`。
- **Manten 正規化**：`P(火|響) = 0.00099 ÷ (0.00099+0.04995) ≈ 0.019`。**響了，但真失火仍只有約 2%**——因為先驗太低、誤報太多。
- **教學點**：這就是有名的 **base-rate 忽略**——別被「偵測器準不準（概似）」騙了，**先驗（base rate）** 一樣決定後驗。要更確定？**再加一個條件獨立證據**（例如 5A10 的溫度感測器也報高溫），用 naive Bayes 把第二條概似乘進去，後驗就會被推高——這正是「多證據聚合」。

> 📌 本章 jsurrea 官方互動模組（`chapter-12-uncertainty`，MIT）上游已存在但本站尚未 vendor（需 npm build，列為後續）；上面為本站作者原創的決定性小例與圖，先補齊視覺化與演練。

::: en
**🦞 Worked example: IKARI's smoke alarm goes off — is the house on fire? (one Bayes update).** *Prior*: a real fire right now is rare, `P(fire)=0.001`. *Likelihood*: the alarm is imperfect — `P(beep|fire)=0.99`, but cooking fumes also trip it `P(beep|no-fire)=0.05`. *Evidence*: IKARI hears the alarm *beep*; find `P(fire|beep)`. 5A10 applies Bayes: `P(fire|beep) ∝ 0.99×0.001 = 0.00099`; `P(no-fire|beep) ∝ 0.05×0.999 = 0.04995`. Manten normalizes: `P(fire|beep) ≈ 0.00099/(0.00099+0.04995) ≈ 0.019`. It beeped, yet a real fire is still only ~2% — because the prior is tiny and false alarms are common. The lesson is the classic *base-rate neglect*: don't be fooled by how accurate the detector is (the likelihood); the base rate governs the posterior too. Want more certainty? Multiply in a second conditionally-independent piece of evidence (say 5A10's heat sensor also reads high) via naive Bayes, and the posterior climbs — this is multi-evidence aggregation. (jsurrea's official interactive module `chapter-12-uncertainty` (MIT) exists upstream but isn't vendored here yet — it needs an npm build, tracked as a follow-up; the figures and example above are the author's own deterministic originals.)
:::

::: src
出處 Source：作者原創生活化比喻（萌蝦家族煙霧偵測器），示範 §12.5 貝氏單次更新與 base-rate 忽略；數值為教學虛構。jsurrea/aima-visualizations（MIT）為互動視覺化設計參考，`chapter-12-uncertainty` 模組上游存在、尚未內嵌。Author's original mascot analogy of R&N 4e §12.5 (illustrative numbers). jsurrea (MIT) is the interactive-design reference; its Ch12 module is upstream but not yet embedded.
:::

## 練習題與解答 · Exercises & Answers

**練習 12.1（3rd ed 13.1）— 從定義證明 `P(a | b∧a) = 1`。**

🦞 **解**：照條件機率定義 `P(a|b∧a) = P(a ∧ (b∧a)) / P(b∧a)`。而 `a ∧ b ∧ a ＝ a ∧ b ＝ b ∧ a`（合取冪等＋交換），所以分子＝分母＝`P(b∧a)`，比值＝**1**（前提 `P(b∧a)>0`）。白話：**「已知 b 且 a 成立」的前提裡已經放進 a，再問 a 當然必真。**

**練習 12.2（3rd ed 13.2）— 用機率公理證明：離散隨機變數的機率分布必加總為 1。**

🦞 **解**：設變數 X 的值域 `{x_1,…,x_n}`，各值**互斥且窮盡**。窮盡 → `x_1∨…∨x_n` 恆真，由公理 `P(真)=1`。互斥 → 由加法公理（`P(A∨B)=P(A)+P(B)` 當 A、B 互斥）推廣，`P(x_1∨…∨x_n)=∑P(x_i)`。兩者合起來：`∑P(x_i)=1`。

**練習 12.10（3rd ed 13.4）— 分賭本（Pascal, 1654）：擲骰，偶數 E 得分、奇數 O 得分，先到 7 分贏整鍋。賽局在 E 領先 4–2 時中止，該怎麼公平分？通式？**

🦞 **解**：公平分法＝**按「若賽局繼續，各自最終獲勝的機率」分**。E 還差 `r=3` 分、O 還差 `s=5` 分，每回合各 1/2。最多再打 `r+s−1 = 7` 回合必分勝負；**E 獲勝 ⟺ 這 7 回合中 E 至少拿 3 分**（拿到 3 分就先攻頂）。故
`P(E 贏) = Σ_{k=3}^{7} C(7,k)(1/2)⁷ = (35+35+21+7+1)/128 = 99/128`。
→ 鍋子按 **E : O ＝ 99 : 29** 分。**通式**：E 差 r、O 差 s 時，`P(E 贏)=Σ_{k=r}^{r+s−1} C(r+s−1, k)(1/2)^{r+s−1}`。

**練習 12.13（3rd ed）— 傳 n 位元訊息，每位元獨立以 ε 機率被翻錯；加 1 個同位元後，若「整條訊息（含同位元）至多 1 位元錯」即可糾正。要讓正確收到的機率 ≥ 1−δ，n 的最大可行值？代入 ε=0.001、δ=0.01。**

🦞 **解**：總共 `m=n+1` 位元。可糾正 ⟺ 錯 0 或 1 位：
`P(對) = (1−ε)ᵐ + m·ε·(1−ε)^{m−1} = (1−ε)^{m−1}·(1+(m−1)ε)`。
小 ε 近似：`P(對) ≈ 1 − C(m,2)ε² = 1 − m(m−1)/2·ε²`。要 ≥ 1−δ：
`m(m−1)/2 · ε² ≤ δ ⟹ m(m−1) ≤ 2δ/ε² = 2(0.01)/(0.001)² = 20000`。
`m=141 → 141·140 = 19740 ≤ 20000 ✓`；`m=142 → 142·141 = 20022 > 20000 ✗`。故 `m_max=141`，**n_max = m−1 = 140**。（驗算：m=141 時 P≈1−0.00987=0.9901 ≥ 0.99 ✓。）

::: en
**12.1** `P(a|b∧a)=P(a∧b∧a)/P(b∧a)=P(a∧b)/P(a∧b)=1` (since a∧b∧a≡a∧b, assuming P(b∧a)>0). **12.2** The domain values `{x_1..x_n}` are mutually exclusive and exhaustive; exhaustive ⇒ `P(x_1∨…∨x_n)=P(true)=1`; mutually exclusive ⇒ by additivity `P(x_1∨…∨x_n)=∑P(x_i)`; hence `∑P(x_i)=1`. **12.10 (Pascal's problem of points)** Split by each player's probability of eventually winning. E needs r=3, O needs s=5; a winner is decided within r+s−1=7 extra fair rounds, and E wins iff E scores ≥3 of them: `P(E)=Σ_{k=3}^{7} C(7,k)(1/2)⁷=99/128`, so split **E:O = 99:29**. General: `P(E)=Σ_{k=r}^{r+s−1} C(r+s−1,k)(1/2)^{r+s−1}`. **12.13** With m=n+1 bits, correctable ⇔ 0 or 1 errors: `P=(1−ε)^{m−1}(1+(m−1)ε) ≈ 1 − (m choose 2)ε²`; require `m(m−1) ≤ 2δ/ε² = 20000` ⇒ m_max=141 ⇒ **n_max=140** (P≈0.9901 ≥ 0.99).
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）4e-12 / 3rd-ed ch13 ex_1 / ex_2 / ex_10 / ex_13（2026-12-26 閱覽）；解答為作者原創，依 AIMA 4th ed. §12 推導。Questions © aima-exercises (MIT); answers authored here.
:::

## 一句話帶走 · Takeaway

量化不確定性不是「世界很玄」，而是承認**我們又懶又無知**，於是改用機率把「我有多相信」變成 0–1 的數字，用**期望效用最大（MEU）** 做決定。地基是 **full joint 大表**——萬能、但 2ⁿ 爆炸，存不下。真正讓它算得動的兩把剪刀是：**獨立性**（把大聯合拆成小因子相乘）與**貝氏規則**（`後驗 ∝ 先驗 × 概似`，用容易量的因果方向算想要的診斷方向，證據條件獨立就一條條乘＝naive Bayes）。最值得帶走的一條：**貝氏＝「用證據更新信念」**——它是今天 RAG／trustworthy 代理「校準信心、用檢索證據更新答案」的祖先。拿到問題先問一句「**我的不確定，是不是人為的 laziness／ignorance？**」，是，就升級到機率。

::: en
Quantifying uncertainty isn't about a mysterious world — it's admitting we're *lazy and ignorant*, so we use probability to turn "how much I believe" into a number in 0–1 and decide by *maximum expected utility (MEU)*. The foundation is the *full joint distribution* — omnipotent but 2ⁿ, unstorable. The two scissors that make it tractable are *independence* (factor the big joint into a product of small factors) and *Bayes' rule* (`posterior ∝ prior × likelihood`; compute the wanted diagnostic direction from the easy causal one, multiplying conditionally-independent evidence in one piece at a time = naive Bayes). The one to keep: **Bayes = updating belief with evidence** — the ancestor of today's RAG / trustworthy agents that *calibrate confidence and update the answer with retrieved evidence*. On any problem, first ask "is my uncertainty the man-made laziness/ignorance kind?" — if so, step up to probability.
:::
