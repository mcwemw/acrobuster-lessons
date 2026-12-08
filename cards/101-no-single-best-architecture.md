---
id: "101"
slug: no-single-best-architecture
tag: 硬體安全
title: 架構沒有最佳解：S1–S4 的取捨，與認證作為共同語言
title_en: "No Single Best Architecture: The S1–S4 Trade-off, and Certification as a Shared Language"
title_short: 架構沒有最佳解
summary: HRoT 架構 S1–S4 在彈性、隔離強度與複雜度之間取捨，沒有通用最佳解；而認證不是終點，是讓客戶相信你設計的共同語言。
summary_en: HRoT architectures S1–S4 trade flexibility, isolation strength, and complexity—no universal best; and certification isn't the finish line but a shared language for others to trust your design.
links: [define-the-attacker-first, unknown-secret-protects-known-secret, root-of-trust-needs-a-root]
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/lesson-101-no-single-best-architecture.png?v=1" alt="ACROBUSTER 學習圖卡：架構沒有最佳解。HRoT 架構 S1（discrete cryptos，彈性高要另建）、S2（Secure CPU＋Mailbox，主動 HRoT）、S3（FSM，攻擊面最小彈性受限）、S4（Secure CPU+，最完整最複雜）依需求取捨；認證＝共同的信任語言。" />
<figcaption>架構沒有萬用最佳，只有對需求最對的取捨；認證讓別人能獨立相信你的設計。<span class="en">No universal best architecture, only the trade-off right for your needs; certification lets others independently trust your design.</span></figcaption>
</figure>

同一個 HRoT 目標，有四種架構，沿「彈性 ↔ 隔離強度 ↔ 複雜度」這條軸攤開：

| | 做法 | 好 | 代價 |
|---|---|---|---|
| **S1** | Discrete cryptos 共用 system bus | 彈性高 | Key protection 與 Secure CPU 要另建 |
| **S2** | Secure CPU + Mailbox 建主動式 secure subsystem | 主動 HRoT、金鑰隔離 | Secure CPU + ROM/RAM/Flash 為必須 |
| **S3** | FSM coprocessor，固定功能 | 成本低、攻擊面最小 | 功能由 FSM 固定、彈性受限 |
| **S4** | 強化 Secure CPU+ for trusted apps | 可跑完整安全應用、資產保護 | 複雜度最高、近似 SoC |

選哪個，從應用倒推：IoT/MCU 常落 S3，Consumer/Edge AI 落 S2，Payment/SE 要 S4。**沒有單一最佳架構，只有對你的應用、資產與認證目標最合適的取捨。**

最後一步常被當終點、其實是起點：**認證**。FIPS 140-3（Crypto Module）、NIST ESV（熵源，依 SP 800-90B）、Common Criteria（EAL / AVA_VAN）、SESIP（IoT）、PSA Certified（Arm 生態）、ISO/SAE 21434（車用）——它們不是蓋章了事，而是**讓客戶相信你的設計的共同語言**。

::: en
One HRoT goal, four architectures, spread along "flexibility ↔ isolation strength ↔ complexity": **S1** (discrete cryptos on a shared system bus; flexible, but key protection and a secure CPU must be built separately), **S2** (secure CPU + mailbox for an active secure subsystem; active HRoT and key isolation, but a secure CPU + ROM/RAM/Flash is mandatory), **S3** (an FSM coprocessor with fixed function; low cost and smallest attack surface, but function is frozen by the FSM), **S4** (a powerful secure CPU+ for trusted apps; runs full security applications and protects assets, but highest complexity, SoC-like). Choose by reasoning backward from the application—IoT/MCU often lands on S3, Consumer/Edge AI on S2, Payment/SE needs S4. **There is no single best architecture, only the trade-off best fitting your application, assets, and certification target.**

The step often treated as the finish line is really the start: **certification**. FIPS 140-3 (crypto module), NIST ESV (entropy source, per SP 800-90B), Common Criteria (EAL / AVA_VAN), SESIP (IoT), PSA Certified (Arm ecosystem), ISO/SAE 21434 (automotive)—not a rubber stamp, but a **shared language that lets customers trust your design.**
:::

## 為什麼重要 · Why it matters

兩個可遷移的點。其一，**「沒有單一最佳解」是誠實的工程立場**（作者觀點）——跟選模型、選 pipeline 一樣，問的不是「哪個最強」，而是「對這個應用、這份資產、這個約束，哪個取捨最對」。追求一個萬用神方案，通常是還沒把需求想清楚。這和機器學習的 **No Free Lunch 定理**（Wolpert & Macready, 1997）**精神**一致；但別把它當成嚴格等同——NFL 講的是「對所有問題平均」沒有常勝演算法，並**不**保證對你手上這個特定問題誰優誰劣。它支持「別迷信萬用最佳」的態度，不是幫你免去「針對需求實測」。

其二，**認證 = 可信的共同語言**。一個設計再安全，若只有你自己知道它安全，對外就不可信；要有一套第三方、可查證、別人看得懂的評等，信任才傳得出去。這跟可信 AI 要「可稽核、可回溯、決定性閘門」是同一件事——**信任要能被別人獨立驗證，不是你說了算。**

::: en
Two portable points. First, **"no single best" is an honest engineering stance** (Author's view)—as with picking a model or a pipeline, the question isn't "which is strongest" but "which trade-off fits *this* application, asset, and constraint." Chasing one universal super-solution usually means the requirements aren't yet clear. This echoes the *spirit* of machine learning's **No Free Lunch theorem** (Wolpert & Macready, 1997)—but don't treat it as a strict identity: NFL says no algorithm wins when *averaged over all problems*, and does **not** guarantee which is better on the specific problem in front of you. It backs the stance "don't fetishize a universal best," not a license to skip testing against your actual need.

Second, **certification = a shared language of trust.** However secure a design, if only you know it's secure, it isn't trustworthy to anyone else; trust travels only through a third-party, verifiable, legible rating. This is the same thing trustworthy AI wants—auditable, traceable, deterministic gates—**trust must be independently verifiable by others, not asserted by you.**
:::

::: src
出處 Source：HRoT 架構 S1–S4 取捨、「從應用倒推」、認證標準（FIPS 140-3 / NIST ESV / Common Criteria / SESIP / PSA Certified / ISO-SAE 21434）整理自吳孟益（熵碼科技 PUFsecurity）PUFacademy 課程 Part 03（陽明交大，2026/11/27）。工程立場與可信 AI 類比為作者觀點（Author's view）。另見 [[define-the-attacker-first|先定義攻擊者]]。
:::

## 一句話帶走 · Takeaway

架構沒有萬用最佳解，只有對你需求最對的取捨；而認證是讓別人能獨立相信你設計的共同語言——信任不是你說了算。

::: en
No universal best architecture, only the trade-off right for your needs; and certification is the shared language that lets others independently trust your design—trust isn't yours to assert alone.
:::
