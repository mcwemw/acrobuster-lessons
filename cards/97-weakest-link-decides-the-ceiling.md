---
id: "97"
slug: weakest-link-decides-the-ceiling
tag: 硬體安全
title: 最弱環節決定上限：保護 Key，也要保護 Key 的運算
title_en: "The Weakest Link Sets the Ceiling: Protect the Key, and the Key's Computation"
title_short: 最弱環節決定上限
summary: Kerckhoffs 原則——演算法可以公開，守住的是金鑰與它的執行環境；而金鑰有軟體、側通道、實體三條洩漏路，補一條沒補另一條，安全上限仍由最弱那條決定。
summary_en: Kerckhoffs's principle—algorithms may be public; what you guard is the key and its runtime. A key leaks via software, side-channel, or physical paths, and the ceiling stays fixed at whichever path is weakest.
links: [root-of-trust-needs-a-root, unknown-secret-protects-known-secret, define-the-attacker-first]
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/lesson-97-weakest-link-decides-the-ceiling.png?v=1" alt="ACROBUSTER 學習圖卡：最弱環節決定上限。金鑰三條洩漏路——軟體（malware 取得 key access）、側通道（power/EM 推出金鑰）、實體（probe 直接接近 bus）；要守住的是保護 Key 的運算，不只 Key 本身。" />
<figcaption>三條洩漏路有一條沒防就守不住；安全上限由最弱環節決定。<span class="en">Leave one of the three leak paths open and the key is lost; the ceiling is set by the weakest link.</span></figcaption>
</figure>

**Kerckhoffs 原則**：一套密碼系統的安全性，不該建立在「演算法保密」上——演算法可以公開，真正要守住的是**金鑰**與**金鑰被使用的執行環境**。

但金鑰不是只有一條洩漏路。它至少有三條：

      <p>
        <span class="tag-fail">Software Path</span>　buffer overflow / malware 取得 key access 或控制流程。<br>
        <span class="tag-fail">Side-channel Path</span>　從 power / EM trace 用統計關聯把秘密推出來（DPA / EMA）——不需要讀出金鑰，也能還原它。<br>
        <span class="tag-fail">Physical Path</span>　SEM / FIB / nano-probe 直接接近 storage 與 bus。
      </p>

三條路只要有一條沒防，金鑰就守不住。所以「保護 Key」不夠，還要保護**Key 的運算過程**：運算時洩漏的功耗與電磁，一樣會把金鑰交出去。

::: en
**Kerckhoffs's principle**: a cryptosystem's security must not rest on keeping the *algorithm* secret—the algorithm can be public; what you truly guard is the **key** and the **runtime environment where the key is used**.

But a key has more than one leak path—at least three: a <span class="tag-fail">Software Path</span> (buffer overflow / malware gaining key access or control flow), a <span class="tag-fail">Side-channel Path</span> (recovering the secret by statistical correlation on power / EM traces—DPA / EMA—without ever reading the key out), and a <span class="tag-fail">Physical Path</span> (SEM / FIB / nano-probe reaching the storage and bus directly). Leave any one path undefended and the key is lost. So "protect the key" is not enough—you must protect the **key's computation**: the power and EM a device leaks *while computing* hand the key over just the same.
:::

## 為什麼重要 · Why it matters

**安全等於它最弱的環節（security is only as strong as the weakest link）。** 你可以把軟體路堵得密不透風，但只要側通道沒防，攻擊者連金鑰都不用讀、從功耗曲線就能還原——整個系統的安全上限，被你沒注意的那條路釘死。

把這條原則搬到 AI 系統一樣成立（作者觀點）：一個 pipeline 的可信度，不是由最強的那個防護決定，而是由最弱的那個環節決定。檢索很準、prompt 很嚴、但輸出沒做忠實度閘門，整條鏈的上限就卡在那個沒防的缺口。**別只盯著你補強的地方，去找你沒補的那條路。**

::: en
**Security is only as strong as its weakest link.** You can seal the software path airtight, but if the side-channel is undefended, the attacker need not even read the key—they reconstruct it from the power curve. The whole system's ceiling is pinned by the path you overlooked.

The principle carries straight over to AI systems (Author's view): a pipeline's trustworthiness is set not by its strongest guard but by its weakest link. Retrieval is sharp, the prompt is strict—but if the output has no faithfulness gate, the whole chain's ceiling sits at that one unguarded gap. **Don't stare at what you hardened; go find the path you didn't.**
:::

::: src
出處 Source：Kerckhoffs 原則與金鑰三條洩漏路、側通道攻擊（DPA/EMA）整理自吳孟益（熵碼科技 PUFsecurity）PUFacademy 課程 Part 01–02（陽明交大，2026/11/27）。AI pipeline 的類比為作者觀點（Author's view）。另見 [[root-of-trust-needs-a-root|信任的硬體起點]]。
:::

## 一句話帶走 · Takeaway

演算法可以公開，守住的是金鑰與它的運算；而安全上限永遠由你沒防的那條路決定，不是你補最強的那條。

::: en
Algorithms may be public; what you guard is the key and its computation—and the ceiling is always set by the path you left open, not the one you hardened most.
:::
