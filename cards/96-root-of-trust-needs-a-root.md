---
id: "96"
slug: root-of-trust-needs-a-root
tag: 硬體安全
title: 信任要有一個軟體偽造不了的起點
title_en: "Trust Needs a Root Software Can't Forge"
title_short: 信任的硬體起點
summary: 純軟體防護有天花板——補一層，攻擊者就往下一層走；信任鏈最終得錨在一個不可被軟體自行偽造的硬體起點。
summary_en: Software-only defense has a ceiling—patch one layer and the attacker drops to the next; the chain of trust must anchor in a hardware root that software cannot forge by itself.
links: [weakest-link-decides-the-ceiling, unknown-secret-protects-known-secret, trust-must-extend-level-by-level]
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/lesson-96-root-of-trust-needs-a-root.png?v=1" alt="ACROBUSTER 學習圖卡：信任要有根。SW（App/OS/Cloud，你補強的這層）、FW（韌體/Boot，攻擊者往下走）、HW（SoC/信任根，最後落到晶片）、錨（軟體偽造不了的起點，信任鏈的底）。" />
<figcaption>補一層，攻擊者就往下一層走；信任鏈的底要是軟體改不了的硬體根。<span class="en">Patch one layer and the attacker drops to the next; the bottom of the trust chain must be a hardware root software can't alter.</span></figcaption>
</figure>

一個系統分成三層：**SW**（App / OS / Cloud）、**FW**（韌體 / Boot）、**HW**（SoC / 類比 / 數位）。直覺會以為把上層補好就安全了，但攻擊者不遵守你的分層——你把 SW 補強，他就打 FW；你鎖住 FW，他就上實體攻擊打 HW。防護越強，攻擊者越往底層走。

**硬體信任根（Hardware Root of Trust, HRoT）**就是那個最底層的錨點：一個軟體無法自行偽造、也無法事後竄改的信任起點。身分、金鑰、安全啟動，最後都要落到這個硬體起點上，因為上層的任何「我是可信的」宣稱，都需要一個它自己偽造不了的東西來背書。

::: en
A system splits into three layers: **SW** (App / OS / Cloud), **FW** (firmware / boot), **HW** (SoC / analog / digital). Intuition says securing the top layer is enough, but attackers don't respect your layering—harden the SW and they hit the FW; lock the FW and they mount physical attacks on the HW. The stronger the defense, the lower the attacker goes.

A **Hardware Root of Trust (HRoT)** is that bottom-layer anchor: a starting point of trust that software can neither forge on its own nor tamper with after the fact. Identity, keys, and secure boot all ultimately rest on this hardware root, because any upper-layer claim of "I am trustworthy" needs something it cannot itself fabricate to vouch for it.
:::

## 為什麼重要 · Why it matters

這跟我在做的**可信 AI（trustworthy AI）**是同一個結構問題：一條信任鏈，強度由它最底層的錨點決定。RAG 答案說「我有據」、agent 說「我照規則做了」——這些宣稱都需要一個系統自己偽造不了的東西來背書，否則就只是 <span class="tag-warn">聽起來可信</span>。硬體給的是一個物理上偽造不了的根；在純軟體 / AI 系統裡，對應的是**可稽核、可回溯、不可自評**的驗證錨點。但要誠實區分：硬體的根是物理/密碼學**硬**不可偽造，AI 的錨是程序性**軟**約束——模型仍可能偽造自己的 audit trail，除非被外部獨立錨定。**這是結構類比，不是等同。** 兩邊共享的教訓是：**信任不能是自己宣稱的，要能追回一個它無法竄改的起點。**

::: en
This is the same structural problem as the **trustworthy AI** work I do: a chain of trust is only as strong as its lowest anchor. A RAG answer saying "I'm grounded," an agent saying "I followed the rules"—these claims all need something the system cannot itself forge to back them, or they are merely <span class="tag-warn">plausible-sounding</span>. Hardware gives a physically unforgeable root; in a software/AI system the counterpart is an **auditable, traceable, non-self-approving** verification anchor. But distinguish honestly: the hardware root is *hard*—physically/cryptographically unforgeable—while the AI anchor is a *soft*, procedural constraint; the model can still fabricate its own audit trail unless externally anchored. **This is a structural analogy, not an identity.** The shared lesson is: **trust cannot be self-asserted—it must trace back to a starting point it cannot tamper with.**
:::

::: src
出處 Source：概念整理自吳孟益（熵碼科技 PUFsecurity）PUFacademy 課程「從硬體信任根到 Agentic AI 安全」Part 01–02（陽明交大，2026/11/27）。可信 AI 的類比為作者觀點（Author's view）。
:::

## 一句話帶走 · Takeaway

補一層，攻擊者就往下一層走。信任鏈的底，一定要是一個軟體偽造不了、也改不了的硬體起點。

::: en
Patch one layer and the attacker drops to the next. The bottom of a chain of trust must be a hardware root that software can neither forge nor alter.
:::
