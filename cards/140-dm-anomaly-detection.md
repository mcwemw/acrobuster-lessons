---
id: "140"
slug: dm-anomaly-detection
tag: 資料探勘
title: "資料探勘・異常偵測——難的不是抓離群點，是先說清楚『正常長什麼樣』"
title_en: "Data Mining · Anomaly Detection — The Hard Part Isn't Catching Outliers, It's Defining What 'Normal' Looks Like"
title_short: 資料探勘・異常偵測
summary: 我的統整觀點：異常偵測聽起來像「把奇怪的點挑出來」，但它跟分類有個根本差別——**異常幾乎沒有標籤可學**（你很少有一大疊標好的『詐騙』『故障』範例）。所以你做的其實不是分類，而是反過來：**先建一個『正常長什麼樣』的模型，再量每個點離它多遠，超過門檻就算異常**。這讓真正的難點從演算法轉移到兩個你自己要定的東西：「正常」怎麼估、「多遠算異常」門檻放哪。更棘手的是一個常被忽略的陷阱——**異常會污染你對正常的估計**：如果你把離群點也丟進去算平均和標準差，它會自己把標準差撐大、再用這把被它灌水的尺來量自己，結果反而顯得不異常（masking 遮蔽效應）。我會用一組蝦吃海草的數字示範：同一個離群點 25，連它一起估正常時 z 分數只有 2.23（門檻 3 抓不到），改用穩健方式估正常時 z 衝到 31.6——同一個點、判決相反，差別只在你怎麼定義「正常」。
summary_en: "My unifying view: anomaly detection sounds like 'pick out the weird points', but it differs fundamentally from classification — **anomalies have almost no labels to learn from** (you rarely have a big labeled pile of 'fraud'/'failure' examples). So you don't classify; you invert it: **first build a model of what 'normal' looks like, then measure how far each point is from it, and flag anything past a threshold**. This shifts the real difficulty from the algorithm to two things you must set yourself: how to estimate 'normal', and where to put the 'how far is anomalous' threshold. Worse is an often-missed trap — **anomalies contaminate your estimate of normal**: if you throw the outlier into the mean and standard deviation, it inflates the std and then, measured by that inflated ruler, looks un-anomalous (the masking effect). I show it with crayfish seaweed counts: the same outlier 25 scores only z=2.23 when estimated together with it (threshold 3 misses it), but z=31.6 when 'normal' is estimated robustly — same point, opposite verdict, differing only in how you define 'normal'."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 680 320" width="100%" role="img" aria-label="異常偵測的骨架：因為異常沒標籤，所以不是分類，而是先建『正常』的模型(一團正常點)，再量每個點離正常多遠，超過門檻才算異常。難點不在演算法，在於『正常怎麼估』與『多遠算異常』兩條你自己定的線。">
<rect x="0" y="0" width="680" height="320" rx="16" fill="#0F1535"/>
<text x="340" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="17" font-weight="700">異常偵測＝先定義正常，再量離正常多遠</text>
<g font-family="Helvetica,Arial,sans-serif">
<rect x="20" y="56" width="162" height="86" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="101" y="84" text-anchor="middle" fill="#1E88E5" font-size="13" font-weight="700">① 建「正常」模型</text>
<text x="101" y="106" text-anchor="middle" fill="#C8D0E8" font-size="10">多數點長什麼樣</text>
<text x="101" y="124" text-anchor="middle" fill="#C8D0E8" font-size="10">（分布／範圍／密度）</text>
<rect x="206" y="56" width="162" height="86" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="287" y="84" text-anchor="middle" fill="#1E88E5" font-size="13" font-weight="700">② 量「離正常多遠」</text>
<text x="287" y="106" text-anchor="middle" fill="#C8D0E8" font-size="10">z 分數／距離／密度</text>
<text x="287" y="124" text-anchor="middle" fill="#C8D0E8" font-size="10">每點給一個異常分數</text>
<rect x="392" y="56" width="268" height="86" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="3"/>
<text x="526" y="84" text-anchor="middle" fill="#F2C14E" font-size="13" font-weight="700">③ 門檻切「異常／正常」</text>
<text x="526" y="106" text-anchor="middle" fill="#F5F7FC" font-size="10">分數 &gt; 門檻 → 異常</text>
<text x="526" y="124" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">① 與 ③ 都是你定的，不是資料給的</text>
<g stroke="#8892b0" stroke-width="3" fill="none"><path d="M182 99 L204 99" marker-end="url(#n1)"/><path d="M368 99 L390 99" marker-end="url(#n1)"/></g>
<defs><marker id="n1" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#8892b0"/></marker></defs>
<!-- scatter: cluster + one far point -->
<ellipse cx="200" cy="235" rx="80" ry="40" fill="#16351F" stroke="#34C759" stroke-width="1.5" stroke-dasharray="4 3"/>
<circle cx="180" cy="230" r="5" fill="#34C759"/><circle cx="210" cy="245" r="5" fill="#34C759"/><circle cx="195" cy="222" r="5" fill="#34C759"/><circle cx="225" cy="235" r="5" fill="#34C759"/><circle cx="170" cy="248" r="5" fill="#34C759"/>
<text x="200" y="290" text-anchor="middle" fill="#34C759" font-size="11">「正常」＝這一團</text>
<circle cx="540" cy="215" r="7" fill="#E74238"/><text x="540" y="200" text-anchor="middle" fill="#E74238" font-size="11" font-weight="700">異常＝離團很遠</text>
<line x1="280" y1="235" x2="528" y2="217" stroke="#8892b0" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#n1)"/>
<text x="410" y="245" text-anchor="middle" fill="#8892b0" font-size="10">量這段距離</text>
</g>
</svg>
<figcaption>異常偵測不是分類——因為「異常」幾乎沒有標好的範例可學。它反過來做：先用多數點建一個<strong>「正常長什麼樣」</strong>的模型（分布、範圍或密度），再量每個點<strong>離正常多遠</strong>給一個異常分數，最後用<strong>門檻</strong>切。注意第 ① 步（正常怎麼估）和第 ③ 步（門檻放哪）都是**你定的**，不是資料自己長出來的——難點正在這兩條線。<span class="en">Anomaly detection isn't classification — "anomalies" have almost no labeled examples to learn from. It inverts the task: build a model of what "normal" looks like from the majority of points (distribution, range or density), measure how far each point is from normal as an anomaly score, then cut with a threshold. Note that step ① (how you estimate normal) and step ③ (where the threshold sits) are both set by you, not grown from the data — and that's exactly where the difficulty lives.</span></figcaption>
</figure>

**異常偵測在做什麼（一行定義）**：建立「正常」的模型，量每個點偏離它的程度，超過門檻就標為異常。它和分類最大的差別——

| | 分類（如 [[dm-logistic-regression]]） | 異常偵測 |
|---|---|---|
| 標籤 | 兩類都有大量標好的範例 | 異常極少、甚至沒標籤 |
| 在學什麼 | 兩類之間的邊界 | 「正常」的樣子（再把不像的挑出來） |
| 最難的事 | 選特徵、調模型 | **定義「正常」＋ 畫「多遠算異常」的線** |

> 我的統整：很多教學把異常偵測講成「這裡有一堆演算法：z-score、LOF、Isolation Forest……」，然後比較誰準。但我想把重點往前推一格——**所有方法共用同一個骨架：先假設一個『正常』、再量偏離**，差別只在「怎麼描述正常」（高斯分布？局部密度？隨機樹的切割深度？）。所以選演算法之前，真正的問題是：你對「正常」的假設對不對？以及，**你憑什麼相信拿來估計正常的那批資料本身是乾淨的？** 這跟我在基礎單元（[[dm-fundamentals-similarity]]）說的「相似由你選的尺定義」、邏輯迴歸（[[dm-logistic-regression]]）說的「門檻才是做決定的地方」同一條脊椎：**模型給分數，但『正常』與『門檻』這兩個最關鍵的假設，是你放進去的**。

::: en
**What anomaly detection does (one line):** build a model of "normal", measure each point's deviation from it, and flag anything past a threshold. Its biggest difference from classification: classification has plenty of labeled examples for both classes and learns the boundary between them; anomaly detection has few or no anomaly labels and instead learns what "normal" looks like (then picks out the misfits) — so the hardest thing isn't tuning the model but **defining "normal" and drawing the "how far is anomalous" line**. My unifying point: teaching often frames this as "a zoo of algorithms — z-score, LOF, Isolation Forest — which is most accurate?". I push one step earlier: they all share one backbone — assume a "normal", then measure deviation — differing only in how they describe normal (a Gaussian? local density? a random tree's cut depth?). So before choosing an algorithm the real question is: is your assumption about "normal" right, and what makes you trust that the data you estimated normal from was itself clean? Same spine as "similarity is defined by your ruler" ([[dm-fundamentals-similarity]]) and "the threshold is where the decision happens" ([[dm-logistic-regression]]): the model gives a score, but the two most critical assumptions — "normal" and the threshold — are the ones you put in.
:::

::: src
出處 Source：顏安孜，NYCU《資料探勘》異常偵測（Anomaly / Outlier Detection）單元（課程影片／講義，作為學習引據）。統計式離群（z-score、Grubbs）、穩健估計與遮蔽效應（masking）見 Barnett & Lewis, *Outliers in Statistical Data*；密度／距離式方法（LOF、Isolation Forest）見 Tan, Steinbach & Kumar, *Introduction to Data Mining*。「難的是定義正常、而異常會污染正常的估計」為作者的論述軸與統整。Course material cited as reference only; the framing is the author's.
:::

---

## 為什麼重要 · Why it matters

**實際演練——同一個離群點，看你怎麼估「正常」，一個抓不到、一個爆表**。蝦群每日吃海草份數（大多一天 4～6 份），某天有隻蝦狂嗑了 25 份：`[4, 5, 5, 6, 5, 25]`。用最常見的 z 分數法：`z = (x − 平均) / 標準差`，門檻取 `|z| > 3` 算異常。關鍵問題——**算平均和標準差時，要不要把那個 25 也算進去？**

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 350" width="100%" role="img" aria-label="同一離群點25兩種估正常法給相反判決。左:把25一起算,平均8.33標準差7.48,25的z=2.23<3,抓不到(遮蔽效應:異常自己把尺撐大再量自己);右:用乾淨的前5點估正常,平均5標準差0.63,25的z=31.6遠超門檻,爆表。差別只在你怎麼定義正常。三劍客:IKARI定正常模型與異常門檻、5A10選怎麼量偏離、Manten算平均標準差z。">
<rect x="0" y="0" width="700" height="350" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">同一個 25，兩種「正常」，相反判決</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="11">
<!-- left: contaminated -->
<rect x="20" y="46" width="320" height="238" rx="10" fill="#2A1618" stroke="#E74238" stroke-width="2"/>
<text x="180" y="70" text-anchor="middle" fill="#E74238" font-size="13" font-weight="700">把 25 也算進「正常」</text>
<text x="38" y="100" fill="#F5F7FC">資料全算：[4,5,5,6,5,25]</text>
<text x="38" y="126" fill="#F5F7FC">平均 = 50/6 = 8.33</text>
<text x="38" y="152" fill="#F5F7FC">標準差 = √(335.3/6) = 7.48</text>
<text x="38" y="184" fill="#F5F7FC">z(25) = (25−8.33)/7.48</text>
<text x="38" y="208" fill="#E74238" font-size="13" font-weight="700">= 2.23 &lt; 3 → 抓不到 ✗</text>
<text x="38" y="240" fill="#C8D0E8" font-size="10">遮蔽效應：異常自己把標準差</text>
<text x="38" y="258" fill="#C8D0E8" font-size="10">撐大，再用這把灌水的尺量自己</text>
<!-- right: robust -->
<rect x="360" y="46" width="320" height="238" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="520" y="70" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">用乾淨的點估「正常」</text>
<text x="378" y="100" fill="#F5F7FC">只用前 5 點：[4,5,5,6,5]</text>
<text x="378" y="126" fill="#F5F7FC">平均 = 25/5 = 5</text>
<text x="378" y="152" fill="#F5F7FC">標準差 = √(2/5) = 0.63</text>
<text x="378" y="184" fill="#F5F7FC">z(25) = (25−5)/0.63</text>
<text x="378" y="208" fill="#34C759" font-size="13" font-weight="700">= 31.6 ≫ 3 → 爆表 ✓</text>
<text x="378" y="240" fill="#C8D0E8" font-size="10">正常估得乾淨，離群點</text>
<text x="378" y="258" fill="#C8D0E8" font-size="10">立刻無所遁形</text>
</g>
<image href="../assets/acro-ikari.png" x="20" y="300" width="44" height="46"/>
<text x="150" y="322" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">IKARI：定「正常」模型 · 守異常門檻</text>
<image href="../assets/acro-5a10.png" x="300" y="300" width="48" height="46"/>
<text x="470" y="322" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">5A10：選怎麼量偏離（z／距離／密度）</text>
<image href="../assets/acro-manten.png" x="640" y="300" width="50" height="46"/>
<text x="628" y="342" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10" text-anchor="end">Manten：算平均、標準差、z</text>
</svg>
<figcaption>↑ 同一個離群點 25、同一條門檻（|z|&gt;3），<strong>只因為「正常」估法不同就給出相反判決</strong>。<strong>左</strong>：把 25 一起丟進去算，它自己把平均拉到 8.33、把標準差撐到 7.48，於是 25 的 z 只有 **2.23**，低於門檻——它用一把被自己灌水的尺量自己，結果逃掉了（這就是<strong>遮蔽效應 masking</strong>）。<strong>右</strong>：先用乾淨的多數點估正常（平均 5、標準差 0.63），25 的 z 衝到 **31.6**，遠遠爆表。演算法一模一樣，差別只在**你怎麼定義「正常」**。<span class="en">Same outlier 25, same threshold (|z|>3), opposite verdicts purely because "normal" was estimated differently. Left: include 25 in the stats and it drags the mean to 8.33 and inflates the std to 7.48, so 25's z is only 2.23, below threshold — it measured itself with a ruler it inflated and escaped (the masking effect). Right: estimate normal from the clean majority first (mean 5, std 0.63), and 25's z shoots to 31.6, far past threshold. Identical algorithm; the only difference is how you defined "normal".</span></figcaption>
</figure>

> **這組對照能教你三件事**：①**異常偵測的勝負在「正常」怎麼估，不在演算法多新**——同一個 z-score 法，因為正常估得乾不乾淨，一個漏抓一個秒抓。所以穩健估計（用中位數／MAD、或先剔除可疑點再估）往往比換更炫的演算法更有效。②**遮蔽效應會自我掩護**——離群點越極端，越能把標準差撐大、把自己藏進門檻內；資料裡有多個異常時更嚴重（它們互相掩護）。這是「用受污染的樣本估正常」的直接後果。③**門檻仍是成本決策**（呼應 [[dm-logistic-regression]]）——`|z|>3` 不是天律，是你對「漏報一個故障」vs「誤報一次虛驚」的取捨；詐騙偵測寧可多報、工業良率監控可能寧可少報。回歸選地形、梯度下降賭步長、邏輯迴歸畫門檻，異常偵測則把最關鍵的假設——「什麼叫正常」——明明白白交回你手上，而且提醒你：**你拿來定義正常的那批資料，可能本來就不乾淨**。

::: en
**Three lessons from this contrast:** (1) anomaly detection is won or lost on how "normal" is estimated, not on how novel the algorithm is — the same z-score method misses or instantly catches the point depending on whether normal was estimated cleanly, so robust estimation (median/MAD, or dropping suspect points before estimating) often beats a fancier algorithm. (2) The masking effect is self-concealing — the more extreme the outlier, the more it inflates the std and hides itself inside the threshold; it's worse with multiple anomalies (they mask each other), a direct consequence of estimating normal from a contaminated sample. (3) The threshold is still a cost decision (echoing [[dm-logistic-regression]]) — `|z|>3` is no law of nature but your trade-off between missing a failure and raising a false alarm; fraud detection would rather over-report, yield monitoring might rather under-report. Regression picks the terrain, gradient descent bets the step, logistic regression draws the threshold, and anomaly detection hands the most critical assumption — what counts as normal — back to you, while warning that the very data you defined normal from may not have been clean.
:::

::: src
出處 Source：worked example（[4,5,5,6,5,25] 的兩種估計、平均／標準差／z 分數全部數值）為作者自建，可逐步驗算（含 25：平均 50/6=8.33、母體標準差 √(335.3/6)=7.48、z=2.23；不含 25：平均 5、標準差 √(2/5)=0.63、z=31.6）。遮蔽效應與穩健離群估計見 Barnett & Lewis, *Outliers in Statistical Data*；課程單元（顏安孜《資料探勘》Anomaly Detection）為學習引據。Example and all statistics are author-constructed and verifiable.
:::

---

## 一句話帶走 · One line to take away

**異常偵測難的不是抓離群點，是先說清楚「正常長什麼樣」——而異常會污染你對正常的估計：同一個 25，連它一起估正常時 z 只有 2.23（抓不到），用乾淨資料估正常時 z 衝到 31.6（爆表）；所以在選演算法之前，先問你對「正常」的假設對不對、估正常的資料乾不乾淨。**

::: en
**The hard part of anomaly detection isn't catching outliers; it's first defining what "normal" looks like — and anomalies contaminate your estimate of normal: the same 25 scores z=2.23 (missed) when estimated together with it, but z=31.6 (flagged) when normal is estimated from clean data; so before choosing an algorithm, ask whether your assumption about "normal" is right and whether the data you estimated it from was clean.**
:::
