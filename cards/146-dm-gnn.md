---
id: "146"
slug: dm-gnn
tag: 資料探勘
title: "資料探勘・圖神經網路（GNN）——把『結構本身』變成特徵，但訊息傳太多輪，大家會被抹平成同一個樣子"
title_en: "Data Mining · Graph Neural Networks (GNN) — Turn Structure Itself Into a Feature, but Pass Messages Too Many Rounds and Everyone Blurs Into the Same Thing"
title_short: 資料探勘・GNN
summary: 我的統整觀點：前面每一張卡的資料，不是排成獨立的一列（回歸、分類），就是排成一條序列（RNN、Transformer）。但世界上很多資料天生是**關係網**——分子裡的原子鍵結、社群裡的朋友關係、知識圖裡的概念連結——它的意義有一大半藏在『誰連著誰』的結構裡。GNN 的核心想法樸素到可以一句話講完：**讓每個節點反覆地跟它的鄰居交換訊息、把鄰居的資訊聚合進自己（message passing）**，傳 k 輪，每個節點就看得到 k 步以內的鄰里長什麼樣——於是『結構』第一次直接變成了特徵。但同一個機制藏著一個很容易踩的坑：**傳太多輪，連通的節點會被平均到趨同，最後整張圖的節點都長一樣、再也分不出誰是誰（over-smoothing 過度平滑）**。我會用一個迷你蝦社群圖手算示範：三隻互為朋友的蝦一輪訊息傳遞後數值都收斂到 2、而一隻沒朋友的孤單蝦守在 10——結構被讀出來了；但再多傳幾輪，朋友圈就糊成一團。
summary_en: "My unifying view: every earlier card's data is either an independent row (regression, classification) or a sequence (RNN, Transformer). But much real data is a relational network — atom bonds in a molecule, friendships in a community, concept links in a knowledge graph — where much of the meaning lives in the structure of 'who connects to whom'. GNN's core idea fits in one sentence: let each node repeatedly exchange messages with its neighbors and aggregate their information into itself (message passing); pass k rounds and each node sees what its k-hop neighborhood looks like — so 'structure' becomes a feature directly for the first time. But the same mechanism hides an easy trap: pass too many rounds and connected nodes average toward sameness until every node in the graph looks identical and you can't tell them apart (over-smoothing). I show with a mini crayfish social graph: three mutually-friended crayfish all converge to 2 after one round of message passing, while a friendless lone crayfish stays at 10 — the structure is read out; but pass a few more rounds and the friend group blurs into one."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 680 320" width="100%" role="img" aria-label="GNN message passing:一張圖,節點A/B/C互相連成三角、D孤立。每個節點把鄰居的特徵聚合進自己,傳一輪=看到1步鄰居,傳k輪=看到k步。結構本身變成特徵。對比:前面模型要資料排成列或序列,GNN直接吃圖。警告:傳太多輪會over-smoothing、節點趨同。">
<rect x="0" y="0" width="680" height="320" rx="16" fill="#0F1535"/>
<text x="340" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">GNN＝每個節點反覆跟鄰居交換訊息</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- graph nodes -->
<line x1="150" y1="110" x2="270" y2="110" stroke="#8892b0" stroke-width="2"/>
<line x1="150" y1="110" x2="210" y2="210" stroke="#8892b0" stroke-width="2"/>
<line x1="270" y1="110" x2="210" y2="210" stroke="#8892b0" stroke-width="2"/>
<circle cx="150" cy="110" r="26" fill="#16351F" stroke="#34C759" stroke-width="2"/><text x="150" y="115" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">A</text>
<circle cx="270" cy="110" r="26" fill="#122A44" stroke="#1E88E5" stroke-width="2"/><text x="270" y="115" text-anchor="middle" fill="#1E88E5" font-size="13" font-weight="700">B</text>
<circle cx="210" cy="210" r="26" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/><text x="210" y="215" text-anchor="middle" fill="#F2C14E" font-size="13" font-weight="700">C</text>
<circle cx="420" cy="160" r="26" fill="#2A1618" stroke="#E74238" stroke-width="2"/><text x="420" y="165" text-anchor="middle" fill="#E74238" font-size="13" font-weight="700">D</text>
<text x="210" y="258" text-anchor="middle" fill="#8892b0" font-size="10">A·B·C 互為朋友（三角）</text>
<text x="420" y="200" text-anchor="middle" fill="#8892b0" font-size="10">D 沒朋友（孤立）</text>
<!-- message arrows -->
<g stroke="#34C759" stroke-width="1.5" fill="none" opacity="0.8">
<path d="M246 122 C210 135 180 128 170 124" marker-end="url(#g1)"/>
</g>
<defs><marker id="g1" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0 0 L5 3 L0 6 z" fill="#34C759"/></marker></defs>
<text x="205" y="98" fill="#34C759" font-size="9">把鄰居訊息聚合進自己</text>
<!-- right text -->
<rect x="480" y="70" width="180" height="180" rx="10" fill="#0B1020" stroke="#8892b0" stroke-width="1.5"/>
<text x="570" y="96" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">每輪 message passing</text>
<text x="498" y="124" fill="#C8D0E8" font-size="11">① 收集鄰居的特徵</text>
<text x="498" y="150" fill="#C8D0E8" font-size="11">② 聚合（平均／加總…）</text>
<text x="498" y="176" fill="#C8D0E8" font-size="11">③ 更新自己的特徵</text>
<text x="498" y="206" fill="#F2C14E" font-size="10">傳 k 輪＝看 k 步內鄰里</text>
<text x="498" y="228" fill="#E74238" font-size="10">⚠ 太多輪 → 大家趨同</text>
</g>
</svg>
<figcaption>GNN 直接把「圖」當輸入：每個節點（蝦）反覆地做三件事——<strong>收集鄰居的特徵 → 聚合 → 更新自己</strong>（這就是 message passing）。傳 1 輪，每個節點看得到直接鄰居；傳 k 輪，看得到 k 步以內的整片鄰里。於是「誰連著誰」這個**結構本身變成了特徵**。注意右下角的警告：傳太多輪，連在一起的節點會被平均到趨同——這是 GNN 的招牌陷阱 over-smoothing。<span class="en">A GNN takes the graph itself as input: each node (crayfish) repeatedly does three things — collect neighbors' features → aggregate → update itself (that's message passing). One round sees direct neighbors; k rounds see the whole k-hop neighborhood. So "who connects to whom" — the structure itself — becomes a feature. Note the bottom-right warning: pass too many rounds and connected nodes average toward sameness — GNN's signature trap, over-smoothing.</span></figcaption>
</figure>

**GNN 在做什麼（一行定義）**：對圖上每個節點，反覆地「聚合鄰居、更新自己」，讓結構變成可學的特徵。和前面模型的根本差別——

| | 前面的模型 | GNN |
|---|---|---|
| 資料形狀 | 獨立的列（回歸/分類）或序列（RNN/Transformer） | 圖：節點＋邊（關係網） |
| 結構怎麼用 | 得自己手工壓成特徵、或根本丟失 | 直接用 message passing 讀進來 |
| 一個運算單位 | 一列／一個 token | 一個節點＋它的鄰居 |
| 招牌陷阱 | 過擬合、梯度消失… | **over-smoothing（傳太多輪→節點趨同）** |

> 我的統整：GNN 常被歸類成「處理圖資料的那種深度學習」，好像是個小眾分支。但我想點出它真正補的洞——**前面所有模型都要求你先把世界壓成一列或一串，而很多東西的意義恰恰在被壓掉的那個『關係』裡**。分子的性質看鍵結、一個人的偏好看朋友圈、一個概念的意思看它在知識圖裡連到誰。GNN 讓你不必先破壞結構：它把每個節點的更新定義成『看看我的鄰居』，傳幾輪就等於看幾步遠。而且它跟前面是連著的——[[dm-attention]] 的注意力其實就是一種『學出權重的 message passing』（鄰居不是平均而是按相關性加權，這就是 GAT），一個節點聚合鄰居本質上是在做 [[dm-neural-network]]。但它也誠實地帶著自己的天花板：訊息傳越多輪、看得越遠，節點之間卻越像——**over-smoothing** 讓深層 GNN 把所有連通節點抹成同一個向量，反而分不出誰是誰。這跟我這條線一貫的立場一致：**能力（看更遠的結構）和代價（失去個體區辨）always 綁在一起，旋鈕（傳幾輪）在你手上。**

::: en
**What a GNN does (one line):** for each node on a graph, repeatedly "aggregate neighbors, update self", turning structure into a learnable feature. The fundamental difference from earlier models: their data is independent rows (regression/classification) or sequences (RNN/Transformer), whereas a GNN's is a graph of nodes and edges; they must hand-compress structure into features or lose it, while a GNN reads it directly via message passing; their unit is a row or a token, a GNN's is a node plus its neighbors; and their signature traps are overfitting/vanishing gradients, while a GNN's is over-smoothing (too many rounds → nodes converge). My unifying point: GNNs are filed as "deep learning for graph data", a niche branch. I'd stress the gap they fill — every earlier model demands you flatten the world into a row or a string, yet much meaning lives precisely in the relationships that flattening destroys. A molecule's properties come from its bonds, a person's taste from their friends, a concept's meaning from what it links to in a knowledge graph. A GNN lets you keep the structure: it defines each node's update as "look at my neighbors", and k rounds means looking k hops out. It also connects back — [[dm-attention]] is really "message passing with learned weights" (neighbors weighted by relevance rather than averaged — that's GAT), and a node aggregating neighbors is doing [[dm-neural-network]]. But it honestly carries its own ceiling: more rounds see farther, yet make nodes more alike — over-smoothing makes deep GNNs blur all connected nodes into one vector, losing who is who. Consistent with my whole line: capability (seeing farther structure) and cost (losing individual distinction) are always tied, and the knob (how many rounds) is in your hands.
:::

::: src
出處 Source：顏安孜，NYCU《資料探勘》圖神經網路（GNN）單元（課程影片／講義，作為學習引據）。message passing 與 GCN 見 Kipf & Welling, *Semi-Supervised Classification with GCNs* (ICLR 2017)；圖注意力（GAT）見 Veličković et al. (ICLR 2018)；over-smoothing 見 Li, Han & Wu (AAAI 2018)、Oono & Suzuki (2020)。「結構變特徵、注意力＝學權重的 message passing、over-smoothing 是代價」為作者的論述軸與統整。Course material cited as reference only; the framing is the author's.
:::

---

## 為什麼重要 · Why it matters

**實際演練——一輪訊息傳遞，朋友圈互相靠攏、孤單蝦守住自己**。一個迷你蝦社群圖，每隻蝦記一個「活躍度」數字：**A=4、B=2、C=0**（三隻互為朋友，連成三角），**D=10**（沒朋友，孤立）。做一輪 message passing，用最簡單的聚合：新值 = 自己與所有鄰居的平均。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 350" width="100%" role="img" aria-label="一輪message passing手算。A新值=mean(4,2,0)=2、B=mean(2,4,0)=2、C=mean(0,4,2)=2、D沒鄰居=10不變。三個朋友的活躍度互相靠攏到2(結構被讀出),孤單蝦D守在10(結構上是離群)。右側:再傳幾輪,ABC已趨同、繼續傳整張圖會糊成一團=over-smoothing。三劍客:IKARI定圖結構與輪數、5A10選聚合方式與傳幾輪、Manten算鄰居聚合更新。">
<rect x="0" y="0" width="700" height="350" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">一輪後：朋友圈 4/2/0 → 都變 2，孤單蝦守在 10</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="12">
<!-- before -->
<rect x="20" y="46" width="320" height="200" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="180" y="70" text-anchor="middle" fill="#1E88E5" font-size="13" font-weight="700">一輪 message passing（取平均）</text>
<text x="38" y="100" fill="#F5F7FC">A 新 = mean(自己4, B2, C0) = 6/3 = 2</text>
<text x="38" y="128" fill="#F5F7FC">B 新 = mean(自己2, A4, C0) = 6/3 = 2</text>
<text x="38" y="156" fill="#F5F7FC">C 新 = mean(自己0, A4, B2) = 6/3 = 2</text>
<text x="38" y="190" fill="#F5F7FC">D 新 = mean(自己10) = 10（沒鄰居）</text>
<text x="38" y="222" fill="#34C759" font-size="11" font-weight="700">朋友圈靠攏到 2；孤單蝦守住 10</text>
<!-- after / over-smoothing -->
<rect x="360" y="46" width="320" height="200" rx="10" fill="#2A1618" stroke="#E74238" stroke-width="2"/>
<text x="520" y="70" text-anchor="middle" fill="#E74238" font-size="13" font-weight="700">傳太多輪 → over-smoothing</text>
<text x="378" y="100" fill="#F5F7FC">1 輪：A,B,C = 2,2,2（剛好讀出社群）</text>
<text x="378" y="128" fill="#F5F7FC">再傳：A,B,C 已相同 → 永遠 2,2,2</text>
<text x="378" y="156" fill="#C8D0E8" font-size="11">大圖上繼續傳，連通節點全被</text>
<text x="378" y="178" fill="#C8D0E8" font-size="11">平均成同一個值</text>
<text x="378" y="212" fill="#E74238" font-size="11" font-weight="700">→ 節點再也分不出誰是誰</text>
<text x="378" y="234" fill="#C8D0E8" font-size="10">能力（看更遠）與代價（失去區辨）綁一起</text>
</g>
<image href="../assets/acro-ikari.png" x="30" y="258" width="44" height="52"/>
<text x="30" y="326" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">IKARI：定圖結構 · 守輪數</text>
<image href="../assets/acro-5a10.png" x="170" y="258" width="48" height="52"/>
<text x="170" y="326" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">5A10：選聚合方式·傳幾輪</text>
<image href="../assets/acro-manten.png" x="330" y="258" width="50" height="52"/>
<text x="330" y="326" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">Manten：算鄰居聚合·更新</text>
</svg>
<figcaption>↑ 一輪 message passing 後：互為朋友的 <strong>A(4)、B(2)、C(0) 全部靠攏到 2</strong>（各自＝自己與兩個鄰居的平均 6/3），而<strong>沒朋友的 D 守在 10</strong>（沒有鄰居可平均）。注意發生了什麼——<strong>「結構」被讀出來了</strong>：A、B、C 因為處在同一個緊密社群而變得相似，D 因為結構上孤立而維持自己的值（天生就是離群點）。這正是 GNN 的威力：不必手工描述「誰在社群裡」，message passing 自己把它變成特徵。但右邊是代價：A、B、C 一輪就已相同，<strong>再傳下去只會讓更大範圍的節點也被平均到一樣——over-smoothing</strong>，深層 GNN 把整片連通區糊成同一個向量，反而分不出個體。看更遠的能力和失去區辨的代價，永遠綁在「傳幾輪」這個旋鈕上。每個數字都能自己用平均驗。<span class="en">After one round of message passing: the mutual friends A(4), B(2), C(0) all converge to 2 (each = the mean of itself and its two neighbors, 6/3), while the friendless D stays at 10 (no neighbors to average). Note what happened — the structure is read out: A, B, C become similar because they sit in one tight community, while D keeps its own value because it's structurally isolated (an outlier by design). That's the power of a GNN: no need to hand-describe "who's in the community", message passing turns it into a feature. But the right side is the cost: A, B, C are already identical after one round, and passing further only averages an ever-larger set of nodes to the same value — over-smoothing — where a deep GNN blurs a whole connected region into one vector and loses individuals. The power to see farther and the cost of losing distinction are forever tied to the "how many rounds" knob. Every number checks out with the mean.</span></figcaption>
</figure>

> **這個小圖能教你三件事**：①**結構真的能自己變成特徵**——沒人告訴模型「A、B、C 是一個社群、D 是孤兒」，但一輪平均就讓這件事顯形（朋友圈趨同、孤點保持）。這就是 GNN 能做分子性質預測、詐騙環偵測、推薦、知識圖推理的底層原因：**關係即資訊**（呼應 [[dm-rnn]] 的『順序即資訊』——只是這裡的結構是圖、不是序列）。②**聚合方式與輪數是你的設計旋鈕**——取平均、加總還是取最大，會讓節點強調鄰居的不同面向；傳幾輪＝看多遠。③**over-smoothing 是必須正視的代價**——傳越多輪看得越遠，但連通節點越像，深到一定程度全圖節點糊成一片、反而廢掉。所以 GNN 通常只堆 2～3 層，不像 [[dm-transformer]] 動輒幾十層。這又回到我（可信 AI）一直講的那句：**能力和代價是綁在一起的**，而且在 GNN 這裡特別赤裸——你想看更遠的結構，就得付出『看不清個體』的代價，沒有免費的深度。回歸選損失、邏輯迴歸畫門檻、Transformer 撐規模，而 GNN 告訴你：**有些資料的靈魂在關係裡，但把關係傳得太遠，靈魂就被抹平了。**

::: en
**Three lessons from this small graph:** (1) structure really does become a feature on its own — nobody told the model "A, B, C are a community and D is an orphan", yet one round of averaging reveals it (the friend group converges, the lone node holds). That's why GNNs do molecular property prediction, fraud-ring detection, recommendation and knowledge-graph reasoning: relationship is information (echoing [[dm-rnn]]'s "order is information" — only here the structure is a graph, not a sequence). (2) Aggregation and round count are your design knobs — mean, sum or max emphasize different facets of the neighborhood; the number of rounds is how far you see. (3) Over-smoothing is a cost you must face — more rounds see farther but make connected nodes more alike, and deep enough the whole graph blurs into one and becomes useless, which is why GNNs usually stack only 2–3 layers, unlike [[dm-transformer]]'s dozens. Back to my trustworthy-AI refrain: capability and cost are tied, and nakedly so here — to see farther structure you pay in "can't see individuals", there's no free depth. Regression picks the loss, logistic regression draws the threshold, the Transformer carries scale — and the GNN tells you: some data's soul is in its relationships, but pass those relationships too far and the soul is smoothed away.
:::

::: src
出處 Source：worked example（圖 A4/B2/C0 三角＋D10 孤立、一輪平均聚合的全部新值 A=B=C=2、D=10）為作者自建，可逐一驗算（mean(4,2,0)=2 等）。message passing／GCN 見 Kipf & Welling (2017)；over-smoothing 見 Li, Han & Wu (2018)、Oono & Suzuki (2020)；課程單元（顏安孜《資料探勘》GNN）為學習引據。Graph, features and all aggregated values are author-constructed and verifiable.
:::

---

## 一句話帶走 · One line to take away

**很多資料天生是關係網（分子、社群、知識圖），GNN 讓每個節點反覆跟鄰居交換訊息、把『結構本身』變成特徵——一輪平均就讓互為朋友的 4/2/0 都靠攏到 2、孤單蝦守在 10，社群與離群自己現形；但傳太多輪，連通節點會被抹平成同一個樣子（over-smoothing），所以看更遠的能力和失去個體區辨的代價，永遠綁在『傳幾輪』這個旋鈕上。**

::: en
**Much data is inherently a relational network (molecules, communities, knowledge graphs), and a GNN lets each node repeatedly exchange messages with its neighbors, turning structure itself into a feature — one round of averaging pulls the mutual friends 4/2/0 all to 2 while the lone crayfish stays at 10, so community and outlier surface on their own; but pass too many rounds and connected nodes blur into the same thing (over-smoothing), so the power to see farther and the cost of losing individual distinction are forever tied to the "how many rounds" knob.**
:::
