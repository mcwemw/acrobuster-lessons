---
id: "127"
slug: aima-ch22-deep-learning
tag: AI/AIMA
title: "AIMA Ch22：深度學習——前面的學習章要你「挑好特徵」，這一章讓網路自己把特徵學出來。計算圖＋反向傳播是引擎，泛化（學到結構 vs 背答案）是良心"
title_en: "AIMA Ch22: Deep Learning — Earlier Learning Chapters Asked You to Hand-Pick Features; This One Lets the Network Learn Them. Computation Graphs + Backprop Are the Engine, Generalization (Learning Structure vs Memorizing) Is the Conscience"
title_short: AIMA Ch22 深度學習
summary: 我的統整觀點：這是 4th-ed 全新章（3rd 無獨立對應）。前面的學習章（Ch19 從範例學習）要你「先想好用什麼特徵」；深度學習把這件事也自動化——用多層非線性把原始輸入（像素、字元）逐層轉成越來越有用的表示，特徵不再手工挑、而是從資料學出來（representation learning）。核心機制只有兩件：①把任何網路寫成計算圖（節點＝運算、邊＝資料流），②用反向傳播沿鏈鎖法則把「損失對每個權重的梯度」一次算完（自動微分），再用 SGD／Adam 更新。四個關鍵零件：前饋網路＋激活函數（ReLU／sigmoid／softmax，給非線性）、CNN（共享權重＋池化，為影像的平移不變性量身打造）、RNN／LSTM（把隱狀態沿時間傳遞，處理序列）、以及泛化（dropout／權重衰減／早停，對抗過擬合）。三條我想接的橋：反向傳播＝信用分配（把最終誤差公平分給每個參數），是「可究責」的機械原型；泛化缺口（訓練準但驗證爛、甚至能把隨機標籤背到 100%）正是我做 faithfulness 最在意的問題——模型到底學到結構、還是背了答案？這題有一個漂亮的檢測（ex_9c 隨機標籤測試）。而深度學習用「可學表示」換到了強大，卻也換走了可解釋性——這正是 trustworthy AI 的根本張力：越強越黑箱，所以驗證（泛化、忠實度）比任何時候都重要。
summary_en: "My unifying view: this is a 4th-ed-new chapter (no standalone 3rd-ed counterpart). Earlier learning chapters (Ch19, Learning from Examples) asked you to pick features first; deep learning automates that too — stacking nonlinear layers to transform raw input (pixels, characters) into progressively more useful representations, so features are learned from data rather than hand-picked (representation learning). The core mechanism is just two things: (1) write any network as a computation graph (nodes = operations, edges = data flow), and (2) use backpropagation to compute the gradient of the loss w.r.t. every weight in one sweep via the chain rule (automatic differentiation), then update with SGD/Adam. Four key parts: feedforward nets + activations (ReLU/sigmoid/softmax for nonlinearity), CNNs (shared weights + pooling, built for the translation invariance of images), RNN/LSTM (hidden state carried through time, for sequences), and generalization (dropout/weight decay/early stopping against overfitting). Three bridges I want to draw: backprop = credit assignment (fairly distributing the final error to every parameter), the mechanical prototype of accountability; the generalization gap (train-accurate but validation-poor, even memorizing random labels to 100%) is exactly my faithfulness concern — did the model learn structure or memorize answers? (ex_9c's random-label test is a beautiful probe). And deep learning trades learned representations for power at the cost of interpretability — the fundamental trustworthy-AI tension: the more powerful, the more black-box, so verification (generalization, faithfulness) matters more than ever."
links: []
---
## 🦞 5A10 縱貫導覽 · 5A10's Through-Line

**🦞 嗨，我是 5A10。** 進這一章前，先看它在整套 AIMA 的位置——這是 **4th 版才新增的一章**，標記著 AIMA 正式納入深度學習革命：

<figure class="lesson-hero" style="margin:8px 0 14px">
<svg viewBox="0 0 720 248" width="100%" role="img" aria-label="5A10 的 AIMA 縱貫導覽:前面的學習章 Ch19 從範例學習要你先挑好特徵。這一章 4th 版新增的 Ch21 深度學習 把挑特徵也自動化:用多層非線性讓網路自己從資料學出表示,計算圖加反向傳播是引擎。右邊接往 Ch22 強化學習。5A10 在最左邊帶路。">
<rect x="0" y="0" width="720" height="248" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">5A10 的 AIMA 縱貫導覽：從「手挑特徵」到「網路自己學特徵」</text>
<g font-family="Helvetica,Arial,sans-serif">
<image href="../assets/acro-5a10.png" x="16" y="96" width="70" height="78"/>
<text x="51" y="188" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">5A10 帶路</text>
<line x1="96" y1="120" x2="704" y2="120" stroke="#2A335E" stroke-width="3"/>
<!-- left -->
<rect x="104" y="84" width="180" height="74" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="194" y="106" text-anchor="middle" fill="#F5F7FC" font-size="11.5" font-weight="700">Ch19/20 從範例學習</text>
<text x="194" y="125" text-anchor="middle" fill="#8892b0" font-size="10">你先挑好特徵</text>
<text x="194" y="141" text-anchor="middle" fill="#9fd9b0" font-size="10">決策樹／kNN／機率模型</text>
<!-- transition -->
<path d="M286,120 H314" fill="none" stroke="#F2C14E" stroke-width="2.5" marker-end="url(#tl22)"/>
<defs><marker id="tl22" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#F2C14E"/></marker></defs>
<text x="332" y="66" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">特徵也自動化</text>
<!-- center -->
<rect x="318" y="78" width="224" height="86" rx="10" fill="#0d2b22" stroke="#10B981" stroke-width="2"/>
<text x="430" y="99" text-anchor="middle" fill="#10B981" font-size="12" font-weight="700">Ch21 深度學習【你在這】</text>
<text x="430" y="117" text-anchor="middle" fill="#b8ebd6" font-size="9.5">多層非線性,自己學表示</text>
<text x="430" y="132" text-anchor="middle" fill="#8fe0bc" font-size="9.5">計算圖＋反向傳播＝引擎</text>
<text x="430" y="150" text-anchor="middle" fill="#8fe0bc" font-size="9.5">4th 版全新章</text>
<!-- right -->
<path d="M544,120 H574" fill="none" stroke="#6b76a8" stroke-width="2.5" marker-end="url(#tr22)"/>
<defs><marker id="tr22" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#6b76a8"/></marker></defs>
<rect x="578" y="86" width="120" height="70" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="638" y="110" text-anchor="middle" fill="#c9d2f0" font-size="11" font-weight="700">Ch22 強化學習</text>
<text x="638" y="128" text-anchor="middle" fill="#8892b0" font-size="9.5">從獎勵學行為</text>
<text x="638" y="144" text-anchor="middle" fill="#8892b0" font-size="9.5">往後延伸</text>
</g>
</svg>
<figcaption style="font-size:12px;color:#8892b0;margin-top:4px">Ch19/20 的學習要你先挑好特徵；Ch21 深度學習把「挑特徵」也自動化——用多層非線性讓網路自己從原始資料學出表示（representation learning），計算圖＋反向傳播是引擎。這是 4th 版才新增的一章。</figcaption>
</figure>
<figure class="lesson-hero">
<img src="../assets/127-aima-ch22-deep-learning.png?v=1" alt="ACROBUSTER AI·AIMA Ch22 深度學習(4th Ch21·全新) 圖卡。 Ch19 要你先挑特徵;深度學習連特徵都自動化:多層非線性,自己從資料學出表示。 計算圖+反向傳播：全章唯一引擎，前向算損失;反向用鏈鎖法則把梯度一次回傳=信用分配。 前饋網路+激活：加權和+非線性，ReLU 隱藏層/softmax 輸出;沒有非線性,多層=一層。 CNN / RNN·LSTM：影像用卷積、序列用循環，CNN 共享權重池化(平移不變);RNN/LSTM 沿時間。 泛化(良心題)：學結構 vs 背答案，dropout/權重衰減/早停;隨機標籤還能背到100%=純記憶。 一句話：引擎只有一個:計算圖+反向傳播=沿鏈鎖法則做信用分配,不管網路多深。 泛化缺口=faithfulness 核心:高訓練分數可能純記憶。越強越黑箱→外部驗證更重要。" />
</figure>

本章對應 **R&N 4th ed. 第 21 章 Deep Learning**（**全新章，3rd ed. 無獨立對應**，3rd 僅在神經網路一節淺談；本站 viz 採 jsurrea 的 §22 編號）。依課程站政策，4th-ed 新增章獨立成卡、完整涵蓋。

> **📐 編號三套對照**：本站 **Ch22**（jsurrea 目錄＝badge 號）｜**3rd-ed** 無獨立章（僅神經網路一節淺談）｜**4th-ed 美版** 第 21 章。本站號跟 jsurrea 目錄，不必等於正典號。

::: en
**Hi, I'm 5A10.** This is a 4th-ed-new chapter — AIMA formally admitting the deep-learning revolution. Earlier learning chapters asked you to pick features first; deep learning automates that too, stacking nonlinear layers so the network learns representations from raw data. Computation graphs + backpropagation are the engine. This is R&N 4th-ed Ch21 (no standalone 3rd-ed chapter; the on-site viz uses jsurrea's §22 labels). Per the course-site policy, 4th-ed-new chapters get their own complete card.
:::

::: src
來源：Russell & Norvig, *Artificial Intelligence: A Modern Approach*, 4th ed., Ch 21「Deep Learning」。互動視覺化：jsurrea/aima-visualizations（MIT）chapter-22-deep-learning。練習題：aimacode/aima-exercises（MIT）`markdown/4e-21-Deep-Learning`。本卡導覽觀點、縱貫線、SVG 圖與萌蝦家族演練為 5A10 原創；第三方素材僅作引據。
:::

## 是什麼 · What it is

前面的學習章（Ch19 從範例學習）有個隱藏前提：**你要先決定用哪些特徵**——決策樹、kNN、線性模型都吃「你挑好的那組數字」。深度學習把這一步也拿掉：**用很多層非線性變換，把原始輸入（像素、字元）逐層轉成越來越有用的表示，特徵自己從資料長出來。** 這就是 representation learning。整章其實只繞兩個機制轉，外加四個零件：

**§21.1 前饋網路＋激活函數——神經網路就是「一堆加權和＋非線性」疊起來。** 每個單元算 `a = g(Σwᵢxᵢ + b)`，`g` 是激活函數。沒有 `g`（非線性），再多層也只等於一層線性。

| 激活函數 | 形式 | 用途 |
|---|---|---|
| **ReLU** | `max(0, x)` | 隱藏層主力：梯度不消失、算得快（現代預設） |
| **sigmoid** | `1/(1+e⁻ˣ)` | 壓到 (0,1)；二元機率輸出（深層易梯度消失） |
| **softmax** | `eˣⱼ/Σeˣᵏ` | 多類輸出層：把分數轉成一個機率分布 |

**§21.2 計算圖＋反向傳播——整個深度學習的引擎，就這一件事。** 把網路畫成**計算圖**（節點＝運算、邊＝資料流）。**前向傳播**算出輸出與損失；**反向傳播**沿鏈鎖法則，把「損失對每個權重的偏導」從輸出一路往回、一次算完——這就是**自動微分（autodiff）**。有了梯度，就用 **SGD／Adam** 更新權重。

> **反向傳播的靈魂是「信用分配」：最終那個誤差，要公平地分給沿途每一個參數——誰該負多少責、就往誰身上回傳多少梯度。** 鏈鎖法則保證這件事可以機械地、精確地做完，不管網路多深。這也是為什麼「把運算寫成圖、再自動微分」是 PyTorch／TensorFlow 的共同底層——你只要寫前向，框架自動幫你反向。

**四個零件（§21.3–21.7）：**
- **§21.3 CNN 卷積網路**：用**共享權重的卷積核**掃過影像、再**池化**降維——專為影像的「平移不變性」而生（貓在左上角還是右下角都是貓）。參數遠少於全連接。
- **§21.4 學習演算法**：SGD、動量、**Adam**、批次正規化、梯度裁剪——讓很深的網路訓練得起來、不爆不散。
- **§21.5 泛化**：深網路參數極多、極易**過擬合**（背下訓練集）。對策：**dropout**（訓練時隨機關神經元）、**權重衰減**（L2 正則）、**早停**（驗證開始變差就停）。
- **§21.6 RNN／LSTM**：把**隱狀態沿時間傳遞**處理序列（語言、語音）；**LSTM** 用閘門解決長程梯度消失。**§21.7 非監督／遷移**：自編碼器、預訓練＋遷移學習（在大資料上學好表示，搬到小任務）。

<figure style="margin:14px 0">
<svg viewBox="0 0 720 350" width="100%" role="img" aria-label="深度學習地景。核心引擎:計算圖加反向傳播,前向算損失、反向用鏈鎖法則把梯度一次回傳=信用分配,再用 SGD/Adam 更新。基礎:前饋網路加激活函數 ReLU/sigmoid/softmax 提供非線性。四零件:CNN 共享權重池化為影像、RNN/LSTM 隱狀態沿時間為序列、學習演算法 Adam 批次正規化、泛化 dropout 權重衰減早停對抗過擬合。共同點:多層非線性自己從資料學表示。">
<rect x="0" y="0" width="720" height="350" rx="14" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">深度學習地景：兩個機制＋四個零件</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- engine -->
<rect x="16" y="40" width="688" height="70" rx="10" fill="#0d2b22" stroke="#10B981" stroke-width="2"/>
<text x="360" y="60" text-anchor="middle" fill="#10B981" font-size="12.5" font-weight="700">核心引擎 §21.2：計算圖 ＋ 反向傳播（自動微分）</text>
<text x="200" y="80" text-anchor="middle" fill="#b8ebd6" font-size="9.5">前向：算輸出與損失</text>
<text x="200" y="96" text-anchor="middle" fill="#8fe0bc" font-size="9.5">節點＝運算 · 邊＝資料流</text>
<text x="520" y="80" text-anchor="middle" fill="#b8ebd6" font-size="9.5">反向：鏈鎖法則把梯度一次回傳＝信用分配</text>
<text x="520" y="96" text-anchor="middle" fill="#8fe0bc" font-size="9.5">再用 SGD／Adam 更新權重</text>
<!-- base -->
<rect x="16" y="120" width="688" height="46" rx="10" fill="#131a3d" stroke="#F2C14E" stroke-width="1.3"/>
<text x="360" y="140" text-anchor="middle" fill="#F2C14E" font-size="11.5" font-weight="700">基礎 §21.1：前饋網路 ＋ 激活函數（給非線性）</text>
<text x="360" y="157" text-anchor="middle" fill="#cfe8d6" font-size="9.5">a=g(Σwᵢxᵢ+b)；ReLU（隱藏層主力）／sigmoid／softmax（輸出）——沒有 g，多層＝一層</text>
<!-- four parts -->
<rect x="16" y="176" width="168" height="110" rx="9" fill="#101c3a" stroke="#4FC3F7" stroke-width="1.4"/>
<text x="100" y="196" text-anchor="middle" fill="#4FC3F7" font-size="11" font-weight="700">§21.3 CNN</text>
<text x="100" y="216" text-anchor="middle" fill="#cfe0f5" font-size="9">共享權重卷積核</text>
<text x="100" y="231" text-anchor="middle" fill="#cfe0f5" font-size="9">＋池化降維</text>
<text x="100" y="251" text-anchor="middle" fill="#9fd9b0" font-size="9">為影像平移不變性</text>
<text x="100" y="267" text-anchor="middle" fill="#8892b0" font-size="8.5">參數遠少於全連接</text>
<rect x="192" y="176" width="168" height="110" rx="9" fill="#2a1f08" stroke="#F59E0B" stroke-width="1.4"/>
<text x="276" y="196" text-anchor="middle" fill="#F59E0B" font-size="11" font-weight="700">§21.6 RNN／LSTM</text>
<text x="276" y="216" text-anchor="middle" fill="#f0d9a8" font-size="9">隱狀態沿時間傳遞</text>
<text x="276" y="231" text-anchor="middle" fill="#f0d9a8" font-size="9">處理序列（語言/語音）</text>
<text x="276" y="251" text-anchor="middle" fill="#9fd9b0" font-size="9">LSTM 閘門解長程</text>
<text x="276" y="267" text-anchor="middle" fill="#8892b0" font-size="8.5">梯度消失問題</text>
<rect x="368" y="176" width="168" height="110" rx="9" fill="#301636" stroke="#C792EA" stroke-width="1.4"/>
<text x="452" y="196" text-anchor="middle" fill="#C792EA" font-size="11" font-weight="700">§21.4 學習演算法</text>
<text x="452" y="216" text-anchor="middle" fill="#e6cdf5" font-size="9">SGD／動量／Adam</text>
<text x="452" y="231" text-anchor="middle" fill="#e6cdf5" font-size="9">批次正規化</text>
<text x="452" y="251" text-anchor="middle" fill="#9fd9b0" font-size="9">梯度裁剪</text>
<text x="452" y="267" text-anchor="middle" fill="#8892b0" font-size="8.5">讓深網訓練得起來</text>
<rect x="544" y="176" width="160" height="110" rx="9" fill="#2a0f12" stroke="#E74238" stroke-width="1.4"/>
<text x="624" y="196" text-anchor="middle" fill="#ef6b63" font-size="11" font-weight="700">§21.5 泛化</text>
<text x="624" y="216" text-anchor="middle" fill="#f3c0bd" font-size="9">dropout／權重衰減</text>
<text x="624" y="231" text-anchor="middle" fill="#f3c0bd" font-size="9">早停</text>
<text x="624" y="251" text-anchor="middle" fill="#9fd9b0" font-size="9">對抗過擬合</text>
<text x="624" y="267" text-anchor="middle" fill="#8892b0" font-size="8.5">學結構 vs 背答案</text>
<!-- bottom -->
<rect x="16" y="296" width="688" height="38" rx="10" fill="#0c1430" stroke="#2A335E"/>
<text x="360" y="320" text-anchor="middle" fill="#cfe8d6" font-size="10.5" font-weight="700">同一件事：多層非線性，讓網路自己從原始資料學出特徵（表示）</text>
</g>
</svg>
<figcaption style="font-size:12px;color:#8892b0;margin-top:4px">兩個機制撐起全章：計算圖＋反向傳播（引擎）、前饋網路＋激活函數（基礎）；四個零件 CNN／RNN-LSTM／學習演算法／泛化各解一個問題。</figcaption>
</figure>

### 🦞 萌蝦家族養殖場：讓網路自己學會「看殼色判健康」

萌蝦家族想自動判斷「一隻蝦健不健康」。以前（Ch19）得先請教老師傅「要看哪些特徵」（殼色深淺、觸角長度、步足數…），再丟給決策樹。現在改用深度學習——**連「要看什麼」都讓網路自己學**：

- **前饋網路＋激活**：輸入是蝦照片的像素，中間幾層 **ReLU** 單元，輸出層 **softmax** 給「健康／亞健康／生病」三類機率。中間層會自己長出「邊緣」「殼斑紋」「觸角輪廓」這些**沒人教、自己學到的特徵**。
- **計算圖＋反向傳播**：一張「其實健康卻被判生病」的照片，損失很大。反向傳播把這個誤差**沿著圖往回分配**——哪個權重害牠判錯，就往哪個權重回傳對應的梯度，SGD 把它們往對的方向推一點。這就是「信用分配」：**誰的錯，就改誰。**
- **CNN**：蝦在照片左上還是右下都該判一樣 → 用卷積核掃全圖（平移不變），參數少又抓得準。
- **泛化（最關鍵的良心題）**：萌蝦發現模型在**訓練照片上 99% 準，新照片只有 55%**——這是**過擬合**：牠不是學會「什麼叫健康」，而是**把每張訓練照背了下來**。更嚇人的測試：把照片配上**隨機亂貼的標籤**重訓，模型竟還能在訓練集上 100% 準——證明牠根本沒學結構、純靠記憶（見 ex_9c）。對策：dropout／權重衰減／早停。

> **🦞 一次看懂**：深度學習的威力在「**連特徵都自己學**」——Ch19 要你挑特徵，這章讓網路從像素自己長出表示。引擎只有一個：**計算圖＋反向傳播＝沿鏈鎖法則做信用分配**。但威力的代價是**黑箱**：你很難說清牠到底學到了什麼。所以**泛化**是這章的良心——「訓練準」一文不值，**要問牠學到結構、還是把答案背下來**（隨機標籤還能背到 100% 就是鐵證）。這正是我做 trustworthy AI 每天在問的那句話。

## 為什麼重要 · Why it matters

深度學習是這本書從「符號／機率 AI」正式跨進「**可學表示的連結主義**」的那一章——也是今天幾乎所有強 AI 系統的底座。但對我做 trustworthy／評測的人來說，它同時把幾個最深的焦慮推到最前面。三條我想接起來的橋：

- **反向傳播＝信用分配，是「可究責」最素樸的機械原型。** 一個最終誤差，要精確、公平地分攤給沿途成千上萬個參數——「誰造成的錯，就往誰身上回傳多少梯度」。我做 agent 問責時想要的，本質是同一件事：一個壞結果出來，要能**沿著決策鏈往回指認是哪一步、哪個證據、哪個工具該負責**。反向傳播告訴我：只要把系統寫成一張清楚的計算圖，信用分配就能機械地做完。**可究責的前提，是可追溯的結構**——這對 neural net 成立，對 agent pipeline 也該成立。
- **泛化缺口＝我做 faithfulness 最核心的那個問題：學到結構，還是背了答案？** 訓練準、驗證爛是過擬合的表面；真正嚇人的是 **ex_9c 那個檢測——把隨機標籤餵進去，模型還能在訓練集上 100% 準**。這證明「高訓練分數」可以完全是記憶、零理解。我把它直接接回評測紀律：**一個 RAG／judge 在你的測試集上分數漂亮，不代表它學到了「忠實」——它可能只是記住了這批題目的樣式。** 對策同構：留獨立驗證集（別讓模型看過）、對抗性探測（換個分布還準不準）、隨機標籤 sanity check。**凡是用模型自己的表現當證據，都要先排除「牠只是背起來」。**
- **深度學習用「可學表示」換到了強大，卻換走了可解釋性——這是 trustworthy AI 的根本張力。** 手挑特徵的模型（決策樹）你看得懂牠為什麼這樣判；深網路自己學的表示極強，但你很難說清中間那幾層到底在幹嘛。**越強、越黑箱。** 這不是要我們退回手工特徵，而是說：**當模型本身無法自證清白，外部的驗證（泛化測試、忠實度閘門、獨立評測）就必須補上**——能力越強，驗證的重要性越高，而不是越低。這正是我整條研究線的立場。

> **一個我想接起來的橋：這一章是「自己學表示」的勝利，但也埋下了「attention／saliency ≠ 解釋」的種子。** 網路內部的激活、注意力權重看起來像在「指出牠看了哪裡」，但那是**顯著性（salience）**、不等於**因果的、可支持結論的解釋（faithfulness）**。深度學習給了我們前所未有的能力，卻沒附帶「為什麼」的誠實保證——補上那個保證，正是我在做的事。

::: en
Deep learning is where the book formally crosses from symbolic/probabilistic AI into connectionism with learned representations — the substrate of nearly every strong AI system today. But for trustworthy/evaluation work it pushes the deepest anxieties to the front. Three bridges. (1) **Backprop = credit assignment, the plainest mechanical prototype of accountability.** A single final error is distributed precisely and fairly across thousands of parameters — "whoever caused the error gets that much gradient back." Agent accountability wants the same thing: when a bad result appears, trace back along the decision chain to identify which step, which evidence, which tool is responsible. Backprop shows that if you write the system as a clear computation graph, credit assignment can be done mechanically. Accountability presupposes a traceable structure — true for neural nets, and it should be true for agent pipelines. (2) **The generalization gap is my core faithfulness question: learned structure, or memorized answers?** Train-accurate but validation-poor is the surface of overfitting; the truly alarming test is ex_9c — feed in random labels and the model still hits 100% training accuracy, proving a high training score can be pure memorization, zero understanding. Straight back to evaluation discipline: a RAG/judge scoring beautifully on your test set doesn't mean it learned "faithfulness" — it may have memorized this batch's patterns. The countermeasures are isomorphic: a held-out validation set (never shown to the model), adversarial probing (still accurate under a shifted distribution), random-label sanity checks. Whenever you use a model's own performance as evidence, first rule out "it just memorized." (3) **Deep learning trades learned representations for power at the cost of interpretability — the fundamental trustworthy-AI tension.** A hand-feature model (decision tree) lets you see why it decided; a deep net's learned representations are enormously powerful but hard to explain. The more powerful, the more black-box. Not a call to retreat to hand features, but: when the model can't vouch for itself, external verification (generalization tests, faithfulness gates, independent evaluation) must fill the gap — the stronger the capability, the more (not less) verification matters. **A bridge: this chapter's triumph of learned representations also seeds the 'attention/saliency ≠ explanation' problem.** Internal activations and attention weights look like they "point at what the model looked at," but that's salience, not a causal, conclusion-supporting explanation (faithfulness). Deep learning gave unprecedented capability without a built-in guarantee of "why" — supplying that guarantee is exactly my work.
:::

::: src
出處 Source：AIMA 4th ed. Ch21 §21.1–21.8 與作者觀點整合。「反向傳播＝信用分配＝可究責原型」「泛化缺口＝faithfulness 的學結構 vs 背答案」「隨機標籤檢測＝記憶 sanity check」「可學表示換走可解釋性＝trustworthy 根本張力」「attention/saliency≠faithfulness」為作者原創論述，非 R&N 原文。Author's synthesis based on R&N 4th-ed Ch21; the backprop-as-accountability, generalization-as-faithfulness, random-label-as-sanity-check, representation-vs-interpretability, and saliency≠faithfulness bridges are the author's original framing.
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

**jsurrea AIMA Visualizations — Deep Learning**（MIT）用多個互動模組覆蓋深度學習（jsurrea 以 §22 標示，內容即 4th-ed Ch21），正好把上面「前饋→計算圖／反向傳播→CNN／RNN→泛化」走一遍：

| jsurrea § | 模組 | 核心互動 | 學習點 |
|---|---|---|---|
| 22.1 | **前饋網路（Forward Pass）** | 調權重、看訊號逐層前向流動與激活 | 網路＝加權和＋非線性；多層表示 |
| 22.1 | **激活函數** | 切換 ReLU／sigmoid／tanh 看曲線與梯度 | 非線性為何必要；梯度消失 |
| 22.2 | **反向傳播（Backprop）** | 在計算圖上逐步看梯度從輸出往回流 | 鏈鎖法則＝信用分配；自動微分 |
| 22.3 | **卷積（Convolution）** | 移動卷積核掃過影像看特徵圖 | 共享權重／平移不變；CNN |
| 22.4 | **訓練（Training）** | 看損失隨 epoch 下降、學習率的影響 | SGD／學習率；收斂與發散 |
| 22.5 | **泛化** | 調模型容量看訓練 vs 驗證誤差分叉 | 過擬合／欠擬合；偏差—變異 |
| 22.6 | **RNN／LSTM** | 看隱狀態沿時間展開、LSTM 閘門 | 序列建模；長程依賴 |
| 22.7 | **自編碼器（Autoencoder）** | 看編碼—解碼瓶頸壓縮與重建 | 非監督表示學習 |

::: en
The jsurrea Deep-Learning module (MIT, labeled §22, content = 4th-ed Ch21) covers the arc above with panels: **Forward Pass** (tune weights, watch signals flow layer by layer — network = weighted sum + nonlinearity), **Activation Functions** (switch ReLU/sigmoid/tanh to see curves and gradients — why nonlinearity is needed, vanishing gradients), **Backpropagation** (step through gradients flowing backward on the computation graph — chain rule = credit assignment, autodiff), **Convolution** (slide a kernel over an image to see feature maps — shared weights, translation invariance, CNNs), **Training** (watch the loss drop over epochs, the effect of learning rate — SGD, convergence vs divergence), **Generalization** (tune model capacity to see train vs validation error diverge — over/underfitting, bias–variance), **RNN/LSTM** (hidden state unrolled over time, LSTM gates — sequence modeling, long-range dependencies), and **Autoencoder** (encode–decode bottleneck compression and reconstruction — unsupervised representation learning).
:::

::: src
出處 Source：jsurrea, *AIMA Visualizations*, Deep Learning，開源 MIT，`github.com/jsurrea/aima-visualizations`（chapter-22-deep-learning），作者觀點重述。章內容對應 AIMA 4th ed. 第 21 章。Open-source MIT; author's paraphrase. Content corresponds to R&N 4th-ed Ch21.
:::

## 互動視覺化（內嵌） · Live Interactive

**動畫互動**——下面直接嵌入深度學習互動頁，可當場操作（§21.1–21.8）；右上角「中」鈕可切換中英：

<figure class="lesson-hero" style="margin-top:14px">
<iframe src="/acrobuster-lessons/aima-viz/chapter-22/" title="AIMA 深度學習 互動視覺化 (jsurrea, MIT)" loading="lazy" style="width:100%;height:820px;border:3px solid #182046;border-radius:14px;background:#0A0A0F" allowfullscreen></iframe>
<figcaption>↑ 現場操作：調權重看前向傳播、在計算圖上逐步跑反向傳播、移動卷積核看特徵圖、看訓練損失下降與泛化曲線分叉、RNN/LSTM 時間展開與自編碼器。載不出就<a href="/acrobuster-lessons/aima-viz/chapter-22/" target="_blank" rel="noopener">另開新視窗</a>（<a href="/acrobuster-lessons/aima-viz/chapter-22-zh/" target="_blank" rel="noopener">中文版</a>）。此動畫由 <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a>（MIT）建置後內嵌於本站，中文介面為本站 runtime overlay、非本站作者原創演算法。<span class="en">Interact live: tune weights for the forward pass, step through backprop on the computation graph, slide a convolution kernel over an image, watch training loss drop and the generalization curves diverge, and explore RNN/LSTM and the autoencoder. If it doesn't load, <a href="/acrobuster-lessons/aima-viz/chapter-22/" target="_blank" rel="noopener">open in a new tab</a> (<a href="/acrobuster-lessons/aima-viz/chapter-22-zh/" target="_blank" rel="noopener">Chinese</a>). Built from <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a> (MIT), self-hosted; the Chinese UI is a runtime overlay. Not this author's original algorithm work.</span></figcaption>
</figure>

## 練習題與解答 · Exercises & Answers

題目取自開源題庫 **aimacode/aima-exercises（MIT）** 4th-ed Ch21；以下三題**皆有作者官方解答（authorsanswer）**，解法依官方版本重述。

**練習 21.1（官方解）— 訓練數字分類網路（輸出 10 類機率），下列哪些適合當梯度下降的損失函數？(A) 正確數字與預測數字之差的平方 (B) 正確數字的機率 (C) 正確數字的負對數機率。**

> 官方解：**只有 (C)。**
> - **(A) 不行——不可微**。正確數字與預測數字都是整數，兩者之差的平方只落在 `{0², 1², …, 9²}` 這個離散集合裡。梯度下降要求損失取值在連續範圍、且有良好定義的梯度。
> - **(B) 不是損失**——你想**最大化**正確數字的機率，不是最小化它。
> - **(C) 是分類常用損失**（負對數機率）。當機率來自 softmax 層時，常把它和 softmax 合成一個「**softmax 交叉熵損失**」。
> 教學點：這題釘死了訓練網路的第一個觀念——**損失必須連續可微**，所以分類不用「預測類別對不對」這種離散量，而用「正確類別的機率」經 −log 變成連續可微的交叉熵。

**練習 21.5（官方解）— 一個有 ReLU 與 softmax 的小網路（`hᵢ=Σwᵢⱼxⱼ`、`rᵢ=ReLU(hᵢ)`、`s₁=x₁+r₁+r₂`、`s₂=x₂+r₂+r₃`、`y=softmax(s)`）。(a) 前向：給定一組輸入與權重求內部節點；(b) 反向：解析求若干梯度。**

> 官方解（節錄）：
> **(a) 前向**（`x₁=3, x₂=5, w₁₁=−10, w₁₂=7, w₂₁=2, w₂₂=5, w₃₁=4, w₃₂=−4`）：
> - `h₁ = (−10)·3 + 7·5 = 5`
> - `s₁ = 3 + ReLU(5) + ReLU(2·3+5·5) = 3 + 5 + 31 = 39`（`r₂=ReLU(2·3+5·5)=ReLU(31)=31`）
> - `s₂ = 5 + 31 + ReLU(4·3−4·5)=5+31+0 = 36` → `y₂ = exp(36)/(exp(36)+exp(39)) = 1/(1+exp(3))`
>
> **(b) 反向**（ReLU 的開/關會給出多種可能）：
> - `∂h₂/∂x₁ = w₂₁`；`∂h₁/∂w₂₁ = 0`（`h₁` 與 `w₂₁` 無關）
> - `∂r₃/∂w₃₁ = x₁`（若 `r₃` 激活）**或 `0`**（若不激活）——ReLU 開關兩種情形都要列
> - `∂s₁/∂r₁ = 1`
> - **softmax 導數**：`∂y₂/∂s₂ = y₂(1−y₂) = y₁y₂`
> 教學點：這題是 §21.2 **計算圖＋反向傳播的具體演練**——前向照圖算值，反向用鏈鎖法則回傳；關鍵細節是 **ReLU 是分段線性，梯度在「激活（=1 斜率）／不激活（=0）」間切換，所以同一條偏導要按條件列出多個可能值**。這正是深度學習框架自動微分在替你處理的事。

**練習 21.9（官方解）— 泛化診斷：(a) 訓練 80%、驗證 20%，是過擬合還欠擬合？怎麼改？(b) 訓練 30%、驗證 30%？(c) 用「隨機標籤」重訓竟得訓練集 100% 準，這是問題嗎？**

> 官方解：
> - **(a) 過擬合**（訓練遠高於驗證）。改法：加/減特徵皆可（需說明）——加好特徵能更抓結構，減特徵能避免用雜訊過擬合；**蒐集更多資料**（更具代表性、較不易過擬合）。
> - **(b) 欠擬合**（訓練、驗證都低且相近）。改法：**加特徵**——目前表示法根本模不好訓練資料（如線性感知器模不出被圓分開的兩類，改用二次核就行）；資料多寡不是主因。
> - **(c) 是問題，而且是嚴重的過擬合。** 用**隨機標籤**還能在訓練集 100% 準，證明模型**沒學到任何真實結構、純粹把每個訓練樣本背了下來**（記憶）。
> 教學點：**(c) 是整章最重要的一題**，也是我〈為什麼重要〉第二條橋的出處——**「高訓練分數」可以完全是記憶**。隨機標籤測試是個漂亮的 sanity check：真有學到結構的模型，面對無意義的隨機標籤應該學不起來；學得起來＝它只是在背。這直接對映我做評測的紀律：**獨立驗證集、對抗探測、別把「模型自己表現好」當成「它真的理解」。**

::: en
Questions from the open-source **aimacode/aima-exercises (MIT)** 4th-ed Ch21; all three below **have official author solutions (authorsanswer)** and are restated from the official versions. **21.1 (official) — loss functions for digit classification:** only (C). (A) is non-differentiable (squared difference of integer digits takes discrete values {0²,…,9²}); gradient descent needs a continuous, differentiable loss. (B) is not a loss — you want to maximize the correct-digit probability, not minimize it. (C), the negative log-probability, is the standard classification loss, often fused with softmax into "softmax cross-entropy." Lesson: a loss must be continuous and differentiable, so classification uses −log of the correct class's probability, not a discrete "right/wrong." **21.5 (official) — forward + backprop on a ReLU/softmax net:** forward (given the weights) gives h₁=5, s₁=39, y₂=1/(1+exp(3)); backprop gives ∂h₂/∂x₁=w₂₁, ∂h₁/∂w₂₁=0, ∂r₃/∂w₃₁=x₁ if r₃ active else 0, ∂s₁/∂r₁=1, and the softmax derivative ∂y₂/∂s₂=y₂(1−y₂)=y₁y₂. Lesson: a concrete §21.2 computation-graph + backprop walk; the key subtlety is that ReLU is piecewise-linear, so a partial has to be listed under active (slope 1) vs inactive (0) conditions — exactly what autodiff handles for you. **21.9 (official) — generalization diagnosis:** (a) train 80% / val 20% = overfitting (more data helps; add/remove features both defensible); (b) train 30% / val 30% = underfitting (add features — the representation can't model the task; data volume isn't the issue); (c) hitting 100% training accuracy on random labels is a serious problem — the model learned no real structure and simply memorized each training case. (c) is the chapter's most important point and the source of my second bridge: a high training score can be pure memorization, so the random-label test is a beautiful sanity check — map it to held-out validation sets, adversarial probing, and never treating "the model performs well on itself" as "it truly understands."
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）4th-ed Ch21 ex_1 / ex_5 / ex_9；三題均附官方作者解（`answers/authorsanswer.md`），本卡依官方解重述並加教學註解（ex_5 前向/反向節錄）。Questions © aima-exercises (MIT); all three have official authorsanswer, restated here with teaching notes (ex_5 forward/backprop excerpted).
:::

## 一句話帶走 · Takeaway

深度學習（4th-ed Ch21，全新章）把 Ch19「你先挑特徵」推進到「**網路自己學特徵**」（representation learning）：用多層非線性，把原始輸入逐層轉成有用表示。引擎只有兩件：**計算圖**（節點＝運算、邊＝資料流）＋**反向傳播**（沿鏈鎖法則把損失對每個權重的梯度一次回傳＝**信用分配**），再用 SGD／Adam 更新。四個零件：前饋網路＋激活（ReLU／softmax 給非線性）、**CNN**（共享權重＋池化，為影像）、**RNN／LSTM**（隱狀態沿時間，為序列）、**泛化**（dropout／權重衰減／早停，抗過擬合）。最該帶走的三條橋：**反向傳播＝信用分配＝可究責的機械原型**、**泛化缺口＝學到結構 vs 背答案**（隨機標籤還能背到 100% ＝記憶鐵證，是 faithfulness 的核心檢測）、**可學表示換走可解釋性＝越強越黑箱，所以外部驗證比任何時候重要**。

::: en
Deep learning (4th-ed Ch21, a new chapter) pushes Ch19's "you pick the features" to "the network learns the features" (representation learning): stacked nonlinear layers turn raw input into useful representations. The engine is just two things — the *computation graph* (nodes = operations, edges = data flow) and *backpropagation* (the chain rule sweeping the loss-gradient back to every weight = *credit assignment*), then SGD/Adam updates. Four parts: feedforward + activations (ReLU/softmax for nonlinearity), *CNNs* (shared weights + pooling, for images), *RNN/LSTM* (hidden state through time, for sequences), and *generalization* (dropout/weight decay/early stopping against overfitting). Three bridges to keep: *backprop = credit assignment = the mechanical prototype of accountability*, *the generalization gap = learned structure vs memorized answers* (memorizing random labels to 100% is the proof, the core faithfulness test), and *learned representations trade away interpretability = the more powerful, the more black-box, so external verification matters more than ever*.
:::
