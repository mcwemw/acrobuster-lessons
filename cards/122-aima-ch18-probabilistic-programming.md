---
id: "122"
slug: aima-ch18-probabilistic-programming
tag: AI/AIMA
title: "AIMA Ch18：機率程式設計（第 4 版新增）——貝氏網路假設「有哪些變數、有幾個物件」都是人先定死的；這章把模型升級成一支會「生成世界」的程式，可以表達關聯（一個模板展開成整張網路）、開放宇宙（連「到底有幾個物件、哪個是哪個」都不確定）、以及資料關聯（雷達上的光點到底對應哪架飛機），推論則交給 MCMC"
title_en: "AIMA Ch18: Probabilistic Programming (4th-ed New) — Bayes Nets Assume a Human Fixed in Advance *Which Variables Exist and How Many Objects There Are*; This Chapter Upgrades the Model into a *Program That Generates Worlds*, Able to Express Relations (One Template Unrolls into a Whole Network), Open Universes (Even *How Many Objects Exist and Which Is Which* Is Uncertain), and Data Association (Which Aircraft Does a Radar Blip Belong To), with Inference Handed to MCMC"
title_short: AIMA Ch18 機率程式設計
summary: 我的統整觀點：貝氏網路（Ch13）很強，但它有一個藏得很深的假設——**有哪些隨機變數、世界裡有幾個物件、誰是誰，全是人在建模時先定死的**。真實世界不是這樣：你不知道資料庫裡那堆引用字串對應幾位真實作者、不知道雷達上五個光點對應幾架飛機、也不知道這個光點是不是上一秒那架。Ch18（第 4 版新增，3rd 版只在 §14.6 埋了種子）把模型從「一張固定的網路」升級成「**一支會生成世界的機率程式**」。四塊骨架：①**關聯機率模型（RPM）**＝用「模板＋邏輯變數」描述一整類物件的機率關係，執行時**展開（unroll）成一張龐大的地面貝氏網路**——像一個 for 迴圈幫你把 N 個學生、M 本書的網路自動長出來，不用手畫。②**開放宇宙機率模型（OUPM）**＝連「**到底有幾個物件、哪個觀測對應哪個物件**」都當成隨機變數——這是對「封閉世界假設」的根本突破（引用去重、人口估計、追蹤未知數量的目標都需要它）。③**資料關聯（data association）**＝多目標追蹤的核心難題：n 個光點配 n 個目標有 n! 種配法，最近鄰是貪婪近似、匈牙利演算法求最佳指派；飛機航跡交叉時「身分」會糾纏。④**把程式本身當機率模型**＝一支帶隨機選擇的生成程式，其每一次「執行軌跡」就是一個可能世界、有一個機率；給了觀測（證據）後，用 **MCMC／Metropolis-Hastings** 在「軌跡空間」裡採樣求後驗——這正是現代機率程式語言（Stan、Pyro、Gen、Church）的思想源頭。一句話：Ch18 把「機率模型」從一張人畫死的圖，變成一支能表達「不確定有幾個、不確定誰是誰」的程式，而這恰恰是真實世界（和我在意的實體解析／身分不確定性）最難、也最需要被講清楚的部分。
summary_en: "My unifying view: Bayes nets (Ch13) are powerful but carry a deeply hidden assumption — *which random variables exist, how many objects are in the world, and who is who are all fixed by a human at modeling time*. The real world isn't like that: you don't know how many real authors a pile of citation strings corresponds to, how many aircraft five radar blips represent, or whether this blip is the same one as a second ago. Ch18 (new in the 4th ed; the 3rd ed only seeded it in §14.6) upgrades the model from *a fixed network* to *a probabilistic program that generates worlds*. Four pillars: (1) **Relational Probability Models (RPMs)** describe the probabilistic relations of a whole *class* of objects with a template + logical variables, and at runtime *unroll into a huge ground Bayes net* — like a for-loop that grows the N-students-by-M-books network for you instead of hand-drawing it; (2) **Open-Universe Probability Models (OUPMs)** make even *how many objects exist and which observation maps to which object* into random variables — a fundamental break from the closed-world assumption (needed for citation deduplication, population estimation, tracking an unknown number of targets); (3) **data association** is the core difficulty of multi-target tracking: n blips to n targets has n! assignments, nearest-neighbor is a greedy approximation, the Hungarian algorithm finds the optimal assignment, and identities tangle when aircraft tracks cross; (4) **treating the program itself as a probability model** — a generative program with random choices where each *execution trace* is a possible world with a probability, and given observations (evidence) you sample the posterior over *trace space* with **MCMC / Metropolis-Hastings** — the conceptual source of modern probabilistic programming languages (Stan, Pyro, Gen, Church). In one line: Ch18 turns a 'probability model' from a hand-drawn fixed graph into a *program* that can express 'uncertain how many, uncertain who is who' — exactly the hardest, most-needing-to-be-stated part of the real world (and of my own concern with entity resolution and identity uncertainty)."
links: []
---
## 🦞 5A10 縱貫導覽 · 5A10's Through-Line

**🦞 嗨，我是 5A10。** 這一章是 **AIMA 第 4 版才新增的**（第 3 版只在 §14.6 埋了種子）——所以我把它**單獨拉出來**講，不讓它被舊版的章節吞掉。先看它在整套 AIMA 的哪裡、從哪來、往哪去：

<figure class="lesson-hero" style="margin:8px 0 14px">
<svg viewBox="0 0 720 240" width="100%" role="img" aria-label="5A10 的 AIMA 縱貫導覽:機率模型從人畫死的固定網路,升級成會生成世界的程式。左段第 13 到 15 章貝氏網路與時序模型,變數與物件數量都是人先定死。中間經過一個轉折 模型變成一支生成程式,來到你現在這一章 第 18 章 機率程式設計,第 4 版新增,核心是關聯模型、開放宇宙、資料關聯。右段往第 19 章以後的學習延伸。5A10 在最左邊帶路。">
<rect x="0" y="0" width="720" height="240" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">5A10 的 AIMA 縱貫導覽：從「人畫死的網路」升級成「會生成世界的程式」</text>
<g font-family="Helvetica,Arial,sans-serif">
<image href="../assets/acro-5a10.png" x="18" y="92" width="74" height="80"/>
<text x="55" y="186" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">5A10 帶路</text>
<line x1="104" y1="118" x2="700" y2="118" stroke="#2A335E" stroke-width="3"/>
<rect x="110" y="80" width="202" height="76" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="211" y="102" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">Ch13–15 機率 / 時序</text>
<text x="211" y="122" text-anchor="middle" fill="#8892b0" font-size="10">貝氏網路、HMM、卡爾曼</text>
<text x="211" y="138" text-anchor="middle" fill="#8892b0" font-size="10">變數與物件數量＝人定死</text>
<text x="211" y="152" text-anchor="middle" fill="#e39a95" font-size="10">但有幾個物件？誰是誰？</text>
<path d="M314,118 H346" fill="none" stroke="#EC4899" stroke-width="2.5" marker-end="url(#tl18)"/>
<defs><marker id="tl18" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#EC4899"/></marker></defs>
<text x="358" y="70" text-anchor="middle" fill="#EC4899" font-size="10" font-weight="700">模型變成生成程式</text>
<text x="358" y="172" text-anchor="middle" fill="#f0a6cf" font-size="9">第 4 版新增</text>
<rect x="350" y="80" width="162" height="76" rx="10" fill="#2b1430" stroke="#EC4899" stroke-width="2"/>
<text x="431" y="100" text-anchor="middle" fill="#f58ec5" font-size="11.5" font-weight="700">Ch18 機率程式設計</text>
<text x="431" y="118" text-anchor="middle" fill="#f0a6cf" font-size="9.5">RPM · 開放宇宙 · 資料關聯</text>
<text x="431" y="134" text-anchor="middle" fill="#f0a6cf" font-size="9.5">推論＝MCMC</text>
<text x="431" y="150" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">【你在這 · 4th 新增】</text>
<path d="M514,118 H540" fill="none" stroke="#6b76a8" stroke-width="2.5" marker-end="url(#tr18)"/>
<defs><marker id="tr18" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#6b76a8"/></marker></defs>
<rect x="544" y="80" width="160" height="76" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="624" y="102" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">Ch19+</text>
<text x="624" y="122" text-anchor="middle" fill="#8892b0" font-size="10">從範例學習</text>
<text x="624" y="138" text-anchor="middle" fill="#8892b0" font-size="10">機率模型學習</text>
<text x="624" y="152" text-anchor="middle" fill="#9fd9b0" font-size="10">模型 → 從資料學</text>
<text x="360" y="212" text-anchor="middle" fill="#8892b0" font-size="10">同一條主線的躍遷：不再假設「世界長怎樣已知」，而是用一支程式描述「世界可能怎麼生出來」，連物件數量與身分都不確定。</text>
</g>
</svg>
<figcaption>↑ <strong>縱貫線</strong>：機率模型從「人畫死的固定網路」升級成「會生成世界的程式」。<strong>從哪來</strong>→ <a href="/acrobuster-lessons/lessons/116-aima-ch13-probabilistic-reasoning.html">Ch13 貝氏網路</a>、<a href="/acrobuster-lessons/lessons/117-aima-ch14-temporal-reasoning.html">Ch14 時序模型</a>（變數與物件數量都是人定死）；<strong style="color:#EC4899">你在這</strong>→ Ch18 機率程式設計（**第 4 版新增**）：關聯模型、開放宇宙、資料關聯，推論用 MCMC；<strong>往哪去</strong>→ <a href="/acrobuster-lessons/lessons/121-aima-ch19-learning-from-examples.html">Ch19 從範例學習</a>、Ch20 機率模型學習。<span class="en">The through-line: probability models upgrade from a hand-drawn fixed network to a program that generates worlds. From: <a href="/acrobuster-lessons/lessons/116-aima-ch13-probabilistic-reasoning.html">Ch13 Bayes nets</a>, <a href="/acrobuster-lessons/lessons/117-aima-ch14-temporal-reasoning.html">Ch14 temporal models</a> (variables and object counts fixed by a human). You are here: Ch18 Probabilistic Programming (new in the 4th ed) — relational models, open universes, data association, inference via MCMC. To: <a href="/acrobuster-lessons/lessons/121-aima-ch19-learning-from-examples.html">Ch19 learning from examples</a>, Ch20 learning probabilistic models.</span></figcaption>
</figure>

**🦞 5A10 的三句話導覽** — **① 從哪來**：貝氏網路（Ch13）很強，但它偷偷假設**有哪些變數、有幾個物件、誰是誰，都是人先定死的**。**② 你在這**：Ch18（**第 4 版新增**）把模型升級成**一支會生成世界的機率程式**——用**關聯模型（RPM）**把一個模板展開成整張地面網路、用**開放宇宙（OUPM）**讓「有幾個物件、哪個是哪個」也變成隨機變數、用**資料關聯**解「光點對應哪架飛機」、最後把**程式本身當機率模型**用 **MCMC** 推論。**③ 往哪去**：Ch19 從範例學習、Ch20 機率模型學習。**一句話**：模型從人畫死的圖，變成能表達「不確定有幾個、不確定誰是誰」的程式。

::: en
**🦞 Hi, I'm 5A10.** **① From:** Bayes nets (Ch13) are powerful but quietly assume *which variables exist, how many objects there are, and who is who are all fixed by a human*. **② You are here:** Ch18 (new in the 4th ed) upgrades the model into *a probabilistic program that generates worlds* — unroll a template into a whole ground network with **relational models (RPMs)**, make 'how many objects and which is which' random variables with **open universes (OUPMs)**, solve 'which aircraft does a blip belong to' with **data association**, and finally treat **the program itself as a probability model** and infer with **MCMC**. **③ To:** Ch19 learning from examples, Ch20 learning probabilistic models. In one line: the model goes from a hand-drawn fixed graph to a program that can express 'uncertain how many, uncertain who is who.'
:::

::: src
出處 Source：縱貫導覽為本站作者原創的全書脈絡統整（5A10 敘事）。本章為 AIMA 第 4 版新增（Ch15 Probabilistic Programming），第 3 版相關內容僅見 §14.6（關聯與一階機率模型）。Author's original through-line (5A10 narration). This chapter is new in AIMA 4th ed (Ch15); the 3rd ed only touches it in §14.6.
:::

## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/122-aima-ch18-probabilistic-programming.png?v=5" alt="ACROBUSTER AIMA Ch18 圖卡：機率程式設計，第 4 版新增。貝氏網路假設有哪些變數、有幾個物件都是人定死的；這章把模型變成一支會生成世界的程式。關聯模型 RPM 用模板加邏輯變數展開成整張地面網路。開放宇宙 OUPM 讓物件數量與身分也變隨機變數，突破封閉世界假設。資料關聯：n 個光點配 n 架飛機有 n 階乘種配法，最近鄰貪婪、匈牙利最佳。把程式當機率模型，每條執行軌跡是一個可能世界，用 MCMC 求後驗。一句話：模型變成能表達不確定有幾個、不確定誰是誰的程式。" />
</figure>

**核心躍遷：模型不再是「一張人畫死的網路」，而是「一支會生成世界的程式」**。貝氏網路要你先列出所有變數、固定物件數量；但真實世界裡「有幾個物件、哪個是哪個」常常才是你要推論的東西。Ch18 用兩個遞進的工具處理它——先用**關聯模型**把「一整類物件」寫成模板，再用**開放宇宙**連物件的**存在與身分**都交給機率。

<figure class="lesson-hero">
<svg viewBox="0 0 720 340" width="100%" role="img" aria-label="關聯機率模型 RPM 展開成地面貝氏網路。左邊是一個模板:用邏輯變數寫一條通則,例如對所有學生 S 和課程 C,成績 Grade(S,C) 取決於學生的用功程度 Honesty(S) 和課程的難度 Difficulty(C)。這只是一條規則、很精簡。右邊是展開 unroll 後的結果:把 2 個學生配 2 門課代入,自動長出一張龐大的地面網路,有 Honesty-S1、Honesty-S2、Diff-C1、Diff-C2 四個父節點,和 Grade 11、Grade 12、Grade 21、Grade 22 四個成績節點,每個成績由對應的用功與難度指向。下方一句:RPM 像一個 for 迴圈,一條模板幫你把 N 乘 M 的網路自動生成,不用手畫;物件變多網路自動變大。">
<rect x="0" y="0" width="720" height="340" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15.5" font-weight="700">關聯機率模型（RPM）：一條模板「展開」成一整張地面網路</text>
<defs><marker id="rpm18" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#8892b0"/></marker></defs>
<g font-family="Helvetica,Arial,sans-serif">
<!-- template -->
<rect x="24" y="52" width="268" height="150" rx="10" fill="#101838" stroke="#f58ec5"/>
<text x="40" y="74" fill="#f58ec5" font-size="12" font-weight="700">模板（用邏輯變數寫通則）</text>
<text x="40" y="100" fill="#c9d2f0" font-size="11">∀ 學生 S, 課程 C：</text>
<text x="52" y="122" fill="#F5F7FC" font-size="11.5">Grade(S,C) ←</text>
<text x="64" y="142" fill="#9cc0ff" font-size="11">Honesty(S), Difficulty(C)</text>
<text x="40" y="170" fill="#8892b0" font-size="9.5">只有一條規則，不管幾個學生幾門課</text>
<text x="40" y="188" fill="#bfe8c9" font-size="9.5">精簡、可重用、像函式定義</text>
<path d="M296,127 H338" fill="none" stroke="#EC4899" stroke-width="2.5" marker-end="url(#rpm18)"/>
<text x="317" y="117" text-anchor="middle" fill="#f58ec5" font-size="10" font-weight="700">展開</text>
<text x="317" y="146" text-anchor="middle" fill="#f0a6cf" font-size="9">unroll</text>
<!-- ground network -->
<rect x="346" y="46" width="350" height="248" rx="10" fill="#13351f" stroke="#34C759"/>
<text x="521" y="66" text-anchor="middle" fill="#9fd9b0" font-size="11.5" font-weight="700">代入 2 學生 × 2 課 → 地面貝氏網路</text>
<!-- parents -->
<circle cx="392" cy="100" r="19" fill="#101838" stroke="#9cc0ff"/><text x="392" y="97" text-anchor="middle" fill="#9cc0ff" font-size="8.5">Hon</text><text x="392" y="108" text-anchor="middle" fill="#9cc0ff" font-size="8.5">S1</text>
<circle cx="452" cy="100" r="19" fill="#101838" stroke="#9cc0ff"/><text x="452" y="97" text-anchor="middle" fill="#9cc0ff" font-size="8.5">Hon</text><text x="452" y="108" text-anchor="middle" fill="#9cc0ff" font-size="8.5">S2</text>
<circle cx="590" cy="100" r="19" fill="#101838" stroke="#f0d88a"/><text x="590" y="97" text-anchor="middle" fill="#f0d88a" font-size="8.5">Diff</text><text x="590" y="108" text-anchor="middle" fill="#f0d88a" font-size="8.5">C1</text>
<circle cx="650" cy="100" r="19" fill="#101838" stroke="#f0d88a"/><text x="650" y="97" text-anchor="middle" fill="#f0d88a" font-size="8.5">Diff</text><text x="650" y="108" text-anchor="middle" fill="#f0d88a" font-size="8.5">C2</text>
<!-- grades -->
<circle cx="392" cy="210" r="21" fill="#2b1430" stroke="#f58ec5"/><text x="392" y="207" text-anchor="middle" fill="#f58ec5" font-size="8.5">Gr</text><text x="392" y="218" text-anchor="middle" fill="#f58ec5" font-size="8.5">1,1</text>
<circle cx="470" cy="210" r="21" fill="#2b1430" stroke="#f58ec5"/><text x="470" y="207" text-anchor="middle" fill="#f58ec5" font-size="8.5">Gr</text><text x="470" y="218" text-anchor="middle" fill="#f58ec5" font-size="8.5">1,2</text>
<circle cx="548" cy="210" r="21" fill="#2b1430" stroke="#f58ec5"/><text x="548" y="207" text-anchor="middle" fill="#f58ec5" font-size="8.5">Gr</text><text x="548" y="218" text-anchor="middle" fill="#f58ec5" font-size="8.5">2,1</text>
<circle cx="626" cy="210" r="21" fill="#2b1430" stroke="#f58ec5"/><text x="626" y="207" text-anchor="middle" fill="#f58ec5" font-size="8.5">Gr</text><text x="626" y="218" text-anchor="middle" fill="#f58ec5" font-size="8.5">2,2</text>
<!-- edges -->
<path d="M389,119 L390,189" stroke="#8892b0" stroke-width="1.3" marker-end="url(#rpm18)"/>
<path d="M404,117 L458,191" stroke="#8892b0" stroke-width="1.1" marker-end="url(#rpm18)"/>
<path d="M448,119 L542,191" stroke="#8892b0" stroke-width="1.1" marker-end="url(#rpm18)"/>
<path d="M455,118 L622,190" stroke="#8892b0" stroke-width="1.1" marker-end="url(#rpm18)"/>
<path d="M585,118 L400,190" stroke="#f0d88a" stroke-width="1.1" opacity="0.7" marker-end="url(#rpm18)"/>
<path d="M588,119 L552,189" stroke="#f0d88a" stroke-width="1.1" opacity="0.7" marker-end="url(#rpm18)"/>
<path d="M648,119 L478,190" stroke="#f0d88a" stroke-width="1.1" opacity="0.7" marker-end="url(#rpm18)"/>
<path d="M645,119 L630,189" stroke="#f0d88a" stroke-width="1.1" opacity="0.7" marker-end="url(#rpm18)"/>
<text x="521" y="256" text-anchor="middle" fill="#8892b0" font-size="9">4 個父節點 + 4 個成績節點，全自動生成</text>
<text x="521" y="274" text-anchor="middle" fill="#9fd9b0" font-size="9.5">物件變多 → 網路自動變大（N 學生 × M 課）</text>
</g>
</svg>
<figcaption>↑ <strong>關聯機率模型（RPM）</strong>：用**模板 + 邏輯變數**寫一條通則（「成績取決於學生用功程度與課程難度」），執行時**展開（unroll）**成一張龐大的**地面貝氏網路**——像一個 for 迴圈幫你把 N 個學生 × M 門課的網路自動長出來，不用手畫。模板精簡、可重用；物件一多，地面網路自動變大。<span class="en">Relational Probability Models (RPMs): write one general rule with a template + logical variables ("a grade depends on the student's diligence and the course's difficulty"), and at runtime *unroll* it into a huge *ground Bayes net* — like a for-loop that grows the N-students × M-courses network for you instead of hand-drawing it. The template is compact and reusable; add objects and the ground network grows automatically. Author's original figure of R&N §15.1 (4th ed).</span></figcaption>
</figure>

**開放宇宙 + 資料關聯：連「有幾個物件、哪個光點是哪架飛機」都當成隨機變數**

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 360" width="100%" role="img" aria-label="開放宇宙與資料關聯。上半講開放宇宙:封閉世界假設先定死有幾個物件,開放宇宙 OUPM 則把物件的存在與數量當隨機變數,例如先抽一個 有幾架飛機 的數字,再決定每架的屬性。下半講資料關聯:雷達螢幕上有兩個光點 blip,真實有兩架飛機 A1 A2,但不知道哪個光點對應哪架。兩種配法:左配法 blip1 給 A1、blip2 給 A2;右配法交叉 blip1 給 A2、blip2 給 A1。n 個光點配 n 架飛機有 n 階乘種假設。最近鄰法貪婪地把每個光點配最近目標,匈牙利演算法求全域最佳指派。航跡交叉時身分最容易糾纏。">
<rect x="0" y="0" width="720" height="360" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">開放宇宙（有幾個物件未知）＋ 資料關聯（哪個光點是哪架飛機）</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- open universe top -->
<rect x="24" y="42" width="320" height="120" rx="10" fill="#2b1430" stroke="#EC4899"/>
<text x="40" y="63" fill="#f58ec5" font-size="12" font-weight="700">開放宇宙機率模型（OUPM）</text>
<text x="40" y="85" fill="#efb0ab" font-size="10.5">封閉世界：物件數量先定死 ✘</text>
<text x="40" y="106" fill="#bfe8c9" font-size="10.5">開放宇宙：先抽「有幾架飛機 N」</text>
<text x="52" y="124" fill="#c9d2f0" font-size="10">→ 再為每架抽屬性 →「存在與身分」</text>
<text x="52" y="140" fill="#c9d2f0" font-size="10">　都是隨機變數</text>
<text x="40" y="156" fill="#f0a6cf" font-size="9.5">用途：引用去重、人口估計、未知數量追蹤</text>
<!-- number var mini -->
<rect x="356" y="42" width="340" height="120" rx="10" fill="#101838" stroke="#2A335E"/>
<text x="526" y="62" text-anchor="middle" fill="#9fd9b0" font-size="11" font-weight="700">生成順序（先數量、後屬性、再觀測）</text>
<rect x="372" y="76" width="92" height="30" rx="7" fill="#13351f" stroke="#34C759"/><text x="418" y="95" text-anchor="middle" fill="#9fd9b0" font-size="10">① N～先驗</text>
<path d="M466,91 H492" stroke="#8892b0" stroke-width="1.6" marker-end="url(#ou18)"/>
<defs><marker id="ou18" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#8892b0"/></marker></defs>
<rect x="494" y="76" width="92" height="30" rx="7" fill="#101838" stroke="#9cc0ff"/><text x="540" y="95" text-anchor="middle" fill="#9cc0ff" font-size="10">② 每架屬性</text>
<path d="M588,91 H614" stroke="#8892b0" stroke-width="1.6" marker-end="url(#ou18)"/>
<rect x="616" y="76" width="72" height="30" rx="7" fill="#2b1430" stroke="#f58ec5"/><text x="652" y="95" text-anchor="middle" fill="#f58ec5" font-size="10">③ 觀測</text>
<text x="526" y="128" text-anchor="middle" fill="#8892b0" font-size="9.5">觀測到的「光點數」≠ 真實「飛機數」</text>
<text x="526" y="146" text-anchor="middle" fill="#efb0ab" font-size="9.5">可能漏偵（少看到）或雜訊（多看到）</text>
<!-- data association bottom -->
<rect x="24" y="174" width="672" height="170" rx="10" fill="#101838" stroke="#f0d88a"/>
<text x="40" y="195" fill="#f0d88a" font-size="12" font-weight="700">資料關聯：n 個光點 ↔ n 架飛機，有 n! 種配法</text>
<!-- assignment A -->
<text x="150" y="218" text-anchor="middle" fill="#9fd9b0" font-size="10.5" font-weight="700">配法 A（直連）</text>
<circle cx="96" cy="245" r="13" fill="#13203f" stroke="#9cc0ff"/><text x="96" y="249" text-anchor="middle" fill="#9cc0ff" font-size="9">blip1</text>
<circle cx="96" cy="300" r="13" fill="#13203f" stroke="#9cc0ff"/><text x="96" y="304" text-anchor="middle" fill="#9cc0ff" font-size="9">blip2</text>
<circle cx="204" cy="245" r="13" fill="#2b1430" stroke="#f58ec5"/><text x="204" y="249" text-anchor="middle" fill="#f58ec5" font-size="9">A1</text>
<circle cx="204" cy="300" r="13" fill="#2b1430" stroke="#f58ec5"/><text x="204" y="304" text-anchor="middle" fill="#f58ec5" font-size="9">A2</text>
<line x1="109" y1="245" x2="191" y2="245" stroke="#34C759" stroke-width="2"/>
<line x1="109" y1="300" x2="191" y2="300" stroke="#34C759" stroke-width="2"/>
<!-- assignment B crossing -->
<text x="430" y="218" text-anchor="middle" fill="#efb0ab" font-size="10.5" font-weight="700">配法 B（交叉）</text>
<circle cx="376" cy="245" r="13" fill="#13203f" stroke="#9cc0ff"/><text x="376" y="249" text-anchor="middle" fill="#9cc0ff" font-size="9">blip1</text>
<circle cx="376" cy="300" r="13" fill="#13203f" stroke="#9cc0ff"/><text x="376" y="304" text-anchor="middle" fill="#9cc0ff" font-size="9">blip2</text>
<circle cx="484" cy="245" r="13" fill="#2b1430" stroke="#f58ec5"/><text x="484" y="249" text-anchor="middle" fill="#f58ec5" font-size="9">A1</text>
<circle cx="484" cy="300" r="13" fill="#2b1430" stroke="#f58ec5"/><text x="484" y="304" text-anchor="middle" fill="#f58ec5" font-size="9">A2</text>
<line x1="389" y1="245" x2="471" y2="300" stroke="#E74238" stroke-width="2"/>
<line x1="389" y1="300" x2="471" y2="245" stroke="#E74238" stroke-width="2"/>
<!-- methods -->
<rect x="516" y="226" width="168" height="104" rx="8" fill="#13351f" stroke="#34C759"/>
<text x="600" y="246" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">怎麼挑配法？</text>
<text x="528" y="266" fill="#c9d2f0" font-size="9.5">· 最近鄰：貪婪配最近，快但會錯</text>
<text x="528" y="285" fill="#c9d2f0" font-size="9.5">· 匈牙利法：求全域最佳指派</text>
<text x="528" y="304" fill="#efb0ab" font-size="9.5">· 航跡交叉時身分最易糾纏</text>
<text x="528" y="322" fill="#f0d88a" font-size="9.5">· 多時刻用機率濾波 + 關聯</text>
</g>
</svg>
<figcaption>↑ <strong>開放宇宙（OUPM）＋ 資料關聯</strong>：**OUPM** 把「**有幾個物件**」當隨機變數——先抽數量 N、再抽每個物件的屬性、最後生觀測；觀測到的「光點數」不等於真實「飛機數」（可能漏偵或雜訊）。**資料關聯**是多目標追蹤的核心難題：n 個光點配 n 架飛機有 <strong>n! 種假設</strong>；<strong style="color:#34C759">最近鄰</strong>貪婪配最近（快但會錯）、<strong>匈牙利演算法</strong>求全域最佳指派；**航跡交叉時身分最容易糾纏**。<span class="en">Open universes (OUPMs) + data association: OUPMs make "how many objects exist" a random variable — draw the count N, then each object's attributes, then the observations; the number of blips observed ≠ the true number of aircraft (missed detections or spurious noise). Data association is the core difficulty of multi-target tracking: n blips to n aircraft gives n! hypotheses; nearest-neighbor greedily matches the closest (fast but error-prone), the Hungarian algorithm finds the globally optimal assignment, and identities tangle most when tracks cross. Author's original figure of R&N §15.2–15.3 (4th ed).</span></figcaption>
</figure>

**🦞 真實演練：5A10 追兩艘蝦船——雷達兩個光點、兩艘船，航跡交叉時「哪個光點是哪艘」會翻轉**

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 360" width="100%" role="img" aria-label="萌蝦家族資料關聯真實演練。情境:5A10 用雷達追兩艘蝦船,船一往右上、船二往右下,航跡在中間交叉。畫面分三個時刻。時刻 t1 兩個光點分得很開,上面光點明顯是船一、下面是船二,最近鄰正確。時刻 t2 兩艘船航跡交叉、兩個光點幾乎重疊,這時最近鄰分不清,身分可能翻轉,是最危險的一刻。時刻 t3 光點又分開,但如果 t2 配錯,就會把船一當成船二繼續追,身分永久交換。下方結論:只看單一時刻的最近鄰會在交叉處出錯;要靠運動模型預測每艘船下一步的位置,再用機率把整段航跡一起算,才能在交叉後把身分接回正確的船。">
<rect x="0" y="0" width="720" height="360" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">🦞 追兩艘蝦船：航跡一交叉，最近鄰就可能把身分配反</text>
<g font-family="Helvetica,Arial,sans-serif">
<image href="../assets/acro-5a10.png" x="20" y="40" width="48" height="52"/>
<!-- three time panels -->
<!-- t1 -->
<rect x="80" y="44" width="192" height="150" rx="9" fill="#101838" stroke="#34C759"/>
<text x="176" y="64" text-anchor="middle" fill="#9fd9b0" font-size="11" font-weight="700">t₁：分得開 → 清楚</text>
<circle cx="130" cy="95" r="10" fill="#13203f" stroke="#9cc0ff"/><text x="130" y="99" text-anchor="middle" fill="#9cc0ff" font-size="8">●1</text>
<circle cx="130" cy="160" r="10" fill="#13203f" stroke="#9cc0ff"/><text x="130" y="164" text-anchor="middle" fill="#9cc0ff" font-size="8">●2</text>
<text x="210" y="98" fill="#f58ec5" font-size="9">= 船一 🦞</text>
<text x="210" y="163" fill="#f0d88a" font-size="9">= 船二 🦐</text>
<text x="176" y="186" text-anchor="middle" fill="#8892b0" font-size="8.5">最近鄰正確</text>
<!-- t2 -->
<rect x="284" y="44" width="192" height="150" rx="9" fill="#101838" stroke="#E74238" stroke-width="2"/>
<text x="380" y="64" text-anchor="middle" fill="#efb0ab" font-size="11" font-weight="700">t₂：航跡交叉 → 糾纏</text>
<circle cx="372" cy="120" r="10" fill="#13203f" stroke="#9cc0ff"/><text x="372" y="124" text-anchor="middle" fill="#9cc0ff" font-size="8">●?</text>
<circle cx="392" cy="128" r="10" fill="#13203f" stroke="#9cc0ff"/><text x="392" y="132" text-anchor="middle" fill="#9cc0ff" font-size="8">●?</text>
<path d="M320,90 L440,160" stroke="#f58ec5" stroke-width="1.6" opacity="0.6"/>
<path d="M320,160 L440,90" stroke="#f0d88a" stroke-width="1.6" opacity="0.6"/>
<text x="380" y="186" text-anchor="middle" fill="#efb0ab" font-size="8.5">兩光點幾乎重疊，最近鄰分不清</text>
<!-- t3 -->
<rect x="488" y="44" width="208" height="150" rx="9" fill="#101838" stroke="#f0d88a"/>
<text x="592" y="64" text-anchor="middle" fill="#f0d88a" font-size="11" font-weight="700">t₃：又分開</text>
<circle cx="546" cy="92" r="10" fill="#13203f" stroke="#9cc0ff"/><text x="546" y="96" text-anchor="middle" fill="#9cc0ff" font-size="8">●a</text>
<circle cx="546" cy="160" r="10" fill="#13203f" stroke="#9cc0ff"/><text x="546" y="164" text-anchor="middle" fill="#9cc0ff" font-size="8">●b</text>
<text x="628" y="88" fill="#bfe8c9" font-size="8">配對→接回正確船</text>
<text x="628" y="100" fill="#efb0ab" font-size="8">配錯→身分永久交換</text>
<text x="592" y="186" text-anchor="middle" fill="#8892b0" font-size="8.5">t₂ 配錯 → 之後全追錯船</text>
<!-- conclusion -->
<rect x="24" y="206" width="672" height="60" rx="12" fill="#2a2140" stroke="#EC4899"/>
<text x="40" y="228" fill="#f58ec5" font-size="12" font-weight="700">關鍵：單時刻最近鄰在交叉處會出錯 → 要用「運動模型預測下一步 + 把整段航跡一起算機率」</text>
<text x="40" y="250" fill="#f0a6cf" font-size="10.5">每艘船有速度/方向的運動模型 → 預測 t₂ 後各自該在哪 → 交叉後用機率把身分接回「最連貫」的那艘，而不是「當下最近」的那個光點。</text>
<!-- counting -->
<rect x="24" y="276" width="672" height="64" rx="12" fill="#13351f" stroke="#34C759"/>
<text x="40" y="298" fill="#9fd9b0" font-size="11.5" font-weight="700">配上開放宇宙：如果其實不只兩艘呢？</text>
<text x="40" y="318" fill="#c9d2f0" font-size="10.5">雷達某刻只看到 1 個光點 → 可能是「兩艘靠太近併成一點」或「一艘被遮蔽漏偵」；某刻看到 3 個 → 可能有雜訊假光點，或真的來了第三艘。</text>
<text x="40" y="335" fill="#bfe8c9" font-size="10">→ OUPM 讓「到底有幾艘船」也變成要推論的隨機變數，而不是假設死。</text>
</g>
</svg>
<figcaption>↑ <strong>真實演練（萌蝦家族）</strong>：5A10 用雷達追兩艘蝦船。<strong style="color:#34C759">t₁</strong> 光點分得開 → 最近鄰正確；<strong style="color:#E74238">t₂</strong> 航跡交叉、兩光點幾乎重疊 → 最近鄰分不清、身分可能翻轉（**最危險的一刻**）；<strong style="color:#f0d88a">t₃</strong> 又分開，但若 t₂ 配錯就會**把兩艘船身分永久交換**。解法：用**運動模型預測下一步 + 把整段航跡一起算機率**，交叉後把身分接回「最連貫」的那艘，而不是「當下最近」的光點。再配**開放宇宙**：某刻只看到 1 個光點可能是兩艘併一點或一艘漏偵、看到 3 個可能有雜訊——**連「到底有幾艘船」都讓它變成要推論的隨機變數**。<span class="en">Worked example (crayfish family): 5A10 tracks two boats on radar. t₁ blips well-separated → nearest-neighbor correct; t₂ tracks cross and blips nearly overlap → nearest-neighbor can't tell them apart and identities may flip (the most dangerous moment); t₃ they separate again, but a wrong match at t₂ *permanently swaps the two boats' identities*. Fix: use a motion model to predict each boat's next position and score the *whole track* probabilistically, reconnecting identity to the most *coherent* boat rather than the *closest* current blip. Add open universes: seeing 1 blip could be two boats merged or one missed; seeing 3 could be spurious noise — so even "how many boats there really are" becomes a random variable to infer. Author's original worked example.</span></figcaption>
</figure>

## 為什麼重要 · Why it matters

Ch18 是 AIMA 第 4 版才新增的章（第 3 版只在 §14.6 埋了種子），它補上整套機率推理最現實的一塊拼圖：**真實世界裡「有哪些東西、有幾個、誰是誰」本身就是不確定的**。前面 Ch13–15 的機率模型都預設「世界的結構已知，只有數值不確定」；Ch18 打破這個預設，把模型升級成一支**會生成世界的程式**，連物件的**存在與身分**都交給機率。

**怎麼用（P-R-E-P 論述）**

> **Point（論點）**：當你的問題是「這堆觀測背後**有幾個真實實體、哪筆對應哪個**」——引用去重、同名作者消歧、多目標追蹤、人口/族群估計——**別硬塞進固定結構的貝氏網路**；用**關聯模型**寫模板、用**開放宇宙模型**把「數量與身分」也當隨機變數、把整個生成故事寫成一支**機率程式**，推論交給 **MCMC**。
>
> **Reason（理由）**：因為固定結構的模型有「封閉世界假設」——你得先知道有幾個物件才能建圖，但那常常正是未知數。開放宇宙模型讓「數量」與「身分」成為可推論的隨機變數，資料關聯用 n! 假設空間（最近鄰近似、匈牙利最佳）處理「哪個觀測是哪個物件」；而「把程式當模型」讓你用熟悉的程式控制流（迴圈、條件、遞迴）描述任意複雜的生成過程，再用通用推論引擎（MCMC/Metropolis-Hastings）在軌跡空間採樣。
>
> **Example（例證）**：現代**機率程式語言**——Stan、Pyro、Gen、Church、PyMC——都是這章思想的直系後代；應用遍及雷達/光達多目標追蹤、生態族群估計、文獻/實體解析去重、基因連鎖分析、以及任何「結構本身不確定」的貝氏建模。
>
> **Point（結論）**：把「我要畫哪張固定網路」換成「**世界是用什麼隨機程式生出來的、其中有幾個物件與誰是誰也不確定**」，你就能對真實世界最棘手的那種不確定性——結構與身分的不確定——做乾淨的機率推論。

> **一個我想接起來的橋：身分不確定性，是我 trustworthy AI / 實體解析這條線的正源頭。** Ch18 最打動我的是它把「**到底有幾個、哪個是哪個**」正式當成要推論的隨機變數——這正是我在檢索與知識系統裡反覆遇到的問題：兩篇論文的作者「張偉」是不是同一人？知識庫裡三條講同一件事的 chunk 是一個事實還是三個？RAG 檢回的五段證據指向的是同一個實體、還是被我誤併了？這些都是**開放宇宙 + 資料關聯**的問題，只是換了戰場。更深的一層是「**模型即程式**」給的可信度紅利：一支寫明「世界怎麼生出來」的生成程式，把所有建模假設**攤在明處、可讀、可檢查、可改**——這跟我追的「忠實度要能追溯、假設不能藏在黑箱裡」是同一個精神。黑箱給你一個答案；機率程式給你一個**可以質問的故事**。身分不確定性該被講清楚，從這章開始。

::: en
Ch18 is new in the 4th ed (the 3rd ed only seeded it in §14.6) and fills the most realistic missing piece of probabilistic reasoning: *in the real world, what things exist, how many, and who is who are themselves uncertain*. Ch13–15's models assumed the world's structure is known and only values are uncertain; Ch18 breaks that, upgrading the model into *a program that generates worlds* where even objects' existence and identity are probabilistic. **P-R-E-P: Point** — when your problem is "how many real entities are behind these observations, and which maps to which" (citation deduplication, author name disambiguation, multi-target tracking, population estimation), don't force it into a fixed-structure Bayes net; write templates with relational models, make count and identity random variables with open-universe models, write the whole generative story as a probabilistic program, and hand inference to MCMC. **Reason** — fixed-structure models carry the closed-world assumption: you must know how many objects exist to draw the graph, but that is often the unknown. Open-universe models make count and identity inferable random variables; data association handles "which observation is which object" over an n! hypothesis space (nearest-neighbor approximation, Hungarian optimum); and "program as model" lets you describe arbitrarily complex generative processes with familiar control flow (loops, conditionals, recursion) and sample trace space with a general inference engine (MCMC / Metropolis-Hastings). **Example** — modern probabilistic programming languages (Stan, Pyro, Gen, Church, PyMC) are direct descendants of this chapter; applications span radar/lidar multi-target tracking, ecological population estimation, bibliographic/entity-resolution deduplication, genetic linkage analysis, and any Bayesian modeling where the structure itself is uncertain. **Point** — replace "which fixed network do I draw?" with "what random program generates the world, including uncertainty over how many objects and who is who?" and you can do clean probabilistic inference over the real world's thorniest uncertainty: structure and identity. **A bridge I want to draw: identity uncertainty is the true source of my trustworthy-AI / entity-resolution line.** What strikes me most is Ch18 formally treating *how many and which-is-which* as random variables to infer — exactly my recurring problem in retrieval and knowledge systems: are the two "Wei Zhang" authors the same person? Are three chunks stating the same thing one fact or three? Do five retrieved passages point to one entity or did I wrongly merge them? These are open-universe + data-association problems on a different battlefield. Deeper still is the trust dividend of "model as program": a generative program that states *how the world is produced* lays all modeling assumptions out in the open — readable, checkable, editable — the same spirit as my pursuit of traceable faithfulness with no assumptions hidden in a black box. A black box gives you an answer; a probabilistic program gives you a *story you can interrogate*. Identity uncertainty deserves to be stated plainly, starting with this chapter.
:::

::: src
出處 Source：AIMA 4th ed. 第 15 章（Probabilistic Programming）§15.1–15.3 概念整合（3rd ed. 對應 §14.6 關聯與一階機率模型）。PPL 清單（Stan/Pyro/Gen/Church/PyMC）、實體解析/身分不確定性→trustworthy、「模型即可質問的故事」為作者原創論述。Author's synthesis based on R&N 4th-ed Ch15 (3rd-ed §14.6); the PPL list, the entity-resolution/identity-uncertainty bridge, and the "interrogable story" framing are the author's.
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

**jsurrea AIMA Visualizations — Probabilistic Programming**（MIT）用四個互動模組把這章走一遍（對應 AIMA 第 4 版第 15 章；下表 § 用 jsurrea 自身的章內編號）：

| § | 模組 | 核心互動 | 學習點 |
|---|---|---|---|
| 18.1 | **關聯機率模型（RPM）** | 調學生數/書數，看模板**展開**成地面貝氏網路、採樣一個世界 | 模板 → unroll → 地面網路 |
| 18.2 | **開放宇宙模型（OUPM）** | 換隨機種子重生世界，看「有幾個物件」本身在變 | 數量與存在的不確定性 |
| 18.3 | **資料關聯** | 看兩架飛機航跡交叉、雷達光點被指派（最近鄰 vs 匈牙利） | n! 假設、身分糾纏 |
| 18.4 | **程式即機率模型** | 看生成程式的執行軌跡、給證據後用 MCMC 搜最佳軌跡 | 軌跡空間 + Metropolis-Hastings |

::: en
The jsurrea Probabilistic-Programming module (MIT) walks the chapter with four panels (corresponding to AIMA 4th-ed Ch15; the § below use jsurrea's own in-chapter numbering): **Relational Probability Models** (tune the number of students/books, watch the template *unroll* into a ground Bayes net and sample a world — template → unroll → ground network), **Open-Universe Models** (reseed to regenerate the world and watch "how many objects exist" itself change — uncertainty over count and existence), **Data Association** (watch two aircraft tracks cross and radar blips get assigned, nearest-neighbor vs Hungarian — the n! hypothesis space and identity tangling), and **Programs as Probability Models** (watch a generative program's execution trace, then use MCMC to search for the best trace given evidence — trace space + Metropolis-Hastings).
:::

::: src
出處 Source：jsurrea, *AIMA Visualizations*, Probabilistic Programming（chapter-18-prob-programming），開源 MIT，`github.com/jsurrea/aima-visualizations`。對應 AIMA 4th ed. 第 15 章；表中 § 為 jsurrea 自身的章內編號。Open-source MIT; author's paraphrase. Corresponds to R&N 4th-ed Ch15; § labels are jsurrea's in-chapter numbering.
:::

**動畫互動 · Live Interactive**——下面直接嵌入 Ch18 互動頁（關聯模型展開／開放宇宙／資料關聯／程式即模型），右上角「中」鈕可切換中英：

<figure class="lesson-hero" style="margin-top:14px">
<iframe src="/acrobuster-lessons/aima-viz/chapter-18/" title="AIMA Ch18 互動視覺化 (jsurrea, MIT)" loading="lazy" style="width:100%;height:820px;border:3px solid #182046;border-radius:14px;background:#0A0A0F" allowfullscreen></iframe>
<figcaption>↑ 現場操作：調物件數看 RPM 展開成地面網路、換種子看開放宇宙的物件數在變、看飛機航跡交叉時的資料關聯、看機率程式的執行軌跡被 MCMC 搜尋。載不出就<a href="/acrobuster-lessons/aima-viz/chapter-18/" target="_blank" rel="noopener">另開新視窗</a>（<a href="/acrobuster-lessons/aima-viz/chapter-18-zh/" target="_blank" rel="noopener">中文版</a>）。此動畫由 <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a>（MIT）建置後內嵌於本站，中文介面為 runtime overlay、非本站作者原創演算法。<span class="en">Interact live: tune object counts to unroll RPMs into ground networks, reseed to watch open-universe object counts change, see data association as aircraft tracks cross, and watch MCMC search a probabilistic program's execution trace. If it doesn't load, <a href="/acrobuster-lessons/aima-viz/chapter-18/" target="_blank" rel="noopener">open in a new tab</a> (<a href="/acrobuster-lessons/aima-viz/chapter-18-zh/" target="_blank" rel="noopener">Chinese</a>). Built from <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a> (MIT), self-hosted; the Chinese UI is a runtime overlay. Not this author's original algorithm work.</span></figcaption>
</figure>

## 練習題與解答 · Exercises & Answers

題目取自開源題庫 **aimacode/aima-exercises（MIT）**——本章（4th ed Ch15 機率程式設計）內容在 3rd ed 的出處即第 14 章 §14.6「關聯與一階機率模型」。aimacode 線上題庫（aimacode.github.io/aima-exercises）把 **4th Ch15 對應到唯一一題、並保留其 3rd 編號 14.24**，也就是下面這題三隊足球 RPM——換言之 **ex_24 就是 4th 版為 Ch15 收錄的那一題**（非「缺題替代」）；**ex_21**（Gibbs 馬可夫鏈）則為同章（3rd §14.6）相關的 MCMC 延伸題。**出處分級**：ex_24 題庫有官方作者解 authorsanswer，本卡解已比對、與官方一致（O(4ⁿ)、第三場 C 較可能勝 B）；ex_21 題庫**僅有社群解、無官方作者解**，本卡解為作者依標準 MCMC 結果推導。

**練習 14.24（關聯機率模型：三隊足球賽）— A、B、C 三隊互相各打一場；每場可勝/和/負。每隊有固定但未知的「實力」整數 0–3，比賽結果機率性地取決於兩隊的實力差。(1) 建一個關聯機率模型（RPM）描述此領域並給出各機率分布的數值。(2) 為這三場比賽建出等價的貝氏網路。(3) 已知前兩場 A 勝 B、A 和 C，用任一精確推論算第三場（B vs C）的後驗分布。(4) 若聯盟有 n 隊、已知除最後一場外所有結果，預測最後一場的複雜度如何隨 n 變化？(5) 討論 MCMC 應用於此問題的收斂與擴展性。** 〔✅ 官方作者解 authorsanswer，已比對一致（O(4ⁿ)、C 較可能勝 B）〕

> **(1) RPM（模板）**：物件 ＝ 球隊 {A,B,C}；屬性 **Quality(t) ∈ {0,1,2,3}**，先驗取均勻 P(Quality=q)=¼。關係 **Outcome(t₁,t₂) ∈ {勝,和,負}**（站 t₁ 視角），其 CPT 只依**實力差 Δ = Quality(t₁) − Quality(t₂)**：Δ 越大越可能勝、Δ=0 時勝負對稱且和局機率最高。給一組合理數值（對稱於 Δ）：Δ=0→(勝.33/和.34/負.33)、Δ=±1→(.50/.30/.20)、Δ=±2→(.65/.23/.12)、Δ=±3→(.78/.16/.06)（負值把勝負對調）。**一條模板、不管幾隊**——這正是 RPM 的精髓。<br>
> **(2) 展開成地面貝氏網路**：把模板套到 3 個對戰 pair → 根節點 **Quality(A), Quality(B), Quality(C)**（各 4 值、均勻先驗）；三個比賽節點 **Outcome(A,B), Outcome(A,C), Outcome(B,C)**，每個的父節點＝對應兩隊的 Quality。這就是 §15.1 的 unroll。<br>
> **(3) 後驗（B vs C）**：以 Outcome(A,B)=勝、Outcome(A,C)=和 為證據，對 6 節點網路做變數消去/枚舉。質性結果：A 勝 B ⇒ **Quality(A) 偏高、且 A>B**；A 和 C ⇒ **Quality(C) ≈ Quality(A)（偏高）**；兩者合起來 ⇒ **C 的實力期望值高於 B ⇒ 第三場 C 較可能勝 B**（P(C 勝 B) 明顯 > P(B 勝 C)，和局居中）。精確數值隨 (1) 選定的 CPT 而定，方法是對地面網路做精確推論。<br>
> **(4) n 隊的複雜度**：所有 Quality 透過共享的比賽彼此**耦合**；作者官方解給出明確複雜度 **O(4ⁿ)**（n 個 Quality 變數各 4 值、因共享比賽而全部耦合）——等價地說，地面網路的樹寬隨 n 成長，使精確推論**隨 n 指數爆炸**、不可行。<br>
> **(5) MCMC**：改用 Gibbs 對各 Quality 變數抽樣，每輪掃描是 O(n) 線性、記憶體小；小聯盟收斂快，但隊數多、耦合強時**混合（mixing）變慢**是實務瓶頸——仍遠比精確推論能擴展。∎<br>
> 教學點：這題把本章第一支柱走了一遍——**RPM 模板 → 展開成地面 BN → 推論 → 隨物件數擴展 → 退回 MCMC 近似**。它示範了為何「用程式/模板描述一整類物件」比手畫固定網路強：換 n 隊只改一個數字，網路自動長出來。

**練習 14.21（MCMC 的本質：Gibbs 取樣的馬可夫鏈）— 考慮在灑水器網路上查詢 P(Rain | Sprinkler=true, WetGrass=true)，用 Gibbs 取樣回答。(1) 這條馬可夫鏈有幾個狀態？(2) 寫出轉移矩陣 Q 的建法（q(y→y′)）。(3) Q²（矩陣平方）代表什麼？(4) n→∞ 時 Qⁿ 呢？(5) 若已有 Qⁿ，如何做推論？這是實務上可行的推論方式嗎？** 〔社群解 community；本卡解為作者推導〕

> **(1) 狀態數**：Gibbs 只在**非證據變數**上游走。證據已固定 Sprinkler=true、WetGrass=true；非證據變數 ＝ {Cloudy, Rain}，各為布林 → 鏈有 **2×2 = 4 個狀態**。<br>
> **(2) 轉移矩陣 Q（4×4）**：每一步隨機挑一個非證據變數，依其**馬可夫毯**的條件分布重抽。對變數 Xᵢ 重抽時用 P(Xᵢ | 其父、子、及子的其他父)，把「挑哪個變數（均勻 ½）× 抽到新值的機率」乘起來填進 q(y→y′)。Q 的每一列對一個目前狀態 y、列出轉到各 y′ 的機率（每列和為 1）。<br>
> **(3) Q²**：**兩步**轉移機率——從 y 出發、恰好走 2 步到 y′ 的機率 [Q²]_{y,y′}。<br>
> **(4) Qⁿ（n→∞）**：鏈是遍歷（ergodic）的 → Qⁿ 的**每一列都收斂到同一個穩態分布 π**，而 π 恰好就是**真正的後驗 P(Cloudy, Rain | 證據)**。各列趨於相同＝與起點無關。<br>
> **(5) 用 Qⁿ 推論、可行嗎**：讀出穩態列 π ＝ 後驗，對 Cloudy 邊際化就得 P(Rain | 證據)。**但不實用**：要先把整張 Q 建出來，其維度是 **2^(非證據變數數)**——變數一多就指數爆炸，正是我們想避開的聯合分布大小。Gibbs 之所以有用，就在於它**只採樣、從不實體化 Q**。∎<br>
> 教學點：這題打中本章第四支柱——**把程式/模型的推論交給 MCMC（Metropolis-Hastings/Gibbs）**。穩態＝後驗、靠採樣繞過指數大的狀態空間，正是現代機率程式語言（Stan/Pyro/Gen）通用推論引擎的底層原理。<br>
> 延伸（接本章資料關聯/開放宇宙）：同一套 MCMC 思想可在**身分/數量未知**的空間上採樣——在「哪個光點對應哪架飛機」的 n! 指派空間、或「到底有幾位作者」的開放宇宙上跑 MCMC，正是實體解析/多目標追蹤的實作途徑，也是「幾條證據是不是同一事實」在檢索系統裡的對應問題。

::: en
Questions from the open-source **aimacode/aima-exercises (MIT)** — this chapter's (4th-ed Ch15) material lives in 3rd-ed Ch14 §14.6 "Relational and First-Order Probability Models." aimacode's online site (aimacode.github.io/aima-exercises) maps **4th-ed Ch15 to a *single* exercise that keeps its 3rd-ed number 14.24** — the soccer RPM below; so **ex_24 *is* the one exercise the 4th ed cites for Ch15** (not a substitute for a missing set), and **ex_21** (Gibbs Markov chain) is a related MCMC exercise from the same 3rd-ed §14.6. Answers are cross-checked against the repo's authors' solution (ex_24 has one). **Exercise 14.24 (relational probability model: three soccer teams).** A, B, C each play each other once (win/draw/loss); each team has a fixed unknown integer quality 0–3 and an outcome depends probabilistically on the quality difference. (1) Build an RPM and suggest numeric distributions. (2) Build the equivalent Bayes net for the three matches. (3) Given A beats B and draws C, compute the posterior for the third match (B vs C). (4) How does predicting the last game scale with n teams? (5) Discuss MCMC convergence/scaling. **(1)** Objects = teams; attribute **Quality(t) ∈ {0..3}**, uniform prior ¼; relation **Outcome(t₁,t₂)** with a CPT depending only on **Δ = Quality(t₁) − Quality(t₂)** (symmetric in Δ, draw peaks at Δ=0), e.g. Δ=0→(.33/.34/.33), ±1→(.50/.30/.20), ±2→(.65/.23/.12), ±3→(.78/.16/.06) — one template regardless of how many teams, the essence of an RPM. **(2)** Unroll over the 3 pairs: roots Quality(A/B/C) (4 values, uniform); match nodes Outcome(A,B)/(A,C)/(B,C) each parented by the two relevant Quality nodes (§15.1 unrolling). **(3)** Condition on Outcome(A,B)=win, Outcome(A,C)=draw; exact inference (variable elimination) over the 6-node net. Qualitatively: A-beats-B ⇒ Quality(A) high and A>B; A-draws-C ⇒ Quality(C)≈Quality(A) (high); together ⇒ C's expected quality exceeds B's ⇒ **C is more likely to beat B** (P(C beats B) ≫ P(B beats C), draw in between). Exact numbers depend on the chosen CPT. **(4)** All qualities couple through shared matches; the authors' solution gives **O(4ⁿ)** (n quality variables, 4 values each, all coupled) — equivalently the ground net's treewidth grows with n, so exact inference blows up exponentially in n — infeasible. **(5)** Gibbs over the quality variables: each sweep O(n), small memory; converges fast for small leagues but *mixing slows* as couplings tighten — still far more scalable than exact. ∎ Lesson: this walks the chapter's first pillar end to end — RPM template → unroll to ground BN → inference → scaling in object count → fall back to MCMC — showing why describing a *class* of objects with a template beats hand-drawing a fixed net: change n with one number and the net grows itself. **Exercise 14.21 (the essence of MCMC: Gibbs sampling's Markov chain).** For P(Rain | Sprinkler=true, WetGrass=true) via Gibbs: (1) How many states does the chain have? (2) How is the transition matrix Q built? (3) What does Q² represent? (4) Qⁿ as n→∞? (5) Given Qⁿ, how to infer — and is it practical? **(1)** Gibbs moves only over *non-evidence* variables; with Sprinkler, WetGrass fixed, those are {Cloudy, Rain}, both boolean → **2×2 = 4 states**. **(2)** Each step pick a non-evidence variable and resample it from its distribution given its *Markov blanket*; q(y→y′) = (prob of picking that variable, ½) × (prob of drawing the new value); each row of Q (a current state y) sums to 1. **(3)** Q² = *two-step* transition probabilities, [Q²]_{y,y′} = prob of going y→y′ in exactly 2 steps. **(4)** The chain is ergodic, so every row of Qⁿ converges to the same stationary distribution π, which *is* the true posterior P(Cloudy, Rain | evidence); rows become identical (start-independent). **(5)** Read the stationary row π = posterior, marginalize Cloudy → P(Rain | evidence). *But impractical*: building Q requires a matrix of size 2^(#non-evidence vars) — exponential in the number of variables, exactly the joint-distribution blowup we wanted to avoid. Gibbs is useful precisely because it *samples and never materializes Q*. ∎ Lesson: this hits the chapter's fourth pillar — inference handed to MCMC (Metropolis-Hastings/Gibbs); stationary = posterior, sampling bypasses the exponential state space — the underlying principle of the general inference engines in modern probabilistic programming languages (Stan/Pyro/Gen). Extension (connecting to this chapter's data association / open universes): the same MCMC idea samples over spaces where *identity/count is unknown* — over the n! assignment space of "which blip is which aircraft," or the open universe of "how many authors there really are" — the implementation route for entity resolution / multi-target tracking, and the retrieval-system analogue of "are these pieces of evidence the same fact?"
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）ex_24（三隊足球 RPM，3rd 編號 14.24）/ ex_21（Gibbs 取樣馬可夫鏈，3rd 14.21）——3rd ed §14.6 關聯與一階機率模型，即本章（4th ed Ch15 機率程式設計）內容的 3rd 版出處；線上題庫將 4th Ch15 對應到唯一一題＝ ex_24，故此即官方題非自擬。ex_24 解答已對照題庫**作者官方解**核對一致（複雜度 **O(4ⁿ)**、第三場 C 較可能勝 B）；ex_21 的 Gibbs 穩態＝後驗為標準結果。Questions © aima-exercises (MIT); ex_24 answer matches the authors' official solution.
:::

## 一句話帶走 · Takeaway

機率程式設計（第 4 版新增）把機率模型從「一張人畫死的網路」升級成「**一支會生成世界的程式**」。三件事最該帶走：①**關聯模型（RPM）**用模板＋邏輯變數寫一條通則，執行時**展開成龐大的地面貝氏網路**——像 for 迴圈幫你長出 N×M 的網路。②**開放宇宙模型（OUPM）**把「**有幾個物件、哪個是哪個**」也當隨機變數，突破封閉世界假設；**資料關聯**在 n! 的假設空間裡配「觀測↔物件」（最近鄰貪婪近似、匈牙利 O(n³) 最佳），航跡交叉時身分最易糾纏。③**把程式本身當機率模型**——每條執行軌跡是一個可能世界，給了證據就用 **MCMC／Metropolis-Hastings** 在軌跡空間採樣求後驗；這是現代機率程式語言（Stan/Pyro/Gen）的源頭。一句話：當「世界裡有幾個東西、誰是誰」本身不確定時，就別畫固定的圖，改寫一支能表達這種不確定的**機率程式**——而這正是真實世界（與實體解析、身分不確定性）最難被講清楚、也最值得被講清楚的那部分。

::: en
Probabilistic programming (new in the 4th ed) upgrades probability models from a hand-drawn fixed network to *a program that generates worlds*. Three things to keep: (1) relational models (RPMs) write one general rule with a template + logical variables and *unroll into a huge ground Bayes net* at runtime — a for-loop that grows the N×M network for you; (2) open-universe models (OUPMs) make *how many objects and which is which* random variables, breaking the closed-world assumption, and data association matches observations↔objects over an n! hypothesis space (nearest-neighbor greedy, Hungarian O(n³) optimal), with identities tangling most when tracks cross; (3) treating the program itself as a probability model — each execution trace is a possible world, and given evidence you sample the posterior over trace space with MCMC / Metropolis-Hastings, the source of modern probabilistic programming languages (Stan/Pyro/Gen). In one line: when "how many things exist and who is who" is itself uncertain, don't draw a fixed graph — write a *probabilistic program* that can express that uncertainty — exactly the hardest, most-worth-stating part of the real world (and of entity resolution and identity uncertainty).
:::
