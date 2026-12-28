---
id: "135"
slug: dm-fundamentals-similarity
tag: 資料探勘
title: "資料探勘・基礎——「相似」的定義，藏在你選的那把尺裡"
title_en: "Data Mining · Fundamentals — The Definition of 'Similar' Hides in the Ruler You Pick"
title_short: 資料探勘基礎・相似度
summary: 我的統整觀點：資料探勘的每個下游任務（分群、k 近鄰、推薦、異常偵測）底層都在問同一件事——「誰跟誰像」。但「像」不是客觀的，它由你選的**距離度量**與**特徵尺度**定義。歐氏距離在乎「大小差多少」，餘弦相似度在乎「方向／比例像不像」；同一份資料換一把尺，最近鄰就可能整個換人。再加上沒做正規化時，數值範圍大的特徵會自動霸佔歐氏距離。所以 fundamentals 的真正重點不是「資料探勘有哪些任務」，而是：**先決定怎麼量相似，才決定了所有結論**——度量選錯，後面再強的演算法都白搭。
summary_en: "My unifying view: every downstream data-mining task (clustering, k-NN, recommendation, anomaly detection) is asking the same thing underneath — who resembles whom. But 'resemblance' is not objective; it is defined by the **distance metric** and the **feature scaling** you choose. Euclidean distance cares about how far apart in magnitude; cosine similarity cares about direction/proportion. Swap the ruler on the same data and the nearest neighbour can flip entirely. Without normalization, the feature with the largest numeric range silently dominates Euclidean distance. So the real point of 'fundamentals' is not 'what tasks exist' but this: **you decide what counts as similar before you decide any conclusion** — pick the wrong ruler and no downstream algorithm can save you."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 680 300" width="100%" role="img" aria-label="資料探勘流程：原始資料→清理與正規化→用一把『距離尺』定義相似→下游任務（分群、k近鄰、推薦、異常）。重點：相似度這一步決定了後面全部結論。">
<rect x="0" y="0" width="680" height="300" rx="16" fill="#0F1535"/>
<text x="340" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="17" font-weight="700">資料探勘的骨架 · the backbone</text>
<g font-family="Helvetica,Arial,sans-serif">
<rect x="22" y="60" width="150" height="86" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="97" y="92" text-anchor="middle" fill="#1E88E5" font-size="14" font-weight="700">① 資料與清理</text>
<text x="97" y="116" text-anchor="middle" fill="#C8D0E8" font-size="11">缺值、尺度、型別</text>
<text x="97" y="134" text-anchor="middle" fill="#C8D0E8" font-size="11">正規化</text>
<rect x="196" y="60" width="176" height="86" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="3"/>
<text x="284" y="88" text-anchor="middle" fill="#F2C14E" font-size="14" font-weight="700">② 選一把「相似尺」</text>
<text x="284" y="112" text-anchor="middle" fill="#F5F7FC" font-size="11">歐氏距離／餘弦…</text>
<text x="284" y="132" text-anchor="middle" fill="#F2C14E" font-size="11" font-weight="700">← 這步定義一切</text>
<rect x="396" y="60" width="262" height="86" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="527" y="88" text-anchor="middle" fill="#34C759" font-size="14" font-weight="700">③ 下游任務</text>
<text x="527" y="112" text-anchor="middle" fill="#C8D0E8" font-size="11">分群 · k 近鄰 · 推薦</text>
<text x="527" y="132" text-anchor="middle" fill="#C8D0E8" font-size="11">異常偵測（都靠「相似」）</text>
<g stroke="#8892b0" stroke-width="3" fill="none"><path d="M172 103 L192 103" marker-end="url(#a2)"/><path d="M372 103 L392 103" marker-end="url(#a2)"/></g>
<defs><marker id="a2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#8892b0"/></marker></defs>
<text x="340" y="190" text-anchor="middle" fill="#F5F7FC" font-size="13" font-weight="700">同一份資料、換一把尺 → 最近鄰可能整個換人</text>
<text x="340" y="216" text-anchor="middle" fill="#8892b0" font-size="12">歐氏＝比「大小」· 餘弦＝比「方向／比例」</text>
<text x="340" y="250" text-anchor="middle" fill="#8892b0" font-size="12">沒正規化 → 範圍大的特徵自動霸佔距離</text>
</g>
</svg>
<figcaption>資料探勘的任務五花八門，但底層都在問「誰跟誰像」。而「像」由第 ② 步——你挑的距離度量與特徵尺度——定義；這一步選錯，後面演算法再強也救不回來。<span class="en">Data-mining tasks look varied, but underneath they all ask "who resembles whom". And "resemblance" is defined at step ② — the distance metric and feature scaling you pick; get that wrong and no downstream algorithm can recover.</span></figcaption>
</figure>

**資料的四種尺度（決定哪種距離才合法）**——先分清楚一個欄位是哪種型別，才知道能不能相減、能不能算平均：

| 尺度 | 能做什麼 | 蝦家族例子 |
|---|---|---|
| 名目 Nominal | 只能比相等／不等 | 蝦的顏色（紅／藍）、棲地 |
| 次序 Ordinal | 可排序，但間距無意義 | 滿意度（低／中／高） |
| 區間 Interval | 差有意義，零點是人訂的 | 水溫 °C（20 與 25 差 5 度，但 0°C≠沒溫度） |
| 比例 Ratio | 差與比值都有意義，有絕對零點 | 體長 cm、每日工時（可說「兩倍」） |

> 我的統整：很多人把 fundamentals 讀成「資料探勘有哪些任務類型」的清單，然後急著跳進演算法。但真正的地基是更前面一步——**你怎麼量「相似」**。分群是把相似的湊一堆、k 近鄰是找最相似的幾個來投票、推薦是找相似的使用者／商品、異常是找「跟誰都不像」的點——**全部都站在「相似度」這塊地基上**。而相似度不是天生的：它由距離度量（歐氏？餘弦？）和特徵尺度（有沒有正規化）共同定義。這跟我在關聯分析學到的（[[dm-association-analysis]]）同一條脊椎——**先問基準、先問你用什麼尺，再談結論**。

::: en
**Four scales of measurement (which decide what distance is even legal):** Nominal (equality only — colour, habitat), Ordinal (orderable but gaps meaningless — low/med/high satisfaction), Interval (differences meaningful, zero is arbitrary — °C), Ratio (differences and ratios meaningful, true zero — length in cm, daily work hours). My unifying point: people read "fundamentals" as a checklist of task types and rush into algorithms, but the real foundation is one step earlier — **how you measure "similar"**. Clustering groups the similar, k-NN votes with the most similar, recommendation finds similar users/items, anomaly finds the point similar to nothing — all stand on the similarity foundation. And similarity is not given: it is defined jointly by the distance metric (Euclidean? cosine?) and feature scaling (normalized or not). Same spine as association analysis ([[dm-association-analysis]]) — ask the baseline and the ruler first, conclusions second.
:::

::: src
出處 Source：顏安孜，NYCU《資料探勘》Data Mining Fundamentals 單元（課程影片／講義，作為學習引據）。度量尺度分類見 Stevens, *On the Theory of Scales of Measurement*, Science 1946；相似度／距離與資料探勘任務的教科書處理見 Tan, Steinbach, Kumar, *Introduction to Data Mining*。「相似的定義藏在你選的尺裡」為作者的論述軸與統整。Course material cited as reference only; the "similarity is defined by the ruler you pick" framing is the author's.
:::

---

## 為什麼重要 · Why it matters

**實際演練——三隻蝦，兩把尺，最近鄰換人**。每隻蝦記兩個數字：`(每日工時, 每日吃海草份數)`。

*表 Table — 三隻蝦的特徵：*

| 蝦 | 每日工時 | 吃海草份數 |
|---|:--:|:--:|
| 5A10 | 8 | 4 |
| Manten | 9 | 5 |
| IKARI | 2 | 1 |

問題：**跟 5A10 最像的是誰？** 答案取決於你用哪把尺。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 360" width="100%" role="img" aria-label="同一份蝦資料兩把尺給相反答案：用歐氏距離（比大小）5A10 最像 Manten（距離 1.41）；用餘弦相似度（比方向比例）5A10 最像 IKARI（相似度 1.000，因為工時:吃草 都是 2:1 同比例）。三劍客：IKARI 界定特徵與尺度、5A10 選度量、Manten 算距離與正規化。">
<rect x="0" y="0" width="700" height="360" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">同一份資料，兩把尺，相反答案</text>
<g font-family="Helvetica,Arial,sans-serif">
<rect x="22" y="48" width="320" height="150" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="182" y="74" text-anchor="middle" fill="#1E88E5" font-size="14" font-weight="700">尺①歐氏距離（比大小）</text>
<text x="182" y="100" text-anchor="middle" fill="#F5F7FC" font-size="12">5A10–Manten = √(1²+1²) = 1.41</text>
<text x="182" y="124" text-anchor="middle" fill="#F5F7FC" font-size="12">5A10–IKARI = √(6²+3²) = 6.71</text>
<text x="182" y="152" text-anchor="middle" fill="#1E88E5" font-size="13" font-weight="700">最近鄰 = Manten</text>
<text x="182" y="176" text-anchor="middle" fill="#C8D0E8" font-size="11">因為工時/吃草的「數值」最接近</text>
<rect x="358" y="48" width="320" height="150" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="518" y="74" text-anchor="middle" fill="#F2C14E" font-size="14" font-weight="700">尺②餘弦相似度（比方向）</text>
<text x="518" y="100" text-anchor="middle" fill="#F5F7FC" font-size="12">cos(5A10,IKARI) = 20/(√80·√5) = 1.000</text>
<text x="518" y="124" text-anchor="middle" fill="#F5F7FC" font-size="12">cos(5A10,Manten) = 92/(√80·√106) = 0.999</text>
<text x="518" y="152" text-anchor="middle" fill="#F2C14E" font-size="13" font-weight="700">最近鄰 = IKARI</text>
<text x="518" y="176" text-anchor="middle" fill="#C8D0E8" font-size="11">因為工時:吃草 都是 2:1 同比例</text>
</g>
<image href="../assets/acro-ikari.png" x="70" y="222" width="54" height="66"/>
<text x="97" y="306" text-anchor="middle" fill="#E74238" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">IKARI</text>
<text x="97" y="324" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">界定特徵·尺度</text>
<image href="../assets/acro-5a10.png" x="320" y="222" width="60" height="66"/>
<text x="350" y="306" text-anchor="middle" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">5A10</text>
<text x="350" y="324" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">選哪把尺</text>
<image href="../assets/acro-manten.png" x="575" y="222" width="64" height="66"/>
<text x="607" y="306" text-anchor="middle" fill="#1E88E5" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">Manten</text>
<text x="607" y="324" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">算距離·正規化</text>
</svg>
<figcaption>↑ <strong>同一份資料、換一把尺，5A10 的「最近鄰」從 Manten 變成 IKARI</strong>。<strong>歐氏距離</strong>比的是數值大小——5A10(8,4) 和 Manten(9,5) 每個數字都只差 1，所以最近；IKARI(2,1) 數值小很多，被判為遠。<strong>餘弦相似度</strong>比的是方向（比例）——5A10 和 IKARI 的「工時:吃草」都是 **2:1**，方向完全相同，餘弦 = 1.000（滿分）；Manten 是 9:5 略偏，反而稍低。<strong>IKARI</strong> 先界定「要記哪些特徵、是什麼尺度」、<strong>5A10</strong> 決定用哪把尺、<strong>Manten</strong> 負責實際算距離與正規化。<span class="en">Same data, swap the ruler, and 5A10's nearest neighbour flips from Manten to IKARI. Euclidean compares magnitudes — 5A10(8,4) and Manten(9,5) differ by 1 on each axis, so they're closest; IKARI(2,1) is much smaller and judged far. Cosine compares direction (proportion) — 5A10 and IKARI both have a work:eat ratio of 2:1, identical direction, cosine = 1.000; Manten at 9:5 is slightly off. IKARI defines which features and scales to record, 5A10 picks the ruler, Manten does the actual distance and normalization.</span></figcaption>
</figure>

*表 Table — 兩把尺逐步算：*

| 比較 | 歐氏距離 √(Δ工時²+Δ吃草²) | 餘弦 (A·B)/(‖A‖·‖B‖) |
|---|:--:|:--:|
| 5A10 vs Manten | √((8−9)²+(4−5)²) = √2 = **1.41** | (8·9+4·5)/(√80·√106) = 92/92.1 = **0.999** |
| 5A10 vs IKARI | √((8−2)²+(4−1)²) = √45 = **6.71** | (8·2+4·1)/(√80·√5) = 20/20.0 = **1.000** |
| 誰最像 5A10？ | **Manten**（數值最近） | **IKARI**（比例相同） |

> **還有正規化這個隱形變數**：上面工時（2～9）和吃草（1～5）範圍差不多，所以歐氏距離還算公平。但如果其中一個特徵改記「每日步數」（幾千上萬），它的數值差會**淹掉**工時那一軸——歐氏距離幾乎只剩步數在說話。解法是先**正規化**（如 min–max 縮到 0–1、或 z-score 標準化）讓每個特徵站上同一個起跑點。沒做這步，你以為在比「整體相似」，其實只是在比「範圍最大的那個欄位」。

::: en
**Worked example — three crayfish, two rulers, the neighbour flips.** Each crayfish is (daily work hours, daily seaweed servings): 5A10 (8,4), Manten (9,5), IKARI (2,1). Euclidean: 5A10–Manten = √(1+1) = 1.41, 5A10–IKARI = √(36+9) = 6.71 → nearest is Manten (closest in magnitude). Cosine: cos(5A10,IKARI) = 20/(√80·√5) = 1.000 (both have a 2:1 ratio, identical direction), cos(5A10,Manten) = 92/(√80·√106) = 0.999 → nearest is IKARI. Same data, opposite answers. **The hidden variable is normalization:** here both features share a similar range, so Euclidean is fair; but if one feature were "daily step count" (thousands), its differences would swamp the work-hours axis and Euclidean would effectively listen to steps alone. Fix it by normalizing first (min–max to 0–1, or z-score). Skip that step and you think you're comparing overall similarity when you're only comparing the widest-range column.
:::

::: src
出處 Source：worked example（三隻蝦的特徵與全部歐氏／餘弦數值）為作者自建、每個數字可由上表逐一驗算。距離度量與正規化的教科書處理見 Tan, Steinbach & Kumar, *Introduction to Data Mining*；課程單元（顏安孜《資料探勘》Fundamentals）為學習引據。Example and all numbers are author-constructed and verifiable from the feature table.
:::

---

## 一句話帶走 · One line to take away

**資料探勘每個任務底層都在問「誰跟誰像」，而「像」由你選的距離度量與正規化定義——歐氏比大小、餘弦比方向，同一份資料換把尺就可能換最近鄰；所以先決定怎麼量相似，才決定了所有結論。**

::: en
**Every data-mining task is asking "who resembles whom", and "resemblance" is defined by your distance metric and normalization — Euclidean compares magnitude, cosine compares direction, and swapping the ruler can swap the nearest neighbour on the very same data; so decide how you measure similarity first, because that decides every conclusion.**
:::
