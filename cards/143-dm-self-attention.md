---
id: "143"
slug: dm-self-attention
tag: 資料探勘
title: "資料探勘・自注意力（Self-Attention）——整句話同時彼此互查一次，每個字就變成『它在這句話裡的意思』"
title_en: "Data Mining · Self-Attention — The Whole Sentence Queries Itself in One Pass, and Each Word Becomes 'What It Means in This Sentence'"
title_short: 資料探勘・自注意力
summary: 我的統整觀點：上一張 [[dm-attention]] 是一個外來的 Query（像代名詞「它」）去查一串東西。自注意力只改一件事，但這一改就成了 Transformer 的引擎——**讓序列查自己**：句子裡每個字同時扮演 Query、Key、Value 三種角色，一次平行地讓每個字去看（包含自己在內的）所有字，再把相關的內容加權吸收進來。結果是：每個字的向量從「字典裡的死意思」被就地改寫成**「它在這個句子脈絡裡的活意思」**（同一個「大」，在「大螯」和「大海」裡會吸到不同鄰居、變成不同向量）。而且因為所有字是平行互查、不必像 [[dm-rnn]] 排隊，長句也一步到位。但這份平行有個藏起來的副作用：自注意力本質上是**集合運算、不管順序**——把句子的字打亂，算出來一模一樣。所以得額外把位置資訊（positional encoding）加回去，才接得住 [[dm-rnn]] 講的「順序即資訊」。我會用「蝦·螯·大」示範「大」這個字如何靠自注意力把 0.665 的注意力綁到「螯」、就地變成「大螯」的意思，每個數字可手算。
summary_en: "My unifying view: the previous card [[dm-attention]] had an external Query (like the pronoun 'it') search a sequence. Self-attention changes just one thing, and that one change becomes the Transformer's engine — **let the sequence query itself**: every word in the sentence plays Query, Key and Value at once, and in one parallel pass each word looks at all words (itself included) and absorbs the relevant content as a weighted sum. The result: each word's vector is rewritten in place from its 'dead dictionary meaning' into **'its live meaning in this sentence's context'** (the same 'big' absorbs different neighbours in 'big claw' versus 'big sea' and becomes a different vector). And because all words query in parallel — no queue like [[dm-rnn]] — even a long sentence is done in one step. But this parallelism hides a side effect: self-attention is essentially a **set operation that ignores order** — shuffle the words and the result is identical. So positional encoding must be added back to honor [[dm-rnn]]'s 'order is information'. I show with 'crayfish · claw · big' how the word 'big' uses self-attention to bind 0.665 of its attention to 'claw' and becomes 'big-claw' in place, every number hand-checkable."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 680 340" width="100%" role="img" aria-label="自注意力:句子每個字同時當Query/Key/Value,Q乘K轉置得到N×N注意力矩陣,每列softmax,再加權Value,每個字就被改寫成脈絡化向量。對比142是一個外來query查序列;自注意力是序列查自己。副作用:本質是集合運算、不管順序,要加positional encoding把順序加回。">
<rect x="0" y="0" width="680" height="340" rx="16" fill="#0F1535"/>
<text x="340" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">自注意力＝整句每個字同時互查一次</text>
<g font-family="Helvetica,Arial,sans-serif">
<text x="130" y="64" text-anchor="middle" fill="#C8D0E8" font-size="12">每個字都同時是…</text>
<rect x="40" y="76" width="180" height="30" rx="6" fill="#16351F" stroke="#34C759" stroke-width="1.5"/><text x="130" y="96" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">Query 我想問什麼</text>
<rect x="40" y="112" width="180" height="30" rx="6" fill="#122A44" stroke="#1E88E5" stroke-width="1.5"/><text x="130" y="132" text-anchor="middle" fill="#1E88E5" font-size="11" font-weight="700">Key 我拿什麼被查</text>
<rect x="40" y="148" width="180" height="30" rx="6" fill="#2A2410" stroke="#F2C14E" stroke-width="1.5"/><text x="130" y="168" text-anchor="middle" fill="#F2C14E" font-size="11" font-weight="700">Value 我的內容</text>
<text x="130" y="206" text-anchor="middle" fill="#8892b0" font-size="10">（三者都從同一個字投影出來＝self）</text>
<!-- NxN matrix -->
<text x="420" y="64" text-anchor="middle" fill="#C8D0E8" font-size="12">Q·Kᵀ → N×N 注意力矩陣（每列 softmax）</text>
<g>
<rect x="320" y="78" width="200" height="120" rx="8" fill="#0B1020" stroke="#8892b0" stroke-width="1.5"/>
<g font-size="10" fill="#C8D0E8" text-anchor="middle">
<text x="360" y="96">蝦</text><text x="420" y="96">螯</text><text x="480" y="96">大</text>
<text x="335" y="128">蝦</text><text x="335" y="156">螯</text><text x="335" y="184">大</text>
</g>
<g font-size="9" fill="#F5F7FC" text-anchor="middle">
<rect x="348" y="118" width="24" height="16" fill="#34C759" opacity="0.8"/>
<rect x="408" y="146" width="24" height="16" fill="#34C759" opacity="0.8"/>
<rect x="408" y="174" width="24" height="16" fill="#34C759" opacity="0.9"/>
<text x="480" y="186" fill="#F2C14E" font-weight="700">←「大」看「螯」最重</text>
</g>
</g>
<text x="420" y="224" text-anchor="middle" fill="#8892b0" font-size="10">每個字吸收相關鄰居 → 變成脈絡化向量</text>
<!-- warning -->
<rect x="40" y="246" width="600" height="70" rx="10" fill="#2A1618" stroke="#E74238" stroke-width="2"/>
<text x="340" y="272" text-anchor="middle" fill="#E74238" font-size="12" font-weight="700">⚠ 副作用：自注意力不管順序（集合運算）——打亂字序，算出來一樣</text>
<text x="340" y="298" text-anchor="middle" fill="#C8D0E8" font-size="11">所以要外加「位置編碼 positional encoding」把順序加回去（呼應 141：順序即資訊）</text>
</g>
</svg>
<figcaption>自注意力讓句子裡<strong>每個字同時扮演 Query、Key、Value</strong>（三者都從同一個字投影出來，所以叫「self」）。把所有字的 Query 和所有字的 Key 兩兩點積，得到一張 <strong>N×N 的注意力矩陣</strong>，每一列 softmax 後對 Value 加權——每個字就把相關鄰居的內容吸進來，從「字典意思」變成「脈絡意思」。注意紅框的副作用：自注意力本質是**不管順序的集合運算**，打亂字序結果一樣，所以必須外加<strong>位置編碼</strong>才接得住 [[dm-rnn]] 說的「順序即資訊」。<span class="en">Self-attention makes every word in the sentence play Query, Key and Value at once (all projected from the same word — hence "self"). Dot-product every word's Query with every word's Key to get an N×N attention matrix; softmax each row and weight the Values — each word absorbs relevant neighbours, turning from its dictionary meaning into its contextual meaning. Note the red-box side effect: self-attention is fundamentally an order-agnostic set operation — shuffle the words and the result is the same — so positional encoding must be added to honor [[dm-rnn]]'s "order is information".</span></figcaption>
</figure>

**自注意力在做什麼（一行定義）**：序列對自己做 [[dm-attention]]——每個位置都當一次 Query，去查（含自己的）所有位置，一次平行算出每個位置的脈絡化新向量。和上一張的差別只有一處，但影響極大——

| | [[dm-attention]]（上一張） | 自注意力 |
|---|---|---|
| Query 從哪來 | 一個外來的 query（如「它」查一串字） | 序列裡每個字自己都是 query |
| 算幾次 | 一個 query 查一輪 | N 個 query 同時查（得到 N×N 矩陣） |
| 產出 | 一個加權讀回的向量 | 每個字一個新的脈絡化向量 |
| 順序 | — | 本身不管順序 → 要加位置編碼 |

> 我的統整：自注意力聽起來像注意力的小變形，但它其實是整個 Transformer 的心臟——而它新的那一下，是把「理解一個字」重新定義成**「看它跟全句其他字的關係」**。字典裡「大」就是一個固定向量，但語言的意義是脈絡的：「大螯」的大修飾螯、「大海」的大修飾海。自注意力讓每個字平行地問「這句話裡誰跟我有關？」再把那些鄰居吸收進來，於是同一個「大」在不同句子得到不同向量——這就是 contextual embedding。相比 [[dm-rnn]] 要一步步傳、還會衰減，自注意力一步到位、不挑距離。但天下沒有白吃的午餐：①算力是 N×N（每個字看每個字），長序列很貴；②它是集合運算、天生無序，順序得靠位置編碼補回來。延續我這一整條線：回歸選地形、梯度下降賭步長、邏輯迴歸畫門檻、神經網路折邊界、RNN 帶記憶、注意力軟查表——而自注意力把「一個字的意思」交給了「它跟整句的關係」。

::: en
**What self-attention does (one line):** the sequence does [[dm-attention]] on itself — every position acts as a Query and searches all positions (itself included), computing in one parallel pass a new contextual vector for each position. Only one thing differs from the previous card, but it matters enormously: there the Query was external (like "it" searching a string), here every word in the sequence is its own query; there one query ran one round, here N queries run at once (an N×N matrix); the output is a new contextual vector per word; and because it ignores order, positional encoding must be added. My unifying point: self-attention sounds like a small variant of attention but it's the heart of the whole Transformer — and its new move is redefining "understanding a word" as "seeing its relationship to every other word in the sentence". In the dictionary "big" is a fixed vector, but meaning is contextual: in "big claw" it modifies claw, in "big sea" it modifies sea. Self-attention lets each word ask in parallel "who in this sentence relates to me?" and absorb those neighbours, so the same "big" gets different vectors in different sentences — that's a contextual embedding. Versus [[dm-rnn]]'s step-by-step, decaying pass, self-attention is one-shot and distance-agnostic. But no free lunch: (1) compute is N×N (every word sees every word), expensive for long sequences; (2) it's a set operation, inherently orderless, so order must be restored by positional encoding. Continuing this whole line — regression picks the terrain, gradient descent bets the step, logistic regression draws the threshold, neural nets fold the boundary, RNN carries memory, attention is a soft lookup — self-attention hands "a word's meaning" over to "its relationship with the whole sentence".
:::

::: src
出處 Source：顏安孜，NYCU《資料探勘》自注意力／Transformer 單元（課程影片／講義，作為學習引據）。self-attention、multi-head、positional encoding 的原始定義見 Vaswani et al., *Attention Is All You Need* (NeurIPS 2017)；contextual embedding 的概念見 Peters et al., *ELMo* (2018)、Devlin et al., *BERT* (2019)。「序列查自己、把字的意思交給它與全句的關係、且本身無序需位置編碼」為作者的論述軸與統整。Course material cited as reference only; the framing is the author's.
:::

---

## 為什麼重要 · Why it matters

**實際演練——「大」到底在講誰大？自注意力讓「大」自己去看全句、就地變成「大螯」**。句子三個字：「**蝦** · **螯** · **大**」（那隻蝦的螯很大）。「大」是形容詞，但形容的是蝦還是螯？讓「大」當 Query，和三個字的 Key 點積、softmax，看它把注意力放哪：

*表 Table — 「大」這一列的自注意力（分數為示意，softmax 可手算）：*

| 被看的字（Key） | 點積分數 | e^分數 | softmax 權重 |
|---|:--:|:--:|:--:|
| 蝦 | 1 | e¹ = 2.72 | 2.72/30.20 = **0.090** |
| 螯 | 3 | e³ = 20.09 | 20.09/30.20 = **0.665** |
| 大（自己） | 2 | e² = 7.39 | 7.39/30.20 = **0.245** |
| （分母 Σ） | | 30.20 | 合計 ≈ 1.000 |

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 340" width="100%" role="img" aria-label="自注意力讓大這個字就地脈絡化。大的那一列softmax:蝦0.090/螯0.665/大自己0.245,把66.5%注意力綁到螯,於是大的新向量≈0.665螯+0.245大+0.090蝦,就地變成大螯的意思。而且這是N×N矩陣每個字各算一列、一次平行完成。副作用:打亂字序結果一樣,要加位置編碼。三劍客:IKARI定QKV同源與位置編碼、5A10決定幾個注意力頭、Manten算QKᵀ矩陣softmax。">
<rect x="0" y="0" width="700" height="340" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">「大」把 66.5% 注意力放到「螯」→ 就地變成「大螯」</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="12">
<text x="40" y="60" fill="#C8D0E8">「大」的 Query 看全句三個字：</text>
<text x="40" y="96" fill="#F5F7FC">螯</text>
<rect x="90" y="82" width="400" height="22" rx="4" fill="#34C759"/><text x="500" y="99" fill="#34C759" font-weight="700">0.665</text>
<text x="40" y="136" fill="#F5F7FC">大(自己)</text>
<rect x="130" y="122" width="147" height="22" rx="4" fill="#F2C14E"/><text x="287" y="139" fill="#F2C14E" font-weight="700">0.245</text>
<text x="40" y="176" fill="#F5F7FC">蝦</text>
<rect x="90" y="162" width="54" height="22" rx="4" fill="#1E88E5"/><text x="154" y="179" fill="#1E88E5" font-weight="700">0.090</text>
<text x="40" y="208" fill="#8892b0" font-size="11">新「大」向量 ≈ 0.665·螯 + 0.245·大 + 0.090·蝦 → 脈絡化成「大的是螯」</text>
<rect x="360" y="232" width="320" height="76" rx="8" fill="#122A44" stroke="#8892b0" stroke-width="1.5"/>
<text x="375" y="254" fill="#C8D0E8" font-size="11" font-weight="700">這只是「大」這一列；</text>
<text x="375" y="274" fill="#C8D0E8" font-size="10">蝦、螯 也各自同時算一列 → N×N 矩陣</text>
<text x="375" y="292" fill="#34C759" font-size="10">一次平行完成，不像 RNN 要排隊</text>
</g>
<image href="../assets/acro-ikari.png" x="30" y="244" width="44" height="52"/>
<text x="30" y="312" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">IKARI：Q/K/V 同源 · 加位置編碼</text>
<image href="../assets/acro-5a10.png" x="150" y="244" width="48" height="52"/>
<text x="150" y="312" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">5A10：決定幾個注意力頭</text>
<image href="../assets/acro-manten.png" x="270" y="244" width="50" height="52"/>
<text x="270" y="312" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">Manten：算 Q·Kᵀ · softmax</text>
</svg>
<figcaption>↑ 「大」當 Query 看全句後 softmax：<strong>螯 0.665、自己 0.245、蝦 0.090</strong>，於是「大」的新向量 ≈ 0.665·螯＋0.245·大＋0.090·蝦——它<strong>就地吸收了「螯」</strong>，從字典裡那個中性的「大」變成「大的是螯」這個脈絡意思。重點有三：①這是**每個字同時各算一列**的 N×N 矩陣，蝦、螯 也在同一步被脈絡化，**一次平行完成**（不像 [[dm-rnn]] 要一個個傳）。②同一個「大」放到「大海」裡會吸到「海」、得到不同向量——這就是**脈絡化嵌入**。③別忘了紅線副作用：若不加位置編碼，「蝦螯大」和「大螯蝦」算出來一樣（集合運算無序），所以得把位置資訊補回去。每個權重都能用 softmax 自己驗。<span class="en">The Query "big" looks at the whole sentence, then softmax: claw 0.665, itself 0.245, crayfish 0.090, so "big"'s new vector ≈ 0.665·claw + 0.245·big + 0.090·crayfish — it absorbs "claw" in place, turning from a neutral dictionary "big" into the contextual "the big one is the claw". Three points: (1) this is one row of an N×N matrix computed for every word at once — crayfish and claw are contextualized in the same step, fully in parallel (unlike [[dm-rnn]]'s one-by-one pass); (2) the same "big" in "big sea" would absorb "sea" and get a different vector — that's a contextual embedding; (3) don't forget the red-line side effect: without positional encoding, "crayfish-claw-big" and "big-claw-crayfish" compute identically (an orderless set operation), so position must be added back. Every weight checks out with softmax.</span></figcaption>
</figure>

> **這個例子能教你三件事**：①**自注意力把「字義」變成「關係」**——「大」不再是字典裡的死向量，而是「它在這句話裡跟誰最相關」的加權結果；這就是為什麼 Transformer 能處理一詞多義、代名詞、長距離呼應。②**平行是它勝過 [[dm-rnn]] 的關鍵**——N×N 矩陣一次算完，不必排隊等前一步，所以訓練能吃滿 GPU、序列再長也一步到位（代價是 N×N 算力，長序列很貴，這也是後來各種稀疏／線性注意力想省的）。③**無序是必須正視的副作用**——自注意力只是「一袋字互相加權」，天生不知道誰先誰後；把 [[dm-rnn]] 辛苦保留的「順序即資訊」丟了，所以要用位置編碼把它加回來。這一張是 Transformer 的引擎，下一張（BERT／LLM）就是把這顆引擎疊很多層、餵很多資料的結果。而我（可信 AI）會補一句：脈絡化讓模型更強，但也更難說清楚「它到底讀懂了，還是只是吸到了相關的鄰居」——這正是忠實度研究要盯的地方。

::: en
**Three lessons from this example:** (1) self-attention turns "word meaning" into "relationship" — "big" is no longer a dead dictionary vector but the weighted result of "who in this sentence it relates to most"; that's why Transformers handle polysemy, pronouns and long-range agreement. (2) Parallelism is its edge over [[dm-rnn]] — the N×N matrix computes at once, no waiting on the previous step, so training saturates the GPU and any sequence length is one-shot (at the cost of N×N compute, expensive for long sequences — exactly what later sparse/linear attention tries to cut). (3) Orderlessness is a side effect you must face — self-attention is just "a bag of words weighting each other", innately blind to who comes first; it discards the "order is information" that [[dm-rnn]] worked to keep, so positional encoding restores it. This card is the Transformer's engine; the next (BERT/LLM) is what you get by stacking this engine many layers deep and feeding it vast data. And my trustworthy-AI footnote: contextualization makes the model stronger but also harder to say whether "it truly understood or merely absorbed relevant neighbours" — exactly what faithfulness research must watch.
:::

::: src
出處 Source：worked example（「大」對 蝦/螯/大 的點積分數 1/3/2 與 softmax 權重 0.090/0.665/0.245）為作者自建，可用 softmax(sᵢ)=e^sᵢ/Σe^sⱼ 逐一驗算（e¹=2.72、e²=7.39、e³=20.09、Σ=30.20）；分數為示意、softmax 計算為真。self-attention／位置編碼見 Vaswani et al. (2017)；課程單元（顏安孜《資料探勘》Self-Attention）為學習引據。Example scores are illustrative; the softmax arithmetic is exact and verifiable.
:::

---

## 一句話帶走 · One line to take away

**自注意力只把 [[dm-attention]] 改成「序列查自己」——每個字同時當 Query/Key/Value，一次平行讓每個字吸收全句相關鄰居、就地從「字典意思」變成「脈絡意思」（「蝦螯大」裡的「大」把 66.5% 注意力綁到「螯」而變成「大螯」）；這就是 Transformer 的引擎，但它本質是無序的集合運算，得靠位置編碼把「順序即資訊」補回來。**

::: en
**Self-attention just changes [[dm-attention]] into "the sequence queries itself" — every word is Query/Key/Value at once, and in one parallel pass each word absorbs relevant neighbours from the whole sentence, turning in place from dictionary meaning into contextual meaning ("big" in "crayfish-claw-big" binds 66.5% of its attention to "claw" and becomes "big-claw"); this is the Transformer's engine, but it's fundamentally an orderless set operation, so positional encoding must restore "order is information".**
:::
