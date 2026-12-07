---
id: "83"
slug: next-token-context
tag: 模型原理
title: 「LLM 只是在猜下一個字」不是拆台，是座標——輸出＝P(下一字∣脈絡)，所以脈絡是你唯一的把手
title_en: "An LLM Just Predicts the Next Word" Isn't a Put-Down, It's a Coordinate System — Output = P(next∣context), So Context Is Your Only Lever
title_short: 猜下一個字＝脈絡是唯一操控面
summary: 我的觀點：「LLM 只是在猜下一個字」常被當成貶低，其實是座標。既然每個字都是從 P(下一字∣脈絡) 抽出來的，而模型是固定的、又讀不到你腦中的意圖——那你唯一能動的把手就是脈絡。所以 prompt／context 工程不是技巧集，是這條原理的直接推論。
summary_en: My view："an LLM just predicts the next word" is taken as a put-down, but it's a coordinate system. Since every token is sampled from P(next∣context), and the model is fixed and can't read the intent in your head, the only lever you can move is the context. So prompt/context engineering isn't a bag of tricks — it's a direct corollary of the mechanism.
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/lesson-83-next-token-context.png?v=1" alt="ACROBUSTER 學習圖卡：脈絡 context（你能改的把手，綠框）→ fθ（固定）→ P(下一字∣脈絡) 機率分布長條圖→抽一個 token（貓）→接回脈絡再猜下一字（autoregressive 回圈）；整條鏈唯一能動的是最左邊的脈絡" />
<figcaption>整條鏈你唯一能動的，是最左邊的脈絡——模型與抽樣都固定，把手只有輸入。<span class="en">The one thing you can move in the whole chain is the context on the left — the model and the sampling are fixed; the only lever is the input.</span></figcaption>
</figure>

**我的論點**：很多人把「LLM 只是在猜下一個字」當成一句拆台的話，好像證明了它很淺。我的看法相反——這句話是**座標**，它告訴你把手在哪。接續前兩張（[[77-ai-is-a-function-with-no-understanding|AI 只是函數 fθ]]、[[78-ai-samples-not-computes|生成＝抽樣]]）：模型做的事，是對「目前為止的脈絡」算出一個**下一字的機率分布 P(下一字∣脈絡)**，再抽一個、接回脈絡、繼續猜下一字。既然 **fθ 固定、抽樣機制也固定**，而且它**讀不到你腦中的意圖**（[[03-intent-output-gap|意圖≠輸出]]），那整條鏈上你唯一能動的，就是**最左邊的那個脈絡**。

我借**蔡炎龍**老師生成式 AI 課第四講當引據，他把這條線鋪得很完整，而且自己就走到了同一個結論：

      <p>
        <strong>① 模型只是「函數學習機」。</strong> 他把現代 AI 說成一個「呆萌 AI 機器人」：你告訴它輸入長什麼樣、輸出長什麼樣，它從<strong>大量資料</strong>學一個對應——判斷全由電腦做，重點是「我們怎麼問這個問題」。<br>
        <strong>② 對話不是直接教的。</strong> 你以為對話機器人該拿「客服的對話」來訓練？「結果不是這樣設計的。」它學的是<strong>接龍</strong>——猜下一個字——對話只是接龍湧現出來的行為。<br>
        <strong>③ 所以他的下半講整堂變成「Prompt 必殺技」。</strong> 寫好 prompt 只有兩個重點：<strong>正確的資訊</strong>（它不知道你腦中的背景，該給的資料、條件講清楚）＋<strong>清楚的指引</strong>（要它做什麼、輸出成什麼樣、給誰看）。他甚至明說「這次作業其實就是一次 Prompt Engineering 和 Context Engineering」。
      </p>

我的解讀：把這三點收攏成一句，就是——**既然輸出＝P(下一字∣脈絡)，而脈絡是唯一的自由變數，那「寫好 prompt」本質上就是「把 fθ 要條件的那段脈絡補對」。** 這正是本站講的 [[09-llm-control-surface|控制面]]：模型權重你動不了，能動的只有送進去的脈絡。於是 [[02-context-engineering|脈絡工程]]、[[55-four-engineering-mindsets|四大工程思維]]不是外掛技巧，而是這條原理逼出來的必然。

::: en
**My thesis.** Many take "an LLM just predicts the next word" as a put-down, as if it proved the thing is shallow. I read it the opposite way — it's a **coordinate system** that tells you where the lever is. Following the previous two cards ([[77-ai-is-a-function-with-no-understanding|AI is just a function fθ]], [[78-ai-samples-not-computes|generation = sampling]]): what the model does is compute a **next-word probability distribution P(next∣context)** over "the context so far," sample one token, append it to the context, and go on guessing the next word. Since **fθ is fixed and the sampling is fixed**, and it **can't read the intent in your head** ([[03-intent-output-gap|intent ≠ output]]), the one thing you can move in the whole chain is the **context on the far left**. I take the fourth lecture of **Yen-Lung Tsai**'s generative-AI course as my reference; he lays the line out fully and lands on the same conclusion himself. **① The model is just a "function-learning machine."** He calls modern AI a "dopey little robot": you tell it what the input looks like and what the output should look like, and it learns a mapping from **a lot of data** — the computer does the judging, and what matters is "how we pose the question." **② Conversation isn't taught directly.** You'd think a chatbot should be trained on "customer-service dialogues"? "That's not how it's designed." It learns **word-chaining** — predict the next word — and conversation is just behavior that emerges from chaining. **③ So his second half turns entirely into "prompt killer-moves."** Writing a good prompt has only two points: **correct information** (it doesn't know the background in your head, so state the data and conditions) **+ clear instruction** (what to do, what the output should look like, who it's for). He even says outright, "this assignment is really an exercise in prompt engineering and context engineering." My reading, collapsed to one line: **since output = P(next∣context) and context is the only free variable, "writing a good prompt" is essentially "getting right the stretch of context that fθ conditions on."** That is exactly this site's [[09-llm-control-surface|control surface]]: you can't touch the weights, only the context you feed in. So [[02-context-engineering|context engineering]] and the [[55-four-engineering-mindsets|four engineering mindsets]] aren't bolt-on tricks — they're forced by the mechanism.
:::

## 為什麼重要 · Why it matters

把「猜下一個字」從直覺升級成機制事實，它扛得住文獻，而且解釋了為什麼整堂課會從「原理」自然滑進「prompt」：

      <p>
        <strong>① 語言模型的定義性任務，本來就是「給脈絡、估下一字的條件機率」。</strong> Bengio 等（2003）的神經機率語言模型，學的就是 P(下一詞∣前文)——「下一字預測」不是比喻，是訓練目標本身。所以「只是在猜下一個字」是精確描述，不是矮化。<br>
        <strong>② 脈絡是操控面，有硬證據。</strong> Brown 等（2020，GPT-3）發現：把示範與指令<strong>放進脈絡裡</strong>（in-context learning），不改任何權重，就能改變輸出——模型「學會新任務」靠的是你給的脈絡。這等於用實驗證明了：<strong>固定的 fθ＋可變的脈絡＝你的控制面。</strong>
      </p>

一旦看懂「輸出＝P(下一字∣脈絡)」，蔡老師後半堂的「正確資訊＋清楚指引」就不再是口訣，而是**把脈絡補對的兩個方向**：補「它不知道的事實」、夾「它該往哪走的指引」。這和 [[76-principles-dissolve-ai-anxiety|原理對抗焦慮]] 同一條線——**理解原理→不盲從工具→知道把手在哪。** 因為模型與骰子都固定，**握住脈絡的人，才是決定輸出的人。**

::: en
Upgrading "predicts the next word" from intuition to mechanistic fact, it holds against the literature and explains why the whole lecture slides naturally from "principles" into "prompts." **① A language model's defining task just is "given context, estimate the next-word conditional probability."** Bengio et al. (2003)'s neural probabilistic language model learns P(next word ∣ preceding words) — "next-word prediction" isn't a metaphor, it's the training objective itself. So "just predicting the next word" is a precise description, not a belittling. **② That context is the control surface has hard evidence.** Brown et al. (2020, GPT-3) found that putting demonstrations and instructions **into the context** (in-context learning), with no weight change, alters the output — the model "learns a new task" from the context you supply. That experimentally proves: **a fixed fθ + a variable context = your control surface.** Once you see "output = P(next∣context)," Tsai's second-half "correct information + clear instruction" stops being a mantra and becomes **the two directions for getting the context right**: supply the facts it doesn't know, and fence in the guidance for where it should go. This runs the same line as [[76-principles-dissolve-ai-anxiety|principles dissolve anxiety]] — **understand the principle → stop cargo-culting tools → know where the lever is.** Because the model and the die are both fixed, **whoever holds the context is who decides the output.**
:::

::: src
出處 Source：本頁為**作者原創的觀察、論述與解讀**（「LLM 只是在猜下一個字」是座標不是拆台、輸出＝P(下一字∣脈絡)、fθ 與抽樣皆固定故脈絡是唯一自由變數、「寫好 prompt＝把 fθ 要條件的脈絡補對」、串接本站 [[09-llm-control-surface|控制面]]／[[02-context-engineering|脈絡工程]]／[[55-four-engineering-mindsets|四大工程思維]]／[[03-intent-output-gap|意圖≠輸出]]／[[77-ai-is-a-function-with-no-understanding|函數 fθ]]／[[78-ai-samples-not-computes|生成＝抽樣]]，皆為作者觀點），以及這張以 ACROBUSTER 統一風格圖像 Agent 產生的學習圖卡（作者原創）。**引據**：蔡炎龍（政治大學應用數學系副教授；UC Irvine 數學博士）TAICA《生成式 AI：文字與圖像生成的原理與實務》第四講〈04 LLM 只是在猜下一個字？〉——「函數學習機／對話非直接訓練而是接龍／問個好問題／Prompt 必殺技＝正確資訊＋清楚指引／本次作業即 prompt 與 context engineering」之教學框架借自該講（引用以其原始投影片為準）。**學術引據**：Bengio, Ducharme, Vincent &amp; Jauvin, "A Neural Probabilistic Language Model," *Journal of Machine Learning Research* 3 (2003), pp. 1137–1155；Brown, Mann, Ryder et al., "Language Models are Few-Shot Learners," *NeurIPS 2020*, arXiv:2005.14165, doi:10.48550/arXiv.2005.14165（DOI 經 OpenAlex 查核）。
:::

## 一句話帶走 · Takeaway

「LLM 只是在猜下一個字」不是在矮化它，是在給你座標：輸出＝P(下一字∣脈絡)，模型固定、骰子固定，唯一能動的自由變數是脈絡。所以「寫好 prompt」＝把 fθ 要條件的那段脈絡補對——補正確資訊、夾清楚指引。prompt／context 工程不是技巧集，是這條原理逼出來的必然。握住脈絡的人，才是決定輸出的人。

::: en
"An LLM just predicts the next word" doesn't belittle it — it hands you a coordinate system: output = P(next∣context), the model is fixed, the die is fixed, and the only free variable you can move is the context. So "writing a good prompt" = getting right the stretch of context fθ conditions on — supply correct information, fence in clear instruction. Prompt/context engineering isn't a bag of tricks; it's forced by the mechanism. Whoever holds the context is who decides the output.
:::
