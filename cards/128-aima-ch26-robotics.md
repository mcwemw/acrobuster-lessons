---
id: "128"
slug: aima-ch26-robotics
tag: AI/AIMA
title: "AIMA Ch26：機器人學——AI 第一次離開乾淨的資訊世界、撞進有噪音的真實物理世界。感測器會騙你、馬達會滑，所以要維持「信念分布」而非單一估計，並把回饋閉環對準現實"
title_en: "AIMA Ch26: Robotics — AI Leaves the Clean Information World and Hits the Noisy Physical One. Sensors Lie, Motors Slip, So You Keep a Belief Distribution Instead of a Point Estimate and Close the Feedback Loop Against Reality"
title_short: AIMA Ch26 機器人學
summary: 我的統整觀點：這是 3rd 第25章。前面所有章節都活在「乾淨的資訊世界」——狀態給你、動作確定、感測無誤。機器人學把這一切接上真實物理世界，於是三件事同時變難：①感測器有噪音（讀數會騙你）、②致動有噪音（叫馬達走一公尺它不會剛好一公尺）、③世界連續且高維。全章的核心應對：**不要相信任何單一讀數，維持一個「信念分布」**。四大支柱：感知與定位（蒙地卡羅定位 MCL／擴充卡爾曼 EKF／SLAM——用粒子或高斯維持「我可能在哪」的機率）、組態空間與運動規劃（把「機器人＋障礙」幾何問題轉成 C-space 裡一個點的搜尋；cell 分解／PRM／Voronoi／RRT／位能場）、控制與移動（PID／計算力矩／MPC，把規劃出的軌跡實際跟上）、軟體架構（審議式 vs 反應式 vs 混合；subsumption）。三條我想接的橋：維持信念分布而非點估計＝我做可信 AI 的校準與認知謙遜（別對單一證據過度自信）；組態空間＝「挑對表示，難題變搜尋」＝框架決定可解性；而機器人的閉環控制（感測→動作→再感測、guarded motion）就是 X-driven 驗證紀律的物理化身——別信開環的「絕對命令」，每一步都拿現實回授來校正。這章也正是我「具身化 faithfulness」研究線的落點：把可信度從資訊層推到空間／物理層。
summary_en: "My unifying view: this is 3rd-ed Ch25. Every earlier chapter lived in a clean information world — state given, actions deterministic, sensing perfect. Robotics connects all of it to the real physical world, so three things get hard at once: (1) sensors are noisy (readings lie), (2) actuation is noisy (command a motor one meter and it won't be exactly one), (3) the world is continuous and high-dimensional. The chapter's core response: don't trust any single reading — maintain a belief distribution. Four pillars: perception & localization (Monte Carlo localization / extended Kalman filter / SLAM — particles or Gaussians keeping a probability over 'where I might be'), configuration space & motion planning (turn the 'robot + obstacles' geometry into a search for a point in C-space; cell decomposition / PRM / Voronoi / RRT / potential fields), control & moving (PID / computed torque / MPC to actually track the planned trajectory), and software architectures (deliberative vs reactive vs hybrid; subsumption). Three bridges I want to draw: keeping a belief distribution instead of a point estimate = the calibration and epistemic humility of trustworthy AI (don't be overconfident in a single piece of evidence); configuration space = 'pick the right representation and a hard problem becomes search' = framing determines tractability; and a robot's closed-loop control (sense→act→sense, guarded motion) is the physical embodiment of X-driven verification discipline — don't trust open-loop 'absolute commands,' correct every step against reality. This chapter is where my 'embodied faithfulness' research line lands: pushing trustworthiness from the information layer into the spatial/physical layer."
links: []
---
## 🦞 5A10 縱貫導覽 · 5A10's Through-Line

**🦞 嗨，我是 5A10。** 進這一章前，先看它在整套 AIMA 的位置——前面所有本事（搜尋、邏輯、機率、學習、決策）在這裡第一次要**對著真實的、會出錯的物理世界**跑：

<figure class="lesson-hero" style="margin:8px 0 14px">
<svg viewBox="0 0 720 248" width="100%" role="img" aria-label="5A10 的 AIMA 縱貫導覽:前一章 Ch24 感知從感測訊號還原世界狀態。這一章 Ch25 機器人學把 AI 接上真實物理世界:感測器有噪音、馬達會滑、世界連續高維,核心應對是維持信念分布而非單一估計,四柱為定位 MCL/EKF、組態空間與運動規劃、控制、軟體架構。右邊接往 Ch26 哲學與倫理。5A10 在最左邊帶路。">
<rect x="0" y="0" width="720" height="248" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">5A10 的 AIMA 縱貫導覽：從「乾淨資訊世界」撞進「真實物理世界」</text>
<g font-family="Helvetica,Arial,sans-serif">
<image href="../assets/acro-5a10.png" x="16" y="96" width="70" height="78"/>
<text x="51" y="188" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">5A10 帶路</text>
<line x1="96" y1="120" x2="704" y2="120" stroke="#2A335E" stroke-width="3"/>
<!-- left -->
<rect x="104" y="84" width="180" height="74" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="194" y="106" text-anchor="middle" fill="#F5F7FC" font-size="11.5" font-weight="700">Ch24 感知</text>
<text x="194" y="125" text-anchor="middle" fill="#8892b0" font-size="10">從感測還原世界狀態</text>
<text x="194" y="141" text-anchor="middle" fill="#9fd9b0" font-size="10">影像／訊號 → 物體</text>
<!-- transition -->
<path d="M286,120 H314" fill="none" stroke="#F2C14E" stroke-width="2.5" marker-end="url(#tl26)"/>
<defs><marker id="tl26" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#F2C14E"/></marker></defs>
<text x="332" y="66" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">接上物理世界</text>
<!-- center -->
<rect x="318" y="78" width="224" height="86" rx="10" fill="#2a1030" stroke="#C792EA" stroke-width="2"/>
<text x="430" y="99" text-anchor="middle" fill="#C792EA" font-size="12" font-weight="700">Ch25 機器人學【你在這】</text>
<text x="430" y="117" text-anchor="middle" fill="#e6cdf5" font-size="9.5">感測器騙你·馬達會滑·連續高維</text>
<text x="430" y="132" text-anchor="middle" fill="#dcb8f0" font-size="9.5">核心：維持信念分布，別信單一讀數</text>
<text x="430" y="150" text-anchor="middle" fill="#dcb8f0" font-size="9.5">定位·運動規劃·控制·架構</text>
<!-- right -->
<path d="M544,120 H574" fill="none" stroke="#6b76a8" stroke-width="2.5" marker-end="url(#tr26)"/>
<defs><marker id="tr26" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#6b76a8"/></marker></defs>
<rect x="578" y="86" width="120" height="70" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="638" y="110" text-anchor="middle" fill="#c9d2f0" font-size="11" font-weight="700">Ch26 哲學倫理</text>
<text x="638" y="128" text-anchor="middle" fill="#8892b0" font-size="9.5">AI 的意義與風險</text>
<text x="638" y="144" text-anchor="middle" fill="#8892b0" font-size="9.5">往後延伸</text>
</g>
</svg>
<figcaption style="font-size:12px;color:#8892b0;margin-top:4px">前面各章在「乾淨的資訊世界」裡推理／學習／決策；Ch25 機器人學把這一切接上真實物理世界——感測器有噪音、馬達會滑、世界連續高維，核心應對是「維持信念分布、別信單一讀數」。</figcaption>
</figure>
<figure class="lesson-hero">
<img src="../assets/128-aima-ch26-robotics.png?v=1" alt="ACROBUSTER AI·AIMA Ch26 機器人學(3rd Ch25) 圖卡。 AI 第一次撞進會出錯的物理世界:感測器騙你、馬達會滑。核心=別信單一讀數,維持信念分布。 感知與定位：我現在到底在哪?，MCL 粒子/EKF 高斯/SLAM;給機率分布不給單一點。 運動規劃：怎麼不撞到?，組態空間把幾何變點的搜尋;RRT/PRM/位能場。 控制與移動：馬達怎麼跟上軌跡?，PID/MPC 閉環;感測→出力→再感測,用現實回授修正。 軟體架構：審議 vs 反應，建圖規劃(慢完備) vs 局部規則(快短視);混合式分層。 一句話：別信單一讀數→維持信念分布(=校準/認知謙遜);閉環 guarded motion=X 驗證的物理化身。 組態空間=挑對表示、難題變搜尋。這章=具身化 faithfulness:可信度從資訊層推到物理層。" />
</figure>

本章對應 **R&N 3rd ed. 第 25 章 Robotics**（4th ed. 為第 26 章；本站 viz 採 jsurrea 的 §26 編號，內容即 3rd §25.1–25.8）。

> **📐 編號三套對照**：本站 **Ch26**（jsurrea 目錄＝badge 號）｜**3rd-ed** 第 25 章｜**4th-ed 美版** 第 26 章（此章 badge＝4th 美版號恰好相同）。本站號跟 jsurrea 目錄，不必等於正典號。

::: en
**Hi, I'm 5A10.** Every skill from earlier chapters — search, logic, probability, learning, decisions — here has to run against the real, error-prone physical world. Sensors are noisy, motors slip, the world is continuous and high-dimensional, so the core response is to keep a *belief distribution* rather than trust a single reading. This is R&N 3rd-ed Ch25 (4th-ed Ch26); the on-site viz uses jsurrea's §26 labels.
:::

::: src
來源：Russell & Norvig, *Artificial Intelligence: A Modern Approach*, 3rd ed., Ch 25「Robotics」。互動視覺化：jsurrea/aima-visualizations（MIT）chapter-26-robotics。練習題：aimacode/aima-exercises（MIT）`markdown/25-Robotics`。本卡導覽觀點、縱貫線、SVG 圖與萌蝦家族演練為 5A10 原創；第三方素材僅作引據。
:::

## 是什麼 · What it is

前面每一章其實都偷偷假設了一個「乾淨世界」：狀態直接給你、動作一定成功、感測百分百準。**機器人學把這個假設全部拿掉**——AI 要在真實物理世界裡動，於是三件事同時變難：

| 新難處 | 具體是什麼 | 後果 |
|---|---|---|
| **感測器噪音** | 雷射測距、相機、里程計都有誤差 | 任何**單一讀數都可能騙你** |
| **致動噪音** | 叫輪子走 1 公尺，它不會剛好 1 公尺（打滑、慣性） | 你**以為的位置 ≠ 真的位置** |
| **連續高維** | 位置、角度、關節都是連續值 | 離散搜尋那套不能直接用 |

**全章的核心回答只有一句：不要相信任何單一讀數，維持一個「信念分布」（belief）。** 四根支柱圍著它轉：

**§25.3 感知與定位——「我現在到底在哪？」** 不給一個點，給一個機率分布。
- **蒙地卡羅定位（MCL）**：用一大堆**粒子**代表「我可能在這些地方」，動一步就依運動模型搬粒子、感測一次就依感測模型重新加權＋重採樣——粒子會漸漸聚到真實位置。
- **擴充卡爾曼濾波（EKF）**：把信念當成一個**高斯**（平均＋共變異），對非線性運動／感測做線性化後更新。**SLAM**：定位與建圖同時做（連地圖都不給你）。

**§25.4 組態空間與運動規劃——「怎麼從 A 移到 B 不撞到東西？」** 關鍵一招是**組態空間（C-space）**：把「有形狀的機器人＋障礙」這個難纏的幾何問題，轉成「C-space 裡一個點要避開禁區」的搜尋。方法：**cell 分解**、**PRM（機率路線圖）／Voronoi**、**RRT（快速探索隨機樹）**、**位能場**（終點吸、障礙斥——但會卡局部極小，見 ex_4）。

**§25.6 控制與移動——「規劃好的軌跡，怎麼讓馬達真的跟上？」** **PID**（比例—積分—微分回授）、**計算力矩**、**MPC（模型預測控制）**。重點是**閉環**：感測→出力→再感測，不斷用現實回授修正。**§25.7 軟體架構**：**審議式**（建圖＋規劃，慢但完備）vs **反應式**（局部規則、無地圖，快但短視，如 subsumption）vs **混合式**（兩者分層）。

<figure style="margin:14px 0">
<svg viewBox="0 0 720 340" width="100%" role="img" aria-label="機器人學四根支柱,全繞核心:維持信念分布別信單一讀數。定位:MCL 粒子、EKF 高斯、SLAM 同時建圖。運動規劃:組態空間把幾何變搜尋,cell分解/PRM/Voronoi/RRT/位能場。控制:PID/計算力矩/MPC 閉環跟軌跡。架構:審議式 vs 反應式 vs 混合。共同點:真實世界有噪音,用機率應對。">
<rect x="0" y="0" width="720" height="340" rx="14" fill="#0F1535"/>
<text x="360" y="25" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">機器人學四支柱：全繞「維持信念分布、別信單一讀數」</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- center core -->
<rect x="250" y="146" width="220" height="48" rx="10" fill="#2a1030" stroke="#C792EA" stroke-width="2"/>
<text x="360" y="167" text-anchor="middle" fill="#C792EA" font-size="11" font-weight="700">核心：維持信念分布</text>
<text x="360" y="184" text-anchor="middle" fill="#e6cdf5" font-size="9">感測器噪音＋致動噪音＋連續高維</text>
<!-- 定位 -->
<rect x="20" y="42" width="320" height="92" rx="10" fill="#101c3a" stroke="#4FC3F7" stroke-width="1.5"/>
<text x="180" y="62" text-anchor="middle" fill="#4FC3F7" font-size="11.5" font-weight="700">§25.3 感知與定位：我在哪？</text>
<text x="180" y="81" text-anchor="middle" fill="#cfe0f5" font-size="9">MCL 粒子濾波：一堆粒子代表「可能在哪」</text>
<text x="180" y="97" text-anchor="middle" fill="#cfe0f5" font-size="9">EKF 高斯：平均＋共變異，線性化更新</text>
<text x="180" y="113" text-anchor="middle" fill="#9fd9b0" font-size="9">SLAM：定位與建圖同時做</text>
<text x="180" y="128" text-anchor="middle" fill="#8892b0" font-size="8.5">給機率分布，不給單一點</text>
<!-- 運動規劃 -->
<rect x="380" y="42" width="320" height="92" rx="10" fill="#13351f" stroke="#34C759" stroke-width="1.5"/>
<text x="540" y="62" text-anchor="middle" fill="#34C759" font-size="11.5" font-weight="700">§25.4 運動規劃：怎麼不撞到？</text>
<text x="540" y="81" text-anchor="middle" fill="#cfe8d6" font-size="9">組態空間 C-space：幾何問題 → 點的搜尋</text>
<text x="540" y="97" text-anchor="middle" fill="#cfe8d6" font-size="9">cell 分解／PRM／Voronoi／RRT</text>
<text x="540" y="113" text-anchor="middle" fill="#9fd9b0" font-size="9">位能場：終點吸、障礙斥</text>
<text x="540" y="128" text-anchor="middle" fill="#e39a95" font-size="8.5">位能場會卡局部極小（見 ex_4）</text>
<!-- 控制 -->
<rect x="20" y="206" width="320" height="92" rx="10" fill="#2a1f08" stroke="#F59E0B" stroke-width="1.5"/>
<text x="180" y="226" text-anchor="middle" fill="#F59E0B" font-size="11.5" font-weight="700">§25.6 控制與移動：馬達怎麼跟上？</text>
<text x="180" y="245" text-anchor="middle" fill="#f0d9a8" font-size="9">PID 回授／計算力矩／MPC</text>
<text x="180" y="261" text-anchor="middle" fill="#f0d9a8" font-size="9">閉環：感測→出力→再感測</text>
<text x="180" y="277" text-anchor="middle" fill="#9fd9b0" font-size="9">不斷用現實回授修正軌跡</text>
<text x="180" y="292" text-anchor="middle" fill="#8892b0" font-size="8.5">開環「絕對命令」不可靠</text>
<!-- 架構 -->
<rect x="380" y="206" width="320" height="92" rx="10" fill="#2a0f12" stroke="#E74238" stroke-width="1.5"/>
<text x="540" y="226" text-anchor="middle" fill="#ef6b63" font-size="11.5" font-weight="700">§25.7 軟體架構</text>
<text x="540" y="245" text-anchor="middle" fill="#f3c0bd" font-size="9">審議式：建圖＋規劃（慢、完備）</text>
<text x="540" y="261" text-anchor="middle" fill="#f3c0bd" font-size="9">反應式：局部規則、無地圖（快、短視）</text>
<text x="540" y="277" text-anchor="middle" fill="#9fd9b0" font-size="9">混合式：兩者分層（subsumption）</text>
<text x="540" y="292" text-anchor="middle" fill="#8892b0" font-size="8.5">速度 vs 完備的取捨</text>
<!-- bottom -->
<rect x="20" y="308" width="680" height="24" rx="8" fill="#0c1430" stroke="#2A335E"/>
<text x="360" y="324" text-anchor="middle" fill="#cfe8d6" font-size="10" font-weight="700">同一件事：真實世界有噪音，用機率維持信念、用閉環對準現實</text>
</g>
</svg>
<figcaption style="font-size:12px;color:#8892b0;margin-top:4px">四支柱都繞著「維持信念分布」：定位（MCL/EKF/SLAM）、運動規劃（C-space＋RRT/PRM）、控制（PID/MPC 閉環）、軟體架構（審議 vs 反應 vs 混合）。</figcaption>
</figure>

### 🦞 萌蝦家族養殖場：沒有 GPS 的掃地蝦

萌蝦家族弄了一台**自動巡池機器蝦**，要在養殖場裡自己走到各個餵食點、不撞缸壁。沒有 GPS，牠只有噪很大的測距感測和會打滑的輪子：

- **定位（MCL）**：機器蝦不知道自己在哪，就撒**一千個粒子**代表「我可能在這些格子」。每走一步依「輪子大概走多遠」搬粒子，每量一次牆距就把「和實測吻合」的粒子加重、其餘淘汰。幾步後粒子聚成一團——**那團的密度就是牠對自己位置的信心**。關鍵心法：**牠從不說「我在 (3,5)」，只說「我大概在這一帶、信心多少」。**
- **運動規劃（C-space＋RRT）**：把「有體積的機器蝦＋缸壁」換算成**組態空間**裡一個點要避開禁區，再用 **RRT** 隨機長一棵樹探到餵食點。
- **控制（PID 閉環）**：規劃好路線後，不是閉眼執行——每個輪子用 **PID** 盯著「目標角度 vs 實際角度」的誤差不斷修正。**打滑了？下一拍的回授就把它拉回來。**
- **閉環 vs 開環（最重要的紀律，見 ex_12）**：如果萌蝦下的是開環「絕對命令」——「左輪正轉 2.0 秒」——一次打滑就全盤歪掉。改成**guarded motion**：「前進**直到**測距說離牆 10cm」——把判斷權交給**現實回授**，而不是自己腦補的座標。

> **🦞 一次看懂**：機器人學是 AI 第一次**認真面對「現實不聽話」**——感測器會騙你、馬達會滑。唯一的活路是**別信單一讀數，維持一個信念分布**（MCL 的粒子團、EKF 的高斯），並**把控制閉環對準現實**（PID、guarded motion），而不是閉著眼執行開環計劃。組態空間則教你另一課：**挑對表示（把機器人縮成一個點），難纏的幾何就變成一個可搜尋的問題。**

## 為什麼重要 · Why it matters

機器人學是整本書從「資訊世界的 AI」走向「**物理世界的 AI**」的那一步——也是把我做 trustworthy／評測的幾個信念，從抽象變成「不這樣做機器就會撞牆」的硬道理。三條我想接起來的橋：

- **維持信念分布、而非單一點估計＝可信 AI 的校準與認知謙遜。** 機器人不敢說「我就在 (3,5)」，只敢說「我大概在這一帶、信心這麼多」——因為牠知道每個感測讀數都可能錯。這正是我對 LLM／RAG 系統最想要的性格：**別對單一證據過度自信**，要能表達不確定、能在新證據進來時更新信念（MCL 的重採樣＝貝氏更新的物理版）。一個會說「我不確定」的系統，比一個永遠斬釘截鐵卻偶爾大錯的系統可信得多。**過度自信的點估計，是不可信的根源。**
- **閉環控制／guarded motion＝X-driven 驗證紀律的物理化身。** ex_12 那個「四個人扮一台機器人」的練習戳破了一個幻覺：**開環的「絕對命令」（把手移到座標 (24,36)）永遠會失敗**，因為現實和你腦中的模型總有落差。能動起來的唯一辦法是 guarded motion——「移動**直到**眼睛說兩塊積木齊平」——**把成功判準交給現實回授，而不是自己的假設**。這跟我做事的紀律一模一樣：**別宣稱「做好了」，要有一個對著現實的閉環檢查**（跑測試、看輸出、量指標）才算數。機器人沒有閉環會撞牆；AI 系統沒有閉環驗證，會自信地輸出錯答案。
- **組態空間＝「挑對表示，難題變搜尋」＝框架決定可解性。** 把「有形狀的機器人在有障礙的空間移動」直接硬解是場惡夢；但一旦把機器人縮成 C-space 裡的**一個點**、障礙映成禁區，問題就變成一個乾淨的路徑搜尋。這是我一直強調的：**很多難題不是演算法不夠強，而是你還沒把它框成對的問題**。選對表示（C-space、特徵空間、狀態抽象），一半的仗就贏了。

> **一個我想接起來的橋：這一章是我「具身化 faithfulness」研究線的落點。** 我關心的可信度，過去多在「資訊層」（檢索忠實、引用可查）；機器人學把它逼到「**空間／物理層**」——當 AI 要在真實世界行動，可信度就不只是「講得對」，而是「**做得安全、做得可預測、錯了能被現實糾正**」。審議式（可驗證但慢）vs 反應式（快但短視）的取捨，也正是我在 agent 設計裡天天面對的「要可驗證的規劃、還是要低延遲的反射」——而答案往往是混合式：**把關鍵的、不可逆的動作交給可驗證的審議層，把高頻的、可回復的動作交給反應層。**

::: en
Robotics is the book's step from "AI in the information world" to "AI in the physical world" — and it turns several of my trustworthy/evaluation beliefs from abstractions into "do it or the robot hits the wall." Three bridges. (1) **Keeping a belief distribution rather than a point estimate = the calibration and epistemic humility of trustworthy AI.** A robot won't say "I'm at (3,5)," only "I'm probably around here, with this much confidence," because it knows every sensor reading can be wrong. That's exactly the character I want in LLM/RAG systems: don't be overconfident in a single piece of evidence; express uncertainty and update beliefs as new evidence arrives (MCL's resampling = a physical version of Bayesian updating). A system that can say "I'm unsure" is far more trustworthy than one that's always emphatic but occasionally very wrong. Overconfident point estimates are the root of untrustworthiness. (2) **Closed-loop control / guarded motion = the physical embodiment of X-driven verification discipline.** The "four humans playing a robot" exercise (ex_12) punctures an illusion: open-loop "absolute commands" (move the hand to (24,36)) always fail, because reality and your mental model always diverge. The only way to get moving is guarded motion — "move until the eyes say the two blocks are level" — handing the success criterion to reality's feedback, not your assumption. Same discipline as mine: don't claim "done"; have a closed loop against reality (run the tests, look at the output, measure the metric). A robot without a loop hits the wall; an AI system without closed-loop verification confidently outputs wrong answers. (3) **Configuration space = 'pick the right representation and a hard problem becomes search' = framing determines tractability.** Solving "a shaped robot moving among obstacles" head-on is a nightmare; shrink the robot to a point in C-space and map obstacles to forbidden regions, and it becomes a clean path search. As I keep saying: many hard problems aren't about a weak algorithm but about not yet framing it right. Pick the right representation (C-space, feature space, state abstraction) and half the battle is won. **A bridge: this chapter is where my 'embodied faithfulness' line lands.** My notion of trustworthiness used to live in the information layer (faithful retrieval, verifiable citations); robotics forces it into the spatial/physical layer — when AI acts in the real world, trustworthiness isn't just "said it right" but "acted safely, predictably, correctable by reality when wrong." The deliberative (verifiable but slow) vs reactive (fast but short-sighted) trade-off is exactly what I face in agent design — and the answer is usually hybrid: give critical, irreversible actions to a verifiable deliberative layer, and high-frequency, recoverable actions to a reactive one.
:::

::: src
出處 Source：AIMA 3rd ed. §25.1–25.8 與作者觀點整合。「維持信念分布＝校準與認知謙遜」「閉環／guarded motion＝X-driven 驗證的物理化身」「組態空間＝框架決定可解性」「具身化 faithfulness＝可信度從資訊層推到物理層」「審議 vs 反應＝agent 設計的規劃 vs 反射取捨」為作者原創論述，非 R&N 原文。Author's synthesis based on R&N §25.1–25.8; the belief-distribution-as-calibration, closed-loop-as-verification, C-space-as-framing, embodied-faithfulness, and deliberative-vs-reactive bridges are the author's original framing.
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

**jsurrea AIMA Visualizations — Robotics**（MIT）用九個互動模組覆蓋 §25.1–25.8（jsurrea 以 §26 標示），正好把上面「定位 → 組態空間 → 運動規劃 → 控制 → 架構」走一遍：

| jsurrea § | 模組 | 核心互動 | 學習點 |
|---|---|---|---|
| 26.1–26.3 | **機器人總覽** | 看感測器／致動器／任務類型分類 | 硬體與問題種類 |
| 26.3–26.5 | **組態空間與運動學** | 拖關節看 workspace 點 ↔ C-space 點對映 | C-space＝把幾何變點的搜尋 |
| 26.4 | **感知與定位（MCL／EKF）** | 看粒子團／高斯隨移動與感測收斂到真位置 | 信念分布；貝氏更新 |
| 26.5.2 | **運動規劃（RRT／PRM）** | 看隨機樹／路線圖在障礙間長出路徑 | 取樣式規劃 |
| 26.5.3–4 | **軌跡追蹤控制（PID／MPC）** | 調增益看機器人跟線、震盪 vs 穩定 | 閉環控制；回授 |
| 26.6 | **不確定運動規劃** | 在有噪音下規劃，看信念如何影響決策 | 噪音下的穩健規劃 |
| 26.7 | **機器人強化學習** | 看 RL 在機器人上學控制策略 | 接 Ch21 RL |
| 26.8–26.9 | **人機互動／反應式控制** | 看反應式控制器對環境即時反應 | subsumption；反應式 |
| 26.10 | **應用領域** | 盤點機器人應用與未來挑戰 | 全景與展望 |

::: en
The jsurrea Robotics module (MIT, labeled §26) covers §25.1–25.8 with nine panels walking the arc above: **Robotics Overview** (sensors/actuators/task types), **Configuration Space & Kinematics** (drag joints to see the workspace-point ↔ C-space-point mapping — C-space turns geometry into point search), **Perception & Localization (MCL/EKF)** (watch a particle cloud / Gaussian converge to the true pose under motion and sensing — belief distributions, Bayesian update), **Motion Planning (RRT/PRM)** (a random tree / roadmap growing a path among obstacles — sampling-based planning), **Trajectory-Tracking Control (PID/MPC)** (tune gains to see tracking, oscillation vs stability — closed-loop control, feedback), **Planning Uncertain Movements** (planning under noise, how belief shapes decisions), **RL in Robotics** (learning a control policy — ties back to Ch21 RL), **Human-Robot Interaction / Reactive Control** (a reactive controller responding in real time — subsumption), and **Application Domains**.
:::

::: src
出處 Source：jsurrea, *AIMA Visualizations*, Robotics，開源 MIT，`github.com/jsurrea/aima-visualizations`（chapter-26-robotics），作者觀點重述。章內容對應 AIMA 3rd ed. 第 25 章。Open-source MIT; author's paraphrase. Content corresponds to R&N 3rd-ed Ch25.
:::

## 互動視覺化（內嵌） · Live Interactive

**動畫互動**——下面直接嵌入機器人學互動頁，可當場操作（§25.1–25.8）；右上角「中」鈕可切換中英：

<figure class="lesson-hero" style="margin-top:14px">
<iframe src="/acrobuster-lessons/aima-viz/chapter-26/" title="AIMA 機器人學 互動視覺化 (jsurrea, MIT)" loading="lazy" style="width:100%;height:820px;border:3px solid #182046;border-radius:14px;background:#0A0A0F" allowfullscreen></iframe>
<figcaption>↑ 現場操作：拖關節看組態空間對映、看 MCL 粒子團收斂到真實位置、看 RRT/PRM 在障礙間長出路徑、調 PID 增益看軌跡追蹤的穩定與震盪、看不確定下的規劃與反應式控制。載不出就<a href="/acrobuster-lessons/aima-viz/chapter-26/" target="_blank" rel="noopener">另開新視窗</a>（<a href="/acrobuster-lessons/aima-viz/chapter-26-zh/" target="_blank" rel="noopener">中文版</a>）。此動畫由 <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a>（MIT）建置後內嵌於本站，中文介面為本站 runtime overlay、非本站作者原創演算法。<span class="en">Interact live: drag joints to see the C-space mapping, watch an MCL particle cloud converge to the true pose, grow RRT/PRM paths among obstacles, tune PID gains for tracking stability vs oscillation, and explore planning under uncertainty and reactive control. If it doesn't load, <a href="/acrobuster-lessons/aima-viz/chapter-26/" target="_blank" rel="noopener">open in a new tab</a> (<a href="/acrobuster-lessons/aima-viz/chapter-26-zh/" target="_blank" rel="noopener">Chinese</a>). Built from <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a> (MIT), self-hosted; the Chinese UI is a runtime overlay. Not this author's original algorithm work.</span></figcaption>
</figure>

## 練習題與解答 · Exercises & Answers

題目取自開源題庫 **aimacode/aima-exercises（MIT）** Ch25；以下三題**皆有作者官方解答（authorsanswer）**，解法依官方版本重述。

**練習 25.3（官方解）— 畫出「兩個滑塊機器人」的組態空間。** A 是邊長 2 的方塊，在 x 軸 −10..10 上滑；B 是邊長 2 的方塊，在 y 軸 −10..10 上滑。組態是 `⟨x,y⟩`（A 中心 x、B 中心 y）。標出允許區與禁止區。

> 官方解：兩塊**在兩個座標上中心都少於 2 時會重疊**，即 `|x| < 2` 且 `|y| < 2` 這塊**正方形禁區**；可行區再要求兩塊都留在桿上（`|x|, |y| ≤ 9`）。所以組態空間＝一個 18×18 的大方框，中央挖掉一個 4×4 的小方塊。
> 教學點：這題是 **§25.4 組態空間最乾淨的範例**——原本「兩個有體積的方塊會不會撞」的幾何問題，一旦改用 `⟨x,y⟩` 當座標，就變成「一個點要避開中央一塊禁區」的平面搜尋。**維度＝自由度（這裡 2 個滑塊＝2 維 C-space）**，障礙在 C-space 裡長成「禁區」，路徑規劃就是在禁區外找一條連通線。

**練習 25.10（官方解）— 已知自己與目標的座標、但障礙位置未知（只能感測鄰近障礙），設計能保證到達目標的 (a) 審議式控制器與 (b) 反應式控制器。**

> 官方解：
> **(a) 審議式**：初始化一張「全部可走」的空地圖，然後迴圈：用 **A\*** 從現在位置到目標找最短路 → 走第一步 → 感測 → 把感測到的障礙更新進地圖。到目標＝成功；**A\* 找不到路＝宣告失敗（且此時確實無解）**。這套**完備且正確**：有路必找到，宣告失敗時確實無路。
> **(b) 反應式——BUG 演算法（Bug2 變體）**：兩個模式。**朝目標模式**：沿「起點—目標」直線往目標走；被障礙擋住就記下**撞擊點**、切到**沿邊模式**。**沿邊模式**：固定方向繞障礙邊界，直到再次碰到那條直線、且比撞擊點**更靠近目標**，就切回朝目標。回到目標＝成功；繞回撞擊點都沒找到更近點＝失敗（確實無解）。
> **關鍵洞見：沒有記憶就不可能完備。** 一個完全無記憶的確定性控制器，在「只看得到南北都是空」的走廊格會永遠做同一個決定（例如往北），若北是死路、目標在南，就來回震盪永遠到不了。Bug2 只需記住**一個**位置（撞擊點及其到目標距離），決策時間就是常數。路徑長上界 `≤ D + ½·Σ nᵢpᵢ`（D＝直線長、pᵢ＝第 i 個障礙周長、nᵢ＝直線穿過它的次數）。
> 教學點：這就是 **審議式 vs 反應式**的活教材——審議式**建圖＋全域規劃**（完備但每步要重算 A\*）、反應式**只靠局部規則＋一點記憶**（省、但繞路）。兩者在感測噪音下都會失去完備性；這正是我〈為什麼重要〉第二／三條橋（閉環對準現實、規劃 vs 反射取捨）的教科書原型。

**練習 25.12（官方解）— 四個人扮一台機器人堆積木拱門：Brain（下令、知道目標但看不到場景）、Eyes（回報）、兩隻 Hands。體會機器人任務有多複雜。**

> 官方解：這是作者課堂愛用的練習——學生會瞬間懂「機器人為什麼難」。**Brain 幾乎一定會先下絕對命令**：「把左手移到 (24,36)」「左手往 +y 移 12 吋」——**這些永遠行不通**（座標系不一致、噪音、看不到）。學生最有價值的「發明」，正是章內講的 **guarded motion（防護動作）**：把命令改成巨集算子「**把左手往 +y 移，直到眼睛說紅、綠積木齊平**」——這把 Brain 拉出控制迴路、速度大增。官方還提了姊妹練習：用娃娃＋尿布，請全班寫「幫娃娃包尿布」的演算法，然後講師**用最不合作的方式照字面執行**（沒說別做就把尿布套頭上、能摔娃娃就摔）——illustrate 演算法設計為何困難。
> 教學點：**(a) 機器人＝感知—規劃—行動的分工**（Brain/Eyes/Hands 正對應 plan/perceive/act）；**(b) 開環絕對命令必敗、閉環 guarded motion 才可靠**——這就是我最在意的驗證紀律：**別假設動作成功，把判準交給現實回授**。而「最不合作地照字面執行」則是**規格要寫到滴水不漏**的絕佳隱喻——跟 reward hacking／指標設計寫歪（見 Ch23）同一個教訓。

::: en
Questions from the open-source **aimacode/aima-exercises (MIT)** Ch25; all three below **have official author solutions (authorsanswer)** and are restated from the official versions. **25.3 (official) — configuration space of the two-slider robot:** the blocks overlap when both center coordinates are within 2, i.e. the square forbidden region `|x| < 2 and |y| < 2`; the feasible region also needs both blocks on their rods (`|x|,|y| ≤ 9`). So C-space is an 18×18 box with a 4×4 square cut from the center — the cleanest C-space example: a "do two volumetric blocks collide" geometry problem becomes "a point avoiding a central forbidden region," with dimension = degrees of freedom. **25.10 (official) — guaranteed-goal controllers with unknown obstacles:** (a) deliberative — init an all-free map, loop {A\* to goal; take first step; sense; update map}; success at goal, failure when A\* finds no path (complete and correct). (b) reactive — the BUG (Bug2) algorithm: go-to-goal mode along the start–goal line; on hitting an obstacle, record the hit point and switch to boundary-following until re-meeting the line closer to the goal; success at goal, failure on returning to the hit point. Key insight: no completeness without memory — a memoryless deterministic controller loops forever in a corridor; Bug2 needs to remember just one point, with path length ≤ D + ½·Σ nᵢpᵢ. This is the textbook deliberative-vs-reactive contrast. **25.12 (official) — four humans as a robot building an arch:** Brain (commands, knows the goal but can't see), Eyes (report), two Hands. The Brain starts with absolute commands ("move the left hand to (24,36)") that never work; the valuable invention is *guarded motion* ("move until the eyes say the red and green blocks are level"), pulling the Brain out of the loop. Lesson: robotics = perceive–plan–act decomposition; open-loop absolute commands fail, closed-loop guarded motion works — hand the success criterion to reality's feedback — and the "least-cooperative literal execution" sister exercise is a perfect metaphor for airtight specification (same lesson as reward hacking / metric design in Ch23).
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）Ch25 ex_3 / ex_10 / ex_12；三題均附官方作者解（`answers/authorsanswer.md`），本卡依官方解重述並加教學註解。Questions © aima-exercises (MIT); all three have official authorsanswer, restated here with teaching notes.
:::

## 一句話帶走 · Takeaway

機器人學（3rd Ch25）是 AI 第一次離開「乾淨的資訊世界」、撞進會出錯的真實物理世界：**感測器有噪音、馬達會滑、世界連續高維**。全章核心只有一句——**別信任何單一讀數，維持一個信念分布**。四支柱：**感知與定位**（MCL 粒子／EKF 高斯／SLAM，用機率說「我大概在哪」）、**運動規劃**（組態空間把幾何變成點的搜尋＋RRT/PRM/位能場）、**控制**（PID／MPC 閉環，用現實回授跟上軌跡）、**軟體架構**（審議式 vs 反應式 vs 混合）。最該帶走的三條橋：**維持信念分布＝校準與認知謙遜**（別對單一證據過度自信）、**閉環控制／guarded motion＝X-driven 驗證的物理化身**（別信開環絕對命令，把判準交給現實回授）、**組態空間＝挑對表示、難題變搜尋**（框架決定可解性）。這一章也是「具身化 faithfulness」的落點：把可信度從資訊層推到空間／物理層。

::: en
Robotics (3rd-ed Ch25) is where AI first leaves the clean information world and hits the error-prone physical one: sensors are noisy, motors slip, the world is continuous and high-dimensional. The whole chapter reduces to one rule — don't trust any single reading; keep a belief distribution. Four pillars: *perception & localization* (MCL particles / EKF Gaussian / SLAM, a probability over "where I am"), *motion planning* (configuration space turns geometry into a point search + RRT/PRM/potential fields), *control* (PID/MPC closed loop, tracking the trajectory via reality's feedback), and *software architectures* (deliberative vs reactive vs hybrid). Three bridges to keep: *a belief distribution = calibration and epistemic humility* (don't be overconfident in single evidence), *closed-loop control / guarded motion = the physical embodiment of X-driven verification* (don't trust open-loop absolute commands; hand the criterion to reality's feedback), and *configuration space = pick the right representation and a hard problem becomes search* (framing determines tractability). This chapter is also where "embodied faithfulness" lands: pushing trustworthiness from the information layer into the spatial/physical layer.
:::
