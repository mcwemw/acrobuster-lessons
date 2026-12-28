---
id: "145"
slug: dm-bert-llm
tag: 資料探勘
title: "資料探勘・BERT 與 LLM——同一塊積木，換個自監督目標，就長成『理解型』與『生成型』兩個家族"
title_en: "Data Mining · BERT and LLMs — The Same Block, a Different Self-Supervised Objective, Grows Into Two Families: Understanders and Generators"
title_short: 資料探勘・BERT與LLM
summary: 我的統整觀點：BERT 和 GPT／LLM 常被講成兩種不同的模型，但它們底下是**同一塊 [[dm-transformer]] 積木**堆出來的。真正把它們分成兩個家族的，不是架構，而是兩個你自己挑的設計：**注意力遮罩**和**自監督訓練目標**。BERT 用「雙向遮罩＋克漏字」——每個字能同時看左右兩邊的脈絡，去猜被挖空的字，所以它擅長**理解**（分類、檢索、問答標註）。GPT／LLM 用「因果遮罩＋接龍」——每個字只能看左邊、去猜下一個字，所以它天生會**生成**（一個字一個字往下寫）。關鍵在於：差別可以濃縮成一張注意力遮罩矩陣——雙向是全開的方陣，因果是下三角。這張可手算的矩陣就解釋了為什麼一個偏理解、一個能生成。我還會點出一件和我研究直接相關的事：**接龍目標訓練模型產生「像」的下一個字，不是「真」的下一個字**——這正是 LLM 會自信地胡說（幻覺）的根，也是可信 AI／忠實度要補的洞。
summary_en: "My unifying view: BERT and GPT/LLMs are often told as two different models, but underneath they're stacked from the same [[dm-transformer]] block. What splits them into two families isn't the architecture but two designs you choose: the attention mask and the self-supervised objective. BERT uses a bidirectional mask + fill-in-the-blank (masked LM) — each token sees context on both sides to guess a blanked-out word, so it excels at understanding (classification, retrieval, QA labeling). GPT/LLMs use a causal mask + next-token prediction — each token sees only the left and guesses the next word, so it naturally generates (writing one token at a time). The key: the whole difference condenses into one attention-mask matrix — bidirectional is a full square, causal is lower-triangular. That hand-computable matrix explains why one leans toward understanding and the other can generate. And one point tied directly to my research: the next-token objective trains the model to produce a plausible next word, not a true one — the very root of LLMs confidently making things up (hallucination), the gap trustworthy AI / faithfulness must fill."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 680 330" width="100%" role="img" aria-label="同一塊 Transformer 積木,換遮罩與訓練目標分成兩家族。左:BERT 雙向遮罩+克漏字(猜被挖空的字)=理解。右:GPT/LLM 因果遮罩+接龍(猜下一個字)=生成。中間同一塊積木。差別不在架構,在你叫它學什麼自監督任務。">
<rect x="0" y="0" width="680" height="330" rx="16" fill="#0F1535"/>
<text x="340" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">同一塊積木，換個目標 → 兩個家族</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- shared block center -->
<rect x="270" y="60" width="140" height="56" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="340" y="84" text-anchor="middle" fill="#F2C14E" font-size="12" font-weight="700">同一塊</text>
<text x="340" y="104" text-anchor="middle" fill="#F2C14E" font-size="11">Transformer 積木</text>
<!-- BERT left -->
<rect x="30" y="150" width="290" height="150" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="175" y="176" text-anchor="middle" fill="#1E88E5" font-size="14" font-weight="700">BERT：理解型</text>
<text x="50" y="204" fill="#F5F7FC" font-size="11">遮罩：雙向（每字看左右兩邊）</text>
<text x="50" y="228" fill="#F5F7FC" font-size="11">目標：克漏字（猜被挖空的字）</text>
<text x="50" y="252" fill="#C8D0E8" font-size="11">「蝦 吃 [？] 草」→ 猜「海」</text>
<text x="50" y="280" fill="#1E88E5" font-size="11" font-weight="700">擅長：分類·檢索·問答標註</text>
<!-- GPT right -->
<rect x="360" y="150" width="290" height="150" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="505" y="176" text-anchor="middle" fill="#34C759" font-size="14" font-weight="700">GPT／LLM：生成型</text>
<text x="380" y="204" fill="#F5F7FC" font-size="11">遮罩：因果（每字只看左邊）</text>
<text x="380" y="228" fill="#F5F7FC" font-size="11">目標：接龍（猜下一個字）</text>
<text x="380" y="252" fill="#C8D0E8" font-size="11">「蝦 吃 海 __」→ 接「草」</text>
<text x="380" y="280" fill="#34C759" font-size="11" font-weight="700">擅長：寫作·對話·一步步生成</text>
<g stroke="#8892b0" stroke-width="2.5" fill="none"><path d="M300 116 L230 148" marker-end="url(#b1)"/><path d="M380 116 L450 148" marker-end="url(#b1)"/></g>
<defs><marker id="b1" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#8892b0"/></marker></defs>
<text x="340" y="138" text-anchor="middle" fill="#8892b0" font-size="10">差別不在架構，在遮罩＋訓練目標</text>
</g>
</svg>
<figcaption>BERT 和 GPT／LLM 底下是<strong>同一塊 [[dm-transformer]] 積木</strong>堆出來的，分成兩個家族靠的是兩個你挑的設計：<strong>注意力遮罩</strong>和<strong>自監督目標</strong>。<strong>BERT</strong>＝雙向遮罩＋克漏字（每個字能看左右、去猜被挖空的字）→ 擅長<strong>理解</strong>；<strong>GPT／LLM</strong>＝因果遮罩＋接龍（每個字只能看左邊、去猜下一個字）→ 天生會<strong>生成</strong>。同一塊引擎，只因「你叫它玩克漏字還是接龍」就長成兩種性格。<span class="en">BERT and GPT/LLMs are stacked from the same [[dm-transformer]] block; they split into two families by two designs you choose: the attention mask and the self-supervised objective. BERT = bidirectional mask + fill-in-the-blank (each token sees both sides to guess a blanked word) → good at understanding; GPT/LLM = causal mask + next-token (each token sees only the left to guess the next word) → naturally generates. Same engine, two personalities, purely from "whether you have it play fill-in-the-blank or word-chain".</span></figcaption>
</figure>

**BERT 與 LLM 在做什麼（一行定義）**：兩者都是「拿海量文字、用自監督任務預訓練出來的 [[dm-transformer]] 堆疊」；差別只在遮罩與任務。整理成一張對照——

| | BERT（理解型） | GPT／LLM（生成型） |
|---|---|---|
| 注意力遮罩 | 雙向（每字看全句左右） | 因果（每字只看自己與左邊） |
| 自監督目標 | 克漏字（Masked LM：挖空再猜） | 接龍（Next-token：猜下一個字） |
| 天生擅長 | 理解：分類、檢索、標註、問答抽取 | 生成：寫作、對話、翻譯、程式 |
| 怎麼用 | 當編碼器，接一個小頭做下游任務 | 直接 prompt，一個字一個字往下生 |

> 我的統整：BERT 與 LLM 常被擺成「舊的 vs 新的」或「兩條技術路線」，好像要選邊站。但我想強調它們其實是**同一塊積木的兩種『玩法』**——架構幾乎一樣，真正分家的是兩個設計決定：讓每個字能看多遠（遮罩），以及叫它學什麼自己就能出題的任務（自監督目標）。這一點之所以重要，是因為它把「這些模型為什麼有不同性格」從神祕變成可設計：你想要一個會『讀懂並分類』的，就用雙向＋克漏字；想要一個會『往下寫』的，就用因果＋接龍。這也延續了我這一整條線的脊椎——前面每一張都在講「模型給材料、關鍵旋鈕在你手上」：回歸的損失、梯度下降的學習率、邏輯迴歸的門檻、而這裡是**遮罩與訓練目標**。最後一個我必須點名的設計後果：接龍目標讓 LLM 學的是「怎樣接出一個**像樣**的下一個字」，而不是「怎樣只講**真**的」——這正是它會流暢又自信地胡說（幻覺）的結構性原因，也是我（可信 AI／忠實度）整條研究線的起點。

::: en
**What BERT and LLMs do (one line):** both are "a [[dm-transformer]] stack pretrained on massive text with a self-supervised task"; they differ only in mask and task. BERT (understander): bidirectional mask (each token sees the whole sentence both ways), masked-LM objective (blank out and guess), good at understanding (classification, retrieval, labeling, QA extraction), used as an encoder with a small head for downstream tasks. GPT/LLM (generator): causal mask (each token sees only itself and the left), next-token objective (guess the next word), good at generation (writing, dialogue, translation, code), used by prompting and generating token by token. My unifying point: BERT and LLMs are posed as "old vs new" or two rival tech paths, as if you must pick a side. I stress they are two *ways to play* the same block — nearly identical architecture, split by two design decisions: how far each token may see (the mask) and what self-made task you have it learn (the self-supervised objective). This matters because it turns "why do these models have different personalities" from mystery into design: want a read-and-classify model? bidirectional + masked LM; want a keep-writing model? causal + next-token. It continues my whole spine — every earlier card said "the model gives the material, the key knob is in your hands": regression's loss, gradient descent's learning rate, logistic regression's threshold, and here the mask and objective. One design consequence I must name: the next-token objective trains an LLM to produce a *plausible* next word, not only a *true* one — the structural reason it fluently and confidently makes things up (hallucination), and the starting point of my whole trustworthy-AI / faithfulness line.
:::

::: src
出處 Source：顏安孜，NYCU《資料探勘》預訓練語言模型（BERT／GPT／LLM）單元（課程影片／講義，作為學習引據）。BERT 與 Masked LM 見 Devlin et al., *BERT* (NAACL 2019)；GPT 與 next-token 預訓練見 Radford et al., *GPT/GPT-2* (2018/2019)、Brown et al., *GPT-3* (2020)；因果／雙向注意力遮罩見 Vaswani et al. (2017)。「同一塊積木、遮罩＋目標分家、接龍目標是幻覺根源」為作者的論述軸與統整，呼應站內 [[attention-not-faithfulness]] 的立場。Course material cited as reference only; the framing is the author's.
:::

---

## 為什麼重要 · Why it matters

**實際演練——差別濃縮成一張注意力遮罩矩陣（可手算）**。拿同一句四個字「蝦 · 吃 · 海 · 草」，看每個字「可以看到哪些字」。遮罩裡 1＝看得到、0＝被擋住：

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 360" width="100%" role="img" aria-label="兩種注意力遮罩。左BERT雙向:4×4全是1,每字看全部4個字=理解。右GPT因果:下三角,第i個字只看前i個(不能偷看右邊未來),平均看2.5個字=能左到右生成。同一句蝦吃海草,遮罩決定理解vs生成。三劍客:IKARI設遮罩與自監督任務、5A10選訓練目標決定家族、Manten跑遮罩後自注意力。">
<rect x="0" y="0" width="700" height="360" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">同一句話，兩張遮罩：全開 vs 下三角</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="11">
<!-- BERT bidirectional -->
<text x="175" y="58" text-anchor="middle" fill="#1E88E5" font-size="13" font-weight="700">BERT 雙向：全開（看全部）</text>
<g font-size="10" fill="#C8D0E8" text-anchor="middle">
<text x="95" y="86">蝦</text><text x="135" y="86">吃</text><text x="175" y="86">海</text><text x="215" y="86">草</text>
<text x="60" y="118">蝦</text><text x="60" y="150">吃</text><text x="60" y="182">海</text><text x="60" y="214">草</text>
</g>
<g>
<!-- all 1s, green -->
<g fill="#1E88E5" opacity="0.85">
<rect x="80" y="104" width="30" height="24"/><rect x="120" y="104" width="30" height="24"/><rect x="160" y="104" width="30" height="24"/><rect x="200" y="104" width="30" height="24"/>
<rect x="80" y="136" width="30" height="24"/><rect x="120" y="136" width="30" height="24"/><rect x="160" y="136" width="30" height="24"/><rect x="200" y="136" width="30" height="24"/>
<rect x="80" y="168" width="30" height="24"/><rect x="120" y="168" width="30" height="24"/><rect x="160" y="168" width="30" height="24"/><rect x="200" y="168" width="30" height="24"/>
<rect x="80" y="200" width="30" height="24"/><rect x="120" y="200" width="30" height="24"/><rect x="160" y="200" width="30" height="24"/><rect x="200" y="200" width="30" height="24"/>
</g>
<g fill="#F5F7FC" font-size="10" text-anchor="middle">
<text x="95" y="121">1</text><text x="135" y="121">1</text><text x="175" y="121">1</text><text x="215" y="121">1</text>
<text x="95" y="153">1</text><text x="135" y="153">1</text><text x="175" y="153">1</text><text x="215" y="153">1</text>
<text x="95" y="185">1</text><text x="135" y="185">1</text><text x="175" y="185">1</text><text x="215" y="185">1</text>
<text x="95" y="217">1</text><text x="135" y="217">1</text><text x="175" y="217">1</text><text x="215" y="217">1</text>
</g>
</g>
<text x="175" y="246" text-anchor="middle" fill="#1E88E5" font-size="11" font-weight="700">每字看 4 個 → 克漏字可偷看右邊 → 理解</text>
<!-- GPT causal -->
<text x="520" y="58" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">GPT 因果：下三角（只看左邊）</text>
<g font-size="10" fill="#C8D0E8" text-anchor="middle">
<text x="440" y="86">蝦</text><text x="480" y="86">吃</text><text x="520" y="86">海</text><text x="560" y="86">草</text>
<text x="405" y="118">蝦</text><text x="405" y="150">吃</text><text x="405" y="182">海</text><text x="405" y="214">草</text>
</g>
<g>
<!-- lower triangular green 1s, upper red 0s -->
<g fill="#34C759" opacity="0.85">
<rect x="425" y="104" width="30" height="24"/>
<rect x="425" y="136" width="30" height="24"/><rect x="465" y="136" width="30" height="24"/>
<rect x="425" y="168" width="30" height="24"/><rect x="465" y="168" width="30" height="24"/><rect x="505" y="168" width="30" height="24"/>
<rect x="425" y="200" width="30" height="24"/><rect x="465" y="200" width="30" height="24"/><rect x="505" y="200" width="30" height="24"/><rect x="545" y="200" width="30" height="24"/>
</g>
<g fill="#6B2420" opacity="0.6">
<rect x="465" y="104" width="30" height="24"/><rect x="505" y="104" width="30" height="24"/><rect x="545" y="104" width="30" height="24"/>
<rect x="505" y="136" width="30" height="24"/><rect x="545" y="136" width="30" height="24"/>
<rect x="545" y="168" width="30" height="24"/>
</g>
<g font-size="10" text-anchor="middle">
<text x="440" y="121" fill="#F5F7FC">1</text><text x="480" y="121" fill="#E74238">0</text><text x="520" y="121" fill="#E74238">0</text><text x="560" y="121" fill="#E74238">0</text>
<text x="440" y="153" fill="#F5F7FC">1</text><text x="480" y="153" fill="#F5F7FC">1</text><text x="520" y="153" fill="#E74238">0</text><text x="560" y="153" fill="#E74238">0</text>
<text x="440" y="185" fill="#F5F7FC">1</text><text x="480" y="185" fill="#F5F7FC">1</text><text x="520" y="185" fill="#F5F7FC">1</text><text x="560" y="185" fill="#E74238">0</text>
<text x="440" y="217" fill="#F5F7FC">1</text><text x="480" y="217" fill="#F5F7FC">1</text><text x="520" y="217" fill="#F5F7FC">1</text><text x="560" y="217" fill="#F5F7FC">1</text>
</g>
</g>
<text x="520" y="246" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">不能偷看右邊未來 → 能左到右生成</text>
</g>
<image href="../assets/acro-ikari.png" x="30" y="268" width="44" height="52"/>
<text x="30" y="336" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">IKARI：設遮罩 · 自監督任務</text>
<image href="../assets/acro-5a10.png" x="170" y="268" width="48" height="52"/>
<text x="170" y="336" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">5A10：選目標（理解 or 生成）</text>
<image href="../assets/acro-manten.png" x="330" y="268" width="50" height="52"/>
<text x="330" y="336" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">Manten：跑遮罩後的自注意力</text>
</svg>
<figcaption>↑ 同一句「蝦吃海草」，差別全在遮罩。<strong>BERT 雙向</strong>（左）：4×4 全是 1，每個字都能看到全部 4 個字——所以克漏字時「海」被挖空，模型能同時用左邊「蝦吃」和右邊「草」兩側線索去猜，**偷看右邊是合法的**，這讓它特別會理解整句。<strong>GPT 因果</strong>（右）：下三角，第 i 個字只能看前 i 個（第 1 字看 1 個、第 4 字看 4 個，平均 2.5 個），**右上角全是 0＝不准偷看未來**——因為生成時未來的字還沒生出來，它只能靠左邊接下一個字。這張可手算的遮罩矩陣就是 BERT 偏理解、GPT 能生成的全部祕密：**同一塊積木，遮罩一換，性格就換**。<span class="en">Same sentence, the whole difference is the mask. BERT bidirectional (left): a 4×4 of all 1s — every token sees all four, so when "sea" is masked the model uses both the left ("crayfish eats") and the right ("grass") to guess; peeking right is legal, which makes it great at understanding whole sentences. GPT causal (right): lower-triangular — token i sees only the first i (token 1 sees 1, token 4 sees 4, averaging 2.5), and the upper-right zeros mean no peeking at the future — because in generation the future isn't written yet, it must chain the next token from the left alone. This hand-computable mask matrix is the entire secret of BERT leaning to understanding and GPT to generation: same block, swap the mask, swap the personality.</span></figcaption>
</figure>

> **這張遮罩矩陣能教你三件事**：①**架構不是分野，遮罩與目標才是**——BERT 和 GPT 用幾乎一樣的 [[dm-transformer]]，差別就在那張矩陣是「全開」還是「下三角」，以及你讓它玩克漏字還是接龍。看懂這點，就不會把它們當成兩種神祕物種。②**為什麼生成一定是因果遮罩**——生成是一個字一個字往下寫，寫第 4 個字時第 5 個字還不存在，若讓它偷看右邊就是作弊、而且上線時根本沒有右邊可看；下三角遮罩強迫它只用過去，訓練與使用才一致。③**接龍目標是 LLM 幻覺的結構性根源**——它被訓練成「給出一個在統計上最像樣的下一個字」，而「像樣」不等於「真實」：當真實答案很罕見、而一個聽起來順的錯答案很常見，模型會選順的那個，還講得很有自信。這不是 bug，是訓練目標的直接後果——也正是我（可信 AI／忠實度）整條研究線要處理的：**流暢 ≠ 正確，會接話 ≠ 說真話**，呼應站內 [[attention-not-faithfulness]]。回歸選損失、梯度下降賭步長、邏輯迴歸畫門檻、Transformer 撐規模，而 BERT／LLM 告訴你：**模型的性格，是你用遮罩和訓練目標設計出來的；它的誠實與否，得另外花力氣去驗。**

::: en
**Three lessons from this mask matrix:** (1) architecture isn't the divide — the mask and objective are; BERT and GPT use nearly the same [[dm-transformer]], differing only in whether the matrix is "all open" or "lower-triangular", and whether you have it play fill-in-the-blank or word-chain. See this and they stop being two mysterious species. (2) Why generation must be causal — generation writes one token at a time, and when writing token 4 token 5 doesn't exist yet; letting it peek right would be cheating and in deployment there's no right to peek; the lower-triangular mask forces it to use only the past, so training and use match. (3) The next-token objective is the structural root of LLM hallucination — it's trained to give the statistically most plausible next word, and plausible ≠ true: when the true answer is rare and a smooth-sounding wrong one is common, the model picks the smooth one, confidently. That's not a bug but a direct consequence of the objective — exactly what my trustworthy-AI / faithfulness line addresses: fluent ≠ correct, able-to-continue ≠ telling-the-truth, echoing [[attention-not-faithfulness]]. Regression picks the loss, gradient descent bets the step, logistic regression draws the threshold, the Transformer carries scale — and BERT/LLM tell you: a model's personality is something you design with the mask and the objective; whether it's honest takes separate effort to verify.
:::

::: src
出處 Source：worked example（「蝦吃海草」四字的雙向全 1 遮罩與因果下三角遮罩、因果平均可見字數 (1+2+3+4)/4=2.5）為作者自建，可逐格驗算。BERT／Masked LM 見 Devlin et al. (2019)；GPT／next-token 見 Radford et al.、Brown et al. (2020)；因果遮罩見 Vaswani et al. (2017)。「遮罩＋目標分家、接龍＝幻覺根源」為作者的論述軸與統整。Mask matrices are author-constructed and verifiable cell by cell.
:::

---

## 一句話帶走 · One line to take away

**BERT 和 LLM 底下是同一塊 [[dm-transformer]] 積木，分成『理解型』和『生成型』靠的是兩個你挑的設計——注意力遮罩（雙向全開 vs 因果下三角）和自監督目標（克漏字 vs 接龍）；而接龍目標讓 LLM 學的是「接出像樣的下一個字」不是「只講真的」，這就是它會自信胡說的結構性根源，也是流暢≠正確、要另外驗證忠實度的理由。**

::: en
**BERT and LLMs are the same [[dm-transformer]] block underneath; they split into understanders and generators by two designs you choose — the attention mask (bidirectional-open vs causal lower-triangular) and the self-supervised objective (fill-in-the-blank vs next-token); and because the next-token objective trains an LLM to produce a plausible next word rather than only a true one, that's the structural root of its confident hallucination — the reason fluent ≠ correct and faithfulness must be verified separately.**
:::
