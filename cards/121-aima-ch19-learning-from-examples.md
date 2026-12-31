---
id: "121"
slug: aima-ch19-learning-from-examples
tag: AI/AIMA
title: "AIMA Ch19：從範例學習——前面每一章的模型都是「人給的」，這章讓代理自己從資料學出假設；核心張力是偏差 vs 變異（欠擬合 vs 過擬合），決策樹用資訊增益貪婪地問「哪個屬性最能分開資料」，而真正的目標從來不是背訓練集，是泛化到沒看過的資料"
title_en: "AIMA Ch19: Learning from Examples — Every Prior Chapter's Model Was *Given by a Human*; This Chapter Lets the Agent Learn a Hypothesis from Data. The Core Tension Is Bias vs Variance (Underfitting vs Overfitting), Decision Trees Greedily Ask 'Which Attribute Best Splits the Data' via Information Gain, and the Real Goal Is Never to Memorize the Training Set but to *Generalize* to Unseen Data"
title_short: AIMA Ch19 從範例學習
summary: 我的統整觀點：前面整套 AIMA——邏輯的知識庫、貝氏網路的 CPT、MDP 的轉移與獎勵——模型都是**人給的**。Ch19 翻轉這件事：讓代理**自己從資料學出模型（假設）**。這就是機器學習的起點。骨架四塊：①**監督式學習＝從 (輸入,輸出) 範例學一個會泛化的假設**；成敗不看「背訓練集背多好」，看「對沒看過的資料準不準」。②**偏差–變異權衡**是全章的核心張力：模型太簡單→**欠擬合**（高偏差，連訓練集都學不好）；太複雜→**過擬合**（高變異，把雜訊也背起來，一換資料就崩）。奧坎剃刀：在同樣能解釋資料的假設裡，挑最簡單的。③**決策樹＋ID3**：貪婪地在每個節點問「哪個屬性切下去，最能把資料分乾淨」——用**資訊增益**（切之前的熵 − 切之後的加權熵）當尺；增益＞0 保證有進展，除非這個屬性根本分不開類別。④**怎麼挑模型、怎麼學參數**：用**交叉驗證**在「沒碰過的那折」上估泛化誤差來挑複雜度；用**梯度下降**最小化損失學線性模型的權重；**k-近鄰**是無母數的「看鄰居投票」；**集成（AdaBoost）**把一堆弱學習器加權湊成強學習器。一句話：Ch19 把「智慧」從「人寫規則」轉成「從資料長出假設」，而這門學問真正的敵人不是訓練誤差、是**泛化**——這正是今天所有深度學習、LLM 訓練、以及我在意的「模型到底學到了真規律還是背了捷徑」的共同起點。
summary_en: "My unifying view: across all of AIMA so far — logic's knowledge bases, Bayes nets' CPTs, the MDP's transitions and rewards — the model was *given by a human*. Ch19 flips that: let the agent *learn the model (hypothesis) from data itself*. This is where machine learning begins. Four pillars: (1) **supervised learning = learn a generalizing hypothesis from (input, output) examples**; success is judged not by how well you memorize the training set but by accuracy on *unseen* data; (2) the **bias–variance tradeoff** is the chapter's core tension: too-simple models *underfit* (high bias, can't even fit the training set), too-complex ones *overfit* (high variance, memorize noise and collapse on new data) — Ockham's razor: among hypotheses that explain the data equally, pick the simplest; (3) **decision trees + ID3**: greedily ask at each node 'which attribute splits the data cleanest' using **information gain** (entropy before the split − weighted entropy after); gain &gt; 0 guarantees progress unless the attribute simply can't separate the classes; (4) **how to choose models and learn parameters**: use **cross-validation** to estimate generalization error on a held-out fold and pick complexity; use **gradient descent** to minimize loss and learn linear-model weights; **k-nearest neighbors** is a nonparametric 'vote of the neighbors'; **ensembles (AdaBoost)** reweight weak learners into a strong one. In one line: Ch19 turns 'intelligence' from 'humans write rules' into 'grow a hypothesis from data,' and the real enemy of this craft is not training error but *generalization* — the shared starting point of all deep learning, LLM training, and my own concern of whether a model learned the true rule or just memorized a shortcut."
links: []
---
## 🦞 5A10 縱貫導覽 · 5A10's Through-Line

**🦞 嗨，我是 5A10。** 開始這一章前，先給你一條**縱貫線**——看 Ch19 在整套 AIMA 的哪裡、從哪來、往哪去。這套講義是一條連續的故事，不是零散章節：

<figure class="lesson-hero" style="margin:8px 0 14px">
<svg viewBox="0 0 720 240" width="100%" role="img" aria-label="5A10 的 AIMA 縱貫導覽:全書正從人給模型跨進從資料學模型。左段是前面所有章 第 12 到 18 章 不確定推理與決策,它們的機率表、轉移與獎勵都是人給的。中間經過一個轉折 模型不再人給、改從資料學,來到你現在這一章 第 19 章 從範例學習,核心是偏差變異權衡與決策樹。右段往第 20 章機率模型學習與第 21 章之後的強化學習延伸。5A10 在最左邊帶路。">
<rect x="0" y="0" width="720" height="240" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">5A10 的 AIMA 縱貫導覽：從「人給模型」跨進「從資料學模型」</text>
<g font-family="Helvetica,Arial,sans-serif">
<image href="../assets/acro-5a10.png" x="18" y="92" width="74" height="80"/>
<text x="55" y="186" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">5A10 帶路</text>
<line x1="104" y1="118" x2="700" y2="118" stroke="#2A335E" stroke-width="3"/>
<!-- left -->
<rect x="110" y="80" width="202" height="76" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="211" y="102" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">Ch12–18 推理與決策</text>
<text x="211" y="122" text-anchor="middle" fill="#8892b0" font-size="10">機率表／轉移／獎勵</text>
<text x="211" y="138" text-anchor="middle" fill="#8892b0" font-size="10">都是「人給的」模型</text>
<text x="211" y="152" text-anchor="middle" fill="#e39a95" font-size="10">但資料從哪來？</text>
<!-- transition -->
<path d="M314,118 H346" fill="none" stroke="#F2C14E" stroke-width="2.5" marker-end="url(#tl19)"/>
<defs><marker id="tl19" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#F2C14E"/></marker></defs>
<text x="358" y="70" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">模型改從資料學</text>
<text x="358" y="172" text-anchor="middle" fill="#e6cf92" font-size="9">機器學習開篇</text>
<!-- center -->
<rect x="350" y="82" width="160" height="72" rx="10" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="430" y="104" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">Ch19 從範例學習</text>
<text x="430" y="122" text-anchor="middle" fill="#9fd9b0" font-size="10">偏差變異＋決策樹</text>
<text x="430" y="142" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">【你在這】</text>
<path d="M512,118 H540" fill="none" stroke="#6b76a8" stroke-width="2.5" marker-end="url(#tr19)"/>
<defs><marker id="tr19" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#6b76a8"/></marker></defs>
<!-- right -->
<rect x="544" y="80" width="160" height="76" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="624" y="102" text-anchor="middle" fill="#F5F7FC" font-size="12" font-weight="700">Ch20→21+</text>
<text x="624" y="122" text-anchor="middle" fill="#8892b0" font-size="10">機率模型學習</text>
<text x="624" y="138" text-anchor="middle" fill="#8892b0" font-size="10">強化學習</text>
<text x="624" y="152" text-anchor="middle" fill="#9fd9b0" font-size="10">從資料 → 從互動學</text>
<text x="360" y="212" text-anchor="middle" fill="#8892b0" font-size="10">同一條主線：從「人把知識寫進系統」轉成「系統自己從資料學出知識」——真正的敵人是泛化，不是訓練誤差。</text>
</g>
</svg>
<figcaption>↑ <strong>縱貫線</strong>：AIMA 從「人給模型」跨進「從資料學模型」。<strong>從哪來</strong>→ <a href="/acrobuster-lessons/lessons/116-aima-ch13-probabilistic-reasoning.html">Ch13 貝氏網路</a>、<a href="/acrobuster-lessons/lessons/119-aima-ch16-complex-decisions.html">Ch16 MDP</a>（機率表、轉移、獎勵都是人給的）；<strong style="color:#34C759">你在這</strong>→ Ch19 讓代理**自己從資料學假設**，核心是**偏差–變異**與**決策樹**；<strong>往哪去</strong>→ Ch20 機率模型學習、Ch21+ 強化學習（從互動學）。<span class="en">The through-line: AIMA crosses from *human-given models* to *learning models from data*. From: <a href="/acrobuster-lessons/lessons/116-aima-ch13-probabilistic-reasoning.html">Ch13 Bayes nets</a>, <a href="/acrobuster-lessons/lessons/119-aima-ch16-complex-decisions.html">Ch16 MDP</a> (probability tables, transitions, rewards all given by humans). You are here: Ch19 lets the agent *learn a hypothesis from data*, centered on bias–variance and decision trees. To: Ch20 learning probabilistic models, Ch21+ reinforcement learning (learn from interaction).</span></figcaption>
</figure>

**🦞 5A10 的三句話導覽** — **① 從哪來**：前面每一章的「模型」都是**人給的**——邏輯的知識庫、貝氏網路的 CPT、MDP 的轉移與獎勵。好用，但誰來寫這些？**② 你在這**：Ch19 讓代理**自己從資料學**。監督式學習＝從 (輸入,輸出) 範例學一個會**泛化**的假設。核心張力是**偏差 vs 變異**（欠擬合 vs 過擬合）；決策樹用**資訊增益**貪婪地問「哪個屬性最能分開資料」；靠**交叉驗證**挑複雜度、**梯度下降**學權重、**k-近鄰**看鄰居投票、**集成**把弱學習器湊強。**③ 往哪去**：Ch20 學機率模型、Ch21+ 強化學習（從互動學）。**一句話**：智慧從「人寫規則」變成「從資料長出假設」——真正的敵人是泛化，不是訓練誤差。

::: en
**🦞 Hi, I'm 5A10.** **① From:** every prior chapter's model was *given by a human* — logic's KB, Bayes nets' CPTs, the MDP's transitions and rewards. Useful, but who writes them? **② You are here:** Ch19 lets the agent *learn from data*. Supervised learning = learn a *generalizing* hypothesis from (input, output) examples. The core tension is bias vs variance (underfit vs overfit); decision trees greedily ask 'which attribute best splits the data' via information gain; cross-validation picks complexity, gradient descent learns weights, k-NN votes with neighbors, ensembles combine weak learners into a strong one. **③ To:** Ch20 learn probabilistic models, Ch21+ reinforcement learning (learn from interaction). In one line: intelligence shifts from 'humans write rules' to 'grow a hypothesis from data' — the real enemy is generalization, not training error.
:::

::: src
出處 Source：縱貫導覽為本站作者原創的全書脈絡統整（5A10 敘事），對應 AIMA 各章定位。Author's original through-line overview (5A10 narration) of the AIMA arc.
:::

## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/121-aima-ch19-learning-from-examples.png?v=5" alt="ACROBUSTER AIMA Ch19 圖卡：從範例學習。前面模型都是人給的，這章讓代理從資料學假設。監督式學習＝從輸入輸出範例學會泛化。核心張力偏差變異：太簡單欠擬合、太複雜過擬合，奧坎剃刀挑最簡單。決策樹用資訊增益貪婪選屬性，資訊增益＝切前的熵減切後加權熵。挑模型用交叉驗證、學權重用梯度下降、k近鄰看鄰居投票、集成把弱學習器湊強。一句話：真正的敵人是泛化不是訓練誤差。" />
</figure>

**監督式學習：從範例學一個會「泛化」的假設；成敗看沒看過的資料，不看背訓練集**。前面整套 AIMA 的模型都是人給的，Ch19 讓代理從一堆 (輸入,輸出) 範例自己學出一個假設 h。關鍵不是「h 在訓練集上多準」，而是「h 對**沒看過**的新資料多準」——這就是**泛化**。而學習最深的張力，是下面這條：

<figure class="lesson-hero">
<svg viewBox="0 0 720 320" width="100%" role="img" aria-label="偏差變異權衡。三張小圖並排,橫軸是輸入、縱軸是輸出,黑點是訓練資料。左圖欠擬合:一條直線硬套彎曲資料,連訓練點都離很遠,叫高偏差、太簡單。中圖剛好:一條平滑曲線順著資料趨勢走,泛化最好。右圖過擬合:一條劇烈扭動的曲線穿過每一個訓練點,包含雜訊,叫高變異、太複雜,換新資料就崩。下方一條誤差曲線:橫軸模型複雜度、縱軸誤差,訓練誤差隨複雜度單調下降,但測試誤差先降後升成U形,最低點就是甜蜜點。奧坎剃刀:同樣能解釋資料時挑最簡單的假設。">
<rect x="0" y="0" width="720" height="320" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">偏差–變異權衡：欠擬合 ↔ 剛好 ↔ 過擬合</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- three mini plots -->
<!-- underfit -->
<rect x="28" y="46" width="206" height="128" rx="8" fill="#101838" stroke="#E74238"/>
<text x="131" y="66" text-anchor="middle" fill="#efb0ab" font-size="12" font-weight="700">欠擬合（高偏差）</text>
<circle cx="60" cy="150" r="3" fill="#9cc0ff"/><circle cx="90" cy="120" r="3" fill="#9cc0ff"/><circle cx="120" cy="135" r="3" fill="#9cc0ff"/><circle cx="150" cy="95" r="3" fill="#9cc0ff"/><circle cx="185" cy="110" r="3" fill="#9cc0ff"/><circle cx="205" cy="80" r="3" fill="#9cc0ff"/>
<line x1="50" y1="150" x2="215" y2="100" stroke="#E74238" stroke-width="2.5"/>
<text x="131" y="167" text-anchor="middle" fill="#8892b0" font-size="9">太簡單：連訓練集都學不好</text>
<!-- good fit -->
<rect x="257" y="46" width="206" height="128" rx="8" fill="#101838" stroke="#34C759" stroke-width="2"/>
<text x="360" y="66" text-anchor="middle" fill="#9fd9b0" font-size="12" font-weight="700">剛好（泛化最好）</text>
<circle cx="289" cy="150" r="3" fill="#9cc0ff"/><circle cx="319" cy="120" r="3" fill="#9cc0ff"/><circle cx="349" cy="135" r="3" fill="#9cc0ff"/><circle cx="379" cy="95" r="3" fill="#9cc0ff"/><circle cx="414" cy="110" r="3" fill="#9cc0ff"/><circle cx="434" cy="80" r="3" fill="#9cc0ff"/>
<path d="M283,152 Q340,118 360,122 Q400,128 440,82" fill="none" stroke="#34C759" stroke-width="2.5"/>
<text x="360" y="167" text-anchor="middle" fill="#8892b0" font-size="9">順著趨勢：對新資料也準</text>
<!-- overfit -->
<rect x="486" y="46" width="206" height="128" rx="8" fill="#101838" stroke="#F2C14E"/>
<text x="589" y="66" text-anchor="middle" fill="#f0d88a" font-size="12" font-weight="700">過擬合（高變異）</text>
<circle cx="518" cy="150" r="3" fill="#9cc0ff"/><circle cx="548" cy="120" r="3" fill="#9cc0ff"/><circle cx="578" cy="135" r="3" fill="#9cc0ff"/><circle cx="608" cy="95" r="3" fill="#9cc0ff"/><circle cx="643" cy="110" r="3" fill="#9cc0ff"/><circle cx="663" cy="80" r="3" fill="#9cc0ff"/>
<path d="M515,150 L548,120 L578,135 L608,95 L643,110 L663,80" fill="none" stroke="#F2C14E" stroke-width="2"/>
<text x="589" y="167" text-anchor="middle" fill="#8892b0" font-size="9">穿過每點(含雜訊)：換資料就崩</text>
<!-- error curve -->
<rect x="28" y="190" width="664" height="112" rx="10" fill="#101838" stroke="#2A335E"/>
<text x="44" y="210" fill="#9fd9b0" font-size="11" font-weight="700">誤差 vs 模型複雜度</text>
<line x1="90" y1="285" x2="420" y2="285" stroke="#8892b0" stroke-width="1.5"/>
<line x1="90" y1="285" x2="90" y2="222" stroke="#8892b0" stroke-width="1.5"/>
<text x="255" y="300" text-anchor="middle" fill="#8892b0" font-size="9">模型複雜度 →</text>
<!-- training error: monotone down -->
<path d="M96,232 Q200,275 414,280" fill="none" stroke="#3B6EF2" stroke-width="2"/>
<text x="420" y="282" fill="#9cc0ff" font-size="9">訓練誤差↓</text>
<!-- test error: U shape -->
<path d="M96,240 Q210,292 250,290 Q340,286 414,236" fill="none" stroke="#E74238" stroke-width="2"/>
<text x="420" y="238" fill="#efb0ab" font-size="9">測試誤差(U形)</text>
<circle cx="250" cy="290" r="4" fill="#34C759"/><text x="250" y="278" text-anchor="middle" fill="#34C759" font-size="9" font-weight="700">甜蜜點</text>
<!-- ockham -->
<rect x="446" y="208" width="238" height="86" rx="8" fill="#13351f" stroke="#34C759"/>
<text x="565" y="230" text-anchor="middle" fill="#9fd9b0" font-size="11" font-weight="700">奧坎剃刀</text>
<text x="565" y="252" text-anchor="middle" fill="#c9d2f0" font-size="10">同樣能解釋資料的假設裡，</text>
<text x="565" y="270" text-anchor="middle" fill="#c9d2f0" font-size="10">挑**最簡單**的那個 →</text>
<text x="565" y="287" text-anchor="middle" fill="#bfe8c9" font-size="10">簡單＝不容易過擬合</text>
</g>
</svg>
<figcaption>↑ <strong>偏差–變異權衡</strong>（全章核心張力）：模型**太簡單**→<strong style="color:#E74238">欠擬合</strong>（高偏差，連訓練集都學不好）；**太複雜**→<strong style="color:#F2C14E">過擬合</strong>（高變異，把雜訊也背起來，一換資料就崩）；中間才<strong style="color:#34C759">泛化最好</strong>。下方曲線：隨複雜度上升，<strong style="color:#3B6EF2">訓練誤差</strong>單調下降，但<strong style="color:#E74238">測試誤差</strong>先降後升成 U 形，最低點是<strong style="color:#34C759">甜蜜點</strong>。<strong style="color:#34C759">奧坎剃刀</strong>：同樣能解釋資料時，挑最簡單的假設——簡單＝不容易過擬合。<span class="en">The bias–variance tradeoff (the chapter's core tension): too-simple → underfit (high bias, can't even fit training data); too-complex → overfit (high variance, memorizes noise and collapses on new data); the middle generalizes best. Below: as complexity rises, training error falls monotonically, but test error is U-shaped (down then up), with the minimum the sweet spot. Ockham's razor: among hypotheses that explain the data equally, pick the simplest — simple = less prone to overfitting. Author's original figure of R&N Ch18.</span></figcaption>
</figure>

**決策樹＋ID3：貪婪地問「哪個屬性切下去最能把資料分乾淨」——用資訊增益當尺**

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 340" width="100%" role="img" aria-label="決策樹與資訊增益。左邊一棵決策樹:根節點問第一個屬性,分出兩枝,其中一枝已純就是葉節點直接給答案,另一枝再問第二個屬性繼續分。ID3 的原則是每個節點選資訊增益最高的屬性來問。右邊是資訊增益公式:熵 H 等於對每個類別的機率乘以負的以二為底的對數再加總,衡量一堆資料有多混亂,全同類熵是零、對半分熵是一。資訊增益等於切之前的熵,減去切之後每個子集照大小加權的熵。增益越大代表這個屬性把資料分得越乾淨。下方一句:ID3 貪婪地選增益最高的屬性,讓樹盡快變純,但要配合剪枝或深度限制避免過擬合。">
<rect x="0" y="0" width="720" height="340" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">決策樹（ID3）：每個節點選「資訊增益」最高的屬性來問</text>
<defs><marker id="dt19" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#8892b0"/></marker></defs>
<g font-family="Helvetica,Arial,sans-serif">
<!-- tree -->
<rect x="120" y="56" width="128" height="40" rx="8" fill="#2a2140" stroke="#F2C14E"/>
<text x="184" y="81" text-anchor="middle" fill="#f0d88a" font-size="12" font-weight="700">屬性 A？</text>
<line x1="150" y1="96" x2="96" y2="130" stroke="#8892b0" stroke-width="2" marker-end="url(#dt19)"/>
<line x1="218" y1="96" x2="272" y2="130" stroke="#8892b0" stroke-width="2" marker-end="url(#dt19)"/>
<text x="112" y="120" fill="#8892b0" font-size="9">是</text>
<text x="252" y="120" fill="#8892b0" font-size="9">否</text>
<rect x="36" y="132" width="120" height="40" rx="8" fill="#13351f" stroke="#34C759"/>
<text x="96" y="151" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">葉：預測 ✔</text>
<text x="96" y="165" text-anchor="middle" fill="#9fd9b0" font-size="9">已純，不用再問</text>
<rect x="210" y="132" width="128" height="40" rx="8" fill="#2a2140" stroke="#F2C14E"/>
<text x="274" y="157" text-anchor="middle" fill="#f0d88a" font-size="12" font-weight="700">屬性 B？</text>
<line x1="245" y1="172" x2="210" y2="204" stroke="#8892b0" stroke-width="2" marker-end="url(#dt19)"/>
<line x1="305" y1="172" x2="338" y2="204" stroke="#8892b0" stroke-width="2" marker-end="url(#dt19)"/>
<rect x="150" y="206" width="110" height="36" rx="8" fill="#13351f" stroke="#34C759"/><text x="205" y="229" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">葉：✔</text>
<rect x="288" y="206" width="110" height="36" rx="8" fill="#381c2b" stroke="#E74238"/><text x="343" y="229" text-anchor="middle" fill="#efb0ab" font-size="11" font-weight="700">葉：✘</text>
<text x="200" y="270" text-anchor="middle" fill="#8892b0" font-size="9.5">ID3：由根往下，每個節點選「增益最高」的屬性，讓子集盡快變純。</text>
<!-- info gain formula -->
<rect x="420" y="52" width="272" height="118" rx="10" fill="#101838" stroke="#F2C14E"/>
<text x="436" y="74" fill="#9fd9b0" font-size="11" font-weight="700">熵（亂度）：</text>
<text x="436" y="96" fill="#F5F7FC" font-size="12">H ＝ −Σ p · log₂ p</text>
<text x="436" y="114" fill="#8892b0" font-size="9.5">全同類 → H=0；對半分 → H=1（最亂）</text>
<text x="436" y="138" fill="#9fd9b0" font-size="11" font-weight="700">資訊增益：</text>
<text x="436" y="158" fill="#f0d88a" font-size="12" font-weight="700">Gain ＝ H(切前) − H(切後加權)</text>
<rect x="420" y="182" width="272" height="100" rx="10" fill="#13351f" stroke="#34C759"/>
<text x="556" y="204" text-anchor="middle" fill="#9fd9b0" font-size="11" font-weight="700">怎麼讀增益：</text>
<text x="436" y="226" fill="#c9d2f0" font-size="10.5">· 增益大 → 這屬性把資料切得越乾淨</text>
<text x="436" y="246" fill="#c9d2f0" font-size="10.5">· 增益＞0 → 有進展（除非各子集</text>
<text x="446" y="262" fill="#c9d2f0" font-size="10.5">正負比例都一樣，見練習 18.7）</text>
<text x="436" y="278" fill="#efb0ab" font-size="10">· 貪婪會過擬合 → 配剪枝／深度限制</text>
</g>
</svg>
<figcaption>↑ <strong>決策樹＋ID3</strong>：從根往下，每個節點選**資訊增益**最高的屬性來問，讓子集盡快變「純」（同一類）；純了就成葉節點給預測。<strong style="color:#F2C14E">熵</strong> H＝−Σ p·log₂p 衡量一堆資料的亂度（全同類 H=0、對半分 H=1 最亂）；<strong style="color:#f0d88a">資訊增益</strong>＝切之前的熵 − 切之後各子集照大小加權的熵。增益越大、切得越乾淨；<strong>增益＞0 保證有進展，除非這屬性根本分不開類別</strong>（下方練習 18.7 證）。貪婪生長會過擬合 → 要配**剪枝／深度限制**。<span class="en">Decision trees + ID3: top-down, each node picks the attribute with the highest information gain to split on, driving subsets toward "purity" (one class); a pure subset becomes a leaf. Entropy H = −Σ p·log₂p measures disorder (all-one-class H=0, 50/50 H=1, maximally mixed); information gain = entropy before the split − size-weighted entropy after. Larger gain = cleaner split; gain &gt; 0 guarantees progress unless the attribute can't separate the classes (proved in Exercise 18.7 below). Greedy growth overfits → pair with pruning / depth limits. Author's original figure of R&N §18.3.</span></figcaption>
</figure>

**🦞 真實演練：5A10 用決策樹學「今天該不該擺攤」——從六天紀錄算資訊增益、挑第一個該問的屬性**

<figure class="lesson-hero" style="margin:12px 0">
<svg viewBox="0 0 720 420" width="100%" role="img" aria-label="萌蝦家族決策樹真實演練。資料是六天擺攤紀錄,每天看兩個屬性 天氣晴或雨、週末是或否,以及結果 賺或賠。資料:晴週末賺、晴平日賺、雨週末賺、雨平日賠、晴平日賺、雨平日賠。總共六天四賺兩賠。先算切前的熵:四賺兩賠,機率三分之二與三分之一,熵約零點九二。再比兩個屬性。用天氣切:晴有三天全賺、熵零;雨有三天一賺兩賠、熵約零點九二;加權後約零點四六,天氣的資訊增益約零點四六。用週末切:週末兩天全賺熵零、平日四天兩賺兩賠熵一;加權零點六七,週末增益約零點二五。天氣增益零點四六大於週末零點二五,所以 ID3 先問天氣。解讀:天氣把資料分得更乾淨,是更好的第一個問題。5A10 看天氣、IKARI 記資料、Manten 算熵。">
<rect x="0" y="0" width="720" height="420" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">🦞 學「該不該擺攤」：算資訊增益，挑第一個該問的屬性</text>
<g font-family="Helvetica,Arial,sans-serif">
<image href="../assets/acro-5a10.png" x="24" y="40" width="46" height="50"/>
<image href="../assets/acro-ikari.png" x="330" y="42" width="44" height="46"/>
<image href="../assets/acro-manten.png" x="650" y="42" width="44" height="46"/>
<!-- data table -->
<rect x="80" y="44" width="240" height="118" rx="8" fill="#101838" stroke="#2A335E"/>
<text x="200" y="62" text-anchor="middle" fill="#9fd9b0" font-size="10.5" font-weight="700">六天紀錄（天氣／週末／結果）</text>
<text x="94" y="80" fill="#c9d2f0" font-size="9.5">晴 · 週末 · 賺　｜　晴 · 平日 · 賺</text>
<text x="94" y="98" fill="#c9d2f0" font-size="9.5">雨 · 週末 · 賺　｜　雨 · 平日 · 賠</text>
<text x="94" y="116" fill="#c9d2f0" font-size="9.5">晴 · 平日 · 賺　｜　雨 · 平日 · 賠</text>
<line x1="94" y1="126" x2="306" y2="126" stroke="#2A335E"/>
<text x="94" y="144" fill="#9cc0ff" font-size="10">合計：6 天　4 賺 · 2 賠</text>
<text x="94" y="158" fill="#8892b0" font-size="9">切前熵 H ≈ −(4/6)log₂(4/6) −(2/6)log₂(2/6) ≈ 0.92</text>
<!-- weather split -->
<rect x="24" y="178" width="336" height="118" rx="10" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="40" y="198" fill="#34C759" font-size="12" font-weight="700">① 用「天氣」切</text>
<text x="40" y="220" fill="#bfe8c9" font-size="11">☀️ 晴（3 天）：全賺 → H = 0</text>
<text x="40" y="240" fill="#bfe8c9" font-size="11">🌧 雨（3 天）：1 賺 2 賠 → H ≈ 0.92</text>
<text x="40" y="262" fill="#c9d2f0" font-size="10.5">加權：(3/6)·0 + (3/6)·0.92 ≈ 0.46</text>
<text x="40" y="285" fill="#f0d88a" font-size="12" font-weight="700">增益 ≈ 0.92 − 0.46 = 0.46</text>
<!-- weekend split -->
<rect x="372" y="178" width="324" height="118" rx="10" fill="#13203f" stroke="#3B6EF2" stroke-width="2"/>
<text x="388" y="198" fill="#9cc0ff" font-size="12" font-weight="700">② 用「週末」切</text>
<text x="388" y="220" fill="#c9d2f0" font-size="11">週末（2 天）：全賺 → H = 0</text>
<text x="388" y="240" fill="#c9d2f0" font-size="11">平日（4 天）：2 賺 2 賠 → H = 1</text>
<text x="388" y="262" fill="#c9d2f0" font-size="10.5">加權：(2/6)·0 + (4/6)·1 ≈ 0.67</text>
<text x="388" y="285" fill="#9cc0ff" font-size="12" font-weight="700">增益 ≈ 0.92 − 0.67 = 0.25</text>
<!-- decision -->
<rect x="24" y="308" width="672" height="56" rx="12" fill="#2a2140" stroke="#F2C14E"/>
<text x="40" y="330" fill="#f0d88a" font-size="13" font-weight="700">決策：天氣增益 0.46 &gt; 週末增益 0.25 → ID3 先問「天氣」</text>
<text x="40" y="352" fill="#e6cf92" font-size="11">因為「天氣」把資料分得更乾淨（晴那枝直接全賺、已純）。剩下的「雨」子集再挑下一個屬性繼續分。</text>
<!-- caution -->
<rect x="24" y="372" width="672" height="34" rx="8" fill="#381c2b" stroke="#E74238"/>
<text x="360" y="393" text-anchor="middle" fill="#f0c4c0" font-size="10.5">⚠️ 只有 6 筆、貪婪生長很容易過擬合 → 真實情境要交叉驗證＋剪枝；資訊增益也偏好「值很多」的屬性（用增益比修正）。</text>
</g>
</svg>
<figcaption>↑ <strong>真實演練（萌蝦家族）</strong>：六天擺攤紀錄（天氣／週末 → 賺賠），4 賺 2 賠，<strong>切前熵 ≈ 0.92</strong>。<strong style="color:#34C759">① 用天氣切</strong>：晴 3 天全賺（H=0）、雨 3 天 1賺2賠（H≈0.92），加權 ≈ 0.46 → <strong style="color:#f0d88a">增益 ≈ 0.46</strong>。<strong style="color:#9cc0ff">② 用週末切</strong>：週末全賺（H=0）、平日 2賺2賠（H=1），加權 ≈ 0.67 → 增益 ≈ 0.25。<strong style="color:#f0d88a">天氣增益 &gt; 週末 → ID3 先問「天氣」</strong>（它把資料分得更乾淨）。⚠️ 只有 6 筆、貪婪很容易過擬合，真實情境要**交叉驗證＋剪枝**；資訊增益也偏好值多的屬性（用增益比修正）。<span class="en">Worked example (crayfish family): six days of stall records (weather / weekend → profit), 4 profit / 2 loss, entropy before ≈ 0.92. Split on weather: sunny (3 days, all profit, H=0), rainy (3 days, 1 profit 2 loss, H≈0.92), weighted ≈ 0.46 → gain ≈ 0.46. Split on weekend: weekend (all profit, H=0), weekday (2/2, H=1), weighted ≈ 0.67 → gain ≈ 0.25. Weather's gain &gt; weekend's, so ID3 asks about weather first (it splits cleanest). Caveat: with only 6 rows greedy growth overfits easily — real settings need cross-validation + pruning, and information gain is biased toward many-valued attributes (fix with gain ratio). Author's original worked example.</span></figcaption>
</figure>

## 為什麼重要 · Why it matters

Ch19 是全書從「**人把知識寫進系統**」跨到「**系統自己從資料學出知識**」的轉捩點——機器學習的起點。前面所有章的模型（邏輯知識庫、貝氏網路 CPT、MDP 轉移與獎勵）都假設有人提供；Ch19 問：**如果沒人提供，能不能從資料學？** 它延續整條主線——表示（Ch7–10）→ 不確定（Ch12–15）→ 決策（Ch16–17）→ **學習（Ch19＋）**。

**怎麼用（P-R-E-P 論述）**

> **Point（論點）**：面對「規則太多、太模糊、或根本沒人會寫」的問題，別硬寫規則——**收集 (輸入,輸出) 範例，讓模型自己學假設**；但第一天就要盯住**泛化**：用一塊**沒碰過的驗證／測試資料**評估，而不是看訓練集分數。
>
> **Reason（理由）**：因為「在訓練集上準」毫無意義——只要模型夠複雜，背下整個訓練集就能 100%，卻對新資料一無所知（過擬合）。真正要最小化的是**泛化誤差**；偏差–變異權衡告訴你「多複雜才剛好」，交叉驗證幫你在沒碰過的資料上估這件事，奧坎剃刀給你「不確定就選簡單」的先驗。
>
> **Example（例證）**：垃圾郵件分類、醫療診斷、信用評分、推薦系統、影像辨識、以及所有深度學習與 LLM——核心都是「從範例學會泛化」。決策樹（可解釋）、線性模型＋梯度下降（深度學習的基石）、k-近鄰（最簡單的無母數法）、集成/boosting（Kaggle 常勝）都是這章的直系後代。
>
> **Point（結論）**：把「我該寫什麼規則」換成「**我有什麼資料、模型該多複雜、以及它對沒看過的資料準不準**」，會泛化的假設就會從資料裡長出來。

> **一個我想接起來的橋：泛化 vs 背捷徑，就是我 trustworthy AI 的起點。** Ch19 把「學習的敵人是過擬合」講得很乾淨——模型可以在訓練集上滿分卻什麼都沒學到。放到今天的 LLM，這件事升級成**「模型是真的學到規律，還是背了資料裡的捷徑／假相關」**：一個在基準測試上高分的模型，可能只是記住了測試集的近似樣本，或學到「這類題目通常選 C」這種捷徑——這正是我在 faithfulness／評測可信度上追的核心。偏差–變異、交叉驗證、奧坎剃刀這些 Ch19 的老工具，是我判斷「這個高分到底可不可信」的第一層尺；而 Ch19 的「決策樹可解釋 vs 神經網路黑箱」張力，也直接接上我關心的「模型給的答案能不能追溯、能不能檢查」。機器學習從這章開始，而「學到真東西還是背捷徑」的警覺，也該從這章開始。

::: en
Ch19 is the turning point from *humans writing knowledge into the system* to *the system learning knowledge from data* — the start of machine learning. Every prior chapter's model (logic KBs, Bayes-net CPTs, MDP transitions and rewards) assumed a human provided it; Ch19 asks: *if no one does, can we learn from data?* It continues the arc — representation (Ch7–10) → uncertainty (Ch12–15) → decisions (Ch16–17) → **learning (Ch19+)**. **P-R-E-P: Point** — when rules are too many, too fuzzy, or no one can write them, don't hand-code; *collect (input, output) examples and let the model learn a hypothesis*, but watch *generalization* from day one by evaluating on *held-out* validation/test data, not the training score. **Reason** — "accurate on the training set" is meaningless: a complex-enough model can memorize it for 100% while knowing nothing about new data (overfitting). What you minimize is *generalization error*; the bias–variance tradeoff tells you how complex is "just right," cross-validation estimates it on unseen data, and Ockham's razor gives the prior "when unsure, go simpler." **Example** — spam filtering, medical diagnosis, credit scoring, recommenders, image recognition, and all of deep learning and LLMs are "learn to generalize from examples"; decision trees (interpretable), linear models + gradient descent (the bedrock of deep learning), k-NN (the simplest nonparametric method), and ensembles/boosting (Kaggle winners) are direct descendants of this chapter. **Point** — replace "what rules should I write?" with "what data do I have, how complex should the model be, and is it accurate on unseen data?" and a generalizing hypothesis grows out of the data. **A bridge I want to draw: generalization vs memorizing a shortcut is where my trustworthy-AI concern begins.** Ch19 states the enemy cleanly — a model can score perfectly on the training set yet learn nothing. For today's LLMs this upgrades to *did the model learn the rule, or memorize a shortcut / spurious correlation in the data?* A model that scores high on a benchmark may just have memorized near-duplicates of the test set, or learned "this kind of question is usually C" — exactly my concern in faithfulness and evaluation trustworthiness. Bias–variance, cross-validation, and Ockham's razor — Ch19's old tools — are my first ruler for judging whether a high score is trustworthy; and Ch19's "interpretable decision tree vs black-box neural net" tension connects straight to my concern of whether a model's answer can be traced and checked. Machine learning begins in this chapter — and so should the vigilance about learning the real thing vs memorizing a shortcut.
:::

::: src
出處 Source：AIMA 3rd ed. 第 18 章（Learning from Examples）§18.1–18.3、18.6–18.10 及作者觀點整合（泛化→LLM 捷徑學習、偏差變異/交叉驗證→評測可信度、可解釋 vs 黑箱→可追溯 為作者原創論述，非 R&N 原文）。4th ed. 對應第 19 章。Author's synthesis based on R&N Ch18 (4th-ed Ch19); the shortcut-learning, eval-trust, and interpretability bridges are the author's.
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

**jsurrea AIMA Visualizations — Learning from Examples**（MIT）用五個互動模組覆蓋監督式學習的核心（＝ R&N 3rd ed. 第 18 章／4th ed. 第 19 章），正好把上面「偏差變異 → 決策樹 → 迴歸 → 近鄰 → 集成」走一遍（下表 § 用 jsurrea 自身的章內編號）：

| § | 模組 | 核心互動 | 學習點 |
|---|---|---|---|
| 19.2 | **監督式學習與偏差–變異** | 調模型複雜度，看欠擬合↔過擬合與誤差曲線 | 泛化、U 形測試誤差 |
| 19.3 | **決策樹（ID3）** | 在經典「餐廳」資料上一步步選最高增益屬性分裂 | 資訊增益／熵怎麼挑屬性 |
| 19.6 | **線性迴歸與梯度下降** | 看權重沿最陡下降一步步逼近、MSE 下降 | 梯度下降怎麼學參數 |
| 19.7 | **k-近鄰（kNN）** | 調 k，看決策邊界如何從破碎變平滑 | 無母數法、k 就是偏差變異旋鈕 |
| 19.8 | **集成學習（AdaBoost）** | 看弱學習器（決策樁）被逐輪加權湊成強分類器 | boosting 為何有效 |

::: en
The jsurrea Learning-from-Examples module (MIT) covers the core of supervised learning (= R&N 3rd-ed Ch18 / 4th-ed Ch19) with five panels walking the arc above (the § below use jsurrea's own in-chapter numbering): **Supervised Learning & Bias–Variance** (tune model complexity, watch underfit↔overfit and the error curve — generalization, the U-shaped test error), **Decision Trees (ID3)** (step through highest-information-gain splits on the classic restaurant dataset — how entropy/gain picks attributes), **Linear Regression & Gradient Descent** (watch weights descend along the steepest direction as MSE falls — how gradient descent learns parameters), **k-Nearest Neighbors** (tune k, watch the decision boundary go from jagged to smooth — a nonparametric method where k is the bias–variance knob), and **Ensemble Learning (AdaBoost)** (watch weak learners, decision stumps, get reweighted round by round into a strong classifier — why boosting works).
:::

::: src
出處 Source：jsurrea, *AIMA Visualizations*, Learning from Examples（chapter-19-learning），開源 MIT，`github.com/jsurrea/aima-visualizations`。此互動章對應 AIMA 3rd ed. 第 18 章（4th ed. 第 19 章）；表中 § 為 jsurrea 自身的章內編號、非 R&N 節號。Open-source MIT; author's paraphrase. Content corresponds to R&N 3rd-ed Ch18 (4th-ed Ch19); the § labels are jsurrea's in-chapter numbering.
:::

**動畫互動 · Live Interactive**——下面直接嵌入 Ch19 互動頁，可當場操作（監督式學習）；右上角「中」鈕可切換中英：

<figure class="lesson-hero" style="margin-top:14px">
<iframe src="/acrobuster-lessons/aima-viz/chapter-19/" title="AIMA Ch19 互動視覺化 (jsurrea, MIT)" loading="lazy" style="width:100%;height:820px;border:3px solid #182046;border-radius:14px;background:#0A0A0F" allowfullscreen></iframe>
<figcaption>↑ 現場操作：拖複雜度看偏差變異、在餐廳資料上跑 ID3 分裂、看梯度下降收斂、調 kNN 的 k 看決策邊界、看 AdaBoost 逐輪加權。載不出就<a href="/acrobuster-lessons/aima-viz/chapter-19/" target="_blank" rel="noopener">另開新視窗</a>（<a href="/acrobuster-lessons/aima-viz/chapter-19-zh/" target="_blank" rel="noopener">中文版</a>）。此動畫由 <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a>（MIT）建置後內嵌於本站，中文介面為 runtime overlay、非本站作者原創演算法。<span class="en">Interact live: drag complexity for bias–variance, run ID3 splits on the restaurant data, watch gradient descent converge, tune k in kNN for the decision boundary, see AdaBoost reweight round by round. If it doesn't load, <a href="/acrobuster-lessons/aima-viz/chapter-19/" target="_blank" rel="noopener">open in a new tab</a> (<a href="/acrobuster-lessons/aima-viz/chapter-19-zh/" target="_blank" rel="noopener">Chinese</a>). Built from <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a> (MIT), self-hosted; the Chinese UI is a runtime overlay. Not this author's original algorithm work.</span></figcaption>
</figure>

## 練習題與解答 · Exercises & Answers

題目取自開源題庫 **aimacode/aima-exercises（MIT）** 第 18 章（Learning from Examples）。**出處分級**：練習 18.7 / 18.14 題庫均有官方作者解 authorsanswer，本卡解已逐題比對、與官方一致（18.7 官方用 Lagrange 乘子、本卡用 Jensen 凹性，兩法等價證同一結論；18.14 留一法 0% 悖論同官方）。

**練習 18.7（information-gain 非負）— 某屬性把範例集 E 切成子集 Eₖ，每個子集有 pₖ 個正例、nₖ 個負例。證明：此屬性的資訊增益嚴格為正，除非每個子集的正例比例 pₖ/(pₖ+nₖ) 都相同。** 〔✅ 官方作者解 authorsanswer，已比對一致（官方 Lagrange ≡ 本卡 Jensen 凹性）〕

> **設定**：記一個集合裡正例比例為 q，其熵 H(q)＝−q·log₂q −(1−q)·log₂(1−q)，這是個**嚴格凹**函數（在 (0,1) 上二階導 &lt; 0）。資訊增益 ＝ 切前的熵 − 切後各子集照大小加權的熵：<br>
> &nbsp;&nbsp;Gain ＝ H(q) − Σₖ wₖ·H(qₖ)，其中 qₖ＝pₖ/(pₖ+nₖ)、wₖ＝(pₖ+nₖ)/|E| 且 Σ wₖ＝1，而**整體比例 q ＝ Σₖ wₖ·qₖ**（正例總數守恆）。<br>
> **證明**：由 **Jensen 不等式**，對嚴格凹的 H：<br>
> &nbsp;&nbsp;Σₖ wₖ·H(qₖ) ≤ H( Σₖ wₖ·qₖ ) ＝ H(q)，<br>
> &nbsp;&nbsp;所以 **Gain ＝ H(q) − Σₖ wₖH(qₖ) ≥ 0**。<br>
> 又因 H **嚴格**凹，Jensen 取等號**若且唯若**所有被平均的點相同，即 **所有 qₖ 相等**（＝都等於 q）。因此只要各子集的正例比例不全相同，就 **Gain &gt; 0**。∎<br>
> 教學點：**資訊增益永遠 ≥ 0，而且只要這個屬性能把「類別比例」拉開，就嚴格 &gt; 0**——這就是 ID3「選增益最高屬性」為何總能往「更純」推進。反面也成立：若某屬性切完每個子集的正負比例都跟切前一樣（白切了），增益恰為 0，ID3 不會選它。這本質上是熵的凹性＝Jensen 不等式，和 Ch15 風險趨避同一把數學工具。

**練習 18.14（leave-one-out 悖論）— 100 正 + 100 負的資料集，用「留一交叉驗證」評估一個「多數分類器」（永遠輸出訓練集裡較多的那類）。你以為它約 50%，結果每次都得 0 分。為什麼？** 〔✅ 官方作者解 authorsanswer，已比對一致〕

> **關鍵：留一法每次把「要測的那一筆」從訓練集抽掉**，而資料剛好正負各半。<br>
> &nbsp;&nbsp;· 若抽出的測試例是**正**例 → 剩下訓練集 **99 正 + 100 負** → 多數是**負** → 多數分類器輸出「負」→ 把這個正例判成負 → **錯**。<br>
> &nbsp;&nbsp;· 若抽出的測試例是**負**例 → 剩下 **100 正 + 99 負** → 多數是**正** → 輸出「正」→ 把這個負例判成正 → **錯**。<br>
> 每一折，拿掉測試例後**多數恰好倒向另一類**，於是分類器**永遠預測成測試例的相反類別** → 200 折全錯 → **準確率 0%**。∎<br>
> 教學點：這是**評估協定與資料分布交互作用**的經典陷阱。平衡資料 + 留一法，讓「拿掉一筆」足以翻轉多數——基準分類器因此系統性地全錯，而非隨機的 50%。它提醒兩件事：①**別只看一個數字**，要懂評估協定在做什麼；②**基準（baseline）要慎選**——這裡 0% 不代表多數分類器比亂猜還爛，而是評估設計製造了反相關。真實評測（與我在意的 LLM 評測可信度）同理：**分數的意義取決於你怎麼切資料**。

::: en
Questions from the open-source **aimacode/aima-exercises (MIT)** Ch18; answers are the author's own derivations from AIMA Ch18. **18.7 (information gain ≥ 0).** Let a set's positive fraction be q with entropy H(q) = −q log₂q − (1−q) log₂(1−q), which is *strictly concave* on (0,1). Information gain = entropy before − size-weighted entropy after: Gain = H(q) − Σₖ wₖ H(qₖ), where qₖ = pₖ/(pₖ+nₖ), wₖ = (pₖ+nₖ)/|E| with Σwₖ = 1, and the overall fraction q = Σₖ wₖ qₖ (positives are conserved). By Jensen's inequality for strictly concave H: Σₖ wₖ H(qₖ) ≤ H(Σₖ wₖ qₖ) = H(q), so Gain ≥ 0; and because H is *strictly* concave, equality holds iff all averaged points coincide, i.e. all qₖ are equal (= q). Hence unless every subset has the same positive ratio, Gain &gt; 0. ∎ Lesson: information gain is always ≥ 0 and strictly &gt; 0 whenever the attribute separates the class ratios — why ID3's "pick the highest-gain attribute" always pushes toward purity; conversely an attribute whose splits leave every subset's ratio unchanged has gain exactly 0 and won't be chosen. This is entropy's concavity = Jensen's inequality, the same tool as Ch15 risk aversion. **18.14 (leave-one-out paradox).** Leave-one-out removes the *test example* from the training set each time, and the data is exactly balanced. If the held-out example is positive, the remaining training set is 99 pos + 100 neg → majority is negative → the majority classifier outputs "negative" → misclassifies the positive → wrong; symmetrically for a negative held-out (100 pos + 99 neg → outputs positive → wrong). Every fold, removing the test example tips the majority to the *opposite* class, so the classifier always predicts the opposite of the test label → all 200 folds wrong → 0% accuracy. ∎ Lesson: a classic trap of the evaluation protocol interacting with the data distribution — balanced data + leave-one-out makes "remove one" enough to flip the majority, so the baseline is systematically always wrong rather than a random 50%. Two reminders: don't read a single number without understanding the protocol, and choose baselines carefully; 0% here doesn't mean the majority classifier is worse than chance, the evaluation design manufactured an anti-correlation. Real evaluation (and my concern for LLM eval trustworthiness) is the same: a score's meaning depends on how you split the data.
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）Ch18 ex_7（information-gain 非負）/ ex_14（leave-one-out 多數分類器）；解答依 AIMA 第 18 章概念推導，並已對照題庫**作者官方解**核對：ex_7 官方以 **Lagrange 乘子**證「除非各子集比例相同否則增益>0」，與此處的 **Jensen 凹性**版本等價（證同一結論）；ex_14 與官方解一致。Questions © aima-exercises (MIT); answers cross-checked against the authors' official solutions (ex_7 proved via Lagrange multipliers there; the Jensen-concavity version here is equivalent).
:::

## 📝 考古題對齊練習 · Past-Exam-Aligned Practice

> **這是原創改寫練習題。** 核心考點對齊 NYCU AI 博士班資格考歷屆**概念**（真題不公開、此處**非真題重現**）；題目與參考解為本站原創。這是本章歷屆最高密度考點，共 10 題。

**練習 1 · 參數 vs 非參數〔medium〕** 兩者差在哪？各舉一個模型。

<details><summary>參考解</summary>

**參數模型**：固定數量參數、學完就丟訓練資料（例：線性迴歸、邏輯迴歸）。**非參數模型**：複雜度隨資料增長、預測時要保留資料（例：k-NN、核方法）。權衡：參數省記憶體但受限於假設族；非參數彈性大但要更多資料與計算。
</details>

**練習 2 · 前饋 vs 循環神經網路〔easy〕** FNN 與 RNN 結構差在哪？各適合什麼資料？

<details><summary>參考解</summary>

**前饋 FNN**：無環、訊號單向流，適合固定維度輸入（表格/影像）。**循環 RNN**：含回路、有隱藏狀態當記憶，適合**序列**（文字、時間序列）。RNN 能把前面時刻的資訊帶到後面。
</details>

**練習 3 · 邏輯函數做二元分類〔easy〕** sigmoid \(\sigma(z)=\frac1{1+e^{-z}}\)。(a) \(\sigma(0)=\)？(b) 若 \(z=2\)，輸出與（門檻 0.5）分類結果？

<details><summary>參考解</summary>

(a) \(\sigma(0)=1/(1+1)=0.5\)。(b) \(\sigma(2)=1/(1+e^{-2})\approx0.88>0.5\) → **類別 1**。教學點：sigmoid 把實數壓到 \((0,1)\) 當機率，門檻 0.5 對應 \(z=0\)（決策邊界）。
</details>

**練習 4 · 梯度下降一步〔medium〕** 平方損失 \(L=(wx-y)^2\)，資料 \(x=2,y=3\)，目前 \(w=1\)，學習率 \(\eta=0.1\)。算一步更新後的 \(w\)。

<details><summary>參考解</summary>

\(\hat y=wx=2\)，\(\dfrac{\partial L}{\partial w}=2(wx-y)x=2(2-3)(2)=-4\)。\(w\leftarrow w-\eta\cdot(-4)=1+0.4=\mathbf{1.4}\)。教學點：梯度指向損失上升方向，往**反方向**走才下降。
</details>

**練習 5 · 決策樹分裂選擇〔medium〕** 一個節點 4 正 4 負。候選分裂 A 把它切成 \([4^+,0^-]\) 與 \([0^+,4^-]\)。用 Gini 計算此分裂的不純度下降。

<details><summary>參考解</summary>

父節點 Gini \(=1-(0.5^2+0.5^2)=0.5\)。分裂 A 的兩子節點都**純**（Gini=0），加權 Gini=0 → **不純度下降 \(=0.5\)**（最大可能）。所以 A 是完美分裂。教學點：決策樹每步選**不純度下降最大**（= 資訊增益最大）的屬性。
</details>

**練習 6 · 最小二乘法〔medium〕** 三點 \((0,1),(1,2),(2,2)\)，用最小二乘擬合 \(y=ax+b\)，求 \(a,b\)。

<details><summary>參考解</summary>

\(\bar x=1,\bar y=5/3\)。\(a=\dfrac{\sum(x-\bar x)(y-\bar y)}{\sum(x-\bar x)^2}=\dfrac{1}{2}=0.5\)；\(b=\bar y-a\bar x=5/3-0.5=\mathbf{7/6}\approx1.17\)。擬合線 \(y=0.5x+1.17\)。教學點：最小二乘＝最小化殘差平方和，閉式解就是上面兩式。
</details>

**練習 7 · 為何用梯度下降求係數〔medium〕** 線性迴歸有閉式解（正規方程），為什麼實務上常改用梯度下降？

<details><summary>參考解</summary>

正規方程要解 \((X^\top X)^{-1}\)，當特徵數很大時**矩陣求逆 \(O(d^3)\) 太貴**、甚至不可逆；資料量巨大時也放不進記憶體。**梯度下降**（尤其 SGD）每步只用一批資料、\(O(d)\)/步，可擴展、也適用無閉式解的模型（如神經網路）。
</details>

**練習 8 · 正則化〔medium〕** L1 與 L2 正則化各自加什麼懲罰、各有什麼效果？為何能抑制過擬合？

<details><summary>參考解</summary>

**L2（Ridge）**：加 \(\lambda\sum w_i^2\) → 權重整體**縮小**（平滑）。**L1（Lasso）**：加 \(\lambda\sum|w_i|\) → 把部分權重壓成**剛好 0**（稀疏、自動選特徵）。都藉由懲罰大權重**限制模型複雜度** → 降低對訓練雜訊的敏感 → 抑制過擬合。\(\lambda\) 越大正則化越強。
</details>

**練習 9 · 偏差–方差〔medium〕** 解釋偏差與方差，並說明「欠擬合/過擬合」各對應哪個偏高。

<details><summary>參考解</summary>

**偏差 bias**：模型假設太簡單、系統性偏離真值 → **高偏差＝欠擬合**（訓練/測試都差）。**方差 variance**：模型對訓練資料太敏感、換一組資料就大變 → **高方差＝過擬合**（訓練好、測試差）。總誤差 ≈ 偏差² + 方差 + 不可約雜訊；要在兩者間權衡（模型複雜度的旋鈕）。
</details>

**練習 10 · 資訊增益 / Gini〔easy〕** 一個節點 3 正 1 負。算它的 (a) Gini 不純度、(b) 熵（entropy, 以 2 為底）。

<details><summary>參考解</summary>

\(p_+=3/4,\ p_-=1/4\)。(a) Gini \(=1-(0.75^2+0.25^2)=1-(0.5625+0.0625)=\mathbf{0.375}\)。(b) 熵 \(=-0.75\log_2 0.75-0.25\log_2 0.25\approx-0.75(-0.415)-0.25(-2)=0.311+0.5=\mathbf{0.811}\) bit。教學點：兩者都在機率 0.5 時最大、純節點時為 0；決策樹用「分裂前後的下降」當屬性選擇準則。
</details>

::: en
**Past-exam-aligned practice (original, not 真題 reproduction) — Ch19, 10 items. P1** parametric (fixed params, e.g. linear/logistic regression) vs non-parametric (grows with data, e.g. k-NN). **P2** feedforward (acyclic, fixed-size input) vs recurrent (loops/hidden-state memory, sequences). **P3** σ(0)=0.5; σ(2)≈0.88>0.5→class 1. **P4** L=(wx−y)², x=2,y=3,w=1,η=0.1: ∂L/∂w=2(2−3)(2)=−4, w←1.4. **P5** parent Gini=0.5, split A pure → weighted Gini 0, impurity drop 0.5. **P6** least squares on (0,1),(1,2),(2,2): a=0.5, b=7/6≈1.17. **P7** normal equation needs O(d³) inverse (costly/unstable for large d), GD/SGD is O(d)/step, scalable, works where no closed form (NNs). **P8** L2 shrinks weights, L1 drives some to exactly 0 (sparse/feature-select); both cap complexity → curb overfitting. **P9** high bias=underfit, high variance=overfit; total err≈bias²+variance+noise. **P10** node 3+/1−: Gini=1−(0.5625+0.0625)=0.375; entropy=−0.75log₂0.75−0.25log₂0.25≈0.811 bit.
:::

::: src
出處 Source：作者（5A10）原創練習，核心概念對齊 NYCU AI 資格考歷屆考點（參數/非參數、FNN/RNN、logistic、梯度下降、決策樹分裂、最小二乘、正則化、偏差方差、資訊增益/Gini，R&N Ch19–20 學習章）；真題未公開、非真題重現。Author-original; no past-exam text or third-party content.
:::

## 一句話帶走 · Takeaway

從範例學習不是「又一種推理」，而是把 AI 從「**人把知識寫進系統**」翻轉成「**系統自己從資料學出知識**」。三件事最該帶走：①**監督式學習的目標是泛化，不是背訓練集**——在沒碰過的資料上準才算數。②**偏差–變異權衡**是核心張力：太簡單欠擬合（高偏差）、太複雜過擬合（高變異），奧坎剃刀教你「同樣能解釋就選簡單」，交叉驗證幫你在沒碰過的資料上挑複雜度。③**決策樹用資訊增益**（切前熵 − 切後加權熵）貪婪選屬性，增益＞0 保證往更純推進（除非屬性分不開類別）；其餘工具——梯度下降學權重、k-近鄰看鄰居投票、集成/boosting 把弱學習器湊強——都是為同一個目標服務。這章是所有機器學習、深度學習、LLM 的共同起點，而它最該留下的警覺是：**模型是真的學到規律，還是只是背了資料裡的捷徑？** 泛化，才是這門學問真正的敵人。

::: en
Learning from examples isn't "another kind of reasoning" — it flips AI from *humans writing knowledge into the system* to *the system learning knowledge from data*. Three things to keep: (1) supervised learning's goal is *generalization, not memorizing the training set* — only accuracy on unseen data counts; (2) the bias–variance tradeoff is the core tension — too simple underfits (high bias), too complex overfits (high variance), Ockham's razor says "when equally explanatory, pick simpler," and cross-validation picks complexity on held-out data; (3) decision trees use information gain (entropy before − weighted entropy after) to greedily pick attributes, with gain &gt; 0 guaranteeing progress toward purity (unless the attribute can't separate classes); the other tools — gradient descent for weights, k-NN's neighbor vote, ensembles/boosting combining weak learners — all serve the same goal. This chapter is the shared starting point of all machine learning, deep learning, and LLMs, and its most important vigilance is: *did the model learn the real rule, or just memorize a shortcut in the data?* Generalization is the true enemy of the craft.
:::
