---
id: "124"
slug: aima-ch21-learning-probabilistic-models
tag: AI/AIMA
title: "AIMA Ch21：學習機率模型——Ch19 學的是「一條假設」，這章學的是「機率模型的參數」：資料齊全時用最大似然（數頻率）或貝氏（Beta 共軛先驗＝把先驗當虛擬計數）估參數；有看不見的隱藏變數時用 EM 在「猜軟指派（E 步）」與「照軟指派重估參數（M 步）」之間反覆，似然單調不降、但只保證到局部最佳"
title_en: "AIMA Ch21: Learning Probabilistic Models — Ch19 Learned *a Hypothesis*; This Chapter Learns the *Parameters of a Probabilistic Model*: with complete data use Maximum Likelihood (count frequencies) or Bayesian learning (a Beta conjugate prior = treat the prior as virtual counts); with unseen *hidden* variables use EM, alternating between guessing soft assignments (E-step) and re-estimating parameters from them (M-step) — likelihood monotonically non-decreasing, but only to a local optimum"
title_short: AIMA Ch21 學習機率模型
summary: 我的統整觀點：Ch19 教「從資料學出一條假設（決策樹、kNN…）」，Ch21 把焦點移到**機率模型的參數怎麼學**——這是把前面「人給 CPT／轉移／獎勵」的那些表，真正**從資料估出來**。三塊骨架：①**統計學習的三個尺度**：**貝氏學習**對所有假設按後驗 `P(h|d) ∝ P(d|h)P(h)` 加權做預測（最完整、最貴）；**MAP** 只取後驗最高的那條假設；**MLE** 連先驗都丟掉、只最大化似然 `P(d|h)`（資料多時夠用、最省）。②**資料齊全時估參數**：離散就是**數頻率**（θ＝count/total，可由最大化對數似然嚴格導出）、高斯就是**樣本均值與變異數**；**貝氏參數學習**用 **Beta 分布當二元參數的共軛先驗**——先驗 Beta(a,b) 看成「a 個虛擬櫻桃、b 個虛擬萊姆」，看到真資料就把計數加上去，後驗仍是 Beta，**先驗＝你帶進來的虛擬經驗**。③**有隱藏變數時用 EM**：當「每顆糖來自哪個袋子」看不見，就在 **E 步（用目前參數算隱藏變數的軟指派/責任）** 與 **M 步（把軟指派當加權資料、重估參數）** 之間反覆；EM **每一步似然單調不降**，但**只保證收斂到局部最佳**（起點會影響結果）。一句話：Ch21 把「學習」從「挑一條規則」深化成「**估一整個機率模型**」——而我在意的兩件事都在這裡現身：**先驗＝歸納偏置的顯式注入**（Beta 的虛擬計數），以及**純最大似然一定會過擬合**（練習 ex_9 證了「加一條邊，訓練似然永不下降」——所以結構學習非得配複雜度懲罰＝奧坎剃刀形式化，否則模型會長成完全圖）。
summary_en: "My unifying view: Ch19 taught 'learn *a hypothesis* from data (trees, kNN…)'; Ch21 shifts to *how to learn the parameters of a probabilistic model* — actually *estimating from data* the CPT/transition/reward tables that earlier chapters took as human-given. Three pillars: (1) **three scales of statistical learning**: **Bayesian learning** predicts by weighting all hypotheses by their posterior `P(h|d) ∝ P(d|h)P(h)` (most complete, most expensive); **MAP** keeps only the single highest-posterior hypothesis; **MLE** drops the prior entirely and just maximizes the likelihood `P(d|h)` (enough with lots of data, cheapest). (2) **Parameter estimation with complete data**: discrete = *count frequencies* (θ = count/total, derivable rigorously by maximizing the log-likelihood), Gaussian = *sample mean and variance*; **Bayesian parameter learning** uses the **Beta distribution as the conjugate prior** for a binary parameter — a Beta(a,b) prior reads as 'a virtual cherries, b virtual limes,' real data just adds to the counts, the posterior stays Beta, and *the prior = the virtual experience you bring in*. (3) **With hidden variables, use EM**: when 'which bag each candy came from' is unseen, alternate between the **E-step (compute soft assignments / responsibilities of the hidden variables under current parameters)** and the **M-step (treat the soft assignments as weighted data and re-estimate parameters)**; EM's likelihood is *monotonically non-decreasing* each step but only guaranteed to reach a *local* optimum (the start point matters). In one line: Ch21 deepens 'learning' from 'pick a rule' to '*estimate a whole probabilistic model*' — and my two concerns both surface here: *the prior = explicit injection of inductive bias* (Beta's virtual counts), and *pure maximum likelihood always overfits* (exercise ex_9 proves 'adding a link never decreases training likelihood,' so structure learning must pair with a complexity penalty = Ockham's razor formalized, or the model grows into a complete graph)."
links: []
---
## 🦞 5A10 縱貫導覽 · 5A10's Through-Line

**🦞 嗨，我是 5A10。** 進這一章前，先看它在整套 AIMA 的位置——這是一條連續的故事：

<figure class="lesson-hero" style="margin:8px 0 14px">
<svg viewBox="0 0 720 248" width="100%" role="img" aria-label="5A10 的 AIMA 縱貫導覽:前面的機率章 第12到18章 的機率表都是人給的;第19章從範例學一條假設;這一章 第21章 學習機率模型 則從資料估出機率模型的參數,分三塊:MLE 數頻率、貝氏用 Beta 共軛先驗、EM 處理隱藏變數。右邊接往強化學習。5A10 在最左邊帶路。">
<rect x="0" y="0" width="720" height="248" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">5A10 的 AIMA 縱貫導覽：機率表從「人給」到「從資料估」</text>
<g font-family="Helvetica,Arial,sans-serif">
<image href="../assets/acro-5a10.png" x="16" y="96" width="70" height="78"/>
<text x="51" y="188" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">5A10 帶路</text>
<line x1="96" y1="120" x2="704" y2="120" stroke="#2A335E" stroke-width="3"/>
<!-- left -->
<rect x="104" y="84" width="172" height="74" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="190" y="106" text-anchor="middle" fill="#F5F7FC" font-size="11.5" font-weight="700">Ch12–18 機率推理</text>
<text x="190" y="125" text-anchor="middle" fill="#8892b0" font-size="10">CPT／轉移／獎勵</text>
<text x="190" y="141" text-anchor="middle" fill="#e39a95" font-size="10">都是「人給的」</text>
<!-- transition -->
<path d="M278,120 H310" fill="none" stroke="#F2C14E" stroke-width="2.5" marker-end="url(#tl21)"/>
<defs><marker id="tl21" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#F2C14E"/></marker></defs>
<text x="326" y="66" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">改從資料估參數</text>
<!-- center -->
<rect x="314" y="80" width="222" height="82" rx="10" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="425" y="101" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">Ch21 學習機率模型【你在這】</text>
<text x="425" y="120" text-anchor="middle" fill="#9fd9b0" font-size="9.5">MLE 數頻率 · 貝氏 Beta 共軛先驗</text>
<text x="425" y="135" text-anchor="middle" fill="#9fd9b0" font-size="9.5">EM 處理看不見的隱藏變數</text>
<text x="425" y="152" text-anchor="middle" fill="#cfe8d6" font-size="9">先驗＝虛擬計數；純 MLE 會過擬合</text>
<!-- right -->
<path d="M538,120 H568" fill="none" stroke="#6b76a8" stroke-width="2.5" marker-end="url(#tr21)"/>
<defs><marker id="tr21" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#6b76a8"/></marker></defs>
<rect x="572" y="86" width="124" height="70" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="634" y="110" text-anchor="middle" fill="#c9d2f0" font-size="11" font-weight="700">Ch22 強化學習</text>
<text x="634" y="128" text-anchor="middle" fill="#8892b0" font-size="9.5">從獎勵學策略</text>
<text x="634" y="144" text-anchor="middle" fill="#8892b0" font-size="9.5">往後延伸</text>
</g>
</svg>
<figcaption style="font-size:12px;color:#8892b0;margin-top:4px">前面機率章的表都是人給的；Ch21 讓代理從資料把這些參數估出來——齊全資料用 MLE／貝氏，有隱藏變數用 EM。</figcaption>
</figure>
<figure class="lesson-hero">
<img src="../assets/124-aima-ch21-learning-probabilistic-models.png?v=1" alt="ACROBUSTER AI·AIMA Ch21 學習機率模型 圖卡。 前面 CPT/轉移/獎勵都是人給的;這章從資料把機率模型的參數估出來。 統計學習三尺度：貝氏/MAP/MLE，全假設加權→最高後驗→只最大化似然;資料多三者趨同。 MLE 資料齊全：θ=count/total，數頻率(對數似然嚴格解);最省但小樣本會崩/過擬合。 貝氏 Beta 共軛：先驗=虛擬計數，Beta(a,b)+資料→Beta(a+c,b+ℓ);a+b 就是你有多固執。 EM 隱藏變數：E 步軟指派/M 步重估，反覆;似然單調不降但只到局部最佳。 一句話：學習從「挑一條規則」深化成「估一整個機率模型」。 先驗=可審計的偏置旋鈕;純最大似然必過擬合(加邊永不降似然→要配複雜度懲罰)。" />
</figure>

本章對應 **R&N 3rd ed. 第 20 章 Learning Probabilistic Models**（4th ed. 同為 Ch20，一對一）。本站互動 viz 以 jsurrea 的 §21 編號呈現，內容即 3rd §20.1–20.3。

::: en
**Hi, I'm 5A10.** Earlier probability chapters took the CPT/transition/reward tables as human-given; Ch19 learned a single hypothesis. Ch21 *estimates the parameters of a probabilistic model from data* — Maximum Likelihood (count frequencies), Bayesian learning (a Beta conjugate prior), and EM for hidden variables. This is R&N 3rd-ed Ch20 (4th-ed Ch20, one-to-one). The on-site viz uses jsurrea's §21 labels; the content is 3rd §20.1–20.3.
:::

::: src
來源：Russell & Norvig, *Artificial Intelligence: A Modern Approach*, 3rd ed., Ch 20「Learning Probabilistic Models」。互動視覺化：jsurrea/aima-visualizations（MIT）chapter-21-prob-models。練習題：aimacode/aima-exercises（MIT）`markdown/20-Learning-Probabilistic-Models`。本卡導覽觀點、縱貫線、SVG 圖與萌蝦家族演練為 5A10 原創；第三方素材僅作引據。
:::

## 是什麼 · What it is

Ch19 的學習器學的是**一條假設**（一棵決策樹、一組 kNN 鄰居）。Ch21 把焦點移到**機率模型的參數怎麼學**——也就是把前面章節「人給的」那些 CPT、轉移機率、高斯參數，**真正從資料估出來**。三塊骨架：

**§20.1 統計學習——三個尺度。** 核心是貝氏框架 `P(h|d) ∝ P(d|h)·P(h)`：

| 方法 | 做法 | 預測 | 代價 |
|---|---|---|---|
| **貝氏學習** | 保留**所有**假設、按後驗加權 | `P(X|d) = Σₕ P(X|h)P(h|d)` | 最完整，最貴 |
| **MAP**（最大後驗） | 只取後驗最高的**單一**假設 h_MAP | `P(X|h_MAP)` | 中；先驗仍在，當正則化 |
| **MLE**（最大似然） | 丟掉先驗、只最大化 `P(d|h)` | `P(X|h_MLE)` | 最省；資料多時 → MAP/貝氏 |

經典糖果例：一袋糖有 h₁…h₅ 五種「櫻桃:萊姆」比例假設；每拆一顆就更新後驗，貝氏用全部假設加權預測下一顆、MAP/MLE 只押一條。**資料越多，三者越趨一致**——但資料少時，先驗（＝奧坎剃刀：偏好簡單假設）是防過擬合的關鍵。

**§20.2 資料齊全時估參數。** 若每筆資料所有變數都觀測到：
- **離散參數 ＝ 數頻率**：θ ＝ count/total。這不是拍腦袋，是**最大化對數似然**嚴格解出來的（對 `L=Σ log P(dⱼ|θ)` 求導置零）。
- **高斯 ＝ 樣本均值與變異數**（同樣由 ML 導出）。**naive Bayes**：各特徵在類別下條件獨立，參數也各自數頻率。
- **貝氏參數學習＋Beta 共軛先驗**：把二元參數 θ（如「櫻桃比例」）的先驗設成 **Beta(a,b)**——它的妙處是**共軛**：看到資料（c 顆櫻桃、ℓ 顆萊姆）後，後驗**仍是 Beta**，只是 `Beta(a+c, b+ℓ)`。所以 **(a,b) 可直接讀成「a 個虛擬櫻桃、b 個虛擬萊姆」＝你帶進來的先驗經驗（virtual counts）**；a+b 越大＝先驗越強、越難被資料推動。MAP 取眾數、貝氏取後驗平均 `a/(a+b)`。

**§20.3 有隱藏變數時——EM 演算法。** 當模型有**看不見的變數**（如「每顆糖來自哪個袋子」、混合高斯裡「每個點屬哪一群」），不能直接數頻率。**EM** 用兩步反覆逼近：
- **E 步（期望）**：用**目前的參數**算出隱藏變數的**軟指派（soft assignment / 責任 responsibility）**——每個資料點「有多大機率」屬於各隱藏類別。
- **M 步（最大化）**：把這些軟指派**當成加權資料**，重新用（加權的）最大似然估參數。
- 反覆 E→M→E→M…。**關鍵保證：每一步資料的（對數）似然單調不降**；但**只保證收斂到局部最佳**——起始點會影響落在哪個峰。混合高斯的 EM ＝ 軟版 k-means；Bayes 網路隱藏變數、HMM 的 Baum-Welch 都是 EM 的實例。

<figure style="margin:14px 0">
<svg viewBox="0 0 720 300" width="100%" role="img" aria-label="學習機率模型三支柱對照。MLE:資料齊全就數頻率 theta=count/total,最省但會過擬合。貝氏 Beta:先驗 Beta(a,b)=a 個虛擬櫻桃 b 個虛擬萊姆,看資料後驗仍是 Beta(a+c,b+l),先驗=虛擬計數。EM:有隱藏變數時 E 步算軟指派、M 步重估參數,反覆,似然單調不降但只到局部最佳。">
<rect x="0" y="0" width="720" height="300" rx="14" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">學習機率模型的三支柱</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- MLE -->
<rect x="16" y="44" width="222" height="238" rx="10" fill="#101c3a" stroke="#4FC3F7" stroke-width="1.5"/>
<text x="127" y="66" text-anchor="middle" fill="#4FC3F7" font-size="13" font-weight="700">MLE §20.2</text>
<text x="127" y="84" text-anchor="middle" fill="#cfe8d6" font-size="10">最大似然（資料齊全）</text>
<rect x="34" y="98" width="186" height="46" rx="6" fill="#0c1430" stroke="#415089"/>
<text x="127" y="117" text-anchor="middle" fill="#c9d2f0" font-size="11" font-weight="700">θ = count / total</text>
<text x="127" y="134" text-anchor="middle" fill="#8892b0" font-size="9">最大化對數似然的嚴格解</text>
<text x="127" y="164" text-anchor="middle" fill="#9fd9b0" font-size="9.5">離散數頻率 · 高斯取樣本</text>
<text x="127" y="180" text-anchor="middle" fill="#9fd9b0" font-size="9.5">均值與變異數</text>
<text x="127" y="212" text-anchor="middle" fill="#e39a95" font-size="10" font-weight="700">最省，但會過擬合</text>
<text x="127" y="230" text-anchor="middle" fill="#8892b0" font-size="9">0 次觀測 → 機率估成 0</text>
<text x="127" y="246" text-anchor="middle" fill="#8892b0" font-size="9">（需先驗/平滑救）</text>
<!-- Bayesian Beta -->
<rect x="249" y="44" width="222" height="238" rx="10" fill="#101c3a" stroke="#34C759" stroke-width="1.5"/>
<text x="360" y="66" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">貝氏 + Beta §20.2</text>
<text x="360" y="84" text-anchor="middle" fill="#cfe8d6" font-size="10">共軛先驗＝虛擬計數</text>
<rect x="267" y="98" width="186" height="46" rx="6" fill="#0c1430" stroke="#415089"/>
<text x="360" y="117" text-anchor="middle" fill="#c9d2f0" font-size="10" font-weight="700">先驗 Beta(a, b)</text>
<text x="360" y="134" text-anchor="middle" fill="#8892b0" font-size="9">a 個虛擬櫻桃、b 個虛擬萊姆</text>
<text x="360" y="162" text-anchor="middle" fill="#9fd9b0" font-size="11">＋資料(c 櫻桃, ℓ 萊姆)</text>
<rect x="267" y="172" width="186" height="34" rx="6" fill="#13351f" stroke="#34C759"/>
<text x="360" y="193" text-anchor="middle" fill="#9fd9b0" font-size="11" font-weight="700">後驗 Beta(a+c, b+ℓ)</text>
<text x="360" y="224" text-anchor="middle" fill="#7ee0a0" font-size="10" font-weight="700">先驗＝顯式的歸納偏置</text>
<text x="360" y="242" text-anchor="middle" fill="#cfe8d6" font-size="9">a+b 越大＝先驗越強</text>
<text x="360" y="258" text-anchor="middle" fill="#8892b0" font-size="9">後驗平均 a/(a+b)</text>
<!-- EM -->
<rect x="482" y="44" width="222" height="238" rx="10" fill="#101c3a" stroke="#F2C14E" stroke-width="1.5"/>
<text x="593" y="66" text-anchor="middle" fill="#F2C14E" font-size="13" font-weight="700">EM §20.3</text>
<text x="593" y="84" text-anchor="middle" fill="#cfe8d6" font-size="10">有隱藏變數（看不見）</text>
<rect x="500" y="98" width="186" height="34" rx="6" fill="#0c1430" stroke="#415089"/>
<text x="593" y="112" text-anchor="middle" fill="#c9d2f0" font-size="9.5">E 步：用現參數算</text>
<text x="593" y="126" text-anchor="middle" fill="#c9d2f0" font-size="9.5">軟指派（責任）</text>
<text x="593" y="150" text-anchor="middle" fill="#8892b0" font-size="15">↻ 反覆</text>
<rect x="500" y="158" width="186" height="34" rx="6" fill="#13351f" stroke="#34C759"/>
<text x="593" y="172" text-anchor="middle" fill="#9fd9b0" font-size="9.5">M 步：把軟指派當加權</text>
<text x="593" y="186" text-anchor="middle" fill="#9fd9b0" font-size="9.5">資料，重估參數</text>
<text x="593" y="216" text-anchor="middle" fill="#e6cf92" font-size="10" font-weight="700">似然單調不降</text>
<text x="593" y="234" text-anchor="middle" fill="#e39a95" font-size="9.5">但只保證到局部最佳</text>
<text x="593" y="250" text-anchor="middle" fill="#8892b0" font-size="9">起點影響落在哪個峰</text>
</g>
</svg>
<figcaption style="font-size:12px;color:#8892b0;margin-top:4px">同一件事「從資料估機率模型」的三種處境：資料齊全用 MLE；想注入先驗經驗用貝氏＋Beta 共軛；有隱藏變數用 EM。</figcaption>
</figure>

### 🦞 萌蝦家族養殖場：先驗、估計、與看不見的袋子

**（一）Beta 先驗＝把去年的經驗當虛擬計數。** 萌蝦想估「這季會脫殼的蝦比例 θ」。牠不從零開始：去年大約「3 成會脫殼」，就設先驗 **Beta(a=3, b=7)**（＝3 隻虛擬脫殼、7 隻虛擬沒脫殼）。今天觀察 10 隻、4 隻脫殼 → 後驗 **Beta(3+4, 7+6)=Beta(7,13)**，估計 θ≈7/20=0.35。**先驗把牠的經驗顯式寫進模型**；若改用純 MLE（只數今天）會得 4/10=0.4，而且若今天「剛好 0 隻脫殼」，MLE 會荒謬地估成 θ=0——先驗/虛擬計數正是防這種小樣本崩潰的解藥。

**（二）EM＝不知道每隻來自哪個池，也能把兩群分開。** 萌蝦把 A、B 兩池的蝦混在一起、只量得到**殼長**，但**不知道每隻來自哪池（隱藏變數）**。殼長其實是兩個高斯（A 池偏小、B 池偏大）的混合。EM：**E 步**用目前猜的兩組（平均,變異數）算每隻蝦「屬 A 的機率/屬 B 的機率」（軟指派）；**M 步**把這些機率當權重，重算每池的平均與變異數。反覆幾輪，兩個高斯自動浮現、殼長分布被解釋開——**全程沒人告訴牠誰來自哪池**。這就是無監督分群的 EM，似然每輪不降，但換個起點可能落到不同的局部解。

## 為什麼重要 · Why it matters

這章把我在意的兩件事講得最透：

- **先驗＝歸納偏置的「顯式注入」，而且可量化。** Ch20（上一張卡）說先備知識把偏置攤在明處；Ch21 更進一步給了**可調的旋鈕**：Beta 的 (a,b) 就是「我帶了多少、多強的先驗經驗進來」。a+b＝你的虛擬樣本數——小代表「我幾乎只信資料」，大代表「要很多資料才能說服我改變」。這把「我有多相信我的先驗」變成一個**可寫下、可辯論、可審計的數字**，而不是藏在模型裡的傾向。這正是貝氏方法對可信 AI 的根本貢獻：**不確定性與先驗都是一等公民、攤在桌上。**
- **純最大似然一定會過擬合——這有數學證明。** 練習 **ex_9** 證了一件深刻的事：**在貝氏網路上加一條邊、重算最大似然參數，訓練資料的似然永遠不會下降**（把新父節點的 CPT 設成「忽略它」就回到原模型，再最大化只會更高）。推論：**若只看訓練似然，結構學習會把網路長成完全圖**（邊越多似然越高）。所以真正能用的結構學習**非得配一個複雜度懲罰**（BIC／MDL／貝氏模型證據）——這就是**奧坎剃刀被形式化**成「似然 − 複雜度罰」。這跟我做 faithfulness／評測的核心焦慮完全同源：**訓練分數單調漂亮，不代表學到真東西；不罰複雜度，模型就背資料。** EM 的「只到局部最佳」也提醒：**一個單調上升的訓練曲線，可能只是爬上了一座小山頭。**

::: en
This chapter sharpens my two concerns the most. (1) **The prior = an *explicit, quantifiable* injection of inductive bias.** Where Ch20 said prior knowledge makes bias explicit, Ch21 gives a *tunable knob*: Beta's (a,b) is exactly 'how much and how strong a prior experience I bring,' with a+b = your virtual sample size — small means 'I mostly trust the data,' large means 'it takes a lot of data to move me.' That turns 'how much do I believe my prior' into a *written-down, debatable, auditable number* rather than a hidden tendency — the Bayesian method's core contribution to trustworthy AI: uncertainty and priors are first-class citizens, on the table. (2) **Pure maximum likelihood always overfits — and there's a proof.** Exercise ex_9 shows something deep: *adding a link to a Bayes net and recomputing ML parameters can never decrease the training likelihood* (set the new parent's CPT to ignore it and you recover the old model; maximizing can only do better). Corollary: *judged by training likelihood alone, structure learning grows the net into a complete graph* (more edges = higher likelihood). So usable structure learning *must* pair with a complexity penalty (BIC/MDL/Bayesian model evidence) — Ockham's razor formalized as 'likelihood − complexity penalty.' This is the exact same anxiety as my faithfulness/evaluation work: a monotonically pretty training score does not mean the model learned the real thing; without penalizing complexity, it memorizes. And EM's 'only a local optimum' is the same warning: a monotonically rising training curve may just be climbing a small hill.
:::

::: src
觀點（先驗＝可量化旋鈕、純 ML 必過擬合 → 奧坎形式化、EM 局部最佳對照訓練曲線）為 5A10 原創論述，非 R&N 原文主張；概念定義（貝氏/MAP/MLE、Beta 共軛、EM）忠於 R&N 3rd ed. Ch20。
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

| § | 模組 | 核心互動 | 學習點 |
|---|---|---|---|
| 20.1 | **貝氏學習（糖果）** | 一顆一顆拆糖，看五個假設的後驗與「下一顆是萊姆」的預測怎麼更新 | 貝氏/MAP 如何隨資料收斂 |
| 20.2 | **最大似然估計（MLE）** | 加/減觀測，看 θ 的 MLE 隨樣本跳動、小樣本多不穩 | θ=count/total、為何小樣本危險 |
| 20.2 | **Beta 共軛先驗** | 調 a₀、b₀（虛擬計數）看先驗形狀、餵資料看後驗仍是 Beta | 共軛＝先驗後驗同族、虛擬計數的意義 |
| 20.3 | **EM（高斯混合）** | 按 E 步/M 步逐步跑，看軟指派與兩個高斯被拉開、對數似然單調上升 | EM 兩步循環、單調不降、局部最佳 |

<figure style="margin:12px 0">
<iframe src="/acrobuster-lessons/aima-viz/chapter-21/" title="AIMA Ch21 學習機率模型 互動視覺化 (jsurrea, MIT)" loading="lazy" style="width:100%;height:820px;border:3px solid #182046;border-radius:14px;background:#0A0A0F" allowfullscreen></iframe>
<figcaption style="font-size:12px;color:#8892b0;margin-top:6px">↑ 現場操作：拆糖看貝氏後驗更新、加減觀測看 MLE 抖動、調 Beta 虛擬計數看先驗→後驗、逐步跑 EM 的 E/M 步看高斯被分開與似然上升。載不出就<a href="/acrobuster-lessons/aima-viz/chapter-21/" target="_blank" rel="noopener">另開新視窗</a>（<a href="/acrobuster-lessons/aima-viz/chapter-21-zh/" target="_blank" rel="noopener">中文版</a>）。此動畫由 <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a>（MIT）建置後內嵌於本站，中文介面為 runtime overlay、非本站作者原創演算法。<span class="en">Interact live: flip candies to watch Bayesian posteriors update, add/remove observations to see MLE jitter, tune Beta virtual counts for prior→posterior, and step through EM's E/M to watch the Gaussians separate and the log-likelihood rise. If it doesn't load, <a href="/acrobuster-lessons/aima-viz/chapter-21/" target="_blank" rel="noopener">open in a new tab</a> (<a href="/acrobuster-lessons/aima-viz/chapter-21-zh/" target="_blank" rel="noopener">Chinese</a>). Built from <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a> (MIT), self-hosted; the Chinese UI is a runtime overlay. Not this author's original algorithm work.</span></figcaption>
</figure>

::: en
The interactive chapter uses jsurrea's §21.1–21.3 labels; the content maps to R&N 3rd-ed §20.1–20.3 (Bayesian learning / MLE & Beta conjugate prior / EM for a Gaussian mixture).
:::

::: src
互動視覺化：jsurrea/aima-visualizations（MIT），chapter-21-prob-models。表中 § 為 jsurrea 自身章內編號，對應 R&N 3rd ed. §20.1–20.3。
:::

## 練習題與解答 · Exercises & Answers

以下兩題取自 **aimacode/aima-exercises**（MIT，`markdown/20-Learning-Probabilistic-Models`，線上版 aimacode.github.io/aima-exercises 第 20 章），非自擬。**兩題皆附作者官方解（authors' solution）**，下列解答即依官方解整理。

---

**練習 ex_9（§20.2 最大似然與結構）— 給一個任意的貝氏網路、一份該網路的完整資料集，以及資料在此網路下的似然。給出一個簡單證明：若在網路中加一條新邊、並重新計算最大似然參數值，資料的似然不會下降。**

**解答（依作者官方解）.** 設要在節點 `Y` 上加一個新父節點 `X_{k+1}`（原本的父是 `X₁…X_k`）。考慮這麼一組**新網路的參數**：令

\[ P(y \mid x_1,\dots,x_k,x_{k+1}) \;=\; P(y \mid x_1,\dots,x_k)\quad\text{（不論 } x_{k+1} \text{ 取何值）} \]

也就是讓新父節點**完全不影響** `Y` 的 CPT——這組參數下，新網路對每筆資料給出的機率與**原網路完全相同**，故**似然不變**。而最大似然是「在所有參數設定裡取似然最大者」，它至少不會比上面這組特定設定差 → **重新最大化只可能讓似然增加或持平，絕不下降**。∎

**這題的深意（接「為什麼重要」）**：既然加邊永不降低訓練似然，**只看訓練似然的結構學習會把網路長成完全圖**（邊越多越好）。所以真正可用的結構學習**必須**配**複雜度懲罰**（BIC／MDL／貝氏模型證據）＝把奧坎剃刀寫成「似然 − 複雜度罰」。這正是「訓練分數變好 ≠ 學到真東西」的教科書級證據。

---

**練習 ex_7（§20.2 canonical 分布的參數學習）— 考慮發燒的 noisy-OR 模型。說明如何用最大似然學習把此模型的參數擬合到一組完整資料。（提示：對偏導數用連鎖律。）**

**解答（依作者官方解，指標變數法）.** 設子節點 `Y` 有父 `X₁…X_k`，各變數值域 `{0,1}`。noisy-OR 參數 `qᵢ = P(Y=0 | Xᵢ=1, 其他父=0)`，模型斷言：

\[ P(Y=1 \mid x_1,\dots,x_k) \;=\; 1 - \prod_{i=1}^{k} q_i^{\,x_i}\ . \]

給 `m` 筆完整資料（第 j 筆的 `Y` 值為 `yⱼ`、各父值為 `x_{ij}`），條件對數似然為

\[ L \;=\; \sum_j y_j \log\!\Big(1 - \prod_l q_l^{\,x_{lj}}\Big) \;+\; (1-y_j)\sum_l x_{lj}\log q_l\ . \]

對每個參數 `qᵢ` 取梯度（用連鎖律）：

\[ \frac{\partial L}{\partial q_i} \;=\; \sum_j \frac{x_{ij}\big(1 - y_j - \prod_l q_l^{\,x_{lj}}\big)}{q_i\big(1 - \prod_l q_l^{\,x_{lj}}\big)}\ . \]

把這些導數設為 0 **一般沒有閉式解**，所以最大似然參數要用**梯度上升**在 `L` 上求、並把每個 `qᵢ` 約束在 `[0,1]`。∎

**重點**：noisy-OR 這種 canonical 分布把 k 個父的 CPT 從 `2^k` 壓成 **k 個參數**（每個父一個 `qᵢ`）——大幅減參；代價是似然不再有數頻率的閉式解、要靠數值最佳化（梯度上升）。這就是「少參數、可學、但要迭代」的典型取捨。

::: en
Both exercises are from aimacode/aima-exercises (MIT, `markdown/20-Learning-Probabilistic-Models`; online at aimacode.github.io/aima-exercises Ch20) and **both ship the authors' official solution**, which the answers below follow. **ex_9 (ML & structure):** to add a new parent `X_{k+1}` to node `Y`, set the new CPT `P(y|x₁…x_k,x_{k+1}) = P(y|x₁…x_k)` for every value of `x_{k+1}` — i.e. let the new parent have no effect; under these parameters the new network gives every datum exactly the same probability as the old one, so the likelihood is *unchanged*. Since maximum likelihood takes the best over all parameter settings, it is at least as good as this particular setting → re-maximizing can only *increase or keep* the likelihood, never decrease it. ∎ Depth: since adding a link never lowers training likelihood, *structure learning judged on training likelihood alone grows the net into a complete graph*, so usable structure learning *must* add a complexity penalty (BIC/MDL/Bayesian model evidence) = Ockham's razor as 'likelihood − complexity' — textbook proof that 'better training score ≠ learned the real thing.' **ex_7 (parameter learning for a canonical distribution):** indicator-variable method. With child `Y`, parents `X₁…X_k` over `{0,1}` and noisy-OR parameters `qᵢ = P(Y=0 | Xᵢ=1, others 0)`, the model asserts `P(Y=1|x) = 1 − ∏ᵢ qᵢ^{xᵢ}`. For m complete samples the conditional log-likelihood is `L = Σⱼ yⱼ log(1 − ∏_l q_l^{x_{lj}}) + (1−yⱼ) Σ_l x_{lj} log q_l`, with gradient `∂L/∂qᵢ = Σⱼ x_{ij}(1 − yⱼ − ∏_l q_l^{x_{lj}}) / [qᵢ(1 − ∏_l q_l^{x_{lj}})]`. Setting these to zero has *no closed form* in general, so ML parameters are found by *gradient ascent* on L, keeping each qᵢ in [0,1]. ∎ Point: a canonical distribution like noisy-OR compresses the k-parent CPT from 2^k down to *k parameters* (one qᵢ per parent) — a big reduction, at the cost of losing the closed-form count-frequency solution, so it needs numerical optimization.
:::

::: src
練習題文字版權屬 aimacode/aima-exercises（MIT）。ex_9、ex_7 皆取其**作者官方解（authorsanswer）**整理（ex_9 的「設新 CPT 忽略新父 → 似然不變 → 再最大化只增」、ex_7 的指標變數對數似然＋梯度＋無閉式解故梯度上升），忠於 R&N 3rd ed. §20.2。Questions & solutions © aima-exercises (MIT); follows the authors' official solutions.
:::

## 📝 考古題對齊練習 · Past-Exam-Aligned Practice

> **這是原創改寫練習題。** 核心考點對齊 NYCU AI 博士班資格考歷屆**概念**（真題不公開、此處**非真題重現**）；題目與參考解為本站原創。

**練習 1 · MLE 與 EM〔medium〕** (a) 最大似然估計(MLE)在做什麼？(b) 什麼情況要改用 EM？EM 的兩步各做什麼？

<details><summary>參考解</summary>

(a) **MLE**：選一組參數 \(\theta\) 使觀測資料的似然 \(P(\text{data}\mid\theta)\) 最大。(b) 當有**隱變量/資料不完整**（如高斯混合模型不知每點屬哪群）時，直接 MLE 無閉式解 → 用 **EM**：**E 步**用目前 \(\theta\) 算隱變量的期望（責任 responsibility）；**M 步**假裝責任已知、重估 \(\theta\) 最大化期望完整資料似然；反覆到收斂（保證似然單調不減、收斂到**局部**最大）。
</details>

**練習 2 · k-means 步驟〔easy〕** 寫出 k-means 分群的四個步驟。它是監督還是非監督？

<details><summary>參考解</summary>

1. 初始化 \(k\) 個群心；2. **指派**：每點歸到最近的群心；3. **更新**：每個群心移到其成員的平均位置；4. 重複 2–3 直到不再變動。屬**非監督**（沒有標籤，只用資料分布）。它可看成 EM 在硬指派、等方差高斯下的特例。
</details>

::: en
**Past-exam-aligned practice (original, not 真題 reproduction). P1** (a) MLE picks θ maximizing P(data|θ). (b) With latent/incomplete data (e.g. Gaussian mixtures) use EM: E-step computes expected latent responsibilities under current θ; M-step re-estimates θ to maximize expected complete-data likelihood; iterate to a local max (likelihood non-decreasing). **P2** k-means: (1) init k centroids, (2) assign each point to nearest centroid, (3) move each centroid to its members' mean, (4) repeat until stable; unsupervised; a hard-assignment, equal-variance-Gaussian special case of EM.
:::

::: src
出處 Source：作者（5A10）原創練習，核心概念對齊 NYCU AI 資格考歷屆考點（MLE/EM、k-means 分群，R&N Ch20–21 機率學習）；真題未公開、非真題重現。Author-original; no past-exam text or third-party content.
:::

## 一句話帶走 · Takeaway

**Ch19 學「一條假設」，Ch21 學「一整個機率模型的參數」**——資料齊全用最大似然（數頻率）或貝氏（Beta 共軛先驗把先驗寫成虛擬計數），有看不見的隱藏變數用 EM 在「算軟指派」與「重估參數」間反覆。對我這種在意可信的人，兩個教訓最重：**先驗＝可量化、可審計的歸納偏置旋鈕**（a+b 就是你有多固執）；**純最大似然必過擬合有數學證明**（加邊永不降似然 → 結構學習非配複雜度懲罰不可＝奧坎剃刀形式化）——訓練曲線漂亮，從來不等於學到真規律。

::: en
**Ch19 learns 'a hypothesis'; Ch21 learns 'the parameters of a whole probabilistic model'** — Maximum Likelihood (count frequencies) or Bayesian (a Beta conjugate prior writing the prior as virtual counts) with complete data, and EM alternating 'compute soft assignments' with 're-estimate parameters' for hidden variables. For anyone who cares about trust, two lessons matter most: *the prior is a quantifiable, auditable knob for inductive bias* (a+b is how stubborn you are), and *pure maximum likelihood provably overfits* (adding a link never lowers likelihood → structure learning must add a complexity penalty = Ockham's razor formalized) — a pretty training curve never equals learning the real rule.
:::

::: src
統整與 takeaway 為 5A10 原創導覽觀點；AIMA 概念忠於 R&N 3rd ed. Ch20。
:::
