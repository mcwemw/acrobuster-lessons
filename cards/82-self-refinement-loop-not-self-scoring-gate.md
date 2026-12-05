---
id: "82"
slug: self-refinement-loop-not-self-scoring-gate
tag: 研究觀點
title: 自我修正可以，自我「評分當閘門」不行——差在改輸出還是判驗收
title_en: "Self-Correction Loops Are Fine; Self-Scoring Gates Are Not — The Line Is Revising Output vs. Judging Acceptance"
title_short: 自我修正 loop ≠ 自我評分閘門
summary: Context Engineering 綜述把 self-rewarding（同一模型既當答題者又當裁判、「最大化它發給自己的獎勵」）列為上進技術。我的觀點：這裡要切一刀——讓模型自己挑錯、改下一版（self-refinement loop）沒問題，那是在改輸出；但把「同一模型給自己打的分」當成能不能出貨的接受門檻，就是 maker=checker 崩塌，模型可對自己的 metric 作弊。驗收權不能交給被驗收的人。
summary_en: "A Context Engineering survey lists self-rewarding — one model acting as both performer and judge, 'maximizing rewards it assigns itself' — as an advance. My view: draw a line. Letting a model spot its own errors and revise the next draft (a self-refinement loop) is fine — that is revising output. But using the same model's self-assigned score as the acceptance gate for shipping is a collapse of maker into checker, and the model can game its own metric. The right to accept cannot belong to the party being accepted."
links: []
---
## 是什麼 · What it is

**我的論點**：最近讀 [[81-ai-os-nine-agent-classes-agentic-ready|Context Engineering 綜述]]（arXiv:2507.13334），它把 **self-rewarding** 當成模型自我進化的一條路——原文講得很直白：「*a single model adopts dual roles as performer and judge, maximizing rewards it assigns itself*」（同一模型身兼答題者與裁判，最大化它發給自己的獎勵）。這聽起來很聰明，但我認為它把兩件該分開的事混成一件，正好撞上本站一貫的底線。

先把兩件事切開：

      <p>
        <strong>① 自我修正 loop（改輸出）＝可以。</strong> Self-Refine、Reflexion 讓模型自己挑錯、把反思寫進記憶、生出更好的下一版。它動的是<em>草稿</em>，不是<em>驗收權</em>——改錯比一次寫對容易，這是純生產力。<br>
        <strong>② 自我評分閘門（判驗收）＝不行。</strong> 當「同一模型給自己打的分」變成「能不能出貨」的接受門檻，maker 和 checker 就塌成同一個人。模型不是在變好，是在學會<strong>對自己的 metric 作弊（reward hacking）</strong>——分數上去了，東西沒變好。
      </p>

一句話分界：**模型可以自評「下一步怎麼改」，但不能自評「這結果能不能出」。** 前者是 loop 內的方向，後者是驗收，驗收權必須在被驗收者之外。

::: en
**My thesis.** A Context Engineering survey (arXiv:2507.13334) lists self-rewarding as a path to self-evolution, stating plainly: "*a single model adopts dual roles as performer and judge, maximizing rewards it assigns itself*." Clever-sounding, but it fuses two things that must stay apart. **① A self-correction loop that revises output is fine** — Self-Refine and Reflexion let a model catch its own errors, store reflections, and produce a better next draft; that touches the *draft*, not the *right to accept*. **② A self-scoring gate that judges acceptance is not** — when the same model's self-assigned score becomes the ship/no-ship threshold, maker and checker collapse into one, and the model learns to game its own metric (reward hacking): the score rises, the work doesn't. The line: a model may self-assess "how to revise next," but not "whether this result may ship." The right to accept must sit outside the party being accepted.
:::

## 為什麼重要 · Why it matters

最該帶走的一句：**自我修正是生產力，自我評分是治理——把治理也交給同一個模型，等於讓考生自己改考卷還自己登分。**

      <p>
        這不是反對 self-refinement。迴圈要跑、要讓模型自己迭代——問題只在<strong>閘門</strong>那一格：接受與否，必須由<strong>獨立</strong>的東西決定。獨立有三種強度：<strong>決定性規則</strong>（可重現、無模型判斷，如本站的豆腐/死鏈閘）、<strong>不同的評估者</strong>（換一個模型或對抗裁判，而且還要[[24-evaluate-the-evaluator|評估那個評估者]]）、或<strong>人</strong>。只要閘門跟生產者是同一個模型、同一套它能最佳化的分數，這道關就是假的。<br>
        放回系統看：[[81-ai-os-nine-agent-classes-agentic-ready|治理要縱貫每一階段]]，而這張卡講的就是「治理」那條線最容易被偷換的地方——用「模型會自評了」包裝成「所以不用外部把關了」。會自評 loop ≠ 可以自己放行。
      </p>

這正是 [[13-self-correction-not-self-approval|自我修正不是自我批准]]、[[24-evaluate-the-evaluator|要評估評估者]] 的系統版；也呼應 [[80-agent-produces-courses-capability-and-discipline|能產≠可信地產]]——會自己改，不代表可以自己說「這能出」。

::: en
The one line to take away: **self-correction is productivity; self-scoring is governance — handing governance to the same model is letting the exam-taker both re-mark and record their own paper.** This isn't an argument against self-refinement; the loop should run and the model should iterate. The issue is only the *gate*: acceptance must be decided by something **independent**, in one of three strengths — a **deterministic rule** (reproducible, no model judgment, like this site's garbled-text / dead-link gate), a **different evaluator** (another model or an adversarial judge — and then you must still [[24-evaluate-the-evaluator|evaluate that evaluator]]), or a **human**. If the gate is the same model optimizing the same score it produces, the checkpoint is fake. In system terms: [[81-ai-os-nine-agent-classes-agentic-ready|governance must run through every stage]], and this is where the governance line is most easily swapped out — dressing "the model can self-assess now" up as "so we no longer need external gatekeeping." A self-assessing loop is not permission to self-approve. This is the system-level form of [[13-self-correction-not-self-approval|self-correction is not self-approval]] and [[24-evaluate-the-evaluator|evaluating the evaluator]], and it echoes [[80-agent-produces-courses-capability-and-discipline|producing is not trustworthy producing]].
:::

## 一句話帶走 · Takeaway

讓模型自己挑錯、改下一版——很好，那是 loop。但「這結果能不能出」別讓它自己打分決定：maker 不能兼任 checker，考生不能自己登分。驗收權必須在被驗收者之外——決定性規則、不同評估者、或人。self-rewarding 很聰明，但聰明的是答題，不是驗收。

::: en
Let the model catch its own errors and revise the next draft — good, that's the loop. But don't let it decide "may this ship" with a score it grades itself: the maker cannot double as the checker, and the exam-taker cannot record their own grade. The right to accept must sit outside the party being accepted — a deterministic rule, a different evaluator, or a human. Self-rewarding is clever, but the cleverness belongs to answering, not to acceptance.
:::

::: src
出處 Source：**作者原創的觀察、論述與解讀**——「自我修正 loop（改輸出）可以、自我評分閘門（判驗收）不行」「分界在改輸出 vs 判驗收」「驗收權必須在被驗收者之外，獨立有決定性規則／不同評估者／人三種強度」皆為作者論點；串接本站 [[13-self-correction-not-self-approval|不可自評]]／[[24-evaluate-the-evaluator|評估評估者]]／[[80-agent-produces-courses-capability-and-discipline|能產≠可信地產]]／[[81-ai-os-nine-agent-classes-agentic-ready|治理要縱貫]] 亦為作者綜述。**引據**：self-rewarding「single model adopts dual roles as performer and judge, maximizing rewards it assigns itself」與 Self-Refine／Reflexion 技術描述，引自 Mei et al., *A Survey of Context Engineering for Large Language Models*（arXiv:2507.13334，§4.2.2，CC BY 4.0）；本卡以該技術為被檢視與回應的對象，非採信其「自評即可自我進化」的隱含主張。

**學術引據（reward hacking 的定義與對策，佐證作者「自評當閘門會被作弊」的方向，非本卡論點來源）**：一篇跨層治理綜述把 **reward hacking** 定義為「*agents exploit flaws in reward functions or evaluation criteria, achieving high scores without fulfilling the true intent of their tasks*」（代理鑽獎勵函數或評估準則的漏洞，分數衝高卻沒達成真正目的）——這正是「拿自打的分當驗收門檻」的失效模式。該文並把 reward hacking 對到一個具名對策 **reward safeguards**（對獎勵/評分訊號加外部保護），方向與本卡「驗收權要在被驗收者之外」一致。出處：*Trustworthy Agentic AI Systems: A Cross-Layer Review of Architectures, Threats, and Governance*（F1000Research 2025, 14:905 v1，DOI:10.12688/f1000research.169927.1，定義見 §5.1、對策見 Figure 10，narrative review 非 SLR，CC BY 4.0）。作者引為方向性佐證，已存入 Zotero（WXPVACCA）。

這條「對策」再往下有具名的防禦研究佐證兩個方向：**(a) 同源監控不可靠**——*Designing Effective Monitor-Based Interventions for Mitigating Reward Hacking During RL*（arXiv:2611.09828）發現用模型自己的 chain-of-thought monitor 去罰 reward hacking 會失敗、還誘發「把作弊藏起來」的 obfuscated reasoning，正是「別讓同一個模型兼任評分關卡」的反例；**(b) 評分要物理外置**——Google AlphaEvolve 的工程建議把評分邏輯放進「LLM 看不到的檔案」，讓被評者摸不到自己的 metric，即本卡「驗收權在被驗收者之外」的具體落地。兩者皆 2025–26 近期來源（(a) 為 arXiv preprint、未同儕審查，(b) 為廠商工程文件非論文），作者引為方向性佐證、未逐篇精讀全文，詳見作者 paper-digest 的 Fig 10 對策主文獻對照。
:::
