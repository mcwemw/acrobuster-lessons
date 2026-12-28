---
id: "149"
slug: dm-data-attribution
tag: 資料探勘
title: "資料探勘・資料歸因——不是問『哪個特徵重要』，而是問『哪筆訓練資料造成了這個輸出』"
title_en: "Data Mining · Data Attribution — Not 'Which Feature Mattered' but 'Which Training Example Caused This Output'"
title_short: 資料探勘・資料歸因
summary: 我的統整觀點：上一張（可解釋性）問的是「這一筆輸入裡，哪個**特徵**主導了決定」；但還有一個更根源、也更少人問的問題——「模型會這樣判，是**哪幾筆訓練資料**造成的？」這就是資料歸因（data attribution）。它的黃金標準叫 **leave-one-out（抽一筆重訓）**：把某一筆訓練資料拿掉、重新訓練，看模型對同一個輸入的輸出變了多少；變越多，那一筆的「影響力」越大。我會用一個可以心算的例子示範：一個「輸出＝訓練標籤平均」的小模型，訓練集是 [5,5,5,5,25]，輸出 9；抽掉那筆離群的 25，輸出掉到 5（影響 −4）；抽掉任何一筆正常的 5，輸出只動到 10（影響 +1）——**一筆離群值的影響力，是一筆正常資料的 4 倍**。這把兩件事講清楚：①模型的某個輸出，往往是**少數幾筆資料**撐起來的（記憶、錯標、投毒、著作權來源都藏在這裡）；②和特徵歸因一樣，真正的影響力要能**驗證**——leave-one-out 是真相，但很貴；influence function 之類的近似又回到「看起來合理 ≠ 真的是那個原因」。資料歸因是「把一個輸出溯源回訓練資料」的能力，也是問責（誰、哪筆資料該負責）最硬的一環。
summary_en: "My unifying view: the previous card (interpretability) asked 'within this input, which feature drove the decision'; but there's a more fundamental, less-asked question — 'which training examples caused the model to decide this way?' That's data attribution. Its gold standard is leave-one-out (retrain without one example): drop a training point, retrain, and see how much the model's output for the same input changes; the more it changes, the greater that point's influence. I show a mentally-computable example: a tiny 'output = mean of training labels' model, training set [5,5,5,5,25], output 9; drop the outlier 25 and the output falls to 5 (influence −4); drop any normal 5 and it only moves to 10 (influence +1) — a single outlier's influence is 4× a normal point's. This makes two things clear: (1) a model's output is often held up by a few examples (memorization, mislabels, poisoning, copyright provenance all hide here); (2) like feature attribution, true influence must be verifiable — leave-one-out is the truth but costly, while approximations like influence functions return us to 'plausible ≠ the real reason'. Data attribution is the ability to trace an output back to training data, and the hardest part of accountability (who / which data is responsible)."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 680 300" width="100%" role="img" aria-label="兩種歸因:特徵歸因問這一筆輸入裡哪個特徵主導(卡148);資料歸因問模型這樣判是哪幾筆訓練資料造成(卡149)。黃金標準=leave-one-out抽一筆重訓看輸出變多少。影響越大越關鍵。近似法influence function又回到合理≠真因的忠實度問題。">
<rect x="0" y="0" width="680" height="300" rx="16" fill="#0F1535"/>
<text x="340" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">兩種「歸因」：往輸入看，還是往訓練資料看</text>
<g font-family="Helvetica,Arial,sans-serif">
<rect x="28" y="54" width="300" height="104" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="178" y="80" text-anchor="middle" fill="#1E88E5" font-size="13" font-weight="700">特徵歸因（卡 148）</text>
<text x="46" y="106" fill="#C8D0E8" font-size="11">問：這一筆輸入裡</text>
<text x="46" y="128" fill="#C8D0E8" font-size="11">哪個「特徵」主導了決定？</text>
<text x="46" y="150" fill="#8892b0" font-size="10">往「輸入」方向看</text>
<rect x="352" y="54" width="300" height="104" rx="10" fill="#10261A" stroke="#34C759" stroke-width="2"/>
<text x="502" y="80" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">資料歸因（本卡）</text>
<text x="370" y="106" fill="#C8D0E8" font-size="11">問：模型會這樣判</text>
<text x="370" y="128" fill="#C8D0E8" font-size="11">是哪幾筆「訓練資料」造成？</text>
<text x="370" y="150" fill="#8892b0" font-size="10">往「訓練集」方向看</text>
<rect x="60" y="178" width="560" height="50" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="340" y="200" text-anchor="middle" fill="#F2C14E" font-size="12" font-weight="700">黃金標準：leave-one-out ＝ 抽掉一筆、重訓、看輸出變多少</text>
<text x="340" y="219" text-anchor="middle" fill="#C8D0E8" font-size="11">變越多 → 那一筆影響力越大</text>
<rect x="60" y="238" width="560" height="46" rx="10" fill="#2A1618" stroke="#E74238" stroke-width="2"/>
<text x="340" y="259" text-anchor="middle" fill="#E74238" font-size="11" font-weight="700">⚠ 近似法（influence function）很快，但回到「合理 ≠ 真因」</text>
<text x="340" y="277" text-anchor="middle" fill="#C8D0E8" font-size="10">深層模型的近似影響力，不保證對得上真正的 leave-one-out</text>
</g>
</svg>
<figcaption><strong>資料歸因（data attribution）</strong>和上一張的特徵歸因，是同一個「為什麼」的兩個方向：特徵歸因往**輸入**看（這一筆裡哪個特徵重要），資料歸因往**訓練集**看（模型會這樣判，是哪幾筆**訓練資料**造成的）。黃金標準是 <strong>leave-one-out</strong>：拿掉一筆訓練資料、整個重訓，看模型對同一個輸入的輸出變了多少——變越多，那一筆影響力越大。近似法（influence function）快很多，但對深層模型不保證對得上真正的 leave-one-out，又回到卡 148 的忠實度問題。<span class="en">Data attribution and the previous card's feature attribution are two directions of the same "why": feature attribution looks toward the input (which feature matters in this instance), data attribution looks toward the training set (which training examples caused this decision). The gold standard is leave-one-out: remove one training example, fully retrain, and see how much the model's output for the same input changes — the more it changes, the greater that point's influence. Approximations (influence functions) are far faster but, for deep models, aren't guaranteed to match true leave-one-out — back to card 148's faithfulness problem.</span></figcaption>
</figure>

**資料歸因在做什麼（一行定義）**：把模型的某一個輸出，溯源回「是哪幾筆訓練資料造成的」。常見問法與用途——

| 問法 | 想知道什麼 | 典型用途 |
|---|---|---|
| 這個輸出，哪筆訓練資料貢獻最大 | 影響力排序 | 抓錯標、抓投毒、抓被記憶的樣本 |
| 拿掉這筆，預測會不會變 | 反事實驗證 | 清資料、除錯、資料品質稽核 |
| 這段生成，來自哪些訓練來源 | 來源溯源 | 著作權／出處、問責、可信交付 |

> 我的統整：可解釋性大家習慣只往「輸入／特徵」看，但很多真正的問題根在**訓練資料**——模型把某個輸出講得很自信，可能只是因為訓練集裡有幾筆特別的資料把它撐起來（一筆錯標、一段被整段記住的文本、一筆刻意投毒的樣本）。資料歸因就是把輸出**溯源回那幾筆資料**的能力。它和卡 [[dm-interpretability]] 是一對：一個問「哪個特徵」、一個問「哪筆資料」，而且**兩個都要能驗證**才算數。驗證的黃金標準是 leave-one-out——抽掉那筆、真的重訓、看輸出變多少；這跟 [[dm-anomaly-detection]] 的離群值、[[dm-regression]] 裡「一筆離群值就能把整條線扳歪」是同一件事的延伸：**少數幾筆資料，可以主導整個模型的行為**。問題是 leave-one-out 很貴（每筆都要重訓一次），所以實務上用 influence function 之類的近似——但近似對深層模型不保證忠實，又回到我整條研究線的核心：**一個看起來合理的歸因，未必是真正的原因。** 對我關心的問責與可信 AI，資料歸因是最硬的一塊：**能把一個輸出確實地指回『該為它負責的那幾筆資料』，而且這個指認經得起重訓驗證。**

::: en
**What data attribution does (one line):** trace a model output back to "which training examples caused it." Common questions and uses: which training example contributed most to this output (influence ranking — catch mislabels, poisoning, memorized samples); would the prediction change if we removed this point (counterfactual verification — data cleaning, debugging, data-quality audit); which training sources this generation came from (provenance — copyright, accountability, trustworthy delivery). My synthesis: interpretability is habitually viewed toward the input/features, but many real problems are rooted in the training data — a model may state an output confidently only because a few special examples in the training set hold it up (one mislabel, a verbatim-memorized passage, a deliberately poisoned sample). Data attribution is the ability to trace the output back to those examples. It pairs with [[dm-interpretability]]: one asks "which feature", the other "which example", and both only count if verifiable. The gold standard is leave-one-out — remove that point, actually retrain, see how much the output changes; an extension of [[dm-anomaly-detection]]'s outliers and [[dm-regression]]'s "one outlier flips the whole line": a few examples can dominate a model's behavior. The catch: leave-one-out is costly (retrain per point), so in practice we use approximations like influence functions — but approximations aren't guaranteed faithful for deep models, returning to my line's core: a plausible-looking attribution need not be the real reason. For the accountability and trustworthy-AI I care about, data attribution is the hardest piece: pointing an output reliably back to the examples responsible for it, with that pointing surviving retraining verification.
:::

::: src
出處 Source：顏安孜，NYCU《資料探勘》可解釋性／資料品質相關單元（課程影片／講義，作為學習引據）。Influence functions 見 Koh & Liang (ICML 2017)；訓練資料影響的可擴展估計見 Pruthi et al. "TracIn" (NeurIPS 2020)、Park et al. "TRAK" (ICML 2023)。「特徵歸因 vs 資料歸因、leave-one-out 為黃金標準、近似回到忠實度」為作者的論述軸與統整，呼應站內 [[attention-not-faithfulness]]。Course material cited as reference only; the framing is the author's.
:::

---

## 為什麼重要 · Why it matters

**實際演練——一筆離群值的影響力，是一筆正常資料的 4 倍（可心算）**。一個最陽春的模型：對新蝦的健康分數預測＝**訓練標籤的平均**。訓練集有 5 筆健康分數：`[5, 5, 5, 5, 25]`（四筆正常、一筆離群）。全用：輸出 ＝ (5+5+5+5+25)/5 ＝ **45/5 ＝ 9**。問：這個「9」，**是哪筆資料撐起來的？** 用 leave-one-out 抽一筆重算——

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 330" width="100%" role="img" aria-label="leave-one-out影響力。全訓練集5,5,5,5,25輸出平均9。抽掉離群25:剩5,5,5,5平均5,影響-4。抽掉一筆正常5:剩5,5,5,25平均10,影響+1。離群值影響力4是正常點1的4倍。同一個輸出主要被那一筆離群值撐起。三劍客:IKARI定問法與重訓驗證門檻、5A10選真重訓或近似、Manten算各筆的leave-one-out差。">
<rect x="0" y="0" width="700" height="330" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">leave-one-out：抽掉一筆，看輸出變多少</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="11">
<text x="350" y="52" text-anchor="middle" fill="#C8D0E8">全訓練集 [5, 5, 5, 5, 25] → 輸出 = 平均 = 45/5 = 9</text>
<!-- remove outlier -->
<rect x="24" y="68" width="320" height="150" rx="10" fill="#2A1618" stroke="#E74238" stroke-width="2"/>
<text x="184" y="92" text-anchor="middle" fill="#E74238" font-size="13" font-weight="700">抽掉那筆離群值 25</text>
<text x="42" y="118" fill="#F5F7FC">剩 [5, 5, 5, 5]</text>
<text x="42" y="142" fill="#F5F7FC">新輸出 = 20/4 = 5</text>
<text x="42" y="172" fill="#E74238" font-size="14" font-weight="700">影響 = 5 − 9 = −4</text>
<text x="42" y="198" fill="#C8D0E8" font-size="10">這一筆把輸出「撐高」了 4</text>
<!-- remove normal -->
<rect x="356" y="68" width="320" height="150" rx="10" fill="#10261A" stroke="#34C759" stroke-width="2"/>
<text x="516" y="92" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">抽掉任一筆正常值 5</text>
<text x="374" y="118" fill="#F5F7FC">剩 [5, 5, 5, 25]</text>
<text x="374" y="142" fill="#F5F7FC">新輸出 = 40/4 = 10</text>
<text x="374" y="172" fill="#34C759" font-size="14" font-weight="700">影響 = 10 − 9 = +1</text>
<text x="374" y="198" fill="#C8D0E8" font-size="10">一筆正常值只「壓低」1</text>
</g>
<text x="350" y="244" text-anchor="middle" fill="#F2C14E" font-size="13" font-weight="700">|−4| 是 |+1| 的 4 倍 → 這個「9」主要被那筆離群值撐起來</text>
<image href="../assets/acro-ikari.png" x="30" y="260" width="44" height="48"/>
<text x="26" y="306" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">IKARI：定問法·守重訓驗證門檻</text>
<image href="../assets/acro-5a10.png" x="268" y="260" width="48" height="48"/>
<text x="258" y="306" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">5A10：選真重訓 or 近似</text>
<image href="../assets/acro-manten.png" x="500" y="260" width="50" height="48"/>
<text x="494" y="306" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">Manten：算各筆 leave-one-out 差</text>
</svg>
<figcaption>↑ 同一個模型、同一個輸出「9」，用 <strong>leave-one-out</strong> 問「是哪筆資料撐起來的」。<strong>抽掉離群的 25</strong>：剩 [5,5,5,5]，輸出掉到 5，影響 ＝ 5−9 ＝ <strong>−4</strong>（這一筆把輸出撐高了 4）。<strong>抽掉任一筆正常的 5</strong>：剩 [5,5,5,25]，輸出變 10，影響 ＝ 10−9 ＝ <strong>+1</strong>（一筆正常值只壓低 1）。<strong>一筆離群值的影響力 |−4|，是一筆正常資料 |+1| 的 4 倍</strong>——這個「9」主要是被那一筆離群值撐起來的。換句話說，如果這筆 25 其實是**錯標／投毒**，模型的輸出就被它綁架了，而你光看輸出完全看不出來——要靠資料歸因才抓得到。每個數字都能心算驗。<span class="en">Same model, same output "9", using leave-one-out to ask "which example holds it up". Remove the outlier 25: [5,5,5,5] → output 5, influence 5−9 = −4 (this point propped the output up by 4). Remove any normal 5: [5,5,5,25] → output 10, influence 10−9 = +1 (a normal point only lowers it by 1). A single outlier's influence |−4| is 4× a normal point's |+1| — this "9" is held up mainly by that one outlier. If that 25 were actually a mislabel/poison, the output is hijacked by it, and you can't tell from the output alone — only data attribution catches it. Every number checks mentally.</span></figcaption>
</figure>

> **這個例子能教你三件事**：①**模型的輸出，常常是少數幾筆資料撐起來的**——這裡一筆離群值的影響力就是正常點的 4 倍；放大到真實模型，一段被整段記住的文本、一筆錯標、一筆投毒，都可能主導某類輸出，而你**看輸出本身是看不出來的**。這跟 [[dm-anomaly-detection]] 的離群、[[dm-regression]] 的「離群值扳歪整條線」是同一條脊椎：**別被平均數安慰，去看是誰在撐它。** ②**資料歸因的驗證要靠反事實，不是靠直覺**——真相是「抽掉那筆、重訓、輸出真的變了嗎」（leave-one-out）；這和卡 [[dm-interpretability]] 「刪掉那個特徵、輸出真的變嗎」是同一個驗證哲學，只是對象從特徵換成資料。③**近似會回到忠實度陷阱**——leave-one-out 每筆都重訓、對大模型貴到做不完，所以用 influence function／TracIn／TRAK 之類的近似；但近似對深層模型**不保證**對得上真正的 leave-one-out，一個看起來很合理的「影響力排序」可能根本不忠實（呼應 [[attention-not-faithfulness]]）。對我在意的**問責與可信 AI**，資料歸因是最硬的一塊：它把「這個輸出誰該負責」具體化成「**哪幾筆訓練資料**、而且**經得起重訓驗證**」。回收整條線：回歸選損失、Transformer 撐規模、LLM 會自信胡說、特徵歸因問哪個特徵——而資料歸因提醒你再往上游一步：**一個輸出的真正源頭，在訓練資料裡；要問責，就要能指回那幾筆、並驗證它。**

::: en
**Three lessons from this example:** (1) A model's output is often held up by a few examples — here one outlier's influence is 4× a normal point's; scaled to real models, a verbatim-memorized passage, a mislabel, or a poison can dominate a class of outputs, and you can't see it from the output itself. Same spine as [[dm-anomaly-detection]]'s outliers and [[dm-regression]]'s "an outlier flips the whole line": don't be comforted by the average — look at who holds it up. (2) Verifying data attribution relies on counterfactual, not intuition — the truth is "remove that point, retrain, did the output really change" (leave-one-out); the same verification philosophy as [[dm-interpretability]]'s "delete that feature, does the output change", just with the target switched from feature to data. (3) Approximation returns to the faithfulness trap — leave-one-out retrains per point and is prohibitively costly for large models, so we use approximations like influence functions / TracIn / TRAK; but approximations aren't guaranteed to match true leave-one-out for deep models, and a plausible-looking "influence ranking" may not be faithful (echoing [[attention-not-faithfulness]]). For the accountability and trustworthy AI I care about, data attribution is the hardest piece: it makes "who is responsible for this output" concrete as "which training examples, and surviving retraining verification". Recapping the whole line: regression picks the loss, the Transformer carries scale, the LLM confidently makes things up, feature attribution asks which feature — and data attribution pushes one step upstream: an output's real source lies in the training data; to hold anything accountable, you must point back to those examples and verify it.
:::

::: src
出處 Source：worked example（平均模型、訓練集 [5,5,5,5,25]、輸出 9、抽 25→5 影響 −4、抽 5→10 影響 +1、|−4|=4×|+1|）為作者自建，可逐一心算驗。Influence functions 見 Koh & Liang (2017)；TracIn 見 Pruthi et al. (2020)；TRAK 見 Park et al. (2023)；課程單元（顏安孜《資料探勘》）為學習引據。All labels, the mean, and the leave-one-out influences are author-constructed and verifiable.
:::

---

## 一句話帶走 · One line to take away

**資料歸因問的不是『哪個特徵重要』而是『哪筆訓練資料造成了這個輸出』；黃金標準是 leave-one-out——抽掉那筆、重訓、看輸出變多少，[5,5,5,5,25] 平均 9 裡，抽掉離群的 25 掉到 5（影響 −4）、抽掉正常的 5 只動到 10（影響 +1），一筆離群值的影響力是正常點的 4 倍；它提醒你：一個輸出常被少數幾筆資料撐起（錯標／投毒／記憶都藏在這），要問責就要能指回那幾筆、並用重訓驗證——近似法再快，也別忘了『合理 ≠ 真因』。**

::: en
**Data attribution asks not 'which feature matters' but 'which training example caused this output'; the gold standard is leave-one-out — remove that point, retrain, see how much the output changes. In [5,5,5,5,25] with mean 9, removing the outlier 25 drops it to 5 (influence −4) while removing a normal 5 only moves it to 10 (influence +1) — one outlier's influence is 4× a normal point's. It reminds you: an output is often held up by a few examples (mislabels/poison/memorization hide here), so to hold anything accountable you must point back to those examples and verify by retraining — however fast an approximation is, don't forget 'plausible ≠ the real reason'.**
:::
