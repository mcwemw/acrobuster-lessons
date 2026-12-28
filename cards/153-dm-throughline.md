---
id: "153"
slug: dm-throughline
tag: 資料探勘
title: "資料探勘・一條主線——19 張卡串成一張全圖：先問對問題（哪把尺／哪個門檻／哪個為什麼／哪筆來源），再相信答案"
title_en: "Data Mining · The Through-Line — 19 Cards Woven into One Map: Ask the Right Question First (Which Ruler / Threshold / Why / Source), Then Trust the Answer"
title_short: 資料探勘・一條主線
summary: 我的統整觀點，也是這整個資料探勘系列（卡 134–152）的收束：這 19 張看起來各談各的——迴歸、梯度、注意力、Transformer、GNN、可解釋性、VLM、多模態 KG——但它們其實是**同一條主線**的不同切面。那條主線是：**每一個模型、每一個結論，背後都先藏著一個你必須先問清楚的『選擇』**——用哪個損失函數（迴歸）、學習率下多大的注(梯度)、門檻畫在哪(邏輯迴歸)、用哪把尺量相似(相似度)、什麼叫「正常」(異常偵測)、看哪個特徵(可解釋性)、哪筆資料造成的(資料歸因)、對齊到哪個空間(VLM)、合不合併成同一節點(KG)。這些「選擇」沒問清楚，分數再漂亮都可能是錯的。我會把這 19 張排成一張全圖，再用一個具體情境示範主線怎麼用：一個 RAG 系統答錯了，沿這條線逐層追責，每一層都對應一張卡。這條線最後收在我整個研究方向上：**真正可信的 AI，不是算得多快、生成得多流暢，而是每一步的『選擇』都被問對、可溯源、被驗證過——先問對問題，再相信答案。**
summary_en: "My unifying view, closing the whole data-mining series (cards 134–152): these 19 cards look like separate topics — regression, gradients, attention, Transformer, GNN, interpretability, VLM, multimodal KG — but they are facets of one through-line. That line: behind every model and every conclusion hides a choice you must pin down first — which loss (regression), how big a step to bet (gradient), where to draw the threshold (logistic regression), which ruler measures similarity (similarity), what counts as 'normal' (anomaly detection), which feature to read (interpretability), which example caused it (data attribution), which space to align into (VLM), whether to merge into one node (KG). Leave those choices unexamined and the prettiest score can still be wrong. I lay the 19 cards into one map, then show the through-line in action with a concrete scenario: a RAG system answers wrong, and we trace accountability layer by layer, each layer matching a card. The line closes on my whole research direction: truly trustworthy AI isn't about computing fast or generating fluently but about every step's choice being asked correctly, traceable, and verified — ask the right question first, then trust the answer."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero" style="margin:10px 0">
<a href="../assets/dm-overview.png" target="_blank" rel="noopener"><img src="../assets/dm-overview.png" alt="資料探勘全圖總覽：20 張卡（134–153）分五群 + 一條主線「先問對問題，再相信答案」" style="width:100%;height:auto;border-radius:12px;display:block"/></a>
<figcaption>📌 <strong>全圖總覽（單張可分享版）</strong>——20 張卡（134–153）依學習弧分五群，附每張背後「那個要先問清楚的選擇」。<a href="../assets/dm-overview.png" target="_blank" rel="noopener">點開看大圖 ↗</a>。下方是同一張圖的互動分解版。<span class="en">One-image overview of all 20 cards (134–153) in five facets, each with the choice to examine first. <a href="../assets/dm-overview.png" target="_blank" rel="noopener">Open full image ↗</a>. Below is the same map as an interactive breakdown.</span></figcaption>
</figure>

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 420" width="100%" role="img" aria-label="資料探勘19張卡全圖,分五群:預測基礎(迴歸136梯度137邏輯迴歸138神經網路139)、資料形狀(關聯134相似度135異常140)、序列與注意力(RNN141注意力142自注意力143Transformer144BERT/LLM145)、結構與關係(GNN146推薦147)、可信與問責(可解釋性148資料歸因149AgenticML150 VLM151多模態KG152)。貫穿主線:每張卡背後都先藏一個選擇,先問對問題再相信答案。">
<rect x="0" y="0" width="700" height="420" rx="16" fill="#0F1535"/>
<text x="350" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">資料探勘 19 張卡：一張全圖</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="9.5">
<!-- group 1 -->
<rect x="20" y="48" width="320" height="70" rx="9" fill="#122A44" stroke="#1E88E5" stroke-width="1.8"/>
<text x="34" y="66" fill="#1E88E5" font-size="11" font-weight="700">① 預測基礎</text>
<text x="34" y="86" fill="#C8D0E8">迴歸136 → 梯度137 → 邏輯迴歸138 → 神經網路139</text>
<text x="34" y="106" fill="#8892b0">選擇：哪個損失／學習率／門檻／怎麼折邊界</text>
<!-- group 2 -->
<rect x="360" y="48" width="320" height="70" rx="9" fill="#2A2410" stroke="#F2C14E" stroke-width="1.8"/>
<text x="374" y="66" fill="#F2C14E" font-size="11" font-weight="700">② 資料的形狀</text>
<text x="374" y="86" fill="#C8D0E8">關聯134 · 相似度135 · 異常偵測140</text>
<text x="374" y="106" fill="#8892b0">選擇：哪把尺量相似／什麼叫「正常」</text>
<!-- group 3 -->
<rect x="20" y="128" width="660" height="70" rx="9" fill="#10261A" stroke="#34C759" stroke-width="1.8"/>
<text x="34" y="146" fill="#34C759" font-size="11" font-weight="700">③ 序列與注意力</text>
<text x="34" y="166" fill="#C8D0E8">RNN141 → 注意力142 → 自注意力143 → Transformer144 → BERT/LLM145</text>
<text x="34" y="186" fill="#8892b0">選擇：記憶怎麼壓／看哪裡／怎麼撐規模／理解還是生成（會胡說）</text>
<!-- group 4 -->
<rect x="20" y="208" width="320" height="70" rx="9" fill="#1A1630" stroke="#8a7fd0" stroke-width="1.8"/>
<text x="34" y="226" fill="#b3a8f0" font-size="11" font-weight="700">④ 結構與關係</text>
<text x="34" y="246" fill="#C8D0E8">GNN146 · 推薦系統147</text>
<text x="34" y="266" fill="#8892b0">選擇：結構怎麼變特徵／「像」怎麼定義</text>
<!-- group 5 trustworthy -->
<rect x="360" y="208" width="320" height="100" rx="9" fill="#2A1618" stroke="#E74238" stroke-width="2.2"/>
<text x="374" y="226" fill="#E74238" font-size="11" font-weight="700">⑤ 可信與問責（trustworthy）</text>
<text x="374" y="246" fill="#C8D0E8">可解釋性148 · 資料歸因149 · Agentic ML150</text>
<text x="374" y="264" fill="#C8D0E8">VLM151 · 多模態 KG152</text>
<text x="374" y="286" fill="#8892b0">選擇：看哪個特徵／哪筆資料／每步驗不驗</text>
<text x="374" y="302" fill="#8892b0">／對齊到哪／合不合併</text>
<!-- spine -->
<rect x="40" y="326" width="620" height="76" rx="11" fill="#182046" stroke="#F2C14E" stroke-width="2.5"/>
<text x="350" y="352" text-anchor="middle" fill="#F2C14E" font-size="13" font-weight="700">貫穿 19 張的主線</text>
<text x="350" y="376" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">每張卡背後，都先藏著一個你必須先問清楚的「選擇」</text>
<text x="350" y="396" text-anchor="middle" fill="#C8D0E8" font-size="11.5">先問對問題（哪把尺／哪個門檻／哪個為什麼／哪筆來源），再相信答案</text>
</g>
</svg>
<figcaption>資料探勘這 19 張卡（134–152）不是 19 個互不相干的技術，而是**同一條主線**的五個切面：①預測基礎（迴歸→梯度→邏輯迴歸→神經網路）、②資料的形狀（關聯·相似度·異常）、③序列與注意力（RNN→注意力→自注意力→Transformer→BERT/LLM）、④結構與關係（GNN·推薦）、⑤可信與問責（可解釋性·資料歸因·Agentic ML·VLM·多模態 KG）。金框是貫穿全部的主線：**每一張卡背後，都先藏著一個你必須先問清楚的「選擇」**——沒問清楚，分數再漂亮都可能是錯的。<span class="en">These 19 data-mining cards (134–152) aren't 19 unrelated techniques but five facets of one through-line: (1) prediction basics (regression→gradient→logistic regression→neural nets), (2) the shape of data (association, similarity, anomaly), (3) sequence and attention (RNN→attention→self-attention→Transformer→BERT/LLM), (4) structure and relations (GNN, recommenders), (5) trust and accountability (interpretability, data attribution, agentic ML, VLM, multimodal KG). The gold box is the line running through all of them: behind every card hides a choice you must pin down first — leave it unexamined and the prettiest score can still be wrong.</span></figcaption>
</figure>

**這張卡在做什麼（一行定義）**：把前面 19 張的「各自的選擇」收成一個共同句型，讓你拿到任何一個 AI 結論時，知道該先回頭問哪個問題。對照表——

| 卡 | 表面在教 | 背後那個「要先問清楚的選擇」 |
|---|---|---|
| 迴歸 136 | 擬一條線 | 用哪個**損失函數**（換個損失，線就變） |
| 邏輯迴歸 138 | 輸出機率 | **門檻**畫在哪（0.5？0.9？決定誰被抓） |
| 相似度 135 | 算距離 | 用哪把**尺**（歐氏？cosine？結論相反） |
| 異常偵測 140 | 抓離群 | 什麼叫**「正常」**（被汙染就全歪） |
| 注意力 142 | 跨距離看 | 權重是「讀哪裡」**不是「為什麼」** |
| BERT/LLM 145 | 生成 | 下一個詞的機率 ≠ 事實（**會自信胡說**） |
| 可解釋性 148 | 給理由 | 全域權重 or 單筆貢獻（**答案相反**） |
| 資料歸因 149 | 溯源 | 哪筆訓練資料（**少數撐起整個輸出**） |
| VLM 151 | 跨模態比 | 對齊**≠**理解（高分=統計鄰近） |
| 多模態 KG 152 | 連關係 | 合不合併成一節點（**錯併沿邊傳播**） |

> 我的統整：這系列我從頭到尾在重複同一件事——**把每個技術背後那個『被當成理所當然的選擇』翻出來問清楚**。迴歸不是「找出那條線」，是「你挑的損失函數決定了那條線」；分類不是「它會判斷」，是「你把門檻畫在哪決定了誰被抓」（[[dm-logistic-regression]]）；相似不是客觀的，是「你用哪把尺」（[[dm-fundamentals-similarity]]）。到了後段的可信與問責群，這條線更關鍵：注意力漂亮的權重圖是「讀哪裡」不是「為什麼」（[[dm-attention]]）、LLM 的下一個詞機率不等於事實（[[dm-bert-llm]]）、可解釋性的「哪個特徵重要」有兩個相反答案（[[dm-interpretability]]）、一個輸出常被少數幾筆資料撐起（[[dm-data-attribution]]）、VLM 的高對齊分數是統計鄰近不是理解（[[dm-vlm]]）、KG 錯併一個節點會沿邊汙染整片（[[dm-multimodal-kg]]）。這些全是同一句話的變奏：**一個看起來對的答案，背後有一個沒被問清楚的選擇；在高風險場景，那個選擇就是對錯的分水嶺。** 這也是我整個研究方向（可信、可問責、可驗證的 AI）的立足點——不是讓模型更強，是讓它的每一步選擇都被問對、可溯源、被驗證。

::: en
**What this card does (one line):** collapse the 19 cards' individual choices into one shared sentence pattern, so that when handed any AI conclusion you know which question to ask first. See the table: regression (fit a line → which loss, change it and the line changes); logistic regression (output probability → where to draw the threshold, 0.5? 0.9?); similarity (compute distance → which ruler, Euclidean? cosine? opposite conclusions); anomaly detection (catch outliers → what counts as normal, contaminate it and all skews); attention (look across distance → weights are "where it read", not "why"); BERT/LLM (generate → next-token probability ≠ fact, confidently bluffs); interpretability (give a reason → global weight or local contribution, opposite answers); data attribution (trace → which training example, a few hold up the whole output); VLM (compare cross-modal → alignment ≠ understanding, high score = statistical proximity); multimodal KG (connect relations → whether to merge into one node, a wrong merge propagates along edges). My synthesis: throughout the series I repeat one thing — surface and examine the choice behind each technique that gets taken for granted. Regression isn't "find the line" but "your chosen loss determines the line"; classification isn't "it judges" but "where you draw the threshold decides who's caught" ([[dm-logistic-regression]]); similarity isn't objective but "which ruler you use" ([[dm-fundamentals-similarity]]). In the later trust-and-accountability group the line matters more: attention's pretty weight map is "where it read" not "why" ([[dm-attention]]); the LLM's next-token probability isn't fact ([[dm-bert-llm]]); interpretability's "which feature matters" has two opposite answers ([[dm-interpretability]]); an output is often held up by a few examples ([[dm-data-attribution]]); a VLM's high alignment score is statistical proximity not understanding ([[dm-vlm]]); a KG's one wrong merge contaminates the neighborhood along edges ([[dm-multimodal-kg]]). All variations of one line: a plausible-looking answer hides an unexamined choice, and in high-stakes settings that choice is the watershed between right and wrong. This is the footing of my whole research direction (trustworthy, accountable, verifiable AI) — not making the model stronger, but making every choice it takes asked correctly, traceable, and verified.
:::

::: src
出處 Source：顏安孜，NYCU《資料探勘》全課程（卡 134–152 所依據的單元，作為學習引據）。本卡為作者對整個系列的統整與論述軸（「每個技術背後都有一個要先問清楚的選擇」「先問對問題再相信答案」），非特定論文結論；各技術原始出處見對應卡片的 ::: src。呼應站內 [[four-engineering-mindsets]]、[[x-driven-verification-discipline]]、[[attention-not-faithfulness]]、[[algocoach-graphrag]]。Course cited as reference only; the synthesis is the author's.
:::

---

## 為什麼重要 · Why it matters

**實際演練——一個 RAG 系統答錯了，沿這條主線逐層追責**。情境：使用者問「小龍蝦的棲地？」，一個多模態 RAG 系統自信地回答「海水」——錯了（小龍蝦住淡水）。這個錯從哪來？沿著 19 張卡的主線，一層一層問下去，每一層都對應一張卡——

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 360" width="100%" role="img" aria-label="一個RAG答錯小龍蝦棲地海水,沿主線逐層追責。第1層VLM151對齊:螃蟹圖對齊0.96被當小龍蝦。第2層KG152合併:門檻0.95誤併,海水棲地汙染節點。第3層資料歸因149:哪筆資料造成,溯源到那筆錯併。第4層BERT/LLM145:LLM拿到汙染脈絡自信講成事實。第5層Agentic150:沒有每步驗證閘門攔下。結論:每層都是一個沒問清楚的選擇,主線=先問對問題再相信答案。">
<rect x="0" y="0" width="700" height="360" rx="16" fill="#0F1535"/>
<text x="350" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15.5" font-weight="700">「小龍蝦棲地？」→ RAG 答「海水」✗ → 逐層追責</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="11">
<rect x="26" y="44" width="648" height="46" rx="8" fill="#2A1618" stroke="#E74238" stroke-width="1.6"/>
<text x="40" y="64" fill="#E74238" font-weight="700">第 1 層 · 對齊（VLM 151）</text>
<text x="40" y="82" fill="#C8D0E8">螃蟹圖對齊小龍蝦 cos=0.96 → 被當成同一個東西（對齊≠理解）</text>
<rect x="26" y="96" width="648" height="46" rx="8" fill="#2A1618" stroke="#E74238" stroke-width="1.6"/>
<text x="40" y="116" fill="#E74238" font-weight="700">第 2 層 · 合併（多模態 KG 152）</text>
<text x="40" y="134" fill="#C8D0E8">門檻 θ=0.95 → 誤併成一節點 → 螃蟹的「棲地=海水」汙染小龍蝦</text>
<rect x="26" y="148" width="648" height="46" rx="8" fill="#2A2410" stroke="#F2C14E" stroke-width="1.6"/>
<text x="40" y="168" fill="#F2C14E" font-weight="700">第 3 層 · 溯源（資料歸因 149）</text>
<text x="40" y="186" fill="#C8D0E8">哪筆資料造成？→ 指回那筆錯併的邊（少數幾筆主導輸出）</text>
<rect x="26" y="200" width="648" height="46" rx="8" fill="#2A2410" stroke="#F2C14E" stroke-width="1.6"/>
<text x="40" y="220" fill="#F2C14E" font-weight="700">第 4 層 · 生成（BERT/LLM 145）</text>
<text x="40" y="238" fill="#C8D0E8">LLM 拿到被汙染的脈絡 → 自信地把「海水」講成事實（會胡說）</text>
<rect x="26" y="252" width="648" height="46" rx="8" fill="#10261A" stroke="#34C759" stroke-width="1.8"/>
<text x="40" y="272" fill="#34C759" font-weight="700">第 5 層 · 驗證（Agentic ML 150）</text>
<text x="40" y="290" fill="#C8D0E8">沒有「每步驗證閘門」去反事實查 → 錯誤一路放行到使用者</text>
</g>
<text x="350" y="326" text-anchor="middle" fill="#F2C14E" font-size="12.5" font-weight="700">每一層都是「一個沒被問清楚的選擇」——這就是主線</text>
<text x="350" y="348" text-anchor="middle" fill="#C8D0E8" font-size="11">修對任何一層（門檻／驗證閘門／溯源）都能攔下這個錯</text>
</svg>
<figcaption>↑ 一個多模態 RAG 把「小龍蝦棲地」答成「海水」，沿主線**逐層追責**：<strong>① 對齊</strong>——螃蟹圖對齊小龍蝦 cos=0.96 被當同一物（[[dm-vlm]]，對齊≠理解）；<strong>② 合併</strong>——KG 門檻 θ=0.95 誤併成一節點，螃蟹的「海水棲地」汙染過來（[[dm-multimodal-kg]]）；<strong>③ 溯源</strong>——問「哪筆資料造成」，指回那筆錯併的邊（[[dm-data-attribution]]）；<strong>④ 生成</strong>——LLM 拿到被汙染的脈絡，自信把「海水」講成事實（[[dm-bert-llm]]，會胡說）；<strong>⑤ 驗證</strong>——沒有每步驗證閘門去反事實查，錯誤一路放行（[[dm-agentic-ml]]）。**每一層都是一個沒被問清楚的「選擇」**；而且修對**任何一層**（把門檻調對、加一道驗證閘門、讓邊可溯源）都能攔下這個錯。這就是主線的威力：它讓一個模糊的「AI 答錯了」變成**可定位、可問責、可修**的五個具體決策點。<span class="en">A multimodal RAG answers "crayfish habitat" as "seawater", traced layer by layer: (1) alignment — crab image aligns to crayfish at cos=0.96 and is treated as the same ([[dm-vlm]], alignment≠understanding); (2) merge — the KG threshold θ=0.95 wrongly merges into one node, crab's "seawater habitat" contaminates it ([[dm-multimodal-kg]]); (3) trace — ask "which data caused it", pointing back to the wrongly-merged edge ([[dm-data-attribution]]); (4) generation — the LLM takes the contaminated context and confidently states "seawater" as fact ([[dm-bert-llm]], it bluffs); (5) verification — no per-step gate counterfactually checks, so the error passes straight to the user ([[dm-agentic-ml]]). Every layer is an unexamined choice; and fixing any one layer (set the threshold right, add a verification gate, make edges traceable) catches the error. That's the power of the through-line: it turns a vague "the AI got it wrong" into five concrete, locatable, accountable, fixable decision points.</span></figcaption>
</figure>

> **這張卡要你帶走的，是一個看 AI 的姿勢**：①**別被一個流暢的答案收買**——它背後是一串選擇（用哪個損失、門檻畫哪、對齊到哪、合不合併、驗不驗證），每一個都可能是錯對的分水嶺。這是整個系列的脊椎，從 [[dm-regression]] 的損失一路長到 [[dm-multimodal-kg]] 的合併門檻。②**出錯時，沿主線逐層追責**——像上面那樣，把「AI 答錯了」拆成五個具體決策點，就從「玄學」變成「工程」：可定位、可問責、可修。這正是我做可信 AI 的方法，不是信或不信，是**把每一步的選擇攤開來驗**。③**可信不是模型的屬性，是系統的紀律**——最強的模型配上沒問清楚的選擇，一樣會自信地錯；反過來，把門檻問對、加上驗證閘門、讓每條結論可溯源，一個普通模型也能交出可信的答案（這就是 [[dm-agentic-ml]] 的 harness、[[four-engineering-mindsets]] 的槓桿）。**整個資料探勘系列收束成一句話**：模型會算、會生成、會自信胡說，而這 19 張卡教你的不是「哪個模型最強」，是**每拿到一個答案，先問那個被藏起來的選擇問對了沒——先問對問題，再相信答案。** 這一句，就是我整個研究與工作的北極星。

::: en
**What this card leaves you with is a stance for looking at AI:** (1) Don't be bought by a fluent answer — behind it is a chain of choices (which loss, where the threshold, which alignment space, whether to merge, whether to verify), each a watershed between right and wrong. This is the series' spine, growing from [[dm-regression]]'s loss to [[dm-multimodal-kg]]'s merge threshold. (2) When something breaks, trace accountability along the line — as above, splitting "the AI got it wrong" into five concrete decision points turns mysticism into engineering: locatable, accountable, fixable. This is my method for trustworthy AI — not trust or distrust, but laying every step's choice open to verification. (3) Trustworthiness isn't a property of the model but a discipline of the system — the strongest model with unexamined choices still confidently errs; conversely, ask the threshold correctly, add a verification gate, make every conclusion traceable, and an ordinary model can deliver a trustworthy answer (that's [[dm-agentic-ml]]'s harness, [[four-engineering-mindsets]]'s leverage). The whole data-mining series collapses into one line: models compute, generate, and confidently bluff, and what these 19 cards teach isn't "which model is strongest" but — on receiving any answer, first ask whether the hidden choice was asked correctly — ask the right question first, then trust the answer. That line is the north star of my whole research and work.
:::

::: src
出處 Source：追責情境（螃蟹對齊 0.96 → KG 門檻 0.95 誤併 → 海水棲地汙染 → LLM 生成 → 無驗證閘門）為作者自建，數值沿用卡 151／152 可驗範例。各層技術原始出處見對應卡片。本卡論述軸（「逐層追責」「先問對問題再相信答案」）為作者統整。The accountability scenario is author-constructed, reusing the verifiable numbers from cards 151/152; the framing is the author's.
:::

---

## 一句話帶走 · One line to take away

**資料探勘這 19 張卡（134–152）不是 19 個互不相干的技術，而是同一條主線的切面：每一個模型、每一個結論背後，都先藏著一個你必須問清楚的「選擇」——用哪個損失、門檻畫哪、用哪把尺、看哪個特徵、哪筆資料、對齊到哪、合不合併、驗不驗證；沒問清楚，分數再漂亮都可能是錯的。出錯時沿這條線逐層追責（像 RAG 答錯「小龍蝦棲地」可拆成對齊→合併→溯源→生成→驗證五個決策點），AI 的錯就從玄學變成可定位、可問責、可修的工程。整個系列的北極星：先問對問題，再相信答案。**

::: en
**These 19 data-mining cards (134–152) aren't 19 unrelated techniques but facets of one through-line: behind every model and conclusion hides a choice you must pin down — which loss, where the threshold, which ruler, which feature, which data, which alignment space, whether to merge, whether to verify; leave it unexamined and the prettiest score can still be wrong. When something breaks, trace accountability along the line (a RAG mis-answering "crayfish habitat" splits into alignment→merge→trace→generation→verification, five decision points), turning the AI's error from mysticism into locatable, accountable, fixable engineering. The series' north star: ask the right question first, then trust the answer.**
:::
