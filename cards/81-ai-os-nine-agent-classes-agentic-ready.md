---
id: "81"
slug: ai-os-nine-agent-classes-agentic-ready
tag: 研究觀點
title: AI OS 的九大類 Agent：填滿九格只是「組裝好」，不是「跑得起來」
title_en: "The Nine Agent Classes of an AI OS: Filling the Nine Slots Is 'Assembled,' Not 'Agentic-Ready'"
title_short: AI OS 九大類：組裝好≠跑得起來
summary: 我的觀點：一個「準備好跑 agent 的系統」可拆成四階段九大類組件——基礎設施、組裝代理、觸發、治理。但把九格填滿只是 assembled；真正 agentic-ready 還差兩件事：治理要縱貫每一階段（不是排在最後第九格），而且要補上這份清單沒有的 Context 與 Loop 兩維。
summary_en: "My view: a system ready to run agents decomposes into four stages, nine classes — infrastructure, assembly, triggering, governance. But filling the nine slots is only 'assembled'; truly agentic-ready needs two more things: governance running through every stage (not parked as the ninth slot), plus the two dimensions this list omits — Context and Loop."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/lesson-81-ai-os-nine-classes.png?v=1" alt="ACROBUSTER 學習圖卡：AI OS 四階段九大類 Agent 盤點——階段一基礎設施（①模型供應商②連接器 MCP）、階段二組裝代理（③系統指令 Skill④領域 Skill⑤Agent Skill⑥人設代理）、階段三觸發（⑦手動任務⑧排程代理）、階段四治理（⑨Hook 門禁）；右側紅箭頭標『治理要縱貫』穿越四階段；底部指出清單漏掉的兩維：＋Context（記憶/脈絡/provenance）與＋Loop（自我修正/跨 session 沉澱）" />
<figcaption>四階段九大類是好用的盤點表——但填滿九格只是「組裝好」。治理要縱貫、還缺 Context 與 Loop 兩維。<span class="en">Four stages, nine classes make a handy inventory — but filling the slots is only "assembled." Governance must run through, and Context + Loop are missing.</span></figcaption>
</figure>

**我的論點**：要判斷一個系統「準備好跑 agent 了沒」，可以把它拆成**四階段、九大類**組件。我用這張盤點表，然後指出它還差什麼。

      <p>
        <strong>階段一·基礎設施</strong>：① 模型供應商（大腦與推論算力）· ② 連接器 MCP（與外部資料/API 的橋）<br>
        <strong>階段二·組裝代理</strong>：③ 系統/指令 Skill（底層運行規則）· ④ 領域 Skill（專業知識與業務邏輯）· ⑤ Agent Skill（任務執行與工具操作）· ⑥ 人設代理（整合上述，定語氣/性格/角色）<br>
        <strong>階段三·觸發</strong>：⑦ 手動任務（人工單次發起）· ⑧ 排程代理（依時間/條件週期觸發）<br>
        <strong>階段四·治理</strong>：⑨ Hook 門禁（執行前後攔截、驗證、確保合規）
      </p>

這不是抽象分類——我自己的系統**九格全都在跑**：① 本地 claude-cli／ollama＋groq fallback 的模型梯；② zotero／context-mode／openclaw MCP；③ AGENTS/SOUL 指令層；④ 研究方法、文獻 RAG、論文等領域 Skill；⑤ 影片、知識圖、推 repo、交付驗證等 Agent Skill；⑥ 一隻有語氣的人設代理；⑦ 在聊天裡一句 `go` 手動發起；⑧ 每日定時的排程代理；⑨ 交付前擋豆腐/缺字的 Hook 門禁。

::: en
**My thesis.** To judge whether a system is "ready to run agents," decompose it into **four stages, nine classes**. I use this inventory, then point out what it still lacks. **Stage 1 · Infrastructure**: ① model provider (brains and inference), ② connectors / MCP (bridge to external data/APIs). **Stage 2 · Assembly**: ③ system/instruction Skill (base operating rules), ④ domain Skill (expertise and business logic), ⑤ Agent Skill (task execution and tool operation), ⑥ persona agent (integrating the above, setting tone/character/role). **Stage 3 · Triggering**: ⑦ manual task (human one-shot), ⑧ scheduled agent (periodic by time/condition). **Stage 4 · Governance**: ⑨ Hook gates (intercept, verify, ensure compliance before/after execution). This isn't abstract — my own system runs all nine: a local model ladder with cloud fallback; several MCP connectors; an instruction layer; domain Skills; Agent Skills; one persona agent with a voice; a one-word manual trigger in chat; a daily scheduled agent; and a Hook gate that blocks garbled text / missing glyphs before delivery.
:::

## 為什麼重要 · Why it matters

最該帶走的一句：**把九格填滿，只是「組裝好（assembled）」，不等於「跑得起來且不出事（agentic-ready）」。** 我對這份清單有兩個補充，都是「填格子」看不到的：

      <p>
        <strong>① 治理不該只是第九格。</strong> 把「Hook 門禁」排在階段四末端，暗示它是產完才把關的事後關卡。但驗證是<em>縱貫線</em>：模型選錯、檢索沒據、Skill 越權、排程誤觸——每一階段都要能被攔。真正的 agentic-ready，治理是穿過一到四的那條線，不是最後一格。<br>
        <strong>② 這份清單缺兩維：Context 與 Loop。</strong> 九大類講清楚了「靜態組裝」，卻沒講「跑起來怎麼不漂移」——缺<strong>Context 工程</strong>（記憶、脈絡、可追溯 provenance）和<strong>Loop</strong>（內迴圈自我修正＋外迴圈跨 session 沉澱 SOP）。沒有這兩維，組裝再完整，久跑也會失憶與漂移。
      </p>

這兩點接回本站同一條線：治理即[[13-self-correction-not-self-approval|不可自評]]、[[24-evaluate-the-evaluator|要評估評估者]]；而「能組裝 ≠ 能可信地運作」正是 [[80-agent-produces-courses-capability-and-discipline|能產≠可信地產]]的系統版，Context＋Loop 則是 [[55-four-engineering-mindsets|四大工程思維]]裡最常被組件清單漏掉的兩塊。

::: en
The one line to take away: **filling the nine slots is only "assembled," not "agentic-ready" (runs, and doesn't blow up).** I add two things the checklist can't show. **① Governance isn't just the ninth slot.** Parking "Hook gates" at the end of Stage 4 implies after-the-fact gatekeeping. But verification is a *through-line*: wrong model, ungrounded retrieval, over-reaching Skill, mis-fired schedule — every stage must be interceptable. In a truly agentic-ready system, governance is the line running through Stages 1–4, not the last box. **② The list omits two dimensions: Context and Loop.** The nine classes nail "static assembly" but not "how it avoids drifting once running" — missing **Context engineering** (memory, context, traceable provenance) and **Loop** (an inner loop of self-correction plus an outer loop that distills SOPs across sessions). Without these two, however complete the assembly, long runs lose memory and drift. These tie back to the site's throughline: governance is [[13-self-correction-not-self-approval|no self-approval]] and [[24-evaluate-the-evaluator|evaluating the evaluator]]; "assembled ≠ trustworthy in operation" is the system-level form of [[80-agent-produces-courses-capability-and-discipline|produce ≠ trustworthy produce]]; and Context + Loop are the two pieces component checklists most often drop from [[55-four-engineering-mindsets|the four engineering mindsets]].
:::

::: src
出處 Source：**作者原創的觀察、論述與解讀**——「填滿九格只是 assembled 非 agentic-ready」「治理應縱貫一到四階段非第九格」「此清單缺 Context 與 Loop 兩維」為作者論點，以及九大類對照作者自身 OpenClaw 系統的實例盤點，皆為作者原創；串接本站 [[13-self-correction-not-self-approval|不可自評]]／[[24-evaluate-the-evaluator|評估評估者]]／[[55-four-engineering-mindsets|四大工程思維]]／[[80-agent-produces-courses-capability-and-discipline|能產≠可信地產]] 亦為作者綜述。**框架性質**：「AI OS 四階段九大類 Agent（Agentic Ready System）」分類表，是作者在查閱論文與技術文件時自行整理、用來盤點系統組件的**工作框架**，非引自特定具名 talk／課程、亦非單一第三方 publication；作者不主張它是首創的學術名詞，本卡僅以它為被作者檢視與回應的對象。

**學術引據（佐證作者兩點批判的方向，非本卡論點的來源）**：作者的批判與 2025–26 年 agent 架構文獻一致——
① 治理應縱貫、非事後把關：Alenezi, *From Prompt-Response to Goal-Directed Systems: The Evolution of Agentic AI Software Architecture*（arXiv:2602.10479，治理設為 embedded 分層）；*A Capability Framework for Evaluating Agentic AI Platforms in Regulated Enterprises*（arXiv:2611.24039，control plane 包覆每一組件）；*Agentic Architecture of Information Systems — The AAM/5C Model*（arXiv:2610.30221，治理 built-in）。
② 缺 Context／Loop 兩維：*A Survey of Context Engineering for Large Language Models*（arXiv:2507.13334，CC BY 4.0）對應 Context；*Memory for Autonomous LLM Agents: Mechanisms, Evaluation, and Emerging Frontiers*（arXiv:2603.07670，write–manage–read loop + reflective self-improvement）對應 Loop。
「AI OS」此一框架於學術亦有對應：Mei et al., *AIOS: LLM Agent Operating System*（arXiv:2403.16971，kernel 內建 context manager 與 memory manager——正呼應「Context 不應被盤點漏掉」）。作者尚未逐篇精讀全文，此處引為方向性佐證，全部已存入作者 Zotero 待核。
:::

## 一句話帶走 · Takeaway

AI OS 的九大類（模型、MCP、三種 Skill、人設、手動、排程、Hook 門禁）是一張好用的盤點表——但填滿九格只是「組裝好」。要真的 agentic-ready，治理得縱貫每一階段、而不是末端第九格，還得補上清單沒列的 Context（記憶/可追溯）與 Loop（自我修正/跨 session 沉澱）。組裝完整 ≠ 跑得可信。

::: en
The nine agent classes of an AI OS (model, MCP, three kinds of Skill, persona, manual, scheduled, Hook gates) are a handy inventory — but filling the nine slots is only "assembled." To be truly agentic-ready, governance must run through every stage rather than sit as the final ninth box, and you must add what the list omits: Context (memory/traceability) and Loop (self-correction / cross-session distillation). Complete assembly ≠ trustworthy operation.
:::
