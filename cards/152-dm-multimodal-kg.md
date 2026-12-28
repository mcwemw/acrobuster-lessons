---
id: "152"
slug: dm-multimodal-kg
tag: 資料探勘
title: "資料探勘・多模態知識圖譜——把圖、文、結構化實體對齊成同一個節點，但對齊錯一個，錯誤會沿著邊傳播汙染整張圖"
title_en: "Data Mining · Multimodal Knowledge Graphs — Aligning Image, Text, and Structured Entities into Shared Nodes, but One Wrong Alignment Propagates Error Across the Whole Graph"
title_short: 資料探勘・多模態 KG
summary: 我的統整觀點，也是整個資料探勘系列的收尾：前面每一張都在處理「一筆資料、一次預測」；知識圖譜把視角換成「實體之間的關係」，而多模態 KG 再往前一步——把**圖片裡的實體、文字裡的實體、資料庫裡的實體，對齊成同一個節點**，再用關係邊連起來，這樣檢索就能跨模態走（看到一張圖→找到它是哪個實體→沿邊走到它的文字事實）。但這裡有個我想點破的脆弱點：**要不要把兩個東西當成「同一個節點」，是靠一個對齊門檻 θ 決定的**，而上一張（VLM）已經證明「螃蟹」和「小龍蝦」的對齊分數高達 0.96。我會用可手算的例子示範：門檻設 0.97，螃蟹和小龍蝦分開（正確）；門檻設 0.95，兩者被**錯誤合併成同一個節點**——於是螃蟹的「棲地＝海水」「有大螯」這些邊，全部汙染到小龍蝦節點上，查「小龍蝦的棲地」就錯誤回傳海水，而且這個錯會沿著邊**傳播**到每一個經過這個節點的多跳查詢。這把整個系列收束成一句話：**圖讓你把關係連起來、跨模態檢索變可能，但一個對齊錯誤就像一筆壞資料一樣會沿結構擴散；所以 KG 的價值不在連得多，而在每一個節點與邊都對齊正確、可溯源、可驗證。**
summary_en: "My unifying view, and the finale of the whole data-mining series: every prior card handled 'one datapoint, one prediction'; a knowledge graph shifts the view to relations between entities, and a multimodal KG goes one step further — aligning the entity in an image, the entity in text, and the entity in a database into one shared node, then connecting them with typed relation edges, so retrieval can traverse across modalities (see an image → find which entity it is → walk edges to its textual facts). But here is the fragility I want to expose: whether two things count as 'the same node' is decided by an alignment threshold θ, and the previous card (VLM) already showed 'crab' and 'crayfish' align at 0.96. I show with a hand-computable example: set the threshold at 0.97 and crab and crayfish stay separate (correct); set it at 0.95 and they are wrongly merged into one node — so crab's edges like 'habitat = seawater' and 'has large claws' all contaminate the crayfish node, a query for 'crayfish's habitat' wrongly returns seawater, and this error propagates along edges to every multi-hop query passing through that node. This collapses the whole series into one line: a graph lets you connect relations and makes cross-modal retrieval possible, but a single alignment error spreads along the structure like one bad datapoint; so a KG's value isn't how much it connects but that every node and edge is correctly aligned, traceable, and verifiable."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 680 320" width="100%" role="img" aria-label="多模態知識圖譜。圖片實體、文字實體、資料庫實體,各自對齊到同一個共享節點(小龍蝦),再用關係邊棲地、食物、天敵連到其他節點。跨模態檢索:看到一張圖,找到它是哪個節點,沿邊走到文字事實。底部:對齊靠門檻θ決定,錯併一個節點,錯誤沿邊傳播。">
<rect x="0" y="0" width="680" height="320" rx="16" fill="#0F1535"/>
<text x="340" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">把三種模態的實體，對齊成同一個節點</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="10.5">
<!-- three sources -->
<rect x="28" y="54" width="120" height="34" rx="7" fill="#122A44" stroke="#1E88E5" stroke-width="1.5"/><text x="88" y="76" text-anchor="middle" fill="#C8D0E8">🦞 圖片實體</text>
<rect x="28" y="98" width="120" height="34" rx="7" fill="#2A2410" stroke="#F2C14E" stroke-width="1.5"/><text x="88" y="120" text-anchor="middle" fill="#C8D0E8">「小龍蝦」文字</text>
<rect x="28" y="142" width="120" height="34" rx="7" fill="#10261A" stroke="#34C759" stroke-width="1.5"/><text x="88" y="164" text-anchor="middle" fill="#C8D0E8">DB: id=4201</text>
<!-- shared node -->
<circle cx="320" cy="115" r="44" fill="#182046" stroke="#F2C14E" stroke-width="2.5"/>
<text x="320" y="110" text-anchor="middle" fill="#F2C14E" font-size="12" font-weight="700">小龍蝦</text>
<text x="320" y="126" text-anchor="middle" fill="#8892b0" font-size="9">同一節點</text>
<line x1="148" y1="71" x2="282" y2="100" stroke="#1E88E5" stroke-width="2" marker-end="url(#a3)"/>
<line x1="148" y1="115" x2="276" y2="115" stroke="#F2C14E" stroke-width="2" marker-end="url(#a3)"/>
<line x1="148" y1="159" x2="282" y2="132" stroke="#34C759" stroke-width="2" marker-end="url(#a3)"/>
<text x="210" y="80" fill="#8892b0" font-size="9">對齊</text>
<!-- relation edges -->
<circle cx="520" cy="66" r="30" fill="#122A44" stroke="#8892b0"/><text x="520" y="70" text-anchor="middle" fill="#C8D0E8" font-size="10">淡水</text>
<circle cx="560" cy="150" r="30" fill="#122A44" stroke="#8892b0"/><text x="560" y="154" text-anchor="middle" fill="#C8D0E8" font-size="10">藻類</text>
<line x1="362" y1="100" x2="492" y2="72" stroke="#34C759" stroke-width="2" marker-end="url(#a3)"/><text x="420" y="78" fill="#34C759" font-size="9">棲地</text>
<line x1="362" y1="128" x2="532" y2="148" stroke="#1E88E5" stroke-width="2" marker-end="url(#a3)"/><text x="430" y="150" fill="#1E88E5" font-size="9">食物</text>
</g>
<rect x="40" y="192" width="600" height="46" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="340" y="213" text-anchor="middle" fill="#1E88E5" font-family="Helvetica,Arial,sans-serif" font-size="11.5" font-weight="700">跨模態檢索：看到一張圖 → 找到它是哪個節點 → 沿關係邊走到文字事實</text>
<text x="340" y="230" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">圖、文、結構化資料在同一張圖上互通</text>
<rect x="40" y="248" width="600" height="54" rx="10" fill="#2A1618" stroke="#E74238" stroke-width="2"/>
<text x="340" y="270" text-anchor="middle" fill="#E74238" font-family="Helvetica,Arial,sans-serif" font-size="11.5" font-weight="700">⚠ 對齊靠一個門檻 θ 決定；錯併一個節點，錯誤沿邊傳播</text>
<text x="340" y="291" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">把「螃蟹」當成「小龍蝦」→ 牠的邊全汙染過來</text>
<defs><marker id="a3" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#8892b0"/></marker></defs>
</svg>
<figcaption><strong>多模態知識圖譜</strong>把不同模態的實體——一張圖裡的小龍蝦、一段文字裡的「小龍蝦」、資料庫裡的 id=4201——**對齊成同一個節點**，再用關係邊（棲地→淡水、食物→藻類）連到其他節點。好處是**跨模態檢索**：看到一張圖，就能找到它對應的節點，再沿邊走到它的文字事實。但紅框是關鍵脆弱點：**兩個東西要不要當成「同一個節點」，是靠一個對齊門檻 θ 決定的**；一旦把「螃蟹」錯當成「小龍蝦」，螃蟹的邊就全部汙染過來。<span class="en">A multimodal knowledge graph aligns entities from different modalities — a crayfish in an image, "crayfish" in text, id=4201 in a database — into one shared node, then connects it with typed relation edges (habitat→freshwater, food→algae). The benefit is cross-modal retrieval: see an image, find its node, walk edges to its textual facts. But the red box is the key fragility: whether two things count as "the same node" is decided by an alignment threshold θ; misjudge "crab" as "crayfish" and all of crab's edges contaminate the node.</span></figcaption>
</figure>

**多模態 KG 在做什麼（一行定義）**：把圖、文、結構化資料裡指向同一真實事物的實體合併成一個節點，用關係邊織成一張可跨模態查詢的圖。它的能力與風險是一體兩面——

| 面向 | 做什麼 / 會怎樣 | 關鍵依賴 |
|---|---|---|
| 跨模態檢索 | 從圖找到節點，沿邊取文字事實（反向亦然） | 實體對齊正確 |
| 多跳推理 | 經過好幾個節點回答複雜問題 | 每一跳的節點與邊都對 |
| 錯誤傳播（風險） | 一個錯併的節點，汙染所有連到它的邊 | 對齊門檻 θ 設對 |
| 可問責 | 每條事實能溯源回「來自哪個模態、哪筆來源」 | 邊帶出處（provenance） |

> 我的統整，也是這整個系列的收尾：從 [[dm-regression]] 到 [[dm-bert-llm]] 到 [[dm-vlm]]，我們一路在處理「一筆資料、一次預測」。知識圖譜換了一個視角——不看單點，看**實體之間的關係**（這也是 [[dm-gnn]] 的世界）。多模態 KG 再把這個關係網從單一模態擴到跨模態：把圖裡、文字裡、資料庫裡**指向同一事物**的實體對齊成**同一個節點**，於是「看圖找事實」「用文字搜圖」「多跳推理」都變成在同一張圖上走邊。這很強，但我想點破它真正的命門：**整張圖的正確性，押在『實體對齊』這一步上**，而對齊就是上一張 [[dm-vlm]] 的 cosine＋一個門檻——而我們已經知道「螃蟹」和「小龍蝦」的對齊分數高達 0.96。門檻設錯一點，兩個節點就被錯誤合併；一旦合併，錯誤不會只停在那個節點，它會**沿著邊傳播**到每一個經過它的查詢——這正是 [[dm-gnn]] 訊息傳遞的陰暗面，也是 [[dm-data-attribution]]「少數幾筆壞資料主導整個輸出」在圖結構上的版本。所以我對 KG 的立場很一致：**價值不在連得多，而在每個節點對齊正確、每條邊可溯源、每個結論可驗證**——這就是我做 Graph-RAG、做可信檢索一路堅持的事。

::: en
**What a multimodal KG does (one line):** merge entities from image, text, and structured data that refer to the same real thing into one node, and weave typed relation edges into a graph you can query across modalities. Its power and risk are two sides of one coin: cross-modal retrieval (find a node from an image, walk edges to textual facts, and vice versa — needs correct entity alignment); multi-hop reasoning (answer complex questions through several nodes — needs every hop's node and edge correct); error propagation as a risk (one wrongly merged node contaminates all edges attached to it — needs the alignment threshold θ set right); accountability (every fact traceable back to which modality and source — needs edges to carry provenance). My synthesis, and the finale of the series: from [[dm-regression]] to [[dm-bert-llm]] to [[dm-vlm]] we handled "one datapoint, one prediction." A knowledge graph shifts the view to relations between entities (the world of [[dm-gnn]]). A multimodal KG extends that relation web from one modality to cross-modal: align entities from image, text, and database that point to the same thing into one node, so "find facts from an image", "search images by text", and "multi-hop reasoning" all become walking edges on one graph. Powerful, but its true weak point: the whole graph's correctness rests on the entity-alignment step, and alignment is the previous card's ([[dm-vlm]]) cosine plus a threshold — and we already know "crab" and "crayfish" align at 0.96. Set the threshold slightly wrong and two nodes are merged in error; once merged, the error doesn't stay local — it propagates along edges to every query passing through it, the dark side of [[dm-gnn]]'s message passing and the graph-structure version of [[dm-data-attribution]]'s "a few bad points dominate the whole output." So my stance on KGs is consistent: value isn't how much it connects but that every node is correctly aligned, every edge traceable, every conclusion verifiable — exactly what I hold to in building Graph-RAG and trustworthy retrieval.
:::

::: src
出處 Source：顏安孜，NYCU《資料探勘》知識圖譜／多模態單元（課程影片／講義，作為學習引據）。知識圖譜嵌入 TransE 見 Bordes et al. (NeurIPS 2013)；實體對齊綜述見 Zhang et al. (VLDB J. 2022)；多模態 KG 綜述見 Zhu et al. (2022, arXiv:2202.05786)。「實體對齊門檻決定全圖正確性、錯併沿邊傳播、KG 價值在可溯源可驗證」為作者的論述軸與統整，呼應站內 [[algocoach-graphrag]]、[[attention-not-faithfulness]]。Course material cited as reference only; the framing is the author's.
:::

---

## 為什麼重要 · Why it matters

**實際演練——一個對齊門檻決定全圖對錯，錯併一個節點就汙染整片（可手算）**。沿用上一張 [[dm-vlm]] 的對齊分數：小龍蝦圖和「螃蟹」的 cosine ＝ **0.96**。我們要決定：螃蟹和小龍蝦，是不是**同一個節點**？規則是「對齊分數 ≥ 門檻 θ 就合併」。看門檻設不同值會發生什麼——

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 330" width="100%" role="img" aria-label="對齊門檻決定全圖。螃蟹-小龍蝦cos0.96。門檻0.97:0.96小於0.97不合併,兩節點分開,查小龍蝦棲地正確回傳淡水。門檻0.95:0.96大於等於0.95錯誤合併,螃蟹的棲地海水、有大螯汙染小龍蝦節點,查小龍蝦棲地錯誤回傳淡水加海水,且沿邊傳播到所有經過此節點的多跳查詢。三劍客:IKARI定對齊門檻守可溯源、5A10決定合不合併、Manten建節點連邊跑查詢。">
<rect x="0" y="0" width="700" height="330" rx="16" fill="#0F1535"/>
<text x="350" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">螃蟹 vs 小龍蝦 對齊 = 0.96，合不合併看門檻 θ</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="11">
<!-- theta 0.97 correct -->
<rect x="24" y="46" width="320" height="156" rx="10" fill="#10261A" stroke="#34C759" stroke-width="2"/>
<text x="184" y="68" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">門檻 θ = 0.97</text>
<text x="42" y="92" fill="#F5F7FC">0.96 &lt; 0.97 → 不合併</text>
<text x="42" y="114" fill="#C8D0E8" font-size="10.5">🦞小龍蝦、🦀螃蟹 各自獨立節點</text>
<text x="42" y="140" fill="#F5F7FC">查「小龍蝦棲地」</text>
<text x="42" y="162" fill="#34C759" font-size="13" font-weight="700">→ 淡水 ✓（正確）</text>
<text x="42" y="186" fill="#C8D0E8" font-size="10">結構乾淨，事實可溯源</text>
<!-- theta 0.95 wrong -->
<rect x="356" y="46" width="320" height="156" rx="10" fill="#2A1618" stroke="#E74238" stroke-width="2"/>
<text x="516" y="68" text-anchor="middle" fill="#E74238" font-size="13" font-weight="700">門檻 θ = 0.95</text>
<text x="374" y="92" fill="#F5F7FC">0.96 ≥ 0.95 → 錯誤合併</text>
<text x="374" y="114" fill="#C8D0E8" font-size="10.5">🦀的邊灌進🦞節點：棲地=海水、有大螯</text>
<text x="374" y="140" fill="#F5F7FC">查「小龍蝦棲地」</text>
<text x="374" y="162" fill="#E74238" font-size="13" font-weight="700">→ 淡水 + 海水 ✗（汙染）</text>
<text x="374" y="186" fill="#E74238" font-size="10">錯誤沿邊傳到每個經過此節點的查詢</text>
</g>
<text x="350" y="228" text-anchor="middle" fill="#F2C14E" font-size="12.5" font-weight="700">差 0.02 的門檻 → 一個全對、一個把整片鄰域汙染</text>
<image href="../assets/acro-ikari.png" x="34" y="246" width="44" height="48"/>
<text x="26" y="292" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">IKARI：定對齊門檻·守可溯源</text>
<image href="../assets/acro-5a10.png" x="300" y="246" width="48" height="48"/>
<text x="292" y="292" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">5A10：決定合不合併</text>
<image href="../assets/acro-manten.png" x="556" y="246" width="50" height="48"/>
<text x="548" y="292" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">Manten：建節點·連邊·跑查詢</text>
</svg>
<figcaption>↑ 螃蟹和小龍蝦的對齊分數 ＝ 0.96（來自 [[dm-vlm]]）。<strong>門檻 θ=0.97</strong>：0.96 &lt; 0.97 → **不合併**，兩者各自獨立；查「小龍蝦棲地」正確回傳 <strong>淡水 ✓</strong>，結構乾淨、事實可溯源。<strong>門檻 θ=0.95</strong>：0.96 ≥ 0.95 → **錯誤合併成同一個節點**；螃蟹的邊（棲地＝海水、有大螯）全灌進小龍蝦節點，查「小龍蝦棲地」回傳 <strong>淡水＋海水 ✗</strong>，而且這個錯會沿著邊**傳播**到每一個經過這個節點的多跳查詢（例如「和小龍蝦同棲地的動物」就會錯誤納入一堆海水生物）。<strong>只差 0.02 的門檻，一個全對、一個把整片鄰域汙染</strong>——這就是多模態 KG 的命門。每一步都能自己驗。<span class="en">Crab and crayfish align at 0.96 (from [[dm-vlm]]). Threshold θ=0.97: 0.96 < 0.97 → not merged, both independent; "crayfish's habitat" correctly returns freshwater ✓, clean structure, traceable facts. Threshold θ=0.95: 0.96 ≥ 0.95 → wrongly merged into one node; crab's edges (habitat=seawater, has large claws) all pour into the crayfish node, "crayfish's habitat" returns freshwater+seawater ✗, and this error propagates along edges to every multi-hop query through that node (e.g. "animals sharing crayfish's habitat" wrongly pulls in many sea creatures). A threshold just 0.02 apart — one all-correct, one contaminating the whole neighborhood — is the weak point of a multimodal KG. Every step checks out.</span></figcaption>
</figure>

> **這個例子能教你三件事，也替整個系列收尾**：①**多模態 KG 的正確性，押在『實體對齊』這一步**——而對齊就是 [[dm-vlm]] 的 cosine＋一個門檻 θ，和 [[dm-logistic-regression]] 的決策門檻、[[dm-fundamentals-similarity]] 的尺是同一件事：**先問『門檻設在哪、用哪把尺量』，整張圖才可信。** 門檻差 0.02，結果從全對變成汙染整片。②**錯誤會沿結構傳播，不是只壞一個點**——這是 [[dm-gnn]] 訊息傳遞的陰暗面：好處（鄰居資訊互通）和壞處（一個壞節點汙染鄰域）是同一個機制；也是 [[dm-data-attribution]]「少數幾筆壞資料主導輸出」在圖上的版本。所以 KG 不是連越多越好，**連錯一條邊的代價會被結構放大。** ③**KG 的價值在可溯源、可驗證，不在規模**——每條事實都該能回答「你來自哪個模態、哪筆來源」（provenance），這樣錯併才抓得回來、才問責得了。這正是我做 Graph-RAG（[[algocoach-graphrag]]）和可信檢索的核心主張。**收束整個資料探勘系列**：迴歸選損失、梯度定步伐、邏輯迴歸畫門檻、神經網路折邊界、異常偵測定義正常、RNN 壓記憶、注意力跨距離、Transformer 撐規模、BERT/LLM 分理解與生成（也會自信胡說）、GNN 把結構變特徵、推薦用相似的人補空格、可解釋性問哪個特徵、資料歸因問哪筆資料、agent 把模型放進會驗證的迴圈、VLM 把模態拉進同一空間——而多模態 KG 把這一切**接成一張可跨模態查詢、可溯源、可驗證的網**。一條主線貫穿始終：**先問對問題（哪把尺、哪個門檻、哪個為什麼、哪筆來源），再相信答案；真正可信的 AI，不是算得多快，是每一步都對齊正確、可溯源、被驗證過。**

::: en
**Three lessons from this example, closing the whole series:** (1) A multimodal KG's correctness rests on the entity-alignment step — and alignment is [[dm-vlm]]'s cosine plus a threshold θ, the same thing as [[dm-logistic-regression]]'s decision threshold and [[dm-fundamentals-similarity]]'s ruler: ask first "where's the threshold, which ruler" and the whole graph becomes trustworthy. A threshold 0.02 apart flips the result from all-correct to contaminating the neighborhood. (2) Error propagates along structure, not just one point — the dark side of [[dm-gnn]]'s message passing: the benefit (neighbors share information) and the harm (one bad node contaminates the neighborhood) are the same mechanism; also the graph version of [[dm-data-attribution]]'s "a few bad points dominate the output." So a KG isn't better the more it connects — the cost of one wrong edge is amplified by the structure. (3) A KG's value is in traceability and verifiability, not scale — every fact should answer "which modality, which source" (provenance), so a wrong merge can be caught and held accountable. Exactly my core claim in building Graph-RAG ([[algocoach-graphrag]]) and trustworthy retrieval. Closing the whole data-mining series: regression picks the loss, gradients set the step, logistic regression draws the threshold, neural nets fold boundaries, anomaly detection defines normal, RNNs squeeze memory, attention reaches across distance, the Transformer carries scale, BERT/LLM split understanding from generation (and confidently bluff), GNNs turn structure into features, recommenders fill blanks via similar people, interpretability asks which feature, data attribution asks which example, agents put the model in a verifying loop, VLMs pull modalities into one space — and the multimodal KG weaves it all into one cross-modal-queryable, traceable, verifiable web. One thread runs throughout: ask the right question first (which ruler, which threshold, which why, which source), then trust the answer; truly trustworthy AI isn't about computing fast but about every step being correctly aligned, traceable, and verified.
:::

::: src
出處 Source：worked example（沿用 cos 螃蟹-小龍蝦=0.96，門檻 0.97 不併、0.95 誤併，誤併後邊汙染與沿邊傳播）為作者自建，可逐一驗。TransE 見 Bordes et al. (2013)；實體對齊綜述見 Zhang et al. (2022)；多模態 KG 綜述見 Zhu et al. (2022)；課程單元（顏安孜《資料探勘》）為學習引據。The alignment score, thresholds, merge decisions, and propagation are author-constructed and verifiable.
:::

---

## 一句話帶走 · One line to take away

**多模態知識圖譜把圖、文、結構化裡指向同一事物的實體對齊成『同一個節點』、用關係邊連起來，讓檢索能跨模態走；但要不要合併是靠一個對齊門檻 θ 決定的——螃蟹和小龍蝦對齊 0.96，門檻 0.97 就分開（全對）、門檻 0.95 就錯併（螃蟹的『海水棲地』汙染小龍蝦節點，還沿邊傳播到所有多跳查詢）；差 0.02 就天差地遠，所以 KG 的價值不在連得多，而在每個節點對齊正確、每條邊可溯源、每個結論可驗證——這也是整個資料探勘系列的總結：先問對問題，再相信答案。**

::: en
**A multimodal knowledge graph aligns entities from image, text, and structured data that refer to the same thing into one node, connects them with relation edges, and lets retrieval traverse across modalities; but whether to merge is decided by an alignment threshold θ — crab and crayfish align at 0.96, so θ=0.97 keeps them separate (all correct) while θ=0.95 merges them in error (crab's 'seawater habitat' contaminates the crayfish node and propagates along edges to every multi-hop query); 0.02 apart is worlds apart, so a KG's value isn't how much it connects but that every node is correctly aligned, every edge traceable, every conclusion verifiable — the summary of the whole data-mining series: ask the right question first, then trust the answer.**
:::
