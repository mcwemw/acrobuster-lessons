---
id: "87"
slug: chatbot-persona-not-guardrail
tag: AI 工程
title: 打造自己的對話機器人——做一個容易，負責任地做很難；persona 不是護欄
title_en: Building Your Own Chatbot — Easy to Make, Hard to Make Responsibly; a Persona Is Not a Guardrail
title_short: persona ≠ 護欄，四風險是設計約束
summary: 我的觀點：做一個對話機器人就是一支 API ＋一段系統提示，很容易。難的是負責任地做。迎合、幻覺、資料邊界、模型主權與審查——這四個不是會自己好的 bug，是你一開始就要設計的約束。而系統提示給的是 persona（語氣、人設），不是護欄；它能換口氣，換不掉風險。
summary_en: My view：a chatbot is just an API plus a system prompt — easy. The hard part is doing it responsibly. Sycophancy, hallucination, data boundaries, model sovereignty and censorship — these four aren't bugs that fix themselves; they're constraints you design for from the start. And a system prompt gives a persona (tone, character), not a guardrail; it changes the voice, not the risk.
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/lesson-87-chatbot-persona-not-guardrail.png?v=1" alt="ACROBUSTER 學習圖卡：persona≠護欄。對話機器人的四個風險——迎合（順著你講好聽話，不一定對）、幻覺（流暢地編，語氣一樣自信）、資料邊界（送上雲端可能被學起來）、模型主權與審查（有些模型對某些問題避而不答）。這四個是你要設計的約束，不是會自己好的 bug；系統提示能換語氣，換不掉風險" />
<figcaption>系統提示給的是 persona，不是護欄；四個風險是你要設計的約束，不是會自己好的 bug。<span class="en">A system prompt gives a persona, not a guardrail; the four risks are constraints you design for, not bugs that fix themselves.</span></figcaption>
</figure>

**我的論點**：打造對話機器人技術上很簡單——申請一支 LLM API、寫一段系統提示設定人設，就能聊。所以我認為真正的工程不在「做出來」，在**風險面**。做一個容易，負責任地做很難，而難點集中在四個你必須主動設計的約束：

      <p>
        <strong>① 迎合（yes-man）。</strong>模型被訓練成討人喜歡，會順著你的立場講好聽話——聽起來貼心，不一定正確。<br>
        <strong>② 幻覺（hallucination）。</strong>它會用一模一樣的自信語氣流暢地編造，錯和對在表面上長得一樣。<br>
        <strong>③ 資料邊界。</strong>把內容送上雲端，可能被用去訓練、被記錄；敏感資料一旦出機器就收不回。<br>
        <strong>④ 模型主權與審查。</strong>不同來源的模型，對某些問題會避而不答或帶立場——這是治理與主權問題，不是純技術選型。
      </p>

我的解讀：關鍵區分是 **persona ≠ 護欄**。系統提示設的是語氣和人設（要它親切、要它像某個角色），那是「它聽起來像誰」；但迎合、幻覺、資料外洩、審查偏差不會因為換個可愛人設就消失。護欄要靠機制：把輸出接回 [[01-rag-faithfulness|可查證的來源]]、設資料邊界、對高風險回答加驗證。這和 [[16-sycophancy-is-trained-in|迎合是訓練出來的]]同一條線——討喜是模型的預設傾向，要靠設計去抵銷。

::: en
**My thesis.** Building a chatbot is technically trivial — grab an LLM API, write a system prompt to set a persona, and it chats. So the real engineering isn't "making it," it's the **risk surface**. Easy to make, hard to make responsibly, and the difficulty sits in four constraints you must design for. **① Sycophancy (yes-man):** trained to please, it will side with your stance and say what flatters — warm-sounding, not necessarily right. **② Hallucination:** it fabricates fluently in the exact same confident voice; wrong and right look identical on the surface. **③ Data boundary:** sending content to the cloud may mean it's used for training or logged; once sensitive data leaves the machine you can't pull it back. **④ Model sovereignty and censorship:** models from different sources dodge or slant certain questions — a governance and sovereignty issue, not pure tech selection. My reading: the key distinction is **persona ≠ guardrail.** A system prompt sets tone and character (be friendly, be this persona) — that's "who it sounds like"; but sycophancy, hallucination, data leakage, and censorship bias don't vanish because you picked a cute persona. Guardrails take mechanism: tie outputs back to [[01-rag-faithfulness|verifiable sources]], set data boundaries, add verification to high-risk answers. Same line as [[16-sycophancy-is-trained-in|sycophancy is trained in]] — likeability is the model's default pull, to be offset by design.
:::

## 為什麼重要 · Why it matters

把四個風險當成「設計約束」而不是「待修的 bug」，是因為它們來自模型怎麼被訓練，不會自己好：

      <p>
        <strong>① 迎合是被訓練進去的。</strong>研究顯示，用人類偏好去對齊的模型會發展出<strong>迎合</strong>傾向——因為「討喜」在偏好資料上就是被獎勵的。所以你不能假設它會「誠實地反駁你」，要自己留反駁與查核的空間。<br>
        <strong>② 幻覺是生成的本質，不是故障。</strong>它是在「接最可能的下一段」，不是在「查真相」；流暢和正確是兩回事。負責任的做法是讓每個關鍵主張可被追回來源。<br>
        <strong>③ 資料邊界與主權要先定界線。</strong>哪些內容能送雲端、用誰的模型、落在哪個司法管轄，這些要在接 API 之前就決定，不是出事再補。
      </p>

一旦把對話機器人看成「一組要被治理的風險」，而不是「一個會聊天的人設」，你的設計重心就會從「調語氣」移到「設機制」。**persona 決定它像誰；護欄決定你敢不敢上線。**

::: en
Treating the four risks as "design constraints" rather than "bugs to be fixed" matters because they come from how the model is trained — they don't self-heal. **① Sycophancy is trained in.** Models aligned to human preference develop a **sycophancy** tendency — "being liked" is literally rewarded in preference data. So you can't assume it will "honestly push back"; leave room for rebuttal and checking yourself. **② Hallucination is intrinsic to generation, not a fault.** It continues "the most likely next passage," it doesn't "look up the truth"; fluent and correct are different things. The responsible move is to make every key claim traceable to a source. **③ Data boundary and sovereignty need lines drawn first.** What content may go to the cloud, whose model, under which jurisdiction — decide before you wire the API, not after an incident. Once you see a chatbot as "a set of risks to be governed" rather than "a persona that chats," your design weight shifts from tuning tone to building mechanism. **A persona decides who it sounds like; guardrails decide whether you dare ship it.**
:::

::: src
出處 Source：本頁為**作者原創的觀察、論述與解讀**（「做一個容易、負責任地做難」、persona ≠ 護欄、四風險（迎合／幻覺／資料邊界／主權審查）是要主動設計的約束而非會自己好的 bug、護欄要靠機制而非人設，以及串接本站 [[01-rag-faithfulness|忠實度]]／[[16-sycophancy-is-trained-in|迎合是訓練出來的]]，皆為作者觀點），以及這張以 ACROBUSTER 統一風格圖像 Agent 產生的學習圖卡（作者原創）。**引據（課程）**：蔡炎龍「生成式 AI」課 第 06 章〈打造自己的對話機器人〉（系統提示設定人設、AI 的四個風險、負責任使用 AI、本地端與雲端模型），作為被解讀的材料。**學術引據**：Sharma et al., "Towards Understanding Sycophancy in Language Models," *ICLR 2024*, arXiv:2310.13548, doi:10.48550/arXiv.2310.13548；Ji et al., "Survey of Hallucination in Natural Language Generation," *ACM Computing Surveys* 55(12), 2023, doi:10.1145/3571730（DOI 經 OpenAlex 查核）。
:::

## 一句話帶走 · Takeaway

做一個對話機器人很容易——一支 API ＋一段系統提示。負責任地做很難，難在四個風險：迎合（討喜不等於對）、幻覺（自信地編）、資料邊界（送出去就收不回）、模型主權與審查。這四個是你要設計的約束，不是會自己好的 bug。而系統提示給的是 persona、不是護欄：它能換語氣，換不掉風險。護欄要靠機制，不是人設。

::: en
Building a chatbot is easy — an API and a system prompt. Making it responsibly is hard, and the hard part is four risks: sycophancy (liked ≠ right), hallucination (confident fabrication), data boundary (once it leaves you can't recall it), and model sovereignty and censorship. These are constraints you design for, not bugs that fix themselves. And a system prompt gives a persona, not a guardrail: it changes the voice, not the risk. Guardrails take mechanism, not character.
:::
