---
id: "100"
slug: define-the-attacker-first
tag: 硬體安全
title: 先定義攻擊者，再決定防護：Attack Potential 與從需求倒推
title_en: "Define the Attacker First, Then Decide Defense: Attack Potential and Reasoning Backward from Needs"
title_short: 先定義攻擊者
summary: 安全不是「越多越好」，而是先畫出威脅模型與攻擊成本，讓攻擊成本大於資產價值就夠；別先選了一個方案再去找它能解什麼需求。
summary_en: Security isn't "more is better"; first draw the threat model and attack cost, aiming only to make attack cost exceed asset value—don't pick a solution first and then hunt for a need it fits.
links: [weakest-link-decides-the-ceiling, trust-must-extend-level-by-level, no-single-best-architecture]
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/lesson-100-define-the-attacker-first.png?v=1" alt="ACROBUSTER 學習圖卡：先定義攻擊者。三級攻擊者（Remote 只能網路/軟體、Local 拿得到板子、Lab 有設備與樣品）各配對應防護；設計目標＝讓攻擊成本大於資產價值。" />
<figcaption>先定義攻擊者與資產再決定防護；讓攻擊成本大於資產價值就夠。<span class="en">Define attacker and assets first; making attack cost exceed asset value is enough.</span></figcaption>
</figure>

防護不能憑感覺堆。第一步是**定義攻擊者**，按能力分級，每一級配對應的防護：

| 攻擊者 | 能力 | 典型手法 | 對應防護 |
|---|---|---|---|
| Remote SW | 只能透過網路/軟體接觸 | Exploit、Malware、Rollback | Isolation、Secure Boot、Anti-Rollback |
| Local / Board | 拿得到板子、碰得到接腳 | JTAG/UART、Bus sniffing、Glitch | Debug Lock、Bus 加密、Anti-FI |
| Lab / Invasive | 有設備、時間與多顆樣品 | De-cap、FIB、Probing、DPA | Shielding、Masking、Invisible OTP |

防到哪一級，靠 **Attack Potential** 量化：ISO/IEC 18045 用五個因素估一次攻擊的難度——Elapsed Time、Expertise、Knowledge of TOE、Window of Opportunity、Equipment（Common Criteria 的 AVA_VAN 據此評等）。設計目標只有一句：**讓攻擊成本 > 資產價值。** 不是做到無法攻破（不存在），而是讓攻破不划算。

::: en
Defense can't be piled on by feel. Step one is **defining the attacker**, graded by capability, each tier paired with its defense: *Remote SW* (network/software only; exploit, malware, rollback → isolation, secure boot, anti-rollback), *Local/Board* (has the board, touches the pins; JTAG/UART, bus sniffing, glitch → debug lock, bus encryption, anti-FI), *Lab/Invasive* (equipment, time, many samples; de-cap, FIB, probing, DPA → shielding, masking, invisible OTP).

How far you defend is quantified by **Attack Potential**: ISO/IEC 18045 estimates one attack's difficulty from five factors—Elapsed Time, Expertise, Knowledge of the TOE, Window of Opportunity, Equipment (Common Criteria's AVA_VAN rates on this). The design goal is one line: **make attack cost exceed asset value.** Not unbreakable (no such thing)—just not worth breaking.
:::

## 為什麼重要 · Why it matters

這堂課最反直覺、也最可遷移的一句：**先列出資產與認證目標，再選架構；不要先選 IP 再找需求。** 從應用倒推——IoT 要低成本低功耗、Payment 要高等級認證——需求決定你該防到哪一級，而不是先愛上一個方案。

這正是我做系統設計的紀律（作者觀點）：先定義「要防什麼失效 / 要滿足什麼目標」，再選工具。把 security 換成任何工程決策都成立——先選了技術（某個 RAG 框架、某個 agent pipeline）再去找它能解的問題，就會過度設計一堆沒人需要的防護，同時漏掉真正的威脅。**先問威脅模型，不要先問型錄。**

::: en
The course's most counter-intuitive, most portable line: **list assets and certification targets first, then choose architecture; don't pick the IP first and hunt for a need.** Reason backward from the application—IoT wants low cost/power, Payment wants high-assurance certification—the need decides how far you defend, not your attachment to a solution.

This is exactly my system-design discipline (Author's view): define "what failure to prevent / what goal to meet" first, then choose tools. Swap security for any engineering decision and it holds—pick the tech first (some RAG framework, some agent pipeline) and then look for a problem it solves, and you over-engineer defenses no one needs while missing the real threat. **Ask the threat model first, not the catalog.**
:::

::: src
出處 Source：威脅模型分級、Attack Potential（ISO/IEC 18045 五因素、CC AVA_VAN）、「從需求倒推架構」整理自吳孟益（熵碼科技 PUFsecurity）PUFacademy 課程 Part 01、03（陽明交大，2026/11/27）。工程決策類比為作者觀點（Author's view）。
:::

## 一句話帶走 · Takeaway

先定義攻擊者與資產，讓攻擊成本大於資產價值就夠；別先選方案再找需求——先問威脅模型，不要先問型錄。

::: en
Define attacker and assets first; making attack cost exceed asset value is enough. Don't pick a solution then find a need—ask the threat model, not the catalog.
:::
