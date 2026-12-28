---
id: "144"
slug: dm-transformer
tag: 資料探勘
title: "資料探勘・Transformer——它不是一個新演算法，是一塊『能無限往上疊、疊越高還不壞』的積木"
title_en: "Data Mining · Transformer — Not a New Algorithm but a Building Block You Can Stack Forever Without It Breaking"
title_short: 資料探勘・Transformer
summary: 我的統整觀點：很多人以為 Transformer 的魔力全在 [[dm-self-attention]]，但自注意力只是它的引擎。Transformer 真正的貢獻是**把引擎包裝成一塊『標準化、可重複堆疊、而且堆越高越不會壞』的積木**——每一塊都是「自注意力＋前饋層」，再各自用兩個常被略過卻關鍵的零件裹起來：**殘差連接**（把輸入原封不動加回輸出）和**層正規化**。殘差是整個設計的靈魂：它在每一層旁邊開一條『直通管線』，讓原始訊號與梯度可以 ×1 一路穿過幾十層而不衰減——沒有它，深堆疊會因為 [[dm-gradient-descent]] 說的梯度消失而學不動。再加上整塊沒有 [[dm-rnn]] 那種遞迴、純平行，就能吃滿 GPU、同時處理整個序列。這兩件事合起來，才讓『把模型疊得更深、資料餵得更多』第一次變成可行又划算的策略——也就是今天 LLM 規模化的那把鑰匙。我會用一個可手算的例子示範殘差為什麼關鍵：50 層純堆疊會把訊號打到剩 0.9⁵⁰≈0.5%，殘差的直通管線卻讓它 ×1 原封不動抵達。
summary_en: "My unifying view: people think the Transformer's magic is all in [[dm-self-attention]], but self-attention is only its engine. The Transformer's real contribution is **packaging that engine into a standardized, stackable building block that doesn't break as you stack it higher** — each block is 'self-attention + a feed-forward layer', each wrapped in two often-skipped but crucial parts: a **residual connection** (add the input unchanged back to the output) and **layer normalization**. The residual is the soul of the design: it opens a 'bypass pipe' beside every layer so the original signal and gradient pass through dozens of layers multiplied by 1, without decay — without it, deep stacks fail to learn because of the vanishing gradient from [[dm-gradient-descent]]. Add that the whole block has no recurrence like [[dm-rnn]] — pure parallel — so it saturates the GPU and processes the whole sequence at once. Together these made 'stack the model deeper, feed it more data' a feasible and worthwhile strategy for the first time — the key to today's LLM scaling. I show with a hand-computable example why the residual matters: a 50-layer plain stack beats the signal down to 0.9⁵⁰≈0.5%, while the residual bypass delivers it intact, ×1."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 680 350" width="100%" role="img" aria-label="一塊 Transformer block:輸入→自注意力→加殘差(直通管線)→層正規化→前饋層→加殘差→層正規化→輸出。每塊長得一樣可重複堆 ×N。殘差的直通箭頭讓原始訊號繞過每層。純平行無遞迴,可吃滿GPU。">
<rect x="0" y="0" width="680" height="350" rx="16" fill="#0F1535"/>
<text x="340" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">一塊 Transformer 積木（長一樣 → 可重複堆 ×N）</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="11">
<!-- input -->
<rect x="270" y="300" width="140" height="30" rx="6" fill="#122A44" stroke="#1E88E5" stroke-width="1.5"/><text x="340" y="320" text-anchor="middle" fill="#1E88E5" font-weight="700">輸入（含位置編碼）</text>
<!-- self-attn -->
<rect x="250" y="236" width="180" height="34" rx="6" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/><text x="340" y="258" text-anchor="middle" fill="#F2C14E" font-weight="700">自注意力 self-attention</text>
<!-- add&norm 1 -->
<rect x="250" y="192" width="180" height="28" rx="6" fill="#16351F" stroke="#34C759" stroke-width="1.5"/><text x="340" y="211" text-anchor="middle" fill="#34C759">＋殘差 → 層正規化</text>
<!-- ffn -->
<rect x="250" y="128" width="180" height="34" rx="6" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/><text x="340" y="150" text-anchor="middle" fill="#F2C14E" font-weight="700">前饋層 FFN</text>
<!-- add&norm 2 -->
<rect x="250" y="84" width="180" height="28" rx="6" fill="#16351F" stroke="#34C759" stroke-width="1.5"/><text x="340" y="103" text-anchor="middle" fill="#34C759">＋殘差 → 層正規化</text>
<!-- output -->
<rect x="270" y="48" width="140" height="28" rx="6" fill="#122A44" stroke="#1E88E5" stroke-width="1.5"/><text x="340" y="67" text-anchor="middle" fill="#1E88E5" font-weight="700">輸出 → 餵下一塊</text>
<!-- flow arrows -->
<g stroke="#8892b0" stroke-width="2" fill="none">
<path d="M340 300 L340 272" marker-end="url(#t1)"/><path d="M340 236 L340 222" marker-end="url(#t1)"/><path d="M340 192 L340 164" marker-end="url(#t1)"/><path d="M340 128 L340 114" marker-end="url(#t1)"/><path d="M340 84 L340 78" marker-end="url(#t1)"/>
</g>
<defs><marker id="t1" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#8892b0"/></marker></defs>
<!-- residual bypass arrows (right side) -->
<g stroke="#E74238" stroke-width="2.5" fill="none">
<path d="M440 287 C480 287 480 206 442 206" marker-end="url(#t2)"/>
<path d="M440 179 C480 179 480 98 442 98" marker-end="url(#t2)"/>
</g>
<defs><marker id="t2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#E74238"/></marker></defs>
<text x="505" y="200" fill="#E74238" font-size="10" font-weight="700">殘差＝</text>
<text x="505" y="216" fill="#E74238" font-size="10" font-weight="700">直通管線</text>
<text x="505" y="232" fill="#C8D0E8" font-size="9">原始訊號</text>
<text x="505" y="246" fill="#C8D0E8" font-size="9">×1 繞過</text>
<!-- stack indicator left -->
<g stroke="#1E88E5" stroke-width="1.5" fill="none" opacity="0.5">
<rect x="40" y="70" width="150" height="250" rx="10"/>
</g>
<text x="115" y="188" text-anchor="middle" fill="#1E88E5" font-size="12" font-weight="700" transform="rotate(-90 115 188)">同一塊積木 × N 層</text>
</g>
</svg>
<figcaption>一塊 Transformer 積木＝「<strong>自注意力</strong>（[[dm-self-attention]] 那顆引擎）＋<strong>前饋層</strong>」，每個子層都用<strong>殘差連接</strong>（紅色直通管線：把輸入原封不動加回輸出 `y = x + f(x)`）和<strong>層正規化</strong>裹起來。因為每一塊長得一模一樣，就能像樂高一樣<strong>重複往上疊 N 層</strong>；因為整塊沒有遞迴、純平行，能一次處理整個序列、吃滿 GPU。殘差那條紅線是靈魂——它讓原始訊號與梯度 ×1 繞過每一層，是「疊很深還學得動」的關鍵。<span class="en">One Transformer block = self-attention (the engine from [[dm-self-attention]]) + a feed-forward layer, each sub-layer wrapped in a residual connection (the red bypass pipe: add the input back unchanged, `y = x + f(x)`) and layer normalization. Because every block is identical, you can stack N of them like Lego; because the whole block has no recurrence and is fully parallel, it processes the entire sequence at once and saturates the GPU. The red residual line is the soul — it lets the original signal and gradient bypass each layer at ×1, the key to "stack deep and still learn".</span></figcaption>
</figure>

**Transformer 在做什麼（一行定義）**：把自注意力包成一塊標準化、可堆疊的積木，純平行地一層層精煉每個位置的表示。它真正的四個零件——

| 零件 | 做什麼 | 少了它會怎樣 |
|---|---|---|
| 自注意力 | 讓每個字看全句、脈絡化（[[dm-self-attention]]） | 退回只看自己、沒有脈絡 |
| 前饋層 FFN | 對每個位置各自做非線性變換 | 少了逐位置的運算能力 |
| 殘差連接 | 開直通管線 `y=x+f(x)`，訊號/梯度 ×1 繞過 | 深堆疊梯度消失、學不動 |
| 層正規化 | 穩住每層數值尺度 | 訓練不穩、難收斂 |

> 我的統整：Transformer 常被神化成「那個改變一切的架構」，但拆開看它沒有任何一個「新演算法」——自注意力是查表、FFN 是小神經網路、殘差是加法、LayerNorm 是正規化，每一塊都是前面幾張卡已經有的東西。它真正的洞見是**工程層面的**：把這些零件組成一塊「規格統一、可無限堆疊、而且堆越高越不會壞」的積木。這解掉了兩個長期卡住深度模型的痛點——①**深度之牆**：[[dm-gradient-descent]] 的梯度消失讓太深的網路學不動，殘差連接開了一條梯度高速公路直接繞過（這一張的手算例子就在證明這點）；②**平行之牆**：[[dm-rnn]] 必須一步步傳、沒法平行，Transformer 整塊純平行，能把整個序列丟上 GPU 一次算完。這兩道牆一倒，「把模型做更深、資料餵更多」第一次同時變得可行又划算——規模化（scaling）從此成為主流路線，也直接通往下一張的 BERT／LLM。延續這條線：RNN 帶記憶、注意力軟查表、自注意力脈絡化，而 Transformer 把它們變成一塊能撐起規模的地基。

::: en
**What a Transformer does (one line):** package self-attention into a standardized, stackable block and refine each position's representation layer by layer, fully in parallel. Its four real parts: self-attention (each word sees the whole sentence, contextualized — [[dm-self-attention]]); a feed-forward layer (a per-position nonlinear transform); the residual connection (a bypass pipe `y=x+f(x)` so signal/gradient pass at ×1 — without it deep stacks suffer vanishing gradients and can't learn); and layer normalization (stabilizes each layer's numeric scale). My unifying point: the Transformer is mythologized as "the architecture that changed everything", but unpacked it has no new algorithm — self-attention is a lookup, the FFN is a tiny neural net, the residual is addition, LayerNorm is normalization, each already covered by earlier cards. Its real insight is engineering: assembling these into a uniform-spec block you can stack endlessly without it breaking. That solved two long-standing walls for deep models: (1) the depth wall — the vanishing gradient from [[dm-gradient-descent]] stops very deep nets from learning, and the residual opens a gradient highway straight past it (this card's hand-computed example proves exactly this); (2) the parallel wall — [[dm-rnn]] must pass step by step and can't parallelize, while the Transformer block is fully parallel and runs the whole sequence on the GPU at once. With both walls down, "make the model deeper, feed it more data" became feasible and worthwhile at the same time — scaling became the dominant path, leading straight to the next card's BERT/LLM. Continuing the line: RNN carries memory, attention is a soft lookup, self-attention contextualizes, and the Transformer turns them into a foundation that can carry scale.
:::

::: src
出處 Source：顏安孜，NYCU《資料探勘》Transformer 單元（課程影片／講義，作為學習引據）。Transformer 架構（self-attention＋FFN＋residual＋LayerNorm）見 Vaswani et al., *Attention Is All You Need* (NeurIPS 2017)；殘差連接與深度可訓練性見 He et al., *Deep Residual Learning* (ResNet, CVPR 2016)；層正規化見 Ba, Kiros & Hinton, *Layer Normalization* (2016)。「Transformer＝可無限堆疊、靠殘差與純平行解開深度與平行兩道牆」為作者的論述軸與統整。Course material cited as reference only; the framing is the author's.
:::

---

## 為什麼重要 · Why it matters

**實際演練——為什麼殘差是「疊很深還學得動」的關鍵**。想像蝦餅工廠的多層流水線，每一層加工都會不可避免地流失一點「原始訊號／梯度」，就當每層只保留 0.9 倍（反向傳播時，梯度要一路乘回去）。問題：堆 50 層之後，最前面那一層還收得到多少梯度？

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 340" width="100%" role="img" aria-label="殘差連接解梯度消失。純堆疊:梯度每層×0.9,10層剩0.349、30層0.042、50層0.0052幾乎歸零,最前層學不動。殘差:直通管線讓梯度×1繞過每層,50層後仍≈1原封不動抵達。同樣50層深,一個死一個活。三劍客:IKARI定block結構與殘差、5A10決定疊幾層多寬、Manten跑前向並把殘差加回。">
<rect x="0" y="0" width="700" height="340" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">同樣疊 50 層：純堆疊梯度歸零，殘差梯度 ×1 到底</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="12">
<!-- left: plain -->
<rect x="20" y="46" width="320" height="200" rx="10" fill="#2A1618" stroke="#E74238" stroke-width="2"/>
<text x="180" y="70" text-anchor="middle" fill="#E74238" font-size="13" font-weight="700">純堆疊：梯度每層 ×0.9</text>
<text x="38" y="100" fill="#F5F7FC">10 層：0.9¹⁰ = 0.349</text>
<text x="38" y="128" fill="#F5F7FC">30 層：0.9³⁰ = 0.042</text>
<text x="38" y="156" fill="#F5F7FC">50 層：0.9⁵⁰ = 0.0052</text>
<text x="38" y="190" fill="#E74238" font-size="13" font-weight="700">最前層剩 0.5% → 學不動 ✗</text>
<text x="38" y="220" fill="#C8D0E8" font-size="10">越深越嚴重，這就是深度之牆</text>
<!-- right: residual -->
<rect x="360" y="46" width="320" height="200" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="520" y="70" text-anchor="middle" fill="#34C759" font-size="13" font-weight="700">殘差：直通管線 y=x+f(x)</text>
<text x="378" y="100" fill="#F5F7FC">每層梯度 = 1 + f′（恆有 1 這條路）</text>
<text x="378" y="128" fill="#F5F7FC">直通路徑：1⁵⁰ = 1</text>
<text x="378" y="156" fill="#F5F7FC">50 層後梯度 ≈ 1（原封不動）</text>
<text x="378" y="190" fill="#34C759" font-size="13" font-weight="700">最前層照樣收得到 → 學得動 ✓</text>
<text x="378" y="220" fill="#C8D0E8" font-size="10">梯度高速公路繞過每層的衰減</text>
</g>
<image href="../assets/acro-ikari.png" x="30" y="256" width="44" height="52"/>
<text x="30" y="324" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">IKARI：定 block 結構 · 殘差</text>
<image href="../assets/acro-5a10.png" x="170" y="256" width="48" height="52"/>
<text x="170" y="324" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">5A10：決定疊幾層·多寬（規模↔成本）</text>
<image href="../assets/acro-manten.png" x="330" y="256" width="50" height="52"/>
<text x="330" y="324" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="9">Manten：跑前向·把殘差加回</text>
</svg>
<figcaption>↑ 同樣疊 50 層，差別只在有沒有殘差。<strong>純堆疊</strong>（左）：反向傳播時梯度每層乘 0.9，10 層還剩 0.349、30 層 0.042、<strong>50 層只剩 0.0052（0.5%）</strong>，最前面那層幾乎收不到訊號、學不動——這就是 [[dm-gradient-descent]] 的梯度消失在深度上的放大版（和 [[dm-rnn]] 沿時間消失是同一回事）。<strong>殘差</strong>（右）：因為 `y = x + f(x)`，每層的梯度是 `1 + f′`，那個 **1 是一條直通路徑**，`1⁵⁰ = 1`，讓梯度 ×1 原封不動穿過 50 層。同樣的深度，一個學不動、一個照樣學——這就是為什麼 Transformer 敢往幾十、上百層疊。數字都能自己用 0.9ⁿ 驗。<span class="en">Same 50 layers, differing only by the residual. Plain stack (left): in backprop the gradient is multiplied by 0.9 each layer — 0.349 at 10 layers, 0.042 at 30, only 0.0052 (0.5%) at 50 — so the earliest layer barely receives signal and can't learn: the depth-amplified version of [[dm-gradient-descent]]'s vanishing gradient (the same thing as [[dm-rnn]]'s vanishing over time). Residual (right): because `y = x + f(x)`, each layer's gradient is `1 + f′`, and that 1 is a direct path, `1⁵⁰ = 1`, carrying the gradient through 50 layers intact. Same depth, one can't learn and one can — which is why Transformers dare to stack tens or hundreds of layers. All numbers check out with 0.9ⁿ.</span></figcaption>
</figure>

> **這個對照能教你三件事**：①**殘差是『深度可訓練』的關鍵，不是裝飾**——同樣 50 層，有沒有那條 `+x` 直通管線，差在「最前層收到 0.5% 還是 100% 的梯度」。這也是 ResNet 先在影像、Transformer 再在語言上掀起深度革命的同一個核心招式。②**Transformer 的貢獻在工程、不在新數學**——它沒有發明新演算法，而是把自注意力、FFN、殘差、LayerNorm 組成一塊「規格統一、能無限堆、純平行」的積木；真正的槓桿是**可堆疊性＋可平行性**，這才讓規模化變得可行又划算。③**規模化是策略、不是必然的好**——能疊很深、吃很多資料，於是大家把賭注押在「更大」；但更大也意味著更貴、更吃能源、更難解釋它到底學到什麼。這正是我（可信 AI）要提醒的另一面：**規模帶來能力，不自動帶來可信**——一個疊了一百層的模型，它的每個決定為什麼這樣下，比小模型更難追溯。回歸選地形、梯度下降賭步長、神經網路折邊界、RNN 帶記憶、注意力查表、自注意力脈絡化，而 Transformer 把這一切變成一塊能撐起規模、也撐起下一張 LLM 的地基。

::: en
**Three lessons from this contrast:** (1) the residual is the key to *trainable depth*, not decoration — same 50 layers, and that `+x` bypass is the difference between the earliest layer receiving 0.5% versus 100% of the gradient. It's the same core move by which ResNet sparked the depth revolution in vision and the Transformer then in language. (2) The Transformer's contribution is *engineering, not new math* — it invented no new algorithm but assembled self-attention, FFN, residual and LayerNorm into a uniform-spec, infinitely-stackable, fully-parallel block; the real levers are stackability + parallelism, which made scaling feasible and worthwhile. (3) Scaling is a *strategy, not an automatic good* — being able to stack deep and devour data led everyone to bet on "bigger", but bigger also means costlier, more energy-hungry and harder to explain what it actually learned. This is the flip side I (trustworthy AI) keep flagging: scale brings capability, not automatically trustworthiness — in a hundred-layer model, why each decision was made is harder to trace than in a small one. Regression picks the terrain, gradient descent bets the step, neural nets fold the boundary, RNN carries memory, attention is a lookup, self-attention contextualizes, and the Transformer turns all of it into a foundation that carries scale — and the next card's LLM.
:::

::: src
出處 Source：worked example（每層梯度因子 0.9、0.9¹⁰=0.349／0.9³⁰=0.042／0.9⁵⁰=0.0052、殘差直通路徑 1⁵⁰=1）為作者自建示意，數字可用 0.9ⁿ 逐一驗算；0.9 為示意衰減率、用以說明殘差直通路徑的作用。殘差與深度可訓練性見 He et al. (2016, ResNet)；Transformer 架構見 Vaswani et al. (2017)；課程單元（顏安孜《資料探勘》Transformer）為學習引據。The 0.9 factor is illustrative; the arithmetic is exact and verifiable.
:::

---

## 一句話帶走 · One line to take away

**Transformer 沒有發明新演算法，它把自注意力＋前饋層＋殘差＋層正規化組成一塊『規格統一、能無限堆、純平行』的積木——殘差那條直通管線讓梯度 ×1 穿過幾十層（純堆疊 50 層只剩 0.9⁵⁰≈0.5%），純平行又能吃滿 GPU，於是『疊更深、餵更多』第一次可行又划算；這就是規模化的鑰匙，但規模帶來能力、不自動帶來可信。**

::: en
**The Transformer invented no new algorithm; it assembled self-attention + feed-forward + residual + layer-norm into a uniform-spec, infinitely-stackable, fully-parallel block — the residual's bypass pipe carries the gradient at ×1 through dozens of layers (a plain 50-layer stack keeps only 0.9⁵⁰≈0.5%), and full parallelism saturates the GPU, so "stack deeper, feed more" became feasible and worthwhile for the first time; this is the key to scaling — but scale brings capability, not automatically trustworthiness.**
:::
