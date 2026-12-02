---
id: "78"
slug: ai-samples-not-computes
tag: 模型原理
title: AI 每次不一樣，不是不穩定——它在抽樣，不是在算答案
title_en: AI Differs Every Time Not Because It's Unstable — It Samples, It Doesn't Compute an Answer
title_short: 每次不一樣＝在抽樣（生成的本質）
summary: 我的觀點：AI 的「不確定」常被當成 bug，其實是刻意設計。創作要「一對多」，而函數做不到一對多，所以生成式 AI 改成「學一個機率分布、每次從裡面隨機抽一個」。看懂這點，溫度、幻覺、為什麼要驗證，三件事一次通。
summary_en: My view: AI's "nondeterminism" is often taken for a bug, but it's by design. Creation needs one-to-many, and a function can't do one-to-many, so generative AI instead learns a probability distribution and samples one result from it each time. See that, and temperature, hallucination, and why you must verify all click into place at once.
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/lesson-78-sampling.png?v=2" alt="ACROBUSTER 學習圖卡：同一輸入經 fθ 得到一個機率分布，每次從分布隨機抽樣→輸出都不同；生成不是算答案，是抽樣" />
<figcaption>生成式 AI 不是算一個確定答案，是從機率分布裡擲一次骰子。<span class="en">Generative AI doesn't compute one fixed answer — it rolls a die over a probability distribution.</span></figcaption>
</figure>

**我的論點**：很多人把 AI「每次回答都不一樣」當成不穩定、當成 bug。其實它是**刻意的設計**。接續上一張（[[77-ai-is-a-function-with-no-understanding|AI 只是函數 fθ]]）：函數是「一對一」——同一個輸入，必給同一個輸出。可是**創作需要「一對多」**：「一個可愛的女孩」本來就該有無數種畫法。函數做不到一對多。於是生成式 AI 換了招：不學一個確定輸出，而學一個**機率分布**，每次從分布裡**隨機抽一個**。於是每次都不一樣——這是功能，不是故障。

我借**蔡炎龍**老師生成式 AI 課第三講當引據，他把這條線鋪得很清楚：

      <p>
        <strong>① 同輸入多輸出「不是函數」。</strong> 「一個可愛的女孩」能對應無數張圖，這是一對多，函數定義上辦不到——所以要引入<strong>隨機性</strong>。<br>
        <strong>② 生成器學的是「分布」。</strong> GAN 用生成器＋鑑別器對抗，讓生成器把一個隨機 noise（latent 分布）映射成逼近真實世界的分布；連分類器的 softmax 輸出，本質也是<strong>一個機率分布</strong>，可以「依機率抽一個答案」。<br>
        <strong>③ 語言模型就是「逐字依機率抽 token」。</strong> LLM 每個字都是從一個機率分布抽出來的——這正是它每次回答都不同的原因。他還用資訊論（訊息量 I(x)=−log P(x)、熵、交叉熵）來量「模型學到的分布」離「真實分布」多遠。
      </p>

我的解讀：把「生成＝抽樣」接回本站，幾件事一次說通。因為 LLM 是從它學到的分布**抽樣**、不是去查一個真相資料庫，所以它[[77-ai-is-a-function-with-no-understanding|沒有理解]]、[[01-rag-faithfulness|生成的本質上就可能是幻覺]]；「**溫度 temperature／top-p**」不過是在調這場抽樣的隨機度，是 [[55-four-engineering-mindsets|Prompt／脈絡工程]]的旋鈕；而既然輸出是抽樣、本來就會變，就更不能讓它[[13-self-correction-not-self-approval|自己打分]]，得由人守驗證。

::: en
**My thesis.** Many people take "AI answers differently every time" as instability, as a bug. It is in fact **a deliberate design**. Following the previous card ([[77-ai-is-a-function-with-no-understanding|AI is just a function fθ]]): a function is one-to-one — the same input must give the same output. But **creation needs one-to-many**: "a cute girl" should have countless renderings. A function can't do one-to-many. So generative AI switches tactics: instead of learning one fixed output, it learns a **probability distribution** and **samples one at random** from it each time. Hence it differs every time — a feature, not a fault. I take the third lecture of **Yen-Lung Tsai**'s generative-AI course as my reference; he lays the line out clearly. **① Same-input-many-outputs "isn't a function."** "A cute girl" maps to countless images — one-to-many, which a function by definition can't do, so you must introduce **randomness**. **② The generator learns a "distribution."** A GAN pits a generator against a discriminator so the generator maps a random noise (latent distribution) into one approximating the real-world distribution; even a classifier's softmax output is essentially **a probability distribution** you can "sample an answer from by probability." **③ A language model just "samples tokens by probability, one at a time."** Every token an LLM emits is drawn from a probability distribution — precisely why it answers differently each time. He also uses information theory (information content I(x) = −log P(x), entropy, cross-entropy) to measure how far "the distribution the model learned" sits from "the true distribution." My reading: wiring "generation = sampling" back to this site settles several things at once. Because an LLM **samples** from its learned distribution rather than looking up a database of truth, it has [[77-ai-is-a-function-with-no-understanding|no understanding]] and [[01-rag-faithfulness|what it generates can be hallucination by nature]]; "**temperature / top-p**" is merely tuning the randomness of that sampling, a knob of [[55-four-engineering-mindsets|prompt/context engineering]]; and since the output is sampled and bound to vary, all the more reason it can't [[13-self-correction-not-self-approval|grade itself]] — a human must hold verification.
:::

## 為什麼重要 · Why it matters

把「AI 在抽樣」從直覺升級成機制事實，它扛得住文獻：

      <p>
        <strong>① 「分布＋抽樣」是生成式 AI 的定義性機制，不是比喻。</strong> Goodfellow 等（2014）的 GAN：生成器的工作就是學一個分布、從中抽樣造出新樣本；Holtzman 等（2020）更直接——神經文本生成就是從模型的機率分布抽樣，而<strong>抽樣策略（溫度、nucleus／top-p）決定輸出的品質與多樣性</strong>。所以「每次不一樣＝在抽樣」是機制，不是玄學。<br>
        <strong>② 資訊論給了「衡量分布」的尺。</strong> Shannon（1948）的熵與訊息量（I(x)=−log P(x)）是現代模型訓練目標（<strong>交叉熵損失</strong>）的根：訓練，就是讓模型的分布逼近真實分布。所以 L03 的資訊論不是岔題，是把「生成＝分布」量化的地基。
      </p>

一旦知道生成式 AI 是「抽樣」而非「計算真相」，恐懼就換成工程把手：要穩就降溫度、要多樣就升、要可信就外加檢索與[[01-rag-faithfulness|驗證]]。這和 [[76-principles-dissolve-ai-anxiety|原理對抗焦慮]]、[[77-ai-is-a-function-with-no-understanding|AI 只是函數]]同一條線：**理解原理 → 不盲從工具 → 要驗不要信。** 因為它每次都在擲一次有偏的骰子，**把關的人才是那個定錨。**

::: en
Upgrading "AI samples" from intuition to mechanistic fact, it holds against the literature. **① "Distribution + sampling" is the defining mechanism of generative AI, not a metaphor.** Goodfellow et al. (2014)'s GAN: the generator's job is to learn a distribution and sample new examples from it; Holtzman et al. (2020) is more direct — neural text generation samples from the model's probability distribution, and **the sampling strategy (temperature, nucleus/top-p) decides output quality and diversity**. So "differs every time = sampling" is mechanism, not mysticism. **② Information theory supplies the ruler for "measuring a distribution."** Shannon (1948)'s entropy and information content (I(x) = −log P(x)) are the root of the modern training objective (**cross-entropy loss**): training is making the model's distribution approach the true one. So L03's information theory isn't a detour but the foundation that quantifies "generation = distribution." Once you know generative AI "samples" rather than "computes truth," fear turns into engineering handles: lower temperature for stability, raise it for diversity, add retrieval and [[01-rag-faithfulness|verification]] for trust. This runs the same line as [[76-principles-dissolve-ai-anxiety|principles dissolve anxiety]] and [[77-ai-is-a-function-with-no-understanding|AI is just a function]]: **understand the principle → stop cargo-culting tools → verify don't trust.** Because it rolls a biased die every time, **the person who gatekeeps is the anchor.**
:::

::: src
出處 Source：本頁為**作者原創的觀察、論述與解讀**（AI 的不確定是設計不是 bug、生成＝從分布抽樣、再拆成溫度／幻覺／驗證三個工程把手、串接本站 [[77-ai-is-a-function-with-no-understanding|函數 fθ]]／[[01-rag-faithfulness|忠實度]]／[[55-four-engineering-mindsets|四大工程思維]]／[[13-self-correction-not-self-approval|不可自評]]，皆為作者觀點），以及這張以 ACROBUSTER 統一風格圖像 Agent 產生的學習圖卡（作者原創）。**引據**：蔡炎龍（政治大學應用數學系副教授）TAICA《生成式 AI：文字與圖像生成的原理與實務》第三講〈03 AI 為什麼每次都不一樣？〉——「一對多不是函數／GAN 生成器學分布／softmax 依機率抽／LLM 逐字抽 token／資訊論量分布」之教學框架借自該講（引用以其原始投影片為準）。**學術引據**：Goodfellow, Pouget-Abadie, Mirza et al., "Generative Adversarial Networks," *NeurIPS 2014*, arXiv:1406.2661；Holtzman, Buys, Du et al., "The Curious Case of Neural Text Degeneration," *ICLR 2020*, arXiv:1904.09751；Shannon, "A Mathematical Theory of Communication," *Bell System Technical Journal* 27 (1948), doi:10.1002/j.1538-7305.1948.tb01338.x（經 OpenAlex 查核）。
:::

## 一句話帶走 · Takeaway

AI 每次不一樣，不是壞掉，是因為創作需要「一對多」，而函數做不到——所以生成式 AI 改成「學一個機率分布、每次抽一個」。GAN、softmax、LLM 逐字抽 token 都是這件事；資訊論是量這個分布的尺。於是你有了把手：要穩降溫度、要多樣升溫度、要可信加驗證。它每次都在擲有偏的骰子——所以把關的人才是定錨。

::: en
AI differs every time not because it's broken but because creation needs one-to-many, which a function can't do — so generative AI learns a probability distribution and samples one each time. GANs, softmax, and an LLM drawing tokens one by one are all this same thing; information theory is the ruler for that distribution. So you get handles: lower temperature for stability, raise it for diversity, add verification for trust. It rolls a biased die every time — so the person who gatekeeps is the anchor.
:::
