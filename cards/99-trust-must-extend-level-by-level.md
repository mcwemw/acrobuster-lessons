---
id: "99"
slug: trust-must-extend-level-by-level
tag: 硬體安全
title: 信任要逐級延伸：Secure Boot 與驗證流程本身的脆弱
title_en: "Trust Must Extend Level by Level: Secure Boot and the Fragility of Verification Itself"
title_short: 信任逐級延伸
summary: 信任不是從外部 Flash 開始，而是從不可變 ROM 逐級往上驗——每一級驗過下一級才交出執行權；但 ROM 的錯誤無法修補，驗證流程本身也可能被干擾。
summary_en: Trust starts not from external flash but from immutable ROM, verifying upward level by level—each stage hands off only after verifying the next. Yet a ROM bug can't be patched, and the verification itself can be glitched.
links: [root-of-trust-needs-a-root, weakest-link-decides-the-ceiling, define-the-attacker-first]
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/lesson-99-trust-must-extend-level-by-level.png?v=1" alt="ACROBUSTER 學習圖卡：信任逐級延伸。從不可變 ROM（含 Root Key digest）驗 Bootloader、Bootloader 驗 Firmware，逐級交棒；風險＝ROM 錯不可修補、驗證流程本身也被攻擊。" />
<figcaption>信任從不可變起點逐級往上驗；別只信結果——驗證那一刻本身也會被攻擊。<span class="en">Trust verifies upward from an immutable root; don't just trust the result—the moment of verification is attackable too.</span></figcaption>
</figure>

**Chain of Trust**：開機時信任要逐級延伸。不可變 **ROM**（內含 Root Public Key digest）驗 **Bootloader** 的簽章，Bootloader 驗 **Firmware**，每一級**只在驗證下一級成功後**才移交執行權。信任不是從可被替換的 external flash 開始，而是從改不了的 Immutable ROM / HRoT 開始。

但這條鏈有兩個致命角落：

      <p>
        <span class="tag-fail">Immutable 是優點也是風險</span>　ROM 的錯誤會跟著晶片一輩子。<strong>Fusée Gelée（2018）</strong>：Tegra X1 Boot ROM 的 USB 復原模式漏洞，讓攻擊者在驗證前就能執行程式碼，而且 ROM 無法更新、已出貨晶片無法修補。<br>
        <span class="tag-fail">驗證流程本身會被干擾</span>　<strong>Xbox 360 Reset Glitch（2011）</strong>：在 hash 比對的瞬間對 CPU 送出 reset 脈衝，讓比對結果被誤判為成功，未簽章的程式碼因此得以執行。
      </p>

所以設計守則是：ROM 程式最小化、關鍵比對做兩次、加入 Anti-FI（fault injection）偵測。**Secure Boot 不是終點——「驗證」這個動作本身，也在攻擊面裡。**

::: en
**Chain of Trust**: at boot, trust extends level by level. Immutable **ROM** (holding the Root Public Key digest) verifies the **Bootloader**'s signature, the Bootloader verifies the **Firmware**, and each stage hands off execution *only after* verifying the next. Trust begins not from replaceable external flash but from unalterable Immutable ROM / HRoT.

But the chain has two fatal corners: <span class="tag-fail">immutability is both strength and risk</span>—a ROM bug lives with the chip forever (**Fusée Gelée, 2018**: a USB recovery-mode flaw in the Tegra X1 Boot ROM let attackers run code *before* verification, and the ROM could not be updated—shipped chips are unpatchable); and <span class="tag-fail">the verification itself can be disturbed</span> (**Xbox 360 Reset Glitch, 2011**: a reset pulse to the CPU at the instant of hash comparison made the result misread as success, letting unsigned code run). Hence the design rules: minimize ROM code, do critical comparisons twice, add Anti-FI (fault-injection) detection. **Secure Boot is not the finish line—the act of "verifying" is itself part of the attack surface.**
:::

## 為什麼重要 · Why it matters

兩個教訓直接可搬：**不可變的東西，錯了就改不了**——所以最底層那段要極小、極簡、極可驗。這跟工程裡「越底層、越難回退的決定，越要先驗清楚」完全同構（作者觀點）。

更深的一條是：**別只信任結果，要防驗證過程被干擾。** Reset glitch 沒有破解密碼學，它攻擊的是「比對那一瞬間」。對應到 AI 系統——一個 LLM-as-judge 的驗證閘門，若它本身可被 prompt 繞過、或在邊界情況靜默放行，那驗證就是裝飾。**驗證者自己也要被驗證（evaluate the evaluator），否則信任鏈從它身上斷掉。**

::: en
Both lessons port directly. **What's immutable can't be fixed once wrong**—so the lowest stage must be tiny, simple, highly verifiable. This is isomorphic to the engineering rule that the lower and less-reversible a decision, the more you verify it up front (Author's view).

The deeper one: **don't just trust the result—defend the verification from being disturbed.** The reset glitch broke no cryptography; it attacked the *instant of comparison*. In AI terms—an LLM-as-judge gate that can itself be prompt-bypassed or silently passes edge cases is mere decoration. **The verifier must itself be verified (evaluate the evaluator), or the chain of trust snaps right there.**
:::

::: src
出處 Source：Chain of Trust / Secure Boot 與 Fusée Gelée（2018）、Xbox 360 Reset Glitch（2011）案例整理自吳孟益（熵碼科技 PUFsecurity）PUFacademy 課程 Part 02（陽明交大，2026/11/27）；兩案例為公開已知漏洞。AI 驗證器類比為作者觀點（Author's view）。另見 [[root-of-trust-needs-a-root|信任的硬體起點]]。
:::

## 一句話帶走 · Takeaway

信任要從改不了的起點逐級往上驗；但別只信結果——「驗證」那一刻本身也會被攻擊，所以驗證者自己也得被驗證。

::: en
Trust verifies upward from an unalterable root; but don't just trust the result—the moment of verification is itself attackable, so the verifier too must be verified.
:::
