---
id: "139"
slug: dm-neural-network
tag: 資料探勘
title: "資料探勘・神經網路——一個神經元只能切一條直線，堆疊讓它折出任意邊界，代價是你看不懂它在想什麼"
title_en: "Data Mining · Neural Networks — One Neuron Cuts a Single Line; Stacking Folds Any Boundary, at the Cost of Understanding What It Thinks"
title_short: 資料探勘・神經網路
summary: 我的統整觀點：一個神經元其實就是一個 [[dm-logistic-regression]]——加權和再過一個激活函數，它能做的就只有「切一條直線」。真正讓神經網路變強的不是神經元本身，而是兩件事疊在一起：**把神經元堆成多層**，加上**非線性激活（如 ReLU）**。少了非線性，再多層疊起來數學上仍只等於一條直線；有了它，每一層都能把前一層的空間「折一摺」，多摺幾次就能圍出任意形狀的決策邊界。我會用最經典、也最能一刀見血的例子示範：XOR（「恰好一種成立」）——單一直線／單一邏輯迴歸**永遠切不開**，但只要兩個 ReLU 隱藏神經元就能解，而且四種輸入的前向傳播可以逐格手算驗證。但這份表達力有代價：**每多一層，決策邊界越自由，你就越看不懂它『為什麼』這樣判**——這正是可信 AI 要補的洞。
summary_en: "My unifying view: one neuron is just a [[dm-logistic-regression]] — a weighted sum through an activation — and all it can do is cut a single straight line. What makes a neural network powerful isn't the neuron itself but two things stacked together: **piling neurons into layers**, plus a **nonlinear activation (e.g. ReLU)**. Without the nonlinearity, any number of layers still collapses mathematically to one straight line; with it, each layer can 'fold' the previous layer's space once, and a few folds can enclose any-shaped decision boundary. I show the most classic, most cutting example: XOR ('exactly one holds') — a single line / single logistic regression can **never** separate it, yet just two ReLU hidden neurons solve it, and the forward pass over all four inputs is hand-verifiable cell by cell. But this expressive power has a price: **each extra layer frees the boundary further and makes it harder to see *why* it decided that way** — exactly the gap trustworthy AI must fill."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 680 340" width="100%" role="img" aria-label="左：XOR 的四個點，好吃(綠)在對角、難吃(紅)在另一對角，任何一條直線都切不開——單一邏輯迴歸辦不到。右：兩個輸入接兩個 ReLU 隱藏神經元再接輸出，非線性激活讓空間可以折疊，就能圍出 XOR 的邊界。重點：堆層+非線性=能折任意邊界。">
<rect x="0" y="0" width="680" height="340" rx="16" fill="#0F1535"/>
<text x="340" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">一條線切不開的，堆層＋非線性可以折開</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- left: XOR not linearly separable -->
<rect x="22" y="48" width="300" height="270" rx="10" fill="#2A1618" stroke="#E74238" stroke-width="2"/>
<text x="172" y="72" text-anchor="middle" fill="#E74238" font-size="13" font-weight="700">單一直線：切不開 XOR ✗</text>
<line x1="80" y1="280" x2="290" y2="280" stroke="#8892b0" stroke-width="1.5"/>
<line x1="80" y1="280" x2="80" y2="100" stroke="#8892b0" stroke-width="1.5"/>
<text x="70" y="294" fill="#8892b0" font-size="10">加鹽→</text>
<text x="54" y="104" fill="#8892b0" font-size="10">加糖↑</text>
<!-- points: (0,0)bad red bottomleft, (0,1)good green topleft, (1,0)good bottomright, (1,1)bad topright -->
<circle cx="110" cy="250" r="9" fill="#E74238"/><text x="110" y="272" text-anchor="middle" fill="#C8D0E8" font-size="9">(0,0)難</text>
<circle cx="110" cy="140" r="9" fill="#34C759"/><text x="110" y="128" text-anchor="middle" fill="#C8D0E8" font-size="9">(0,1)好</text>
<circle cx="250" cy="250" r="9" fill="#34C759"/><text x="250" y="272" text-anchor="middle" fill="#C8D0E8" font-size="9">(1,0)好</text>
<circle cx="250" cy="140" r="9" fill="#E74238"/><text x="250" y="128" text-anchor="middle" fill="#C8D0E8" font-size="9">(1,1)難</text>
<!-- a failed straight line -->
<line x1="90" y1="110" x2="285" y2="275" stroke="#F2C14E" stroke-width="2" stroke-dasharray="6 4"/>
<text x="175" y="210" fill="#F2C14E" font-size="10">任何直線都會</text>
<text x="175" y="226" fill="#F2C14E" font-size="10">同時圈到好與難</text>
<!-- right: 2-layer net -->
<rect x="346" y="48" width="312" height="270" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="502" y="72" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">兩層＋ReLU：折得開 ✓</text>
<!-- inputs -->
<circle cx="390" cy="130" r="18" fill="#122A44" stroke="#1E88E5" stroke-width="2"/><text x="390" y="135" text-anchor="middle" fill="#1E88E5" font-size="11">x₁</text>
<circle cx="390" cy="230" r="18" fill="#122A44" stroke="#1E88E5" stroke-width="2"/><text x="390" y="235" text-anchor="middle" fill="#1E88E5" font-size="11">x₂</text>
<!-- hidden -->
<circle cx="505" cy="130" r="20" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/><text x="505" y="128" text-anchor="middle" fill="#F2C14E" font-size="10">ReLU</text><text x="505" y="142" text-anchor="middle" fill="#F2C14E" font-size="9">a</text>
<circle cx="505" cy="230" r="20" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/><text x="505" y="228" text-anchor="middle" fill="#F2C14E" font-size="10">ReLU</text><text x="505" y="242" text-anchor="middle" fill="#F2C14E" font-size="9">b</text>
<!-- output -->
<circle cx="620" cy="180" r="20" fill="#16351F" stroke="#34C759" stroke-width="2"/><text x="620" y="184" text-anchor="middle" fill="#34C759" font-size="10">y</text>
<g stroke="#8892b0" stroke-width="1.5">
<line x1="408" y1="130" x2="485" y2="130"/><line x1="408" y1="130" x2="485" y2="225"/>
<line x1="408" y1="230" x2="485" y2="135"/><line x1="408" y1="230" x2="485" y2="230"/>
<line x1="525" y1="130" x2="602" y2="172"/><line x1="525" y1="230" x2="602" y2="188"/>
</g>
<text x="502" y="300" text-anchor="middle" fill="#C8D0E8" font-size="10">隱藏層的非線性＝把空間「折一摺」</text>
</g>
</svg>
<figcaption>左：蝦餅「恰好加鹽或加糖一種」才好吃＝ XOR，好吃（綠）落在對角、難吃（紅）落在另一對角——<strong>任何一條直線都無法把綠紅分乾淨</strong>，所以單一邏輯迴歸（一條線）必敗。右：把輸入接到兩個帶 <strong>ReLU</strong> 的隱藏神經元、再接到輸出，非線性激活讓每層能把空間「折一摺」，兩摺就能圍出 XOR 的邊界。關鍵不是神經元多神，而是**堆層＋非線性**這個組合。<span class="en">Left: a crayfish-cracker tastes good only with "exactly salt or sugar" = XOR; good (green) sits on one diagonal, bad (red) on the other — no single straight line can separate green from red, so a single logistic regression (one line) must fail. Right: feed the inputs into two ReLU hidden neurons and then the output; the nonlinear activation lets each layer "fold" the space once, and two folds enclose the XOR boundary. The key isn't a magic neuron but the combination of stacking layers plus nonlinearity.</span></figcaption>
</figure>

**神經網路在做什麼（一行定義）**：把許多「小邏輯迴歸」（神經元）接成層，每個神經元算 `加權和 → 激活函數`，前一層的輸出餵給下一層。兩個不可或缺的零件——

| 零件 | 做什麼 | 少了它會怎樣 |
|---|---|---|
| 堆層 layers | 讓輸出能組合前面算出的特徵 | 只有一層＝只能切一條線 |
| 非線性激活（ReLU 等） | 每層都能「折一摺」空間 | 全線性 → 多層疊起來數學上仍只是一條線（白堆） |

> 我的統整：很多介紹把神經網路講得很神祕（「模仿大腦」），反而蓋掉了最乾淨的事實——**一個神經元就是一個 [[dm-logistic-regression]]**（加權和＋激活），它一樣只能切一條線。真正的魔法來自兩個樸素零件疊加：堆層讓後面的神經元能「用前面算好的特徵再組合」，非線性讓這些組合不會塌回一條直線。這跟我在邏輯迴歸（[[dm-logistic-regression]]）說的「它只是為決策而生的回歸」是同一個積木往上蓋。訓練則仍是 [[dm-gradient-descent]]——只是梯度要一層一層倒推回去（反向傳播）。但表達力是有代價的：線能折成任意形狀的同時，「它到底學到什麼規則」也變得越來越難講清楚。

::: en
**What a neural network does (one line):** wire many "small logistic regressions" (neurons) into layers; each neuron computes `weighted sum → activation`, and one layer's outputs feed the next. Two indispensable parts: stacking layers (lets later neurons combine features computed earlier — one layer alone can only cut one line) and a nonlinear activation like ReLU (lets each layer "fold" the space — without it, any stack of linear layers still collapses mathematically to a single line, so stacking is wasted). My unifying point: introductions mystify neural nets ("models the brain") and bury the cleanest fact — **a neuron is a [[dm-logistic-regression]]** (weighted sum + activation) and likewise cuts only one line. The magic comes from two plain parts stacked: layers let later neurons recombine earlier features, and nonlinearity keeps those combinations from collapsing back to a line. Same building block as logistic regression ("regression built for decisions") stacked upward. Training is still [[dm-gradient-descent]] — only the gradient is pushed back layer by layer (backpropagation). But expressive power has a price: as the line folds into any shape, "what rule did it actually learn" becomes ever harder to state.
:::

::: src
出處 Source：顏安孜，NYCU《資料探勘》神經網路（Neural Networks）單元（課程影片／講義，作為學習引據）。感知機、多層網路、非線性激活與 XOR 不可線性分割的經典結果見 Goodfellow, Bengio & Courville, *Deep Learning*（第 6 章）；XOR 與感知機侷限的歷史見 Minsky & Papert, *Perceptrons* (1969)。「神經元＝邏輯迴歸；堆層＋非線性＝能折任意邊界、代價是可解釋性」為作者的論述軸與統整。Course material cited as reference only; the framing is the author's.
:::

---

## 為什麼重要 · Why it matters

**實際演練——XOR：一條線永遠切不開，兩個 ReLU 神經元一刀解決**。蝦餅「恰好加鹽**或**加糖其中一種」才好吃：都不加＝沒味道、都加＝死鹹甜膩。`x₁=加鹽(0/1)`、`x₂=加糖(0/1)`，好吃 y：

*表 Table — XOR 真值（這就是單線切不開的那組）：*

| x₁ 加鹽 | x₂ 加糖 | 好吃 y |
|:--:|:--:|:--:|
| 0 | 0 | 0（沒味道） |
| 0 | 1 | 1（好吃） |
| 1 | 0 | 1（好吃） |
| 1 | 1 | 0（死鹹甜膩） |

用一個兩層小網路：兩個隱藏神經元 `a = ReLU(x₁+x₂)`、`b = ReLU(x₁+x₂−1)`，輸出 `y = a − 2b`（ReLU(z)=max(0,z)）。逐格手算前向傳播：

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 330" width="100%" role="img" aria-label="XOR 前向傳播四列全對：a=ReLU(x1+x2)、b=ReLU(x1+x2-1)、y=a-2b。(0,0)→a0 b0 y0；(0,1)→a1 b0 y1；(1,0)→a1 b0 y1；(1,1)→a2 b1 y0。四列輸出 0/1/1/0 完全等於 XOR，證明兩個 ReLU 神經元解開單線切不開的問題。三劍客:IKARI定ReLU門檻與結構、5A10決定幾層幾神經元、Manten算加權和與前向傳播。">
<rect x="0" y="0" width="700" height="330" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">前向傳播四列：輸出 0/1/1/0 ＝ XOR ✓</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="12">
<!-- table grid -->
<rect x="40" y="48" width="620" height="210" rx="8" fill="#122A44" stroke="#8892b0" stroke-width="1.5"/>
<line x1="40" y1="88" x2="660" y2="88" stroke="#8892b0" stroke-width="1"/>
<line x1="160" y1="48" x2="160" y2="258" stroke="#8892b0" stroke-width="1"/>
<line x1="300" y1="48" x2="300" y2="258" stroke="#8892b0" stroke-width="1"/>
<line x1="470" y1="48" x2="470" y2="258" stroke="#8892b0" stroke-width="1"/>
<line x1="565" y1="48" x2="565" y2="258" stroke="#8892b0" stroke-width="1"/>
<text x="100" y="74" text-anchor="middle" fill="#C8D0E8" font-size="12" font-weight="700">(x₁,x₂)</text>
<text x="230" y="74" text-anchor="middle" fill="#F2C14E" font-size="12" font-weight="700">a=ReLU(x₁+x₂)</text>
<text x="385" y="74" text-anchor="middle" fill="#F2C14E" font-size="12" font-weight="700">b=ReLU(x₁+x₂−1)</text>
<text x="517" y="74" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">y=a−2b</text>
<text x="612" y="74" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">XOR?</text>
<!-- rows -->
<text x="100" y="116" text-anchor="middle" fill="#F5F7FC">(0,0)</text><text x="230" y="116" text-anchor="middle" fill="#F5F7FC">ReLU(0)=0</text><text x="385" y="116" text-anchor="middle" fill="#F5F7FC">ReLU(−1)=0</text><text x="517" y="116" text-anchor="middle" fill="#34C759">0−0=0</text><text x="612" y="116" text-anchor="middle" fill="#34C759">✓ 0</text>
<text x="100" y="156" text-anchor="middle" fill="#F5F7FC">(0,1)</text><text x="230" y="156" text-anchor="middle" fill="#F5F7FC">ReLU(1)=1</text><text x="385" y="156" text-anchor="middle" fill="#F5F7FC">ReLU(0)=0</text><text x="517" y="156" text-anchor="middle" fill="#34C759">1−0=1</text><text x="612" y="156" text-anchor="middle" fill="#34C759">✓ 1</text>
<text x="100" y="196" text-anchor="middle" fill="#F5F7FC">(1,0)</text><text x="230" y="196" text-anchor="middle" fill="#F5F7FC">ReLU(1)=1</text><text x="385" y="196" text-anchor="middle" fill="#F5F7FC">ReLU(0)=0</text><text x="517" y="196" text-anchor="middle" fill="#34C759">1−0=1</text><text x="612" y="196" text-anchor="middle" fill="#34C759">✓ 1</text>
<text x="100" y="236" text-anchor="middle" fill="#F5F7FC">(1,1)</text><text x="230" y="236" text-anchor="middle" fill="#F5F7FC">ReLU(2)=2</text><text x="385" y="236" text-anchor="middle" fill="#F5F7FC">ReLU(1)=1</text><text x="517" y="236" text-anchor="middle" fill="#34C759">2−2=0</text><text x="612" y="236" text-anchor="middle" fill="#34C759">✓ 0</text>
</g>
<image href="../assets/acro-ikari.png" x="30" y="278" width="44" height="46"/>
<text x="150" y="300" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">IKARI：定 ReLU 門檻 · 設網路結構</text>
<image href="../assets/acro-5a10.png" x="300" y="278" width="48" height="46"/>
<text x="470" y="300" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">5A10：決定幾層幾神經元（表達力↔可解釋）</text>
<image href="../assets/acro-manten.png" x="640" y="278" width="50" height="46"/>
<text x="628" y="320" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10" text-anchor="end">Manten：算加權和、前向傳播</text>
</svg>
<figcaption>↑ 四種「加鹽／加糖」組合跑過兩個 ReLU 隱藏神經元：<strong>a 偵測「至少加了一種」</strong>（x₁+x₂≥1 就亮）、<strong>b 偵測「兩種都加了」</strong>（x₁+x₂≥2 才亮），輸出 `y = a − 2b` 等於「有加東西，但別兩種都加」。四列算出來是 <strong>0 / 1 / 1 / 0——完全就是 XOR</strong>。單一直線辦不到的事，兩個神經元加一個非線性就折出來了。每個數字都能用 ReLU(z)=max(0,z) 自己驗。<span class="en">The four salt/sugar combos run through two ReLU hidden neurons: a detects "at least one added" (lights up when x₁+x₂≥1), b detects "both added" (lights only when x₁+x₂≥2), and the output y = a − 2b means "something was added, but not both". The four rows compute to 0 / 1 / 1 / 0 — exactly XOR. What a single line cannot do, two neurons plus one nonlinearity fold out. Every number is checkable with ReLU(z)=max(0,z).</span></figcaption>
</figure>

> **這個 XOR 能教你三件事**：①**深度買的是「組合特徵」的能力**——a、b 兩個隱藏神經元各自學到一個有意義的中間概念（「有沒有加」「是不是都加」），輸出層再組合它們。單層沒有這種中間層，所以只能切線。②**非線性是命脈**——若把 ReLU 拿掉（純線性），`y` 無論幾層都還是 x₁、x₂ 的線性組合，照樣切不開 XOR；是 ReLU 的「折角」造出非線性邊界。③**表達力的代價是可解釋性**——這個兩神經元的例子我們還讀得懂 a、b 在幹嘛，但真實網路有千萬個神經元、幾十層，中間學到的「概念」沒有人類標籤、無法逐一解讀。這就是為什麼「它答對了」不等於「我們知道它為什麼對」——也是可信 AI（忠實度、可解釋性）要補的洞。回歸選地形、梯度下降賭步長、邏輯迴歸畫門檻、神經網路則用深度換表達力，同時把「看得懂」這件事一點一點交了出去。

::: en
**Three lessons from this XOR:** (1) depth buys the ability to *compose features* — the two hidden neurons a, b each learn a meaningful intermediate concept ("anything added?", "both added?"), and the output layer recombines them; a single layer has no such intermediate layer, so it can only cut lines. (2) Nonlinearity is the lifeline — remove ReLU (pure linear) and `y`, no matter how many layers, is still a linear combination of x₁, x₂ and still can't separate XOR; it's ReLU's "kink" that builds a nonlinear boundary. (3) The price of expressive power is interpretability — in this two-neuron toy we can still read what a, b do, but real networks have millions of neurons and dozens of layers whose learned "concepts" carry no human labels and can't be read off one by one. That's why "it got it right" ≠ "we know why it's right" — the very gap trustworthy AI (faithfulness, interpretability) must fill. Regression picks the terrain, gradient descent bets the step, logistic regression draws the threshold, and neural networks trade depth for expressive power while handing over, bit by bit, our ability to understand them.
:::

::: src
出處 Source：worked example（XOR 真值表、隱藏神經元 a=ReLU(x₁+x₂)／b=ReLU(x₁+x₂−1)／輸出 y=a−2b 的四列前向傳播）為作者自建，每格可用 ReLU(z)=max(0,z) 逐一驗算，輸出 0/1/1/0 等於 XOR。XOR 不可線性分割、多層＋非線性的表達力見 Goodfellow, Bengio & Courville, *Deep Learning*、Minsky & Papert, *Perceptrons*；課程單元（顏安孜《資料探勘》Neural Networks）為學習引據。Example and the four-row forward pass are author-constructed and verifiable.
:::

---

## 一句話帶走 · One line to take away

**一個神經元就是一個邏輯迴歸、只能切一條線；把神經元堆成多層再加上非線性激活（ReLU），才能折出任意邊界——連單線永遠切不開的 XOR，兩個 ReLU 神經元（0/1/1/0 可手算）就解開了；但每多一層，決策邊界越自由，你也越看不懂它為什麼這樣判——這正是可信 AI 要補的洞。**

::: en
**One neuron is a logistic regression and cuts only one line; stacking neurons into layers plus a nonlinear activation (ReLU) is what folds out any boundary — even XOR, which a single line can never separate, is solved by two ReLU neurons (0/1/1/0, hand-checkable); but each extra layer frees the boundary further and leaves you less able to see why it decided that way — the very gap trustworthy AI must fill.**
:::
