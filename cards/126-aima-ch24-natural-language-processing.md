---
id: "126"
slug: aima-ch24-natural-language-processing
tag: AI/AIMA
title: "AIMA Ch24：自然語言處理——不先懂語言、只先數數。語言模型（n-gram）＋文本分類＋資訊檢索＋資訊抽取，全建立在「語料的統計規律」而非手寫文法上"
title_en: "AIMA Ch24: Natural Language Processing — Count First, Understand Later. Language Models (n-gram), Text Classification, Information Retrieval, and Information Extraction, All Built on Corpus Statistics Rather Than Hand-Written Grammar"
title_short: AIMA Ch24 自然語言處理
summary: 我的統整觀點：這一章（3rd 第22章）走的是「語言的統計進路」——不先替語言寫一套精確文法，而是先從大語料「數出規律」，用機率模型把語言當資料處理。四根柱子：①語言模型——n-gram（用前 n−1 個詞猜下一個詞，馬可夫假設），關鍵難題是資料稀疏→平滑（Laplace／退避／插值）與以困惑度 perplexity 評估；一個反覆出現的經驗律是 Zipf 定律（第 I 常見的詞頻率≈α/I，長尾極重）。②文本分類——把「這封信是不是垃圾郵件／這段文字誰寫的」當成機率分類，樸素貝氏＋n-gram 特徵最省力。③資訊檢索（IR）——從大文件庫找相關文件，用 TF-IDF／BM25 打分、PageRank 排序，並用精確率／召回率評估；不同使用情境要用不同的數值量度。④資訊抽取（IE）——從非結構文字抽出結構化事實（公司名、關係），從正則樣板到 HMM／CRF。三條我想接的橋：n-gram 的馬可夫假設＝「用有限窗口近似無限脈絡」，和我做檢索時的 chunking／context window 預算同構；平滑＝「沒見過不等於機率零」＝RAG 面對未見查詢的保底；而 IR 的精確率／召回率正是我評測檢索忠實度時天天在算的那兩個數，這一章就是現代 LLM／RAG 的統計祖先。
summary_en: "My unifying view: this chapter (3rd-ed Ch22) takes the *statistical* route to language — instead of first writing a precise grammar, count regularities from a large corpus and treat language as data with probabilistic models. Four pillars. (1) Language models — n-gram (predict the next word from the previous n−1, the Markov assumption); the key difficulty is data sparsity → smoothing (Laplace / backoff / interpolation) and evaluation by perplexity; a recurring empirical law is Zipf's law (the I-th most common word's frequency ≈ α/I, a very heavy tail). (2) Text classification — treat 'is this spam / who wrote this' as probabilistic classification; naive Bayes + n-gram features is the cheapest. (3) Information retrieval (IR) — find relevant documents in a large corpus, score with TF-IDF / BM25, rank with PageRank, evaluate with precision/recall; different search scenarios need different numeric measures. (4) Information extraction (IE) — pull structured facts (company names, relations) from unstructured text, from regex templates to HMM/CRF. Three bridges I want to draw: the n-gram Markov assumption = approximating unbounded context with a finite window, the same shape as the chunking / context-window budget in my retrieval work; smoothing = 'unseen ≠ probability zero' = the fallback RAG needs for unseen queries; and IR's precision/recall are exactly the two numbers I compute daily when evaluating retrieval faithfulness — this chapter is the statistical ancestor of modern LLMs / RAG."
links: []
---
## 🦞 5A10 縱貫導覽 · 5A10's Through-Line

**🦞 嗨，我是 5A10。** 進這一章前，先看它在整套 AIMA 的位置——前面幾章的機率與學習工具，在這裡第一次全部指向「人類語言」這個又髒又大的真實資料：

<figure class="lesson-hero" style="margin:8px 0 14px">
<svg viewBox="0 0 720 248" width="100%" role="img" aria-label="5A10 的 AIMA 縱貫導覽:第21章強化學習從獎勵學行為。這一章 第22章 自然語言處理 把機率模型對準人類語言:語言模型 n-gram、文本分類、資訊檢索、資訊抽取,全靠語料統計而非手寫文法。右邊接往第23章溝通用語言的文法剖析與機器翻譯。5A10 在最左邊帶路。">
<rect x="0" y="0" width="720" height="248" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">5A10 的 AIMA 縱貫導覽：把機率模型對準「人類語言」</text>
<g font-family="Helvetica,Arial,sans-serif">
<image href="../assets/acro-5a10.png" x="16" y="96" width="70" height="78"/>
<text x="51" y="188" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">5A10 帶路</text>
<line x1="96" y1="120" x2="704" y2="120" stroke="#2A335E" stroke-width="3"/>
<!-- left -->
<rect x="104" y="84" width="180" height="74" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="194" y="106" text-anchor="middle" fill="#F5F7FC" font-size="11.5" font-weight="700">Ch21 強化學習</text>
<text x="194" y="125" text-anchor="middle" fill="#8892b0" font-size="10">從獎勵學行為</text>
<text x="194" y="141" text-anchor="middle" fill="#9fd9b0" font-size="10">只有獎勵訊號</text>
<!-- transition -->
<path d="M286,120 H314" fill="none" stroke="#F2C14E" stroke-width="2.5" marker-end="url(#tl24)"/>
<defs><marker id="tl24" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#F2C14E"/></marker></defs>
<text x="332" y="66" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">對準語言</text>
<!-- center -->
<rect x="318" y="78" width="224" height="86" rx="10" fill="#2a1f08" stroke="#F59E0B" stroke-width="2"/>
<text x="430" y="99" text-anchor="middle" fill="#F59E0B" font-size="12" font-weight="700">Ch22 自然語言處理【你在這】</text>
<text x="430" y="117" text-anchor="middle" fill="#f0d9a8" font-size="9.5">先數語料，不先寫文法</text>
<text x="430" y="132" text-anchor="middle" fill="#e6cf92" font-size="9.5">語言模型·分類·檢索·抽取</text>
<text x="430" y="150" text-anchor="middle" fill="#e6cf92" font-size="9.5">機率模型 × 真實文字</text>
<!-- right -->
<path d="M544,120 H574" fill="none" stroke="#6b76a8" stroke-width="2.5" marker-end="url(#tr24)"/>
<defs><marker id="tr24" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#6b76a8"/></marker></defs>
<rect x="578" y="86" width="120" height="70" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="638" y="107" text-anchor="middle" fill="#c9d2f0" font-size="11" font-weight="700">Ch23 溝通用語言</text>
<text x="638" y="126" text-anchor="middle" fill="#8892b0" font-size="9.5">文法剖析 · HMM</text>
<text x="638" y="142" text-anchor="middle" fill="#8892b0" font-size="9.5">機器翻譯</text>
</g>
</svg>
<figcaption style="font-size:12px;color:#8892b0;margin-top:4px">Ch21 從獎勵學行為；Ch22 把前面的機率與學習工具第一次全部對準「人類語言」這個又大又髒的真實資料——不先寫精確文法，而是先從語料數出統計規律。下一章 Ch23 再加上文法剖析與機器翻譯。</figcaption>
</figure>
<figure class="lesson-hero">
<img src="../assets/126-aima-ch24-natural-language-processing.png?v=1" alt="ACROBUSTER AI·AIMA Ch24 自然語言處理(3rd Ch22) 圖卡。 不替語言寫精確文法,改從大語料數出統計規律、用機率模型把語言當資料處理。 語言模型 n-gram：馬可夫假設猜下一詞，難題=資料稀疏→平滑;評估用困惑度;經驗律 Zipf。 文本分類：樸素貝氏+n-gram 特徵，判垃圾郵件/作者;便宜強健常當基準。 資訊檢索 IR：從大庫找相關文件，TF-IDF/BM25 打分;精確率/召回率依情境選。 資訊抽取 IE：文字→結構化欄位，抽公司名/關係;正則→HMM/CRF 序列標註。 一句話：選「統計進路」而非手寫文法:承認語言是資料、用機率從語料學。 馬可夫=context 預算;平滑=未見保底;精確率/召回率=檢索忠實度=現代 LLM/RAG 祖先。" />
</figure>

本章對應 **R&N 3rd ed. 第 22 章 Natural Language Processing**（4th ed. 為第 23 章；本站 viz 採 jsurrea 的 §24 編號，內容涵蓋 3rd §22.1–22.4）。

> **📐 編號三套對照**：本站 **Ch24**（jsurrea 目錄＝badge 號）｜**3rd-ed** 第 22 章｜**4th-ed 美版** 第 23 章。本站號跟 jsurrea 目錄，不必等於正典號。

::: en
**Hi, I'm 5A10.** The probability and learning tools of earlier chapters here point, for the first time, at the big messy real-world data that is human language. This chapter takes the *statistical* route: don't first write a precise grammar — count regularities from a corpus and model language as data. Language models (n-gram), text classification, information retrieval, and information extraction. The next chapter (Ch23) adds grammar parsing and machine translation. This is R&N 3rd-ed Ch22 (4th-ed Ch23); the on-site viz uses jsurrea's §24 labels.
:::

::: src
來源：Russell & Norvig, *Artificial Intelligence: A Modern Approach*, 3rd ed., Ch 22「Natural Language Processing」。互動視覺化：jsurrea/aima-visualizations（MIT）chapter-24-nlp。練習題：aimacode/aima-exercises（MIT）`markdown/22-Natural-Language-Processing`。本卡導覽觀點、縱貫線、SVG 圖與萌蝦家族演練為 5A10 原創；第三方素材僅作引據。
:::

## 是什麼 · What it is

這一章選了一條和「寫一套精確文法去剖析句子」相反的路：**先承認語言太亂、規則寫不完，於是改成從大語料「數出統計規律」，把語言當資料、用機率模型處理。** 全章四根柱子：

**§22.1 語言模型（Language Model）——「下一個詞是什麼」的機率模型。** 核心是 **n-gram**：用**馬可夫假設**把「一個詞依賴前面所有詞」近似成「只依賴前 n−1 個詞」。

| 模型 | 機率形式 | 脈絡窗口 | 代價 |
|---|---|---|---|
| **unigram** | `P(w₁…w_k)=∏P(wᵢ)` | 無脈絡（每個詞獨立） | 最省，但語言感最差 |
| **bigram** | `∏P(wᵢ\|wᵢ₋₁)` | 前 1 個詞 | 便宜、常用基準 |
| **trigram** | `∏P(wᵢ\|wᵢ₋₂wᵢ₋₁)` | 前 2 個詞 | 較通順，但參數量暴增、更稀疏 |

> **n 越大越像人話，但「沒見過的組合」也暴增——這就是資料稀疏。** 若某個 trigram 在語料裡沒出現，最大似然估計會給它機率 **0**，整句機率就被一個零吃掉。解法是**平滑（smoothing）**：**Laplace**（每個計數先加一）、**退避 backoff**（trigram 沒見過就退回 bigram）、**插值 interpolation**（把 uni/bi/tri 加權混合）。評估語言模型好壞用**困惑度 perplexity**＝`2^(−(1/N)∑log₂P(wᵢ|…))`，越低代表模型對真實文字越不「驚訝」。另一個反覆出現的經驗律是 **Zipf 定律**：第 I 常見的詞頻率 ≈ α/I——少數詞超高頻、長尾極重（見下方 ex_3 真實擬合）。

**§22.2 文本分類（Text Classification）——「這段文字屬於哪一類」。** 垃圾郵件判定、作者辨識（stylometry）、情感分析都是這題。最省力的作法是**樸素貝氏＋n-gram 特徵**：假設各特徵條件獨立，用 `argmax_c P(c)∏P(featureᵢ|c)`。它便宜、強健、常當基準；特徵可以是 unigram 詞、bigram、甚至信件長度／寄件時間。

**§22.3 資訊檢索（Information Retrieval, IR）——「從一大堆文件裡找出相關的」。** 這是搜尋引擎的核心：用 **TF-IDF／BM25** 給「查詢—文件」打相關分、用 **PageRank** 等連結分析排序，再用**精確率（precision）／召回率（recall）**評估。關鍵認知：**「好」沒有單一定義——取決於使用者想幹嘛**（只要一篇？要全部？看前 20 篇？）（見下方 ex_10 把六種使用情境各配一個量度）。

**§22.4 資訊抽取（Information Extraction, IE）——「從非結構文字抽出結構化事實」。** 例如從新聞抽公司名、從網頁抽「價格」「規格」。從最簡單的**正則／樣板**（「一串大寫字＋Inc./Co./Ltd.」），到用 **HMM／條件隨機場 CRF** 做序列標註，一路把「文字 → 欄位」自動化。

<figure style="margin:14px 0">
<svg viewBox="0 0 720 340" width="100%" role="img" aria-label="自然語言處理的四根柱子。語言模型:n-gram 用馬可夫假設只看前 n-1 個詞,難題是資料稀疏需平滑,用困惑度評估。文本分類:樸素貝氏加 n-gram 特徵判垃圾郵件或作者。資訊檢索:TF-IDF BM25 打分、PageRank 排序、精確率召回率評估。資訊抽取:從正則樣板到 HMM CRF 把文字抽成結構化欄位。共同點:不先寫文法,先從語料數統計規律。">
<rect x="0" y="0" width="720" height="340" rx="14" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">自然語言處理的四根柱子：先數語料，不先寫文法</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- LM -->
<rect x="16" y="42" width="340" height="112" rx="10" fill="#2a1f08" stroke="#F59E0B" stroke-width="1.5"/>
<text x="186" y="63" text-anchor="middle" fill="#F59E0B" font-size="12" font-weight="700">§22.1 語言模型（n-gram）</text>
<text x="186" y="83" text-anchor="middle" fill="#f0d9a8" font-size="9.5">馬可夫假設：只看前 n−1 個詞猜下一個</text>
<text x="186" y="100" text-anchor="middle" fill="#e6cf92" font-size="9.5">uni／bi／trigram：脈絡越長越通順、越稀疏</text>
<text x="186" y="118" text-anchor="middle" fill="#cfe8d6" font-size="9">難題＝資料稀疏 → 平滑（Laplace／退避／插值）</text>
<text x="186" y="135" text-anchor="middle" fill="#9fd9b0" font-size="9">評估＝困惑度 perplexity；經驗律＝Zipf（f≈α/I）</text>
<!-- Classification -->
<rect x="364" y="42" width="340" height="112" rx="10" fill="#101c3a" stroke="#4FC3F7" stroke-width="1.5"/>
<text x="534" y="63" text-anchor="middle" fill="#4FC3F7" font-size="12" font-weight="700">§22.2 文本分類</text>
<text x="534" y="83" text-anchor="middle" fill="#cfe0f5" font-size="9.5">垃圾郵件／作者辨識／情感</text>
<text x="534" y="100" text-anchor="middle" fill="#cfe0f5" font-size="9.5">樸素貝氏：argmaxₓ P(c)∏P(featᵢ|c)</text>
<text x="534" y="118" text-anchor="middle" fill="#c9d2f0" font-size="9">特徵＝n-gram 詞／信長／寄件時間</text>
<text x="534" y="135" text-anchor="middle" fill="#9fd9b0" font-size="9">便宜、強健，常當基準線</text>
<!-- IR -->
<rect x="16" y="166" width="340" height="112" rx="10" fill="#13351f" stroke="#34C759" stroke-width="1.5"/>
<text x="186" y="187" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">§22.3 資訊檢索（IR）</text>
<text x="186" y="207" text-anchor="middle" fill="#cfe8d6" font-size="9.5">從大文件庫找相關：搜尋引擎核心</text>
<text x="186" y="224" text-anchor="middle" fill="#cfe8d6" font-size="9.5">打分 TF-IDF／BM25 · 排序 PageRank</text>
<text x="186" y="242" text-anchor="middle" fill="#c9d2f0" font-size="9">評估＝精確率 / 召回率</text>
<text x="186" y="259" text-anchor="middle" fill="#9fd9b0" font-size="9">「好」取決於使用者情境（見 ex_10）</text>
<!-- IE -->
<rect x="364" y="166" width="340" height="112" rx="10" fill="#301636" stroke="#C792EA" stroke-width="1.5"/>
<text x="534" y="187" text-anchor="middle" fill="#C792EA" font-size="12" font-weight="700">§22.4 資訊抽取（IE）</text>
<text x="534" y="207" text-anchor="middle" fill="#e6cdf5" font-size="9.5">非結構文字 → 結構化欄位</text>
<text x="534" y="224" text-anchor="middle" fill="#e6cdf5" font-size="9.5">抽公司名／關係／價格規格</text>
<text x="534" y="242" text-anchor="middle" fill="#c9d2f0" font-size="9">正則樣板 → HMM／CRF 序列標註</text>
<text x="534" y="259" text-anchor="middle" fill="#9fd9b0" font-size="9">評估＝recall / precision（見 ex_9）</text>
<!-- bottom banner -->
<rect x="16" y="290" width="688" height="36" rx="10" fill="#0c1430" stroke="#2A335E"/>
<text x="360" y="313" text-anchor="middle" fill="#cfe8d6" font-size="10.5" font-weight="700">同一條路線：不替語言寫完美規則，先從大語料「數」出機率規律</text>
</g>
</svg>
<figcaption style="font-size:12px;color:#8892b0;margin-top:4px">四根柱子都走同一條「統計進路」：語言模型（n-gram＋平滑）、文本分類（樸素貝氏）、資訊檢索（TF-IDF/BM25＋精確率召回率）、資訊抽取（正則→HMM/CRF）。</figcaption>
</figure>

### 🦞 萌蝦家族養殖場：從「餵食日誌」學說話與找資料

萌蝦家族的養殖場每天留下一堆**文字日誌**（餵食紀錄、水質留言板、器材訂單）。沒人替這些文字寫文法——牠們就用這一章的四招，純靠「數」把文字變有用：

- **語言模型（n-gram）**：IKARI 想自動補完餵食留言。牠數語料發現 bigram `P(飼料|撒)` 很高、`P(飼料|關掉)` 幾乎沒出現過。於是打「撒」時自動建議「飼料」。但「撒益生菌粉」這個 trigram 日誌裡沒出現過 → 最大似然給它機率 **0**，整句就掛了；**Laplace 平滑**先給每個組合加一個底數，「沒見過」不再等於「不可能」——這正是我做 RAG 時「未見查詢也要有保底、不能直接回 0」的同一招。
- **文本分類（樸素貝氏）**：水質留言板混進了廣告。萌蝦用 `P(廣告)∏P(詞|廣告)` vs `P(正常)∏P(詞|正常)`，靠「免費」「點此」「優惠」這些詞的條件機率，把廣告濾掉——和垃圾郵件判定一模一樣。
- **資訊檢索（IR）**：Manten 想從三年份日誌裡找「上次大龍蝦脫殼異常」那幾篇。用 TF-IDF 給「脫殼」「異常」高權重打分、排序。牠得決定要**精確率**（前幾篇就要準）還是**召回率**（寧可多翻也不能漏掉任何一篇）——取決於牠是隨便看看還是在追一個嚴重問題。
- **資訊抽取（IE）**：從器材訂單文字自動抽出「廠商名」。先用正則「一串大寫字＋Inc./Co.」，再回報 recall／precision——這就是 ex_9 的官方起手式。

> **🦞 一次看懂**：這一章教萌蝦的不是「懂語言」，而是**「數語言」**——先承認規則寫不完，改用機率模型從語料數出規律。四招裡你會一直看到同兩件事：**馬可夫假設**（用有限窗口近似無限脈絡，＝我做檢索的 chunk／context 預算）和**平滑／精確率召回率**（＝我每天在算的檢索保底與忠實度指標）。**這一章就是現代 LLM 與 RAG 的統計祖先。**

## 為什麼重要 · Why it matters

這一章表面上在講「怎麼處理文字」，但對我做 trustworthy AI／檢索評測的人來說，它其實是把**今天整個 LLM／RAG 技術棧的地基**用最素樸的形式擺出來。三條我想接起來的橋：

- **n-gram 的馬可夫假設＝「用有限窗口近似無限脈絡」，和 context window／chunking 預算同構。** n-gram 說「一個詞其實依賴前面所有詞，但我只看得起前 n−1 個」——這跟我做檢索時「一段話其實依賴整份文件，但我只能塞進 context 的那幾個 chunk」是同一種取捨。n 從 2 到 3 參數就暴增、資料變稀疏，正對應「context 開太大、訊號被稀釋、成本爆增」。**今天的 LLM 只是把這個窗口拉到幾萬 token、把計數換成 Transformer，但『有限窗口近似無限脈絡』這個本質沒變。**
- **平滑＝「沒見過不等於機率零」＝RAG 面對未見查詢的保底。** 最大似然對沒出現過的組合直接給 0，一個零就吃掉整句——這是脆弱的。平滑（Laplace／退避／插值）教的是**永遠留一點機率給沒見過的東西**。我把它接回 RAG：使用者問的查詢、檢索不到完全對應的 chunk 時，系統不能「硬答零」或亂編，得有退避策略（退回更一般的來源、或誠實說「查無」）。**把『未見』處理好，才是穩健系統和脆弱 demo 的分界。**
- **IR 的精確率／召回率就是我評測檢索忠實度時天天算的兩個數。** 這一章把「檢索好不好」拆成 precision（找回來的有多少是對的）和 recall（該找的找回來多少），還強調**沒有單一『好』——取決於使用者情境**（ex_10 把六種情境各配一個量度）。這正是我做 RAG 評測的核心紀律：**先問「這個檢索是為了什麼目的」，再選對應的指標**；用錯指標（例如只看 precision 卻在做需要高 recall 的法律檢索）比沒評測更危險。資訊抽取的 recall／precision（ex_9）也是同一組數。

> **一個我想接起來的橋：這一章選擇「統計進路」而非「手寫文法」，本身就是一個方法論立場——而歷史證明它贏了。** 下一章（Ch23）會補回文法剖析（CYK）那條「符號進路」，但真正把 NLP 推進到今天的，是這一章的賭注：**與其替語言寫一套永遠寫不完的精確規則，不如承認語言是資料、用機率從語料學。** 這跟我一貫的立場一致——**面對又大又髒的真實世界，可擴展的統計方法＋嚴謹的評測，往往勝過漂亮但脆弱的手寫規則**；但前提是評測要誠實（precision/recall 選對、未見情況處理好），否則統計方法只是把脆弱藏得更深。

::: en
On the surface this chapter is about "processing text," but for someone doing trustworthy AI / retrieval evaluation it lays out the foundations of today's entire LLM/RAG stack in their plainest form. Three bridges. (1) **The n-gram Markov assumption = approximating unbounded context with a finite window, the same shape as the context-window / chunking budget.** n-gram says "a word really depends on all previous words, but I can only afford the previous n−1" — the same trade-off as "a passage really depends on the whole document, but I can only fit a few chunks into context." Going from n=2 to n=3 explodes the parameters and sparsifies the data, mirroring "too big a context dilutes signal and blows up cost." Today's LLMs just stretch the window to tens of thousands of tokens and replace counts with a Transformer, but "finite window approximating unbounded context" is unchanged. (2) **Smoothing = 'unseen ≠ probability zero' = the fallback RAG needs for unseen queries.** MLE gives an unseen combination probability 0, and one zero eats the whole sentence — fragile. Smoothing (Laplace/backoff/interpolation) teaches you to always reserve some probability for the unseen. Back to RAG: when a user's query has no exactly-matching chunk, the system must not "answer zero" or fabricate — it needs a backoff (fall back to a more general source, or honestly say "not found"). Handling the unseen well is the line between a robust system and a fragile demo. (3) **IR's precision/recall are exactly the two numbers I compute when evaluating retrieval faithfulness.** This chapter splits "is the retrieval good?" into precision (how many retrieved are right) and recall (how many of the right ones were retrieved), and stresses there's no single "good" — it depends on the user's scenario (ex_10 assigns a measure to each of six). That's my core RAG-evaluation discipline: ask "what is this retrieval for?" first, then pick the matching metric; using the wrong one (optimizing precision for a legal search that needs high recall) is more dangerous than no evaluation. IE's recall/precision (ex_9) is the same pair. **A bridge: this chapter's choice of the statistical route over hand-written grammar is itself a methodological stance — and history proved it won.** The next chapter restores grammar parsing (CYK), the symbolic route, but what pushed NLP to today was this chapter's bet: rather than write ever-incomplete precise rules for language, admit language is data and learn probabilities from a corpus. This matches my standing position — against a big, messy world, scalable statistical methods plus rigorous evaluation usually beat pretty-but-fragile hand-written rules — provided the evaluation is honest (right precision/recall, unseen cases handled), or the statistics just hide the fragility deeper.
:::

::: src
出處 Source：AIMA 3rd ed. §22.1–22.4 與作者觀點整合。「n-gram 馬可夫假設＝context window 預算」「平滑＝RAG 未見查詢保底」「precision/recall＝檢索忠實度指標、須依情境選」「統計進路 vs 手寫文法的方法論立場」為作者原創論述，非 R&N 原文。Author's synthesis based on R&N §22.1–22.4; the Markov-as-context-budget, smoothing-as-RAG-fallback, precision/recall-as-faithfulness, and statistical-vs-symbolic bridges are the author's original framing.
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

**jsurrea AIMA Visualizations — Natural Language Processing**（MIT）用七個互動模組覆蓋 NLP（jsurrea 以 §24 標示）。前三個模組（n-gram、樸素貝氏分類、Viterbi POS 標註）正好對應本章 3rd §22.1–22.2；後四個（CYK 剖析、擴充文法、歧義、NLP 任務）屬於**下一章 Ch23 溝通用語言**的文法／語意主題，依「相近概念視覺化有助理解即可放」的政策一併嵌入，當作下一章的預習：

| jsurrea § | 模組 | 核心互動 | 對應本站章 |
|---|---|---|---|
| 24.1 | **N-gram 語言模型** | 編輯語料、建 uni/bi/tri 模型、看 MLE 機率表＋Laplace 平滑／插值對照、用鏈鎖法則算整句機率 | **本章 §22.1**（語言模型） |
| 24.1 | **樸素貝氏文本分類** | 逐步累加對數先驗＋對數似然、即時分數長條、每類前 10 個判別詞 | **本章 §22.2**（文本分類） |
| 24.1 | **POS 標註（Viterbi HMM）** | SVG Viterbi 格狀圖＋回溯指標、逐欄揭露、最佳路徑高亮 | **本章 §22.1** 延伸（序列標註，接 §22.4 IE） |
| 24.2–24.3 | **CYK 圖表剖析** | n×n 圖表逐步填（詞彙→一元→二元）、SVG 剖析樹、含「無法剖析」示範 | Ch23 預習（文法剖析） |
| 24.4 | **擴充文法一致性** | 主詞動詞一致性檢查、特徵徽章、6×9 一致性矩陣 | Ch23 預習（擴充文法） |
| 24.5 | **自然語言歧義** | 七個標註歧義例（詞彙／句法／語意／語用／指涉）、型別甜甜圈圖、PP 附著樹切換 | Ch23 預習（歧義） |
| 24.6 | **NLP 任務總覽** | 把各 NLP 任務與方法對照排列 | 全景地圖 |

::: en
The jsurrea NLP module (MIT, labeled §24) covers NLP with seven panels. The first three (N-gram, Naive Bayes classification, Viterbi POS tagging) map onto this chapter's 3rd §22.1–22.2; the last four (CYK parsing, augmented grammar, ambiguity, NLP tasks) belong to the next chapter (Ch23, Natural Language for Communication) and are embedded as a preview, following the "related-concept visualization is fine if it aids understanding" policy. **N-gram Language Model** (edit a corpus, build uni/bi/tri models, see the MLE probability table with Laplace smoothing/interpolation, compute a sentence probability by the chain rule), **Naive Bayes Text Classification** (step-by-step log-prior + log-likelihood accumulation, live score bars, top-10 discriminative words per class), **POS Tagging (Viterbi HMM)** (an SVG Viterbi trellis with backpointers, column-by-column reveal, best-path highlighting — sequence labeling, leading into §22.4 IE), **CYK Chart Parser**, **Augmented Grammar Agreement**, **Ambiguity**, and **NLP Tasks Overview** (the last four preview Ch23).
:::

::: src
出處 Source：jsurrea, *AIMA Visualizations*, Natural Language Processing，開源 MIT，`github.com/jsurrea/aima-visualizations`（chapter-24-nlp），作者觀點重述。前三模組對應 AIMA 3rd ed. 第 22 章；後四模組屬 3rd 第 23 章主題，作為預習嵌入。Open-source MIT; author's paraphrase. First three panels correspond to R&N 3rd-ed Ch22; the remaining four belong to 3rd-ed Ch23 and are embedded as a preview.
:::

## 互動視覺化（內嵌） · Live Interactive

**動畫互動**——下面直接嵌入自然語言處理互動頁，可當場操作（§22.1–22.2＋Ch23 預習）；右上角「中」鈕可切換中英：

<figure class="lesson-hero" style="margin-top:14px">
<iframe src="/acrobuster-lessons/aima-viz/chapter-24/" title="AIMA 自然語言處理 互動視覺化 (jsurrea, MIT)" loading="lazy" style="width:100%;height:820px;border:3px solid #182046;border-radius:14px;background:#0A0A0F" allowfullscreen></iframe>
<figcaption>↑ 現場操作：編輯語料建 n-gram 模型看平滑效果、逐步跑樸素貝氏分類、看 Viterbi POS 標註格狀圖，以及 CYK 剖析／擴充文法／歧義（Ch23 預習）。載不出就<a href="/acrobuster-lessons/aima-viz/chapter-24/" target="_blank" rel="noopener">另開新視窗</a>（<a href="/acrobuster-lessons/aima-viz/chapter-24-zh/" target="_blank" rel="noopener">中文版</a>）。此動畫由 <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a>（MIT）建置後內嵌於本站，中文介面為本站 runtime overlay、非本站作者原創演算法。<span class="en">Interact live: edit a corpus to build n-gram models and see smoothing, step through Naive Bayes classification, watch the Viterbi POS trellis, and explore CYK parsing / augmented grammar / ambiguity (a Ch23 preview). If it doesn't load, <a href="/acrobuster-lessons/aima-viz/chapter-24/" target="_blank" rel="noopener">open in a new tab</a> (<a href="/acrobuster-lessons/aima-viz/chapter-24-zh/" target="_blank" rel="noopener">Chinese</a>). Built from <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a> (MIT), self-hosted; the Chinese UI is a runtime overlay. Not this author's original algorithm work.</span></figcaption>
</figure>

## 練習題與解答 · Exercises & Answers

題目取自開源題庫 **aimacode/aima-exercises（MIT）** Ch22。以下三題：**ex_2、ex_3 有作者官方解答（authorsanswer），依官方版本重述**；**ex_10 僅有社群解答（communityanswer），明確標示並重述。**

**練習 22.2（官方解）— 寫一個「無空格斷詞」程式：給一串像 URL 的 `thelongestlistof…`，切回 `["the","longest","list",…]`。可用 unigram／bigram 詞模型＋類似 Viterbi 的動態規劃。**

> 官方解：用 unigram 語言模型時，把字串 \(s_{1:N}\) 切成 \(k\) 個非空詞 \(w_1\dots w_k\) 的機率是 \(\prod_{i=1}^{k}P_{lm}(w_i)\)。要找**最可能的切法**可用動態規劃：令 \(p(i)\) 為 \(s_{i:N}\) 任何切法的最大機率，則 \(p(N{+}1)=1\)，且
> \[p(i)=\max_{j=i,\dots,N}P_{lm}(s_{i:j})\,p(j{+}1)\]
> 理由：任何對 \(s_{i:N}\) 的切法，都是「開頭一個詞 \(s_{i:j}\)」＋「對剩下 \(s_{j+1:N}\) 的切法」；因為是 **unigram**，後半的最優切法**不依賴前半**（最優子結構成立）。官方 Python（反向填表，`prob_word` 查詞機率）：
> ```python
> def segment(text):
>     length = len(text)
>     max_prob = [0]*(length+1); max_prob[length] = 1
>     split_idx = [-1]*(length+1)
>     for start in range(length, -1, -1):
>         for split in range(start+1, length+1):
>             p = max_prob[split] * prob_word(text[start:split])
>             if p > max_prob[start]:
>                 max_prob[start] = p; split_idx[start] = split
>     i, words = 0, []
>     while i < length:
>         words.append(text[i:split_idx[i]]); i = split_idx[i]
>     return words
> ```
> **一個關鍵難題：未見詞（unknown word）。** 不能因為某字串沒在語料出現就給機率 0——那樣整句就掛了。但也不能用簡單 Laplace，否則「整個輸入當成一個詞」會跟所有未見詞拿到一樣的機率。官方建議：**讓未見詞的機率隨其長度遞減**（例如對語料的詞長擬合指數分布），長字串當單一未見詞的機率要很低。教學點：**這題就是 §22.1 的 n-gram ＋動態規劃的縮影**——unigram 保證最優子結構讓 DP 成立，而「未見詞怎麼給機率」正是平滑問題的具體化；若改用 bigram，狀態要多記「上一個詞」，就變成和 HMM 的 Viterbi 完全一樣的 (位置, 上一詞) 表。

**練習 22.3（官方解）— 驗證 Zipf 定律：取 ≥20,000 詞語料，數詞頻、降序排名，驗證第 I 名頻率 \(f_I\approx\alpha/I\)；定義誤差量度、找最佳 α、畫 log–log 圖。**

> 官方解：用一份 Wikipedia 擷取、去掉只出現一次的詞後 **123,612 詞**的語料，以兩種量度選 α：
> 1. **最小平方**：\(\sum_{I=1}^N(\log(\alpha/I)-\log f_I)^2\) → \(\alpha=0.0162\)
> 2. **加權最小平方**：\(\sum_{I=1}^N(1/I)(\log(\alpha/I)-\log f_I)^2\) → \(\alpha=0.0600\)
>
> （\(f_I\) 為相對頻率、取自然對數。）純最小平方會被「大量不服從定律的大 I 值」拉歪（為了遷就長尾而扭曲直線）；**加權最小平方給大 I 較低權重**來修正，擬合中段更好。教學點：**Zipf 是 §22.1 反覆出現的經驗律——少數詞超高頻、長尾極重**，這解釋了為何語言模型**必然面對資料稀疏**（大部分詞你幾乎沒看過幾次）、為何平滑是必需而非選配。log–log 圖上 \(\alpha/I\) 是一條斜率 −1 的直線，資料在中段貼線、兩端偏離。

**練習 22.10（社群解）— 評估一個「回傳排序答案清單」的 IR 系統，其品質量度取決於使用者模型。為以下六種情境各提出一個數值量度。**

> ⚠️ 本題**無作者官方解**，以下依**社群解答（communityanswer）**重述。令 \(rel(i)\in\{0,1\}\) 表第 \(i\) 篇是否相關、\(R\)＝文件庫中相關文件總數（跨測試查詢取平均）：
> 1. **看前 20 篇、要資訊越多越好** → **Precision@20**：\(\frac{1}{20}\sum_{i=1}^{20}rel(i)\)（前 20 的相關數）。
> 2. **只要一篇、往下找到第一篇相關就停** → 第一篇相關的**排名 \(r\)**；跨查詢用**倒數排名 \(1/r\)**（平均即 **MRR 平均倒數排名**）。
> 3. **窄查詢、要確保把所有相關都找齊**（如律師找所有判例） → 整份清單的**召回率** \(\frac{\text{找到的相關}}{R}\)（precision 次要，因為她全看）。
> 4. **只要一篇、助理一小時看 100 篇、不論早晚都收一小時費** → **Success@100**：前 100 篇至少一篇相關記 1，否則 0（排名無關，因為一小時全額收費）。
> 5. **全看；看一篇成本 `$A`、找到相關值 `$B`、每漏一篇相關罰 `$C`** → 淨值 \(V=B\,k-A\,n-C\,(R-k)\)（\(n\)＝清單長度、\(k\)＝其中相關數；順序無關，因為全看）。
> 6. **要盡量多相關文件、但需要持續鼓勵；前面大多好才繼續，否則停** → 建模停止規則：設 \(m\)＝精確率首度跌破門檻 \(\tau\) 的排名，量度＝到 \(m\) 為止收集到的相關數 \(\sum_{i=1}^{m}rel(i)\)；平滑版＝**排名偏置精確率 rank-biased precision** \((1-p)\sum_i rel(i)\,p^{i-1}\)，讓靠前的相關文件權重大得多。
>
> 教學點：**六種情境 → 六個完全不同的量度，正是〈為什麼重要〉第三條橋的最強證據——「檢索好不好」沒有單一答案，要先問「使用者想幹嘛」再選指標。** 情境 1 只看前段（precision@k）、情境 3 要全找齊（recall）、情境 2/4 看「第一篇相關在哪／前 100 有沒有」、情境 5 直接把成本效益寫成金額、情境 6 把人會「前面不好就放棄」的行為寫進量度。這就是我做 RAG 評測時「先定目的、再選指標」紀律的教科書原型。

::: en
Questions from the open-source **aimacode/aima-exercises (MIT)** Ch22. **ex_2 and ex_3 have official author solutions (authorsanswer), restated from the official versions; ex_10 has only a community solution (communityanswer), clearly marked and restated.** **22.2 (official) — word segmentation without spaces:** with a unigram model the probability of segmenting \(s_{1:N}\) into words is \(\prod P_{lm}(w_i)\); find the most probable segmentation by DP with \(p(i)=\max_{j}P_{lm}(s_{i:j})p(j{+}1)\), \(p(N{+}1)=1\) — any segmentation of \(s_{i:N}\) is a first word \(s_{i:j}\) plus a segmentation of the rest, and because the model is unigram the rest's optimum is independent (optimal substructure). The key difficulty is unknown words: don't give them probability 0 (kills the sentence) nor plain Laplace (then the whole input as one word ties with all unknowns) — make the unknown-word probability decrease with length (e.g. fit an exponential to corpus word lengths). A bigram model adds "last word" to the state, becoming exactly the HMM Viterbi (position, last-word) table. **22.3 (official) — verify Zipf's law:** on a 123,612-word Wikipedia corpus (singletons removed), fitting \(\alpha\) by least squares gives \(\alpha=0.0162\), by weighted least squares (lower weight on large \(I\), correcting the heavy tail's distortion) gives \(\alpha=0.0600\) (\(f_I\) relative frequencies, natural logs); on a log–log plot \(\alpha/I\) is a slope-−1 line, data hugging it in the middle and departing at both ends. Zipf explains why language models inevitably face data sparsity and why smoothing is mandatory. **22.10 (community) — IR quality measures for six user models:** with \(rel(i)\in\{0,1\}\) and \(R\) the total relevant: (1) Precision@20; (2) rank \(r\) of the first relevant, averaged as MRR \(1/r\); (3) recall of the whole list \(\#\text{rel retrieved}/R\); (4) Success@100 (1 if any of the first 100 is relevant); (5) net value \(V=Bk-An-C(R-k)\); (6) model the stopping rule — relevant collected up to the rank where precision first drops below \(\tau\), or the smooth rank-biased precision \((1-p)\sum_i rel(i)p^{i-1}\). Six scenarios → six different measures: the textbook proof that "good retrieval" has no single answer — ask what the user wants first, then pick the metric (my RAG-evaluation discipline).
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）Ch22 ex_2 / ex_3 / ex_10。ex_2、ex_3 附官方作者解（`answers/authorsanswer.md`），依官方解重述並加教學註解；ex_10 **無官方解**，依社群解（`answers/communityanswer.md`）重述，已明確標示。Questions © aima-exercises (MIT); ex_2 & ex_3 restated from official authorsanswer, ex_10 from community answer (no official answer exists), both clearly attributed, with teaching notes.
:::

## 一句話帶走 · Takeaway

自然語言處理（3rd Ch22）走「統計進路」：不先替語言寫精確文法，而是先從大語料數出規律、用機率模型把語言當資料處理。四根柱子：**語言模型**（n-gram＋馬可夫假設，難題＝資料稀疏→平滑 Laplace／退避／插值，評估用困惑度，經驗律是 Zipf `f≈α/I`）、**文本分類**（樸素貝氏＋n-gram 特徵，判垃圾郵件／作者）、**資訊檢索**（TF-IDF／BM25 打分＋PageRank 排序＋精確率／召回率評估，而「好」取決於使用者情境）、**資訊抽取**（正則樣板→HMM／CRF，把文字抽成結構化欄位）。最該帶走的三條橋：**n-gram 馬可夫假設＝有限窗口近似無限脈絡**（＝context／chunk 預算）、**平滑＝「沒見過不等於機率零」**（＝RAG 未見查詢的保底）、**精確率／召回率＝檢索忠實度指標、須依目的選**（ex_10 六情境六量度）。**這一章就是現代 LLM 與 RAG 的統計祖先。**

::: en
NLP (3rd-ed Ch22) takes the *statistical* route: don't first write a precise grammar — count regularities from a corpus and model language as data. Four pillars: *language models* (n-gram + Markov assumption; difficulty = data sparsity → smoothing by Laplace/backoff/interpolation; evaluation by perplexity; Zipf's empirical law `f≈α/I`), *text classification* (naive Bayes + n-gram features, for spam/authorship), *information retrieval* (TF-IDF/BM25 scoring + PageRank ranking + precision/recall, where "good" depends on the user's scenario), and *information extraction* (regex templates → HMM/CRF, turning text into structured fields). Three bridges to keep: *the n-gram Markov assumption = approximating unbounded context with a finite window* (= the context/chunk budget), *smoothing = 'unseen ≠ probability zero'* (= the fallback RAG needs for unseen queries), and *precision/recall = retrieval-faithfulness metrics you must pick by purpose* (ex_10's six scenarios, six measures). This chapter is the statistical ancestor of modern LLMs and RAG.
:::
