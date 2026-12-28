---
id: "148"
slug: dm-interpretability
tag: 資料探勘
title: "資料探勘・可解釋性——『看起來合理』不等於『真的是那個原因』，而且『哪個特徵重要』本身就有兩種相反答案"
title_en: "Data Mining · Interpretability — 'Plausible' Isn't 'the Real Reason', and 'Which Feature Matters' Already Has Two Contradictory Answers"
title_short: 資料探勘・可解釋性
summary: 我的統整觀點：可解釋性常被當成「給模型的決定附一句人話的理由」，好像有了那句話就安心了。但這裡有兩個很容易混掉的坑。第一個：**『哪個特徵重要』不是一個問題，是兩個**——「這個模型整體上最看重哪個特徵」（全域，看權重）和「為什麼**這一筆**輸入得到這個輸出」（單筆，看權重×輸入的貢獻）是不同的問題，而且答案會互相矛盾。我會用一個可手算的線性模型示範：權重大的特徵（w=5）說它最重要，但在某一筆輸入上，權重小卻輸入大的特徵（貢獻 20）才是真正主導這次決定的——同一個模型、同一筆資料，你報「全域權重」還是「單筆貢獻」，講出來的故事相反。第二個、也是更深的坑：**解釋本身不保證忠實**——一張看起來很合理的歸因圖，未必反映模型真正的運算（線性模型我們還驗得了，深層模型連這都不保證）。這正是我整條研究線（忠實度 faithfulness）的核心：**一個聽起來有道理的理由，可能根本不是模型真正做這個決定的原因**。
summary_en: "My unifying view: interpretability is treated as 'attach a human-sounding reason to the model's decision', as if that sentence settles it. But two traps are easy to conflate. First: 'which feature matters' isn't one question but two — 'which feature does this model rely on overall' (global, read the weights) versus 'why did THIS input get this output' (local, read the weight×input contribution) are different questions whose answers can contradict. I show with a hand-computable linear model: the large-weight feature (w=5) claims to matter most, yet on a given input the small-weight-but-large-input feature (contribution 20) is what actually drove this decision — same model, same datapoint, and whether you report 'global weight' or 'local contribution' tells opposite stories. Second, deeper trap: an explanation isn't guaranteed to be faithful — a plausible-looking attribution map need not reflect the model's real computation (we can verify it for a linear model, but not even that is guaranteed for a deep one). This is the core of my whole research line (faithfulness): a reason that sounds sensible may simply not be why the model made the decision."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 680 320" width="100%" role="img" aria-label="可解釋性兩種為什麼:全域(這模型整體看重哪個特徵、看權重)vs單筆(為什麼這一筆得到這個輸出、看權重×輸入)。兩者答案可矛盾。更深的坑:解釋不保證忠實,看起來合理≠真的是那個原因。">
<rect x="0" y="0" width="680" height="320" rx="16" fill="#0F1535"/>
<text x="340" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">可解釋性：先分清楚你問的是哪一種「為什麼」</text>
<g font-family="Helvetica,Arial,sans-serif">
<rect x="30" y="56" width="300" height="110" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="180" y="82" text-anchor="middle" fill="#1E88E5" font-size="13" font-weight="700">① 全域：這模型整體看重誰</text>
<text x="50" y="108" fill="#C8D0E8" font-size="11">看「權重」大小</text>
<text x="50" y="130" fill="#C8D0E8" font-size="11">答：w 最大的那個特徵</text>
<text x="50" y="152" fill="#8892b0" font-size="10">（跟任何單一筆資料無關）</text>
<rect x="350" y="56" width="300" height="110" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="500" y="82" text-anchor="middle" fill="#F2C14E" font-size="13" font-weight="700">② 單筆：為什麼這一筆這樣判</text>
<text x="370" y="108" fill="#C8D0E8" font-size="11">看「權重 × 輸入」的貢獻</text>
<text x="370" y="130" fill="#C8D0E8" font-size="11">答：這次貢獻最大的那個</text>
<text x="370" y="152" fill="#8892b0" font-size="10">（換一筆輸入、答案可能就變）</text>
<text x="340" y="196" text-anchor="middle" fill="#E74238" font-size="13" font-weight="700">① 和 ② 的答案可以互相矛盾！</text>
<rect x="60" y="214" width="560" height="78" rx="10" fill="#2A1618" stroke="#E74238" stroke-width="2"/>
<text x="340" y="240" text-anchor="middle" fill="#E74238" font-size="12" font-weight="700">⚠ 更深的坑：解釋不保證「忠實」</text>
<text x="340" y="264" text-anchor="middle" fill="#C8D0E8" font-size="11">一張看起來很合理的歸因圖，未必反映模型真正的運算</text>
<text x="340" y="283" text-anchor="middle" fill="#F2C14E" font-size="11" font-weight="700">看起來合理 ≠ 真的是那個原因</text>
</g>
</svg>
<figcaption>可解釋性第一步不是「生出一句理由」，而是先分清楚你問的是哪一種<strong>「為什麼」</strong>：①<strong>全域</strong>——這個模型整體上最看重哪個特徵（看權重）；②<strong>單筆</strong>——為什麼**這一筆**輸入得到這個輸出（看權重×輸入的貢獻）。這兩個問題的答案可以**互相矛盾**。而更深的坑在紅框：就算你給出一個漂亮的解釋，它也**不保證忠實**於模型真正的運算——**看起來合理，不等於真的是那個原因**。<span class="en">The first step of interpretability isn't producing a reason but distinguishing which "why" you're asking: (1) global — which feature the model relies on overall (read the weights); (2) local — why THIS input got this output (read the weight×input contribution). The two answers can contradict. And the deeper trap (red box): even a beautiful explanation isn't guaranteed to be faithful to the model's real computation — plausible isn't the same as the real reason.</span></figcaption>
</figure>

**可解釋性在做什麼（一行定義）**：試著回答「模型為什麼這樣判」，但得先講清楚是哪一種為什麼、而且那個答案要能被驗證。常見的分野——

| 問題 | 問的是 | 常用方法 | 陷阱 |
|---|---|---|---|
| 全域重要性 | 模型整體依賴哪些特徵 | 權重、置換重要性 | 跟單一筆無關，別當成「這次的理由」 |
| 單筆歸因 | 為什麼這一筆這樣判 | 權重×輸入、梯度、SHAP、LIME | 換個方法可能給不同答案 |
| 忠實度 faithfulness | 解釋是否真的對應運算 | 刪除測試、反事實檢查 | **最常被跳過**——很多人只看「合不合理」 |

> 我的統整：可解釋性最常見的誤用，是把「一個聽起來合理的理由」直接當成「模型真正的原因」。我想拆穿兩層。第一層：**「哪個特徵重要」根本是兩個不同的問題**——全域（看權重，模型整體偏好）和單筆（看權重×輸入，這次決定的實際貢獻）會給出相反答案；這跟 [[dm-logistic-regression]] 的權重、[[dm-fundamentals-similarity]] 的「尺」一樣，取決於你問什麼。第二層、也是我整條研究線（忠實度）的核心：**解釋本身是另一個近似，不保證忠實**。[[dm-attention]] 那張漂亮的注意力權重圖、各種 saliency heatmap，看起來都很有說服力，但「它讀了哪裡」不等於「它因此這樣判」——呼應站內 [[attention-not-faithfulness]]。對線性模型，我們還能用「權重×輸入」精確拆解、而且驗得了；但對一個 [[dm-transformer]] 疊了幾十層的模型，沒有任何簡單歸因保證反映真正的運算。這就是為什麼我堅持：**解釋不能只看『合不合理』，要能被獨立驗證（刪掉那個特徵，輸出真的變嗎？）**——流暢的理由和真正的原因，是兩回事。

::: en
**What interpretability does (one line):** try to answer "why did the model decide this", but first say which "why", and make that answer verifiable. Common distinctions: global importance (which features the model relies on overall — weights, permutation importance; a trap: unrelated to any single instance, don't treat it as "this case's reason"); local attribution (why this instance decided so — weight×input, gradients, SHAP, LIME; a trap: a different method may give a different answer); faithfulness (does the explanation actually correspond to the computation — deletion tests, counterfactual checks; the most-skipped — many only check whether it "sounds reasonable"). My unifying point: the commonest misuse is taking "a reason that sounds sensible" as "the model's real reason". Two layers to expose. First: 'which feature matters' is genuinely two different questions — global (weights, overall preference) and local (weight×input, this decision's actual contribution) can give opposite answers; like [[dm-logistic-regression]]'s weights and [[dm-fundamentals-similarity]]'s ruler, it depends on what you ask. Second, the core of my whole line (faithfulness): an explanation is itself another approximation, not guaranteed faithful. [[dm-attention]]'s pretty attention maps and various saliency heatmaps all look persuasive, but "where it read" isn't "why it decided" — echoing [[attention-not-faithfulness]]. For a linear model we can decompose exactly via weight×input and verify it; for a [[dm-transformer]] stacked dozens of layers deep, no simple attribution is guaranteed to reflect the real computation. That's why I insist: an explanation can't be judged only by whether it "sounds reasonable" — it must be independently verifiable (delete that feature, does the output really change?). A fluent reason and the real reason are two different things.
:::

::: src
出處 Source：顏安孜，NYCU《資料探勘》可解釋性／可解釋 AI（Interpretability / XAI）單元（課程影片／講義，作為學習引據）。局部歸因 LIME 見 Ribeiro, Singh & Guestrin (KDD 2016)；SHAP 見 Lundberg & Lee (NeurIPS 2017)；歸因方法的健全性（sanity checks）見 Adebayo et al. (NeurIPS 2018)；注意力非解釋見 Jain & Wallace (NAACL 2019)。「全域≠單筆、解釋不保證忠實、合理≠真因」為作者的論述軸與統整，呼應站內 [[attention-not-faithfulness]] 的立場。Course material cited as reference only; the framing is the author's.
:::

---

## 為什麼重要 · Why it matters

**實際演練——同一個模型、同一筆輸入，『哪個特徵最重要』有兩個相反答案**。一個判斷「蝦健不健康」的線性模型，兩個特徵：`特徵1＝每日活動量`、`特徵2＝殼的光澤`，權重 `w = [2, 5]`，分數 `z = 2·x₁ + 5·x₂`。現在來了一隻蝦：`x = [10, 1]`（活動量很高、殼普通），算出 `z = 2·10 + 5·1 = 25`。問：**這隻蝦被判健康，主要是因為哪個特徵？**

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 340" width="100%" role="img" aria-label="同模型同輸入兩個相反答案。全域看權重:w2=5>w1=2,說殼光澤最重要。單筆看權重×輸入:特徵1貢獻2×10=20、特徵2貢獻5×1=5,說活動量才是這次的主導(20>5)。同一隻蝦同一個模型,報全域權重還是單筆貢獻,結論相反。更深:深層模型連這種乾淨拆解都不保證忠實,合理≠真因。三劍客:IKARI定要回答哪種為什麼與忠實門檻、5A10選歸因方法、Manten算各特徵貢獻。">
<rect x="0" y="0" width="700" height="340" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">同一隻蝦，問「哪個特徵重要」得到相反答案</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="11">
<text x="350" y="54" text-anchor="middle" fill="#C8D0E8">模型 z = 2·x₁ + 5·x₂ ；這隻蝦 x = [10, 1] → z = 25</text>
<!-- global -->
<rect x="20" y="70" width="320" height="180" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="180" y="94" text-anchor="middle" fill="#1E88E5" font-size="13" font-weight="700">① 全域：看權重</text>
<text x="38" y="122" fill="#F5F7FC">特徵1 活動量：w₁ = 2</text>
<text x="38" y="148" fill="#F5F7FC">特徵2 殼光澤：w₂ = 5</text>
<text x="38" y="180" fill="#1E88E5" font-size="13" font-weight="700">→「殼光澤最重要」（5 &gt; 2）</text>
<text x="38" y="212" fill="#C8D0E8" font-size="10">模型整體上確實比較吃殼光澤</text>
<text x="38" y="232" fill="#C8D0E8" font-size="10">但這跟「這一隻」無關</text>
<!-- local -->
<rect x="360" y="70" width="320" height="180" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="520" y="94" text-anchor="middle" fill="#F2C14E" font-size="13" font-weight="700">② 單筆：看權重 × 輸入</text>
<text x="378" y="122" fill="#F5F7FC">特徵1 貢獻：2 × 10 = 20</text>
<text x="378" y="148" fill="#F5F7FC">特徵2 貢獻：5 × 1 = 5</text>
<text x="378" y="180" fill="#F2C14E" font-size="13" font-weight="700">→「活動量最重要」（20 &gt; 5）</text>
<text x="378" y="212" fill="#C8D0E8" font-size="10">這一隻的「健康」25 分裡</text>
<text x="378" y="232" fill="#C8D0E8" font-size="10">有 20 分來自活動量</text>
</g>
<text x="350" y="276" text-anchor="middle" fill="#E74238" font-size="12" font-weight="700">同模型、同輸入 → 你報哪個，故事完全相反</text>
<image href="../assets/acro-ikari.png" x="30" y="286" width="44" height="48"/>
<text x="30" y="332" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">IKARI：定問哪種為什麼·守忠實門檻</text>
<image href="../assets/acro-5a10.png" x="260" y="286" width="48" height="48"/>
<text x="260" y="332" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">5A10：選歸因方法（講哪個故事）</text>
<image href="../assets/acro-manten.png" x="490" y="286" width="50" height="48"/>
<text x="490" y="332" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">Manten：算各特徵貢獻</text>
</svg>
<figcaption>↑ 同一個模型 `z = 2·x₁ + 5·x₂`、同一隻蝦 `x=[10,1]`，問「哪個特徵最重要」卻有兩個相反答案。<strong>①全域看權重</strong>：w₂=5 &gt; w₁=2，所以「殼光澤最重要」——這是模型**整體**的偏好，對、但跟這一隻沒關係。<strong>②單筆看權重×輸入</strong>：特徵1 貢獻 2×10=**20**、特徵2 貢獻 5×1=**5**，所以這隻蝦被判健康（25 分）**主要來自活動量**（20 分），不是殼光澤。<strong>同一個模型、同一筆資料，你報「全域權重」還是「單筆貢獻」，講出來的故事完全相反</strong>——而兩者都「技術上正確」，只是回答了不同的問題。這還只是乾淨的線性模型；換成 [[dm-transformer]] 那種深層模型，連這種精確拆解都做不到，任何歸因都只是近似、不保證忠實。每個數字都能自己驗。<span class="en">Same model `z = 2·x₁ + 5·x₂`, same crayfish `x=[10,1]`, yet "which feature matters most" has two opposite answers. ① Global by weight: w₂=5 > w₁=2, so "shell gloss matters most" — the model's overall preference, true but unrelated to this one. ② Local by weight×input: feature 1 contributes 2×10=20, feature 2 contributes 5×1=5, so this crayfish's "healthy" (25) comes mainly from activity (20), not gloss. Same model, same datapoint, and whether you report "global weight" or "local contribution" tells completely opposite stories — both technically correct, just answering different questions. And this is only a clean linear model; for a deep [[dm-transformer]], even this exact decomposition is impossible and any attribution is just an approximation, not guaranteed faithful. Every number checks out.</span></figcaption>
</figure>

> **這個例子能教你三件事**：①**「哪個特徵重要」要先問清楚是哪一種**——全域（模型整體偏好，看權重）還是單筆（這次決定的貢獻，看權重×輸入）；它們會相反，混用就會講出誤導的故事。這跟我這條線一貫的脊椎一致：[[dm-logistic-regression]] 的門檻、[[dm-fundamentals-similarity]] 的尺、這裡的『哪一種為什麼』——**先問對問題，答案才有意義**。②**解釋方法的選擇會改變結論**——同一筆，權重、權重×輸入、梯度、SHAP 可能各指不同特徵；所以「模型重視 X」這種話，一定要問「用哪種方法量的」。③**忠實度才是底線，不是合理度**——線性模型我們還能精確拆解並驗證；但深層模型的任何歸因都只是近似，一張看起來很有說服力的 saliency 圖，可能根本不對應模型真正的運算（呼應 [[dm-attention]] 的『注意力≠解釋』、[[attention-not-faithfulness]]）。驗證的方法不是「看它合不合理」，而是**反事實**：把那個「重要」特徵拿掉或改掉，輸出真的會變嗎？這正是我整條研究線（可信 AI／忠實度）的核心主張——**一個聽起來很有道理的理由，和模型真正做這個決定的原因，可以是兩件完全不同的事；在高風險場景，我們要的是後者，而且要能被獨立驗證。** 回歸選損失、邏輯迴歸畫門檻、Transformer 撐規模、LLM 會自信胡說，而可解釋性提醒你：**別被一個流暢的理由收買——先問它忠不忠實。**

::: en
**Three lessons from this example:** (1) 'which feature matters' must first specify which kind — global (overall preference, weights) or local (this decision's contribution, weight×input); they can be opposite, and mixing them tells a misleading story. Consistent with my spine: [[dm-logistic-regression]]'s threshold, [[dm-fundamentals-similarity]]'s ruler, and here "which why" — ask the right question first and the answer has meaning. (2) The choice of explanation method changes the conclusion — for one instance, weight, weight×input, gradients and SHAP may each point at a different feature; so "the model values X" must always come with "measured how". (3) Faithfulness, not plausibility, is the bottom line — for a linear model we can decompose and verify exactly, but for a deep model any attribution is only an approximation, and a persuasive-looking saliency map may not correspond to the real computation (echoing [[dm-attention]]'s "attention ≠ explanation" and [[attention-not-faithfulness]]). The check isn't "does it sound reasonable" but counterfactual: remove or change that "important" feature — does the output actually change? This is the core claim of my whole trustworthy-AI / faithfulness line — a reason that sounds sensible and the reason the model actually decided can be two completely different things; in high-stakes settings we want the latter, independently verifiable. Regression picks the loss, logistic regression draws the threshold, the Transformer carries scale, the LLM confidently makes things up — and interpretability warns you: don't be bought by a fluent reason — ask first whether it's faithful.
:::

::: src
出處 Source：worked example（線性模型 z=2x₁+5x₂、輸入 [10,1]、全域權重排序 5&gt;2、單筆貢獻 2×10=20 vs 5×1=5、z=25）為作者自建，可逐一驗算。LIME／SHAP 見 Ribeiro et al. (2016)、Lundberg & Lee (2017)；歸因健全性見 Adebayo et al. (2018)；注意力非解釋見 Jain & Wallace (2019)；課程單元（顏安孜《資料探勘》Interpretability）為學習引據。All weights, contributions and the score are author-constructed and verifiable.
:::

---

## 一句話帶走 · One line to take away

**可解釋性有兩個最大的坑：①『哪個特徵重要』不是一個問題而是兩個——全域權重（w₂=5 最大）和單筆貢獻（活動量 2×10=20 最大）會給相反答案，同模型同輸入、你報哪個故事就相反；②更深的是『看起來合理 ≠ 真的是那個原因』——解釋不保證忠實，一張漂亮的歸因圖未必對應模型真正的運算；所以別被流暢的理由收買，要用反事實（拿掉那個特徵、輸出真的變嗎）去驗證它忠不忠實。**

::: en
**Interpretability has two big traps: (1) 'which feature matters' isn't one question but two — global weight (w₂=5 is largest) and local contribution (activity 2×10=20 is largest) give opposite answers, so with the same model and input the story flips depending on which you report; (2) deeper still, 'plausible' isn't 'the real reason' — an explanation isn't guaranteed faithful, and a pretty attribution map may not correspond to the model's real computation; so don't be bought by a fluent reason — verify its faithfulness with a counterfactual (remove that feature — does the output actually change?).**
:::
