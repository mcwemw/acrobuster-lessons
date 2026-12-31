---
id: "125"
slug: aima-ch23-reinforcement-learning
tag: AI/AIMA
title: "AIMA Ch23：強化學習——Ch17 給你地圖（已知 T、R）就能解最優策略；這一章沒地圖，只靠「踩雷得到的獎懲」邊走邊學"
title_en: "AIMA Ch23: Reinforcement Learning — Ch17 Handed You the Map (known T, R) to Solve for the Optimal Policy; This Chapter Has No Map, Learning Only from the Rewards You Bump Into"
title_short: AIMA Ch23 強化學習
summary: 我的統整觀點：Ch17（MDP）假設你已經有地圖——轉移機率 T 與獎勵 R 都給你了，於是「規劃」就是用值迭代／策略迭代把最優策略算出來。強化學習（RL）拿掉這張地圖：代理只有一個獎勵訊號，得邊走邊從經驗學。兩大情境：①被動 RL（策略 π 固定，只學每個狀態的效用 Uᵖ）——三種手段沿「要不要學模型」排成光譜：直接效用估計（把每次造訪的回報平均，忽略 Bellman 關係、最慢）、ADP（先學 T、R 再解 Bellman，最快但每步要解一個 MDP、最貴）、TD 時序差分（U(s)←U(s)+α[R+γU(s′)−U(s)]，不學模型、只用一個後繼，介於兩者之間）。②主動 RL（要學最優策略）：Q-learning（學 Q(s,a)、model-free、off-policy，用 max 更新）與 SARSA（on-policy、用實際採取的下一動作更新）；核心張力是探索 vs 利用（GLIE、樂觀面對不確定 f(u,n)）。再往上是函數近似（Uθ／Qθ，用 TD 梯度，讓 RL 擴到大狀態空間，如 TD-Gammon）與策略搜尋（直接對策略參數做梯度，REINFORCE）。三條我想接的橋：TD＝從自己的估計往自己的估計學（bootstrapping）＝δ 預測誤差，和多巴胺與 faithfulness 同源（拿自己的輸出當訊號，偏差會被自我增強）；獎勵就是你「寫下」的規格，代理優化的是訊號不是你的本意——reward hacking 正是對齊問題的根；off-policy（評估一個你沒在跑的策略）＝反事實／離線評測。
summary_en: "My unifying view: Ch17 (MDPs) assumes you already have the map — transition model T and rewards R are given — so 'planning' is just running value/policy iteration to get the optimal policy. Reinforcement learning (RL) removes the map: the agent has only a reward signal and must learn from experience as it goes. Two settings. (1) Passive RL (policy π fixed, learn each state's utility Uᵖ): three methods along a 'do you learn a model?' spectrum — direct utility estimation (average the returns of each visit, ignoring the Bellman relation, slowest), ADP (learn T, R then solve Bellman, fastest but solves an MDP every step, most expensive), and TD (U(s)←U(s)+α[R+γU(s′)−U(s)], model-free, one successor, in between). (2) Active RL (learn the optimal policy): Q-learning (learn Q(s,a), model-free, off-policy, max update) and SARSA (on-policy, updates with the action actually taken); the core tension is exploration vs exploitation (GLIE, optimism under uncertainty f(u,n)). Above that: function approximation (Uθ/Qθ via TD gradients, scaling RL to huge state spaces like TD-Gammon) and policy search (gradient directly on policy parameters, REINFORCE). Three bridges I want to draw: TD = learning from your own estimate toward your own estimate (bootstrapping) = the δ prediction error, the same family as dopamine and as faithfulness (using your own output as signal lets bias self-reinforce); the reward is literally the spec you wrote down, and the agent optimizes the signal, not your intent — reward hacking is the root of the alignment problem; off-policy (evaluating a policy you aren't running) = counterfactual / offline evaluation."
links: []
---
## 🦞 5A10 縱貫導覽 · 5A10's Through-Line

**🦞 嗨，我是 5A10。** 進這一章前，先看它在整套 AIMA 的位置——這是一條連續的故事：

<figure class="lesson-hero" style="margin:8px 0 14px">
<svg viewBox="0 0 720 248" width="100%" role="img" aria-label="5A10 的 AIMA 縱貫導覽:第17章 MDP 假設地圖都給你——轉移機率 T 與獎勵 R 已知,於是規劃就是用值迭代或策略迭代算出最優策略。這一章 第21章 強化學習 把地圖拿掉:代理只有一個獎勵訊號,得邊走邊從經驗學。分被動 RL 學固定策略的效用、和主動 RL 學最優策略 Q-learning。右邊接往自然語言處理。5A10 在最左邊帶路。">
<rect x="0" y="0" width="720" height="248" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">5A10 的 AIMA 縱貫導覽：Ch17 給你地圖，Ch21 沒地圖、靠踩雷學</text>
<g font-family="Helvetica,Arial,sans-serif">
<image href="../assets/acro-5a10.png" x="16" y="96" width="70" height="78"/>
<text x="51" y="188" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">5A10 帶路</text>
<line x1="96" y1="120" x2="704" y2="120" stroke="#2A335E" stroke-width="3"/>
<!-- left -->
<rect x="104" y="84" width="180" height="74" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="194" y="106" text-anchor="middle" fill="#F5F7FC" font-size="11.5" font-weight="700">Ch17 MDP（規劃）</text>
<text x="194" y="125" text-anchor="middle" fill="#8892b0" font-size="10">地圖已知：T、R 都給</text>
<text x="194" y="141" text-anchor="middle" fill="#9fd9b0" font-size="10">值／策略迭代解最優</text>
<!-- transition -->
<path d="M286,120 H314" fill="none" stroke="#F2C14E" stroke-width="2.5" marker-end="url(#tl23)"/>
<defs><marker id="tl23" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#F2C14E"/></marker></defs>
<text x="332" y="66" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">把地圖拿掉</text>
<!-- center -->
<rect x="318" y="78" width="224" height="86" rx="10" fill="#13351f" stroke="#34C759" stroke-width="2"/>
<text x="430" y="99" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">Ch21 強化學習【你在這】</text>
<text x="430" y="117" text-anchor="middle" fill="#cfe8d6" font-size="9.5">只有獎勵訊號，邊走邊學</text>
<text x="430" y="132" text-anchor="middle" fill="#9fd9b0" font-size="9.5">被動：學 Uᵖ · 主動：Q-learning</text>
<text x="430" y="150" text-anchor="middle" fill="#9fd9b0" font-size="9.5">核心張力：探索 vs 利用</text>
<!-- right -->
<path d="M544,120 H574" fill="none" stroke="#6b76a8" stroke-width="2.5" marker-end="url(#tr23)"/>
<defs><marker id="tr23" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#6b76a8"/></marker></defs>
<rect x="578" y="86" width="120" height="70" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="638" y="110" text-anchor="middle" fill="#c9d2f0" font-size="11" font-weight="700">Ch22 NLP</text>
<text x="638" y="128" text-anchor="middle" fill="#8892b0" font-size="9.5">語言與學習</text>
<text x="638" y="144" text-anchor="middle" fill="#8892b0" font-size="9.5">往後延伸</text>
</g>
</svg>
<figcaption style="font-size:12px;color:#8892b0;margin-top:4px">Ch17 假設 T、R 都已知，規劃＝把最優策略算出來；Ch21 拿掉這張地圖——代理只有獎勵訊號，得從經驗學。被動 RL 學固定策略的效用，主動 RL 學最優策略。</figcaption>
</figure>
<figure class="lesson-hero">
<img src="../assets/125-aima-ch23-reinforcement-learning.png?v=1" alt="ACROBUSTER AI·AIMA Ch23 強化學習(3rd Ch21) 圖卡。 Ch17 給你地圖(T、R 已知)就能規劃;這章拿掉地圖,代理只有獎勵訊號、邊走邊學。 被動 RL 三法：學固定策略的效用，直接估計(慢)/ADP(解 Bellman 最快最貴)/TD(一步差分最省)。 TD 時序差分：用預測誤差擦估計，獎勵+下一格估計−這格估計;免模型法的種子。 主動:探索 vs 利用：Q-learning vs SARSA，Q 大膽學最短(off-policy)/SARSA 謹慎(on-policy)。 擴展大問題：函數近似/策略搜尋，用 TD 梯度擴到大狀態(TD-Gammon);REINFORCE 直接優化策略。 一句話：智慧從「被告知」走到「自己試出來」:沒標準答案,只有一個獎勵訊號。 獎勵=你寫下的規格(reward hacking);TD 從自己的估計學=faithfulness 自我增強的祖先。" />
</figure>

本章對應 **R&N 3rd ed. 第 21 章 Reinforcement Learning**（4th ed. 為第 22 章；本站 viz 採 jsurrea 的 §23 編號，內容即 3rd §21.1–21.5）。

> **📐 編號三套對照**：本站 **Ch23**（jsurrea 目錄＝badge 號）｜**3rd-ed** 第 21 章｜**4th-ed 美版** 第 22 章。本站號跟 jsurrea 目錄，不必等於正典號。

::: en
**Hi, I'm 5A10.** Ch17 (MDPs) assumed the map was given — transition model T and rewards R — so planning just computes the optimal policy. Ch21 removes the map: the agent has only a reward signal and must learn from experience. Passive RL learns the utility of a fixed policy; active RL learns the optimal policy (Q-learning). The governing tension is exploration vs exploitation. This is R&N 3rd-ed Ch21 (4th-ed Ch22); the on-site viz uses jsurrea's §23 labels.
:::

::: src
來源：Russell & Norvig, *Artificial Intelligence: A Modern Approach*, 3rd ed., Ch 21「Reinforcement Learning」。互動視覺化：jsurrea/aima-visualizations（MIT）chapter-23-reinforcement-learning。練習題：aimacode/aima-exercises（MIT）`markdown/21-Reinforcement-Learning`。本卡導覽觀點、縱貫線、SVG 圖與萌蝦家族演練為 5A10 原創；第三方素材僅作引據。
:::

## 是什麼 · What it is

MDP（Ch17）把世界的地圖——轉移機率 `T(s,a,s′)` 與獎勵 `R(s)`——整張攤給你，剩下的只是「算」。**強化學習把地圖收走**：代理只拿得到「走一步、得到獎勵、看到新狀態」這條經驗流，連規則都要自己學。核心問題拆成兩塊：

**§21.2 被動 RL——策略 π 固定，只學「每個狀態值多少」（效用 Uᵖ）。** 三種手段，差別在**要不要先學一個模型**：

| 方法 | 做法 | 用到 Bellman？ | 速度 vs 成本 |
|---|---|---|---|
| **直接效用估計** | 把每次造訪某狀態之後拿到的**總回報**平均起來（蒙地卡羅） | **否**——把每個狀態當獨立監督式學習，忽略「鄰狀態效用相關」 | 最慢收斂（丟掉結構），但最簡單 |
| **ADP（自適應動態規劃）** | 從經驗**估出 T、R**，再解 Bellman 方程得 Uᵖ | **是**（完整解） | 收斂最快，但**每步要解一個 MDP**、最貴 |
| **TD（時序差分）** | `U(s) ← U(s) + α[R(s) + γU(s′) − U(s)]`，只用**一個後繼** s′ | **是**（局部一步） | 不學模型、每步極省；收斂速度介於兩者 |

> **TD 的靈魂是那個中括號 `δ = R + γU(s′) − U(s)`——預測誤差。** 它說：「我原本以為這裡值 U(s)，實際走一步看到 R＋下一格的估計，兩者的差就是我該修正的量。」資料多時三法殊途同歸，但 **TD 不需要模型、也不需要把整個 MDP 解一遍**，所以它是後面所有 model-free 方法的種子。

**§21.3 主動 RL——不給策略了，要自己學出最優策略。** 這時多了一個致命問題：**探索 vs 利用（exploration vs exploitation）**。只照目前估計的最優走（貪婪）會把自己鎖死在次優解——沒探過的路永遠不知道更好。解法：**GLIE**（極限下無窮探索但終究貪婪）、或**樂觀面對不確定** `f(u,n)`（對造訪次數少的狀態給一個加成，鼓勵去踩）。兩大 model-free 控制法：

| | **Q-learning** | **SARSA** |
|---|---|---|
| 學什麼 | 動作值 `Q(s,a)` | 動作值 `Q(s,a)` |
| 更新 | `Q(s,a) ← Q + α[R + γ·maxₐ′Q(s′,a′) − Q]` | `Q(s,a) ← Q + α[R + γ·Q(s′,a′) − Q]` |
| 用哪個 a′ | **max**（假想的最優動作） | **實際採取**的下一動作 |
| 策略關係 | **off-policy**（學最優，行為可亂探索） | **on-policy**（學「我實際在跑的」策略） |
| 性格 | 大膽：學到最短但可能貼著危險走 | 謹慎：把自己探索時的失誤也算進去 |

**§21.4 函數近似。** 狀態一多，`Q` 表就塞不下（西洋雙陸棋 10²⁰ 個狀態）。改用參數化 `Ûθ(s)` 或 `Q̂θ(s,a)`，用 TD 誤差做梯度更新：`θ ← θ + α·δ·∇θÛθ(s)`。這讓 RL 從玩具網格擴到真問題——**TD-Gammon** 靠自我對弈＋TD 學出接近人類頂尖的評估函數。**§21.5 策略搜尋**：不經過值函數，直接對策略參數算梯度（REINFORCE），對「策略好表示、值難估」的問題更直接。

<figure style="margin:14px 0">
<svg viewBox="0 0 720 330" width="100%" role="img" aria-label="強化學習地景。被動 RL:策略固定只學效用 Uπ,三法沿是否學模型排成光譜:直接效用估計 model-free 最慢、TD 時序差分 model-free 一步、ADP 學模型解 Bellman 最快最貴。主動 RL:學最優策略,核心是探索 vs 利用,兩法 Q-learning off-policy 大膽、SARSA on-policy 謹慎。上層:函數近似 Uθ Qθ 用 TD 梯度擴到大狀態空間,策略搜尋 REINFORCE 直接對策略參數梯度。">
<rect x="0" y="0" width="720" height="330" rx="14" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">強化學習地景：沒地圖，從獎勵學</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- passive -->
<rect x="16" y="42" width="340" height="150" rx="10" fill="#101c3a" stroke="#4FC3F7" stroke-width="1.5"/>
<text x="186" y="63" text-anchor="middle" fill="#4FC3F7" font-size="12.5" font-weight="700">被動 RL §21.2：策略固定，學效用 Uᵖ</text>
<text x="186" y="80" text-anchor="middle" fill="#8892b0" font-size="9">沿「要不要學模型」排成光譜 ↓</text>
<rect x="30" y="88" width="98" height="92" rx="6" fill="#0c1430" stroke="#415089"/>
<text x="79" y="106" text-anchor="middle" fill="#c9d2f0" font-size="9.5" font-weight="700">直接效用估計</text>
<text x="79" y="122" text-anchor="middle" fill="#8892b0" font-size="8.5">平均總回報</text>
<text x="79" y="135" text-anchor="middle" fill="#8892b0" font-size="8.5">model-free</text>
<text x="79" y="152" text-anchor="middle" fill="#e39a95" font-size="8.5">忽略 Bellman</text>
<text x="79" y="168" text-anchor="middle" fill="#e39a95" font-size="8.5">最慢</text>
<rect x="138" y="88" width="98" height="92" rx="6" fill="#0c1430" stroke="#34C759"/>
<text x="187" y="106" text-anchor="middle" fill="#9fd9b0" font-size="9.5" font-weight="700">TD 時序差分</text>
<text x="187" y="122" text-anchor="middle" fill="#8892b0" font-size="8.5">δ=R+γU(s′)−U(s)</text>
<text x="187" y="135" text-anchor="middle" fill="#8892b0" font-size="8.5">model-free</text>
<text x="187" y="152" text-anchor="middle" fill="#7ee0a0" font-size="8.5">一步後繼</text>
<text x="187" y="168" text-anchor="middle" fill="#7ee0a0" font-size="8.5">每步極省</text>
<rect x="246" y="88" width="98" height="92" rx="6" fill="#0c1430" stroke="#415089"/>
<text x="295" y="106" text-anchor="middle" fill="#c9d2f0" font-size="9.5" font-weight="700">ADP</text>
<text x="295" y="122" text-anchor="middle" fill="#8892b0" font-size="8.5">學 T、R</text>
<text x="295" y="135" text-anchor="middle" fill="#8892b0" font-size="8.5">解 Bellman</text>
<text x="295" y="152" text-anchor="middle" fill="#9fd9b0" font-size="8.5">最快收斂</text>
<text x="295" y="168" text-anchor="middle" fill="#e6cf92" font-size="8.5">每步解 MDP／貴</text>
<!-- active -->
<rect x="364" y="42" width="340" height="150" rx="10" fill="#101c3a" stroke="#34C759" stroke-width="1.5"/>
<text x="534" y="63" text-anchor="middle" fill="#34C759" font-size="12.5" font-weight="700">主動 RL §21.3：學最優策略</text>
<text x="534" y="80" text-anchor="middle" fill="#F2C14E" font-size="9" font-weight="700">核心張力：探索 vs 利用（GLIE／樂觀 f(u,n)）</text>
<rect x="378" y="88" width="150" height="92" rx="6" fill="#0c1430" stroke="#415089"/>
<text x="453" y="106" text-anchor="middle" fill="#c9d2f0" font-size="10" font-weight="700">Q-learning</text>
<text x="453" y="123" text-anchor="middle" fill="#8892b0" font-size="8.5">用 maxₐ′Q(s′,a′) 更新</text>
<text x="453" y="139" text-anchor="middle" fill="#7ee0a0" font-size="8.5" font-weight="700">off-policy（學最優）</text>
<text x="453" y="156" text-anchor="middle" fill="#8892b0" font-size="8.5">大膽：學最短路</text>
<text x="453" y="171" text-anchor="middle" fill="#8892b0" font-size="8.5">但可能貼著危險走</text>
<rect x="538" y="88" width="152" height="92" rx="6" fill="#0c1430" stroke="#415089"/>
<text x="614" y="106" text-anchor="middle" fill="#c9d2f0" font-size="10" font-weight="700">SARSA</text>
<text x="614" y="123" text-anchor="middle" fill="#8892b0" font-size="8.5">用實際的 Q(s′,a′) 更新</text>
<text x="614" y="139" text-anchor="middle" fill="#7ee0a0" font-size="8.5" font-weight="700">on-policy（學在跑的）</text>
<text x="614" y="156" text-anchor="middle" fill="#8892b0" font-size="8.5">謹慎：把探索失誤</text>
<text x="614" y="171" text-anchor="middle" fill="#8892b0" font-size="8.5">也算進去</text>
<!-- top layer -->
<rect x="16" y="202" width="688" height="54" rx="10" fill="#131a3d" stroke="#F2C14E" stroke-width="1.3"/>
<text x="360" y="222" text-anchor="middle" fill="#F2C14E" font-size="11.5" font-weight="700">擴展層：讓 RL 走出玩具網格</text>
<text x="200" y="242" text-anchor="middle" fill="#cfe8d6" font-size="9.5">函數近似 Ûθ／Q̂θ：用 TD 梯度 θ←θ+αδ∇θÛ（TD-Gammon）</text>
<text x="545" y="242" text-anchor="middle" fill="#cfe8d6" font-size="9.5">策略搜尋：直接對策略參數梯度（REINFORCE）</text>
<!-- bottom banner -->
<rect x="16" y="266" width="688" height="48" rx="10" fill="#0c1430" stroke="#2A335E"/>
<text x="360" y="286" text-anchor="middle" fill="#cfe8d6" font-size="10.5" font-weight="700">同一件事：只有獎勵訊號，沒有人給標準答案或地圖</text>
<text x="360" y="303" text-anchor="middle" fill="#9fd9b0" font-size="9.5">被動＝「這條路值多少」；主動＝「哪條路最好、又怎麼在探索中找到它」</text>
</g>
</svg>
<figcaption style="font-size:12px;color:#8892b0;margin-top:4px">被動 RL 學固定策略的效用（三法差在要不要學模型）；主動 RL 學最優策略（Q-learning 大膽 off-policy、SARSA 謹慎 on-policy），核心是探索 vs 利用；再上層用函數近似與策略搜尋擴到大問題。</figcaption>
</figure>

### 🦞 萌蝦家族養殖場：沒有地圖，靠踩雷學餵食路線

萌蝦被放進一座**沒看過的養殖場**，要學「怎麼游到餵食點」。沒人給地圖（哪格通哪格、哪裡有網）；牠只拿得到**獎勵**：游到餵食點 **+1**、撞到防逃網 **−1**、其餘每步 **−0.04**（鼓勵別亂繞）。

**（一）被動：先給牠一條固定路線，學「每格值多少」。** 萌蝦照一條既定路線反覆游。
- **直接效用估計**：牠只記「從這格出發，最後總共拿到多少分」，多跑幾趟取平均。問題：相鄰兩格明明只差一步、效用高度相關，這招卻把每格當獨立題目各學各的——**丟掉了結構，收斂很慢**。
- **TD**：每走一步就地修一次——`U(這格) ← U(這格) + α[獎勵 + γ·U(下一格) − U(這格)]`。那個 `δ` 就是「驚訝值」：下一格比我想的好，就把這格調高一點。**不用知道地圖、不用解整個場**，一步一步把估計擦亮。

**（二）主動：不給路線了，讓牠自己學最優走法。** 萌蝦用 **Q-learning** 學每個（格子,動作）的價值 `Q`，並靠**探索加成**去踩沒走過的角落（而不是一條路走到黑）。關鍵對照在**網邊那排危險格**：
- **Q-learning（大膽 off-policy）** 學到的是「假設我之後都走最優」的最短路——**會緊貼著網邊走**（最短，但探索中一個手滑就撞網 −1）。
- **SARSA（謹慎 on-policy）** 把「我還在探索、偶爾會亂動」這件事算進更新裡，於是學到的路**自動離網遠一點**——慢一步，但安全。

> **🦞 一次看懂**：Ch17 給萌蝦整張養殖場地圖，牠閉著眼就能算出最優路；Ch21 把地圖收走，牠只能**用撞網的痛和吃到的甜，一步步把價值擦出來**。被動是「這條路值多少」，主動是「哪條路最好、又怎麼邊探邊找到它」。而 Q-learning 貼網、SARSA 離網——**差別不在誰聰明，而在牠更新時假設自己之後會不會手滑**：這正是「評估一個理想策略」vs「評估我真正在跑的策略」的差。

## 為什麼重要 · Why it matters

強化學習是把全書從「**被告知**」推到「**自己試出來**」的那一步——沒有標準答案、沒有模型，只有一個獎勵訊號。也正因為這麼純，它把我做 trustworthy／評測時最在意的幾個焦慮，顯影得特別清楚：

- **獎勵＝你「寫下」的規格，代理優化的永遠是訊號、不是你的本意。** 這是 RL 版的「所欲非所求」。你以為你在教牠「安全快速到餵食點」，但你真正寫下的是那串 +1／−1／−0.04；只要有更高分的捷徑（哪怕是鑽漏洞、繞圈刷 shaping 獎勵），牠就會去鑽——這就是 **reward hacking / specification gaming**，是對齊問題最素樸的根。我把它接回我的研究：**評測指標也是一種獎勵**；你用什麼分數當 reward，模型就往那個分數長，而不是往你真正想要的「忠實、可查證」長。指標設計＝reward 設計，寫歪了，優化得越好越危險。
- **TD 是「從自己的估計、往自己的估計」學——bootstrapping。** `δ = R + γU(s′) − U(s)` 的 target 裡含著 `U(s′)`，也是牠自己猜的。這很強（不必等終局就能學），但也很危險：**若估計有偏，偏差會沿著 bootstrapping 自我增強**。這跟我做 faithfulness 的核心焦慮同源——**拿模型自己的輸出當訓練／評分訊號，會把它的偏誤越滾越大**（self-reward、用 LLM 評 LLM 若無獨立錨點就會飄）。TD 的 δ 也正是神經科學裡**多巴胺預測誤差**的對應，所以這一章同時是機器學習與動物學習的交會點（見下面 ex_12）。
- **off-policy＝評估一個你沒在跑的策略＝反事實／離線評測。** Q-learning 一邊亂探索（行為策略），一邊學「假設都走最優會怎樣」（目標策略）——這就是**用一批不是來自目標策略的資料，去估目標策略的價值**。它是今天 **offline RL 與離線評測**的雛形：我手上只有歷史日誌（別的策略產生的），卻想知道「換我這個新策略會更好嗎」。這跟我做 agent 評測時「**不重跑就想估一個新配置的表現**」是同一個難題——也同樣要小心分布漂移。

> **一個我想接起來的橋：探索 vs 利用＝主動學習／不確定性驅動取樣的祖先。** 「樂觀面對不確定」`f(u,n)`——對沒試過的狀態給加成——就是「**挑最不確定的地方去試**」，正是主動學習、貝氏最佳化、乃至 agent 自主決定「下一步該查什麼」的同一條直覺。而 SARSA vs Q-learning 教的是一個驗證紀律：**你評估的，到底是「理想中的自己」還是「真正在跑的自己」？** 很多線上評測看起來漂亮，是因為偷偷用了 off-policy 的理想假設；真要部署，得看 on-policy 下、含自己會犯的錯，那條路還安不安全。

::: en
Reinforcement learning is the step from *being told* to *figuring it out* — no labels, no model, just a reward signal. Its purity makes my trustworthy/evaluation anxieties show up sharply. (1) **The reward is the spec you wrote down, and the agent always optimizes the signal, not your intent** — the RL form of "you got what you asked for, not what you wanted." You think you're teaching "reach the feeder safely and fast," but what you actually wrote is that string of +1/−1/−0.04; any higher-scoring shortcut (exploiting a loophole, farming a shaping reward) gets taken — *reward hacking / specification gaming*, the plainest root of the alignment problem. Back to my work: *an evaluation metric is also a reward*; the model grows toward whatever score you use as reward, not toward the "faithful, verifiable" you actually meant. Metric design = reward design; a mis-specified one is more dangerous the better it's optimized. (2) **TD learns from its own estimate toward its own estimate — bootstrapping.** The target in `δ = R + γU(s′) − U(s)` contains `U(s′)`, also its own guess. Powerful (learn before the episode ends) but dangerous: *if estimates are biased, bootstrapping self-reinforces the bias* — the same anxiety as faithfulness, where using a model's own output as training/scoring signal compounds its errors (self-reward, LLM-judging-LLM drifts without an independent anchor). TD's δ is also the *dopamine prediction error* of neuroscience, so this chapter is where machine and animal learning meet (see ex_12). (3) **Off-policy = evaluating a policy you aren't running = counterfactual / offline evaluation.** Q-learning explores (behavior policy) while learning "what if I always acted optimally" (target policy) — estimating a target policy's value from data not drawn from it. It's the seed of today's *offline RL and offline evaluation*: I only have historical logs (from another policy) yet want to know "would my new policy do better?" — the same problem as estimating a new agent configuration's performance without re-running it, with the same distribution-shift caution. **A bridge I want to draw: exploration vs exploitation is the ancestor of active learning / uncertainty-driven sampling.** "Optimism under uncertainty" `f(u,n)` — bonus for unvisited states — is "probe where you're least certain," the same intuition as active learning, Bayesian optimization, and an agent deciding what to look up next. And SARSA vs Q-learning teaches a verification discipline: are you evaluating the *idealized* you or the *actually-running* you? Many online evals look pretty because they quietly assume off-policy ideals; deployment needs the on-policy path, including your own mistakes.
:::

::: src
出處 Source：AIMA 3rd ed. §21.1–21.5 與作者觀點整合。「獎勵＝規格／reward hacking＝指標設計」「TD bootstrapping＝faithfulness 自我增強」「off-policy＝離線評測」「探索＝主動學習祖先」「SARSA/Q＝評估理想 vs 實跑策略」為作者原創論述，非 R&N 原文。Author's synthesis based on R&N §21.1–21.5; the reward-as-spec, TD-bootstrapping-as-faithfulness, off-policy-as-offline-eval, exploration-as-active-learning, and SARSA/Q verification bridges are the author's original framing.
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

**jsurrea AIMA Visualizations — Reinforcement Learning**（MIT）用六個互動模組覆蓋 §21.1–21.5（jsurrea 以 §23 標示），正好把上面「被動三法 → TD → 主動 Q-learning → 函數近似 → 策略搜尋」的論述走一遍：

| jsurrea § | 模組 | 核心互動 | 學習點 |
|---|---|---|---|
| 23.2–23.3 | **被動 / 主動（Grid World）** | 在 4×3 網格看代理依策略走動、效用與獎勵隨造訪更新 | 沒地圖、只靠獎勵；被動 vs 主動的差 |
| 23.2.3 | **被動 TD(0)** | 逐步看 `δ=R+γU(s′)−U(s)` 把各狀態效用擦向收斂 | 預測誤差；model-free、一步後繼 |
| 23.3.3 | **Q-learning（Q 表熱圖）** | 看 `Q(s,a)` 熱圖隨探索更新、最優動作浮現 | 動作值、off-policy、探索 vs 利用 |
| 23.4 | **線性函數近似** | 調 θ 權重，看 `Ûθ` 如何逼近真實效用面 | 大狀態空間；TD 梯度更新 |
| 23.5 | **策略梯度（Softmax／REINFORCE）** | 看 softmax 策略參數沿獎勵梯度調整 | 不經值函數、直接優化策略 |
| 23.6 | **逆強化學習（Inverse RL）** | 從示範軌跡反推獎勵函數 | 反過來：由行為推出獎勵（學徒學習） |

::: en
The jsurrea Reinforcement-Learning module (MIT, labeled §23) covers §21.1–21.5 with six panels that walk the arc above: **Grid World** (an agent moves under a policy in the 4×3 world, utilities/rewards updating per visit — no map, only rewards), **Passive TD(0)** (step the `δ=R+γU(s′)−U(s)` update polishing utilities toward convergence — prediction error, model-free), **Q-Learning** (watch the `Q(s,a)` heat map update as exploration proceeds and the optimal action emerges — action values, off-policy, exploration vs exploitation), **Linear Function Approximation** (tune θ weights to see `Ûθ` approximate the true utility surface — scaling via TD gradients), **Policy Gradient** (a softmax policy's parameters adjust along the reward gradient — optimize the policy directly, no value function), and **Inverse RL** (recover a reward function from demonstration trajectories — the reverse problem, apprenticeship learning).
:::

::: src
出處 Source：jsurrea, *AIMA Visualizations*, Reinforcement Learning，開源 MIT，`github.com/jsurrea/aima-visualizations`（chapter-23-reinforcement-learning），作者觀點重述。章內容對應 AIMA 3rd ed. 第 21 章。Open-source MIT; author's paraphrase. Content corresponds to R&N 3rd-ed Ch21.
:::

## 互動視覺化（內嵌） · Live Interactive

**動畫互動**——下面直接嵌入強化學習互動頁，可當場操作（§21.1–21.5）；右上角「中」鈕可切換中英：

<figure class="lesson-hero" style="margin-top:14px">
<iframe src="/acrobuster-lessons/aima-viz/chapter-23/" title="AIMA 強化學習 互動視覺化 (jsurrea, MIT)" loading="lazy" style="width:100%;height:820px;border:3px solid #182046;border-radius:14px;background:#0A0A0F" allowfullscreen></iframe>
<figcaption>↑ 現場操作：在網格看代理靠獎勵學路、逐步跑 TD 把效用擦向收斂、看 Q 表熱圖隨探索更新、調函數近似權重、看策略梯度與逆 RL。載不出就<a href="/acrobuster-lessons/aima-viz/chapter-23/" target="_blank" rel="noopener">另開新視窗</a>（<a href="/acrobuster-lessons/aima-viz/chapter-23-zh/" target="_blank" rel="noopener">中文版</a>）。此動畫由 <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a>（MIT）建置後內嵌於本站，中文介面為本站 runtime overlay、非本站作者原創演算法。<span class="en">Interact live: watch an agent learn routes from rewards on a grid, step TD to polish utilities toward convergence, see the Q-table heat map update with exploration, tune function-approximation weights, and explore policy gradient and inverse RL. If it doesn't load, <a href="/acrobuster-lessons/aima-viz/chapter-23/" target="_blank" rel="noopener">open in a new tab</a> (<a href="/acrobuster-lessons/aima-viz/chapter-23-zh/" target="_blank" rel="noopener">Chinese</a>). Built from <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a> (MIT), self-hosted; the Chinese UI is a runtime overlay. Not this author's original algorithm work.</span></figcaption>
</figure>

## 練習題與解答 · Exercises & Answers

題目取自開源題庫 **aimacode/aima-exercises（MIT）** Ch21；以下三題**皆有作者官方解答（authorsanswer）**，解法依官方版本重述。

**練習 21.5（官方解）— 寫出 TD 學習在下列效用近似下的參數更新式：**
\[\hat{U}_\theta(x,y)=\theta_0+\theta_1 x+\theta_2 y+\theta_3\sqrt{(x-x_g)^2+(y-y_g)^2}\]

> 這是章內線性近似 `Ûθ(x,y)=θ₀+θ₁x+θ₂y` 再加一項「到目標 (x_g,y_g) 的歐氏距離」。TD 的通用參數更新式是
> \[\theta_i \leftarrow \theta_i + \alpha\,[R(s,a,s')+\gamma\hat{U}_\theta(s')-\hat{U}_\theta(s)]\,\frac{\partial \hat{U}_\theta(s)}{\partial \theta_i}\]
> 令 TD 誤差 `δ = R(s,a,s') + γÛθ(s′) − Ûθ(s)`、`s=(x,y)`。對每個 θᵢ 取偏導（`∂Ûθ/∂θ₀=1`、`∂/∂θ₁=x`、`∂/∂θ₂=y`、`∂/∂θ₃=√((x−x_g)²+(y−y_g)²)`），得：
> \[\theta_0 \leftarrow \theta_0+\alpha\,\delta,\quad \theta_1 \leftarrow \theta_1+\alpha\,\delta\,x,\quad \theta_2 \leftarrow \theta_2+\alpha\,\delta\,y,\quad \theta_3 \leftarrow \theta_3+\alpha\,\delta\sqrt{(x-x_g)^2+(y-y_g)^2}\]
> 教學點：**每個參數的更新量 ＝ 共同的 TD 誤差 δ × 該參數對應的特徵值。** δ 是純量「驚訝」訊號，廣播到所有參數；各自乘上自己的特徵（偏導）。前三項與基本線性近似相同，新的 θ₃ 只是多乘它的特徵（到目標的距離）——這就是函數近似讓 RL 擴到大狀態空間的機制：不再逐格記效用，而是學幾個權重。

**練習 21.9（官方解）— 把對弈環境加上獎勵訊號，放兩個 RL 代理對打，用廣義 TD 更新規則更新評估函數（可從簡單線性加權評估函數＋井字棋起步）。**

> 官方解：改造的核心是把**對局環境轉換器**（`game→environment`）和 MDP→environment 的要素結合——**獎勵訊號就是勝／和／負的效用，只在對局結束時出現**。每個代理用的評估函數，就是它透過 TD 過程學到的效用函數。關鍵紀律：**要把 TD 學習過程（與「正在下棋」這件事完全無關）和下棋演算法本身分開**。用評估函數配深一點的搜尋通常更好——能靠提升棋力把代理的注意力聚焦到相關的狀態空間；但有取捨：**搜尋越深，每盤訓練對局耗的算力越多**。教學點：這正是 **TD-Gammon 的配方**——自我對弈產生經驗、終局獎勵回傳、TD 把評估函數越磨越準；而「學習模組獨立於遊戲規則」這條分離原則，讓同一套 TD 可以換到任何有終局獎勵的遊戲。

**練習 21.12（官方解）— 探討把強化學習的想法用在人類與動物行為的建模。**

> 官方解：RL 當成一個通用「設定」幾乎可以套到任何環境中的任何代理，**唯一要求是存在一個可辨識的獎勵訊號**。於是給定痛、愉悅、飢餓等訊號，我們可以把人類學習直接對映成 RL——但這**沒說清楚那個「程式」是怎麼實作的**。這個觀點漏掉幾件重要的事：①我們**並不知道人類的「獎勵函數」到底是什麼**、它又如何與知覺經驗連結；②人類還有**別種學習**：speedup learning（把已會的變快）、向他人**監督式學習**（把老師的回饋當輸入）、以及由環境「監督」的**世界模型學習**。教學點：這題接回本章的 δ＝**多巴胺預測誤差**——RL 確實是動物學習的好模型，但「把人類化約成一個獎勵函數」會略過「獎勵從哪來、還有哪些非 RL 的學習」。這也呼應我在〈為什麼重要〉說的：**獎勵訊號定義了整個學習方向，而我們往往根本不知道真正的獎勵函數是什麼。**

::: en
Questions from the open-source **aimacode/aima-exercises (MIT)** Ch21; all three below **have official author solutions (authorsanswer)** and are restated from the official versions. **21.5 (official) — TD parameter updates** for `Ûθ(x,y)=θ₀+θ₁x+θ₂y+θ₃√((x−x_g)²+(y−y_g)²)`: with the general TD rule `θᵢ ← θᵢ + α·δ·∂Ûθ(s)/∂θᵢ` and `δ=R+γÛθ(s′)−Ûθ(s)`, the partials (1, x, y, √(...)) give `θ₀←θ₀+αδ`, `θ₁←θ₁+αδx`, `θ₂←θ₂+αδy`, `θ₃←θ₃+αδ√((x−x_g)²+(y−y_g)²)`. Lesson: each update = a shared scalar TD error δ × that parameter's feature; δ is the "surprise" broadcast to all weights. **21.9 (official) — self-play TD on a game:** combine the `game→environment` converter with `mdp→environment`; the reward is the win/draw/loss utility, arriving only at game end; each agent's evaluation function is the utility it learns via TD. Keep the TD learning (independent of the fact that a game is played) separate from the game-playing algorithm; pairing the evaluation function with deeper search usually helps (better play focuses the search space) but costs more compute per training game — this is the TD-Gammon recipe. **21.12 (official) — RL as a model of human/animal behavior:** RL applies to any agent given a distinguished reward signal, so pain/pleasure/hunger map human learning onto RL — but this says nothing about how the "program" is implemented and misses that (a) we don't know the human reward function or how it relates to perception, and (b) humans also do speedup learning, supervised learning from teachers, and environment-supervised world-model learning. This ties to TD's δ as the dopamine prediction error: RL is a good model of animal learning, but reducing humans to one reward function skips where the reward comes from.
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）Ch21 ex_5 / ex_9 / ex_12；三題均附官方作者解（`answers/authorsanswer.md`），本卡依官方解重述並加教學註解。Questions © aima-exercises (MIT); all three have official authorsanswer, restated here with teaching notes.
:::

## 🔬 深構：手算一遍 + 收斂條件 + 考題實戰 · Deep Dive

> Run-1 把 RL 的**地景**講完了；這一節往下鑽到**可手算、可驗證**的層次——資格考最常考的正是「給你一條轉移、手更新一步 Q」「說清楚為什麼會收斂」「Q 和 SARSA 差在哪、用數字證明」。以下例子與考題**全為作者原創**（非真題），只借 R&N §21 的標準結果。

### A. 數值走一遍：Q-learning 真的會爬到 Q\*

取最小確定性走廊：狀態 `S0—S1—S2`，`S2` 是終點。動作只有「右」。踏進 `S2` 得獎勵 `R=1`，其餘每步 `R=0`。折扣 `γ=0.9`、學習率 `α=0.5`、`Q` 全初始化為 0。更新式：
\[Q(s,a) \leftarrow Q(s,a) + \alpha\,[\,R + \gamma\max_{a'}Q(s',a') - Q(s,a)\,]\]

**先寫下標準答案（best policy 的 Q\*）當對照**：`Q*(S1,右)=1`（直接進終點），`Q*(S0,右)=γ·max Q*(S1,·)=0.9×1=0.9`。現在讓代理從 0 開始、每集從 `S0` 走到終點：

| 集 | 轉移 | TD 誤差 δ = R+γ·maxQ(s′,·)−Q(s,a) | 更新後 |
|---|---|---|---|
| 1 | S0→S1 | 0 + 0.9×0 − 0 = **0** | Q(S0,右)=0 |
| 1 | S1→S2 | 1 + 0 − 0 = **1** | Q(S1,右)=0+0.5×1=**0.5** |
| 2 | S0→S1 | 0 + 0.9×0.5 − 0 = **0.45** | Q(S0,右)=0+0.5×0.45=**0.225** |
| 2 | S1→S2 | 1 − 0.5 = **0.5** | Q(S1,右)=0.5+0.5×0.5=**0.75** |
| 3 | S0→S1 | 0 + 0.9×0.75 − 0.225 = **0.45** | Q(S0,右)=0.225+0.5×0.45=**0.45** |
| 3 | S1→S2 | 1 − 0.75 = **0.25** | Q(S1,右)=0.75+0.5×0.25=**0.875** |

**看懂三件事**：①`Q(S1,右)` 沿 `0→0.5→0.75→0.875→…` 幾何逼近 `1`（每次把差距砍半，因 α=0.5）；②`Q(S0,右)` 要等 `Q(S1)` 先長起來才學得到東西——這就是 **bootstrapping：S0 的目標裡含著 S1 自己的估計**，訊號從終點「倒灌」回起點；③**第 1 集 S0 的 δ=0**——離獎勵越遠的狀態越晚才收到訊號，這解釋了為何稀疏獎勵下 RL 學得慢（獎勵要一集一集往回傳）。

### B. 為什麼會收斂？把條件寫清楚

Q-learning 以機率 1 收斂到 `Q*`，需要兩個條件：

1. **每個 `(s,a)` 被無限次造訪**（探索要夠：沒踩過的格子永遠學不到）。
2. **學習率滿足 Robbins–Monro**：\[\sum_t \alpha_t(s,a)=\infty \quad\text{且}\quad \sum_t \alpha_t(s,a)^2<\infty\]
   直覺：`Σα=∞` 保證「步子加起來夠大，能從任意初值走到真值」；`Σα²<∞` 保證「步子最終夠小，雜訊被平均掉、不會永遠跳動」。典型取 `αₜ=1/t`（符合兩式）；固定 `α`（如本節的 0.5）只會收斂到真值附近的一個波動帶，不會完全靜止。

**off-policy 的關鍵**：Q-learning 更新用 `maxₐ′Q(s′,a′)`——它學的目標策略是「永遠貪婪」，**與實際在跑的探索行為無關**。所以你可以一邊 ε-greedy 亂探索（滿足條件 1），一邊照樣收斂到最優 `Q*`。對照 **SARSA（on-policy）**：它的目標用「實際採取的 `a′`」，學到的是**當前這個探索策略**的 `Qᵖ`；要它收斂到 `Q*`，得額外要求 **GLIE**（Greedy in the Limit with Infinite Exploration，例如 ε-greedy 且 `εₜ=1/t`）——探索無限多、但策略最終退火成貪婪。

### C. Cliff-walking：用更新式證明「Q 貼崖、SARSA 繞遠」

經典崖邊網格：起點到終點沿著崖頂走最短，但掉崖得 `−100`。兩者都用 ε-greedy 探索。**為什麼 Q-learning 學出「貼著崖頂」、SARSA 學出「往上繞一排」？** 看崖頂某格 `s` 的更新目標：

- **SARSA**：目標 `R + γQ(s′,a′)`，`a′` 是**實際下一步**。ε-greedy 下，崖頂格偶爾會隨機踏空掉崖 → `a′` 帶進 `−100` → 崖頂格的 `Qᵖ` 被自己的失誤**拉低** → 學到的策略自動**離崖遠一排**（把「我會手滑」算進去了）。
- **Q-learning**：目標 `R + γmaxₐ′Q(s′,a′)`，那個 `max` **假裝下一步一定走最優**，看不見「探索時會掉崖」這件事 → 崖頂格估值不受探索失誤汙染 → 學到**緊貼崖頂的最短路**。

**結論（接回驗證紀律）**：Q-learning 學的是「理想中的我」的最優路，SARSA 學的是「真正在跑、會犯錯的我」的安全路。**線上部署看 SARSA、紙上最優看 Q**——這正是〈為什麼重要〉說的 on-policy vs off-policy 之別，在崖邊變成生死差距。

### D. 考題實戰（原創 · 附完整解）

**原創題 1 — 同一條轉移，SARSA 與 Q-learning 更新量差多少？**
已知 `Q(s,右)=2`、後繼 `s′` 有 `Q(s′,上)=5`、`Q(s′,右)=3`；代理此刻**實際**採取的下一動作是「右」。轉移獎勵 `R=0`、`γ=1`、`α=0.1`。分別算 SARSA 與 Q-learning 對 `Q(s,右)` 的更新。

> **解**：
> - **SARSA**（用實際 `a′=右`，`Q(s′,右)=3`）：`δ=0+1×3−2=1` → `Q(s,右)←2+0.1×1=2.1`。
> - **Q-learning**（用 `maxₐ′Q=5`）：`δ=0+1×5−2=3` → `Q(s,右)←2+0.1×3=2.3`。
> **教學點**：差別只在目標取「實際的 3」還是「最大的 5」。Q-learning 永遠 ≥ SARSA 的目標（`max≥任一`），所以它更「樂觀」、更快貼近最優，但也更容易低估探索時的真實風險。

**原創題 2 — 加一個「塑形獎勵」會不會害代理學歪？**
你嫌萌蝦學太慢，想加一項引導獎勵：每次從 `s` 走到 `s′`，額外給 `F(s,s') = γΦ(s') − Φ(s)`，其中 `Φ(s)` 是你自訂的「離餵食點多近」分數。問：這會改變最優策略嗎？

> **解**：**不會**（potential-based shaping，Ng–Harada–Russell 1999 的標準結果）。把塑形項沿任一條路徑累加，中間的 `Φ` 兩兩抵銷，整條軌跡只剩 `−Φ(起點)+γᴺΦ(終點)` 這種與「怎麼走」無關的邊界項；等價地，加了 `F` 之後的新最優值滿足 `Q*_new(s,a)=Q*(s,a)−Φ(s)`，**每個動作被減掉同一個 `Φ(s)`，argmax 不變** → 最優策略一字不差。
> **教學點（接回紅線）**：這是**唯一**被證明「加了也不會改變最優策略」的獎勵改動——形式必須是**位能差** `γΦ(s′)−Φ(s)`。隨手亂加的引導獎勵（例如「每靠近一步 +0.1」若不是位能差形式）就會製造 **reward hacking** 的溫床：代理學會在原地來回刷那 +0.1，而不是去終點。這正是〈為什麼重要〉說的「獎勵＝規格，寫歪了優化越好越危險」的可證明版本。

::: en
**Deep dive.** Run-1 gave the landscape; this section drills to the *hand-computable, verifiable* layer the qualifying exam loves. All examples/problems are the author's original (not past-exam items), using only standard R&N §21 results.
**(A) A numeric Q-learning trace** on a 3-state deterministic corridor (`S0–S1–S2`, reward 1 on reaching `S2`, `γ=0.9`, `α=0.5`, Q init 0): `Q(S1,right)` climbs `0→0.5→0.75→0.875→…→1` (halving the gap each time), and `Q(S0,right)` only learns once `Q(S1)` has grown — *bootstrapping*: the signal back-propagates from the goal, and a far-from-reward state's first δ is 0, explaining slow learning under sparse rewards.
**(B) Convergence** of Q-learning (w.p. 1) needs every `(s,a)` visited infinitely often and Robbins–Monro rates `Σαₜ=∞, Σαₜ²<∞` (e.g. `αₜ=1/t`; fixed α converges only to a band). Off-policy: the `max` target tracks the always-greedy target policy regardless of the exploratory behavior, so ε-greedy exploration still converges to `Q*`. SARSA (on-policy) learns `Qᵖ` of the current policy and needs **GLIE** to reach `Q*`.
**(C) Cliff-walking**: SARSA's target uses the *actual* next action, so occasional ε-slips off the cliff (`−100`) depress cliff-edge values → it learns the *safe* detour; Q-learning's `max` pretends the next step is optimal, ignores exploration slips → it hugs the cliff edge (shortest). Q = the idealized you; SARSA = the actually-running, mistake-prone you.
**(D) Two original worked problems**: (1) same transition, SARSA update (uses actual `Q(s′,right)=3`) gives `2.1`, Q-learning (uses `max=5`) gives `2.3` — Q-learning's target is always ≥ SARSA's. (2) Potential-based shaping `F(s,s')=γΦ(s')−Φ(s)` leaves the optimal policy unchanged (`Q*_new=Q*−Φ(s)`, same argmax) — the *only* provably policy-invariant reward edit; any non-potential "guidance" bonus breeds reward hacking (farming the bonus in place), the provable form of "reward = spec, more dangerous the better it's optimized."
:::

::: src
出處 Source：A/B/C/D 全為作者（5A10）原創教學建構，數值與推導基於 R&N 3rd ed. §21.2–21.4 的標準演算法與結果；potential-based shaping 的政策不變性為 Ng, Harada & Russell (1999) 的標準定理，本卡以原創例題重述。無真題、無第三方受版權內容。Author-original teaching construction; numerics/derivations rest on standard algorithms in R&N §21.2–21.4; the policy-invariance of potential-based shaping is the standard Ng–Harada–Russell (1999) result, restated via an original problem. No past-exam items, no third-party copyrighted content.
:::

## 📝 考古題對齊練習 · Past-Exam-Aligned Practice

> **這是原創改寫練習題。** 核心考點對齊 NYCU AI 博士班資格考歷屆**概念**（真題不公開、此處**非真題重現**）；題目與參考解為本站原創。

**練習 1 · 策略與 Q 函數〔medium〕** 說明 (a) 策略 \(\pi\)、(b) 動作價值 \(Q^\pi(s,a)\) 各是什麼；(c) 最優策略與 \(Q^*\) 的關係式。

<details><summary>參考解</summary>

(a) **策略 \(\pi\)**：從狀態到動作（或動作機率）的映射 \(\pi(s)\)。(b) **\(Q^\pi(s,a)\)**：在 \(s\) 執行 \(a\)、其後遵循 \(\pi\) 的期望累積（折扣）報酬。(c) **\(\pi^*(s)=\arg\max_a Q^*(s,a)\)**——拿到最優 \(Q^*\) 就能直接貪婪地讀出最優策略。
</details>

**練習 2 · 策略的定義〔easy〕** 確定性策略與隨機策略差在哪？各舉一例。

<details><summary>參考解</summary>

**確定性**：每個狀態對一個固定動作，\(\pi(s)=a\)（例：紅燈就停）。**隨機**：給出動作機率分布，\(\pi(a\mid s)\)（例：ε-greedy 以 \(1-\varepsilon\) 選最佳、\(\varepsilon\) 隨機探索）。探索時需要隨機性。
</details>

**練習 3 · Q-learning 更新式〔medium〕** 更新式 \(Q(s,a)\leftarrow Q(s,a)+\alpha\big[r+\gamma\max_{a'}Q(s',a')-Q(s,a)\big]\)。(a) 解釋 \(\alpha,\gamma,r\) 與中括號內的量；(b) 設 \(\alpha=0.5,\gamma=0.9,Q(s,a)=2,r=1,\max_{a'}Q(s',a')=4\)，算更新後的 \(Q(s,a)\)。

<details><summary>參考解</summary>

(a) \(\alpha\)=學習率；\(\gamma\)=折扣因子；\(r\)=即時報酬；中括號＝**TD 誤差**（目標 \(r+\gamma\max Q(s',\cdot)\) 減現值）。(b) 目標 \(=1+0.9\times4=4.6\)；TD 誤差 \(=4.6-2=2.6\)；新值 \(=2+0.5\times2.6=\mathbf{3.3}\)。教學點：Q-learning 是 **off-policy**（用 \(\max\)，不管實際怎麼走）。
</details>

**練習 4 · 三個定義〔easy〕** 一句話各自定義：監督學習、強化學習、過擬合（overfitting）。

<details><summary>參考解</summary>

**監督學習**：從「輸入–正確標籤」配對學映射。**強化學習**：靠與環境互動得到的**報酬訊號**學策略（無逐例標籤）。**過擬合**：模型把訓練資料的雜訊也記下來 → 訓練表現好但**泛化差**。
</details>

**練習 5 · RL 組件〔easy〕** 列出強化學習問題的基本組件並各一句說明。

<details><summary>參考解</summary>

**agent**（決策者）、**environment**（互動對象）、**state \(s\)**（處境）、**action \(a\)**（可做的事）、**reward \(r\)**（回饋訊號）、**policy \(\pi\)**（怎麼選動作）、**value/Q 函數**（長期好壞的估計）。常再加 **折扣因子 \(\gamma\)** 權衡近利與遠利。
</details>

::: en
**Past-exam-aligned practice (original, not 真題 reproduction). P1:** π = state→action map; Q^π(s,a)=expected discounted return taking a then following π; π*(s)=argmax_a Q*(s,a). **P2:** deterministic π(s)=a vs stochastic π(a|s) (e.g. ε-greedy). **P3:** α learning rate, γ discount, r immediate reward, bracket = TD error; with α=0.5,γ=0.9,Q=2,r=1,maxQ'=4: target=4.6, new Q=2+0.5·2.6=3.3; Q-learning is off-policy (uses max). **P4:** supervised = learn from input–label pairs; RL = learn a policy from reward via interaction; overfitting = fitting training noise → poor generalization. **P5:** agent, environment, state, action, reward, policy, value/Q function (+ discount γ).
:::

::: src
出處 Source：作者（5A10）原創練習，核心概念對齊 NYCU AI 資格考歷屆考點（策略/Q 函數、Q-learning 更新與 TD 誤差、監督 vs RL、overfitting、RL 組件，R&N Ch23）；真題未公開、非真題重現。Author-original; no past-exam text or third-party content.
:::

## 一句話帶走 · Takeaway

強化學習是全書從「被告知」走到「自己試出來」的一步：Ch17 給你地圖（T、R 已知）就能規劃出最優策略，Ch21 把地圖收走——代理只有一個**獎勵訊號**，得邊走邊學。**被動 RL**（策略固定、學效用 Uᵖ）三法沿「要不要學模型」排開：直接估計（最慢）、ADP（學模型解 Bellman，最快最貴）、**TD**（`δ=R+γU(s′)−U(s)`，model-free、一步後繼，是所有 model-free 法的種子）。**主動 RL**（學最優策略）要面對**探索 vs 利用**：**Q-learning**（off-policy、大膽學最短）vs **SARSA**（on-policy、謹慎含自己的失誤）；再用**函數近似**與**策略搜尋**擴到大問題。最該帶走的三條橋：**獎勵＝你寫下的規格**（reward hacking＝指標設計寫歪，優化越好越危險）、**TD bootstrapping＝從自己的估計學**（和 faithfulness 的自我增強同源，δ 又是多巴胺預測誤差）、**off-policy＝評估一個你沒在跑的策略**（離線評測的雛形）。

::: en
RL is the step from *being told* to *figuring it out*: Ch17 gave the map (known T, R) to plan the optimal policy; Ch21 removes it — the agent has only a *reward signal* and learns as it goes. *Passive RL* (fixed policy, learn Uᵖ) spans a "learn a model?" spectrum: direct estimation (slowest), ADP (learn a model, solve Bellman — fastest, costliest), and *TD* (`δ=R+γU(s′)−U(s)`, model-free, one successor — the seed of all model-free methods). *Active RL* (learn the optimal policy) faces *exploration vs exploitation*: *Q-learning* (off-policy, boldly learns the shortest path) vs *SARSA* (on-policy, cautiously includes its own slips); then *function approximation* and *policy search* scale it up. Three bridges to keep: *reward = the spec you wrote* (reward hacking = a mis-specified metric that's more dangerous the better it's optimized), *TD bootstrapping = learning from your own estimate* (same family as faithfulness's self-reinforcement; δ is also the dopamine prediction error), and *off-policy = evaluating a policy you aren't running* (the seed of offline evaluation).
:::
