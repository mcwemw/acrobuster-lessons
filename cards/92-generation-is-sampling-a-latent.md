---
id: "92"
slug: generation-is-sampling-a-latent
tag: 模型原理
title: 從 VAE 開始的冒險旅程——VAE、GAN、Diffusion 是同一招：學一個壓縮 latent，再抽樣
title_en: The Adventure Starting from VAE — VAE, GAN, Diffusion Are One Move: Learn a Compressed Latent, Then Sample
title_short: 生成 = 學 latent 再抽樣，所以會唬爛
summary: 我的觀點：VAE、GAN、Diffusion 看起來是三種不同的生成模型，骨子裡是同一招——學一個把資料壓縮成低維分布的 latent，再從分布抽樣、還原。這也揭穿「生成」的本質：它是有結構的抽樣，不是檢索真相。所以圖像生成和 LLM 一樣會「唬爛」——因為它們都在抽樣，不在查證。
summary_en: My view：VAE, GAN, and Diffusion look like three different generative models but are one move underneath — learn a latent that compresses data into a low-dimensional distribution, then sample from it and reconstruct. This also exposes what "generation" is: structured sampling, not retrieving truth. So image generation, like an LLM, "fabricates" — because both sample, neither verifies.
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/lesson-92-generation-is-sampling-a-latent.png?v=1" alt="ACROBUSTER 學習圖卡：生成=學 latent 再抽樣。四步——壓縮（Encoder→latent，把資料壓成低維特徵分布）、抽樣（從分布抽一個點，每次抽都不一樣所以會變）、還原（Decoder→生成，從 latent 長出一張圖）、本質（有結構的「唬爛」，是抽樣不是檢索真相，會編）。VAE→GAN→Diffusion 是同一招；生成是抽樣不是查真相，所以圖像也會幻覺" />
<figcaption>VAE、GAN、Diffusion 是同一招：學一個壓縮 latent，再抽樣——生成是抽樣，不是查真相。<span class="en">VAE, GAN, Diffusion are one move: learn a compressed latent, then sample — generation is sampling, not looking up truth.</span></figcaption>
</figure>

**我的論點**：生成模型課通常一路介紹 Autoencoder → VAE → GAN → Diffusion，像在看四種不同的魔法。我認為它們其實是**同一招的變奏**：

      <p>
        <strong>壓縮。</strong>用 encoder 把高維資料（一張圖）壓成一個低維的 latent 特徵，而且是壓成一個「分布」，不是單一點。<br>
        <strong>抽樣。</strong>從這個分布裡抽一個點。關鍵就在這：<strong>每次抽都不一樣</strong>——這就是生成模型「每次都生出不同東西」的來源。<br>
        <strong>還原。</strong>用 decoder 把抽到的 latent 長回一張圖。<br>
        <strong>本質。</strong>VAE 學分布直接抽、GAN 用對抗訓練讓抽出來的更逼真、Diffusion 從噪聲一步步還原——手法不同，但都是「學一個壓縮的 latent，再抽樣」。
      </p>

我的解讀：把四種模型對齊後，最該帶走的不是「它們怎麼不同」，是「它們為什麼一樣」。生成＝從一個學來的分布抽樣。而既然是抽樣，它就**不是在檢索真相，是在產生「看起來合理」的東西**——這正是本站 [[78-ai-samples-not-computes|AI 是抽樣、不是計算]]的同一條線。所以圖像生成會「唬爛」（畫出六根手指、虛構的細節），和 LLM 文字會幻覺，是同一回事：都在抽樣，都沒在查證。課堂那句「GPT 唬爛王給我們的啟發」，用在畫圖上一樣成立。

::: en
**My thesis.** A generative-models course usually walks Autoencoder → VAE → GAN → Diffusion like four different kinds of magic. I think they're **variations of one move.** **Compress:** an encoder squeezes high-dimensional data (an image) into a low-dimensional latent — and into a *distribution*, not a single point. **Sample:** draw a point from that distribution. Here's the crux: **each draw differs** — the source of a generative model "producing something different each time." **Reconstruct:** a decoder grows the drawn latent back into an image. **Essence:** VAE learns a distribution and samples it directly, GAN uses adversarial training to make the draws more convincing, Diffusion reconstructs step by step from noise — different techniques, all "learn a compressed latent, then sample." My reading: having aligned the four, the takeaway isn't "how they differ" but "why they're the same." Generation = sampling from a learned distribution. And since it's sampling, it's **not retrieving truth, it's producing something that "looks plausible"** — the same line as this site's [[78-ai-samples-not-computes|AI samples, it doesn't compute]]. So image generation "fabricates" (six fingers, invented detail), and LLM text hallucinates, for the same reason: both sample, neither verifies. The classroom line "the lesson from GPT the bluffer-king" applies just as well to drawing.
:::

## 為什麼重要 · Why it matters

把 VAE/GAN/Diffusion 看成「同一招」，而不是四個獨立技術，會改變你對生成式 AI 的直覺：

      <p>
        <strong>① latent 的分布觀，從 VAE 就定調。</strong>Kingma &amp; Welling（2013）的變分自編碼器，把資料編碼成一個機率分布、再從中抽樣解碼——這個「學分布、抽樣生成」的範式是後面一切的起點。<br>
        <strong>② Diffusion 本質上也是 autoencoder 的親戚。</strong>DDPM（Ho 等 2020）把生成拆成「逐步去噪」，Stable Diffusion（Rombach 等 2022）更是直接在 latent 空間做擴散——所以課堂才說「Diffusion 基本上就是 autoencoder」。<br>
        <strong>③ 所以「它會不會編」不是模型品質問題，是生成的定義。</strong>抽樣式生成天生就會產生訓練分布裡「合理但不存在」的東西；要它不編，得靠外部約束（條件、檢索、驗證），不是期待它自己不抽樣。
      </p>

一旦接受「生成就是抽樣」，你看 AI 畫的圖、寫的字就會用同一把尺：它給的是一個從分布抽出來的樣本，不是一個查證過的事實。**圖像和文字都會唬爛，因為它們是同一招。**

::: en
Seeing VAE/GAN/Diffusion as "one move" rather than four separate techniques changes your intuition for generative AI. **① The distribution view of the latent is set from VAE on.** Kingma & Welling's (2013) variational autoencoder encodes data into a probability distribution, then samples and decodes — this "learn a distribution, sample to generate" paradigm is the start of everything after. **② Diffusion is essentially a relative of the autoencoder.** DDPM (Ho et al. 2020) frames generation as "step-by-step denoising," and Stable Diffusion (Rombach et al. 2022) runs diffusion directly in the latent space — which is why the class says "Diffusion is basically an autoencoder." **③ So "will it fabricate" isn't a quality issue, it's the definition of generation.** Sampling-based generation inherently produces things from the training distribution that are "plausible but nonexistent"; to stop it fabricating you need external constraints (conditioning, retrieval, verification), not a hope that it won't sample. Once you accept "generation is sampling," you judge AI's images and text with the same ruler: it gives a sample drawn from a distribution, not a verified fact. **Images and text both fabricate, because they're one move.**
:::

::: src
出處 Source：本頁為**作者原創的觀察、論述與解讀**（「VAE／GAN／Diffusion 是同一招＝學壓縮 latent 再抽樣」、「每次抽都不一樣」是生成會變的來源、生成＝有結構的抽樣不是檢索真相、所以圖像生成與 LLM 一樣會唬爛、要不編得靠外部約束，以及串接本站 [[78-ai-samples-not-computes|AI 是抽樣不是計算]]，皆為作者觀點），以及這張以 ACROBUSTER 統一風格圖像 Agent 產生的學習圖卡（作者原創）。**引據（課程）**：蔡炎龍「生成式 AI」課 第 11 章〈從 VAE 開始的冒險旅程〉（Autoencoder → VAE → latent vector → GAN → Diffusion、Word2Vec 兩個小任務、「Diffusion 基本上就是 autoencoder」、Stable Diffusion 架構、「GPT 唬爛王的啟發」），作為被解讀的材料。**學術引據**：Kingma & Welling, "Auto-Encoding Variational Bayes," *ICLR 2014*, arXiv:1312.6114, doi:10.48550/arXiv.1312.6114；Ho et al., "Denoising Diffusion Probabilistic Models," *NeurIPS 2020*, arXiv:2006.11239, doi:10.48550/arXiv.2006.11239；Rombach et al., "High-Resolution Image Synthesis with Latent Diffusion Models," *CVPR 2022*, arXiv:2112.10752, doi:10.48550/arXiv.2112.10752（DOI 經 OpenAlex 查核）。
:::

## 一句話帶走 · Takeaway

VAE、GAN、Diffusion 看起來是三種生成模型，其實是同一招：學一個把資料壓成低維分布的 latent，再從分布抽樣、還原。每次抽都不一樣，所以生成每次都不同。而「生成」的本質是有結構的抽樣，不是檢索真相——這就是為什麼圖像生成和 LLM 一樣會「唬爛」。要它不編，靠外部約束，不是期待它不抽樣。

::: en
VAE, GAN, Diffusion look like three generative models but are one move: learn a latent that compresses data into a low-dimensional distribution, then sample from it and reconstruct. Each draw differs, so generation differs each time. And "generation" is structured sampling, not retrieving truth — which is why image generation, like an LLM, "fabricates." To stop it, use external constraints, not a hope that it won't sample.
:::
