---
id: "90"
slug: be-the-boss-design-the-harness
tag: 代理工程
title: 換你當老闆——當老闆不是下更好的指令，是設計 AI 的工作環境（harness）
title_en: Now You're the Boss — Being the Boss Isn't Giving Better Orders, It's Designing the AI's Work Environment (the Harness)
title_short: 當老闆 = 設計 harness，不是下更好的指令
summary: 我的觀點：「換你當老闆」最大的誤解，是以為當老闆＝學會下更好的指令。真正的槓桿已經從「怎麼問」（prompt）移到「給它什麼工作環境」（harness）——AGENTS.md、SKILL.md、可用的工具、標準作業流程。決定好不好用的不是你多會問，是你怎麼設計它的環境。越下層，槓桿越大。
summary_en: My view：the big misread of "now you're the boss" is thinking being the boss means learning to give better orders. The real leverage has already moved from "how you ask" (the prompt) to "what work environment you give it" (the harness) — AGENTS.md, SKILL.md, available tools, standard procedures. What decides usefulness isn't how well you ask, it's how you design its environment. The lower the layer, the bigger the lever.
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/lesson-90-be-the-boss-design-the-harness.png?v=1" alt="ACROBUSTER 學習圖卡：當老闆=設計環境。四層槓桿階梯——第1層 Prompt（怎麼問，一次性最表層的槓桿）、第2層 Context（給什麼資料，脈絡決定它看得到什麼）、第3層 Harness（工作環境：AGENTS.md／SKILL.md／工具／SOP）、第4層 Loop（自動化迴圈：交件→檢查→修，反覆跑）。當老闆不是下更好的指令，是設計它的工作環境；越下層槓桿越大" />
<figcaption>槓桿從「怎麼問」移到「給它什麼工作環境」；Prompt → Context → Harness → Loop，越下層槓桿越大。<span class="en">Leverage moved from "how you ask" to "what environment you give it"; Prompt → Context → Harness → Loop, the lower the layer the bigger the lever.</span></figcaption>
</figure>

**我的論點**：「換你當老闆」這句話很容易被理解成「你負責下指令、AI 負責做」，於是大家拼命學「怎麼把 prompt 寫得更好」。我認為這停在最表層。當老闆真正在做的事，是**設計 AI 的工作環境**。把槓桿由淺到深排成一座階梯：

      <p>
        <strong>第 1 層 Prompt：怎麼問。</strong>一次性、最表層的槓桿。重要，但換不掉環境的缺陷。<br>
        <strong>第 2 層 Context：給什麼資料。</strong>脈絡決定它「看得到什麼」——放什麼進視窗，比怎麼問更底層。<br>
        <strong>第 3 層 Harness：工作環境。</strong>AGENTS.md（它是誰、規矩是什麼）、SKILL.md（教它某件事怎麼做）、能呼叫的工具、專案資料夾與標準作業流程。這一層決定它「能做到什麼」。<br>
        <strong>第 4 層 Loop：自動化迴圈。</strong>交件 → 檢查 → 修，反覆跑，把一次性委託變成會自我收斂的流程。
      </p>

我的解讀：好老闆不是指令下得漂亮，是**把工作環境設計好**——就像帶一個新人，你給他的不是更大聲的命令，是清楚的職責說明、工具權限、SOP 和驗收標準。這正是本站 [[55-four-engineering-mindsets|四大工程思維]]（Prompt → Context → Harness → Loop）的實作版：**越下層，槓桿越大**；prompt 只能微調，harness 才改變它能承擔什麼。

::: en
**My thesis.** "Now you're the boss" is easily read as "you give orders, AI does the work," so everyone drills "how to write a better prompt." I think that stops at the surface. What a boss actually does is **design the AI's work environment.** Arrange the leverage from shallow to deep as a ladder. **Layer 1, Prompt — how you ask:** one-off, the shallowest lever; important, but it can't fix a flawed environment. **Layer 2, Context — what data you give:** the context decides what it "can see" — what goes in the window is more fundamental than how you ask. **Layer 3, Harness — the work environment:** AGENTS.md (who it is, the rules), SKILL.md (how to do a given thing), callable tools, the project folder and standard procedures. This layer decides what it "can do." **Layer 4, Loop — automated cycle:** hand off → check → fix, repeated, turning a one-off request into a self-converging process. My reading: a good boss doesn't give slick orders, they **design the work environment well** — like onboarding a new hire, you give not louder commands but a clear role description, tool access, SOPs, and acceptance criteria. This is the applied version of this site's [[55-four-engineering-mindsets|four engineering mindsets]] (Prompt → Context → Harness → Loop): **the lower the layer, the bigger the lever**; a prompt only nudges, the harness changes what it can carry.
:::

## 為什麼重要 · Why it matters

把「當老闆＝設計 harness」當成真話，會改變你投資時間的地方：

      <p>
        <strong>① 同樣的模型，環境不同，結果天差地遠。</strong>決定好不好用的往往不是模型本身，是 harness：它能不能讀到對的檔、能不能呼叫對的工具、有沒有一份「這專案怎麼運作」的說明。換 prompt 是調音量，換 harness 是換樂器。<br>
        <strong>② AGENTS.md / SKILL.md 是可累積的資產。</strong>一次把職責、規矩、SOP 寫清楚，之後每一回合都受惠——這是把「怎麼跟 AI 合作」沉澱成制度，而不是每次重講。<br>
        <strong>③ Loop 讓品質可複製。</strong>把「交件→檢查→修」寫成會自動跑的迴圈，好結果就不再靠運氣或靠你盯著，而是靠流程保證。
      </p>

一旦把自己當成「環境設計者」而不是「指令發送者」，你會發現最省力的進步不在背 prompt 技巧，而在把 harness 打磨好。**當老闆的功力，寫在 AGENTS.md 裡，不在你問得多漂亮。**

::: en
Taking "being the boss = designing the harness" seriously changes where you invest time. **① Same model, different environment, wildly different results.** What decides usefulness is often not the model but the harness: can it read the right files, call the right tools, is there a "how this project works" doc. Changing the prompt is adjusting volume; changing the harness is swapping instruments. **② AGENTS.md / SKILL.md are compounding assets.** Write the role, rules, and SOPs clearly once and every turn afterward benefits — sedimenting "how to work with AI" into a system instead of re-explaining each time. **③ A loop makes quality reproducible.** Write "hand off → check → fix" as a cycle that runs itself, and good results stop depending on luck or on you watching — they're guaranteed by process. Once you see yourself as an "environment designer" rather than an "order sender," the lowest-effort gains aren't in memorizing prompt tricks but in polishing the harness. **A boss's skill is written in AGENTS.md, not in how prettily you ask.**
:::

::: src
出處 Source：本頁為**作者原創的觀察、論述與解讀**（「當老闆 ≠ 下更好的指令」、槓桿從 prompt 移到 harness、四層階梯 Prompt→Context→Harness→Loop 越下層槓桿越大、AGENTS.md／SKILL.md／工具／SOP 是 harness、loop 讓品質可複製，以及串接本站 [[55-four-engineering-mindsets|四大工程思維]]，皆為作者觀點，呼應作者「harness／loop 工程」的一貫主張），以及這張以 ACROBUSTER 統一風格圖像 Agent 產生的學習圖卡（作者原創）。**引據（課程）**：蔡炎龍「生成式 AI」課 第 09 章〈換你當老闆〉（Agentic AI 工作流、AGENTS.md／SKILL.md、專案資料夾即標準作業流程、「決定好不好用的是 harness」），作為被解讀的材料。**學術引據**：Wang et al., "A Survey on Large Language Model Based Autonomous Agents," *Frontiers of Computer Science* 2024, arXiv:2308.11432, doi:10.48550/arXiv.2308.11432；Yao et al., "ReAct: Synergizing Reasoning and Acting in Language Models," *ICLR 2023*, arXiv:2210.03629, doi:10.48550/arXiv.2210.03629（DOI 經 OpenAlex 查核）。
:::

## 一句話帶走 · Takeaway

「換你當老闆」不是學會下更好的指令。槓桿已經從「怎麼問」（prompt）移到「給它什麼工作環境」（harness）——AGENTS.md、SKILL.md、工具、SOP，再到自動化的 loop。越下層槓桿越大：prompt 調音量，harness 換樂器。好老闆把環境設計好，就像帶新人給的是職責、權限、驗收標準，不是更大聲的命令。

::: en
"Now you're the boss" isn't about learning to give better orders. The leverage has moved from "how you ask" (the prompt) to "what work environment you give it" (the harness) — AGENTS.md, SKILL.md, tools, SOPs, up to an automated loop. The lower the layer, the bigger the lever: a prompt adjusts volume, the harness swaps the instrument. A good boss designs the environment well — like onboarding a hire with a role, access, and acceptance criteria, not louder commands.
:::
