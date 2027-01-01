---
id: "102"
slug: agentic-ai-security-new-trust-boundary
tag: 代理工程
title: 當 AI 會行動：Agentic AI 的新信任邊界
title_en: "When AI Acts: The New Trust Boundary of Agentic AI"
title_short: Agentic AI 的新信任邊界
summary: AI 從「回答」變成「行動」（用工具、記憶、自主決策），信任邊界就從輸出移到行為——而這個新邊界，還沒有硬體信任根那種偽造不了的硬錨。
summary_en: When AI shifts from answering to acting (tools, memory, autonomy), the trust boundary moves from output to behavior—and this new boundary still lacks the unforgeable hard anchor that a hardware root of trust provides.
links: [root-of-trust-needs-a-root, weakest-link-decides-the-ceiling, trust-must-extend-level-by-level, define-the-attacker-first, no-single-best-architecture]
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/lesson-102-agentic-ai-security-new-trust-boundary.png?v=1" alt="ACROBUSTER 學習圖卡：AI 會行動，邊界就變。四類代理威脅——Prompt Injection（間接注入，資料裡藏指令）、Excessive Agency（工具/權限/自主過多）、目標劫持・工具濫用（ASI01–03）、MAESTRO 七層威脅建模（給工具前先做）；硬體有物理信任根，AI agent 還沒有等價硬錨。" />
<figcaption>AI 一旦會行動，信任邊界就從「它說什麼」移到「它做什麼」；最小權限＋可稽核閘門，暫代 root of trust。<span class="en">Once AI can act, the trust boundary moves from what it said to what it did; least privilege plus auditable gates stand in as its root of trust.</span></figcaption>
</figure>

一個 **AI agent** ＝ LLM ＋ 工具（tools）＋ 記憶（memory）＋ 自主迴圈（它自己決定下一步）。當 AI 從「回答你」變成「替你行動」，它能呼叫 API、寫檔、送信、花錢——攻擊面也跟著從「生成壞內容」升級成「執行壞動作」。幾個已被盤點的核心威脅：

      <p>
        <span class="tag-fail">Prompt Injection（LLM01）</span>　攻擊者用精心設計的輸入操控模型；最危險的是<strong>間接注入</strong>——agent 讀進一段它以為是資料的外部內容，裡面藏了指令。<br>
        <span class="tag-fail">Excessive Agency（LLM06）</span>　過多功能 / 過多權限 / 過多自主：給的工具與權限超過任務所需，一次失誤就放大成真實損害。<br>
        <span class="tag-fail">Agent Goal Hijack / Tool Misuse / Identity & Privilege Abuse（ASI01–03）</span>　目標被劫持、工具被濫用、身分與權限被盜用；還有記憶投毒（memory poisoning）。
      </p>

威脅建模也換了框架：CSA 的 **MAESTRO** 把 agentic 系統拆成七層（基礎模型在最底），專門涵蓋自主性、多代理互動、對抗式 ML 與資料投毒——這些是 STRIDE 那種傳統框架接不住的。

::: en
An **AI agent** = LLM + tools + memory + an autonomy loop (it decides its own next step). When AI shifts from *answering you* to *acting for you*—calling APIs, writing files, sending mail, spending money—the attack surface upgrades from "generate bad content" to "execute bad actions." Core catalogued threats: <span class="tag-fail">Prompt Injection (LLM01)</span>—crafted inputs steering the model, most dangerously via *indirect injection*, where the agent reads external content it thinks is data but which hides instructions; <span class="tag-fail">Excessive Agency (LLM06)</span>—excessive functionality / permissions / autonomy, giving more tools and rights than the task needs so one slip amplifies into real harm; and <span class="tag-fail">Agent Goal Hijack / Tool Misuse / Identity & Privilege Abuse (ASI01–03)</span>, plus memory poisoning. Threat modeling changes too: CSA's **MAESTRO** decomposes an agentic system into seven layers (foundation model at the base), explicitly covering autonomy, multi-agent interaction, adversarial ML, and data poisoning—things traditional frameworks like STRIDE don't catch.
:::

## 為什麼重要 · Why it matters

這堂課前六張講的硬體信任根，其實是在替這一張鋪路（作者觀點）。把 HRoT 的原則映到 agent 世界，一一對上——但要誠實標出哪裡**斷掉**：

| HRoT 原則 | 映到 Agent | 成立 / 斷點 |
|---|---|---|
| [[root-of-trust-needs-a-root\|信任要有根]] | agent 需要不可偽造的身分與授權錨 | **斷點**：硬體根是物理硬不可偽造；agent 的身分錨目前是**軟的**（token/設定），可被竊用 |
| [[weakest-link-decides-the-ceiling\|最弱環節]] | agent 最弱的一環常是它**讀進來的 untrusted input** | 成立：間接注入＝那條沒防的路 |
| [[trust-must-extend-level-by-level\|驗證者也要被驗證]] | agent 的 guardrail / LLM-judge 本身可被 prompt 繞過 | 成立：驗證步驟本身是攻擊面 |
| [[define-the-attacker-first\|先定義攻擊者]] | 給工具前先用 MAESTRO 威脅建模 | 成立：先問威脅，再決定給多少 agency |
| [[no-single-best-architecture\|沒有最佳解]] | 最小權限、縮小 agency，從需求給最小工具集 | 成立：對應 LLM06 的根治——限制到剛好夠 |

核心缺口一句話：**硬體有物理上偽造不了的 root of trust；AI agent 還沒有等價的硬錨。** 它的「信任」目前靠程序性的沙箱、權限隔離、可稽核日誌、不可自評的驗證閘門撐著——這正是 trustworthy AI 的研究空間，也是我在做的事。

::: en
The first six cards on the hardware root of trust were really paving the way for this one (Author's view). Mapping HRoT principles onto agents, they line up—but mark honestly where they **break**: [[root-of-trust-needs-a-root|a root]] → an agent needs an unforgeable identity/authority anchor, but **breaks** because the hardware root is physically hard-unforgeable while the agent's anchor is currently *soft* (tokens/config) and can be stolen; [[weakest-link-decides-the-ceiling|weakest link]] → the agent's weakest link is often the *untrusted input it reads* (indirect injection is that open path); [[trust-must-extend-level-by-level|verify the verifier]] → the agent's guardrail / LLM-judge can itself be prompt-bypassed; [[define-the-attacker-first|define the attacker first]] → threat-model with MAESTRO before granting tools; [[no-single-best-architecture|no single best]] → least privilege, shrink agency to the minimal toolset, which is exactly LLM06's fix. The core gap in one line: **hardware has a physically unforgeable root of trust; an AI agent has no equivalent hard anchor yet.** Its "trust" currently rests on procedural sandboxing, privilege isolation, auditable logs, and non-self-approving verification gates—which is exactly the trustworthy-AI research space, and what I work on.
:::

::: src
出處 Source：威脅條目整理自 OWASP Top 10 for LLM Applications 2025（LLM01 Prompt Injection、LLM06 Excessive Agency）與 OWASP Top 10 for Agentic Applications（2025-12-09；ASI01 Agent Goal Hijack / ASI02 Tool Misuse / ASI03 Identity & Privilege Abuse）＋ OWASP Agentic Security Initiative「Threats and Mitigations」taxonomy；七層威脅建模為 CSA MAESTRO（2025）。課程主題「從硬體信任根到 Agentic AI 安全」取自吳孟益（熵碼科技 PUFsecurity）PUFacademy 課綱（2026/11/27）。HRoT↔agent 的逐項映射為作者觀點（Author's view）。
:::

## 一句話帶走 · Takeaway

AI 一旦會行動，信任邊界就從「它說了什麼」移到「它做了什麼」。在 agent 長出等價的硬錨之前，最小權限 ＋ 可稽核、不可自評的行為閘門，就是它暫代的 root of trust。

::: en
Once AI can act, the trust boundary moves from "what it said" to "what it did." Until an agent grows an equivalent hard anchor, least privilege plus auditable, non-self-approving behavior gates are its stand-in root of trust.
:::
