---
id: "136"
slug: dm-regression
tag: 資料探勘
title: "資料探勘・回歸——那條線不是資料畫的，是你選的損失函數替你選的"
title_en: "Data Mining · Regression — The Line Isn't Drawn by the Data; Your Loss Function Draws It For You"
title_short: 資料探勘・回歸
summary: 我的統整觀點：大家都說回歸是「找一條最能穿過資料的線」，好像那條線是資料自己長出來的。其實不是——**那條線是你挑的損失函數替你挑的**。最小平方（L2）把誤差平方後再加總，等於宣告「大錯要被加倍懲罰」，於是一個離群點就能把整條線拽歪；絕對誤差（L1）／Huber 這類穩健損失則對離群值無感。我會用一個可逐步驗算的例子示範：三隻乖乖工作的蝦給出完美的「工時越多、產出越多」（斜率 +2），只要再加一隻「工時很長卻擺爛」的蝦，最小平方的斜率就直接翻成 −0.1——結論從「正相關」變「負相關」，而資料點一個都沒改，只動了損失函數的選擇。所以回歸真正的決策點不在「跑哪個套件」，而在**你願意被哪一種錯誤懲罰**。
summary_en: "My unifying view: everyone says regression is 'finding the line that best passes through the data', as if the line grew out of the data itself. It didn't — **the line is chosen by the loss function you pick**. Least squares (L2) squares the errors before summing, which declares 'big mistakes get punished quadratically', so a single outlier can wrench the whole line; absolute error (L1) / Huber losses are indifferent to outliers. I show this with a step-by-step verifiable example: three diligent crayfish give a perfect 'more hours → more output' (slope +2), and adding one 'long hours but slacking' crayfish flips the least-squares slope to −0.1 — the conclusion goes from positive to negative correlation, with not a single data point changed, only the choice of loss. So the real decision in regression is not 'which library to run' but **which kind of error you are willing to be punished for**."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 680 320" width="100%" role="img" aria-label="回歸：給定資料點，找一條線。但『最好的線』取決於你怎麼懲罰殘差——最小平方(L2)把每個殘差平方，大錯被加倍放大，對離群值極敏感；絕對誤差(L1)線性懲罰，對離群值穩健。那條線由損失函數決定，不是資料決定。">
<rect x="0" y="0" width="680" height="320" rx="16" fill="#0F1535"/>
<text x="340" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="17" font-weight="700">回歸：線 = 損失函數的產物 · the line is the loss's output</text>
<g font-family="Helvetica,Arial,sans-serif">
<rect x="22" y="56" width="150" height="90" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="97" y="86" text-anchor="middle" fill="#1E88E5" font-size="14" font-weight="700">① 資料點</text>
<text x="97" y="110" text-anchor="middle" fill="#C8D0E8" font-size="11">(x, y) 一堆觀測</text>
<text x="97" y="130" text-anchor="middle" fill="#C8D0E8" font-size="11">工時→產出…</text>
<rect x="196" y="56" width="188" height="90" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="3"/>
<text x="290" y="84" text-anchor="middle" fill="#F2C14E" font-size="14" font-weight="700">② 選一個損失函數</text>
<text x="290" y="108" text-anchor="middle" fill="#F5F7FC" font-size="11">殘差要怎麼罰？</text>
<text x="290" y="128" text-anchor="middle" fill="#F2C14E" font-size="11" font-weight="700">← 這步定義「最好」</text>
<rect x="408" y="56" width="250" height="90" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="533" y="84" text-anchor="middle" fill="#34C759" font-size="14" font-weight="700">③ 解出那條線</text>
<text x="533" y="108" text-anchor="middle" fill="#C8D0E8" font-size="11">斜率、截距、預測</text>
<text x="533" y="128" text-anchor="middle" fill="#C8D0E8" font-size="11">線是 ② 的結果，不是 ① 的</text>
<g stroke="#8892b0" stroke-width="3" fill="none"><path d="M172 101 L192 101" marker-end="url(#a3)"/><path d="M384 101 L404 101" marker-end="url(#a3)"/></g>
<defs><marker id="a3" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#8892b0"/></marker></defs>
<text x="340" y="186" text-anchor="middle" fill="#F5F7FC" font-size="13" font-weight="700">同一堆點，換一個損失函數 → 斜率可以完全不同</text>
<line x1="150" y1="290" x2="530" y2="222" stroke="#34C759" stroke-width="3"/>
<text x="150" y="306" fill="#34C759" font-size="11">L2 最小平方：殘差平方 → 大錯被加倍罰 → 怕離群值</text>
<line x1="150" y1="298" x2="530" y2="258" stroke="#1E88E5" stroke-width="3" stroke-dasharray="6 4"/>
<text x="150" y="276" fill="#1E88E5" font-size="11">L1 絕對誤差：線性罰 → 對離群值穩健</text>
</g>
</svg>
<figcaption>回歸的輸入是資料點，但輸出那條線其實是第 ② 步——你挑的<strong>損失函數</strong>——的產物。<strong>最小平方（L2）</strong>把每個殘差平方後加總，等於宣告「錯得越大、懲罰以平方倍成長」，所以一個遠離群眾的點能把整條線強力拽向自己；<strong>絕對誤差（L1）</strong>只線性懲罰，離群值拉不動它。<span class="en">Regression's input is data points, but the output line is the product of step ② — the loss function you pick. Least squares (L2) sums squared residuals, declaring "the bigger the error, the punishment grows quadratically", so one far-off point can wrench the whole line toward itself; absolute error (L1) punishes only linearly and outliers can't drag it.</span></figcaption>
</figure>

**回歸在做什麼（一行定義）**：給定成對的 `(x, y)`，找一條 `ŷ = a + b·x`，讓「預測 ŷ 與真實 y 的落差（殘差）」整體最小。關鍵在「整體最小」這四個字裡藏著一個選擇：**用什麼方式把一堆殘差加成一個數字**——

| 損失函數 | 怎麼罰一個殘差 r | 性格 |
|---|---|---|
| L2 最小平方 | r²（平方） | 怕大錯、怕離群值；數學漂亮有閉式解 |
| L1 絕對誤差 | \|r\|（絕對值） | 對離群值穩健；解偏向中位數 |
| Huber | 小錯用 r²、大錯轉 \|r\| | 兩者折衷，實務常用 |

> 我的統整：教科書通常先給最小平方的公式，再附一句「對離群值敏感」當小字註腳。我想把這個因果關係倒過來講成主軸——**你不是先有資料才有線，你是先選了一種「我願意被哪種錯誤懲罰」的態度，那條線才被決定**。最小平方選的是「我寧可平均每個點都錯一點，也不要任何一個點錯很多」；絕對誤差選的是「我不在乎偶爾有個點錯得離譜，我只要多數點貼得準」。這跟我在基礎單元（[[dm-fundamentals-similarity]]）說的「相似的定義藏在你選的尺裡」、在關聯分析（[[dm-association-analysis]]）說的「先問基準再談結論」是同一條脊椎：**結論長什麼樣，早在你選度量／損失的那一刻就決定了**。

::: en
**What regression does (one line):** given pairs `(x, y)`, find a line `ŷ = a + b·x` that makes the overall gap between predicted ŷ and true y (the residual) smallest. The whole choice hides in "overall smallest" — **how you aggregate a pile of residuals into one number**. L2 least squares punishes each residual by r² (afraid of big errors and outliers; has a clean closed-form); L1 absolute error punishes by |r| (robust to outliers; solution leans toward the median); Huber uses r² for small errors and |r| for large (a practical compromise). My unifying point: textbooks give the least-squares formula first and footnote "sensitive to outliers". I flip the causality into the main thesis — **you don't get a line from data; you first pick an attitude of "which error am I willing to be punished for", and that decides the line.** Same spine as fundamentals ([[dm-fundamentals-similarity]], "similar hides in your ruler") and association analysis ([[dm-association-analysis]], "ask the baseline first"): the shape of the conclusion is decided the moment you pick the metric/loss.
:::

::: src
出處 Source：顏安孜，NYCU《資料探勘》回歸（Regression）單元（課程影片／講義，作為學習引據）。最小平方的閉式解、L1／Huber 損失與離群值穩健性的教科書處理見 Hastie, Tibshirani & Friedman, *The Elements of Statistical Learning*；回歸於資料探勘脈絡見 Tan, Steinbach & Kumar, *Introduction to Data Mining*。「那條線是損失函數替你選的」為作者的論述軸與統整。Course material cited as reference only; the "the loss function draws the line for you" framing is the author's.
:::

---

## 為什麼重要 · Why it matters

**實際演練——一隻擺爛的蝦，把斜率從 +2 翻成 −0.1**。每隻蝦記 `(每日工時 x, 當日產出蝦餅 y)`。先看三隻認真工作的蝦：

*表 Table — 三隻認真蝦：*

| 蝦 | 工時 x | 產出 y |
|---|:--:|:--:|
| 5A10 | 2 | 4 |
| Manten | 4 | 8 |
| IKARI | 6 | 12 |

這三點完美落在 `y = 2x` 上——工時每多 1 小時，產出多 2 塊蝦餅，**斜率 = +2，乾淨的正相關**。

現在加入第四隻蝦「恆錨摸魚日」：工時掛很長但心不在焉，`(8, 2)`——做了 8 小時卻只產出 2 塊。資料點就多這一個，其它三隻一字沒改。用**最小平方**重算那條線：

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 380" width="100%" role="img" aria-label="左圖：三隻認真蝦(2,4)(4,8)(6,12)完美落在 y=2x，斜率 +2。右圖：加入一隻擺爛蝦(8,2)後，最小平方線變成 y=7-0.1x，斜率翻成 -0.1(負相關)。一個離群點、平方懲罰，就把『工時越多產出越多』的結論整個翻轉。三劍客：IKARI 界定關係與離群值門檻、5A10 選損失函數、Manten 算斜率截距。">
<rect x="0" y="0" width="700" height="380" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">一個離群點，最小平方斜率 +2 → −0.1</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- left panel: clean -->
<rect x="22" y="48" width="318" height="250" rx="10" fill="#122A44" stroke="#34C759" stroke-width="2"/>
<text x="181" y="72" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">三隻認真蝦：斜率 +2</text>
<!-- axes -->
<line x1="60" y1="270" x2="320" y2="270" stroke="#8892b0" stroke-width="1.5"/>
<line x1="60" y1="270" x2="60" y2="90" stroke="#8892b0" stroke-width="1.5"/>
<text x="330" y="274" fill="#8892b0" font-size="10">工時 x</text>
<text x="52" y="88" text-anchor="end" fill="#8892b0" font-size="10">y</text>
<!-- line y=2x mapped: x:0..9 -> px 60..320(scale 28.9); y:0..14 -> px 270..90(scale 12.86) -->
<line x1="60" y1="270" x2="320" y2="38.6" stroke="#34C759" stroke-width="2.5"/>
<circle cx="117.8" cy="218.6" r="5" fill="#34C759"/><text x="124" y="214" fill="#C8D0E8" font-size="10">(2,4)</text>
<circle cx="175.6" cy="167.1" r="5" fill="#34C759"/><text x="182" y="163" fill="#C8D0E8" font-size="10">(4,8)</text>
<circle cx="233.4" cy="115.7" r="5" fill="#34C759"/><text x="240" y="111" fill="#C8D0E8" font-size="10">(6,12)</text>
<text x="181" y="292" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">y = 2x（正相關）</text>
<!-- right panel: outlier -->
<rect x="360" y="48" width="318" height="250" rx="10" fill="#2A1618" stroke="#E74238" stroke-width="2"/>
<text x="519" y="72" text-anchor="middle" fill="#E74238" font-size="13" font-weight="700">+ 擺爛蝦(8,2)：斜率 −0.1</text>
<line x1="398" y1="270" x2="658" y2="270" stroke="#8892b0" stroke-width="1.5"/>
<line x1="398" y1="270" x2="398" y2="90" stroke="#8892b0" stroke-width="1.5"/>
<text x="668" y="274" fill="#8892b0" font-size="10">工時 x</text>
<!-- same scale x:0..9 px398..658; y:0..14 px270..90 -->
<circle cx="455.8" cy="218.6" r="5" fill="#34C759"/>
<circle cx="513.6" cy="167.1" r="5" fill="#34C759"/>
<circle cx="571.4" cy="115.7" r="5" fill="#34C759"/>
<circle cx="629.2" cy="244.3" r="6" fill="#E74238" stroke="#F5F7FC" stroke-width="1.5"/><text x="600" y="240" fill="#E74238" font-size="10" font-weight="700">(8,2)擺爛</text>
<!-- OLS line y=7-0.1x: x0 -> y7 (px270-7*12.86=179.98); x9 -> y6.1 (px270-6.1*12.86=191.55) -->
<line x1="398" y1="180" x2="658" y2="191.6" stroke="#E74238" stroke-width="2.5"/>
<text x="519" y="292" text-anchor="middle" fill="#E74238" font-size="11" font-weight="700">y = 7 − 0.1x（翻成負相關！）</text>
</g>
<image href="../assets/acro-ikari.png" x="40" y="314" width="48" height="58"/>
<text x="64" y="330" fill="#E74238" font-family="Helvetica,Arial,sans-serif" font-size="10" font-weight="700" text-anchor="middle"></text>
<text x="150" y="330" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">IKARI：界定關係 · 設離群值門檻（要不要剔除那隻蝦？）</text>
<image href="../assets/acro-5a10.png" x="300" y="314" width="54" height="58"/>
<text x="470" y="330" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">5A10：選損失函數（L2？還是穩健的 L1？）</text>
<image href="../assets/acro-manten.png" x="560" y="314" width="56" height="58"/>
<text x="548" y="352" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10" text-anchor="end">Manten：算斜率截距</text>
</svg>
<figcaption>↑ <strong>左</strong>：三隻認真蝦完美落在 y=2x，結論是「工時越多、產出越多」。<strong>右</strong>：只加一隻「工時長卻擺爛」的離群蝦 (8,2)，最小平方因為用<strong>平方</strong>懲罰殘差，為了討好那個遠點不惜把整條線壓平再壓負——斜率從 +2 翻成 −0.1，結論變成「工時越多、產出越少」。<strong>三隻認真蝦的資料一個數字都沒改</strong>，翻轉純粹來自損失函數對離群值的過度敏感。<span class="en">Left: three diligent crayfish sit exactly on y=2x — "more hours, more output". Right: add one "long hours but slacking" outlier (8,2), and because least squares punishes residuals by their square, it flattens then tilts the whole line negative just to appease that far point — slope flips from +2 to −0.1, now reading "more hours, less output". None of the three diligent crayfish's numbers changed; the flip comes purely from the loss's over-sensitivity to the outlier.</span></figcaption>
</figure>

*表 Table — 最小平方斜率逐步算（四點：(2,4)(4,8)(6,12)(8,2)）：*

| 統計量 | 值 |
|---|:--:|
| n | 4 |
| Σx | 2+4+6+8 = 20 |
| Σy | 4+8+12+2 = 26 |
| Σx² | 4+16+36+64 = 120 |
| Σxy | 8+32+72+16 = 128 |
| 斜率 b = (nΣxy − ΣxΣy) / (nΣx² − (Σx)²) | (4·128 − 20·26)/(4·120 − 20²) = (512−520)/(480−400) = −8/80 = **−0.1** |
| 截距 a = (Σy − bΣx)/n | (26 − (−0.1)(20))/4 = 28/4 = **7** |

> **這個翻轉能教你三件事**：①**別把回歸係數的符號當成因果真相**——它只是你選的損失函數對這批（可能含雜訊的）資料的妥協結果。②**先畫散佈圖、先找離群值**，那隻 (8,2) 蝦若是打卡沒上工、或資料登錄錯，該被 IKARI 的門檻擋下，而不是讓它綁架結論。③**選穩健損失能自保**：改用絕對誤差（L1）或 Huber，那條線會幾乎無視單一擺爛點，斜率仍停在 +2 附近，因為它不再對「一個大殘差」加倍恐慌。回歸的決策權從頭到尾在你手上——問題永遠是「我願意被哪種錯誤懲罰」。

::: en
**Worked example — one slacking crayfish flips the slope from +2 to −0.1.** Each crayfish is (daily work hours x, crayfish-crackers output y). Three diligent ones — 5A10 (2,4), Manten (4,8), IKARI (6,12) — sit exactly on y = 2x: each extra hour adds 2 crackers, a clean **+2** positive correlation. Now add a fourth, "long hours but slacking", at (8,2). With least squares: n=4, Σx=20, Σy=26, Σx²=120, Σxy=128, so slope b = (4·128 − 20·26)/(4·120 − 400) = −8/80 = **−0.1**, intercept a = (26 + 2)/4 = **7**. The line becomes y = 7 − 0.1x — "more hours, less output". **Three lessons:** (1) don't read a regression coefficient's sign as causal truth — it's just your chosen loss compromising over (possibly noisy) data; (2) plot and screen for outliers first — if (8,2) is a mis-logged or no-show point, IKARI's threshold should catch it rather than let it hijack the conclusion; (3) a robust loss protects you — switch to absolute error (L1) or Huber and the line nearly ignores the single slacker, keeping the slope around +2, because it no longer panics quadratically over one big residual. The decision is always yours: which error are you willing to be punished for?
:::

::: src
出處 Source：worked example（四隻蝦的 (x,y) 與全部最小平方統計量）為作者自建、每個數字可由上表逐步驗算（斜率 −0.1、截距 7 由正規方程求得）。最小平方正規方程、L1／Huber 的離群值穩健性見 Hastie, Tibshirani & Friedman, *The Elements of Statistical Learning*；課程單元（顏安孜《資料探勘》Regression）為學習引據。Example and all least-squares statistics are author-constructed and verifiable from the table.
:::

---

## 一句話帶走 · One line to take away

**回歸那條線不是資料給的，是你選的損失函數替你選的——最小平方把殘差平方、因此怕離群值，一隻擺爛的蝦就能把斜率從 +2 翻成 −0.1；所以回歸真正的決策不是跑哪個套件，而是「你願意被哪一種錯誤懲罰」。**

::: en
**The regression line isn't given by the data; it's chosen for you by the loss function you pick — least squares squares the residuals and so fears outliers, and one slacking crayfish can flip the slope from +2 to −0.1; so the real decision in regression isn't which library to run, but which kind of error you are willing to be punished for.**
:::
