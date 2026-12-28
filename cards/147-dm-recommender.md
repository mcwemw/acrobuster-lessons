---
id: "147"
slug: dm-recommender
tag: 資料探勘
title: "資料探勘・推薦系統——它不是在猜你喜歡什麼，是用『跟你像的人』幫你填空格"
title_en: "Data Mining · Recommender Systems — It Doesn't Guess What You Like; It Fills Your Blanks Using 'People Like You'"
title_short: 資料探勘・推薦系統
summary: 我的統整觀點：推薦系統常被想成「一個會讀心、猜你喜歡什麼的 AI」，但協同過濾的真相樸素得多——它只是一張「使用者 × 商品」的評分表，上面大半是空格，而推薦就是**用『跟你評分習慣像的人』填掉你的空格**：他們給高分的，大概你也會喜歡。所以整個系統的成敗，全押在一個你以為理所當然的詞上——**『像』怎麼定義**。這裡藏著一個會坑人的陷阱（而且正好接回 [[dm-fundamentals-similarity]]）：天真地用餘弦相似度，會把『不管什麼都給低分的人』誤判成跟你很像，於是他的低分把你的預測整個拉低。修法是先把每個人減掉他自己的平均分（mean-centering），比較『相對偏好』而非『絕對分數』。我會用三隻蝦對三種食物評分的例子手算示範：天真餘弦把 5A10 對蝦餅的預測拉到 3.52，減平均後修正回合理的 4.83。而就算修好了相似度，協同過濾還有兩個結構性的洞：**它只會把跟你像的人喜歡的推給你（同溫層／回音室），而對全新使用者或全新商品完全無從下手（冷啟動）**——這兩件事演算法本身救不了。
summary_en: "My unifying view: a recommender is imagined as a mind-reading AI that guesses what you like, but collaborative filtering is far plainer — it's a 'user × item' rating table that's mostly blank, and recommending means filling your blanks using people whose rating habits resemble yours: what they rate highly, you probably will too. So the whole system rests on a word you took for granted — how 'resemble' is defined. Here lurks a trap (which ties back to [[dm-fundamentals-similarity]]): naive cosine similarity mistakes 'someone who rates everything low' for being like you, and their low scores drag your prediction down. The fix is to subtract each person's own average first (mean-centering), comparing relative preference rather than absolute scores. I show with three crayfish rating three foods: naive cosine pulls 5A10's predicted crayfish-cracker rating down to 3.52, and mean-centering corrects it back to a sensible 4.83. And even with similarity fixed, collaborative filtering has two structural holes: it only recommends what people like you already like (filter bubble / echo chamber), and it can't handle a brand-new user or item at all (cold start) — neither of which the algorithm itself can cure."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 680 320" width="100%" role="img" aria-label="推薦系統=使用者×商品評分表,大半空格,用跟你評分像的人填空。表中5A10對蝦餅是問號,Manten跟5A10評分像、他給蝦餅高分,所以推測5A10也會喜歡。核心問題:像怎麼定義。兩個結構洞:同溫層、冷啟動。">
<rect x="0" y="0" width="680" height="320" rx="16" fill="#0F1535"/>
<text x="340" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">推薦＝用「跟你像的人」填掉你的空格</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="11">
<!-- matrix -->
<rect x="30" y="56" width="360" height="180" rx="8" fill="#0B1020" stroke="#8892b0" stroke-width="1.5"/>
<g fill="#C8D0E8" text-anchor="middle" font-size="11">
<text x="170" y="78">海草</text><text x="250" y="78">貝殼</text><text x="330" y="78">蝦餅</text>
<text x="75" y="112">5A10</text><text x="75" y="152">Manten</text><text x="75" y="192">IKARI</text>
</g>
<g font-size="13" text-anchor="middle" font-weight="700">
<text x="170" y="112" fill="#F5F7FC">5</text><text x="250" y="112" fill="#F5F7FC">4</text><text x="330" y="112" fill="#F2C14E">？</text>
<text x="170" y="152" fill="#F5F7FC">5</text><text x="250" y="152" fill="#F5F7FC">4</text><text x="330" y="152" fill="#34C759">5</text>
<text x="170" y="192" fill="#F5F7FC">2</text><text x="250" y="192" fill="#F5F7FC">1</text><text x="330" y="192" fill="#F5F7FC">2</text>
</g>
<rect x="305" y="96" width="50" height="24" rx="4" fill="none" stroke="#F2C14E" stroke-width="2"/>
<text x="210" y="222" text-anchor="middle" fill="#8892b0" font-size="10">大半是空格；推薦＝把你的「？」填起來</text>
<!-- logic -->
<rect x="410" y="60" width="250" height="100" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="1.5"/>
<text x="535" y="84" text-anchor="middle" fill="#1E88E5" font-size="12" font-weight="700">協同過濾的邏輯</text>
<text x="426" y="108" fill="#C8D0E8" font-size="11">Manten 跟你(5A10)評分最像</text>
<text x="426" y="130" fill="#C8D0E8" font-size="11">他給蝦餅 5 分</text>
<text x="426" y="150" fill="#34C759" font-size="11" font-weight="700">→ 推測你也會喜歡蝦餅</text>
<!-- holes -->
<rect x="410" y="172" width="250" height="64" rx="10" fill="#2A1618" stroke="#E74238" stroke-width="1.5"/>
<text x="535" y="194" text-anchor="middle" fill="#E74238" font-size="11" font-weight="700">兩個結構洞</text>
<text x="426" y="214" fill="#C8D0E8" font-size="10">① 同溫層：只推像你的人愛的</text>
<text x="426" y="230" fill="#C8D0E8" font-size="10">② 冷啟動：全新使用者/商品無解</text>
<text x="210" y="262" text-anchor="middle" fill="#F2C14E" font-size="12" font-weight="700">成敗全押在一個詞上：「像」怎麼定義</text>
</g>
</svg>
<figcaption>推薦系統（協同過濾）其實就是一張「使用者 × 商品」的評分表，上面大半是空格。推薦＝<strong>用跟你評分習慣最像的人，把你的空格填起來</strong>：Manten 的評分跟你（5A10）幾乎一樣，他給蝦餅 5 分，那就推測你也會喜歡。整個系統的成敗，全押在一個你以為理所當然的詞——<strong>「像」怎麼定義</strong>。而就算相似度算對了，它還帶著兩個結構洞：只推像你的人愛的（<strong>同溫層</strong>）、對全新使用者或商品完全無從下手（<strong>冷啟動</strong>）。<span class="en">A recommender (collaborative filtering) is really a "user × item" rating table that's mostly blank. Recommending means filling your blanks using the people whose rating habits most resemble yours: Manten rates almost exactly like you (5A10) and gives the cracker a 5, so you probably will too. The whole system rests on a word you took for granted — how "resemble" is defined. And even with similarity right, it carries two structural holes: it only recommends what people like you already like (filter bubble) and can't handle a brand-new user or item at all (cold start).</span></figcaption>
</figure>

**推薦系統在做什麼（一行定義）**：把「使用者 × 商品」評分表的空格，用相似使用者（或相似商品）的已知評分推估出來。兩大家族——

| 做法 | 怎麼填空格 | 關鍵假設／弱點 |
|---|---|---|
| 協同過濾 CF | 看「跟你像的人」喜歡什麼 | 相似者品味可遷移；但怕冷啟動、同溫層 |
| 內容式 | 看「跟你喜歡過的東西像」的商品 | 需要商品特徵；容易越推越窄 |

> 我的統整：推薦系統被講得很像魔法（「它比你還懂你」），但協同過濾的骨架其實就一句話——**填一張稀疏評分表的空格**，而填的方法是「借用跟你像的人的答案」。這一下子就把問題縮到一個點：**『像』怎麼定義**，而這正是我在 [[dm-fundamentals-similarity]] 講過的老問題——相似由你選的尺決定。這裡的尺如果選錯（例如天真用餘弦），會把『不管吃什麼都給低分的人』算成跟你很像，然後他的低分污染你的預測。修法跟 [[dm-anomaly-detection]] 的精神一樣：**先正規化**——把每個人減掉他自己的平均分，比『相對偏好』而不是『絕對分數』。但更深的問題演算法補不了：協同過濾本質上是『用過去的集體行為預測未來』，所以它①天然把你推回同溫層（只推像你的人愛的，回音室越收越窄）、②對沒有歷史的新使用者／新商品完全無能為力（冷啟動）。這兩點不是 bug，是『借用相似者答案』這個設計的結構性後果——也是我（可信 AI）會提醒的：**一個很準的推薦系統，可以同時是一個很會製造同溫層的系統**。

::: en
**What a recommender does (one line):** estimate the blanks of a "user × item" rating table from the known ratings of similar users (or similar items). Two families: collaborative filtering (look at what people like you enjoy — assumes taste transfers across similar people; weak to cold start and filter bubbles) and content-based (look at items similar to what you've liked — needs item features; tends to narrow). My unifying point: recommenders are framed as magic ("it knows you better than you do"), but collaborative filtering's skeleton is one sentence — fill the blanks of a sparse rating table by borrowing the answers of people like you. That shrinks the problem to one point: how "like" is defined — the old question from [[dm-fundamentals-similarity]], similarity is set by the ruler you pick. Pick the wrong ruler here (naive cosine) and "someone who rates everything low" counts as very like you, and their low scores poison your prediction. The fix shares the spirit of [[dm-anomaly-detection]]: normalize first — subtract each person's own average, comparing relative preference not absolute scores. But a deeper problem the algorithm can't fix: collaborative filtering is fundamentally "predict the future from past collective behavior", so it (1) naturally pushes you back into a filter bubble (recommending only what people like you already like, the echo chamber narrowing), and (2) is helpless for a new user or item with no history (cold start). These aren't bugs but structural consequences of "borrow similar people's answers" — and my trustworthy-AI note: a very accurate recommender can at the same time be a very effective filter-bubble machine.
:::

::: src
出處 Source：顏安孜，NYCU《資料探勘》推薦系統（Recommender Systems）單元（課程影片／講義，作為學習引據）。協同過濾、相似度加權、mean-centering（Pearson 相關）見 Tan, Steinbach & Kumar, *Introduction to Data Mining*；矩陣分解見 Koren, Bell & Volinsky, *Matrix Factorization Techniques for Recommender Systems* (IEEE Computer 2009)；冷啟動與同溫層的討論見 Ricci et al., *Recommender Systems Handbook*。「推薦＝填空、成敗在『像』怎麼定義、同溫層與冷啟動是結構洞」為作者的論述軸與統整。Course material cited as reference only; the framing is the author's.
:::

---

## 為什麼重要 · Why it matters

**實際演練——天真餘弦被「總給低分的人」騙，減平均後才公平**。三隻蝦對三種食物評分（1～5），要預測 **5A10 對「蝦餅」的評分**（牠還沒吃過）：

*表 Table — 評分矩陣（？＝要預測的空格）：*

| | 海草 | 貝殼 | 蝦餅 |
|---|:--:|:--:|:--:|
| 5A10 | 5 | 4 | ？ |
| Manten | 5 | 4 | 5 |
| IKARI | 2 | 1 | 2 |

Manten 跟 5A10 在共同吃過的「海草、貝殼」評分一模一樣（5、4）；IKARI 的**偏好模式其實也像**（海草 > 貝殼），只是**他什麼都給低分**。用「跟你像的人的蝦餅評分」來填 5A10 的空格——

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 350" width="100%" role="img" aria-label="天真餘弦vs減平均協同過濾。左天真餘弦:sim(5A10,Manten)=1.000、sim(5A10,IKARI)=0.978(餘弦忽略大小,把總給低分的IKARI也算得很像),加權預測蝦餅=(1×5+0.978×2)/1.978=3.52,被IKARI的低分2拖低。右減平均:各自減掉平均分比相對偏好,Manten蝦餅偏離+0.33、IKARI也+0.33,預測=5A10平均4.5+0.33=4.83,合理。差別只在要不要先減平均。三劍客:IKARI定相似度算法與冷啟動邊界、5A10選度量與鄰居數、Manten算相似度加權預測。">
<rect x="0" y="0" width="700" height="350" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">同一張表：天真餘弦預 3.52，減平均修正回 4.83</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="11">
<!-- naive -->
<rect x="20" y="46" width="320" height="210" rx="10" fill="#2A1618" stroke="#E74238" stroke-width="2"/>
<text x="180" y="70" text-anchor="middle" fill="#E74238" font-size="13" font-weight="700">天真餘弦（直接比原始分數）</text>
<text x="38" y="98" fill="#F5F7FC">sim(5A10,Manten)=41/41 = 1.000</text>
<text x="38" y="124" fill="#F5F7FC">sim(5A10,IKARI)=14/14.3 = 0.978</text>
<text x="38" y="150" fill="#C8D0E8" font-size="10">↑餘弦忽略大小 → 把「總給低分」的</text>
<text x="38" y="166" fill="#C8D0E8" font-size="10">IKARI 也當成跟你很像（陷阱！）</text>
<text x="38" y="196" fill="#F5F7FC">預測 = (1·5 + 0.978·2)/1.978</text>
<text x="38" y="222" fill="#E74238" font-size="13" font-weight="700">= 3.52（被 IKARI 的低分拖低）✗</text>
<text x="38" y="244" fill="#C8D0E8" font-size="10">明明 Manten 說 5，卻被拉到 3.5</text>
<!-- centered -->
<rect x="360" y="46" width="320" height="210" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="520" y="70" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">減平均（比相對偏好）</text>
<text x="378" y="98" fill="#F5F7FC">各自減掉自己的平均分再比</text>
<text x="378" y="124" fill="#F5F7FC">Manten 蝦餅 5−4.67 = +0.33</text>
<text x="378" y="150" fill="#F5F7FC">IKARI 蝦餅 2−1.67 = +0.33</text>
<text x="378" y="172" fill="#C8D0E8" font-size="10">兩人都說「蝦餅比我平常略高一點」</text>
<text x="378" y="200" fill="#F5F7FC">預測 = 5A10均4.5 + 0.33</text>
<text x="378" y="226" fill="#34C759" font-size="13" font-weight="700">= 4.83（合理）✓</text>
<text x="378" y="248" fill="#C8D0E8" font-size="10">不再被「絕對分數高低」誤導</text>
</g>
<image href="../assets/acro-ikari.png" x="30" y="268" width="44" height="52"/>
<text x="30" y="336" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">IKARI：定相似度算法 · 守冷啟動邊界</text>
<image href="../assets/acro-5a10.png" x="190" y="268" width="48" height="52"/>
<text x="190" y="336" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">5A10：選度量·鄰居數 k</text>
<image href="../assets/acro-manten.png" x="340" y="268" width="50" height="52"/>
<text x="340" y="336" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">Manten：算相似度·加權預測</text>
</svg>
<figcaption>↑ 同一張評分表，差別只在「要不要先減平均」。<strong>天真餘弦</strong>（左）：直接比原始分數，算出 Manten 跟你相似度 1.000、而 IKARI 竟也有 0.978——因為<strong>餘弦只看方向、不看大小</strong>（正是 [[dm-fundamentals-similarity]] 的老問題），「什麼都給低分」的 IKARI 方向跟你一致就被當成很像；於是加權預測被他那個絕對值很低的「2」拖到 <strong>3.52</strong>，明明 Manten 說 5。<strong>減平均</strong>（右）：先把每個人減掉自己的平均分，比的是『這道菜比我個人平均高還低』——Manten 和 IKARI 都說「蝦餅比我平常高 +0.33」，於是預測 = 5A10 自己的平均 4.5 ＋ 0.33 = <strong>4.83</strong>，合理多了。差一個正規化步驟（呼應 [[dm-anomaly-detection]] 的教訓），預測天差地別。每個數字都能自己驗。<span class="en">Same table, differing only in whether you subtract the mean first. Naive cosine (left): comparing raw scores, Manten's similarity to you is 1.000 and IKARI's is also 0.978 — because cosine sees direction, not magnitude (the old problem from [[dm-fundamentals-similarity]]), the "rates-everything-low" IKARI counts as very like you since the direction matches; so the weighted prediction is dragged to 3.52 by IKARI's low absolute "2", even though Manten said 5. Mean-centering (right): subtract each person's average first and compare "is this dish above or below my own average" — both Manten and IKARI say "the cracker is +0.33 above my usual", so the prediction = 5A10's own average 4.5 + 0.33 = 4.83, far more sensible. One normalization step (echoing [[dm-anomaly-detection]]) changes the prediction completely. Every number checks out.</span></figcaption>
</figure>

> **這個例子能教你三件事**：①**推薦的成敗在『像』怎麼定義，不在演算法多炫**——同一張表、同一個協同過濾，只因有沒有先減平均，5A10 的蝦餅預測就在 3.52 和 4.83 之間跳。這是 [[dm-fundamentals-similarity]]（餘弦忽略大小）和 [[dm-anomaly-detection]]（先正規化）兩課在推薦場景的直接應用。②**正規化是在校正『評分人格』**——有人天生給分大方、有人天生嚴苛，減掉各自平均就是把這種人格差異扣掉，只留『相對偏好』，才可比。③**最準的推薦也救不了兩個結構洞**——協同過濾靠『借用像你的人的答案』，所以它(a)**把你鎖進同溫層**：只推像你的人愛的，你的視野越收越窄；(b)**冷啟動無解**：全新使用者沒有評分可比、全新商品沒有人評過，演算法直接卡住（實務得靠內容特徵、熱門推薦或問卷補）。這呼應我（可信 AI）一貫的提醒：**一個指標上很準的系統，可能在它沒被量到的地方（多樣性、公平、新事物的曝光）悄悄很糟**——準確率不等於對使用者好。回歸選損失、邏輯迴歸畫門檻、GNN 讀結構，而推薦系統把『你是誰』交給了『跟你像的人是誰』，於是也把『你會看到什麼』交了出去。

::: en
**Three lessons from this example:** (1) a recommender is won or lost on how "like" is defined, not on a fancy algorithm — same table, same collaborative filtering, and merely subtracting the mean swings 5A10's cracker prediction between 3.52 and 4.83. This is the direct application of [[dm-fundamentals-similarity]] (cosine ignores magnitude) and [[dm-anomaly-detection]] (normalize first) to recommendation. (2) Normalization corrects for "rating personality" — some people are naturally generous, some harsh; subtracting each one's average removes that personality gap and keeps only relative preference, making people comparable. (3) Even the most accurate recommender can't fix two structural holes — collaborative filtering borrows the answers of people like you, so it (a) locks you in a filter bubble, recommending only what people like you already like and narrowing your view; (b) can't do cold start, since a brand-new user has no ratings to compare and a brand-new item has no raters (in practice you patch this with content features, popularity, or surveys). This echoes my trustworthy-AI refrain: a system accurate on one metric can be quietly terrible where it isn't measured (diversity, fairness, exposure of new things) — accuracy isn't the same as good for the user. Regression picks the loss, logistic regression draws the threshold, the GNN reads structure — and a recommender hands "who you are" over to "who is like you", and thereby hands over "what you'll get to see".
:::

::: src
出處 Source：worked example（評分矩陣、餘弦 sim(5A10,Manten)=41/41=1.000、sim(5A10,IKARI)=14/√41·√5=0.978、天真加權預測 3.52、減平均後 4.83）為作者自建，可逐步驗算（餘弦、各人平均、偏離量、加權平均）。協同過濾、mean-centering 見 Tan, Steinbach & Kumar；冷啟動／同溫層見 Ricci et al., *Recommender Systems Handbook*；課程單元（顏安孜《資料探勘》Recommender Systems）為學習引據。All ratings, similarities and predictions are author-constructed and verifiable.
:::

---

## 一句話帶走 · One line to take away

**推薦系統不是讀心術，是把一張稀疏評分表的空格『用跟你像的人填起來』——而『像』怎麼定義決定一切：天真餘弦會被『總給低分的人』騙而把 5A10 的蝦餅預測拉到 3.52，先減掉各自平均比相對偏好才修正回 4.83；而且就算算得再準，協同過濾仍把你鎖進同溫層、對全新使用者/商品束手無策（冷啟動）——準確率不等於對使用者好。**

::: en
**A recommender isn't mind-reading; it fills a sparse rating table's blanks using people like you — and how "like" is defined decides everything: naive cosine is fooled by someone who rates everything low and drags 5A10's cracker prediction to 3.52, while subtracting each person's average to compare relative preference corrects it back to 4.83; and however accurate it gets, collaborative filtering still locks you in a filter bubble and is helpless for brand-new users/items (cold start) — accuracy isn't the same as good for the user.**
:::
