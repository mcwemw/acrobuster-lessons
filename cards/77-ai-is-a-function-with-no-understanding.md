---
id: "77"
slug: ai-is-a-function-with-no-understanding
tag: 模型原理
title: 把 AI 去神祕化：它只是一個函數 fθ，沒有理解
title_en: Demystifying AI — It's Just a Function fθ, With No Understanding
title_short: AI 只是函數 fθ（去神祕化）
summary: 我的觀點：讓 AI 不再可怕的第一步，是把它從「會思考的智能」降維成真正的樣子——一個函數 fθ。你餵數字進去、它吐數字出來，中間的 θ 是從資料學來的參數。它不分析、沒意識、不知道自己在做什麼。看懂這點，對 AI 的恐懼就換成三個可操作的工程問題。
summary_en: My view: the first step to making AI un-scary is to downscale it from "thinking intelligence" to what it really is — a function fθ. You feed numbers in, it spits numbers out, and the θ in between is parameters learned from data. It doesn't analyze, has no awareness, doesn't know what it's doing. See that, and fear of AI turns into three workable engineering questions.
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/lesson-77-function-machine.png" alt="ACROBUSTER 學習圖卡：AI 是一個函數 fθ——輸入數字經 fθ 映射到輸出數字，沒有理解、只依經驗輸出；恐懼換成三個工程問題" />
<figcaption>AI 的真身：一台把數字映成數字的函數機器 fθ，裡面沒有「懂」。<span class="en">AI's true form: a function machine fθ mapping numbers to numbers — no "understanding" inside.</span></figcaption>
</figure>

**我的論點**：很多人對 AI 的恐懼，源於把它想成「一個會思考的智能」。讓它不再可怕的第一步，是把它**降維成真正的樣子——一個函數 fθ**：你給它數字（輸入），它吐數字（輸出），中間那個 θ，是從大量資料學來的參數。它不分析、沒意識、不知道自己在做什麼。把「會不會思考」的玄學，換成「這個函數被訓練成什麼樣」的工程問題，焦慮就有了施力點。

我借**蔡炎龍**老師生成式 AI 課第二講的 framing 當引據——他把 AI 模型講成一台「**呆萌型 AI 機器人**」＝**函數學習機 fθ**，並點出幾個關鍵事實：

      <p>
        <strong>① 輸入輸出都得是數字。</strong> 想預測股價漲跌，就得先想清楚「輸入＝過去 20 天的哪些數據、輸出＝漲或跌」——<strong>深度學習最重要的不是模型，是「問一個好問題」</strong>（怎麼把你的問題翻譯成數字進、數字出）。<br>
        <strong>② 它只給機率，而且沒有理解。</strong> 鳥類辨識輸出 Pθ(yᵢ∣x)＝各類別機率（如 61% 八哥、28% …），但<strong>電腦只知道「這是第 3 類」，不知道那叫「家八哥」</strong>——它只依訓練經驗輸出，不知道自己在做什麼。<br>
        <strong>③ 它靠大量資料「自己看著辦」。</strong> 一個類別大概要看上千張照片；判斷邏輯不是人寫死的規則，是電腦從資料裡自己長出來的。
      </p>

我的解讀：這個「fθ＋無理解」的視角，正好把本站幾條線串起來。因為它只是函數、沒有理解，所以 **LLM「生成的都是幻覺」不是 bug，是本質**——這正是 [[01-rag-faithfulness|RAG 忠實度]]與 [[23-rag-two-failure-layers|檢索兩層失效]]要治的問題；「**學哪個函數＝問個好問題＝定義輸入／輸出**」就是 [[55-four-engineering-mindsets|四大工程思維]]最底的 Prompt／Context 層；而「電腦不知道對錯」正是為什麼 [[13-self-correction-not-self-approval|不能讓它自評]]、得由人守驗證紀律。

::: en
**My thesis.** Much of the fear of AI comes from imagining it as "a thinking intelligence." The first step to de-fanging it is to **downscale it to what it really is — a function fθ**: give it numbers (input), it returns numbers (output), and the θ in between is parameters learned from lots of data. It doesn't analyze, has no awareness, doesn't know what it's doing. Swap the metaphysics of "can it think" for the engineering question "what has this function been trained into," and anxiety gets a place to push. I take the framing of the second lecture of **Yen-Lung Tsai**'s generative-AI course as my reference — he calls an AI model a "**dim-witted AI robot**" = a **function-learning machine fθ**, and flags a few key facts. **① Inputs and outputs must be numbers.** To predict a stock's rise or fall you must first decide "input = which of the past 20 days' data, output = up or down" — **the most important thing in deep learning isn't the model, it's asking a good question** (how to translate your problem into numbers-in, numbers-out). **② It only gives probabilities, and has no understanding.** Bird recognition outputs Pθ(yᵢ∣x) = per-class probabilities (say 61% myna, 28% …), but **the computer only knows "this is class 3," not that it's called a "crested myna"** — it just emits from training experience, unaware of what it's doing. **③ It figures things out from lots of data.** One class needs roughly a thousand photos; the decision logic isn't hand-written rules but grown by the computer from data. My reading: this "fθ + no understanding" view ties several threads of this site together. Because it is merely a function with no understanding, **LLM "everything it generates is a hallucination" is not a bug but its nature** — exactly what [[01-rag-faithfulness|RAG faithfulness]] and [[23-rag-two-failure-layers|the two retrieval failure layers]] exist to treat; "**which function to learn = ask a good question = define input/output**" is the bottom Prompt/Context rung of the [[55-four-engineering-mindsets|four engineering mindsets]]; and "the computer doesn't know right from wrong" is precisely why [[13-self-correction-not-self-approval|you can't let it grade itself]] and a human must hold verification discipline.
:::

## 為什麼重要 · Why it matters

把「AI 只是函數 fθ」從科普口號升級成嚴格說法，它扛得住文獻：

      <p>
        <strong>① 「函數」不是比喻，是定理。</strong> Hornik、Stinchcombe &amp; White（1989）證明多層前饋神經網路是<strong>通用逼近器</strong>（universal approximator）——神經網路在數學上就是在逼近一個函數。所以「AI＝fθ」是精確的，不是把事情講簡單。<br>
        <strong>② 「沒有理解」也有文獻撐。</strong> Bender、Gebru 等（2021）的「隨機鸚鵡」指出：語言模型是在統計樣式上拼接，不具理解或意圖；Ji 等（2023）的幻覺綜述則證實幻覺是自然語言生成的系統性現象。所以 L02「電腦不知道自己在做什麼、LLM 都是幻覺」不是嚇人，是學理。
      </p>

這就是為什麼「去神祕化」是有用的工程動作，不只是心態調整：一旦把 AI 看成 fθ，對它的恐懼就拆成**三個能動手的問題**——輸入／輸出是什麼（問個好問題）、要學哪個函數（選模型、給對脈絡）、怎麼確認它沒在幻覺（[[01-rag-faithfulness|驗證]]）。這條線和 [[76-principles-dissolve-ai-anxiety|原理對抗焦慮]]同向：**理解原理 → 不盲從工具 → 要驗不要信。** 蔡炎龍那堂課還留了個好問題當伏筆——「AI 落地為什麼領域專家才是關鍵？」我的答案就是這條線的終點：因為函數不懂對錯，**把關的人才懂**。

::: en
Upgrading "AI is just a function fθ" from a popular slogan to a rigorous claim, it holds against the literature. **① "Function" is not a metaphor but a theorem.** Hornik, Stinchcombe &amp; White (1989) proved multilayer feedforward networks are **universal approximators** — mathematically, a neural network is approximating a function. So "AI = fθ" is precise, not a dumbing-down. **② "No understanding" is also backed.** Bender, Gebru et al. (2021), the "stochastic parrots," argue language models stitch statistical patterns without understanding or intent; Ji et al. (2023), a hallucination survey, confirm hallucination is a systematic phenomenon of natural-language generation. So L02's "the computer doesn't know what it's doing; LLMs only hallucinate" isn't scaremongering but theory. This is why "demystification" is a useful engineering move, not just an attitude adjustment: once you see AI as fθ, fear of it splits into **three actionable questions** — what are the input/output (ask a good question), which function to learn (choose the model, supply the right context), and how to confirm it isn't hallucinating ([[01-rag-faithfulness|verification]]). This runs the same direction as [[76-principles-dissolve-ai-anxiety|principles dissolve anxiety]]: **understand the principle → stop cargo-culting tools → verify don't trust.** Tsai's lecture leaves a good question hanging — "why, in deploying AI, is the domain expert the key?" My answer is the endpoint of this line: because the function doesn't know right from wrong, **the person who gatekeeps does.**
:::

::: src
出處 Source：本頁為**作者原創的觀察、論述與解讀**（把 AI 去神祕化成函數 fθ＋無理解、再拆成三個工程問題、串接本站 [[01-rag-faithfulness|忠實度]]／[[55-four-engineering-mindsets|四大工程思維]]／[[13-self-correction-not-self-approval|不可自評]]，皆為作者觀點），以及這張以 ACROBUSTER 統一風格圖像 Agent 產生的學習圖卡（作者原創）。**引據**：蔡炎龍（政治大學應用數學系副教授）TAICA《生成式 AI：文字與圖像生成的原理與實務》第二講〈02 呆萌型 AI 機器人：神經網路與函數學習機〉——「函數學習機 fθ／輸入輸出皆數字／只給機率無理解／問個好問題／五個 Dive Points」之教學框架借自該講（引用以其原始投影片為準）。**學術引據**：Hornik, Stinchcombe &amp; White, *Neural Networks* 2(5) (1989), doi:10.1016/0893-6080(89)90020-8；Bender, Gebru, McMillan-Major et al., *FAccT 2021*, doi:10.1145/3442188.3445922；Ji, Lee, Frieske et al., *ACM Computing Surveys* 55(12) (2023), doi:10.1145/3571730（DOI 經 OpenAlex 查核）。
:::

## 一句話帶走 · Takeaway

把 AI 從「會思考的智能」降維成「一個函數 fθ：數字進、數字出、沒有理解」。通用逼近定理說它確實只是在逼近函數；隨機鸚鵡與幻覺研究說它確實不懂對錯。於是恐懼變成三個工程問題：輸入／輸出是什麼、學哪個函數、怎麼驗證它沒幻覺。函數不懂對錯——所以把關的人才是關鍵。

::: en
Downscale AI from "thinking intelligence" to "a function fθ: numbers in, numbers out, no understanding." The universal approximation theorem says it really is just approximating a function; stochastic parrots and hallucination research say it really doesn't know right from wrong. So fear becomes three engineering questions: what are the input/output, which function to learn, how to verify it isn't hallucinating. The function doesn't know right from wrong — so the person who gatekeeps is the key.
:::
