---
id: "84"
slug: choose-model
tag: AI 工程
title: 怎麼找適當的模型？——排行榜給你候選集，不給你答案；選型是「約束滿足」，不是挑第一名
title_en: How Do You Find the Right Model? — A Leaderboard Hands You a Shortlist, Not an Answer; Model Choice Is Constraint Satisfaction, Not Picking #1
title_short: 選型＝約束滿足，不是挑第一名
summary: 我的觀點：問「哪個模型最強」是問錯了。排行榜是座標、不是答案——它給你候選集與座標軸，不替你決策。真正的選型是在你的任務與約束（成本、延遲、資料邊界、可複現）下挑「夠用的最低檔」，而且排行榜本身是一個要被懷疑的 evaluator：平均分藏住你任務上的表現，群眾票測的是「討喜」不是「正確」。
summary_en: My view：asking "which model is strongest" is the wrong question. A leaderboard is a coordinate system, not an answer — it gives you a shortlist and axes, it doesn't decide for you. Real model choice is picking the lowest tier that's good enough under your task and constraints (cost, latency, data boundary, reproducibility), and the leaderboard is itself an evaluator you must distrust: averaged scores hide your-task performance, and crowd votes measure "likeability," not "correctness."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/lesson-84-choose-model.png?v=1" alt="ACROBUSTER 學習圖卡：兩種排行榜（客觀指標榜如 Artificial Analysis：品質/價格/速度/延遲；群眾投票榜如 Arena AI：聊天/比較/投票 ELO）都只給候選集、不替你決策→過『你的任務＋約束』漏斗（任務複雜度/成本/延遲/資料邊界/可複現）→選夠用的最低檔，不是最強" />
<figcaption>排行榜給你候選集與座標軸；真正的選型，是在你的任務與約束下挑「夠用的最低檔」。<span class="en">Leaderboards give you a shortlist and axes; the real choice is the lowest tier that's good enough under your task and constraints.</span></figcaption>
</figure>

**我的論點**：「怎麼找適當的模型？」最常見的答法是「打開排行榜、挑第一名」。我認為這是問錯了。**排行榜是座標，不是答案**——它標出前沿在哪、各軸怎麼排，但「適當」是相對**你的任務**定義的，榜單沒有你的任務。而且市面上的榜至少分兩種、量的是不同東西：

      <p>
        <strong>① 客觀指標榜（如 Artificial Analysis）。</strong> 用可量測的軸比較模型與 API 供應商——品質指數、價格、速度（tokens/s）、延遲。它自我定位為「對 AI 模型與 API 供應商的獨立分析」。<br>
        <strong>② 群眾投票榜（如 Arena AI）。</strong> 讓人「聊天、比較、投票」，用真實使用的兩兩對決堆出群眾偏好的排名（ELO 式）。它量的是「人比較喜歡哪個回答」。<br>
        <strong>兩者沒有共同的單一『最強』軸。</strong>一個問「跑得多快多便宜、客觀分多高」，一個問「人更喜歡哪個」。把兩種榜的冠軍當成同一個「最強」，是把不同問題的答案混為一談。
      </p>

我的解讀：既然榜只給候選，決策就得回到**約束滿足**——這正是本站講的 [[09-llm-control-surface|控制面]]思維。把它拆成一條可操作的流程：**① 用榜圈出候選集**（讀前沿、刷掉明顯不夠格的）→ **② 過你的任務與約束**：任務複雜度（配夠用的能力，不是最高）、成本、延遲、[[01-rag-faithfulness|資料邊界／隱私]]（敏感資料能不能送出去）、可複現（同設定重跑穩不穩）→ **③ 選夠用的最低檔**。能用小的就別用大的：省、快、資料不外流。這和 [[55-four-engineering-mindsets|四大工程思維]]同一條線——先定義「夠用」與「約束」，再挑工具。

::: en
**My thesis.** The usual answer to "how do I find the right model" is "open a leaderboard, take #1." I think that's the wrong question. **A leaderboard is a coordinate system, not an answer** — it marks where the frontier is and how each axis ranks, but "right" is defined relative to **your task**, and the board doesn't have your task. And the boards on offer come in at least two kinds that measure different things. **① Objective-metric boards (e.g. Artificial Analysis)** compare models and API providers on measurable axes — a quality index, price, speed (tokens/s), latency; it bills itself as "independent analysis of AI models and API providers." **② Crowd-vote boards (e.g. Arena AI)** let people "chat, compare, vote," building a crowd-preference ranking (ELO-style) from real head-to-head use; they measure "which answer people prefer." **The two share no single 'strongest' axis.** One asks "how fast and cheap, how high an objective score," the other "which do people like more." Treating the two boards' champions as one "strongest" conflates answers to different questions. My reading: since a board only supplies candidates, the decision falls back to **constraint satisfaction** — this site's [[09-llm-control-surface|control-surface]] mindset. As an actionable flow: **① use the board to shortlist** (read the frontier, cut the clearly-not-enough) → **② filter by your task and constraints**: task complexity (fit enough capability, not the most), cost, latency, [[01-rag-faithfulness|data boundary / privacy]] (can sensitive data leave at all), reproducibility (does a rerun at the same settings stay stable) → **③ pick the lowest tier that's good enough**. Use the small one when it works: cheaper, faster, data stays home. Same line as the [[55-four-engineering-mindsets|four engineering mindsets]] — define "good enough" and the constraints first, then pick the tool.
:::

## 為什麼重要 · Why it matters

把「排行榜 ≠ 答案」講成機制，是因為**榜單本身就是一個 evaluator，要被懷疑**（[[24-evaluate-the-evaluator|評估你的評估器]]、[[27-error-bars-on-evals|評估要有誤差棒]]）：

      <p>
        <strong>① 群眾投票榜測的是「討喜」，不一定是「正確」。</strong> 人類偏好排名的學術原型是 Chatbot Arena（Chiang 等 2024）——用群眾兩兩投票的 ELO 排模型。但偏好 ≠ 真確：Sharma 等（2024）指出模型被訓成<strong>迎合（sycophancy）</strong>，會順著人的立場講好聽話。所以「人比較喜歡」可能只是比較[[16-sycophancy-is-trained-in|會討好]]，不是比較對。<br>
        <strong>② 客觀榜的平均分，藏住你任務上的表現。</strong> 一個綜合品質指數是跨多基準平均出來的；你的任務（某個領域、某種格式、某語言）可能剛好落在它弱的那塊。平均排名高 ≠ 在你的切片上高——更別說基準題外洩（contamination）會灌水。<br>
        <strong>所以唯一的權威，是在你自己的任務上量。</strong>榜單負責產生候選與讀前沿；你的任務＋約束負責決策。
      </p>

一旦把選型當成「在約束下挑夠用的最低檔」，而不是「挑榜首」，整件事就從追逐前沿變成工程決策：便宜、夠快、資料守得住、同設定可複現。**握住約束的人，才選得準。**

::: en
Framing "leaderboard ≠ answer" as mechanism matters because **a board is itself an evaluator you must distrust** ([[24-evaluate-the-evaluator|evaluate the evaluator]], [[27-error-bars-on-evals|put error bars on evals]]). **① Crowd-vote boards measure "likeability," not necessarily "correctness."** The academic prototype of human-preference ranking is Chatbot Arena (Chiang et al. 2024) — models ranked by ELO from crowd pairwise votes. But preference ≠ correctness: Sharma et al. (2024) show models are trained into **sycophancy**, telling people what flatters their stance. So "people prefer it" may just mean it [[16-sycophancy-is-trained-in|flatters better]], not that it's more right. **② An objective board's average hides your-task performance.** A composite quality index is averaged across many benchmarks; your task (a domain, a format, a language) may land exactly in its weak spot. A high average ≠ high on your slice — never mind benchmark contamination inflating scores. **So the only authority is measuring on your own task.** The board generates candidates and reads the frontier; your task + constraints make the decision. Once you treat model choice as "pick the lowest tier that's good enough under constraints" rather than "pick the board leader," the whole thing turns from frontier-chasing into an engineering decision: cheap, fast enough, data stays safe, reproducible at the same settings. **Whoever holds the constraints chooses well.**
:::

::: src
出處 Source：本頁為**作者原創的觀察、論述與解讀**（「排行榜＝座標不是答案」、客觀指標榜 vs 群眾投票榜量不同東西且無共同「最強」軸、選型＝約束滿足挑夠用的最低檔、榜本身是要被懷疑的 evaluator（平均分藏任務表現／群眾票測討喜）、三步流程圈候選→過約束→選最低檔，以及串接本站 [[09-llm-control-surface|控制面]]／[[55-four-engineering-mindsets|四大工程思維]]／[[24-evaluate-the-evaluator|評估評估器]]／[[16-sycophancy-is-trained-in|迎合是訓練出來的]]／[[27-error-bars-on-evals|誤差棒]]／[[01-rag-faithfulness|忠實度]]，皆為作者觀點），以及這張以 ACROBUSTER 統一風格圖像 Agent 產生的學習圖卡（作者原創）。**引據（工具）**：Artificial Analysis（artificialanalysis.ai，自述「對 AI 模型與 API 供應商的獨立分析：品質、價格、速度、延遲」）；Arena AI（arena.ai，自述「官方 AI 排名與 LLM 排行榜：聊天、比較、投票，社群以真實評估形塑公開排行榜」）——兩站之定位與量測面向以其官方頁面為準。**學術引據**：Chiang, Zheng, Sheng et al., "Chatbot Arena: An Open Platform for Evaluating LLMs by Human Preference," *ICML 2024*, arXiv:2403.04132, doi:10.48550/arXiv.2403.04132；Sharma, Tong, Korbak et al., "Towards Understanding Sycophancy in Language Models," *ICLR 2024*, arXiv:2310.13548, doi:10.48550/arXiv.2310.13548（DOI 經 OpenAlex 查核）。
:::

## 一句話帶走 · Takeaway

別問「哪個模型最強」，問「對我的任務、在我的約束下，哪個夠用」。排行榜是座標不是答案：客觀榜（品質/價/速/延遲）和群眾榜（投票/ELO）量的是不同東西，沒有共同的「最強」。它們給你候選集；你的任務＋約束（複雜度/成本/延遲/資料邊界/可複現）做決策。而且榜本身要被懷疑——平均分藏住你的切片、群眾票測的是討喜。唯一的權威，是在你自己的任務上量，挑夠用的最低檔。

::: en
Don't ask "which model is strongest," ask "which is good enough for my task, under my constraints." A leaderboard is a coordinate system, not an answer: objective boards (quality/price/speed/latency) and crowd boards (votes/ELO) measure different things, with no shared "strongest." They give you a shortlist; your task + constraints (complexity/cost/latency/data boundary/reproducibility) make the call. And the board itself must be distrusted — averages hide your slice, crowd votes measure likeability. The only authority is measuring on your own task, and picking the lowest tier that's good enough.
:::
