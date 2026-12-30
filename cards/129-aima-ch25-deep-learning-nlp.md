---
id: "129"
slug: aima-ch25-deep-learning-nlp
tag: AI/AIMA
title: "AIMA Ch25：NLP 的深度學習——不再手工打造特徵，改讓模型自己學「表示」。詞嵌入把詞變成稠密向量、RNN 吃序列、注意力與 Transformer 讓每個詞直接看全句、預訓練＋遷移學習帶來「NLP 的 ImageNet 時刻」"
title_en: "AIMA Ch25: Deep Learning for NLP — Stop Hand-Crafting Features, Let the Model Learn Representations. Word Embeddings Turn Words into Dense Vectors, RNNs Eat Sequences, Attention and the Transformer Let Every Word See the Whole Sentence, and Pretraining + Transfer Learning Bring 'NLP's ImageNet Moment'"
title_short: AIMA Ch25 NLP 深度學習
summary: 我的統整觀點：這是 4th 第24章（3rd 沒有、本站獨立拉出）。上一章（3rd Ch22 統計 NLP）靠人工設計的特徵——n-gram 數詞頻、TF-IDF 算權重、HMM/CRF 標記。這一章把那套全換掉：**不再手工打造特徵，改讓模型自己從資料學「表示」（representation learning）**。四段演進：①**詞嵌入**（word2vec skip-gram/CBOW、GloVe）把每個詞變成一個稠密向量，語意近的詞向量也近，甚至能用向量算術做類比（king−man+woman≈queen）；②**RNN** 用一個隨時間演化的隱藏狀態吃任意長序列，LSTM 學「該記什麼、該忘什麼」，雙向 RNN 兩邊都看；③**序列到序列＋注意力**：編碼器壓成脈絡、解碼器配**注意力**讓輸出的每個詞直接「回看」輸入最相關的部分（不再被單一瓶頸向量卡死），搭配 beam search 解碼；④**Transformer**：乾脆丟掉遞迴，用**多頭自注意力**讓每個詞一次看全句，Q/K/V 投影＋位置編碼，可大規模平行訓練。最後 **§24.5 預訓練＋遷移學習**是真正的引爆點：先在海量語料上自監督預訓練（BERT 遮罩語言模型、GPT 因果語言模型、T5 文字到文字），再在小資料上微調——這就是「NLP 的 ImageNet 時刻」。三條我想接的橋：詞嵌入證明「表示學習＝把關係編進幾何」，但它也把語料裡的**偏誤與相關性原封不動吸進來**（類比會對、也會錯、也會歧視）——可信度的第一道裂縫；**注意力權重不是解釋**（salience≠supporting evidence，這正是我 faithfulness 研究的核心反例）；預訓練讓模型**流暢**卻不保證**接地**——生成得漂亮 ≠ 講得對，正是 RAG／幻覺要補的洞。
summary_en: "My unifying view: this is 4th-ed Ch24 (absent in 3rd ed; pulled out separately on this site). The previous chapter (3rd-ed Ch22 statistical NLP) relied on hand-crafted features — n-gram counts, TF-IDF weights, HMM/CRF tagging. This chapter replaces all of that: stop hand-crafting features, let the model learn representations from data. Four steps of evolution: (1) word embeddings (word2vec skip-gram/CBOW, GloVe) turn each word into a dense vector where semantically close words are close, even supporting analogies via vector arithmetic (king−man+woman≈queen); (2) RNNs use a hidden state evolving over time to consume arbitrary-length sequences, LSTMs learn what to remember and forget, bidirectional RNNs look both ways; (3) sequence-to-sequence + attention: an encoder compresses context, a decoder with attention lets each output word look back at the most relevant input parts (no single-bottleneck-vector choke), with beam-search decoding; (4) the Transformer drops recurrence entirely, using multi-head self-attention so every word sees the whole sentence at once, with Q/K/V projections + positional encoding, trainable massively in parallel. Finally §24.5 pretraining + transfer learning is the real detonator: self-supervised pretraining on massive corpora (BERT masked LM, GPT causal LM, T5 text-to-text), then fine-tuning on small data — 'NLP's ImageNet moment.' Three bridges I want to draw: word embeddings prove 'representation learning = encoding relations into geometry,' but they also absorb the biases and correlations of the corpus verbatim (analogies are right, wrong, and discriminatory) — the first crack in trustworthiness; attention weights are not explanations (salience ≠ supporting evidence — the core counterexample of my faithfulness research); and pretraining makes models fluent but not grounded — generating beautifully ≠ being correct, exactly the hole RAG/anti-hallucination must fill."
links: []
---
## 🦞 5A10 縱貫導覽 · 5A10's Through-Line

**🦞 嗨，我是 5A10。** 上一章（3rd Ch22）的 NLP 還在**手工打造特徵**——數 n-gram、算 TF-IDF、用 HMM/CRF 標記。這一章把那套整個換掉：**讓模型自己從資料學「表示」**。看它在整條 NLP 線上的位置：

<figure class="lesson-hero" style="margin:8px 0 14px">
<svg viewBox="0 0 720 248" width="100%" role="img" aria-label="5A10 的 AIMA 縱貫導覽:前一章 Ch24(3rd Ch22) 統計 NLP 靠手工特徵 n-gram/TF-IDF/HMM。這一章 Ch25(4th Ch24) NLP 深度學習改讓模型自己學表示:詞嵌入、RNN、注意力與 Transformer、預訓練加遷移學習。右邊接往 Ch26 機器人學。5A10 在最左邊帶路。">
<rect x="0" y="0" width="720" height="248" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">5A10 的 AIMA 縱貫導覽：從「手工特徵」到「學出來的表示」</text>
<g font-family="Helvetica,Arial,sans-serif">
<image href="../assets/acro-5a10.png" x="16" y="96" width="70" height="78"/>
<text x="51" y="188" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">5A10 帶路</text>
<line x1="96" y1="120" x2="704" y2="120" stroke="#2A335E" stroke-width="3"/>
<!-- left -->
<rect x="104" y="84" width="196" height="74" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="202" y="106" text-anchor="middle" fill="#F5F7FC" font-size="11.5" font-weight="700">Ch24 統計 NLP（3rd Ch22）</text>
<text x="202" y="125" text-anchor="middle" fill="#8892b0" font-size="10">手工特徵：n-gram、TF-IDF</text>
<text x="202" y="141" text-anchor="middle" fill="#9fd9b0" font-size="10">HMM／CRF 標記</text>
<!-- transition -->
<path d="M302,120 H330" fill="none" stroke="#F2C14E" stroke-width="2.5" marker-end="url(#tl25)"/>
<defs><marker id="tl25" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#F2C14E"/></marker></defs>
<text x="348" y="66" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">改學表示</text>
<!-- center -->
<rect x="334" y="78" width="214" height="86" rx="10" fill="#2a1030" stroke="#C792EA" stroke-width="2"/>
<text x="441" y="99" text-anchor="middle" fill="#C792EA" font-size="12" font-weight="700">Ch25 NLP 深度學習【你在這】</text>
<text x="441" y="117" text-anchor="middle" fill="#e6cdf5" font-size="9.5">詞嵌入 · RNN · 注意力／Transformer</text>
<text x="441" y="132" text-anchor="middle" fill="#dcb8f0" font-size="9.5">核心：讓模型自己學表示</text>
<text x="441" y="150" text-anchor="middle" fill="#dcb8f0" font-size="9.5">預訓練＋遷移＝ImageNet 時刻</text>
<!-- right -->
<path d="M550,120 H580" fill="none" stroke="#6b76a8" stroke-width="2.5" marker-end="url(#tr25)"/>
<defs><marker id="tr25" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#6b76a8"/></marker></defs>
<rect x="584" y="86" width="116" height="70" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="642" y="110" text-anchor="middle" fill="#c9d2f0" font-size="11" font-weight="700">Ch26 機器人學</text>
<text x="642" y="128" text-anchor="middle" fill="#8892b0" font-size="9.5">AI 接上物理世界</text>
<text x="642" y="144" text-anchor="middle" fill="#8892b0" font-size="9.5">往後延伸</text>
</g>
</svg>
<figcaption style="font-size:12px;color:#8892b0;margin-top:4px">統計 NLP 靠人工設計特徵；深度學習 NLP 改讓模型從海量資料自己學「表示」——詞嵌入→RNN→注意力／Transformer→預訓練＋遷移學習，最後引爆「NLP 的 ImageNet 時刻」。</figcaption>
</figure>
<figure class="lesson-hero">
<img src="../assets/129-aima-ch25-deep-learning-nlp.png?v=1" alt="ACROBUSTER AI·AIMA Ch25 NLP 深度學習(4th Ch24) 圖卡。 不再手工打造特徵,讓模型自己從資料學「表示」。詞嵌入→RNN→注意力/Transformer→預訓練+遷移。 詞嵌入：把詞變成幾何，word2vec/GloVe 稠密向量;關係變方向 king−man+woman≈queen。 RNN / 注意力：記序列、回看輸入，隱藏狀態吃序列,LSTM 學記與忘;注意力讓輸出回看最相關處。 Transformer：一次看全句，丟掉遞迴,多頭自注意力 Q/K/V+位置編碼;可大規模平行。 預訓練+遷移：NLP 的 ImageNet 時刻，BERT 遮罩/GPT 因果/T5;海量預訓練再微調,不從零訓練。 一句話：嵌入吸進語料偏誤(是語料的鏡子非事實裁判);注意力權重不是解釋(salience≠supporting evidence)。 預訓練優化流暢而非接地=幻覺的機制源頭。這章=現代 LLM 前身,也是「為何需要可信 AI」的證據。" />
</figure>

本章對應 **R&N 4th ed. 第 24 章 Deep Learning for Natural Language Processing**（3rd ed. 無此章；本站把 4th 新增內容獨立拉出。viz 採 jsurrea 的 §25 編號，內容即 4th §24.1–24.6）。

> **📐 編號三套對照**：本站 **Ch25**（jsurrea 目錄＝badge 號）｜**3rd-ed** 無此章（4th 新增）｜**4th-ed 美版** 第 24 章。本站號跟 jsurrea 目錄，不必等於正典號。

::: en
**Hi, I'm 5A10.** The previous chapter (3rd Ch22) still hand-crafted NLP features — n-gram counts, TF-IDF, HMM/CRF tagging. This chapter replaces all of that: let the model learn representations from data. This is R&N 4th-ed Ch24 (no 3rd-ed equivalent); the on-site viz uses jsurrea's §25 labels, content being 4th §24.1–24.6.
:::

::: src
來源：Russell & Norvig, *Artificial Intelligence: A Modern Approach*, 4th ed., Ch 24「Deep Learning for Natural Language Processing」。互動視覺化：jsurrea/aima-visualizations（MIT）chapter-25-deep-nlp。練習題：aimacode/aima-exercises（MIT）`markdown/4e-24-Deep-Learning-for-Natural-Language-Processing`。本卡導覽觀點、縱貫線、SVG 圖與萌蝦家族演練為 5A10 原創；第三方素材僅作引據。
:::

## 是什麼 · What it is

上一章的統計 NLP 有個天花板：**每個任務都要人工設計特徵**（這個詞出現幾次？前一個詞是什麼？是不是大寫？）。深度學習 NLP 的核心主張只有一句：**別再手工設計特徵，讓模型自己從資料學出「表示」**。這條路分四段爬升，最後被「預訓練＋遷移」引爆：

| 段落 | 關鍵想法 | 解決了什麼 |
|---|---|---|
| **§24.1 詞嵌入** | 每個詞 → 一個稠密向量，語意近則向量近 | 離散符號無法算相似度／類比 |
| **§24.2 RNN** | 一個隨時間演化的隱藏狀態吃序列 | n-gram 只能看固定視窗 |
| **§24.3 Seq2Seq＋注意力** | 輸出每個詞直接回看輸入最相關處 | 單一瓶頸向量塞不下長句 |
| **§24.4 Transformer** | 丟掉遞迴，多頭自注意力一次看全句 | RNN 無法平行、長距依賴難 |
| **§24.5 預訓練＋遷移** | 先海量自監督預訓練，再小資料微調 | 每個任務都要大量標註資料 |

**§24.1 詞嵌入——把詞變成幾何。** `word2vec`（skip-gram／CBOW）、`GloVe`（全域共現）讓每個詞落在一個稠密向量空間，語意近的詞靠在一起，**關係變成方向**——所以 `king − man + woman ≈ queen`、`Paris − France + Italy ≈ Rome` 這種向量算術類比能成立。這是「表示學習」最直觀的勝利：**關係被編進了幾何**。

**§24.2 RNN——用隱藏狀態記住過去。** 循環神經網路把一個**隱藏狀態** `hₜ` 沿時間傳遞，每讀一個詞就更新一次，理論上能記任意遠的過去（不像 n-gram 只能回看 n 步）。**LSTM／GRU** 加了閘門，學「**該記什麼、該忘什麼**」；**雙向 RNN** 用兩個方向相反的 RNN，讓每個位置同時看到左右脈絡。

**§24.3 序列到序列＋注意力——別把整句塞進一個向量。** 機器翻譯用**編碼器—解碼器**：編碼器把來源句壓成脈絡，解碼器逐詞產出目標句。純 seq2seq 的瓶頸是「整句被壓進一個固定向量」——句子一長就塞不下。**注意力**解開這個結：解碼每個詞時，直接對編碼器所有位置算一組權重、**回看最相關的來源詞**。解碼用 **beam search** 保留前 k 條候選。

**§24.4 Transformer——「Attention Is All You Need」。** 既然注意力這麼強，乾脆**丟掉遞迴**：用**多頭自注意力**讓句中每個詞一次性看到所有其他詞，透過 **Q（查詢）/K（鍵）/V（值）** 投影算相關度（除以 √dₖ 穩定梯度），**多頭**讓模型同時關注不同的關係子空間，再加**位置編碼**補回「詞序」。好處：**可大規模平行訓練**、長距依賴一步到位。

**§24.5 預訓練＋遷移學習——NLP 的 ImageNet 時刻。** 真正的引爆點：先在**海量無標註語料**上自監督**預訓練**一個大模型，再在小的下游任務上**微調**。三條路線：**BERT**＝遮罩語言模型（挖掉詞讓模型補、雙向脈絡，擅長理解類任務）；**GPT**＝因果語言模型（預測下一個詞、單向，擅長生成）；**T5**＝把一切任務都變成「文字到文字」。這就是為什麼今天做 NLP 很少從零訓練——**站在預訓練模型的肩膀上**。

<figure style="margin:14px 0">
<svg viewBox="0 0 720 350" width="100%" role="img" aria-label="NLP 深度學習四段演進加預訓練引爆。詞嵌入:詞變稠密向量,關係變方向,king-man+woman約等於queen。RNN:隱藏狀態沿時間傳,LSTM 學記與忘,雙向看兩邊。Seq2Seq加注意力:編碼器解碼器,注意力讓輸出回看輸入最相關處,beam search 解碼。Transformer:丟掉遞迴,多頭自注意力一次看全句,QKV投影加位置編碼,可平行。預訓練加遷移:海量自監督預訓練 BERT遮罩/GPT因果/T5文字到文字,再微調,NLP 的 ImageNet 時刻。">
<rect x="0" y="0" width="720" height="350" rx="14" fill="#0F1535"/>
<text x="360" y="25" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">NLP 深度學習：四段演進 → 被「預訓練＋遷移」引爆</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- 詞嵌入 -->
<rect x="20" y="42" width="330" height="86" rx="10" fill="#101c3a" stroke="#4FC3F7" stroke-width="1.5"/>
<text x="185" y="62" text-anchor="middle" fill="#4FC3F7" font-size="11.5" font-weight="700">§24.1 詞嵌入：把詞變成幾何</text>
<text x="185" y="81" text-anchor="middle" fill="#cfe0f5" font-size="9">word2vec／GloVe：詞 → 稠密向量</text>
<text x="185" y="97" text-anchor="middle" fill="#cfe0f5" font-size="9">語意近則向量近，關係變方向</text>
<text x="185" y="114" text-anchor="middle" fill="#9fd9b0" font-size="9">king − man + woman ≈ queen</text>
<!-- RNN -->
<rect x="370" y="42" width="330" height="86" rx="10" fill="#13351f" stroke="#34C759" stroke-width="1.5"/>
<text x="535" y="62" text-anchor="middle" fill="#34C759" font-size="11.5" font-weight="700">§24.2 RNN：隱藏狀態記過去</text>
<text x="535" y="81" text-anchor="middle" fill="#cfe8d6" font-size="9">hₜ 沿時間傳，吃任意長序列</text>
<text x="535" y="97" text-anchor="middle" fill="#cfe8d6" font-size="9">LSTM／GRU：學該記什麼、該忘什麼</text>
<text x="535" y="114" text-anchor="middle" fill="#9fd9b0" font-size="9">雙向 RNN：兩邊脈絡都看</text>
<!-- Seq2Seq -->
<rect x="20" y="138" width="330" height="86" rx="10" fill="#2a1f08" stroke="#F59E0B" stroke-width="1.5"/>
<text x="185" y="158" text-anchor="middle" fill="#F59E0B" font-size="11.5" font-weight="700">§24.3 Seq2Seq＋注意力</text>
<text x="185" y="177" text-anchor="middle" fill="#f0d9a8" font-size="9">編碼器壓脈絡、解碼器逐詞產出</text>
<text x="185" y="193" text-anchor="middle" fill="#f0d9a8" font-size="9">注意力：輸出每詞回看輸入最相關處</text>
<text x="185" y="210" text-anchor="middle" fill="#9fd9b0" font-size="9">beam search 解碼</text>
<!-- Transformer -->
<rect x="370" y="138" width="330" height="86" rx="10" fill="#2a0f12" stroke="#E74238" stroke-width="1.5"/>
<text x="535" y="158" text-anchor="middle" fill="#ef6b63" font-size="11.5" font-weight="700">§24.4 Transformer</text>
<text x="535" y="177" text-anchor="middle" fill="#f3c0bd" font-size="9">丟掉遞迴，多頭自注意力一次看全句</text>
<text x="535" y="193" text-anchor="middle" fill="#f3c0bd" font-size="9">Q/K/V 投影÷√dₖ＋位置編碼</text>
<text x="535" y="210" text-anchor="middle" fill="#9fd9b0" font-size="9">可大規模平行、長距依賴一步到位</text>
<!-- pretrain -->
<rect x="90" y="240" width="540" height="62" rx="10" fill="#2a1030" stroke="#C792EA" stroke-width="2"/>
<text x="360" y="262" text-anchor="middle" fill="#C792EA" font-size="12" font-weight="700">§24.5 預訓練＋遷移學習 ＝ NLP 的 ImageNet 時刻</text>
<text x="360" y="281" text-anchor="middle" fill="#e6cdf5" font-size="9.5">海量自監督預訓練：BERT 遮罩 ｜ GPT 因果 ｜ T5 文字到文字</text>
<text x="360" y="296" text-anchor="middle" fill="#dcb8f0" font-size="9.5">→ 小資料微調：站在預訓練大模型的肩膀上，不再從零訓練</text>
<!-- bottom -->
<rect x="20" y="314" width="680" height="24" rx="8" fill="#0c1430" stroke="#2A335E"/>
<text x="360" y="330" text-anchor="middle" fill="#cfe8d6" font-size="10" font-weight="700">同一條主線：不再手工設計特徵，讓模型自己從資料學「表示」</text>
</g>
</svg>
<figcaption style="font-size:12px;color:#8892b0;margin-top:4px">四段演進（詞嵌入→RNN→Seq2Seq＋注意力→Transformer）都在逼近同一件事：更好地「學表示」；而「預訓練＋遷移」把它推上規模、引爆整個領域。</figcaption>
</figure>

### 🦞 萌蝦家族養殖場：蝦語翻譯機與「牠到底在看哪個詞」

萌蝦家族想做一台**蝦語 → 人話翻譯機**，剛好把這章四段全走一遍：

- **詞嵌入**：先把每個蝦語詞變成向量。訓練完發現「大螯」和「小螯」的向量很近、「餵食」和「飢餓」有一條穩定方向——牠們甚至驗證了 `蝦王 − 公 + 母 ≈ 蝦后` 成立。**關係被編進了幾何。**
- **RNN**：翻一整句時，用一個隱藏狀態從頭讀到尾，LSTM 讓牠記住句首的主語、忘掉無關的語助詞。
- **注意力**：翻到人話的「螃蟹」時，模型的注意力權重**集中在蝦語裡「大螯」那個詞上**——Manten 興奮地說「看！模型在看那個詞，這就是解釋！」
- **🔴 但 5A10 按住牠**：注意力權重只是**「這一步計算時誰的貢獻比重大」**，它**不等於「模型真的是因為這個詞才這樣翻」**。把 attention 當成因果解釋，是這章最容易犯、也最危險的誤讀（見下方〈為什麼重要〉第二條橋）。
- **預訓練＋遷移**：牠們沒有海量標註的蝦語—人話對照，於是先在大量**純蝦語**上自監督預訓練（學蝦語的「語感」），再用手上少少的對照句**微調**——翻譯品質立刻跳級。這就是「站在預訓練的肩膀上」。

> **🦞 一次看懂**：這一章只有一個主張——**不要手工打造特徵，讓模型自己學「表示」**。詞嵌入把詞變成幾何（關係＝方向），RNN 用隱藏狀態記序列，注意力讓輸出直接回看輸入、Transformer 乾脆讓每個詞一次看全句，最後「預訓練＋遷移」讓你不必從零訓練——**NLP 的 ImageNet 時刻**。但記住兩個陷阱：嵌入會**原封不動吸進語料的偏誤**，注意力權重**不是解釋**。

## 為什麼重要 · Why it matters

這一章是現代 LLM 的直接前身——今天所有大模型都是這章「Transformer＋預訓練」的放大版。但對我做 trustworthy AI 來說，它更是**三道裂縫的源頭**，每一道都正對著我的研究線：

- **詞嵌入證明「表示學習＝把關係編進幾何」，但它也把語料的偏誤原封不動吸進來——這是可信度的第一道裂縫。** `king−man+woman≈queen` 很漂亮，但同一套向量算術也會吐出帶性別／種族刻板印象的類比，因為嵌入學的是**語料裡的共現相關性，不是世界的真相**。而且（ex_3 官方解）類比只在「有詞綴」「有明確實體」「自然有序」時可靠，一碰到罕見詞或需要真正推理就崩。**教訓：嵌入的幾何很好用，但它是語料的鏡子，不是事實的裁判**——這正是我為什麼堅持「生成要有獨立的接地與查證」，不能只信模型內部的向量相似度。
- **注意力權重不是解釋（salience ≠ supporting evidence）——這是我 faithfulness 研究的核心反例。** 很多人（像上面的 Manten）看到注意力「集中在某個詞」就宣稱「模型在解釋自己」。**錯。** 注意力是一個**計算時的加權**，它告訴你哪些位置在這一步被加權較重，但**不保證那就是模型得出結論的真正原因**——已有大量研究顯示可以在不改變輸出的情況下大幅改動注意力分布。這跟我一直講的「**可解釋性的外觀 ≠ 可查證的忠實**」是同一件事：一個看起來在「指著證據」的高亮，可能根本不是模型真正依賴的東西。**做 faithfulness，第一步就是拒絕把 salience 當成 supporting evidence。**
- **預訓練讓模型「流暢」卻不保證「接地」——生成得漂亮 ≠ 講得對，這正是 RAG／幻覺要補的洞。** GPT 式的因果語言模型預訓練，優化的目標是「下一個詞**像不像**人寫的」，**不是「這句話是不是真的」**。所以大模型天生**流暢**、也天生會**自信地編造**（hallucination）。這章解釋了幻覺的機制源頭：模型學的是語言的分布，不是世界的事實。**我做的事，本質上就是在這個流暢但不接地的底座上，外掛一層「拿可查證的外部證據來約束並驗證生成」的機制**（檢索、引用、faithfulness 閘門）——因為光靠預訓練，模型永遠只會「寫得像對的」，不會「保證是對的」。

> **一個我想接起來的橋：這一章是「可信度為什麼必要」的機制級證據。** 前面幾章（邏輯、機率）的系統，錯了至少有跡可循；深度 NLP 模型是個**黑箱的、吸飽語料偏誤的、以流暢為目標的**生成器——它的強大和它的不可信是同一個來源（大規模分布擬合）。所以 trustworthy AI 不是外掛的奢侈品，而是**把這個底座變成可用系統的必要條件**：嵌入要除偏、注意力別當解釋、生成要接地查證。我的「具身化／資訊層 faithfulness」研究線，根子就扎在這一章。

::: en
This chapter is the direct ancestor of modern LLMs — today's large models are a scaled-up version of its "Transformer + pretraining." For trustworthy AI, it's the source of three cracks, each pointing straight at my research line. (1) **Word embeddings prove 'representation learning = encoding relations into geometry,' but they absorb corpus bias verbatim — the first crack in trustworthiness.** `king−man+woman≈queen` is elegant, but the same vector arithmetic emits gender/racial-stereotyped analogies, because embeddings learn co-occurrence correlations in the corpus, not truths about the world. And (ex_3 official answer) analogies only hold reliably with affixes, specific real-world referents, or natural ordering, collapsing on rare words or anything needing real reasoning. Lesson: embedding geometry is useful but it's a mirror of the corpus, not a judge of facts — which is why I insist generation needs independent grounding and verification, not just internal vector similarity. (2) **Attention weights are not explanations (salience ≠ supporting evidence) — the core counterexample of my faithfulness research.** Many (like Manten above) see attention 'concentrate on a word' and claim the model is explaining itself. Wrong. Attention is a computational weighting; it tells you which positions got weighted at this step, but doesn't guarantee that's the real reason for the output — studies show you can substantially alter attention without changing the output. Same point I keep making: the appearance of interpretability ≠ verifiable faithfulness. Doing faithfulness starts by refusing to treat salience as supporting evidence. (3) **Pretraining makes models fluent but not grounded — generating beautifully ≠ being correct, exactly the hole RAG/anti-hallucination fills.** GPT-style causal-LM pretraining optimizes 'does the next word look like something a human wrote,' not 'is this sentence true.' So large models are natively fluent and natively confident fabricators (hallucination). This chapter explains the mechanistic source of hallucination: the model learns the distribution of language, not the facts of the world. What I do is bolt a layer onto this fluent-but-ungrounded base that constrains and verifies generation with checkable external evidence (retrieval, citation, faithfulness gates) — because pretraining alone only ever makes a model 'write like it's right,' never 'guarantee it's right.' A bridge: this chapter is the mechanistic evidence for why trustworthiness is necessary — a deep NLP model is a black-box, bias-soaked, fluency-optimized generator whose power and untrustworthiness share one source (large-scale distribution fitting), so trustworthy AI isn't an add-on luxury but the precondition for turning this base into a usable system. My information-layer / embodied faithfulness line is rooted right here.
:::

::: src
出處 Source：AIMA 4th ed. §24.1–24.6 與作者觀點整合。「表示學習＝把關係編進幾何」「嵌入是語料的鏡子、非事實裁判」「注意力＝salience≠supporting evidence、不可當解釋」「預訓練優化流暢而非接地＝幻覺機制源頭」「可信度是把此底座變可用系統的必要條件」為作者原創論述，非 R&N 原文；「注意力非解釋」亦呼應作者既有 faithfulness 研究立場。Author's synthesis based on R&N §24.1–24.6; the representation-as-geometry, embedding-as-mirror, attention-is-not-explanation, pretraining-optimizes-fluency-not-grounding, and trustworthiness-as-precondition bridges are the author's original framing.
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

**jsurrea AIMA Visualizations — Deep Learning for NLP**（MIT，以 §25 標示，內容即 4th §24.x）用三組互動模組，正好把「詞嵌入 → 注意力 → Transformer」這條主幹走一遍：

| jsurrea § | 模組 | 核心互動 | 學習點 |
|---|---|---|---|
| 25.1 | **詞嵌入探索器** | 在 2D 投影上拖詞、選兩詞做類比、看最近鄰 | 關係＝方向；類比何時成立、何時崩 |
| 25.3 | **注意力機制** | 看多頭自注意力的 Q/K/V 投影與注意力矩陣熱圖、位置編碼 | 每個詞如何「看」其他詞；多頭關注不同子空間 |
| 25.3 | **Transformer／束搜尋** | 看翻譯的注意力熱圖與 beam search 逐步展開候選 | 注意力解開瓶頸；解碼如何取捨 |

模組還附三個現場 demo：**GloVe 共現矩陣**、**遮罩語言模型**（點詞遮掉，看 BERT 式雙向預測 vs 單向因果）、**GPT-2 文字接龍**與 **ARISTO 科學問答**——直接體會預訓練模型的「流暢」與其邊界。

::: en
The jsurrea Deep-Learning-for-NLP module (MIT, labeled §25, content = 4th §24.x) walks the backbone "word embeddings → attention → Transformer" with three interactive panels: **Word Embeddings Explorer** (drag words on a 2D projection, pick two words for an analogy, inspect nearest neighbors — relations as directions; when analogies hold and when they collapse), **Attention Mechanism** (multi-head self-attention's Q/K/V projections and attention-matrix heatmaps, positional encoding — how each word "attends" to others, heads over different subspaces), and **Transformer / Beam Search** (translation attention heatmap and step-by-step beam-search expansion — attention unlocking the bottleneck, decoding trade-offs). Plus live demos: a GloVe co-occurrence matrix, a masked language model (mask a word, compare BERT-style bidirectional vs unidirectional causal predictions), GPT-2 text completion, and the ARISTO science-QA demo — feeling pretrained models' fluency and its limits firsthand.
:::

::: src
出處 Source：jsurrea, *AIMA Visualizations*, Deep Learning for NLP，開源 MIT，`github.com/jsurrea/aima-visualizations`（chapter-25-deep-nlp），作者觀點重述。章內容對應 AIMA 4th ed. 第 24 章。Open-source MIT; author's paraphrase. Content corresponds to R&N 4th-ed Ch24.
:::

## 互動視覺化（內嵌） · Live Interactive

**動畫互動**——下面直接嵌入 NLP 深度學習互動頁，可當場操作（§24.1–24.6）；右上角「中」鈕可切換中英：

<figure class="lesson-hero" style="margin-top:14px">
<iframe src="/acrobuster-lessons/aima-viz/chapter-25/" title="AIMA NLP 深度學習 互動視覺化 (jsurrea, MIT)" loading="lazy" style="width:100%;height:820px;border:3px solid #182046;border-radius:14px;background:#0A0A0F" allowfullscreen></iframe>
<figcaption>↑ 現場操作：在詞嵌入空間拖詞做類比、看最近鄰；看多頭自注意力的 Q/K/V 投影與注意力矩陣熱圖；看 Transformer 翻譯的注意力熱圖與 beam search 逐步展開；玩遮罩語言模型（BERT 式雙向 vs 單向）與 GPT-2 文字接龍。載不出就<a href="/acrobuster-lessons/aima-viz/chapter-25/" target="_blank" rel="noopener">另開新視窗</a>（<a href="/acrobuster-lessons/aima-viz/chapter-25-zh/" target="_blank" rel="noopener">中文版</a>）。此動畫由 <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a>（MIT）建置後內嵌於本站，中文介面為本站 runtime overlay、非本站作者原創演算法。<span class="en">Interact live: drag words in embedding space for analogies and nearest neighbors; see multi-head self-attention Q/K/V projections and attention-matrix heatmaps; watch a Transformer translation's attention heatmap and step-by-step beam search; play with a masked LM (BERT-style bidirectional vs unidirectional) and GPT-2 text completion. If it doesn't load, <a href="/acrobuster-lessons/aima-viz/chapter-25/" target="_blank" rel="noopener">open in a new tab</a> (<a href="/acrobuster-lessons/aima-viz/chapter-25-zh/" target="_blank" rel="noopener">Chinese</a>). Built from <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a> (MIT), self-hosted; the Chinese UI is a runtime overlay. Not this author's original algorithm work.</span></figcaption>
</figure>

## 練習題與解答 · Exercises & Answers

題目取自開源題庫 **aimacode/aima-exercises（MIT）** 4th-ed Ch24；以下三題**皆有作者官方解答（authorsanswer）**，解法依官方版本重述。

**練習 24.3（官方解）— 用向量算術檢驗詞嵌入回答類比「A 之於 B，如同 C 之於 ？」的能力（如「Athens 之於 Greece，如同 Oslo 之於 Norway」）。哪些類比成立、哪些失敗？國家:首都類比對「Turkey」這種歧義國名有問題嗎？對罕見詞（如 ninety、thousand）還成立嗎？**

> 官方解：每個人探索路徑不同，但大致規律是——類比在以下情況最可靠：**有詞綴時**（great 之於 greatest，如同 tall 之於 tallest）、**詞有明確真實世界指涉時**（像 Oslo，很可能在訓練語料出現過）、或**詞天然有序時**（one, two, three）。但**數數／算術類比只對前幾個整數成立**（one→1 可靠，ninety、thousand 就未必）。核心限制：**詞向量無法表示一個詞的所有知識**。歧義國名（Turkey＝國家／火雞）確實會干擾。延伸閱讀：aclanthology.org/S17-1001、arxiv.org/abs/1901.09813。
> 教學點：這題用最低成本戳破「嵌入很神」的幻覺——**嵌入學的是語料裡的共現統計，不是世界的真相**。它在高頻、有結構、有明確指涉的詞上表現亮眼，在罕見詞、需要真正推理、或有歧義的詞上就崩。這正對應我〈為什麼重要〉第一條橋：**嵌入是語料的鏡子，不是事實的裁判**；別把向量相似度當成可信的知識來源。

**練習 24.5（官方解，是非題）— 關於 RNN 的六個敘述何者為真？**

> 官方解：
> **(a) 「RNN 專為處理『詞』序列而設計」→ 假。** RNN 對字元序列、以及任何時間序列資料都能處理，不限於詞。
> **(b) 「RNN 用來處理任意時間序列資料」→ 真。**
> **(c) 「RNN 對能記多遠的過去有硬性上限」→ 假。** 任何輸入的資訊都可以一層層隱藏狀態往後傳，理論上傳任意多步。
> **(d) 「n-gram 模型對能記多遠的過去有上限」→ 真。** n-gram 只能回看 n 步。
> **(e) 「RNN 能看到未來」→ 假。** 單一 RNN 在該時刻到來前看不到未來輸入；但**雙向 RNN**（兩個方向相反的 RNN 合在一起）兩個方向都能看。
> **(f) 「RNN 必須用 LSTM 單元才能把資訊從一個時間步複製到下一步」→ 假。** 普通 RNN 就能把資訊往前複製；**LSTM 的優勢是能『學』什麼該複製、什麼不該**。
> 教學點：這題把 RNN 的能力與迷思一次釐清——關鍵對比是 **(c) vs (d)**：RNN 理論上無固定記憶視窗（對比 n-gram 的硬上限 n），這正是它取代統計 NLP 的理由；而 **(f)** 點出 LSTM 的真正貢獻不是「能記」而是「**學會選擇性地記與忘**」。

**練習 24.11（官方解，是非題）— 讀 Jaegle 等人的 Perceiver 論文（arxiv 2103.03206），判斷八個敘述真偽。**

> 官方解（節選）：
> **(a) 「Perceiver 是一種 RNN」→ 真或假皆可接受。** 可詮釋為 RNN（每層像一步），也可視為一次處理全部輸入的 Transformer 變體。
> **(b) 「是一種 CNN」→ 假。** 不用卷積單元，直接對像素做注意力。
> **(d) 「是一種 Transformer」→ 真。** Perceiver 是 Transformer 的變體。
> **(e) 「專為大型資料集設計」→ 真。** 歸納偏誤極少、讓資料自己說話，設計來吃數十億筆、每筆十萬特徵的輸入。
> **(g) 「在電腦視覺上比專為影像設計的 CNN 差，但更通用」→ 假。** 影像任務表現**與 CNN 相當**，不是更差。
> **(h) 「Perceiver 能避免過擬合」→ 假。** 它雖在多種任務表現好，但**缺乏歸納偏誤 → 反而容易過擬合**。
> 教學點：這題逼你讀一篇**課本出版後才出現**的架構論文——呼應這章「技術前沿」的精神：Transformer 家族仍在快速演化。(h) 尤其呼應我關心的穩健性：**低歸納偏誤＝高彈性但也高過擬合風險**，通用性不是免費的。

::: en
Questions from the open-source **aimacode/aima-exercises (MIT)** 4th-ed Ch24; all three below **have official author solutions (authorsanswer)** and are restated from the official versions. **24.3 (official) — word-embedding analogies via vector arithmetic:** analogies are most reliable with affixes (great→greatest, tall→tallest), with specific real-world referents (like Oslo, likely in the corpus), or with natural ordering (one, two, three); counting/arithmetic analogies only hold for the first few integers (one→1 reliable, ninety/thousand not); the core limit is that word vectors can't represent everything about a word, and ambiguous country names (Turkey = country/bird) interfere. Teaching note: the lowest-cost puncture of the "embeddings are magic" illusion — embeddings learn corpus co-occurrence statistics, not world truths; a mirror of the corpus, not a judge of facts. **24.5 (official, true/false):** (a) False — RNNs work on character sequences and any time-series, not just words; (b) True; (c) False — information can pass through hidden states for any number of steps; (d) True — an n-gram can only look back n steps; (e) False — a single RNN can't see the future, but a bidirectional RNN can; (f) False — a plain RNN can copy information forward, an LSTM's advantage is learning what to copy and what not to. Teaching note: the key contrast is (c) vs (d) — RNNs have no fixed memory window (vs the n-gram's hard limit n), which is why they displaced statistical NLP, while (f) shows the LSTM's real contribution is selective remembering/forgetting. **24.11 (official, true/false on the Perceiver paper):** (a) True-or-False both acceptable (interpretable as an RNN or a Transformer variant); (b) False (no convolutions, attends directly to pixels); (d) True (a Transformer variant); (e) True (minimal inductive bias, designed for billions of examples with 100k features each); (g) False (image performance comparable to a CNN, not worse); (h) False (its lack of inductive bias makes it susceptible to overfitting). Teaching note: forces you to read an architecture paper published after the textbook — echoing the chapter's "state of the art" spirit; (h) echoes my robustness concern: low inductive bias = high flexibility but high overfitting risk; generality isn't free.
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）4th-ed Ch24 ex_3 / ex_5 / ex_11；三題均附官方作者解（`answers/authorsanswer.md`），本卡依官方解重述並加教學註解。Questions © aima-exercises (MIT); all three have official authorsanswer, restated here with teaching notes.
:::

## 一句話帶走 · Takeaway

NLP 的深度學習（4th Ch24）只有一個主張——**別再手工打造特徵，讓模型自己從資料學「表示」**。四段演進：**詞嵌入**（word2vec／GloVe 把詞變稠密向量，關係＝方向，king−man+woman≈queen）、**RNN**（隱藏狀態吃任意長序列，LSTM 學該記什麼該忘什麼，雙向看兩邊）、**Seq2Seq＋注意力**（輸出每個詞直接回看輸入最相關處，解開單一瓶頸向量，beam search 解碼）、**Transformer**（丟掉遞迴，多頭自注意力一次看全句，Q/K/V＋位置編碼，可大規模平行）；最後 **預訓練＋遷移學習**（BERT 遮罩／GPT 因果／T5 文字到文字）引爆「NLP 的 ImageNet 時刻」。但這也是三道可信度裂縫的源頭：**嵌入原封不動吸進語料偏誤**（是語料的鏡子、非事實的裁判）、**注意力權重不是解釋**（salience≠supporting evidence）、**預訓練優化流暢而非接地**（生成漂亮≠講得對＝幻覺的機制源頭）。這一章正是現代 LLM 的前身，也是「為什麼需要 trustworthy AI」的機制級證據。

::: en
Deep learning for NLP (4th-ed Ch24) has one thesis — stop hand-crafting features, let the model learn representations from data. Four steps: word embeddings (word2vec/GloVe turn words into dense vectors, relations = directions, king−man+woman≈queen), RNNs (a hidden state consumes arbitrary-length sequences, LSTMs learn what to remember/forget, bidirectional looks both ways), seq2seq + attention (each output word looks back at the most relevant input, unlocking the single-bottleneck vector, beam-search decoding), and the Transformer (drop recurrence, multi-head self-attention sees the whole sentence at once, Q/K/V + positional encoding, massively parallel); finally pretraining + transfer learning (BERT masked / GPT causal / T5 text-to-text) detonates "NLP's ImageNet moment." But this is also the source of three trustworthiness cracks: embeddings absorb corpus bias verbatim (a mirror of the corpus, not a judge of facts), attention weights are not explanations (salience ≠ supporting evidence), and pretraining optimizes fluency not grounding (generating beautifully ≠ being correct = the mechanistic source of hallucination). This chapter is the ancestor of modern LLMs and the mechanistic evidence for why trustworthy AI is necessary.
:::
