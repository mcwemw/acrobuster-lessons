---
id: "77"
slug: ai-is-a-function-with-no-understanding
tag: 模型原理
title: 把 AI 去神祕化：它只是一個函數 fθ——但 fθ 有五層結構
title_en: Demystifying AI — It's Just a Function fθ, and That fθ Has Five Layers of Structure
title_short: AI 是函數 fθ（神經網路五層概念圖）
summary: 我的觀點：把 AI 降維成一個函數 fθ 只是第一刀。真正有用的，是把 fθ 攤開成一張概念圖——從神經元、層與深度、訓練，到通用逼近與「無理解」，五層結構層層相扣。看懂這張圖，你就看懂了為什麼它強、為什麼它會幻覺、為什麼要驗證。
summary_en: My view: downscaling AI to a function fθ is only the first cut. What's actually useful is unfolding fθ into a concept graph — from the neuron, through layers and depth and training, to universal approximation and "no understanding" — five tiers that interlock. Read the graph and you see why it's powerful, why it hallucinates, and why you must verify.
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/lesson-77-function-machine.png?v=2" alt="ACROBUSTER 學習圖卡：AI 是一個函數 fθ——輸入數字經 fθ 映射到輸出數字，沒有理解" />
<figcaption>第一刀：AI 的真身是一台把數字映成數字的函數機器 fθ，裡面沒有「懂」。<span class="en">First cut: AI's true form is a function machine fθ mapping numbers to numbers — no "understanding" inside.</span></figcaption>
</figure>

**我的論點**：很多人對 AI 的恐懼，源於把它想成「一個會思考的智能」。第一刀，是把它**降維成一個函數 fθ**：給數字、吐數字，中間的 θ 是從資料學來的參數，它不分析、沒意識。但只講到「參數函數」還太淺——**fθ 不是一團黑盒子，它有清楚的內部結構**。我把神經網路攤成一張**五層概念圖**，一層一層看，AI 就從「玄學」變成「可檢驗的鏈」：

<figure class="lesson-hero">
<img src="../assets/lesson-77-nn-concept-graph.png?v=2" alt="神經網路五層概念圖：①最小單元神經元(加權和+激活函數) ②結構與深度(層、堆疊、softmax、三天王) ③訓練(損失→梯度下降→反向傳播→更新θ) ④性質(通用逼近、無理解、表達力×泛化)" />
<figcaption>神經網路五層概念圖：從一個神經元，到通用逼近與「無理解」。<span class="en">A five-tier concept graph of a neural network — from one neuron to universal approximation and "no understanding."</span></figcaption>
</figure>

      <p>
        <strong>① 最小單元——神經元。</strong> 神經網路的基本運算單元是神經元：它把輸入做<strong>加權和</strong>（Σ wᵢxᵢ ＋ 偏置 b），其中的權重 w 與偏置 b 就是「<strong>要學的參數 θ</strong>」。但加權和是線性的，一堆線性疊起來還是線性——學不出複雜的東西。所以每個神經元後面要再過一個<strong>激活函數 σ</strong>（ReLU／Sigmoid）加入<strong>非線性</strong>。神經元＝加權和＋非線性，就這麼簡單。<br>
        <strong>② 結構與深度。</strong> 神經元排成「<strong>層</strong>」（輸入層／隱藏層／輸出層）；多層往上堆＝<strong>深度</strong>，數學上就是<strong>函數合成</strong>（fₙ∘…∘f₁）。輸出層常接 <strong>softmax</strong>，把分數轉成總和為 1 的<strong>機率分布</strong>（這正是下一張 [[78-ai-samples-not-computes|為什麼每次不一樣]]的起點）。同樣是神經元，換個排法就成了「三天王」：<strong>DNN</strong>（全連接）、<strong>CNN</strong>（卷積，擅圖像）、<strong>RNN</strong>（遞歸，有記憶）。<br>
        <strong>③ 學習／訓練——找出 θ。</strong> 參數不是人填的，是「學」來的：用<strong>損失函數</strong>量它錯多少 → <strong>梯度下降</strong>往誤差的下坡走 → <strong>反向傳播</strong>把誤差一層層傳回、算出每個 w 該改多少 → <strong>更新 θ</strong>。這是資料驅動的，電腦「自己看著辦」，所以一個類別往往要上千筆資料。<br>
        <strong>④ 性質與落地。</strong> 深度＋非線性帶來<strong>通用逼近</strong>（夠寬夠深的網路能逼近幾乎任意函數＝表達力）；但它終究只是<strong>依資料樣式</strong>擬合，<strong>沒有理解</strong>（接回第一刀，也是它[[01-rag-faithfulness|會幻覺、要驗證]]的根）；而表達力與<strong>泛化</strong>之間有張力——越深越能記，也越會「死記」訓練資料。
      </p>

我的解讀：這張五層圖把本站幾條線接成一條。因為結構最底層就是「加權和＋擬合樣式、沒有理解」，所以 LLM [[01-rag-faithfulness|生成的本質上可能是幻覺]]；「③ 訓練」這一層正是 [[55-four-engineering-mindsets|四大工程思維]]裡「給對資料／脈絡」的地基；而「電腦不知對錯、只會擬合」正是為什麼[[13-self-correction-not-self-approval|不能讓它自評]]、得由人守驗證。去神祕化不是把 AI 講小，而是把它講<strong>清楚到可以檢查每一層</strong>。

::: en
**My thesis.** Fear of AI often comes from imagining "a thinking intelligence." The first cut is to **downscale it to a function fθ**: numbers in, numbers out, with θ learned from data; it doesn't analyze and has no awareness. But stopping at "parameterized function" is too shallow — **fθ is not an opaque blob; it has clear internal structure.** I unfold a neural network into a **five-tier concept graph** so AI turns from mysticism into a checkable chain. **① The smallest unit — the neuron.** A neuron takes a **weighted sum** (Σ wᵢxᵢ + bias b), where the weights w and bias b are exactly "**the parameters θ to be learned**." But a weighted sum is linear, and stacking linear on linear stays linear — too weak. So each neuron is followed by an **activation σ** (ReLU/Sigmoid) that injects **non-linearity**. A neuron = weighted sum + non-linearity. **② Structure and depth.** Neurons form "**layers**" (input/hidden/output); stacking many is **depth**, mathematically **function composition** (fₙ∘…∘f₁). The output layer often uses **softmax** to turn scores into a sum-to-one **probability distribution** (the very start of the next card, [[78-ai-samples-not-computes|why it differs every time]]). The same neurons, re-arranged, become the "three kings": **DNN** (dense), **CNN** (convolution, great at images), **RNN** (recurrent, with memory). **③ Learning/training — finding θ.** Parameters aren't filled in by hand; they're learned: a **loss function** measures how wrong it is → **gradient descent** walks downhill on that error → **backpropagation** sends the error back layer by layer to compute how much each w should change → **update θ**. It is data-driven, so a single class often needs thousands of examples. **④ Properties and deployment.** Depth + non-linearity yield **universal approximation** (a wide/deep enough network approximates almost any function = expressive power); yet it only **fits data patterns** with **no understanding** (back to the first cut, and the root of why it [[01-rag-faithfulness|hallucinates and must be verified]]); and there is tension between expressive power and **generalization** — deeper memorizes more, and over-memorizes too. My reading: this five-tier graph wires several threads of this site into one. Because the base tier is "weighted sum + pattern fitting, no understanding," an LLM [[01-rag-faithfulness|can hallucinate by nature]]; tier ③ training is the foundation of the "feed the right data/context" rung of the [[55-four-engineering-mindsets|four engineering mindsets]]; and "the computer doesn't know right from wrong, it only fits" is why you [[13-self-correction-not-self-approval|can't let it grade itself]]. Demystifying isn't making AI small — it's making it **clear enough to inspect every layer.**
:::

## 為什麼重要 · Why it matters

這張概念圖的價值，是把「fθ」從一個詞變成一條**每層都有文獻可查**的鏈：

      <p>
        <strong>① 「函數」與「深度」是定理，不是比喻。</strong> Hornik、Stinchcombe &amp; White（1989）證明多層前饋網路是<strong>通用逼近器</strong>——第①②層（神經元堆成深度）在數學上就是在逼近一個函數。所以「AI＝fθ、越深越有表達力」是精確陳述。<br>
        <strong>② 「訓練」能自動化，靠的是一個關鍵發明。</strong> Rumelhart、Hinton &amp; Williams（1986）的<strong>反向傳播</strong>讓第③層成立：誤差能有效率地傳回每一層、算出每個參數的調整方向——沒有它，深度網路幾乎無法訓練。<br>
        <strong>③ 「沒有理解」也有文獻撐。</strong> Bender、Gebru 等（2021）的「隨機鸚鵡」指出模型是在統計樣式上拼接、不具理解；Ji 等（2023）的幻覺綜述證實幻覺是生成的系統性現象。所以第④層的「依樣式、無理解」不是嚇人，是學理。
      </p>

把四層接起來，就是「理解原理」的具體路徑：知道它是<strong>神經元的加權和＋非線性</strong>（①）、<strong>靠深度合成與反向傳播學參數</strong>（②③）、<strong>強在逼近、弱在理解</strong>（④），你對 AI 的每一個驚訝或恐懼，都能定位到圖上的某一層，換成一個工程動作。這和 [[76-principles-dissolve-ai-anxiety|原理對抗焦慮]]、[[78-ai-samples-not-computes|生成＝抽樣]]同一條線：**理解原理 → 不盲從工具 → 要驗不要信。** 因為最底層只是擬合、不懂對錯，**把關的人才是定錨。**

::: en
The value of this concept graph is turning "fθ" from a word into a chain whose **every tier has literature to check.** **① "Function" and "depth" are theorems, not metaphors.** Hornik, Stinchcombe &amp; White (1989) proved multilayer feedforward networks are **universal approximators** — tiers ① ② (neurons stacked into depth) are mathematically approximating a function. So "AI = fθ, deeper = more expressive" is precise. **② "Training" can be automated thanks to one key invention.** Rumelhart, Hinton &amp; Williams (1986)'s **backpropagation** makes tier ③ work: error propagates efficiently back through every layer to compute each parameter's update — without it, deep networks are nearly untrainable. **③ "No understanding" is backed too.** Bender, Gebru et al. (2021), the "stochastic parrots," argue models stitch statistical patterns without understanding; Ji et al. (2023) confirm hallucination is a systematic phenomenon. So tier ④'s "pattern-fitting, no understanding" is theory, not scaremongering. Joining the four tiers is the concrete path of "understanding the principle": knowing it is **a neuron's weighted sum + non-linearity** (①), that it **learns parameters via depth composition and backprop** (② ③), and that it is **strong at approximation, weak at understanding** (④), you can locate every surprise or fear about AI on a tier of the graph and swap it for an engineering move. Same line as [[76-principles-dissolve-ai-anxiety|principles dissolve anxiety]] and [[78-ai-samples-not-computes|generation = sampling]]: **understand the principle → stop cargo-culting tools → verify don't trust.** Because the base tier only fits and doesn't know right from wrong, **the person who gatekeeps is the anchor.**
:::

::: src
出處 Source：本頁為**作者原創的觀察、論述與解讀**（把 fθ 去神祕化、再攤成神經元→結構／深度→訓練→性質的五層概念圖、串接本站 [[01-rag-faithfulness|忠實度]]／[[55-four-engineering-mindsets|四大工程思維]]／[[13-self-correction-not-self-approval|不可自評]]／[[78-ai-samples-not-computes|抽樣]]，皆為作者觀點），以及兩張以 ACROBUSTER 統一風格圖像 Agent 產生的圖（fθ 函數機器學習圖卡＋五層神經網路概念圖，皆作者原創）。**引據**：蔡炎龍（政治大學應用數學系副教授）TAICA《生成式 AI：文字與圖像生成的原理與實務》第二講〈02 呆萌型 AI 機器人：神經網路與函數學習機〉——「函數學習機 fθ／神經元＝加權和＋激活函數／權重偏置＝參數／層與深度／softmax／三天王 DNN·CNN·RNN／要大量資料」之教學框架借自該講（引用以其原始投影片為準）。**學術引據**：Hornik, Stinchcombe &amp; White, "Multilayer feedforward networks are universal approximators," *Neural Networks* 2(5) (1989), doi:10.1016/0893-6080(89)90020-8；Rumelhart, Hinton &amp; Williams, "Learning representations by back-propagating errors," *Nature* 323 (1986), doi:10.1038/323533a0；Bender, Gebru, McMillan-Major et al., *FAccT 2021*, doi:10.1145/3442188.3445922；Ji, Lee, Frieske et al., *ACM Computing Surveys* 55(12) (2023), doi:10.1145/3571730（DOI 經 OpenAlex 查核）。
:::

## 一句話帶走 · Takeaway

把 AI 降維成函數 fθ 只是第一刀；真正看懂它，要把 fθ 攤成五層：① 神經元＝加權和＋激活（非線性）② 層與深度＝函數合成 ③ 訓練＝損失→梯度下降→反向傳播→更新 θ ④ 性質＝強在通用逼近、弱在「沒有理解」。每一層都有定理與文獻撐，也都能把一個恐懼換成一個工程動作。它最底層只是擬合、不懂對錯——所以把關的人才是定錨。

::: en
Downscaling AI to a function fθ is only the first cut; to truly understand it, unfold fθ into five tiers: ① a neuron = weighted sum + activation (non-linearity); ② layers and depth = function composition; ③ training = loss → gradient descent → backprop → update θ; ④ properties = strong at universal approximation, weak at "no understanding." Every tier has theorems and literature behind it, and each turns a fear into an engineering move. Its base tier only fits and doesn't know right from wrong — so the person who gatekeeps is the anchor.
:::
