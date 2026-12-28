---
id: "137"
slug: dm-gradient-descent
tag: 資料探勘
title: "資料探勘・梯度下降——梯度只告訴你往哪走，走多遠是你用學習率賭的"
title_en: "Data Mining · Gradient Descent — The Gradient Only Says Which Way; How Far You Step Is a Bet You Place With the Learning Rate"
title_short: 資料探勘・梯度下降
summary: 我的統整觀點：梯度下降常被講成「順著坡度滑到谷底」，好像只要有梯度就會自動抵達答案。但梯度其實只給你一個**方向**——真正決定你會不會到谷底、還是一路震盪飛出去的，是另一個你自己設的旋鈕：**學習率（step size）**。梯度像是蒙眼下山時腳底感覺到的坡向，但「這一步要跨多大」完全是你的賭注：跨太小，天黑了還在半山腰；跨太大，一腳跨過山谷、落到對面更高處，然後越震越遠。我會用一個可逐步手算的例子示範同一個損失地形 `(w−3)²`、同一個起點，只換學習率：η=0.1 穩穩收斂到 3、η=1.1 震盪發散（0→6.6→−1.32→8.18…）、η=0.01 龜速爬行。所以梯度下降真正的工程判斷不在「有沒有算梯度」，而在**你敢用多大的學習率去賭這一步**。
summary_en: "My unifying view: gradient descent is usually told as 'slide down the slope to the valley floor', as if having a gradient guarantees arrival. But the gradient only gives you a **direction** — what actually decides whether you reach the valley or oscillate off to infinity is a separate knob you set yourself: the **learning rate (step size)**. The gradient is like the slope you feel underfoot while descending blindfolded, but 'how big a step to take' is entirely your bet: step too small and night falls while you're still halfway down; step too big and you leap over the valley onto a higher point across, then diverge further each time. I show this with a hand-computable example on the same loss landscape `(w−3)²` from the same start, changing only the learning rate: η=0.1 converges steadily to 3, η=1.1 oscillates and diverges (0→6.6→−1.32→8.18…), η=0.01 crawls. So the real engineering judgement in gradient descent isn't 'did you compute the gradient' but **how large a learning rate you dare bet on each step**."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 680 320" width="100%" role="img" aria-label="梯度下降：損失地形是一個碗(拋物線)，梯度給出腳下坡度的方向，但一步跨多遠由學習率 η 決定。w 的更新式 w ← w − η·梯度：方向來自梯度、步長來自 η。">
<rect x="0" y="0" width="680" height="320" rx="16" fill="#0F1535"/>
<text x="340" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="17" font-weight="700">梯度下降：方向來自梯度，步長來自學習率</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- bowl -->
<path d="M70 90 Q340 300 610 90" fill="none" stroke="#1E88E5" stroke-width="3"/>
<text x="340" y="276" text-anchor="middle" fill="#1E88E5" font-size="12">損失地形 loss(w) = 碗狀，谷底 = 最佳參數</text>
<!-- current point on left slope -->
<circle cx="150" cy="183" r="7" fill="#F2C14E"/>
<text x="150" y="168" text-anchor="middle" fill="#F2C14E" font-size="11" font-weight="700">現在的 w</text>
<!-- gradient arrow (direction) -->
<line x1="150" y1="183" x2="250" y2="225" stroke="#34C759" stroke-width="3" marker-end="url(#g1)"/>
<text x="250" y="218" fill="#34C759" font-size="12" font-weight="700">① 梯度：往哪走（下坡方向）</text>
<!-- step size bracket -->
<line x1="150" y1="250" x2="250" y2="250" stroke="#E74238" stroke-width="2" marker-start="url(#g2)" marker-end="url(#g2)"/>
<text x="200" y="268" text-anchor="middle" fill="#E74238" font-size="12" font-weight="700">② 學習率 η：跨多遠（你的賭注）</text>
<defs>
<marker id="g1" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 z" fill="#34C759"/></marker>
<marker id="g2" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><circle cx="4" cy="4" r="3" fill="#E74238"/></marker>
</defs>
<rect x="360" y="150" width="300" height="70" rx="8" fill="#122A44" stroke="#F2C14E" stroke-width="2"/>
<text x="510" y="178" text-anchor="middle" fill="#F2C14E" font-size="15" font-weight="700">w ← w − η · 梯度</text>
<text x="510" y="202" text-anchor="middle" fill="#C8D0E8" font-size="11">梯度管方向，η 管步長——缺 η 根本動不了</text>
</g>
</svg>
<figcaption>把損失想成一個碗，你蒙著眼站在碗壁上想走到谷底（最低損失＝最佳參數）。<strong>梯度</strong>告訴你「腳下哪邊是下坡」——只是方向；<strong>學習率 η</strong>決定你「這一步跨多大」。更新式 `w ← w − η·梯度` 把兩者相乘：方向對、步長錯，照樣到不了谷底。所以 η 不是附屬的超參數，它跟梯度一樣是主角。<span class="en">Picture the loss as a bowl; blindfolded on its wall, you want the valley floor (lowest loss = best parameters). The gradient tells you which way is downhill — direction only; the learning rate η decides how big that step is. The update `w ← w − η·gradient` multiplies the two: right direction with the wrong step size still never reaches the floor. So η isn't a side hyperparameter — it's a protagonist, as much as the gradient.</span></figcaption>
</figure>

**梯度下降在做什麼（一行定義）**：你在 [[dm-regression]] 選了一個損失函數，但大多數模型沒有像最小平方那樣的閉式解可以一步解出。梯度下降就是**反覆地「感覺坡度、往下跨一步」**，慢慢逼近讓損失最小的參數：

| 步驟 | 做什麼 |
|---|---|
| 1. 算梯度 | 在目前參數 w 算損失對 w 的斜率（往上坡的方向） |
| 2. 反方向跨步 | `w ← w − η·梯度`（減號＝往下坡；η＝學習率，步長） |
| 3. 重複 | 直到梯度≈0（到谷底）或達到停止門檻 |

> 我的統整：教科書的主詞常是「梯度」，學習率只當成一個要調的旋鈕被一筆帶過。我想把主詞換成**學習率**——因為梯度幾乎是資料與模型決定的（你沒什麼選擇），真正握在你手上、而且能讓整個訓練成功或崩潰的槓桿，是 η。這跟我在回歸（[[dm-regression]]）說的「那條線是你選的損失替你選的」是連著的下一句：**損失決定了「地形長怎樣」，學習率決定了「你走不走得到谷底」**。方向不是你的自由，步長才是——而大家最常調錯的也正是它。

::: en
**What gradient descent does (one line):** in regression ([[dm-regression]]) you picked a loss function, but most models have no closed-form one-shot solution like least squares. Gradient descent instead **repeatedly "feels the slope and steps downhill"**: (1) compute the gradient (slope of loss w.r.t. w, pointing uphill); (2) step the opposite way, `w ← w − η·gradient` (minus = downhill; η = learning rate = step size); (3) repeat until the gradient ≈ 0 (valley floor) or a stopping threshold. My unifying point: textbooks make "the gradient" the subject and mention the learning rate in passing. I make **the learning rate** the subject — the gradient is mostly fixed by data and model (little choice there), while the lever that's actually in your hands and can make or break training is η. This is the next sentence after regression's "the loss draws the line for you": the loss decides what the terrain looks like, the learning rate decides whether you reach the valley. Direction isn't your freedom; step size is — and it's exactly what people most often get wrong.
:::

::: src
出處 Source：顏安孜，NYCU《資料探勘》梯度下降（Gradient Descent）單元（課程影片／講義，作為學習引據）。梯度下降、學習率與收斂／發散條件的教科書處理見 Goodfellow, Bengio & Courville, *Deep Learning*（第 4、8 章）；凸最佳化中步長與收斂見 Boyd & Vandenberghe, *Convex Optimization*。「梯度只給方向、學習率才是你賭的那一步」為作者的論述軸與統整。Course material cited as reference only; the "the gradient only gives direction, the learning rate is the bet" framing is the author's.
:::

---

## 為什麼重要 · Why it matters

**實際演練——同一座山、同一起點，只換學習率，一個收斂、一個飛出去**。蝦家族要調蝦餅的「鹽量參數 w」，嘗起來越難吃損失越大，損失地形是 `loss(w) = (w − 3)²`（最佳鹽量 w=3，谷底損失 0）。梯度是 `2(w − 3)`，更新式 `w ← w − η·2(w−3)`。三隻蝦都從 `w₀ = 0` 出發：

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 380" width="100%" role="img" aria-label="同一個損失碗(w-3)平方、同一起點w=0，三種學習率的軌跡：η=0.1穩穩收斂到3(0→0.6→1.08→1.46…)；η=1.1震盪發散(0→6.6→-1.32→8.18越飛越遠)；η=0.01龜速爬行(0→0.06→0.12，天黑還在山腰)。學習率是讓訓練成功或崩潰的旋鈕。三劍客：IKARI定地形與收斂門檻、5A10選學習率、Manten算梯度跨步。">
<rect x="0" y="0" width="700" height="380" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">同一座碗、同起點 w=0，只換學習率 η</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="11">
<!-- three mini panels -->
<rect x="20" y="46" width="214" height="248" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="127" y="70" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">η = 0.1：收斂 ✓</text>
<path d="M40 250 Q127 300 214 250" fill="none" stroke="#2E5E3A" stroke-width="2"/>
<text x="127" y="248" text-anchor="middle" fill="#8892b0" font-size="10">谷底 w=3</text>
<text x="40" y="100" fill="#F5F7FC">w: 0 → 0.6 → 1.08</text>
<text x="40" y="120" fill="#F5F7FC">→ 1.46 → … → 3</text>
<text x="40" y="150" fill="#C8D0E8">每步縮小與谷底距離</text>
<text x="40" y="170" fill="#C8D0E8">的 (1−0.2)=0.8 倍</text>
<text x="40" y="200" fill="#34C759" font-weight="700">穩穩滑到谷底</text>
<text x="40" y="220" fill="#C8D0E8">步長剛好</text>
<rect x="243" y="46" width="214" height="248" rx="10" fill="#2A1618" stroke="#E74238" stroke-width="2"/>
<text x="350" y="70" text-anchor="middle" fill="#E74238" font-size="13" font-weight="700">η = 1.1：發散 ✗</text>
<text x="263" y="100" fill="#F5F7FC">w: 0 → 6.6 → −1.32</text>
<text x="263" y="120" fill="#F5F7FC">→ 8.18 → −11.3 → …</text>
<text x="263" y="150" fill="#C8D0E8">每步跨過山谷、落到</text>
<text x="263" y="170" fill="#C8D0E8">對面更高處</text>
<text x="263" y="200" fill="#E74238" font-weight="700">越震越遠、飛出去</text>
<text x="263" y="220" fill="#C8D0E8">步長太大</text>
<!-- oscillation arrows -->
<path d="M300 240 L410 240" stroke="#E74238" stroke-width="1.5" marker-end="url(#o1)"/>
<path d="M410 260 L300 260" stroke="#E74238" stroke-width="1.5" marker-end="url(#o1)"/>
<defs><marker id="o1" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#E74238"/></marker></defs>
<rect x="466" y="46" width="214" height="248" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="573" y="70" text-anchor="middle" fill="#1E88E5" font-size="13" font-weight="700">η = 0.01：龜速 △</text>
<text x="486" y="100" fill="#F5F7FC">w: 0 → 0.06 → 0.12</text>
<text x="486" y="120" fill="#F5F7FC">→ 0.18 → …（好慢）</text>
<text x="486" y="150" fill="#C8D0E8">方向沒錯，但每步</text>
<text x="486" y="170" fill="#C8D0E8">只前進一點點</text>
<text x="486" y="200" fill="#1E88E5" font-weight="700">天黑還在半山腰</text>
<text x="486" y="220" fill="#C8D0E8">步長太小、浪費算力</text>
</g>
<image href="../assets/acro-ikari.png" x="30" y="312" width="46" height="56"/>
<text x="150" y="332" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">IKARI：定損失地形 · 設收斂／發散門檻</text>
<image href="../assets/acro-5a10.png" x="300" y="312" width="52" height="56"/>
<text x="470" y="332" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">5A10：選學習率 η（這一步賭多大）</text>
<image href="../assets/acro-manten.png" x="560" y="312" width="54" height="56"/>
<text x="548" y="356" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10" text-anchor="end">Manten：算梯度、實際跨步</text>
</svg>
<figcaption>↑ 三隻蝦同從 w=0 出發調鹽量，<strong>唯一差別是學習率</strong>。<strong>η=0.1</strong>：每步把「與谷底 3 的距離」乘上 (1−2η)=0.8，穩穩收斂。<strong>η=1.1</strong>：每步距離乘上 (1−2·1.1)=−1.2，符號翻轉又變大——一腳跨過山谷落到對面更高處，0→6.6→−1.32→8.18 越震越遠、直接飛出去。<strong>η=0.01</strong>：方向沒錯，但每步只縮 (1−0.02)=0.98 倍，爬到天黑還在山腰、白燒算力。<span class="en">Three crayfish start at w=0 tuning salt; the only difference is the learning rate. η=0.1: each step multiplies the distance to the valley (3) by (1−2η)=0.8 — steady convergence. η=1.1: each step multiplies it by (1−2·1.1)=−1.2 — sign flips and grows, leaping over the valley onto a higher point across, 0→6.6→−1.32→8.18, diverging. η=0.01: right direction, but each step shrinks the gap only by 0.98×, still mid-slope at nightfall, burning compute.</span></figcaption>
</figure>

*表 Table — η=0.1 逐步手算（可驗算）：*

| 步 | w | 梯度 2(w−3) | 更新 w ← w − 0.1·梯度 |
|:--:|:--:|:--:|:--:|
| 0 | 0 | 2(0−3) = −6 | 0 − 0.1·(−6) = **0.6** |
| 1 | 0.6 | 2(0.6−3) = −4.8 | 0.6 − 0.1·(−4.8) = **1.08** |
| 2 | 1.08 | 2(1.08−3) = −3.84 | 1.08 + 0.384 = **1.464** |
| 3 | 1.464 | 2(1.464−3) = −3.072 | 1.464 + 0.307 = **1.771** |

*表 Table — η=1.1 逐步手算（發散）：*

| 步 | w | 梯度 2(w−3) | 更新 w ← w − 1.1·梯度 |
|:--:|:--:|:--:|:--:|
| 0 | 0 | −6 | 0 − 1.1·(−6) = **6.6** |
| 1 | 6.6 | 2(6.6−3) = 7.2 | 6.6 − 1.1·7.2 = **−1.32** |
| 2 | −1.32 | 2(−1.32−3) = −8.64 | −1.32 + 9.504 = **8.184** |

> **這組對照能教你三件事**：①**有梯度 ≠ 會到谷底**——方向對，步長錯一樣崩。對這個碗，收斂條件是 `0 < η < 1`（因為距離每步乘上 |1−2η|，要 <1）；η≥1 就震盪或發散，這是可以用上面那條「距離乘數」推出來的，不是玄學。②**學習率要跟地形的陡峭度匹配**——地形越陡（二階曲率越大），能用的 η 上限越小；這就是為什麼不同模型／不同資料要重調 η。③**實務會讓 η 隨訓練變小**（learning-rate schedule、Adam 等自適應法）：一開始跨大步快速接近、接近谷底再縮小步伐精修——等於把「賭多大」這件事也自動化。回歸選的是地形，梯度下降賭的是你走下去的每一步。

::: en
**Three lessons from this contrast:** (1) having a gradient ≠ reaching the valley — right direction with the wrong step still collapses. For this bowl the convergence condition is `0 < η < 1` (the distance is multiplied by |1−2η| each step, which must be <1); η≥1 oscillates or diverges — derivable from that "distance multiplier", not mysticism. (2) The learning rate must match the terrain's steepness — the steeper the curvature, the smaller the usable η ceiling; that's why different models/data need η retuned. (3) In practice η shrinks over training (learning-rate schedules, adaptive methods like Adam): big steps early to approach fast, smaller steps near the valley to polish — automating "how big to bet". Regression picks the terrain; gradient descent bets every step you take down it.
:::

::: src
出處 Source：worked example（損失 (w−3)²、三種學習率的全部軌跡與逐步數值）為作者自建，每個 w 值可由更新式 `w ← w − η·2(w−3)` 逐步驗算；收斂條件 0<η<1 由距離乘數 |1−2η|<1 導出。梯度下降收斂／發散、學習率排程見 Goodfellow, Bengio & Courville, *Deep Learning*；課程單元（顏安孜《資料探勘》Gradient Descent）為學習引據。Example, trajectories and the 0<η<1 condition are author-derived and verifiable.
:::

---

## 一句話帶走 · One line to take away

**梯度只告訴你往哪走，走多遠是你用學習率賭的——同一座損失碗、同一起點，η=0.1 穩穩收斂、η=1.1 震盪飛出去、η=0.01 龜速爬行；所以梯度下降真正的工程判斷不是「有沒有算梯度」，而是「你敢用多大的學習率去賭這一步」。**

::: en
**The gradient only tells you which way; how far you step is a bet you place with the learning rate — same loss bowl, same start, η=0.1 converges, η=1.1 oscillates off to infinity, η=0.01 crawls; so the real engineering judgement in gradient descent isn't "did you compute the gradient" but "how large a learning rate you dare bet on each step".**
:::
