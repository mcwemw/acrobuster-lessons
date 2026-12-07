---
id: "93"
slug: chatbot-draws-image-tokens
tag: 模型原理
title: 為什麼聊天機器人也會畫圖——因為「圖」被切成 token，像字一樣預測
title_en: Why a Chatbot Can Also Draw — Because an Image Gets Cut into Tokens and Predicted Like Words
title_short: 多模態 = 圖切成 token，同一台接龍機
summary: 我的觀點：聊天機器人會畫圖，常被當成「加了一個繪圖功能」。其實不是。圖像被 tokenizer（VQ-VAE）切成一塊塊離散 token，當成「一種語言」併進來（Early Fusion），模型就像接下一個字一樣預測下一個圖像 token，再還原成圖。多模態不是多了個外掛，是把圖壓成 token、塞進同一台「接龍機」。
summary_en: My view：a chatbot drawing is often taken as "a drawing feature was bolted on." It isn't. An image is cut by a tokenizer (VQ-VAE) into discrete tokens, folded in as "a kind of language" (Early Fusion), and the model predicts the next image token just like the next word, then reconstructs the image. Multimodality isn't a plugin — it's compressing images into tokens and feeding them to the same "next-token machine."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/lesson-93-chatbot-draws-image-tokens.png?v=1" alt="ACROBUSTER 學習圖卡：圖=一種語言。四步——切（圖像 Tokenizer／VQ-VAE，把圖切成一塊塊離散 token）、併（Early Fusion，圖像當成一種語言併進來）、猜（預測下一個 token，跟文字生成同一台接龍機）、長（token→還原成圖，一塊塊 token 長回一張圖）。它會畫圖和它會接話是同一個原理" />
<figcaption>圖被壓成離散 token，模型像接字一樣接圖——多模態不是外掛，是同一台接龍機。<span class="en">Images are compressed into discrete tokens and the model "continues" them like words — multimodality isn't a plugin, it's the same next-token machine.</span></figcaption>
</figure>

**我的論點**：「為什麼聊天機器人（本來只會接字）突然也會畫圖？」直覺答案是「它多裝了一個畫圖模組」。我認為這個直覺錯了，而正確答案很漂亮：**圖被當成一種語言。** 拆成四步：

      <p>
        <strong>切。</strong>圖像 tokenizer（VQ-VAE 這類）把一張圖切成一塊塊<strong>離散</strong>的 token——和文字的 BPE 把句子切成詞片一樣，只是切的是圖。離散的關鍵在於：token 只有「有限個選擇」，像一本圖的字典。<br>
        <strong>併（Early Fusion）。</strong>把圖像 token 和文字 token 放進同一個序列，當成「同一種語言」餵給模型。<br>
        <strong>猜。</strong>模型做的事和接下一個字<strong>一模一樣</strong>——預測下一個 token，只是這次 token 可能是圖的一塊。<br>
        <strong>長。</strong>把預測出的一串圖像 token，用 decoder 還原成一張圖。
      </p>

我的解讀：這直接延伸本站 [[83-next-token-context|LLM 只是在猜下一個字]]——會畫圖和會接話，是**同一台接龍機**。差別只在「字典」換成了「圖塊字典」。所以多模態不是在 LLM 旁邊接一個繪圖 AI，是把圖壓成離散 token、塞進同一個 next-token 預測迴圈。這也和 [[92-generation-is-sampling-a-latent|生成＝學 latent 再抽樣]]扣起來：VQ-VAE 的「有限個 latent 選擇」正是讓圖能被當成「可預測的 token」的那一步。

::: en
**My thesis.** "Why can a chatbot (which only continued words) suddenly draw too?" The intuitive answer is "it got a drawing module bolted on." I think that intuition is wrong, and the right answer is elegant: **the image is treated as a kind of language.** In four steps. **Cut:** an image tokenizer (VQ-VAE-style) cuts an image into **discrete** tokens — like text BPE cuts a sentence into word-pieces, only on images. The key to "discrete" is that tokens have a *finite set of choices*, like a dictionary of image-pieces. **Fuse (Early Fusion):** put image tokens and text tokens in one sequence, fed to the model as "one language." **Guess:** what the model does is **identical** to continuing the next word — predict the next token, only this time the token may be a piece of image. **Grow:** a predicted string of image tokens is reconstructed into an image by a decoder. My reading: this directly extends this site's [[83-next-token-context|an LLM just guesses the next token]] — drawing and chatting are the **same next-token machine**. The only difference is swapping the "dictionary" for an "image-piece dictionary." So multimodality isn't wiring a drawing AI next to an LLM, it's compressing images into discrete tokens and feeding them to the same next-token loop. It also ties to [[92-generation-is-sampling-a-latent|generation = learn a latent, then sample]]: VQ-VAE's "finite set of latent choices" is exactly the step that lets an image be treated as a "predictable token."
:::

## 為什麼重要 · Why it matters

把「會畫圖」還原成「圖被 token 化後進同一台接龍機」，而不是「外掛了繪圖功能」，會改變你對多模態的理解：

      <p>
        <strong>① 離散圖像 token 的根基是 VQ-VAE。</strong>van den Oord 等（2017）的 VQ-VAE 讓 latent 從連續變成「一本有限的碼本」——這一步讓圖像可以像文字一樣被當成離散 token 來預測。VQ-GAN（Esser 等 2021）再把畫質拉高。<br>
        <strong>② 「圖像當成語言」早有先例。</strong>DALL·E（Ramesh 等 2021）就是把文字和圖像 token 串成一個序列、用 Transformer「像生成文字一樣」自回歸地生成圖——證明接龍機換個字典就能畫。<br>
        <strong>③ 所以多模態的限制也跟著繼承過來。</strong>既然是同一台 next-token 機、同一種抽樣式生成，圖一樣會「唬爛」、一樣受脈絡控制——你能用 prompt 影響它畫什麼，正因為它在「接」你給的脈絡。
      </p>

一旦看懂「圖＝一種語言」，你就不會把「會聊天的 AI」和「會畫圖的 AI」當成兩種東西。它們共用同一個核心：把輸入切成 token、預測下一個、再還原。**它會畫圖，和它會接話，是同一個原理。**

::: en
Reducing "it can draw" to "images get tokenized into the same next-token machine," rather than "a drawing feature was added," changes how you understand multimodality. **① Discrete image tokens rest on VQ-VAE.** van den Oord et al. (2017) turned the latent from continuous into "a finite codebook" — the step that lets images be predicted as discrete tokens like text. VQ-GAN (Esser et al. 2021) then raised the image quality. **② "Images as language" has precedent.** DALL·E (Ramesh et al. 2021) strung text and image tokens into one sequence and generated images autoregressively with a Transformer "like generating text" — proof that the next-token machine draws once you swap the dictionary. **③ So multimodality inherits the same limits.** Since it's the same next-token machine and the same sampling-based generation, images "fabricate" too and are governed by context — you can influence what it draws with a prompt precisely because it's "continuing" the context you gave. Once you see "image = a kind of language," you stop treating "an AI that chats" and "an AI that draws" as two things. They share one core: cut input into tokens, predict the next, reconstruct. **It draws, and it chats, by the same principle.**
:::

::: src
出處 Source：本頁為**作者原創的觀察、論述與解讀**（「圖＝一種語言」、多模態不是外掛繪圖而是把圖壓成離散 token 進同一台接龍機、VQ-VAE 的有限碼本讓圖能被當成可預測 token、Early Fusion、會畫圖與會接話同一原理、多模態繼承抽樣式生成的限制，以及串接本站 [[83-next-token-context|LLM 只是在猜下一個字]]／[[92-generation-is-sampling-a-latent|生成＝學 latent 再抽樣]]，皆為作者觀點），以及這張以 ACROBUSTER 統一風格圖像 Agent 產生的學習圖卡（作者原創）。**引據（課程）**：蔡炎龍「生成式 AI」課 第 12 章〈為什麼聊天機器人也會畫圖〉（Tokenizer／BPE、VQ-VAE／VQ-GAN 離散 latent、Early Fusion「把圖像當成一種語言」、「像文字生成一樣預測下一個 token」、統一風格圖像產生的 Agent 作業），作為被解讀的材料。**學術引據**：van den Oord et al., "Neural Discrete Representation Learning (VQ-VAE)," *NeurIPS 2017*, arXiv:1711.00937, doi:10.48550/arXiv.1711.00937；Esser et al., "Taming Transformers for High-Resolution Image Synthesis (VQGAN)," *CVPR 2021*, arXiv:2012.09841, doi:10.48550/arXiv.2012.09841；Ramesh et al., "Zero-Shot Text-to-Image Generation (DALL·E)," *ICML 2021*, arXiv:2102.12092, doi:10.48550/arXiv.2102.12092（DOI 經 OpenAlex 查核）。
:::

## 一句話帶走 · Takeaway

聊天機器人會畫圖，不是外掛了繪圖功能。圖被 tokenizer（VQ-VAE）切成一塊塊離散 token，當成「一種語言」併進來，模型就像接下一個字一樣預測下一個圖像 token，再還原成圖。多模態＝把圖壓成 token、塞進同一台接龍機。所以它會畫圖、和它會接話，是同一個原理——也繼承同一組限制（會唬爛、受脈絡控制）。

::: en
A chatbot drawing isn't a bolted-on drawing feature. An image is cut by a tokenizer (VQ-VAE) into discrete tokens, folded in as "a kind of language," and the model predicts the next image token just like the next word, then reconstructs the image. Multimodality = compressing images into tokens fed to the same next-token machine. So it draws, and it chats, by the same principle — inheriting the same limits (it fabricates, it's governed by context).
:::
