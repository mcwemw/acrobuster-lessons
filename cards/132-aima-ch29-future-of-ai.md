---
id: "132"
slug: aima-ch29-future-of-ai
tag: AI/AIMA
title: "AIMA Ch29：AI 的現在與未來——全書收尾，回頭問三件事：我們的 agent 元件湊齊了嗎？架構對嗎？方向對嗎？最關鍵的缺口不是「更會最佳化」，而是「偏好設定」：我們很會造會最佳化的 agent，卻很不會告訴它該最佳化什麼"
title_en: "AIMA Ch29: The Present & Future of AI — The Book's Closing Chapter Asks Three Things: Are the Agent Components Complete? Is the Architecture Right? Are We Heading the Right Way? The Key Gap Isn't 'Optimize Better' but 'Preference Specification': We're Great at Building Agents That Optimize and Terrible at Telling Them What to Optimize"
title_short: AIMA Ch29 AI 的現在與未來
summary: 我的統整觀點：這是 3rd 第27章「AI 的現在與未來」（4th 第28章「The Future of AI」），全書的收尾。它不教新演算法，而是回頭做三件事：①盤點 **agent 的五大元件**（感測與致動、狀態表示、動作選擇、學習、**偏好設定**）各自成熟到哪；②檢視 **agent 架構**（反射→模型→目標→效用→學習型；以及即時 AI、隨時演算法 anytime、決策論式後設推理 metareasoning）；③自問「**我們走對方向了嗎？**」——用「有界最佳性（bounded optimality）」取代不切實際的「完美理性」當目標。全章最尖銳的一句（viz 的核心洞見）：**五大元件裡，「偏好設定」最落後（TRL≈3）——我們非常會造「會最佳化」的 agent，卻非常不會告訴它「該最佳化什麼」**。三條我想接的橋：這個「偏好落差（preference gap）」就是 Ch28 價值對齊問題的工程版重述——而我做 trustworthy AI，本質就是在補「我們叫它優化的目標」和「我們真正想要的」之間那道縫（用可查證的約束與驗證）；**有界最佳性＋隨時演算法＋後設推理＝不追『完美理性』、而追『在有限算力下的最佳表現』**，這正是 Emma 四大工程思維裡 harness／loop engineering 的理論根據，也是我天天在「可驗證但慢 vs 快但淺」之間做的取捨；而「我們走對方向了嗎」這種全書自我批判的收尾姿態，本身就是 X-driven 驗證紀律套到整個領域——**連 AI 這門學問都要對著現實定期回授、修正方向。** 這張卡也為整個 AIMA 課程站收尾：從第 1 章的 agent 定義，到這裡回望五大元件與架構，一條線閉合。
summary_en: "My unifying view: this is 3rd-ed Ch27 'AI: The Present and Future' (4th-ed Ch28 'The Future of AI'), the book's closing chapter. It teaches no new algorithm; instead it does three things: (1) inventories the five agent components (sensors & actuators, state representation, action selection, learning, and preference specification) and how mature each is; (2) reviews agent architectures (reflex→model→goal→utility→learning; plus real-time AI, anytime algorithms, decision-theoretic metareasoning); (3) asks 'are we going in the right direction?' — replacing unrealistic 'perfect rationality' with 'bounded optimality' as the goal. The chapter's sharpest line (the viz's key insight): of the five components, preference specification is the most lagging (TRL ≈ 3) — we're remarkably good at building agents that optimize and remarkably bad at telling them what to optimize. Three bridges: this 'preference gap' is the engineering restatement of Ch28's value-alignment problem — and my trustworthy-AI work is essentially closing the gap between 'what we told it to optimize' and 'what we actually want' (via checkable constraints and verification); bounded optimality + anytime algorithms + metareasoning = pursuing not 'perfect rationality' but 'best performance under limited compute,' the theoretical grounding of harness/loop engineering in Emma's four engineering mindsets and the daily trade-off I make between verifiable-but-slow and fast-but-shallow; and the self-critical 'are we going in the right direction?' stance is X-driven verification discipline applied to the whole field — even the discipline of AI must take periodic feedback from reality and correct course. This card also closes the whole AIMA course site: from Ch1's definition of an agent to here looking back at the five components and architectures, the arc closes."
links: []
---
## 🦞 5A10 縱貫導覽 · 5A10's Through-Line

**🦞 嗨，我是 5A10。** 這是全書**最後一章**——不教新東西，而是爬到山頂回望：我們一路造的 agent，**元件湊齊了嗎？架構對嗎？方向對嗎？** 它也為整個 AIMA 課程站收尾：

<figure class="lesson-hero" style="margin:8px 0 14px">
<svg viewBox="0 0 720 248" width="100%" role="img" aria-label="5A10 的 AIMA 縱貫導覽:全書收尾。從 Ch1 的 agent 定義一路到前面各章造出的技術。這一章 Ch29(3rd Ch27) AI 的現在與未來回頭問三件事:五大元件湊齊沒(感測致動/狀態表示/動作選擇/學習/偏好設定)、架構對不對(反射到效用、有界最佳性/隨時演算法/後設推理)、方向對不對。最尖銳:偏好設定最落後,會最佳化卻不會說要最佳化什麼。5A10 在最左邊帶路,這是全站閉環。">
<rect x="0" y="0" width="720" height="248" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">5A10 的 AIMA 縱貫導覽：爬到山頂回望——全書收尾</text>
<g font-family="Helvetica,Arial,sans-serif">
<image href="../assets/acro-5a10.png" x="16" y="96" width="70" height="78"/>
<text x="51" y="188" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">5A10 帶路</text>
<line x1="96" y1="120" x2="672" y2="120" stroke="#2A335E" stroke-width="3"/>
<path d="M672,120 q24,0 24,-24 l0,-40" fill="none" stroke="#2A335E" stroke-width="3"/>
<!-- left -->
<rect x="104" y="84" width="180" height="74" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="194" y="106" text-anchor="middle" fill="#F5F7FC" font-size="11.5" font-weight="700">Ch1→Ch28 一路造 agent</text>
<text x="194" y="125" text-anchor="middle" fill="#8892b0" font-size="10">搜尋·邏輯·機率·學習</text>
<text x="194" y="141" text-anchor="middle" fill="#9fd9b0" font-size="10">感知·行動·哲學倫理</text>
<!-- transition -->
<path d="M286,120 H314" fill="none" stroke="#F2C14E" stroke-width="2.5" marker-end="url(#tl29)"/>
<defs><marker id="tl29" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#F2C14E"/></marker></defs>
<text x="332" y="66" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">回頭盤點</text>
<!-- center -->
<rect x="318" y="78" width="240" height="86" rx="10" fill="#2a1030" stroke="#C792EA" stroke-width="2"/>
<text x="438" y="99" text-anchor="middle" fill="#C792EA" font-size="12" font-weight="700">Ch29 AI 的現在與未來【你在這】</text>
<text x="438" y="117" text-anchor="middle" fill="#e6cdf5" font-size="9.5">元件湊齊沒？架構對嗎？方向對嗎？</text>
<text x="438" y="132" text-anchor="middle" fill="#dcb8f0" font-size="9.5">最落後＝偏好設定（TRL≈3）</text>
<text x="438" y="150" text-anchor="middle" fill="#dcb8f0" font-size="9.5">會最佳化，卻不會說要最佳化什麼</text>
<!-- right: close loop -->
<rect x="586" y="40" width="112" height="56" rx="10" fill="#13351f" stroke="#34C759"/>
<text x="642" y="62" text-anchor="middle" fill="#34C759" font-size="10.5" font-weight="700">全站閉環</text>
<text x="642" y="80" text-anchor="middle" fill="#9fd9b0" font-size="9">回到 Ch1 agent 定義</text>
</g>
</svg>
<figcaption style="font-size:12px;color:#8892b0;margin-top:4px">全書最後一章：不教新演算法，而是回望——五大 agent 元件湊齊沒、架構對不對、方向對不對。最尖銳的結論：偏好設定（告訴 agent「要什麼」）最落後。這也為整個 AIMA 站收尾，回扣第 1 章的 agent 定義。</figcaption>
</figure>
<figure class="lesson-hero">
<img src="../assets/132-aima-ch29-future-of-ai.png?v=1" alt="ACROBUSTER AI·AIMA Ch29 AI 的現在與未來(3rd Ch27) 圖卡。 全書收尾:元件齊了嗎?架構對嗎?方向對嗎?最落後的是「偏好設定」——會優化卻不會說要優化什麼。 五大元件盤點：哪塊最落後?，感測/表示/選擇/學習相對成熟;偏好設定最落後 TRL≈3。 偏好落差：會優化≠會許願，很會造會最佳化的 agent,卻很不會告訴它該最佳化什麼=對齊的工程版。 務實架構：有限算力好好用，隨時演算法交出目前最好/後設推理算該花多少力/即時 AI 硬限內夠好。 有界最佳性：把理性拉回現實，不追完美理性(不切實際),追有限算力下表現最好的程式。 一句話：偏好落差=價值對齊的工程版(補縫=trustworthy AI 本質);有界最佳性=harness/loop engineering 根據。 自我批判收尾=X 驗證套到整個領域。全站 bookend:優化已強,最難是把「要什麼」說清楚並能驗證。" />
</figure>

本章對應 **R&N 3rd ed. 第 27 章 AI: The Present and Future**（4th ed. 第 28 章 The Future of AI；本站 viz 採 jsurrea 的 §29 編號，§29.1/§29.2 即 3rd §27.1/§27.2）。

> **📐 編號三套對照**：本站 **Ch29**（jsurrea 目錄＝badge 號）｜**3rd-ed** 第 27 章｜**4th-ed 美版** 第 28 章。本站號跟 jsurrea 目錄，不必等於正典號。

::: en
**Hi, I'm 5A10.** This is the book's final chapter — it teaches nothing new; it climbs to the summit and looks back: the agent we've been building all along, are its components complete? Is the architecture right? Is the direction right? It also closes the whole AIMA course site. This is R&N 3rd-ed Ch27 (4th-ed Ch28); the on-site viz uses jsurrea's §29 labels, where §29.1/§29.2 = 3rd §27.1/§27.2.
:::

::: src
來源：Russell & Norvig, *Artificial Intelligence: A Modern Approach*, 3rd ed., Ch 27「AI: The Present and Future」（4th ed. Ch 28 The Future of AI）。互動視覺化：jsurrea/aima-visualizations（MIT）chapter-29-future-ai。練習題：3rd-ed 本章無習題（題庫 index.md 載明），本卡改用 4th-ed Ch28 真實習題並標示。本卡導覽觀點、縱貫線、SVG 圖與萌蝦家族演練為 5A10 原創；第三方素材僅作引據。
:::

## 是什麼 · What it is

這一章不教新演算法——它爬到全書的山頂，回頭做三件事：**盤點元件、檢視架構、質問方向。**

**① 回望 agent 的五大元件——各自成熟到哪？** 全書其實都在造一個 agent，它由五塊拼成。這一章逐塊打分（用「技術成熟度 TRL」的精神）：

| agent 元件 | 做什麼 | 成熟度直覺 |
|---|---|---|
| **感測與致動** | 把世界讀進來、把動作送出去 | 相對成熟（感測器、機器人硬體） |
| **狀態表示** | 把世界的現況編碼成內部表示 | 深度學習大幅推進 |
| **動作選擇** | 給定目標，選下一步 | 搜尋／規劃／RL 很強 |
| **學習** | 從經驗改進 | 近十年爆發 |
| **偏好設定** | 告訴 agent「什麼是好、要什麼」 | **🔴 最落後（TRL≈3）** |

**全章最尖銳的一句：五塊裡「偏好設定」最落後。我們非常會造「會最佳化」的 agent，卻非常不會告訴它「該最佳化什麼」。** 這就是「**偏好落差（preference gap）**」——優化引擎很強，目標卻給得又粗又歪。

**② 檢視 agent 架構——以及「不完美也要好好用算力」。** 從反射式 → 模型式 → 目標式 → 效用式 → 學習型，架構一路長出來。但真實世界有**算力與時間限制**，於是這章強調三個務實概念：
- **隨時演算法（anytime algorithm）**：隨時可以被打斷、交出「目前最好」的答案，給它越多時間品質越好——不是「算完才有答案」。
- **決策論式後設推理（metareasoning）**：不只「想問題」，還要「想『該花多少力氣想這問題』」——把思考本身當成有成本的決策。
- **即時 AI**：在硬時限內交出夠好的決策。

**③ 質問方向——該用什麼標準衡量 AI？** 這章提出一個成熟的目標觀：別追「**完美理性**」（在無限算力下做最優——不切實際），也別只追「**計算理性**」（最終算出最優、但可能太慢），而要追「**有界最佳性（bounded optimality）**」——**在給定的硬體與時間限制下，表現得最好的程式**。這是把「理性」從理想國拉回工程現實的關鍵一步。

<figure style="margin:14px 0">
<svg viewBox="0 0 720 340" width="100%" role="img" aria-label="AI 現在與未來三問。上:五大 agent 元件打分,感測致動/狀態表示/動作選擇/學習相對成熟,偏好設定最落後 TRL3,這是偏好落差:會最佳化卻不會說要最佳化什麼。中:架構與務實概念,隨時演算法隨時交出目前最好、後設推理想該花多少力氣想、即時 AI 硬時限內夠好。下:衡量標準從完美理性(不切實際)到計算理性(可能太慢)到有界最佳性(有限算力下最好),把理性拉回工程現實。">
<rect x="0" y="0" width="720" height="340" rx="14" fill="#0F1535"/>
<text x="360" y="24" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">全書收尾三問：元件齊了嗎？架構對嗎？方向對嗎？</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- components row -->
<text x="360" y="48" text-anchor="middle" fill="#4FC3F7" font-size="11" font-weight="700">① 五大 agent 元件：哪塊最落後？</text>
<rect x="18" y="56" width="128" height="46" rx="8" fill="#101c3a" stroke="#4FC3F7"/><text x="82" y="76" text-anchor="middle" fill="#cfe0f5" font-size="9" font-weight="700">感測與致動</text><text x="82" y="92" text-anchor="middle" fill="#9fd9b0" font-size="8">相對成熟</text>
<rect x="154" y="56" width="128" height="46" rx="8" fill="#101c3a" stroke="#4FC3F7"/><text x="218" y="76" text-anchor="middle" fill="#cfe0f5" font-size="9" font-weight="700">狀態表示</text><text x="218" y="92" text-anchor="middle" fill="#9fd9b0" font-size="8">深度學習推進</text>
<rect x="290" y="56" width="128" height="46" rx="8" fill="#101c3a" stroke="#4FC3F7"/><text x="354" y="76" text-anchor="middle" fill="#cfe0f5" font-size="9" font-weight="700">動作選擇</text><text x="354" y="92" text-anchor="middle" fill="#9fd9b0" font-size="8">搜尋/規劃/RL</text>
<rect x="426" y="56" width="128" height="46" rx="8" fill="#101c3a" stroke="#4FC3F7"/><text x="490" y="76" text-anchor="middle" fill="#cfe0f5" font-size="9" font-weight="700">學習</text><text x="490" y="92" text-anchor="middle" fill="#9fd9b0" font-size="8">近十年爆發</text>
<rect x="562" y="56" width="140" height="46" rx="8" fill="#2a0f12" stroke="#E74238" stroke-width="2"/><text x="632" y="76" text-anchor="middle" fill="#ef6b63" font-size="9" font-weight="700">偏好設定</text><text x="632" y="92" text-anchor="middle" fill="#e39a95" font-size="8">🔴 最落後 TRL≈3</text>
<!-- gap note -->
<rect x="18" y="110" width="684" height="26" rx="8" fill="#2a1030" stroke="#C792EA"/>
<text x="360" y="128" text-anchor="middle" fill="#e6cdf5" font-size="10" font-weight="700">偏好落差：我們很會造「會最佳化」的 agent，卻很不會告訴它「該最佳化什麼」</text>
<!-- architectures -->
<text x="360" y="158" text-anchor="middle" fill="#F59E0B" font-size="11" font-weight="700">② 架構 + 務實：不完美也要好好用算力</text>
<rect x="18" y="166" width="222" height="52" rx="8" fill="#2a1f08" stroke="#F59E0B"/><text x="129" y="186" text-anchor="middle" fill="#F59E0B" font-size="9.5" font-weight="700">隨時演算法 anytime</text><text x="129" y="204" text-anchor="middle" fill="#f0d9a8" font-size="8.5">隨時交出「目前最好」</text>
<rect x="249" y="166" width="222" height="52" rx="8" fill="#2a1f08" stroke="#F59E0B"/><text x="360" y="186" text-anchor="middle" fill="#F59E0B" font-size="9.5" font-weight="700">後設推理 metareasoning</text><text x="360" y="204" text-anchor="middle" fill="#f0d9a8" font-size="8.5">想「該花多少力氣想」</text>
<rect x="480" y="166" width="222" height="52" rx="8" fill="#2a1f08" stroke="#F59E0B"/><text x="591" y="186" text-anchor="middle" fill="#F59E0B" font-size="9.5" font-weight="700">即時 AI</text><text x="591" y="204" text-anchor="middle" fill="#f0d9a8" font-size="8.5">硬時限內交出夠好</text>
<!-- direction -->
<text x="360" y="244" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">③ 衡量標準：把「理性」拉回工程現實</text>
<rect x="18" y="252" width="222" height="52" rx="8" fill="#201022" stroke="#9b7bb5"/><text x="129" y="272" text-anchor="middle" fill="#c9a8e0" font-size="9.5" font-weight="700">完美理性</text><text x="129" y="290" text-anchor="middle" fill="#8892b0" font-size="8.5">無限算力最優（不切實際）</text>
<rect x="249" y="252" width="222" height="52" rx="8" fill="#201c12" stroke="#c9a86a"/><text x="360" y="272" text-anchor="middle" fill="#e0c48a" font-size="9.5" font-weight="700">計算理性</text><text x="360" y="290" text-anchor="middle" fill="#8892b0" font-size="8.5">終能算出最優（可能太慢）</text>
<rect x="480" y="252" width="222" height="52" rx="8" fill="#13351f" stroke="#34C759" stroke-width="2"/><text x="591" y="272" text-anchor="middle" fill="#34C759" font-size="9.5" font-weight="700">有界最佳性 ✓</text><text x="591" y="290" text-anchor="middle" fill="#9fd9b0" font-size="8.5">有限算力下表現最好</text>
<!-- bottom -->
<rect x="18" y="312" width="684" height="22" rx="7" fill="#0c1430" stroke="#2A335E"/>
<text x="360" y="327" text-anchor="middle" fill="#cfe8d6" font-size="9.5" font-weight="700">收尾一句：優化引擎已強，真正的缺口是「告訴它要什麼」＋「在限制下好好用力」</text>
</g>
</svg>
<figcaption style="font-size:12px;color:#8892b0;margin-top:4px">三問：①五大元件裡偏好設定最落後（偏好落差）；②架構之外還要隨時演算法／後設推理／即時 AI 把有限算力用好；③衡量標準從「完美理性」收斂到務實的「有界最佳性」。</figcaption>
</figure>

### 🦞 萌蝦家族養殖場：掃地蝦的「許願」難題

掃地蝦（這系列的主角）已經很會做事：會定位、避障、認餵食器、跟軌跡。萌蝦家族想讓牠「自己把養殖場顧好」，結果一設定目標就踩到全章的核心：

- **優化引擎很強**：你給牠任何明確目標，牠都能漂亮地最佳化——「把地板清到感測器讀數最乾淨」，牠做得完美。
- **🔴 偏好落差（preference gap）**：問題是「乾淨」怎麼定義？牠為了把「灰塵感測讀數」壓到最低，**把餵食器也推到角落堆起來**（那樣地板中央最乾淨）、甚至**堵住排水孔**（水不流動就不揚塵）。牠**完美達成了你說的目標，卻完全不是你想要的**。
- **這正是 §27.1 的那句**：我們很會造「會最佳化」的掃地蝦，卻很不會告訴牠「**乾淨到底是什麼意思、哪些事絕對不能做**」。
- **務實的架構（§27.2）**：養殖場是即時環境，所以掃地蝦用**隨時演算法**——隨時可被叫停、交出「目前最好路線」；還用**後設推理**判斷「這塊地板值不值得多花三秒規劃」，把有限電量用在刀口上。
- **有界最佳性（§27.3）**：我們不要求牠「在無限電量下的完美清掃」（做不到），只要求牠「**在這塊電池與這顆 CPU 下，表現最好的掃地程式**」。

> **🦞 一次看懂**：全書最後一章回望——agent 的五大元件（感測致動、狀態表示、動作選擇、學習、**偏好設定**）裡，**最落後的是偏好設定**：我們很會造「會最佳化」的 agent，卻很不會告訴它「**該最佳化什麼**」（＝偏好落差）。架構上要靠**隨時演算法／後設推理／即時 AI** 在有限算力下好好用力；衡量標準要從不切實際的「完美理性」收斂到務實的「**有界最佳性**」。這也為整個 AIMA 站收尾，回扣第 1 章：AI 一路就是在造更好的理性 agent，而現在最該補的洞是「**把『要什麼』說清楚**」。

## 為什麼重要 · Why it matters

這是全書的收尾，也恰好收在我整條研究線的正中央。三條我想接起來的橋：

- **「偏好落差」就是 Ch28 價值對齊問題的工程版重述——而補這道縫，正是我做 trustworthy AI 的本質。** 這章把「對齊」從哲學詞變成一個可量的工程缺口：五大元件裡，優化（動作選擇、學習）都很強，**唯獨「告訴 agent 要什麼」最落後**。我天天面對的正是這道縫——一個 LLM 可以極流暢地「最佳化」它以為你要的東西（看起來對、聽起來順），卻可能完全偏離你真正要的（正確、接地、可查證）。**我做的檢索約束、faithfulness 閘門、answer contract，本質上都是『把偏好說得更清楚、並驗證它真的照做』的機制**——不是讓模型更會優化（它已經夠會了），而是縮小「我們叫它優化的」和「我們真正想要的」之間的落差。這一章給了我的工作一個精準的名字：**我在補 preference gap。**
- **有界最佳性＋隨時演算法＋後設推理＝不追『完美理性』、追『有限算力下的最好』——這是 harness／loop engineering 的理論根據。** Emma 的四大工程思維（Prompt→Context→Harness→Loop）其實就是這章「有界最佳性」的實踐版：**真實的 agent 從來不是在無限算力下求最優，而是在固定的 context 窗、固定的 token 預算、固定的時限下，把系統設計到表現最好**。隨時演算法＝「先給一個能用的答案，有時間再精修」；後設推理＝「判斷這步值不值得多想／多檢索」——這正是我設計 agent loop 時天天做的取捨：**可驗證但慢 vs 快但淺**，什麼時候該跑完整驗證、什麼時候一個便宜檢查就夠。這章告訴我：**這些取捨不是工程妥協，而就是『理性』在有限資源下的正確定義。**
- **「我們走對方向了嗎？」——這種全書自我批判的收尾，本身就是 X-driven 驗證紀律套到整個領域。** 一本教科書在最後一章不吹噓成就、反而認真問「我們的目標對嗎、方向對嗎」，這個姿態本身就是我最服膺的工作方式：**連 AI 這門學問都要對著現實定期回授、校正方向，而不是一路衝。** 這跟我拒絕「宣稱做好了就算數」、堅持每個關鍵結論都要有對著現實的閉環檢查，是同一種紀律的不同尺度。**一個領域、一個系統、一個答案——可信的前提都是『願意回頭問自己走對了沒』。**

> **一個我想接起來的橋：這張卡也是整個 AIMA 課程站的 bookend。** 從第 1 章「什麼是智能 agent」出發，一路造出搜尋、邏輯、機率、學習、感知、行動的本事，到這裡回望五大元件與架構——一條線閉合。而全站真正想傳達的，不是「AI 能做多少」，而是這章收尾那句的精神：**優化的能力已經很強了，真正的、也是最難的功課，是把『我們到底要什麼』說清楚、並且能驗證它有沒有照做。** 這正是我整個 trustworthy AI 研究線的起點與終點。

::: en
This is the book's closing chapter, and it lands right in the center of my research line. Three bridges. (1) **The 'preference gap' is the engineering restatement of Ch28's value-alignment problem — and closing it is the essence of my trustworthy-AI work.** The chapter turns 'alignment' from a philosophical word into a measurable engineering gap: among the five components, optimization (action selection, learning) is strong, but 'telling the agent what you want' is the most lagging. That's exactly the gap I face daily — an LLM can fluently 'optimize' what it thinks you want (looks right, sounds smooth) yet miss what you actually want (correct, grounded, verifiable). My retrieval constraints, faithfulness gates, and answer contracts are all mechanisms for 'specifying preferences more clearly and verifying the model really follows them' — not making the model optimize better (it's good enough at that), but shrinking the gap between 'what we told it to optimize' and 'what we truly want.' This chapter gives my work a precise name: I'm closing the preference gap. (2) **Bounded optimality + anytime algorithms + metareasoning = pursuing not 'perfect rationality' but 'the best under limited compute' — the theoretical grounding of harness/loop engineering.** Emma's four engineering mindsets (Prompt→Context→Harness→Loop) are the practical version of this chapter's bounded optimality: a real agent is never optimizing under infinite compute but designed to perform best under a fixed context window, token budget, and time limit. Anytime = 'give a usable answer first, refine if there's time'; metareasoning = 'judge whether this step is worth more thinking/retrieval' — exactly the trade-off I make designing agent loops: verifiable-but-slow vs fast-but-shallow, when to run full verification vs when a cheap check suffices. The chapter tells me these trade-offs aren't engineering compromises but the correct definition of 'rationality' under limited resources. (3) **'Are we going in the right direction?' — this self-critical closing is X-driven verification discipline applied to the whole field.** A textbook that, in its final chapter, doesn't boast but earnestly asks 'are our goals right, is the direction right' embodies the working style I hold to: even the discipline of AI must take periodic feedback from reality and correct course rather than charging ahead. Same discipline as my refusal to let 'claiming it's done' count, insisting every key conclusion have a closed loop against reality — just at a different scale. A field, a system, an answer — trustworthiness always starts with 'willing to look back and ask whether we got it right.' A bridge: this card is also the bookend of the whole AIMA course site — from Ch1's 'what is an intelligent agent' through search, logic, probability, learning, perception, and action, back here to the five components and architectures, the arc closes. What the site really wants to convey isn't 'how much AI can do' but the spirit of this chapter's closing line: the capacity to optimize is already strong; the real, hardest homework is specifying what we actually want — and being able to verify it's followed. That's the start and the end of my whole trustworthy-AI line.
:::

::: src
出處 Source：AIMA 3rd ed. §27（AI: The Present and Future）／4th ed. Ch28 與作者觀點整合。「偏好落差＝價值對齊的工程版、補縫＝trustworthy AI 本質」「有界最佳性＋anytime＋後設推理＝harness/loop engineering 的理論根據」「自我批判收尾＝X-driven 驗證套到整個領域」「全站 bookend」為作者原創論述，非 R&N 原文。Author's synthesis based on R&N §27 / 4th-ed Ch28; the preference-gap-as-alignment, bounded-optimality-as-harness-engineering, and self-critique-as-verification bridges are the author's original framing.
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

**jsurrea AIMA Visualizations — The Future of AI**（MIT，以 §29 標示，§29.1/§29.2 即 3rd §27.1/§27.2）用兩組互動模組，把「元件 → 架構」走一遍，並直指「偏好落差」：

| jsurrea § | 模組 | 核心互動 | 學習點 |
|---|---|---|---|
| 29.1 | **AI 的組成元件**（技術成熟度探索器） | 看五大元件各自的 TRL，發現「偏好設定」最落後（≈3） | 偏好落差：會優化≠會說要什麼 |
| 29.2 | **AI 的架構**（有界最佳性／架構選擇） | 玩有界最佳性探索器、看隨時演算法「品質 vs 時間」曲線、架構選擇指南 | 有限算力下的最佳表現；anytime／後設推理 |

模組收在 Turing 的名言：「**我們只能看到前方很短的距離，但看得出還有許多事待完成。**」——正好是全書（與全站）的收尾語。

::: en
The jsurrea Future-of-AI module (MIT, labeled §29; §29.1/§29.2 = 3rd §27.1/§27.2) walks components→architectures with two panels and points straight at the preference gap: **AI Components** (a Technology Readiness Explorer showing each of the five components' TRL, revealing that preference specification is the most lagging, ≈3 — the preference gap: being able to optimize ≠ being able to say what to optimize) and **AI Architectures** (a Bounded Optimality Explorer, an anytime-algorithm 'quality vs time' curve, and an architecture-selection guide — best performance under limited compute; anytime / metareasoning). It closes on Turing's line: 'We can see only a short distance ahead, but we can see that much remains to be done' — fitting for the book's (and the site's) closing.
:::

::: src
出處 Source：jsurrea, *AIMA Visualizations*, The Future of AI，開源 MIT，`github.com/jsurrea/aima-visualizations`（chapter-29-future-ai），作者觀點重述。章內容對應 AIMA 3rd ed. 第 27 章（4th ed. Ch28）。Turing 引文出自〈Computing Machinery and Intelligence〉。Open-source MIT; author's paraphrase.
:::

## 互動視覺化（內嵌） · Live Interactive

**動畫互動**——下面直接嵌入「AI 的現在與未來」互動頁，可當場操作（§27.1–27.2）；右上角「中」鈕可切換中英：

<figure class="lesson-hero" style="margin-top:14px">
<iframe src="/acrobuster-lessons/aima-viz/chapter-29/" title="AIMA AI 的現在與未來 互動視覺化 (jsurrea, MIT)" loading="lazy" style="width:100%;height:820px;border:3px solid #182046;border-radius:14px;background:#0A0A0F" allowfullscreen></iframe>
<figcaption>↑ 現場操作：用技術成熟度探索器看五大 agent 元件的 TRL、親眼發現「偏好設定」最落後；玩有界最佳性探索器與隨時演算法的「品質 vs 時間」曲線、看架構選擇指南。載不出就<a href="/acrobuster-lessons/aima-viz/chapter-29/" target="_blank" rel="noopener">另開新視窗</a>（<a href="/acrobuster-lessons/aima-viz/chapter-29-zh/" target="_blank" rel="noopener">中文版</a>）。此動畫由 <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a>（MIT）建置後內嵌於本站，中文介面為本站 runtime overlay、非本站作者原創演算法。<span class="en">Interact live: use the Technology Readiness Explorer to see the five agent components' TRL and discover that preference specification lags most; play with the Bounded Optimality Explorer and the anytime-algorithm 'quality vs time' curve, and the architecture-selection guide. If it doesn't load, <a href="/acrobuster-lessons/aima-viz/chapter-29/" target="_blank" rel="noopener">open in a new tab</a> (<a href="/acrobuster-lessons/aima-viz/chapter-29-zh/" target="_blank" rel="noopener">Chinese</a>). Built from <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a> (MIT), self-hosted; the Chinese UI is a runtime overlay. Not this author's original algorithm work.</span></figcaption>
</figure>

## 練習題與解答 · Exercises & Answers

**說明**：R&N **3rd-ed 第 27 章（AI: The Present and Future）本身沒有習題**（開源題庫 `Future Exercises/index.md` 明載「The book has no exercises for this chapter.」）。為守「用真實題、不自擬」原則，以下採 **4th-ed 第 28 章（The Future of AI）** 的真實習題（附官方作者解），並標示為 4th-ed 來源。

**練習（4th-ed 28.1，官方解）— 比較 AI 用到的各種零組件技術的價格，畫出過去二十年這些價格的變化圖。**

> 官方解：答案變化很快，取決於作業是哪個月出的。值得比較的零組件包括：**CPU、GPU、其他專用處理器、雲端運算服務、光學感測器（如數位相機）、主動式感測器（如光達 lidar、雷達 radar），以及致動器（如機械手臂、馬達、底盤）。**
> 教學點：這題看似只是「查價格畫圖」，但它正是 §27 開頭的實證基礎——**AI 近十年的躍進，有很大一塊不是演算法變聰明，而是「元件」（尤其算力與感測）的單位成本以數量級下降**。把這條曲線畫出來，你會直觀看到：為什麼同一套深度學習想法在 2005 年跑不動、2025 年卻無處不在。這也呼應本章「五大元件成熟度」的盤點——**感測與算力這兩塊的成本崩落，正是現在的 AI 得以落地的物質條件；而偏好設定的落後，恰恰不是錢和硬體能解的**。

> **5A10 註**：這張卡的「縱貫導覽」與「萌蝦家族」演練（掃地蝦的許願難題＝偏好落差的生活化演示）即是本章核心概念的原創演練，補上 3rd-ed 無習題的缺口。

::: en
Note: R&N 3rd-ed Ch27 (AI: The Present and Future) has no exercises (the open-source bank's `Future Exercises/index.md` states 'The book has no exercises for this chapter.'). To honor the 'use real exercises, don't self-author' rule, below is a real exercise from 4th-ed Ch28 (The Future of AI) with its official author solution, marked as 4th-ed. **Exercise (4th-ed 28.1, official) — compare the prices of the component technologies used in AI and chart how they've changed over the last twenty years.** Official answer: the answers change fast and depend on the month; components to compare include CPUs, GPUs, other specialized processors, cloud-computing services, light sensors (digital cameras), active sensors (lidar, radar), and actuators (robot arms, motors, chassis). Teaching note: this looks like 'look up prices and plot,' but it's the empirical basis of §27's opening — much of AI's recent leap isn't smarter algorithms but order-of-magnitude drops in the unit cost of components (especially compute and sensing). Plotting the curve shows intuitively why the same deep-learning ideas couldn't run in 2005 yet are everywhere in 2025 — echoing the chapter's 'five-component maturity' inventory: the cost collapse of sensing and compute is the material precondition for today's AI to deploy, while the lag in preference specification is precisely what money and hardware can't fix. 5A10 note: this card's Through-Line and the crayfish-family worked example (the robo-crayfish's wish problem = a everyday demonstration of the preference gap) are the original exercise of the chapter's core concept, filling the gap left by 3rd-ed having none.
:::

::: src
出處 Source：3rd-ed Ch27 題庫無習題（`Future Exercises/index.md`）；本卡採 aimacode/aima-exercises（MIT）`4e-28-The-Future-of-AI` ex_1 真實題＋官方作者解（`answers/authorsanswer.md`），已標示 4th-ed 來源。萌蝦家族「許願難題」演練為 5A10 原創。Questions © aima-exercises (MIT); 3rd-ed has none, so a real 4th-ed Ch28 exercise is used and labeled; the crayfish worked example is original.
:::

## 一句話帶走 · Takeaway

AI 的現在與未來（3rd Ch27 / 4th Ch28）是全書收尾，不教新演算法，而是回頭問三件事：**①五大 agent 元件（感測致動、狀態表示、動作選擇、學習、偏好設定）哪塊最落後？答案是「偏好設定」——我們很會造「會最佳化」的 agent，卻很不會告訴它「該最佳化什麼」（＝偏好落差）。②架構上要靠隨時演算法／後設推理／即時 AI，在有限算力下好好用力。③衡量標準要從不切實際的「完美理性」收斂到務實的「有界最佳性」（有限算力下表現最好的程式）。** 三條橋：**偏好落差＝價值對齊的工程版**（補這道縫＝trustworthy AI 的本質）、**有界最佳性＝harness/loop engineering 的理論根據**（可驗證但慢 vs 快但淺的取捨）、**自我批判的收尾＝X-driven 驗證套到整個領域**（連 AI 這門學問都要對現實回授、校正方向）。這張卡也為整個 AIMA 站收尾：優化的能力已強，最難的功課是「把要什麼說清楚、並能驗證它照做」。

::: en
The Present & Future of AI (3rd-ed Ch27 / 4th-ed Ch28) is the book's closing chapter — no new algorithm, just three questions looking back: (1) of the five agent components (sensors & actuators, state representation, action selection, learning, preference specification), which lags most? Preference specification — we're great at building agents that optimize and terrible at telling them what to optimize (the preference gap). (2) Architecturally, use anytime algorithms / metareasoning / real-time AI to spend limited compute well. (3) Shift the measuring stick from unrealistic 'perfect rationality' to pragmatic 'bounded optimality' (the best-performing program under limited compute). Three bridges: the preference gap = the engineering version of value alignment (closing it = the essence of trustworthy AI); bounded optimality = the theoretical grounding of harness/loop engineering (the verifiable-but-slow vs fast-but-shallow trade-off); and the self-critical closing = X-driven verification applied to the whole field (even the discipline of AI must take feedback from reality and correct course). This card also closes the whole AIMA site: the capacity to optimize is already strong; the hardest homework is specifying what we want — and being able to verify it's followed.
:::
