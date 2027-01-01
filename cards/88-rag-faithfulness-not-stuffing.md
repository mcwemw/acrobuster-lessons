---
id: "88"
slug: rag-faithfulness-not-stuffing
tag: RAG
title: 讓 AI 看懂你的世界 ≠ 把資料塞進去——RAG 的難點不是找到，是忠實
title_en: Letting AI See Your World ≠ Stuffing In Data — RAG's Hard Part Isn't Retrieval, It's Faithfulness
title_short: 檢索到 ≠ 用對，忠實度才是門檻
summary: 我的觀點：「讓 AI 看懂你的世界」常被理解成「把資料切塊、建向量庫、檢索塞回去」。那只是第一步。真正的難點在：檢索到，不等於用對。模型拿了你的脈絡，仍可能講脈絡外的話。所以 RAG 的門檻不是找得到，是忠實——每一句話都能追回它所依據的來源。
summary_en: My view："letting AI see your world" is often read as "chunk the data, build a vector store, retrieve and stuff it back." That's only step one. The real difficulty: retrieved ≠ used correctly. Even with your context in hand, the model can still say things outside it. So RAG's threshold isn't finding, it's faithfulness — every sentence traceable to the source it rests on.
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/lesson-88-rag-faithfulness-not-stuffing.png?v=1" alt="ACROBUSTER 學習圖卡：看懂≠塞資料。RAG 四步——切塊＋Embedding（資料切塊轉成特徵向量）、檢索（向量庫找相關片段，找得到≠找得準）、忠實（拿了你的脈絡仍可能講脈絡外的話，這才是難點）、可查（每句話能追回來源，這是護城河不是裝飾）。檢索到≠用對≠可查證，忠實度才是門檻" />
<figcaption>把資料塞進去只是第一步；檢索到 ≠ 用對 ≠ 可查證——忠實度才是門檻。<span class="en">Stuffing data in is only step one; retrieved ≠ used correctly ≠ verifiable — faithfulness is the threshold.</span></figcaption>
</figure>

**我的論點**：「讓 AI 看懂你的世界」聽起來像一句願景，實作上常被簡化成「做 RAG」：把你的資料切塊、轉成 embedding、建向量庫、查到相關片段塞回 prompt。這些我都做過——但我認為這只是**第一步**，而且最容易被誤當成全部。真正的難點在後面：

      <p>
        <strong>切塊 ＋ Embedding。</strong>把文件切成小塊、轉成特徵向量。怎麼切、切多大、要不要留 metadata，已經會影響結果。<br>
        <strong>檢索。</strong>用向量相似度找相關片段。但<strong>找得到 ≠ 找得準</strong>：語意相近不代表真的回答了問題，排序前幾名也可能都離題。<br>
        <strong>忠實（難點）。</strong>就算檢索對了，模型仍可能<strong>拿著你的脈絡、卻講脈絡外的話</strong>——把它的預訓練記憶混進來、或超出證據下結論。<br>
        <strong>可查。</strong>每個主張要能追回它依據的那一段來源。這是護城河，不是裝飾。
      </p>

我的解讀：這正是我研究的核心——RAG 的瓶頸從「檢索」移到了 [[01-rag-faithfulness|忠實度（faithfulness）]]。「看懂你的世界」不是把資料倒進去就會發生；資料進了視窗只是讓它「看得到」，不保證「用對」。而且就算是很好的做法——像把知識整理成一座 [[85-research-tools|可被 LLM 讀寫的 Wiki]]（Karpathy 的 LLM Wiki 構想）——護城河仍在那條 Lint：**每條主張能不能追回原始來源**。能塞進去是基本功，能忠實地用、而且可查證，才是門檻。

::: en
**My thesis.** "Letting AI see your world" sounds like a vision; in practice it's often reduced to "do RAG" — chunk your data, embed it, build a vector store, retrieve relevant pieces, stuff them into the prompt. I've done all of that — but I think that's only **step one**, and the one most easily mistaken for the whole thing. The real difficulty comes after. **Chunk + embedding:** split documents into pieces, turn them into feature vectors; how you chunk, how big, whether to keep metadata already shifts results. **Retrieval:** find relevant pieces by vector similarity — but **found ≠ found correctly**: semantically close doesn't mean it actually answers the question, and the top-ranked can all be off-topic. **Faithfulness (the hard part):** even with the right retrieval, the model can **hold your context yet say things outside it** — mixing in its pretraining memory or concluding beyond the evidence. **Verifiable:** every claim should trace back to the exact source it rests on. That's the moat, not decoration. My reading: this is the heart of my research — RAG's bottleneck moved from "retrieval" to [[01-rag-faithfulness|faithfulness]]. "Seeing your world" doesn't happen just by pouring data in; data in the window only makes it *visible*, not *used correctly*. And even with a great approach — like curating knowledge into a [[85-research-tools|Wiki an LLM can read and write]] (Karpathy's LLM-Wiki idea) — the moat is still that one Lint: **can each claim be traced to a raw source.** Stuffing it in is the basics; using it faithfully and verifiably is the threshold.
:::

## 為什麼重要 · Why it matters

把 RAG 的重心從「檢索」移到「忠實與可查」，是因為錯誤不會在「找到」那一步被攔下：

      <p>
        <strong>① RAG 的原始動機就是「用外部知識降低亂編」。</strong>Lewis 等（2020）提出檢索增強生成，讓模型回答時能依賴檢索到的文件，而不是只靠參數裡的記憶。但「依賴」是目標，不是保證——模型仍可能偏離檢索內容。<br>
        <strong>② 所以要量「忠實度」，不只量「檢索命中」。</strong>RAG 評估框架（如 RAGAS，Es 等 2023）把答案拆成忠實度（有沒有超出檢索脈絡）、答案相關性、脈絡相關性分別量測——正因為「檢索對」和「答得忠實」是兩件事。<br>
        <strong>③ 可查證是工程護城河。</strong>能把每句話接回來源，你才有辦法擋掉脈絡外的話、也才敢讓它面對真實使用者。
      </p>

一旦接受「檢索到 ≠ 用對 ≠ 可查證」，你做 RAG 的驗收標準就不再是「有沒有找到相關段落」，而是「答案有沒有超出脈絡、每句能不能追回來源」。**讓 AI 看懂你的世界，門檻在忠實，不在塞得進去。**

::: en
Shifting RAG's weight from "retrieval" to "faithfulness and verifiability" matters because errors aren't caught at the "found it" step. **① RAG's original motive was "use external knowledge to reduce fabrication."** Lewis et al. (2020) proposed retrieval-augmented generation so a model answers by relying on retrieved documents, not just parametric memory. But "relying" is the goal, not a guarantee — the model can still drift from the retrieved content. **② So you measure "faithfulness," not just "retrieval hit."** RAG evaluation frameworks (e.g. RAGAS, Es et al. 2023) split an answer into faithfulness (does it exceed the retrieved context), answer relevance, and context relevance — precisely because "retrieved right" and "answered faithfully" are two different things. **③ Verifiability is the engineering moat.** Only when you can tie each sentence back to a source can you screen out out-of-context claims — and dare to put it in front of real users. Once you accept "retrieved ≠ used correctly ≠ verifiable," your RAG acceptance test stops being "did it find relevant passages" and becomes "does the answer exceed the context, and can every sentence be traced to a source." **Letting AI see your world: the threshold is faithfulness, not whether it fits.**
:::

::: src
出處 Source：本頁為**作者原創的觀察、論述與解讀**（「看懂 ≠ 塞資料」、RAG 第一步是切塊／嵌入／檢索但難點在忠實、檢索到 ≠ 用對 ≠ 可查證、忠實度是門檻與護城河，以及串接本站 [[01-rag-faithfulness|忠實度]]／[[85-research-tools|研究工具與 LLM Wiki]]，皆為作者觀點，呼應作者在 RAG faithfulness 的研究主張），以及這張以 ACROBUSTER 統一風格圖像 Agent 產生的學習圖卡（作者原創）。**引據（課程）**：蔡炎龍「生成式 AI」課 第 07 章〈讓 AI 看懂你的世界〉（向量資料庫、文字塊與 metadata、打造自己的 RAG / Wikipedia、Karpathy 的 LLM Wiki 與 CAG），作為被解讀的材料。**學術引據**：Lewis et al., "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks," *NeurIPS 2020*, arXiv:2005.11401, doi:10.48550/arXiv.2005.11401；Es et al., "RAGAS: Automated Evaluation of Retrieval Augmented Generation," 2023, arXiv:2309.15217, doi:10.48550/arXiv.2309.15217（DOI 經 OpenAlex 查核）。
:::

## 一句話帶走 · Takeaway

「讓 AI 看懂你的世界」不是把資料塞進去就會發生。切塊、建向量庫、檢索只是第一步；檢索到不等於用對——模型拿了你的脈絡，仍可能講脈絡外的話。RAG 的門檻是忠實度：答案不超出脈絡、每句話能追回來源。能塞進去是基本功，能忠實、可查證，才是護城河。

::: en
"Letting AI see your world" doesn't happen just by stuffing data in. Chunking, vector stores, retrieval are only step one; retrieved ≠ used correctly — even with your context in hand, the model can say things outside it. RAG's threshold is faithfulness: the answer stays within the context, and every sentence traces to a source. Fitting it in is the basics; faithful and verifiable is the moat.
:::
