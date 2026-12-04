---
id: "80"
slug: agent-produces-courses-capability-and-discipline
tag: 研究觀點
title: Agent 會產課了——問題不在「能不能」，在「可不可信」
title_en: "Agents Can Produce Courseware Now — the Question Isn't 'Can They' but 'Can You Trust It'"
title_short: Agent 產課：能產≠可信地產
summary: 我的觀點：一個 agent 已能從一句概念一條龍產出可發佈的課（查證→原創論述→風格圖卡→建站）。但「能產課」不等於「能可信地產課」。能被商品化的是「產」，護城河是把課和教育 slop 分開的三道紀律：作者原創、獨立驗證、可追溯。自動化該自動化 Maker，人守觀點與授權。
summary_en: "My view: an agent can already take a one-line concept end-to-end to a publishable lesson (research → original argument → styled figure → built site). But 'can produce courseware' is not 'can produce trustworthy courseware.' What's commoditized is the producing; the moat is the three disciplines that separate a lesson from educational slop: author-original stance, independent verification, traceable provenance. Automate the Maker; humans hold stance and authorization."
links: []
---
## 是什麼 · What it is

**我的論點**：這張卡和 [[79-debug-democratized-not-verification|Debug 能力民主化]] 互為表裡。那張講「AI 下放了修 code 的勇氣、沒下放判斷」；這張把同一條線拉高一層——**當 agent 把「產課」這件事也自動化了，一樣的陷阱會再出現一次。**

先承認能力是真的。產一張課卡的完整管線，已經可以一條龍跑完：

      <p>
        <strong>① 選題</strong>：一句對話裡的概念。<br>
        <strong>② 查證</strong>：搜尋＋文獻庫，找定位、分層、實證。<br>
        <strong>③ 原創論述</strong>：寫成作者論點，第三方只當引據、不當骨架。<br>
        <strong>④ 風格圖卡</strong>：用固定視覺規格產出一致的學習圖。<br>
        <strong>⑤ 建站＋驗證</strong>：生成靜態頁、掃豆腐與死鏈、截圖複驗。
      </p>

從一句話到可發佈的課，中間不必人逐字敲。**「Agent 會產課」已經成立，不是未來式。**

::: en
**My thesis.** This card and [[79-debug-democratized-not-verification|Democratized Debugging]] are two sides of one coin. That one says AI handed out the courage to change code but not the judgment; this one lifts the same line one level — **when an agent automates "producing courseware" too, the same trap recurs.** Grant that the capability is real. The full pipeline for a lesson card can already run end-to-end: **① pick a topic** from a line of conversation; **② research** via search + a reference library for positioning, tiers, evidence; **③ an original argument** written as the author's thesis, third parties as citation not skeleton; **④ a styled figure** from a fixed visual spec for consistency; **⑤ build + verify** — generate the static page, scan for tofu and dead links, screenshot-check. From one sentence to a publishable lesson, with no human typing each word. **"Agents can produce courseware" is present tense, not future.**
:::

## 為什麼重要 · Why it matters

最該帶走的一句：**「能產課」≠「能可信地產課」。** 能被商品化、人人很快都有的是「產」——一鍵生課的工具明年滿街都是。真正稀缺、拉得開差距的，是把一張課和**教育版 slop** 分開的三道紀律：

      <p>
        <strong>① 作者原創</strong>：卡上的論點真的是作者的觀察與解讀，不是把第三方內容換句話說。觀點一旦自動化掉，產的就是轉述。<br>
        <strong>② 獨立驗證</strong>：無豆腐、無死鏈、引據可解析——而且<strong>不由產出者自評</strong>。<br>
        <strong>③ 可追溯</strong>：每句主張能追回來源，每張圖能從生成器重現。查不到來源的漂亮句子，就是風險。
      </p>

這三道正是本站一路在守的同一件事：[[13-self-correction-not-self-approval|自我修正不是自我感覺良好]]、[[24-evaluate-the-evaluator|評估那個評估者]]、[[28-already-testing-badly-silent-failures|你可能已經在很糟地測試]]、[[53-tests-are-the-spec-you-own-what-you-merge|你 merge 的東西你負責]]。

所以自動化的正確切法，不是把人移出迴圈，是把人**往上移**（這是 [[55-four-engineering-mindsets|Loop 工程]]的核心）：**自動化 Maker，人守 Checker 與授權。** 機械步驟（查證、草稿、圖卡、建站、決定性閘）交給 agent；但有兩處**不可下放**——給出「作者論點」的那一下，和「對外發佈」的那一下。把這兩處也自動化掉，就是把「產課」做成了全自動的 slop 工廠。能商品化的是產，**護城河是可信地產。**

::: en
The one line to take away: **"can produce courseware" ≠ "can produce trustworthy courseware."** What gets commoditized — what everyone soon has — is the producing; one-click course generators will be everywhere next year. What stays scarce and opens a gap is the three disciplines separating a lesson from **educational slop**: **① author-original** — the argument is genuinely the author's observation and reading, not third-party content reworded; automate the stance away and you produce paraphrase; **② independent verification** — no tofu, no dead links, citations that resolve, and **not self-graded by the producer**; **③ traceable** — every claim traces to a source, every figure regenerates from its generator; a pretty sentence with no source is a risk. These are the site's one throughline: [[13-self-correction-not-self-approval|self-correction isn't self-approval]], [[24-evaluate-the-evaluator|evaluate the evaluator]], [[28-already-testing-badly-silent-failures|you may already be testing badly]], [[53-tests-are-the-spec-you-own-what-you-merge|you own what you merge]]. So the right way to automate isn't to remove the human from the loop but to move them **up** it (the core of [[55-four-engineering-mindsets|loop engineering]]): **automate the Maker, let humans hold the Checker and the authorization.** Hand the mechanical steps — research, draft, figure, build, deterministic gates — to the agent; but two things **can't be delegated**: issuing the "author's thesis," and the "publish externally" call. Automate those two away too and you've built a fully automatic slop factory for courseware. Producing is commoditized; **trustworthy producing is the moat.**
:::

::: src
出處 Source：本頁為**作者原創的觀察、論述與解讀**——「agent 已能一條龍產課」「能產≠能可信地產」「護城河＝作者原創／獨立驗證／可追溯三紀律」「自動化 Maker、人守觀點與授權兩處不可下放」皆為作者論點，非引述；與 [[79-debug-democratized-not-verification|79]] 互為表裡、串接本站 [[13-self-correction-not-self-approval|不可自評]]／[[24-evaluate-the-evaluator|評估評估者]]／[[28-already-testing-badly-silent-failures|silent failure]]／[[53-tests-are-the-spec-you-own-what-you-merge|你負責所 merge]]／[[55-four-engineering-mindsets|Loop 工程]] 亦為作者綜述。本卡的「一條龍產課」描述取自作者自身工作流的實作觀察（概念→查證→原創卡→風格圖卡→build→站），非外部來源。
:::

## 一句話帶走 · Takeaway

Agent 已經會產課了——這不稀奇，明年人人都有。稀奇的是把課和教育 slop 分開的三道紀律：作者原創、獨立驗證、可追溯。自動化要自動化 Maker、人守觀點與授權；把「給觀點」和「對外發佈」也自動化掉，就只是全自動 slop。能產是能力，**可信地產才是護城河。**

::: en
Agents can produce courseware now — unremarkable; everyone will have it next year. What's remarkable is the three disciplines separating a lesson from educational slop: author-original, independent verification, traceability. Automate the Maker, let humans hold stance and authorization; automate "giving the stance" and "publishing" away too and it's just automatic slop. Producing is a capability; **trustworthy producing is the moat.**
:::
