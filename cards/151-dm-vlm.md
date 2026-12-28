---
id: "151"
slug: dm-vlm
tag: 資料探勘
title: "資料探勘・視覺語言模型（VLM）——把圖和字硬拉進『同一個空間』才能比較，但『對齊』不等於『理解』"
title_en: "Data Mining · Vision-Language Models (VLM) — Forcing Images and Text into One Shared Space to Compare Them, but 'Alignment' Isn't 'Understanding'"
title_short: 資料探勘・VLM
summary: 我的統整觀點：圖是像素、字是 token，它們本來住在兩個完全不同的空間，沒辦法直接比大小。VLM（像 CLIP）做的核心事情，是用**兩個編碼器**把圖和字各自壓成一個向量，而且**刻意訓練到「配對的圖和字落在同一個位置、不配對的被推開」**——這樣圖和字就被硬拉進**同一個嵌入空間**，終於能用上一張（相似度）的 cosine 直接比。我會用可以手算的單位向量示範：一張小龍蝦圖的向量 [0.8, 0.6]，配「一隻小龍蝦」cosine＝1.00、配「一隻螃蟹」cosine＝0.96、配「一台腳踏車」cosine＝0.00——模型確實排對了（蝦分數最高），但**螃蟹的 0.96 幾乎跟蝦一樣高**。這就是我想點破的：在共享空間裡，甲殼類幾乎疊在一起，模型是靠**視覺／統計上的鄰近**在對齊，不是真的「懂」蝦和螃蟹的差別。**對齊（能把圖字擺在一起比）≠ 理解（真的知道差在哪）**——這跟我整條線（可解釋、可信）的立場一致：一個看起來對的匹配，未必代表模型理解了內容。
summary_en: "My unifying view: an image is pixels and text is tokens — they live in two entirely different spaces and can't be compared directly. What a VLM (like CLIP) fundamentally does is use two encoders to compress image and text each into a vector, and deliberately train so that matching image-text pairs land at the same spot while mismatched ones are pushed apart — forcing images and text into one shared embedding space where you can finally use the previous card's cosine to compare them directly. I show with hand-computable unit vectors: a crayfish image vector [0.8, 0.6] scores cosine 1.00 against 'a crayfish', 0.96 against 'a crab', and 0.00 against 'a bicycle' — the model does rank correctly (crayfish highest), but the crab's 0.96 is almost as high as the crayfish. That's the point I want to make: in the shared space, crustaceans sit almost on top of each other; the model aligns by visual/statistical proximity, not by truly 'understanding' the difference between a crayfish and a crab. Alignment (being able to place image and text side by side to compare) isn't understanding (actually knowing what differs) — consistent with my whole line (interpretable, trustworthy): a match that looks right needn't mean the model understood the content."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 680 320" width="100%" role="img" aria-label="VLM把圖和字拉進同一空間。圖經圖像編碼器、字經文字編碼器,各自變成向量,落進同一個共享嵌入空間,才能用cosine比。對比訓練:配對的圖字拉近(對角線正例),不配對的推開。底部警告:對齊≠理解,擺得近不代表懂差別。">
<rect x="0" y="0" width="680" height="320" rx="16" fill="#0F1535"/>
<text x="340" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">兩個編碼器，把圖和字拉進同一個空間</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="11">
<rect x="34" y="52" width="130" height="40" rx="8" fill="#122A44" stroke="#1E88E5" stroke-width="1.5"/>
<text x="99" y="77" text-anchor="middle" fill="#C8D0E8">🦞 圖（像素）</text>
<rect x="34" y="108" width="130" height="40" rx="8" fill="#2A2410" stroke="#F2C14E" stroke-width="1.5"/>
<text x="99" y="133" text-anchor="middle" fill="#C8D0E8">「一隻蝦」（字）</text>
<rect x="192" y="52" width="104" height="40" rx="8" fill="#0F1535" stroke="#1E88E5" stroke-width="2"/>
<text x="244" y="72" text-anchor="middle" fill="#1E88E5" font-size="10">圖像編碼器</text>
<text x="244" y="86" text-anchor="middle" fill="#8892b0" font-size="9">image encoder</text>
<rect x="192" y="108" width="104" height="40" rx="8" fill="#0F1535" stroke="#F2C14E" stroke-width="2"/>
<text x="244" y="128" text-anchor="middle" fill="#F2C14E" font-size="10">文字編碼器</text>
<text x="244" y="142" text-anchor="middle" fill="#8892b0" font-size="9">text encoder</text>
<line x1="164" y1="72" x2="190" y2="72" stroke="#8892b0" stroke-width="2" marker-end="url(#a2)"/>
<line x1="164" y1="128" x2="190" y2="128" stroke="#8892b0" stroke-width="2" marker-end="url(#a2)"/>
<rect x="330" y="56" width="320" height="94" rx="10" fill="#10261A" stroke="#34C759" stroke-width="2"/>
<text x="490" y="78" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">同一個共享嵌入空間</text>
<circle cx="420" cy="112" r="6" fill="#1E88E5"/><text x="420" y="134" text-anchor="middle" fill="#C8D0E8" font-size="9">圖向量</text>
<circle cx="440" cy="106" r="6" fill="#F2C14E"/><text x="452" y="98" fill="#C8D0E8" font-size="9">蝦字向量（很近）</text>
<circle cx="590" cy="130" r="6" fill="#E74238"/><text x="590" y="146" text-anchor="middle" fill="#C8D0E8" font-size="9">腳踏車字（很遠）</text>
<text x="490" y="166" text-anchor="middle" fill="#8892b0" font-size="9.5">落進同一空間 → 終於能用 cosine 比</text>
<line x1="296" y1="92" x2="328" y2="104" stroke="#1E88E5" stroke-width="2" marker-end="url(#a2)"/>
<line x1="296" y1="128" x2="328" y2="112" stroke="#F2C14E" stroke-width="2" marker-end="url(#a2)"/>
</g>
<rect x="40" y="180" width="600" height="54" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="340" y="202" text-anchor="middle" fill="#1E88E5" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">對比訓練：配對的圖字「拉近」，不配對的「推開」</text>
<text x="340" y="221" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10.5">一批 N 張圖 × N 句字，對角線是正例（該配對），其餘是負例</text>
<rect x="40" y="244" width="600" height="56" rx="10" fill="#2A1618" stroke="#E74238" stroke-width="2"/>
<text x="340" y="267" text-anchor="middle" fill="#E74238" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">⚠ 對齊 ≠ 理解</text>
<text x="340" y="288" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10.5">能把圖和字擺在一起比，不代表模型「懂」它們差在哪</text>
<defs><marker id="a2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#8892b0"/></marker></defs>
</svg>
<figcaption><strong>VLM（視覺語言模型，如 CLIP）</strong>要解的第一個問題是：圖是像素、字是 token，根本不在同一個空間、無法直接比。做法是用**兩個編碼器**把圖和字各壓成一個向量，再用**對比訓練**逼它們進同一個空間——**配對的圖字拉近、不配對的推開**（一批 N 張圖 × N 句字，對角線是正例）。進了同一空間，就能用上一張 [[dm-fundamentals-similarity]] 的 cosine 直接比。但紅框是關鍵警告：**能擺在一起比（對齊），不等於模型懂它們差在哪（理解）。**<span class="en">A VLM (like CLIP) must first solve: an image is pixels, text is tokens — not in the same space, not directly comparable. The approach: two encoders compress image and text each into a vector, then contrastive training forces them into one space — pulling matching image-text pairs together and pushing mismatched ones apart (a batch of N images × N captions, the diagonal are positives). Once in the same space, you can use the previous card's cosine directly. But the red box is the key warning: being able to compare them side by side (alignment) isn't the model understanding what differs (understanding).</span></figcaption>
</figure>

**VLM 在做什麼（一行定義）**：用兩個編碼器把圖和字對齊到同一個嵌入空間，讓「這張圖配哪句話」變成一個可以算的相似度問題。它一旦建好，很多事免再訓練就能做——

| 能力 | 怎麼靠「同一空間 + cosine」做到 | 例子 |
|---|---|---|
| 零樣本分類 | 比圖向量和各類別文字向量的 cosine，取最高 | 不用重訓就分「蝦／螃蟹／腳踏車」 |
| 圖文檢索 | 用文字向量去找最近的圖向量（或反向） | 用「紅色小龍蝦」搜圖庫 |
| 當多模態大腦的眼睛 | 把圖編碼成向量，餵給 LLM 當輸入 | 看圖回答問題（接 [[dm-bert-llm]]） |

> 我的統整：前面整條線的模型都只處理**一種**資料——[[dm-regression]] 吃數字、[[dm-bert-llm]] 吃文字。VLM 的突破是把**兩種模態**接起來，而接法出奇地簡單也出奇地深刻：不是教模型「理解」圖，而是用兩個編碼器把圖和字**硬拉進同一個嵌入空間**，再用對比訓練把配對的拉近、不配對的推開。一旦在同一空間，圖文之間就能用 [[dm-fundamentals-similarity]] 的 cosine 直接比，零樣本分類、圖文檢索全都水到渠成。但我想點破的，正是這個「對齊」的本質：**它衡量的是兩個向量在共享空間裡有多近，不是模型有沒有真的理解內容**。下面會看到，模型把「蝦」和「螃蟹」擺得幾乎一樣近——因為它們視覺和語境上本來就像，而不是因為模型搞懂了甲殼解剖學。這跟 [[dm-interpretability]] 的「看起來合理 ≠ 真的是那個原因」、[[dm-attention]] 的「注意力≠解釋」是同一條脊椎：**一個漂亮的匹配分數，是一種統計鄰近，不是一張理解的證明。** 對我在意的可信 AI，這很要命——VLM 給出高對齊分數時，你要分清楚它是「真的對」還是「剛好在那附近」。

::: en
**What a VLM does (one line):** use two encoders to align images and text into one embedding space, turning "which caption fits this image" into a computable similarity. Once built, many tasks need no further training: zero-shot classification (compare the image vector's cosine to each class's text vector, take the highest — classify crayfish/crab/bicycle without retraining); image-text retrieval (use a text vector to find the nearest image vector or vice versa — search an image library with "red crayfish"); being the eyes of a multimodal brain (encode the image to a vector and feed it to an LLM as input — answer questions about an image, connecting to [[dm-bert-llm]]). My synthesis: the whole prior line handled one kind of data — [[dm-regression]] eats numbers, [[dm-bert-llm]] eats text. The VLM breakthrough joins two modalities, and the method is surprisingly simple and deep: not teaching the model to "understand" images, but using two encoders to force images and text into one shared embedding space, then contrastive training to pull matches together and push mismatches apart. Once in one space, image and text compare directly via [[dm-fundamentals-similarity]]'s cosine, and zero-shot classification and retrieval follow naturally. But the point I want to make is the nature of this "alignment": it measures how close two vectors are in the shared space, not whether the model truly understood the content. Below, the model places "crayfish" and "crab" almost equally close — because they are visually and contextually similar, not because it grasped crustacean anatomy. Same spine as [[dm-interpretability]]'s "plausible ≠ the real reason" and [[dm-attention]]'s "attention ≠ explanation": a pretty match score is statistical proximity, not proof of understanding. For the trustworthy AI I care about this is critical — when a VLM gives a high alignment score, you must distinguish "actually right" from "happens to be nearby".
:::

::: src
出處 Source：顏安孜，NYCU《資料探勘》多模態／視覺語言模型單元（課程影片／講義，作為學習引據）。CLIP（對比式圖文預訓練）見 Radford et al. (ICML 2021)；視覺接 LLM 的 BLIP-2 見 Li et al. (ICML 2023)；視覺指令微調 LLaVA 見 Liu et al. (NeurIPS 2023)。「圖字硬拉進同一空間、對齊≠理解、匹配分數是統計鄰近非理解證明」為作者的論述軸與統整，呼應站內 [[attention-not-faithfulness]]。Course material cited as reference only; the framing is the author's.
:::

---

## 為什麼重要 · Why it matters

**實際演練——模型排對了，但把「蝦」和「螃蟹」擺得幾乎一樣近（可手算）**。一張小龍蝦照片，經圖像編碼器壓成一個**單位向量** `圖 = [0.8, 0.6]`（長度 √(0.64+0.36)=1）。三句候選文字也各被文字編碼器壓成單位向量。因為都是單位向量，cosine 相似度 ＝ 直接點積。來算這張圖和每句話的對齊分數——

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 320" width="100%" role="img" aria-label="蝦圖向量0.8,0.6配三句文字的cosine。小龍蝦0.8,0.6點積0.64+0.36=1.00。螃蟹0.6,0.8點積0.48+0.48=0.96。腳踏車-0.6,0.8點積-0.48+0.48=0.00。模型排對蝦最高,但螃蟹0.96幾乎跟蝦一樣高,甲殼類在共享空間疊在一起,對齊是鄰近不是理解。三劍客:IKARI定對比目標守對齊≠理解門檻、5A10選最高分那句、Manten算cosine。">
<rect x="0" y="0" width="700" height="320" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">🦞 圖 = [0.8, 0.6]，和三句話的對齊分數（cosine）</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="11.5">
<!-- row 1 -->
<rect x="28" y="48" width="644" height="52" rx="9" fill="#10261A" stroke="#34C759" stroke-width="2"/>
<text x="44" y="70" fill="#34C759" font-weight="700">「一隻小龍蝦」 [0.8, 0.6]</text>
<text x="300" y="70" fill="#F5F7FC">0.8×0.8 + 0.6×0.6 = 0.64+0.36</text>
<text x="300" y="90" fill="#C8D0E8" font-size="10">dot ＝ cosine（都是單位向量）</text>
<text x="600" y="80" fill="#34C759" font-size="18" font-weight="700">= 1.00</text>
<!-- row 2 -->
<rect x="28" y="108" width="644" height="52" rx="9" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="44" y="130" fill="#F2C14E" font-weight="700">「一隻螃蟹」 [0.6, 0.8]</text>
<text x="300" y="130" fill="#F5F7FC">0.8×0.6 + 0.6×0.8 = 0.48+0.48</text>
<text x="300" y="150" fill="#E74238" font-size="10">幾乎跟蝦一樣高！</text>
<text x="600" y="140" fill="#F2C14E" font-size="18" font-weight="700">= 0.96</text>
<!-- row 3 -->
<rect x="28" y="168" width="644" height="52" rx="9" fill="#2A1618" stroke="#E74238" stroke-width="2"/>
<text x="44" y="190" fill="#E74238" font-weight="700">「一台腳踏車」 [−0.6, 0.8]</text>
<text x="300" y="190" fill="#F5F7FC">0.8×(−0.6) + 0.6×0.8 = −0.48+0.48</text>
<text x="300" y="210" fill="#C8D0E8" font-size="10">不相干 → 差不多正交</text>
<text x="600" y="200" fill="#E74238" font-size="18" font-weight="700">= 0.00</text>
</g>
<text x="350" y="246" text-anchor="middle" fill="#F2C14E" font-size="12.5" font-weight="700">排序對（蝦1.00 &gt; 螃蟹0.96 &gt; 腳踏車0.00），但蝦和螃蟹幾乎疊在一起</text>
<image href="../assets/acro-ikari.png" x="34" y="260" width="44" height="48"/>
<text x="26" y="306" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">IKARI：定對比目標·守對齊≠理解</text>
<image href="../assets/acro-5a10.png" x="300" y="260" width="48" height="48"/>
<text x="292" y="306" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">5A10：選最高分那句</text>
<image href="../assets/acro-manten.png" x="556" y="260" width="50" height="48"/>
<text x="548" y="306" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">Manten：算 cosine</text>
</svg>
<figcaption>↑ 蝦圖向量 `[0.8, 0.6]` 和三句話的 cosine（都是單位向量，所以 cosine ＝ 點積，可心算）：<strong>「小龍蝦」[0.8,0.6]</strong> ＝ 0.64+0.36 ＝ <strong>1.00</strong>；<strong>「螃蟹」[0.6,0.8]</strong> ＝ 0.48+0.48 ＝ <strong>0.96</strong>；<strong>「腳踏車」[−0.6,0.8]</strong> ＝ −0.48+0.48 ＝ <strong>0.00</strong>。模型**排序完全正確**（蝦最高、腳踏車墊底），零樣本分類就是這樣做的。但重點在中間那行：<strong>螃蟹的 0.96 幾乎跟蝦的 1.00 一樣高</strong>——在這個共享空間裡，甲殼類幾乎疊在一起。模型不是「懂」蝦和螃蟹的差別，它只是測出兩個向量**很近**；這個「近」來自視覺與語境的統計相似，不是理解。如果你拿這 0.96 當「模型確信這是螃蟹」，就被一個統計鄰近騙了。每個數字都能自己驗。<span class="en">The crayfish image vector [0.8, 0.6] vs three captions' cosine (all unit vectors, so cosine = dot, mentally computable): "crayfish" [0.8,0.6] = 0.64+0.36 = 1.00; "crab" [0.6,0.8] = 0.48+0.48 = 0.96; "bicycle" [−0.6,0.8] = −0.48+0.48 = 0.00. The model ranks perfectly (crayfish top, bicycle bottom) — that's exactly how zero-shot classification works. But the point is the middle row: the crab's 0.96 is almost as high as the crayfish's 1.00 — in this shared space, crustaceans sit almost on top of each other. The model doesn't "understand" the crayfish/crab difference; it just measures that two vectors are close, and that closeness comes from visual and contextual statistical similarity, not understanding. Treat that 0.96 as "the model is sure it's a crab" and a statistical proximity has fooled you. Every number checks out.</span></figcaption>
</figure>

> **這個例子能教你三件事**：①**跨模態比較的前提，是先進同一個空間**——圖和字本來不可比，VLM 的全部魔法就是用兩個編碼器＋對比訓練把它們對齊；一旦同空間，剩下的就是 [[dm-fundamentals-similarity]] 的 cosine，零樣本分類／檢索全是它的推論。這呼應我整條線的脊椎：**先問「用哪把尺、在哪個空間量」，分數才有意義。** ②**高對齊分數要分『真的對』還是『剛好在附近』**——模型把螃蟹擺到 0.96，不是因為它懂甲殼差異，是因為蝦和螃蟹在訓練資料裡視覺／語境本就相近；對齊衡量的是鄰近，不是理解。這跟 [[dm-interpretability]]「合理≠真因」、[[dm-attention]]「注意力≠解釋」完全同源。③**這正是多模態 AI 的可信度風險點**——VLM 當 LLM 的眼睛時（[[dm-bert-llm]]），它把「看起來很配」的東西餵進去，而 LLM 又會自信地把它講成事實；兩個「看起來對」疊起來，就是多模態幻覺的溫床。對我做的可信、可問責 AI，VLM 這張卡的教訓很直接：**匹配分數是一個統計鄰近的度量，不是理解的證明；在高風險場景，對齊之後還要獨立驗證它到底對不對。** 回收整條線：相似度給你一把尺、注意力讓你跨距離看、Transformer 撐規模、LLM 會生成也會唬、agent 把它放進會驗證的迴圈——而 VLM 把「尺」從單一模態擴到跨模態，同時提醒你：**擺得近，不等於真的懂。**

::: en
**Three lessons from this example:** (1) Cross-modal comparison requires first entering one space — image and text are inherently incomparable, and all a VLM's magic is two encoders + contrastive training to align them; once in one space, the rest is [[dm-fundamentals-similarity]]'s cosine, and zero-shot classification/retrieval are its corollaries. Echoing my spine: ask first "which ruler, in which space" and the score has meaning. (2) A high alignment score must be split into "actually right" vs "happens to be nearby" — the model places crab at 0.96 not because it grasps crustacean differences but because crayfish and crab are visually/contextually close in the training data; alignment measures proximity, not understanding. Same source as [[dm-interpretability]]'s "plausible ≠ real reason" and [[dm-attention]]'s "attention ≠ explanation". (3) This is exactly multimodal AI's trustworthiness risk point — when a VLM is an LLM's eyes ([[dm-bert-llm]]), it feeds in what "looks like a good match", and the LLM then confidently states it as fact; two "looks right"s stacked are the breeding ground for multimodal hallucination. For the trustworthy, accountable AI I build, this card's lesson is direct: a match score is a measure of statistical proximity, not proof of understanding; in high-stakes settings, after alignment you must independently verify whether it's actually right. Recapping the line: similarity gives you a ruler, attention lets you look across distance, the Transformer carries scale, the LLM generates and bluffs, the agent puts it in a verifying loop — and the VLM extends the "ruler" from one modality to cross-modal, while reminding you: placed close isn't truly understood.
:::

::: src
出處 Source：worked example（單位向量 圖=[0.8,0.6]、蝦=[0.8,0.6] cos 1.00、螃蟹=[0.6,0.8] cos 0.96、腳踏車=[−0.6,0.8] cos 0.00）為作者自建，可逐一心算驗。CLIP 見 Radford et al. (2021)；BLIP-2 見 Li et al. (2023)；LLaVA 見 Liu et al. (2023)；課程單元（顏安孜《資料探勘》）為學習引據。All unit vectors and cosines are author-constructed and verifiable.
:::

---

## 一句話帶走 · One line to take away

**VLM 把圖（像素）和字（token）用兩個編碼器＋對比訓練，硬拉進『同一個嵌入空間』，才能用 cosine 直接比（零樣本分類／檢索都是它的推論）；但『對齊』不等於『理解』——蝦圖配「小龍蝦」cosine 1.00、配「螃蟹」0.96、配「腳踏車」0.00，模型排序對，可是螃蟹 0.96 幾乎跟蝦一樣高，因為甲殼類在共享空間本就相近；高匹配分數是一種統計鄰近，不是理解的證明，在高風險場景對齊之後仍要獨立驗證它是不是真的對。**

::: en
**A VLM forces images (pixels) and text (tokens) into one embedding space via two encoders + contrastive training, so cosine can compare them directly (zero-shot classification/retrieval are corollaries); but alignment isn't understanding — a crayfish image scores cosine 1.00 against "crayfish", 0.96 against "crab", 0.00 against "bicycle"; the ranking is right, yet crab's 0.96 is almost as high as crayfish because crustaceans are inherently close in the shared space; a high match score is statistical proximity, not proof of understanding, and in high-stakes settings you still verify independently whether the alignment is actually right.**
:::
