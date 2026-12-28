---
id: "138"
slug: dm-logistic-regression
tag: 資料探勘
title: "資料探勘・邏輯迴歸——它算的是機率，真正做決定的是你設的那條門檻"
title_en: "Data Mining · Logistic Regression — It Computes a Probability; the Real Decision Is the Threshold You Set"
title_short: 資料探勘・邏輯迴歸
summary: 我的統整觀點：邏輯迴歸的名字裡有「迴歸」，但它其實是在做分類——而最容易被略過的一點是，它**本身不給你「是／不是」的答案，它只給你一個機率**。線性分數 `z = w·x + b` 可以是任何實數，sigmoid 把它溫柔地擠進 0～1 當作「屬於正類的機率」；但要不要把這隻蝦判成「會偷吃」，取決於你在機率軸上畫的那條**決策門檻**。模型吐 0.82，是「偷吃」還是「沒偷吃」？門檻 0.5 說是、門檻 0.9 說不是——同一個機率、同一隻蝦，結論相反。所以邏輯迴歸真正做決定的地方不在 sigmoid，而在門檻；而門檻該放哪，是一個成本問題：**漏掉一個偷吃的蝦比較糟，還是冤枉一個清白的蝦比較糟？** 我會用三隻蝦、可手算的 sigmoid 值示範同一組機率如何因門檻而給出不同判決。
summary_en: "My unifying view: logistic regression has 'regression' in its name but it does classification — and the most-skipped point is that it **doesn't hand you a yes/no answer by itself; it only gives a probability**. The linear score `z = w·x + b` can be any real number; the sigmoid gently squashes it into 0–1 as 'probability of the positive class'; but whether to call this crayfish 'a sneak-eater' depends on the **decision threshold** you draw on the probability axis. The model says 0.82 — sneak-eater or not? Threshold 0.5 says yes, threshold 0.9 says no — same probability, same crayfish, opposite verdicts. So the real decision in logistic regression lives not in the sigmoid but in the threshold; and where the threshold goes is a cost question: **is it worse to miss a sneak-eater, or to wrongly accuse an innocent one?** I show with three crayfish and hand-computable sigmoid values how one set of probabilities yields different verdicts as the threshold moves."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 680 330" width="100%" role="img" aria-label="邏輯迴歸三步：線性分數 z=wx+b(任意實數) → sigmoid 擠進 0~1 當機率 → 門檻把機率切成是/不是。真正做決定的是門檻那一步，不是 sigmoid。">
<rect x="0" y="0" width="680" height="330" rx="16" fill="#0F1535"/>
<text x="340" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="17" font-weight="700">邏輯迴歸：分數 → 機率 → 決策</text>
<g font-family="Helvetica,Arial,sans-serif">
<rect x="20" y="56" width="150" height="80" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="95" y="84" text-anchor="middle" fill="#1E88E5" font-size="13" font-weight="700">① 線性分數 z</text>
<text x="95" y="106" text-anchor="middle" fill="#F5F7FC" font-size="11">z = w·x + b</text>
<text x="95" y="124" text-anchor="middle" fill="#C8D0E8" font-size="10">任意實數 −∞~+∞</text>
<rect x="194" y="56" width="166" height="80" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="277" y="84" text-anchor="middle" fill="#1E88E5" font-size="13" font-weight="700">② sigmoid 擠壓</text>
<text x="277" y="106" text-anchor="middle" fill="#F5F7FC" font-size="11">σ(z)=1/(1+e⁻ᶻ)</text>
<text x="277" y="124" text-anchor="middle" fill="#C8D0E8" font-size="10">變成 0~1 的機率</text>
<rect x="384" y="56" width="276" height="80" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="3"/>
<text x="522" y="84" text-anchor="middle" fill="#F2C14E" font-size="13" font-weight="700">③ 門檻切成 是／不是</text>
<text x="522" y="106" text-anchor="middle" fill="#F5F7FC" font-size="11">機率 ≥ 門檻 → 判「是」</text>
<text x="522" y="124" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">← 真正做決定的是這步</text>
<g stroke="#8892b0" stroke-width="3" fill="none"><path d="M170 96 L192 96" marker-end="url(#l1)"/><path d="M360 96 L382 96" marker-end="url(#l1)"/></g>
<defs><marker id="l1" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#8892b0"/></marker></defs>
<!-- sigmoid curve -->
<text x="340" y="166" text-anchor="middle" fill="#C8D0E8" font-size="11">sigmoid 的 S 形：分數越大、機率越接近 1</text>
<line x1="120" y1="300" x2="560" y2="300" stroke="#8892b0" stroke-width="1.5"/>
<line x1="340" y1="186" x2="340" y2="306" stroke="#8892b0" stroke-width="1" stroke-dasharray="3 3"/>
<text x="340" y="320" text-anchor="middle" fill="#8892b0" font-size="10">z=0 → 機率 0.5</text>
<path d="M120 296 C250 294 300 250 340 243 C380 236 430 192 560 190" fill="none" stroke="#34C759" stroke-width="3"/>
<line x1="120" y1="243" x2="560" y2="243" stroke="#E74238" stroke-width="2" stroke-dasharray="6 4"/>
<text x="566" y="247" fill="#E74238" font-size="11" font-weight="700">門檻</text>
<text x="128" y="206" fill="#34C759" font-size="10">機率=1</text>
<text x="128" y="300" fill="#34C759" font-size="10">機率=0</text>
</g>
</svg>
<figcaption>邏輯迴歸把輸入先算成一個線性分數 `z`（任意實數），用 <strong>sigmoid</strong> 的 S 形曲線擠進 0～1 當「屬於正類的機率」，最後用一條<strong>門檻</strong>把機率切成「是／不是」。注意：sigmoid 只負責把分數變機率，它不做決定；**真正把機率變成判決的是第 ③ 步的門檻**——而那條線放哪，是你的選擇，不是模型算出來的。<span class="en">Logistic regression first turns the input into a linear score `z` (any real number), uses the sigmoid's S-curve to squash it into 0–1 as "probability of the positive class", and finally cuts the probability into yes/no with a threshold. Note: the sigmoid only turns a score into a probability — it makes no decision; the thing that turns probability into a verdict is step ③, the threshold — and where that line sits is your choice, not something the model computes.</span></figcaption>
</figure>

**邏輯迴歸在做什麼（一行定義）**：它是「為了做決策而生的回歸」。[[dm-regression]] 的線性迴歸吐連續數值（可以是 −5、也可以是 3000），但分類要的是「是／不是」。邏輯迴歸補上兩個零件把連續分數接到決策上——

| 零件 | 做什麼 | 關鍵性質 |
|---|---|---|
| sigmoid σ(z)=1/(1+e⁻ᶻ) | 把任意分數壓進 0～1 | z=0→0.5；z 越大越接近 1；單調、可微（能用 [[dm-gradient-descent]] 訓練） |
| 決策門檻 threshold | 把機率切成是／不是 | 預設 0.5，但該放哪由「哪種錯比較貴」決定 |

> 我的統整：課本常把重點放在 sigmoid 的公式、或「為什麼不能直接拿線性迴歸做分類」。我想把聚光燈移到最後那條**門檻**——因為那才是真正做決定、也最常被當成理所當然（反正 0.5 嘛）的地方。模型給你的是機率（它誠實地說「我有 82% 把握」），把機率變成行動（抓這隻蝦／放這隻蝦）的是門檻，而門檻藏著一個價值判斷：**false positive（冤枉清白蝦）和 false negative（放走偷吃蝦）哪個代價大**。這跟 [[dm-regression]]「線是損失替你選的」、[[dm-gradient-descent]]「學習率才是你賭的那一步」同一條脊椎：**模型給的是材料，做決定的旋鈕握在你手上**。

::: en
**What logistic regression does (one line):** it's "regression built to make decisions". Linear regression ([[dm-regression]]) outputs a continuous number (could be −5 or 3000), but classification wants yes/no. Logistic regression adds two parts to bridge score to decision: the sigmoid σ(z)=1/(1+e⁻ᶻ) squashes any score into 0–1 (z=0→0.5, larger z → closer to 1; monotone and differentiable, so it trains with [[dm-gradient-descent]]); and the decision threshold cuts the probability into yes/no (default 0.5, but where it goes depends on which error is costlier). My unifying point: textbooks spotlight the sigmoid formula or "why not just use linear regression for classification". I move the spotlight to the threshold — that's where the decision actually happens and where people most take it for granted ("0.5, obviously"). The model gives you a probability (honestly: "I'm 82% sure"); the threshold turns probability into action (catch this crayfish / let it go), and it hides a value judgement: which is costlier, a false positive (accusing an innocent crayfish) or a false negative (letting a sneak-eater go). Same spine as "the loss draws the line" ([[dm-regression]]) and "the learning rate is the bet" ([[dm-gradient-descent]]): the model supplies the material; the deciding knob is in your hands.
:::

::: src
出處 Source：顏安孜，NYCU《資料探勘》邏輯迴歸（Logistic Regression）／分類單元（課程影片／講義，作為學習引據）。sigmoid、對數機率（logit）、交叉熵損失與決策門檻的教科書處理見 Hastie, Tibshirani & Friedman, *The Elements of Statistical Learning*（第 4 章）、Bishop, *Pattern Recognition and Machine Learning*；門檻與 precision/recall 取捨見 Tan, Steinbach & Kumar, *Introduction to Data Mining*。「它算的是機率、做決定的是門檻」為作者的論述軸與統整。Course material cited as reference only; the "it computes a probability, the threshold decides" framing is the author's.
:::

---

## 為什麼重要 · Why it matters

**實際演練——同一組機率，門檻一移、判決就翻**。蝦家族想從「飢餓度 x」預測一隻蝦會不會「偷吃海草」。訓練好的模型是 `z = 1.5x − 3`，機率 `p = σ(z) = 1/(1+e⁻ᶻ)`。看三隻蝦（sigmoid 值可手算驗證）：

*表 Table — 三隻蝦的分數與機率：*

| 蝦 | 飢餓度 x | 分數 z = 1.5x−3 | 機率 p = σ(z) |
|---|:--:|:--:|:--:|
| 清醒蝦 | 1 | −1.5 | 1/(1+e¹·⁵) = 1/5.48 = **0.18** |
| 猶豫蝦 | 2 | 0 | 1/(1+1) = **0.50** |
| 飢餓蝦 | 3 | 1.5 | 1/(1+e⁻¹·⁵) = 1/1.22 = **0.82** |

問題：**哪幾隻判成「會偷吃」？** 機率不變，但答案隨你設的門檻整組改變。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 360" width="100%" role="img" aria-label="三隻蝦的機率固定在 0.18、0.50、0.82，門檻線上下移動改變判決：門檻0.5時飢餓蝦(0.82)和猶豫蝦(0.50)判會偷吃、抓2隻；門檻0.9時連飢餓蝦都放過、抓0隻(精準但漏抓);門檻0.15時三隻全抓(抓好抓滿但冤枉)。同一組機率、門檻決定一切。三劍客:IKARI約束sigmoid與守門檻、5A10決定門檻放哪(哪種錯貴)、Manten算z與sigmoid。">
<rect x="0" y="0" width="700" height="360" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">同一組機率，三條門檻，三種判決</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="11">
<!-- probability axis vertical, 3 crayfish dots -->
<text x="60" y="54" fill="#C8D0E8" font-size="11">機率↑</text>
<line x1="70" y1="60" x2="70" y2="300" stroke="#8892b0" stroke-width="1.5"/>
<text x="46" y="66" fill="#8892b0" font-size="10">1.0</text>
<text x="46" y="184" fill="#8892b0" font-size="10">0.5</text>
<text x="46" y="302" fill="#8892b0" font-size="10">0.0</text>
<!-- map prob 0..1 -> y 300..60 (240 span). p=0.82->y=103.2; 0.5->y=180; 0.18->y=256.8 -->
<circle cx="140" cy="103" r="8" fill="#E74238"/><text x="156" y="107" fill="#F5F7FC">飢餓蝦 p=0.82</text>
<circle cx="140" cy="180" r="8" fill="#F2C14E"/><text x="156" y="184" fill="#F5F7FC">猶豫蝦 p=0.50</text>
<circle cx="140" cy="257" r="8" fill="#34C759"/><text x="156" y="261" fill="#F5F7FC">清醒蝦 p=0.18</text>
<!-- thresholds -->
<line x1="80" y1="84" x2="340" y2="84" stroke="#1E88E5" stroke-width="2" stroke-dasharray="6 4"/>
<text x="346" y="88" fill="#1E88E5" font-size="10" font-weight="700">門檻0.9</text>
<line x1="80" y1="180" x2="340" y2="180" stroke="#F2C14E" stroke-width="2" stroke-dasharray="6 4"/>
<text x="346" y="176" fill="#F2C14E" font-size="10" font-weight="700">門檻0.5（預設）</text>
<line x1="80" y1="264" x2="340" y2="264" stroke="#34C759" stroke-width="2" stroke-dasharray="6 4"/>
<text x="346" y="276" fill="#34C759" font-size="10" font-weight="700">門檻0.15</text>
<!-- verdict table right -->
<rect x="430" y="70" width="250" height="220" rx="10" fill="#122A44" stroke="#8892b0" stroke-width="1.5"/>
<text x="555" y="94" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">抓到誰（判「會偷吃」）</text>
<text x="445" y="124" fill="#1E88E5" font-size="11" font-weight="700">門檻0.9：</text>
<text x="620" y="124" fill="#C8D0E8" font-size="11" text-anchor="end">0 隻（全放過）</text>
<text x="445" y="152" fill="#1E88E5" font-size="10">→ 超精準但漏抓飢餓蝦</text>
<text x="445" y="186" fill="#F2C14E" font-size="11" font-weight="700">門檻0.5：</text>
<text x="620" y="186" fill="#C8D0E8" font-size="11" text-anchor="end">飢餓蝦 +猶豫蝦</text>
<text x="445" y="214" fill="#F2C14E" font-size="10">→ 平衡（猶豫蝦剛好壓線）</text>
<text x="445" y="248" fill="#34C759" font-size="11" font-weight="700">門檻0.15：</text>
<text x="620" y="248" fill="#C8D0E8" font-size="11" text-anchor="end">三隻全抓</text>
<text x="445" y="276" fill="#34C759" font-size="10">→ 不漏抓但冤枉清醒蝦</text>
</g>
<image href="../assets/acro-ikari.png" x="20" y="312" width="46" height="46"/>
<text x="150" y="330" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">IKARI：守門檻 · 定義兩種錯的代價</text>
<image href="../assets/acro-5a10.png" x="300" y="312" width="50" height="46"/>
<text x="465" y="330" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">5A10：決定門檻放哪（哪種錯比較貴）</text>
<image href="../assets/acro-manten.png" x="640" y="312" width="52" height="46"/>
<text x="628" y="352" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10" text-anchor="end">Manten：算 z 與 sigmoid</text>
</svg>
<figcaption>↑ 三隻蝦的機率<strong>固定</strong>在 0.18、0.50、0.82，<strong>唯一變的是門檻那條線</strong>。門檻 <strong>0.9</strong>：一隻都不抓——超精準（抓到的一定是真的），但飢餓蝦（0.82）被放過＝漏抓多（recall 低）。門檻 <strong>0.5</strong>：抓飢餓蝦＋猶豫蝦——平衡。門檻 <strong>0.15</strong>：三隻全抓——一個偷吃的都不放過（recall 高），但連清醒蝦（0.18）也被冤枉＝誤抓多（precision 低）。<strong>同一組機率、同樣三隻蝦，判決完全由門檻決定</strong>；門檻往上＝要證據更硬（精準優先），往下＝寧可錯殺不可放過（召回優先）。<span class="en">The three crayfish's probabilities are fixed at 0.18, 0.50, 0.82; only the threshold line moves. At 0.9: catch nobody — ultra-precise (every catch is real) but the hungry crayfish (0.82) slips through (low recall). At 0.5: catch the hungry + the hesitant — balanced. At 0.15: catch all three — no sneak-eater escapes (high recall) but the sober crayfish (0.18) is wrongly accused (low precision). Same probabilities, same crayfish, the verdict is set entirely by the threshold; raising it demands harder evidence (precision first), lowering it means "better safe than sorry" (recall first).</span></figcaption>
</figure>

> **這個門檻滑動能教你三件事**：①**模型輸出「機率」，不是「答案」**——0.82 是一個校準過的信心，不是「有罪」；把它當答案，就等於偷偷把門檻鎖死在 0.5 還不自知。②**門檻放哪是成本決策，不是技術決策**——癌症篩檢寧可多抓（門檻調低、高 recall，誤報再複檢），垃圾信件過濾寧可少擋（門檻調高、高 precision，別把重要信丟掉）。同一個模型，兩種場景該放不同門檻。③**precision 和 recall 會互換**——門檻往上 precision 升、recall 降；往下反之。沒有「最好的門檻」，只有「最適合這個成本結構的門檻」。回歸選地形、梯度下降賭步長、邏輯迴歸則把最後的價值判斷——「你怕哪種錯」——明明白白交到門檻這條線上。

::: en
**Three lessons from sliding the threshold:** (1) the model outputs a *probability, not an answer* — 0.82 is calibrated confidence, not "guilty"; treating it as the answer silently locks the threshold at 0.5 without you realizing. (2) Where the threshold goes is a *cost decision, not a technical one* — cancer screening would rather over-catch (low threshold, high recall; re-test the false alarms), spam filtering would rather under-block (high threshold, high precision; don't trash an important email). Same model, two settings, different thresholds. (3) Precision and recall *trade off* — raise the threshold and precision rises while recall falls, and vice versa. There is no "best threshold", only "the threshold that fits this cost structure". Regression picks the terrain, gradient descent bets the step, and logistic regression puts the final value judgement — which error you fear — right onto that threshold line.
:::

::: src
出處 Source：worked example（z=1.5x−3、三隻蝦的全部 sigmoid 機率與三種門檻下的判決）為作者自建，機率可由 σ(z)=1/(1+e⁻ᶻ) 逐一驗算（0.18、0.50、0.82）。precision/recall 取捨、門檻與成本見 Hastie, Tibshirani & Friedman, *The Elements of Statistical Learning*、Tan, Steinbach & Kumar, *Introduction to Data Mining*；課程單元（顏安孜《資料探勘》Logistic Regression）為學習引據。Example and all sigmoid values are author-constructed and verifiable.
:::

---

## 一句話帶走 · One line to take away

**邏輯迴歸用 sigmoid 把分數擠成 0～1 的機率，但它只給機率、不給答案——同一組機率（0.18／0.50／0.82），門檻放 0.9 一隻不抓、放 0.15 三隻全抓；所以真正做決定的是你畫的那條門檻，而門檻放哪是個成本問題：你比較怕冤枉清白、還是比較怕放走偷吃。**

::: en
**Logistic regression uses the sigmoid to squash scores into 0–1 probabilities, but it gives you only a probability, not an answer — with the same probabilities (0.18/0.50/0.82), a threshold at 0.9 catches nobody while 0.15 catches all three; so the real decision is the threshold line you draw, and where it goes is a cost question: do you fear accusing the innocent more, or letting the sneak-eater go.**
:::
