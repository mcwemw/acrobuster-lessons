---
id: "98"
slug: unknown-secret-protects-known-secret
tag: 硬體安全
title: 用「未知的祕密」保護「已知的祕密」：PUF 與矽指紋
title_en: "Use an Unknown Secret to Protect a Known Secret: PUF and the Silicon Fingerprint"
title_short: PUF 矽指紋
summary: 金鑰要存起來就有被讀走的風險；PUF 不儲存 root secret，而是用每顆晶片製程微差形成、可重建的「矽指紋」，需要時再生出來。
summary_en: A stored key risks being read out; a PUF stores no root secret, instead reconstructing a "silicon fingerprint"—formed by each chip's manufacturing variation—on demand.
links: [root-of-trust-needs-a-root, weakest-link-decides-the-ceiling, no-single-best-architecture]
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/lesson-98-unknown-secret-protects-known-secret.png?v=1" alt="ACROBUSTER 學習圖卡：用未知祕密保護已知。PUF 矽指紋（每顆晶片獨有、可重建）；SRAM-PUF 需 Fuzzy Extractor（ECC＋Helper Data），NeoPUF 讀出即穩、免 Helper Data（廠商主張）。" />
<figcaption>最安全的祕密是沒被存下來的祕密；PUF 需要時才由矽指紋重生。<span class="en">The safest secret is one never stored; a PUF regenerates it from the silicon fingerprint only when needed.</span></figcaption>
</figure>

誰來保護 Key？如果 root key 直接存在晶片裡（known secret），它就是一個可以被找到、讀取、複製的目標——像把鑰匙藏在門墊下，位置不同不代表祕密受保護。

**PUF（Physical Unclonable Function）** 換個思路：用一個**未知的祕密**去保護已知的祕密。它利用每顆晶片製程上無法複製的微小差異，形成一條**靜態熵（static entropy）**——一組每顆晶片獨有、可重建的「矽指紋」。重點是它**不被儲存**，需要金鑰時由同一顆晶片當場重新產生；晶片以外沒有一份可以被偷的拷貝。兩種常見實作：

| | SRAM-PUF | NeoPUF |
|---|---|---|
| 來源 | 上電初始值 | Oxide breakdown（一次形成） |
| 讀出 | 有雜訊，需 **Fuzzy Extractor**（ECC + Helper Data）重建 | 形成後讀出即穩，**不需** Helper Data / ECC |
| 代價 | 需存 Helper Data（本身要小心不洩漏 Key） | 讀出路徑短、面積延遲小 |

::: en
Who protects the key? If a root key sits stored in the chip (a *known* secret), it is a target that can be found, read, and copied—like hiding a key under the doormat; a different location doesn't mean the secret is protected.

A **PUF (Physical Unclonable Function)** inverts this: use an *unknown* secret to protect the known one. It exploits each chip's uncopyable manufacturing variation to form **static entropy**—a per-chip, reconstructible "silicon fingerprint." Crucially it is **not stored**; when a key is needed the same chip regenerates it on the spot, so no stealable copy exists off-chip. Two common builds: **SRAM-PUF** (source = power-up values; readout is noisy and needs a *Fuzzy Extractor*—ECC + Helper Data—to reconstruct; the Helper Data itself must not leak the key) and **NeoPUF** (source = a one-time oxide breakdown; stable on readout, needing *no* Helper Data or ECC, with a shorter readout path and smaller area/latency).
:::

## 為什麼重要 · Why it matters

這是硬體安全最漂亮的一招：**最安全的祕密是沒有被存下來的祕密。** 你不能偷走一份不存在的拷貝。一個好的 PUF 用兩個指標驗收——<span class="tag-pass">Uniqueness</span>（不同晶片之間差異大，理想 50%）與 <span class="tag-pass">Reliability</span>（同一顆晶片跨電壓/溫度重現穩定，理想 0% 漂移）。

搬到資料治理也成立（作者觀點）：能不外存的敏感資料就別外存，需要時在受控邊界內當場產生/計算——真題與 IP 只留本機、不送雲端，正是同一個「不落地、不匯出」原則。**減少一份拷貝，就減少一條洩漏路。**

::: en
This is hardware security's most elegant move: **the safest secret is one that was never stored.** You can't steal a copy that doesn't exist. A good PUF is accepted on two metrics—<span class="tag-pass">Uniqueness</span> (large difference between chips, ideal 50%) and <span class="tag-pass">Reliability</span> (stable reconstruction across voltage/temperature on one chip, ideal 0% drift).

It carries over to data governance (Author's view): sensitive data that need not leave shouldn't leave—generate/compute it inside a controlled boundary on demand. Keeping real exam items and IP on-device and off the cloud is the same "never-stored, never-exported" principle. **One fewer copy is one fewer leak path.**
:::

::: src
出處 Source：PUF / 靜態熵、SRAM-PUF 的 Fuzzy Extractor 與 NeoPUF、Uniqueness/Reliability 指標整理自吳孟益（熵碼科技 PUFsecurity）PUFacademy 課程 Part 02–03（陽明交大，2026/11/27）。PUF 四指標與 SRAM-PUF 需 ECC/Helper Data 為領域共識（見 PUF metrics 文獻）；NeoPUF「讀出即穩、免 Helper Data」屬 eMemory/PUFsecurity 的設計主張，與 oxide-breakdown PUF 的獨立研究（如 ISSCC/JSSC、2018 UCLA 研究：免 ECC 可大幅省面積）方向一致，惟 0% BER 等具體數據未經獨立同儕量測。資料治理類比為作者觀點（Author's view）。
:::

## 一句話帶走 · Takeaway

最安全的祕密是沒被存下來的祕密。PUF 用晶片的矽指紋當作不可複製、不落地的 root，需要時才重生。

::: en
The safest secret is one never stored. A PUF uses the chip's silicon fingerprint as an uncopyable, never-stored root, regenerated only when needed.
:::
