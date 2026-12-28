---
id: "134"
slug: dm-association-analysis
tag: 資料探勘
title: "資料探勘・關聯分析——別被「信賴度」騙了，提升度才看得見真關聯"
title_en: "Data Mining · Association Analysis — Don't Be Fooled by Confidence; Lift Reveals the Real Link"
title_short: 關聯分析・信賴度陷阱
summary: 我的統整觀點：關聯分析問的是「買了 A 的人，是不是也特別容易買 B」。但只看「信賴度」會被熱門商品騙——一個到處都賣得好的東西，任何規則對它的信賴度都高。真正的判準是**提升度 lift**＝把信賴度除以「B 本來的普及率」做基準化：lift>1 才是正關聯、=1 無關、<1 其實是負關聯。而要在成千上萬商品裡找出頻繁組合不爆炸，靠的是 Apriori 的**反單調剪枝**：一個組合若不頻繁，它的任何超集都不可能頻繁，直接整叢砍掉。一句話：支持度篩普及、信賴度看方向、提升度去除熱門偏差、Apriori 讓搜尋可行。
summary_en: "My unifying view: association analysis asks whether people who buy A are *especially* likely to also buy B. But confidence alone is fooled by popularity — a product that sells well everywhere gets high confidence from any rule. The real test is **lift** = confidence divided by B's baseline prevalence: lift>1 is a genuine positive link, =1 is independence, <1 is actually a negative link. To find frequent combinations among thousands of items without blowing up, Apriori uses **anti-monotone pruning**: if an itemset is infrequent, every superset of it must be infrequent too, so prune the whole branch. In one line: support filters for prevalence, confidence gives direction, lift removes the popularity bias, and Apriori makes the search feasible."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 680 300" width="100%" role="img" aria-label="關聯分析三指標：支持度=這組東西出現的普及率；信賴度=買了 A 的人有多少也買 B（方向）；提升度=把信賴度除以 B 本來的普及率，大於 1 才是真正的正關聯。">
<rect x="0" y="0" width="680" height="300" rx="16" fill="#0F1535"/>
<text x="340" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="17" font-weight="700">關聯分析的三把尺 · the three rulers</text>
<g font-family="Helvetica,Arial,sans-serif">
<rect x="24" y="56" width="200" height="200" rx="12" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="124" y="88" text-anchor="middle" fill="#34C759" font-size="15" font-weight="700">① 支持度 Support</text>
<text x="124" y="118" text-anchor="middle" fill="#F5F7FC" font-size="12">這組東西有多普及</text>
<text x="124" y="150" text-anchor="middle" fill="#C8D0E8" font-size="12">= 含這組的交易數</text>
<text x="124" y="170" text-anchor="middle" fill="#C8D0E8" font-size="12">÷ 全部交易數</text>
<text x="124" y="208" text-anchor="middle" fill="#8892b0" font-size="11">先篩「夠常見」</text>
<text x="124" y="230" text-anchor="middle" fill="#8892b0" font-size="11">的組合</text>
<rect x="240" y="56" width="200" height="200" rx="12" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="340" y="88" text-anchor="middle" fill="#1E88E5" font-size="15" font-weight="700">② 信賴度 Confidence</text>
<text x="340" y="118" text-anchor="middle" fill="#F5F7FC" font-size="12">買了 A 的人</text>
<text x="340" y="138" text-anchor="middle" fill="#F5F7FC" font-size="12">多少也買 B（方向）</text>
<text x="340" y="170" text-anchor="middle" fill="#C8D0E8" font-size="12">= 支持度(A,B)</text>
<text x="340" y="190" text-anchor="middle" fill="#C8D0E8" font-size="12">÷ 支持度(A)</text>
<text x="340" y="228" text-anchor="middle" fill="#E74238" font-size="11" font-weight="700">⚠ 會被熱門商品騙</text>
<rect x="456" y="56" width="200" height="200" rx="12" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="556" y="88" text-anchor="middle" fill="#F2C14E" font-size="15" font-weight="700">③ 提升度 Lift</text>
<text x="556" y="118" text-anchor="middle" fill="#F5F7FC" font-size="12">去掉「B 本來就夯」</text>
<text x="556" y="138" text-anchor="middle" fill="#F5F7FC" font-size="12">的偏差</text>
<text x="556" y="170" text-anchor="middle" fill="#C8D0E8" font-size="12">= 信賴度(A→B)</text>
<text x="556" y="190" text-anchor="middle" fill="#C8D0E8" font-size="12">÷ 支持度(B)</text>
<text x="556" y="224" text-anchor="middle" fill="#F2C14E" font-size="11" font-weight="700">&gt;1 正關聯 · =1 無關</text>
<text x="556" y="242" text-anchor="middle" fill="#F2C14E" font-size="11" font-weight="700">&lt;1 其實負關聯</text>
</g>
</svg>
<figcaption>關聯分析＝從一籃籃交易裡找「買 A 也買 B」的規則。三把尺各有分工：<strong>支持度</strong>篩掉太罕見的組合、<strong>信賴度</strong>給方向、<strong>提升度</strong>把「B 本來就暢銷」的錯覺扣掉。<span class="en">Association analysis finds "buy A, also buy B" rules from baskets of transactions. Three rulers divide the labour: support filters out rare combinations, confidence gives direction, and lift subtracts the illusion created by B simply being popular.</span></figcaption>
</figure>

**三把尺的定義（以「規則 A → B」為例）**——

| 指標 | 白話 | 公式 | 讀法 |
|---|---|---|---|
| 支持度 Support(A,B) | 這組東西有多常一起出現 | 含 A 且含 B 的交易數 ÷ 總交易數 | 先用 min_support 篩掉罕見組合 |
| 信賴度 Confidence(A→B) | 買了 A 的人，有多少也買 B | Support(A,B) ÷ Support(A) | 有方向：A→B ≠ B→A |
| 提升度 Lift(A→B) | A 讓「買 B」的機率提升幾倍 | Confidence(A→B) ÷ Support(B) | >1 正關聯、=1 無關、<1 負關聯 |

> 我的統整：這一課真正的重點不是「又三個公式」，而是**信賴度會騙人**。信賴度只看「買 A 的人裡有多少買 B」，卻沒問「B 本來就有多好賣」。如果 B 是一個人人都買的熱門品，任何規則 `X→B` 的信賴度都會很高——看起來強，其實只是 B 太普及。**提升度**就是把信賴度除以「B 的基準普及率」來校正：唯有提升度 > 1，才代表「買了 A」真的讓「買 B」變得更可能，而不是碰巧。這和我在研究裡反覆遇到的教訓同源——**一個看起來很高的分數，要先問它的基準是什麼**，否則會把「普遍」誤當成「關聯」。

::: en
**Definitions (for a rule A → B):** Support(A,B) = (transactions containing both A and B) ÷ (all transactions) — used with a `min_support` threshold to drop rare combinations. Confidence(A→B) = Support(A,B) ÷ Support(A) — of those who buy A, how many also buy B; it is directional (A→B ≠ B→A). Lift(A→B) = Confidence(A→B) ÷ Support(B) — how many times A raises the chance of buying B; >1 positive, =1 independent, <1 negative. My unifying point: the real lesson is not "three more formulas" — it is that **confidence lies**. Confidence never asks how popular B already is, so if B is a universal best-seller, *any* rule X→B scores high confidence while saying nothing. Lift fixes this by dividing out B's baseline. This is the same lesson I keep meeting in research: **a score that looks high must first be read against its baseline**, or you mistake "common" for "connected".
:::

::: src
出處 Source：顏安孜，NYCU《資料探勘》Association Analysis 單元（課程影片／講義，作為學習引據）。關聯規則與 Apriori 原始出處：Agrawal & Srikant, *Fast Algorithms for Mining Association Rules*, VLDB 1994；提升度與反單調性教科書處理見 Han, Kamber & Pei, *Data Mining: Concepts and Techniques*。「信賴度會騙人、提升度做基準化」為作者的論述軸與統整，非原文結構。Course material is cited as reference only; the "confidence lies → lift as baseline correction" framing is the author's.
:::

---

## 為什麼重要 · Why it matters

**實際演練——萌蝦家族的 5 筆購物籃**。我們只用 5 筆交易把三把尺都算一遍，每個數字都追得出來：

*表 Table — 5 筆交易：*

| 交易 | 海草 🌿 | 貝殼 🐚 | 蝦餅 🍘 |
|---|:--:|:--:|:--:|
| T1 | ✔ | ✔ | ✔ |
| T2 | ✔ | | ✔ |
| T3 | ✔ | | ✔ |
| T4 | | ✔ | |
| T5 | | ✔ | ✔ |
| **出現次數** | **3** | **3** | **4** |

支持度（÷5）：海草 = 0.6、貝殼 = 0.6、蝦餅 = 0.8；`{海草,蝦餅}` 出現在 T1,T2,T3 = 0.6；`{貝殼,蝦餅}` 出現在 T1,T5 = 0.4；`{海草,貝殼}` 只有 T1 = 0.2。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 360" width="100%" role="img" aria-label="三劍客合演關聯分析：IKARI 數支持度並守住門檻，5A10 挑規則並改用提升度校正，Manten 跑 Apriori 逐層剪枝。兩條規則對比：海草→蝦餅 信賴度 1.0、提升度 1.25（真關聯）；貝殼→蝦餅 信賴度 0.67 看似不錯，但提升度 0.83 小於 1，其實是負關聯。">
<rect x="0" y="0" width="700" height="360" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">三劍客解關聯規則 · the rule-mining trio</text>
<g font-family="Helvetica,Arial,sans-serif">
<rect x="22" y="48" width="320" height="150" rx="10" fill="#13341F" stroke="#34C759" stroke-width="2"/>
<text x="182" y="74" text-anchor="middle" fill="#34C759" font-size="14" font-weight="700">好規則：海草 → 蝦餅</text>
<text x="182" y="100" text-anchor="middle" fill="#F5F7FC" font-size="12">信賴度 = 0.6 ÷ 0.6 = 1.00</text>
<text x="182" y="124" text-anchor="middle" fill="#F5F7FC" font-size="12">提升度 = 1.00 ÷ 0.8 = 1.25</text>
<text x="182" y="152" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">提升度 &gt; 1 → 真的正關聯</text>
<text x="182" y="176" text-anchor="middle" fill="#C8D0E8" font-size="11">買海草的，真的更會買蝦餅</text>
<rect x="358" y="48" width="320" height="150" rx="10" fill="#2A1618" stroke="#E74238" stroke-width="2"/>
<text x="518" y="74" text-anchor="middle" fill="#E74238" font-size="14" font-weight="700">陷阱規則：貝殼 → 蝦餅</text>
<text x="518" y="100" text-anchor="middle" fill="#F5F7FC" font-size="12">信賴度 = 0.4 ÷ 0.6 = 0.67</text>
<text x="518" y="124" text-anchor="middle" fill="#F5F7FC" font-size="12">提升度 = 0.67 ÷ 0.8 = 0.83</text>
<text x="518" y="152" text-anchor="middle" fill="#E74238" font-size="13" font-weight="700">信賴度 67% 看似不錯…</text>
<text x="518" y="176" text-anchor="middle" fill="#F2C14E" font-size="12" font-weight="700">但提升度 &lt; 1 → 其實負關聯</text>
</g>
<image href="../assets/acro-ikari.png" x="70" y="222" width="54" height="66"/>
<text x="97" y="306" text-anchor="middle" fill="#E74238" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">IKARI</text>
<text x="97" y="324" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">數支持度·守門檻</text>
<image href="../assets/acro-5a10.png" x="320" y="222" width="60" height="66"/>
<text x="350" y="306" text-anchor="middle" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">5A10</text>
<text x="350" y="324" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">挑規則·改看提升度</text>
<image href="../assets/acro-manten.png" x="575" y="222" width="64" height="66"/>
<text x="607" y="306" text-anchor="middle" fill="#1E88E5" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">Manten</text>
<text x="607" y="324" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">跑 Apriori·剪枝</text>
</svg>
<figcaption>↑ <strong>同一份資料、兩條規則，信賴度與提升度給出相反的結論</strong>。<strong>IKARI</strong> 數每組的支持度、守住 min_support 門檻；<strong>5A10</strong> 挑要評估的規則、並決定「別只看信賴度，改用提升度校正」；<strong>Manten</strong> 負責跑 Apriori 逐層剪枝。關鍵對比：`貝殼→蝦餅` 的信賴度有 67%，乍看不錯——但蝦餅本來就賣到 0.8，扣掉這個基準後提升度只有 0.83（<1），代表「買貝殼的人反而比平均更不會買蝦餅」。<span class="en">Same data, two rules, and confidence vs lift disagree. IKARI counts each itemset's support and guards the min_support threshold; 5A10 picks which rules to score and decides to correct with lift rather than trust confidence; Manten runs Apriori level by level with pruning. The key contrast: `貝殼→蝦餅` has 67% confidence, which looks fine — but 蝦餅 already sells at 0.8, so after dividing out that baseline the lift is only 0.83 (<1), meaning 貝殼 buyers are actually *less* likely than average to buy 蝦餅.</span></figcaption>
</figure>

*表 Table — 兩條規則逐步算：*

| 規則 | 支持度(A,B) | ÷ 支持度(A) = 信賴度 | ÷ 支持度(B) = 提升度 | 結論 |
|---|:--:|:--:|:--:|---|
| 海草 → 蝦餅 | 0.6 | 0.6 ÷ 0.6 = **1.00** | 1.00 ÷ 0.8 = **1.25** | lift>1，真正關聯 |
| 貝殼 → 蝦餅 | 0.4 | 0.4 ÷ 0.6 = **0.67** | 0.67 ÷ 0.8 = **0.83** | 信賴度高但 lift<1，是陷阱 |

**為什麼需要 Apriori？** 真實賣場有上萬種商品，組合數是指數爆炸，不可能每組都數。Apriori 的巧勁是一條**反單調律（downward closure）**：*一個組合若不夠頻繁，它的任何超集都不可能更頻繁*。所以一旦發現某組不過門檻，就能把它延伸出的整叢候選**整批砍掉**，不用再數。

> **接到我們的資料**（min_support = 0.6）：Manten 先數單品——海草 0.6、貝殼 0.6、蝦餅 0.8，都過關。配兩兩組合時只有 `{海草,蝦餅}=0.6` 過門檻；`{海草,貝殼}=0.2`、`{貝殼,蝦餅}=0.4` 不過。於是三品組合 `{海草,貝殼,蝦餅}` **根本不用數**——因為它含了不頻繁的 `{海草,貝殼}`，依反單調律必不頻繁，直接剪掉。原本要數 7 個非空組合，實際只數了 6 個就收工；商品一多，省下的是指數級的工。

::: en
**Worked example — the crayfish family's 5 baskets.** Supports (÷5): 海草 0.6, 貝殼 0.6, 蝦餅 0.8; {海草,蝦餅} 0.6, {貝殼,蝦餅} 0.4, {海草,貝殼} 0.2. Rule 海草→蝦餅: confidence 0.6/0.6 = 1.00, lift 1.00/0.8 = 1.25 (>1, a real link). Rule 貝殼→蝦餅: confidence 0.4/0.6 = 0.67 — looks decent — but lift 0.67/0.8 = 0.83 (<1), a trap, because 蝦餅 is popular anyway. **Why Apriori?** A real store has thousands of items; the number of combinations explodes. Apriori exploits **anti-monotonicity (downward closure)**: if an itemset is infrequent, every superset is too. With min_support = 0.6, only {海草,蝦餅} passes among pairs; {海草,貝殼}=0.2 fails, so {海草,貝殼,蝦餅} need never be counted — it contains an infrequent subset and is pruned. Small here, exponential savings at scale.
:::

::: src
出處 Source：worked example（萌蝦家族 5 筆購物籃與全部支持度／信賴度／提升度）為作者自建、數值皆可由上表交易逐一驗算。Apriori 反單調剪枝：Agrawal & Srikant, VLDB 1994。課程單元（顏安孜《資料探勘》Association Analysis）為學習引據。Example and all numbers are author-constructed and verifiable from the transaction table; Apriori pruning per Agrawal & Srikant 1994.
:::

---

## 一句話帶走 · One line to take away

**支持度篩「夠常見」、信賴度給「方向」、提升度扣掉「本來就夯」的偏差、Apriori 用反單調律讓搜尋不爆炸——而最該記住的一件事是：看到高信賴度先別信，除以基準算出提升度，才知道是真關聯還是只是熱門。**

::: en
**Support filters for "common enough", confidence gives "direction", lift removes the "already popular" bias, and Apriori's anti-monotone rule keeps the search from exploding — and the one thing to remember: don't trust a high confidence until you divide by the baseline to get lift, which tells you a real link from a mere best-seller.**
:::
