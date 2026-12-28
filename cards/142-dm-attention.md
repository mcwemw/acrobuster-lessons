---
id: "142"
slug: dm-attention
tag: 資料探勘
title: "資料探勘・注意力（Attention）——與其把過去壓成一個會淡掉的向量，不如每一步直接回頭看、要看誰就看誰"
title_en: "Data Mining · Attention — Instead of Squeezing the Past Into One Fading Vector, Look Back Directly Each Step and Attend to Whatever Matters"
title_short: 資料探勘・注意力
summary: 我的統整觀點：[[dm-rnn]] 的痛點是「把整段過去壓進一個會指數衰減的向量」，所以記不遠。Attention 的想法是把這個瓶頸整個拆掉——**不要壓縮、不要排隊傳遞；讓現在這個位置直接回頭看所有位置，按『跟我有多相關』分配注意力，再把相關的內容加權讀回來**。它用三個角色實現：Query（我現在想問什麼）、Key（每個位置拿什麼來被比對）、Value（被選中後真正讀到的內容）；用點積量 Query 和每個 Key 的相似度，softmax 成一張加總為 1 的權重表，再對 Value 加權平均。最關鍵的一點：**注意力不隨距離衰減**——相關的字就算在一千個字之前，一樣能拿到高權重，這正好補掉 RNN 記不遠的洞。我會用代名詞消解示範：句子「蝦吃了海草，因為它很餓」，「它」該指誰？用點積＋softmax，「它」把 84% 的注意力放到「蝦」、只給「海草」4%——每個數字可手算驗證。
summary_en: "My unifying view: [[dm-rnn]]'s pain is 'squeezing the whole past into an exponentially-decaying vector', so it can't remember far. Attention tears that bottleneck out — **don't compress, don't pass along a queue; let the current position look back at all positions directly, allocate attention by 'how relevant are you to me', and read the relevant content back as a weighted sum**. It uses three roles: Query (what am I asking now), Key (what each position offers to be matched against), Value (what you actually read once selected); dot-product measures the similarity between Query and each Key, softmax turns it into a weight table summing to 1, then it averages the Values by those weights. The key point: **attention doesn't decay with distance** — a relevant word a thousand positions back still gets a high weight, exactly filling RNN's can't-remember-far gap. I show it with pronoun resolution: in 'the crayfish ate the seaweed because it was hungry', who does 'it' refer to? With dot-product + softmax, 'it' puts 84% of its attention on 'crayfish' and only 4% on 'seaweed' — every number is hand-verifiable."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 680 330" width="100%" role="img" aria-label="注意力機制：Query(現在這個字的提問)去跟每個位置的 Key 點積算相似度,softmax 成加總為1的權重,再對 Value 加權平均讀回內容。對比 RNN 把過去壓成一個會淡掉的向量,注意力直接回頭看所有位置、不隨距離衰減。">
<rect x="0" y="0" width="680" height="330" rx="16" fill="#0F1535"/>
<text x="340" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="17" font-weight="700">注意力＝一張「現在該看哪幾個字」的加權查表</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- query -->
<rect x="20" y="130" width="110" height="60" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="75" y="156" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">Query</text>
<text x="75" y="176" text-anchor="middle" fill="#C8D0E8" font-size="10">我現在想問什麼</text>
<!-- keys/values stack -->
<g>
<rect x="210" y="56" width="130" height="50" rx="8" fill="#122A44" stroke="#1E88E5" stroke-width="2"/><text x="275" y="78" text-anchor="middle" fill="#1E88E5" font-size="11" font-weight="700">Key₁ / Value₁</text><text x="275" y="96" text-anchor="middle" fill="#C8D0E8" font-size="9">字1：被比對／被讀</text>
<rect x="210" y="138" width="130" height="50" rx="8" fill="#122A44" stroke="#1E88E5" stroke-width="2"/><text x="275" y="160" text-anchor="middle" fill="#1E88E5" font-size="11" font-weight="700">Key₂ / Value₂</text><text x="275" y="178" text-anchor="middle" fill="#C8D0E8" font-size="9">字2</text>
<rect x="210" y="220" width="130" height="50" rx="8" fill="#122A44" stroke="#1E88E5" stroke-width="2"/><text x="275" y="242" text-anchor="middle" fill="#1E88E5" font-size="11" font-weight="700">Key₃ / Value₃</text><text x="275" y="260" text-anchor="middle" fill="#C8D0E8" font-size="9">字3</text>
</g>
<!-- arrows query to keys (dot product) -->
<g stroke="#8892b0" stroke-width="1.5" fill="none">
<path d="M130 150 L206 85" marker-end="url(#at1)"/><path d="M130 160 L206 163" marker-end="url(#at1)"/><path d="M130 170 L206 240" marker-end="url(#at1)"/>
</g>
<defs><marker id="at1" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#8892b0"/></marker></defs>
<text x="168" y="120" fill="#8892b0" font-size="9">點積算相似度</text>
<!-- softmax weights -->
<rect x="380" y="100" width="130" height="130" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="445" y="124" text-anchor="middle" fill="#F2C14E" font-size="12" font-weight="700">softmax 權重</text>
<text x="445" y="148" text-anchor="middle" fill="#F5F7FC" font-size="11">w₁ 很大 ← 最相關</text>
<text x="445" y="170" text-anchor="middle" fill="#F5F7FC" font-size="11">w₂ 中</text>
<text x="445" y="192" text-anchor="middle" fill="#F5F7FC" font-size="11">w₃ 小</text>
<text x="445" y="216" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">加總 = 1</text>
<!-- output -->
<rect x="548" y="130" width="112" height="70" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="604" y="156" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">輸出</text>
<text x="604" y="178" text-anchor="middle" fill="#C8D0E8" font-size="9">Σ wᵢ·Valueᵢ</text>
<g stroke="#8892b0" stroke-width="2" fill="none"><path d="M340 165 L378 165" marker-end="url(#at1)"/><path d="M510 165 L546 165" marker-end="url(#at1)"/></g>
<text x="340" y="300" text-anchor="middle" fill="#8892b0" font-size="11">和 RNN 不同：直接回頭看所有位置、不排隊、不隨距離衰減</text>
</g>
</svg>
<figcaption>注意力把「現在這個位置」當成一個 <strong>Query（提問）</strong>，拿它去和每個位置的 <strong>Key</strong> 做點積，算出「跟我多相關」的分數；<strong>softmax</strong> 把分數變成一張加總為 1 的權重表，最後對每個位置的 <strong>Value（內容）</strong>加權平均讀回來。和 [[dm-rnn]] 最大的差別：RNN 把過去排隊壓進一個會淡掉的向量，注意力則**直接回頭看所有位置**、要看誰就給誰高權重，**不隨距離衰減**。<span class="en">Attention treats "the current position" as a Query, dot-products it against every position's Key to score "how relevant to me", uses softmax to turn the scores into a weight table summing to 1, and reads back a weighted average of each position's Value. The big difference from [[dm-rnn]]: an RNN queues the past into one fading vector, while attention looks back at all positions directly, giving whatever is relevant a high weight — with no decay over distance.</span></figcaption>
</figure>

**注意力在做什麼（一行定義）**：對每個位置，用它的 Query 去「軟性查表」——按相似度對所有位置的 Value 加權平均。三個角色＋三步運算——

| 角色／步驟 | 做什麼 |
|---|---|
| Query / Key / Value | Q＝我在找什麼；K＝每個位置用來被搜尋的標籤；V＝被選中後真正讀到的內容 |
| ① 點積算分數 | score = Q·K（這就是 [[dm-fundamentals-similarity]] 的相似度，又出現了） |
| ② softmax | 把分數變成加總為 1 的注意力權重（相關的拿多、不相關的拿少） |
| ③ 加權讀 Value | 輸出 = Σ 權重ᵢ × Valueᵢ |

> 我的統整：Attention 常被包裝得很玄（「讓模型學會專注」），但拆開看它只是一個**可微分的軟性查字典**：Query 是你要查的詞、Key 是每個條目的索引、Value 是條目的內容，差別只在它不是「精準命中一條」，而是按相似度把所有條目加權混起來。真正革命性的不是這個查表本身，而是它**繞過了 [[dm-rnn]] 的壓縮瓶頸**——不需要把歷史壓進一個狀態再慢慢傳，每個位置可以當場、平行地直接看所有其他位置。這帶來兩個後果：長距離依賴不再衰減（一千字前的主詞照樣抓得到），而且可以平行運算（不像 RNN 得一步一步等）。代價是計算量隨序列長度平方成長（每個位置都要看所有位置）。而「它看了哪些字」這張權重表常被拿來當可解釋性的線索——但要小心：**注意力權重是『讀了哪裡』，不等於『為什麼這樣判』**，把它直接當成解釋是一個很常見的過度宣稱。

::: en
**What attention does (one line):** for each position, use its Query to do a "soft table lookup" — a similarity-weighted average over all positions' Values. Three roles and three steps: Query/Key/Value (Q = what I'm looking for; K = each position's searchable label; V = what you actually read once selected); ① dot-product scores (score = Q·K — the similarity of [[dm-fundamentals-similarity]], back again); ② softmax (turn scores into attention weights summing to 1); ③ weighted read of Values (output = Σ weightᵢ × Valueᵢ). My unifying point: attention is dressed up mystically ("the model learns to focus"), but unpacked it's just a **differentiable soft dictionary lookup**: Query is the word you look up, Key is each entry's index, Value is the entry's content — except instead of hitting exactly one entry it blends all entries by similarity. The revolutionary part isn't the lookup but that it **bypasses [[dm-rnn]]'s compression bottleneck** — no need to squeeze history into a state and pass it along; each position can look at all other positions directly, in parallel, at once. Two consequences: long-range dependencies no longer decay (a subject a thousand words back is still reachable), and it parallelizes (unlike RNN's step-by-step wait). The cost is compute growing quadratically with sequence length (every position looks at every position). And the "which words it looked at" weight table is often used as an interpretability clue — but beware: **attention weights are "where it read", not "why it decided"**, and taking them directly as an explanation is a very common over-claim.
:::

::: src
出處 Source：顏安孜，NYCU《資料探勘》注意力機制（Attention）單元（課程影片／講義，作為學習引據）。注意力、Query/Key/Value 與 scaled dot-product attention 的原始定義見 Vaswani et al., *Attention Is All You Need* (NeurIPS 2017)；注意力≠解釋的警告見 Jain & Wallace, *Attention is not Explanation* (NAACL 2019)。「軟性查表、繞過 RNN 壓縮瓶頸、不隨距離衰減」為作者的論述軸與統整；「注意力權重非解釋」亦呼應站內 [[attention-not-faithfulness]] 的立場。Course material cited as reference only; the framing is the author's.
:::

---

## 為什麼重要 · Why it matters

**實際演練——「它」指的是蝦還是海草？注意力用點積＋softmax 當場決定**。句子：「**蝦** 吃了 **海草**，因為 **它** 很餓。」人類一眼知道「它」指蝦（會餓的是蝦，不是海草）。注意力怎麼做到？讓「它」當 Query，去和每個字的 Key 點積算相似度（分數越高＝越相關），再 softmax 成權重：

*表 Table — 「它」對各字的注意力（分數為示意，softmax 可手算）：*

| 字（Key） | 點積分數 Q·K | e^分數 | softmax 權重 |
|---|:--:|:--:|:--:|
| 蝦（主詞、會餓） | 4 | e⁴ = 54.60 | 54.60/64.71 = **0.844** |
| 海草（被吃的） | 1 | e¹ = 2.72 | 2.72/64.71 = **0.042** |
| 餓（狀態） | 2 | e² = 7.39 | 7.39/64.71 = **0.114** |
| （分母 Σ） | | 64.71 | 合計 ≈ 1.000 |

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 340" width="100%" role="img" aria-label="代名詞它的注意力分配:點積分數蝦4/海草1/餓2,經softmax變成權重0.844/0.042/0.114,它把84%注意力放到蝦、正確綁定會餓的主詞,只給海草4%。右側對比:RNN靠距離(海草離它近反而佔優),注意力靠相關性、不隨距離衰減。三劍客:IKARI定QKV角色與softmax加總為1、5A10選用點積相似度與集中程度、Manten算點積softmax加權和。">
<rect x="0" y="0" width="700" height="340" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">「它」把 84% 注意力放到「蝦」（不是旁邊的海草）</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="12">
<text x="40" y="62" fill="#C8D0E8">句子：蝦 吃了 海草，因為「它」很餓</text>
<!-- bars for attention weights -->
<text x="40" y="100" fill="#F5F7FC">蝦</text>
<rect x="90" y="86" width="430" height="22" rx="4" fill="#34C759"/><text x="530" y="103" fill="#34C759" font-weight="700">0.844</text>
<text x="40" y="146" fill="#F5F7FC">餓</text>
<rect x="90" y="132" width="58" height="22" rx="4" fill="#F2C14E"/><text x="158" y="149" fill="#F2C14E" font-weight="700">0.114</text>
<text x="40" y="192" fill="#F5F7FC">海草</text>
<rect x="90" y="178" width="21" height="22" rx="4" fill="#E74238"/><text x="121" y="195" fill="#E74238" font-weight="700">0.042</text>
<text x="90" y="226" fill="#8892b0" font-size="10">注意力權重（加總=1）：相關的「蝦」拿走絕大多數</text>
<!-- contrast box -->
<rect x="360" y="238" width="320" height="66" rx="8" fill="#122A44" stroke="#8892b0" stroke-width="1.5"/>
<text x="375" y="260" fill="#C8D0E8" font-size="11" font-weight="700">對比 RNN：</text>
<text x="375" y="280" fill="#C8D0E8" font-size="10">靠「傳遞距離」——海草離「它」近反而佔優</text>
<text x="375" y="296" fill="#34C759" font-size="10">注意力靠「相關性」，距離遠的蝦照樣勝出</text>
</g>
<image href="../assets/acro-ikari.png" x="30" y="250" width="44" height="50"/>
<text x="30" y="316" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">IKARI：定 Q/K/V · softmax 加總=1</text>
<image href="../assets/acro-5a10.png" x="150" y="250" width="48" height="50"/>
<text x="150" y="316" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">5A10：選相似度與集中程度</text>
<image href="../assets/acro-manten.png" x="270" y="250" width="50" height="50"/>
<text x="270" y="316" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">Manten：算點積·softmax·加權和</text>
</svg>
<figcaption>↑ 「它」這個 Query 和每個字的 Key 點積後 softmax：<strong>蝦拿到 0.844、餓 0.114、海草只有 0.042</strong>，於是「它」的輸出幾乎就是「蝦」的 Value——代名詞被正確綁定到會餓的主詞。重點有二：①<strong>注意力是按相關性分配、不是按距離</strong>——「海草」其實離「它」更近，但相關性低就拿得少；換成 [[dm-rnn]]，近的海草反而容易因為「剛傳過來、還沒衰減」而佔優。②這張權重表就算挪到「蝦在一千字前」也一樣有效，**長距離依賴不衰減**。所有數字都能用 softmax(sᵢ)=e^sᵢ/Σe^sⱼ 自己驗。<span class="en">The Query "it" is dot-producted against each Key, then softmax: crayfish gets 0.844, hungry 0.114, seaweed only 0.042, so "it"'s output is almost entirely the crayfish's Value — the pronoun binds correctly to the hungry subject. Two points: (1) attention allocates by relevance, not distance — "seaweed" is actually closer to "it", but low relevance earns little; in an [[dm-rnn]] the nearby seaweed would tend to win simply because it was "passed in recently, not yet decayed". (2) The same weight table works even if "crayfish" is a thousand words back — long-range dependency doesn't decay. Every number checks out with softmax(sᵢ)=e^sᵢ/Σe^sⱼ.</span></figcaption>
</figure>

> **這個例子能教你三件事**：①**注意力＝可微分的軟查表，核心還是「相似度」**——點積就是 [[dm-fundamentals-similarity]] 量「像不像」的那把尺，softmax 只是把相似度變成加總為 1 的分配。看懂這點，Attention 就不神秘了。②**它真正解決的是 [[dm-rnn]] 的兩個病**——距離衰減（改成按相關性、不按遠近）和無法平行（每個位置可同時獨立算）。代價是算力隨長度平方成長，這也是後來各種高效注意力想省的地方。③**別把注意力權重當成「解釋」**——它告訴你模型「讀了哪些字」，但「讀了」不等於「因此這樣判」；模型可能讀了卻沒用、或真正的原因在別處。這是我（可信 AI／忠實度）一直強調的界線，也呼應站內 [[attention-not-faithfulness]]：**可視化很誘人，但 saliency ≠ 因果**。回歸選地形、梯度下降賭步長、邏輯迴歸畫門檻、神經網路折邊界、RNN 帶記憶，而注意力把「該看哪裡」變成一個人人都能讀、卻容易被過度解讀的加權表。

::: en
**Three lessons from this example:** (1) attention = a differentiable soft lookup whose core is still *similarity* — the dot product is the same ruler [[dm-fundamentals-similarity]] uses for "how alike", and softmax just turns similarity into an allocation summing to 1; see this and attention stops being mysterious. (2) What it really fixes are [[dm-rnn]]'s two ailments — distance decay (now by relevance, not proximity) and no parallelism (each position computes independently at once); the cost is compute growing quadratically with length, which later efficient-attention variants try to cut. (3) Don't treat attention weights as an *explanation* — they tell you which words the model *read*, but "read" ≠ "decided because of"; the model may read without using, or the real reason may lie elsewhere. This is the boundary I (trustworthy AI / faithfulness) keep stressing, echoing [[attention-not-faithfulness]]: visualization is seductive, but saliency ≠ causation. Regression picks the terrain, gradient descent bets the step, logistic regression draws the threshold, neural nets fold the boundary, RNN carries memory, and attention turns "where to look" into a weight table anyone can read — and easily over-reads.
:::

::: src
出處 Source：worked example（「它」對蝦/海草/餓的點積分數 4/1/2 與 softmax 權重 0.844/0.042/0.114）為作者自建，可用 softmax(sᵢ)=e^sᵢ/Σe^sⱼ 逐一驗算（e⁴=54.60、e²=7.39、e¹=2.72、Σ=64.71）；分數為示意、softmax 計算為真。Scaled dot-product attention 見 Vaswani et al. (2017)；注意力非解釋見 Jain & Wallace (2019)；課程單元（顏安孜《資料探勘》Attention）為學習引據。Example scores are illustrative; the softmax arithmetic is exact and verifiable.
:::

---

## 一句話帶走 · One line to take away

**注意力把 [[dm-rnn]] 的壓縮瓶頸整個拆掉——不壓縮、不排隊，讓每個位置用 Query 去和所有位置的 Key 點積、softmax 成權重、再加權讀 Value；所以「蝦吃了海草，因為它很餓」裡的「它」能把 84% 注意力放到遠處的「蝦」而不是旁邊的「海草」，長距離也不衰減；但那張「看了哪裡」的權重表是『讀了哪』不是『為什麼這樣判』——別把它當成解釋。**

::: en
**Attention tears out [[dm-rnn]]'s compression bottleneck — no squeezing, no queue; each position uses a Query to dot-product all positions' Keys, softmax into weights, and read Values weighted; so "it" in "the crayfish ate the seaweed because it was hungry" puts 84% of its attention on the distant "crayfish" rather than the adjacent "seaweed", with no decay over distance; but that "where it looked" weight table is "where it read", not "why it decided" — don't treat it as an explanation.**
:::
