---
id: "130"
slug: aima-ch27-perception
tag: AI/AIMA
title: "AIMA Ch27：感知／電腦視覺——AI 怎麼把一堆像素「倒推」回世界的樣子。影像成形是從 3D 投影到 2D，感知是它的反問題：天生歧義、一張 2D 影像對應無限多 3D 場景，所以必須靠先驗與約束來消歧"
title_en: "AIMA Ch27: Perception / Computer Vision — How AI Inverts Pixels Back into the World. Image Formation Projects 3D→2D; Perception Is Its Inverse Problem: Inherently Ambiguous, One 2D Image Maps to Infinitely Many 3D Scenes, So It Must Disambiguate with Priors and Constraints"
title_short: AIMA Ch27 感知／電腦視覺
summary: 我的統整觀點：這是 3rd 第24章「感知」（4th 美版第25章「電腦視覺」；本站 badge 採 jsurrea／Global 的 27）。一句話抓住全章：**影像成形（image formation）是把三維世界投影成二維像素的「正向」物理過程；而感知是它的「反問題」——從像素倒推回世界**。反問題天生歧義：一張 2D 影像對應無限多種 3D 場景（一個橢圓可能是斜看的圓、也可能真是橢圓），所以感知**不可能只靠影像本身解出來，一定得外加先驗與約束**。全章順著「成形→特徵→辨識→三維」爬：①**影像成形**（針孔相機、透視投影、焦距、朗伯反射與著色、透視縮短）；②**簡單影像特徵**（邊緣＝亮度劇變，用高斯平滑＋Sobel 梯度＋非極大值抑制 NMS 抽出；紋理、光流）；③**影像分類與物體偵測**（從外觀辨識、CNN 學階層特徵、邊界框回歸＋NMS 定位多物體）；④**三維世界**（立體視覺用兩眼視差求深度、光流從時間求運動、都靠「找對應點」）；⑤**應用**（動作辨識、影像描述、醫學影像、自動駕駛）。三條我想接的橋：感知＝反問題＝「觀測不足以定解、必須靠先驗」正是貝氏推論與我做 RAG 時「檢索不足就別硬答」的同構；邊緣偵測的手工管線 vs CNN 學到的特徵，重演上一章「手工特徵 vs 表示學習」的辯論；而視覺一旦進醫療／自駕這種高風險場，分類器的**信心分數≠正確率、分布外會崩、對抗樣本能騙過它**——校準、穩健、可查證就不是加分項而是安全底線（正對我的醫學影像與 trustworthy 線）。
summary_en: "My unifying view: this is 3rd-ed Ch24 'Perception' (4th-ed US Ch25 'Computer Vision'; the site badge follows jsurrea/Global's 27). One line captures the chapter: image formation is the forward physical process projecting the 3D world onto 2D pixels; perception is its inverse problem — recovering the world from pixels. The inverse is inherently ambiguous: one 2D image corresponds to infinitely many 3D scenes (an ellipse could be a slanted circle or a real ellipse), so perception cannot be solved from the image alone — it must add priors and constraints. The chapter climbs formation→features→recognition→3D: (1) image formation (pinhole camera, perspective projection, focal length, Lambertian reflectance/shading, foreshortening); (2) simple image features (edges = sharp brightness change, extracted via Gaussian smoothing + Sobel gradients + non-maximum suppression; texture, optical flow); (3) image classification and object detection (appearance-based recognition, CNNs learning hierarchical features, bounding-box regression + NMS to locate multiple objects); (4) the 3D world (stereo vision recovering depth from disparity, optical flow recovering motion over time, both relying on finding corresponding points); (5) applications (action recognition, captioning, medical imaging, autonomous driving). Three bridges: perception = inverse problem = 'observations underdetermine the solution, so you must add priors,' isomorphic to Bayesian inference and to my RAG discipline of 'don't force an answer when retrieval is insufficient'; the hand-crafted edge-detection pipeline vs CNN-learned features replays the previous chapter's 'hand-crafted features vs representation learning' debate; and once vision enters high-stakes domains (medical, self-driving), a classifier's confidence ≠ accuracy, it breaks out-of-distribution, and adversarial examples fool it — so calibration, robustness, and verifiability aren't bonuses but a safety floor (right on my medical-imaging and trustworthy line)."
links: []
---
## 🦞 5A10 縱貫導覽 · 5A10's Through-Line

**🦞 嗨，我是 5A10。** 上一章（Ch25）讓模型學「表示」，這一章把同一套本事指向**像素**——而且提出一個深刻的問題：看懂一張圖，為什麼本質上是個「**倒推**」？看它在整條線的位置：

<figure class="lesson-hero" style="margin:8px 0 14px">
<svg viewBox="0 0 720 248" width="100%" role="img" aria-label="5A10 的 AIMA 縱貫導覽:前一章 Ch25 NLP 深度學習讓模型學表示。這一章 Ch27(3rd Ch24) 感知/電腦視覺把學表示指向像素,核心是感知=影像成形的反問題,天生歧義要靠先驗消歧,流程為成形→特徵→辨識→三維。右邊接往 Ch26 機器人學,感知餵給行動。5A10 在最左邊帶路。">
<rect x="0" y="0" width="720" height="248" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">5A10 的 AIMA 縱貫導覽：看懂一張圖＝解一個「反問題」</text>
<g font-family="Helvetica,Arial,sans-serif">
<image href="../assets/acro-5a10.png" x="16" y="96" width="70" height="78"/>
<text x="51" y="188" text-anchor="middle" fill="#9fd9b0" font-size="10" font-weight="700">5A10 帶路</text>
<line x1="96" y1="120" x2="704" y2="120" stroke="#2A335E" stroke-width="3"/>
<!-- left -->
<rect x="104" y="84" width="190" height="74" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="199" y="106" text-anchor="middle" fill="#F5F7FC" font-size="11.5" font-weight="700">Ch25 NLP 深度學習</text>
<text x="199" y="125" text-anchor="middle" fill="#8892b0" font-size="10">讓模型學「表示」</text>
<text x="199" y="141" text-anchor="middle" fill="#9fd9b0" font-size="10">詞→向量</text>
<!-- transition -->
<path d="M296,120 H324" fill="none" stroke="#F2C14E" stroke-width="2.5" marker-end="url(#tl27)"/>
<defs><marker id="tl27" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#F2C14E"/></marker></defs>
<text x="342" y="66" text-anchor="middle" fill="#F2C14E" font-size="10" font-weight="700">指向像素</text>
<!-- center -->
<rect x="328" y="78" width="212" height="86" rx="10" fill="#2a1030" stroke="#C792EA" stroke-width="2"/>
<text x="434" y="99" text-anchor="middle" fill="#C792EA" font-size="12" font-weight="700">Ch27 感知／電腦視覺【你在這】</text>
<text x="434" y="117" text-anchor="middle" fill="#e6cdf5" font-size="9.5">感知＝影像成形的「反問題」</text>
<text x="434" y="132" text-anchor="middle" fill="#dcb8f0" font-size="9.5">天生歧義，要靠先驗消歧</text>
<text x="434" y="150" text-anchor="middle" fill="#dcb8f0" font-size="9.5">成形→特徵→辨識→三維</text>
<!-- right -->
<path d="M542,120 H572" fill="none" stroke="#6b76a8" stroke-width="2.5" marker-end="url(#tr27)"/>
<defs><marker id="tr27" markerWidth="12" markerHeight="12" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#6b76a8"/></marker></defs>
<rect x="576" y="86" width="122" height="70" rx="10" fill="#101838" stroke="#6b76a8"/>
<text x="637" y="110" text-anchor="middle" fill="#c9d2f0" font-size="11" font-weight="700">Ch26 機器人學</text>
<text x="637" y="128" text-anchor="middle" fill="#8892b0" font-size="9.5">感知餵給行動</text>
<text x="637" y="144" text-anchor="middle" fill="#8892b0" font-size="9.5">往後延伸</text>
</g>
</svg>
<figcaption style="font-size:12px;color:#8892b0;margin-top:4px">影像成形是 3D→2D 的正向投影；感知是它的反問題——從像素倒推世界。反問題天生歧義，一張 2D 圖對應無限多 3D 場景，必須靠先驗與約束消歧。感知的輸出，正是下一章機器人行動的輸入。</figcaption>
</figure>
<figure class="lesson-hero">
<img src="../assets/130-aima-ch27-perception.png?v=1" alt="ACROBUSTER AI·AIMA Ch27 感知/電腦視覺(3rd Ch24) 圖卡。 影像成形是 3D→2D 正向投影;感知是它的反問題,天生歧義,一張 2D 圖對應無限多 3D 場景,靠先驗消歧。 影像成形：3D→2D 正向投影，針孔相機/透視縮短/朗伯著色 I=k·(n·s);先懂正向才能反推。 簡單特徵：邊緣=亮度劇變，高斯平滑+Sobel 梯度+NMS 細化;手工設計特徵的代表作。 分類與偵測：是什麼、在哪，CNN 學階層特徵(邊緣→物體)+邊界框+NMS=表示學習翻版。 三維世界：把深度找回來，立體視差求深度/光流求運動;都靠找對應點(最難一步)。 一句話：反問題=觀測不足以定解、必須靠先驗(=貝氏骨架=RAG 檢索不足別硬答);手工管線可檢驗 vs CNN 黑箱。 高風險視覺:信心≠正確、分布外會崩、對抗樣本能騙→校準與穩健是倫理底線。感知=具身 faithfulness 入口。" />
</figure>

本章對應 **R&N 3rd ed. 第 24 章 Perception**（4th ed. 美版第 25 章 Computer Vision；本站 viz 採 jsurrea 的 §27 編號，內容涵蓋 3rd §24 感知主幹並納入 4th 的 CNN／物體偵測）。

> **📐 編號三套對照**：本站 **Ch27**（jsurrea 目錄＝badge 號）｜**3rd-ed** 第 24 章｜**4th-ed 美版** 第 25 章（4th Global／jsurrea 作第 27 章）。本站號跟 jsurrea 目錄，不必等於正典號。

::: en
**Hi, I'm 5A10.** The previous chapter had models learn representations; this one points the same skill at pixels — and asks a deep question: why is understanding an image fundamentally an *inversion*? This is R&N 3rd-ed Ch24 (4th-ed US Ch25; site badge follows jsurrea/Global's 27); the on-site viz uses jsurrea's §27 labels, covering the 3rd §24 perception backbone plus 4th's CNN/object-detection content.
:::

::: src
來源：Russell & Norvig, *Artificial Intelligence: A Modern Approach*, 3rd ed., Ch 24「Perception」（4th ed. 美版 Ch 25 Computer Vision；Global／jsurrea 作 Ch27）。互動視覺化：jsurrea/aima-visualizations（MIT）chapter-27-computer-vision。練習題：aimacode/aima-exercises（MIT）`markdown/24-Perception`。本卡導覽觀點、縱貫線、SVG 圖與萌蝦家族演練為 5A10 原創；第三方素材僅作引據。
:::

## 是什麼 · What it is

抓住這一章只需要一個對比：**影像成形 vs 感知，是一對正／反問題。**

- **影像成形（正向）**：三維世界透過相機，被投影成二維像素——這是**確定的物理過程**（給你場景、相機、光源，像素唯一決定）。
- **感知（反向）**：拿到像素，倒推「世界原本長怎樣」——這是**天生歧義**的反問題。**一張 2D 影像對應無限多種 3D 場景**：畫面上一個橢圓，可能是正對你的橢圓盤、也可能是斜看的圓盤。

**關鍵結論：感知不可能只靠影像本身解出來，一定要外加先驗與約束**（世界通常由剛體組成、光源通常在上方、表面通常連續……）。這跟貝氏推論同一個骨架：**觀測不足以定解，用先驗把解拉回合理範圍**。全章順著「成形 → 特徵 → 辨識 → 三維」把這件事做出來：

| § | 階段 | 核心內容 |
|---|---|---|
| **§24.2 影像成形** | 正向物理 | 針孔相機、透視投影、焦距、朗伯反射與著色、透視縮短 |
| **§24.3 簡單影像特徵** | 從像素抽結構 | 邊緣（高斯平滑＋Sobel 梯度＋NMS）、紋理、光流 |
| **§24.4–24.5 分類與偵測** | 辨識「是什麼、在哪」 | 外觀辨識、CNN 學階層特徵、邊界框回歸＋NMS |
| **§24.6 三維世界** | 還原深度與運動 | 立體視差求深度、光流求運動，都靠「找對應點」 |
| **§24.7 應用** | 高風險落地 | 動作辨識、影像描述、醫學影像、自動駕駛 |

**§24.2 影像成形——先懂正向，才懂怎麼反推。** 針孔相機把場景點沿直線投到像平面，**透視投影**讓遠的東西變小（透視縮短）；**朗伯表面**的亮度 `I = k·(n·s)`（法向量 · 光源方向）——這條式子正是 ex_3 的全部。

**§24.3 簡單影像特徵——邊緣是視覺的第一塊積木。** 邊緣＝亮度劇變處。經典管線：**高斯平滑**去雜訊 → **Sobel 梯度**找亮度變化 → **非極大值抑制（NMS）**把粗邊細化成一像素寬。這是「手工設計特徵」的代表作。

**§24.4–24.5 分類與偵測——從「是什麼」到「在哪、幾個」。** 影像分類給整張圖一個標籤；物體偵測要**定位多個物體**：產生一堆候選框、各給信心分數、再用 **NMS** 把重疊的、分數低的框濾掉。4th 版用 **CNN** 學階層特徵（邊緣→紋理→部件→物體）取代手工特徵——**這正是上一章「表示學習」在視覺的翻版**。

**§24.6 三維世界——把深度找回來。** 單張 2D 圖丟了深度；**立體視覺**用左右兩眼的**視差**（同一點在兩張圖的位移）反推距離，**光流**用時間上相鄰兩幀的位移求運動。兩者都卡在同一個難點：**找對應點**（ex_6 說這是立體流程「最難」的一步，不是最簡單）。

<figure style="margin:14px 0">
<svg viewBox="0 0 720 340" width="100%" role="img" aria-label="感知的正反問題與四階段。上方:影像成形是正向 3D→2D 確定投影;感知是反向 2D→3D 天生歧義,一個橢圓可能是斜圓也可能真橢圓,要靠先驗消歧。下方四階段:影像成形(針孔/透視/朗伯)、簡單特徵(邊緣=高斯平滑+Sobel+NMS)、分類與偵測(CNN 學特徵+邊界框+NMS)、三維世界(立體視差/光流,靠找對應點)。">
<rect x="0" y="0" width="720" height="340" rx="14" fill="#0F1535"/>
<text x="360" y="24" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">感知＝影像成形的反問題（天生歧義，靠先驗消歧）</text>
<g font-family="Helvetica,Arial,sans-serif">
<!-- forward/inverse band -->
<rect x="20" y="36" width="335" height="66" rx="10" fill="#13351f" stroke="#34C759" stroke-width="1.5"/>
<text x="187" y="56" text-anchor="middle" fill="#34C759" font-size="11" font-weight="700">影像成形（正向，確定）</text>
<text x="187" y="74" text-anchor="middle" fill="#cfe8d6" font-size="9">3D 世界 ──投影──▶ 2D 像素</text>
<text x="187" y="91" text-anchor="middle" fill="#9fd9b0" font-size="9">給場景＋相機＋光源，像素唯一決定</text>
<rect x="365" y="36" width="335" height="66" rx="10" fill="#2a0f12" stroke="#E74238" stroke-width="1.5"/>
<text x="532" y="56" text-anchor="middle" fill="#ef6b63" font-size="11" font-weight="700">感知（反向，歧義）</text>
<text x="532" y="74" text-anchor="middle" fill="#f3c0bd" font-size="9">2D 像素 ◀──倒推── 無限多 3D 場景</text>
<text x="532" y="91" text-anchor="middle" fill="#f3c0bd" font-size="9">橢圓＝斜看的圓？真的橢圓？→ 靠先驗消歧</text>
<!-- four stages -->
<rect x="20" y="120" width="165" height="96" rx="10" fill="#101c3a" stroke="#4FC3F7" stroke-width="1.5"/>
<text x="102" y="140" text-anchor="middle" fill="#4FC3F7" font-size="10.5" font-weight="700">§24.2 影像成形</text>
<text x="102" y="159" text-anchor="middle" fill="#cfe0f5" font-size="8.5">針孔相機</text>
<text x="102" y="174" text-anchor="middle" fill="#cfe0f5" font-size="8.5">透視投影＋縮短</text>
<text x="102" y="189" text-anchor="middle" fill="#cfe0f5" font-size="8.5">朗伯著色</text>
<text x="102" y="204" text-anchor="middle" fill="#9fd9b0" font-size="8.5">I = k·(n·s)</text>
<rect x="195" y="120" width="165" height="96" rx="10" fill="#2a1f08" stroke="#F59E0B" stroke-width="1.5"/>
<text x="277" y="140" text-anchor="middle" fill="#F59E0B" font-size="10.5" font-weight="700">§24.3 簡單特徵</text>
<text x="277" y="159" text-anchor="middle" fill="#f0d9a8" font-size="8.5">邊緣＝亮度劇變</text>
<text x="277" y="174" text-anchor="middle" fill="#f0d9a8" font-size="8.5">高斯平滑＋Sobel</text>
<text x="277" y="189" text-anchor="middle" fill="#f0d9a8" font-size="8.5">NMS 細化成一像素</text>
<text x="277" y="204" text-anchor="middle" fill="#8892b0" font-size="8.5">手工設計特徵</text>
<rect x="370" y="120" width="165" height="96" rx="10" fill="#1a2340" stroke="#8B9Dff" stroke-width="1.5"/>
<text x="452" y="140" text-anchor="middle" fill="#9db0ff" font-size="10.5" font-weight="700">§24.4–5 分類偵測</text>
<text x="452" y="159" text-anchor="middle" fill="#cfd6f5" font-size="8.5">CNN 學階層特徵</text>
<text x="452" y="174" text-anchor="middle" fill="#cfd6f5" font-size="8.5">邊緣→部件→物體</text>
<text x="452" y="189" text-anchor="middle" fill="#cfd6f5" font-size="8.5">邊界框回歸＋NMS</text>
<text x="452" y="204" text-anchor="middle" fill="#9fd9b0" font-size="8.5">＝表示學習翻版</text>
<rect x="545" y="120" width="155" height="96" rx="10" fill="#2a1030" stroke="#C792EA" stroke-width="1.5"/>
<text x="622" y="140" text-anchor="middle" fill="#C792EA" font-size="10.5" font-weight="700">§24.6 三維世界</text>
<text x="622" y="159" text-anchor="middle" fill="#e6cdf5" font-size="8.5">立體視差求深度</text>
<text x="622" y="174" text-anchor="middle" fill="#e6cdf5" font-size="8.5">光流求運動</text>
<text x="622" y="189" text-anchor="middle" fill="#e6cdf5" font-size="8.5">都靠找對應點</text>
<text x="622" y="204" text-anchor="middle" fill="#e39a95" font-size="8.5">對應點＝最難一步</text>
<!-- bottom -->
<rect x="20" y="232" width="680" height="90" rx="10" fill="#0c1430" stroke="#2A335E"/>
<text x="360" y="254" text-anchor="middle" fill="#F5F7FC" font-size="11" font-weight="700">同一條主線：觀測（像素）不足以定解 → 必須加先驗與約束</text>
<text x="360" y="276" text-anchor="middle" fill="#cfe8d6" font-size="9.5">剛體假設、光源在上、表面連續、物體有典型大小……把無限多解拉回合理範圍</text>
<text x="360" y="296" text-anchor="middle" fill="#dcb8f0" font-size="9.5">這正是貝氏推論的骨架——也是我做 RAG 時「檢索不足就別硬答」的同構</text>
<text x="360" y="314" text-anchor="middle" fill="#9fd9b0" font-size="9.5">高風險落地（醫療／自駕）：信心≠正確、分布外會崩、對抗樣本能騙 → 校準與穩健是底線</text>
</g>
</svg>
<figcaption style="font-size:12px;color:#8892b0;margin-top:4px">上排：影像成形（正向確定）vs 感知（反向歧義）。下排四階段：成形→特徵→分類偵測→三維。貫穿全章的一句：觀測不足以定解，用先驗消歧——這是貝氏骨架，也是高風險視覺為何需要校準與穩健。</figcaption>
</figure>

### 🦞 萌蝦家族養殖場：幫掃地蝦裝眼睛

上一張卡的掃地蝦靠噪很大的測距在走；萌蝦家族想給牠裝**一對攝影機眼睛**，讓牠「看懂」養殖場。整條感知管線就派上用場：

- **影像成形（先懂正向）**：鏡頭把三維的缸、水草、餵食器投成二維像素；遠的餵食器在畫面上比較小（**透視縮短**）——所以「畫面上小」不代表「真的小」，可能只是遠。
- **邊緣偵測（抽特徵）**：先**高斯平滑**掉水面反光雜訊，再用 **Sobel** 找亮度劇變描出缸壁與水草的輪廓，**NMS** 把粗邊細成一像素寬。
- **物體偵測（是什麼、在哪）**：CNN 掃出一堆候選框「這可能是餵食器」，各帶信心分數；**NMS** 把同一個餵食器上重疊的框只留分數最高那個。
- **三維（深度）**：**左右兩顆鏡頭**看同一個餵食器，算**視差**反推它有多遠——但前提是要先在兩張圖裡**找到同一個對應點**（這步最難，水面反光會製造假對應）。
- **🔴 反問題的陷阱**：掃地蝦看到一個橢圓亮塊，到底是「斜看的圓形餵食孔」還是「真的橢圓洞」？**光靠這張圖永遠分不出**——牠得靠先驗（「養殖場的餵食孔都是圓的」）才能消歧。這就是感知的本質：**影像不夠，先驗來湊。**

> **🦞 一次看懂**：影像成形是 3D→2D 的正向投影；**感知是它的反問題，天生歧義——一張圖對應無限多場景**。所以看懂世界不可能只看像素，**一定要外加先驗與約束**（剛體、光源在上、物體有典型大小）。管線順著「成形→邊緣特徵→分類偵測→三維」走，但骨架永遠是同一句：**觀測不足以定解，用先驗把解拉回合理範圍。**

## 為什麼重要 · Why it matters

感知是 AI 的「輸入端」——世界怎麼進到系統裡。對我做 trustworthy／醫學影像來說，這章有三條特別想接起來的橋：

- **感知＝反問題＝「觀測不足以定解、必須靠先驗」，這跟貝氏推論、也跟我做 RAG 的紀律同構。** 一張 2D 影像對應無限多 3D 場景，所以視覺系統只能靠先驗（剛體、光源在上、物體連續）把解拉回合理範圍——這就是貝氏「用先驗乘上似然」的幾何版。**而我做檢索增強生成時最在意的一條，正是這個骨架的語言版：當檢索到的證據不足以唯一決定答案時，正確的動作是『標示不確定、別硬解』，而不是用模型內部的先驗（參數記憶）去腦補一個看似合理的答案。** 感知教會我們：**先驗是消歧的必要工具，但你必須知道哪部分是觀測、哪部分是先驗腦補的**——把兩者混為一談，就是幻覺。
- **手工邊緣管線 vs CNN 學到的特徵，重演上一章「手工特徵 vs 表示學習」的辯論——而且給了同一個答案。** §24.3 的 Canny 式管線（高斯＋Sobel＋NMS）是人類精心設計的特徵；4th 版用 CNN **自己學**出從邊緣到物體的階層特徵。跟 NLP 一模一樣：**學出來的表示打敗了手工特徵**。但我想補的是反面——**手工管線雖然輸在效能，卻贏在可檢驗**：每一步（平滑、梯度、抑制）都看得懂、可單獨驗證；CNN 特徵強但是黑箱。這正是我做可信系統的張力：**效能與可查證常常反向**，而在高風險場域，有時寧可要一個「稍弱但每步可驗證」的管線。
- **視覺一旦進醫療／自駕，分類器的信心分數≠正確率、分布外會崩、對抗樣本能騙過它——校準與穩健是安全底線，不是加分項。** 這是我最在意的落點。一個在乾淨資料集上 99% 準的影像分類器，換到另一家醫院的機器（分布外）可能大跌，而且它往往**對錯誤的預測也給出很高的信心**（過度自信、未校準）；更糟的是，加一層肉眼看不出的擾動（對抗樣本）就能讓它自信地分錯。所以在醫學影像這種地方，**可信度不是「準不準」一個數字**，而是「**它知不知道自己什麼時候會錯、能不能被現實糾正、在分布外會不會安全地拒答**」。這把我在〈Ch25〉講的三道裂縫（吸偏誤、注意力非解釋、流暢非接地）落到了最硬的地方：**當 AI 的輸出會影響人的身體，校準與穩健就是倫理。**

> **一個我想接起來的橋：感知是「具身化 faithfulness」的另一半。** 我在機器人（Ch26）那張卡講過，可信度要從資訊層推到物理層；感知正是那條路的**入口**——行動的可信，首先取決於**感知的可信**。一個會把斜看的圓誤認成橢圓、對分布外過度自信的視覺前端，會讓後面再完美的規劃與控制全部建在流沙上。所以我關心的「可查證、可校準、錯了能被現實糾正」，在感知這一端就必須先成立。

::: en
Perception is AI's input side — how the world enters the system. For my trustworthy / medical-imaging line, three bridges stand out. (1) **Perception = inverse problem = 'observations underdetermine the solution, so you must add priors,' isomorphic to Bayesian inference and to my RAG discipline.** One 2D image maps to infinitely many 3D scenes, so a vision system can only pull the solution back to plausibility with priors (rigid bodies, light-from-above, surface continuity) — the geometric version of Bayes multiplying prior by likelihood. The thing I care most about in retrieval-augmented generation is the linguistic version of this skeleton: when retrieved evidence doesn't uniquely determine the answer, the right move is to flag uncertainty, not to hallucinate a plausible answer from the model's internal prior (parametric memory). Perception teaches: priors are necessary for disambiguation, but you must know which part is observation and which is prior guessing — conflating them is hallucination. (2) **Hand-crafted edge pipeline vs CNN-learned features replays the previous chapter's 'hand-crafted vs representation learning' debate — with the same answer.** §24.3's Canny-style pipeline (Gaussian + Sobel + NMS) is carefully designed by humans; the 4th-ed uses a CNN to learn the edge→object hierarchy itself. Just like NLP: learned representations beat hand-crafted features. But the flip side I want to add: the hand-crafted pipeline loses on performance but wins on verifiability — every step (smoothing, gradient, suppression) is interpretable and independently checkable, while CNN features are powerful but a black box. That's the tension in trustworthy systems: performance and verifiability often trade off, and in high-stakes domains you may prefer a slightly weaker but step-by-step verifiable pipeline. (3) **Once vision enters medical/self-driving, a classifier's confidence ≠ accuracy, it breaks out-of-distribution, and adversarial examples fool it — calibration and robustness are a safety floor, not a bonus.** A classifier 99% accurate on a clean dataset can crash on another hospital's scanner (out-of-distribution), and it often gives high confidence to wrong predictions (overconfident, uncalibrated); worse, an imperceptible perturbation (adversarial example) makes it confidently misclassify. So in medical imaging, trustworthiness isn't a single accuracy number but 'does it know when it will be wrong, can it be corrected by reality, does it safely abstain out-of-distribution.' This lands Ch25's three cracks (absorbing bias, attention-isn't-explanation, fluency-isn't-grounding) in the hardest place: when AI's output affects a human body, calibration and robustness are ethics. A bridge: perception is the other half of 'embodied faithfulness' — as I argued in the robotics card, trustworthiness must move from the information layer into the physical layer, and perception is the entrance; trustworthy action depends first on trustworthy perception. A vision front-end that mistakes a slanted circle for an ellipse and is overconfident out-of-distribution builds even perfect downstream planning on quicksand.
:::

::: src
出處 Source：AIMA 3rd ed. §24（Perception）與作者觀點整合。「感知＝反問題＝觀測不足以定解、必須靠先驗」「手工管線可檢驗 vs CNN 黑箱＝效能與可查證反向」「高風險視覺：信心≠正確、分布外崩、對抗樣本＝校準穩健是倫理底線」「感知＝具身化 faithfulness 的入口」為作者原創論述，非 R&N 原文。Author's synthesis based on R&N §24; the inverse-problem-as-Bayesian-prior, verifiability-vs-performance, and calibration-as-ethics bridges are the author's original framing.
:::

## 互動視覺化導覽 · Interactive Visualisation Guide

**jsurrea AIMA Visualizations — Computer Vision**（MIT，以 §27 標示，內容即 3rd §24 感知主幹＋4th 的 CNN／偵測）用七個互動模組，正好把「成形 → 特徵 → 分類偵測 → 三維 → 應用」走一遍：

| jsurrea § | 模組 | 核心互動 | 學習點 |
|---|---|---|---|
| 27.1 | **電腦視覺總覽** | 看 §27.1–27.7 全景導覽 | 感知的整體地圖 |
| 27.2 | **透視投影＋朗伯著色** | 旋轉立方體看透視縮短、調焦距與光源角度 | 影像成形的物理 |
| 27.3 | **Canny 式邊緣偵測管線** | 在 16×16 合成邊緣圖上調 σ 與門檻、走 5 個管線階段 | 高斯＋Sobel＋NMS |
| 27.4 | **CNN 特徵圖視覺化** | 看 CNN 濾波器產生的特徵圖凸顯邊緣與角點 | 學出來的階層特徵 |
| 27.5 | **非極大值抑制（NMS）** | 8 個候選框：全部→依分數排序→NMS 過濾；調 IoU 門檻 | 物體偵測的定位 |
| 27.6 | **立體視覺＋光流** | 看視差求深度、區塊匹配光流（SSD）求運動 | 三維；找對應點 |
| 27.7 | **應用展示** | 六張卡：動作辨識、描述、醫學影像、自駕… | 高風險落地 |

::: en
The jsurrea Computer Vision module (MIT, labeled §27, content = 3rd §24 perception backbone + 4th CNN/detection) walks formation→features→classification/detection→3D→applications with seven panels: **CV Overview** (the §27.1–27.7 map), **Perspective Projection & Lambert Shading** (rotate a cube for foreshortening, tune focal length and light angle — the physics of image formation), **Canny-Style Edge Detection Pipeline** (tune σ and threshold on a 16×16 synthetic edge image, step the 5 stages — Gaussian + Sobel + NMS), **CNN Feature Map Visualization** (filters producing feature maps that highlight edges and corners — learned hierarchical features), **Non-Maximum Suppression** (8 candidate boxes: all → sorted by score → after NMS, tune the IoU threshold — object localization), **Stereo Vision & Optical Flow** (disparity for depth, block-matching optical flow (SSD) for motion — 3D, finding corresponding points), and **Applications Gallery** (six cards: action recognition, captioning, medical imaging, autonomous driving — high-stakes deployment).
:::

::: src
出處 Source：jsurrea, *AIMA Visualizations*, Computer Vision，開源 MIT，`github.com/jsurrea/aima-visualizations`（chapter-27-computer-vision），作者觀點重述。章內容對應 AIMA 3rd ed. 第 24 章 Perception（4th ed. 美版 Ch25；Global／jsurrea Ch27）。Open-source MIT; author's paraphrase.
:::

## 互動視覺化（內嵌） · Live Interactive

**動畫互動**——下面直接嵌入感知／電腦視覺互動頁，可當場操作（§24.1–24.7）；右上角「中」鈕可切換中英：

<figure class="lesson-hero" style="margin-top:14px">
<iframe src="/acrobuster-lessons/aima-viz/chapter-27/" title="AIMA 感知／電腦視覺 互動視覺化 (jsurrea, MIT)" loading="lazy" style="width:100%;height:820px;border:3px solid #182046;border-radius:14px;background:#0A0A0F" allowfullscreen></iframe>
<figcaption>↑ 現場操作：旋轉立方體看透視縮短與朗伯著色、在合成邊緣圖上調 σ／門檻走完 Canny 管線、看 CNN 特徵圖凸顯邊角、看 NMS 怎麼從 8 個候選框過濾出物體、看立體視差與光流求深度與運動。載不出就<a href="/acrobuster-lessons/aima-viz/chapter-27/" target="_blank" rel="noopener">另開新視窗</a>（<a href="/acrobuster-lessons/aima-viz/chapter-27-zh/" target="_blank" rel="noopener">中文版</a>）。此動畫由 <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a>（MIT）建置後內嵌於本站，中文介面為本站 runtime overlay、非本站作者原創演算法。<span class="en">Interact live: rotate a cube for foreshortening and Lambert shading, tune σ/threshold through the Canny pipeline on a synthetic edge image, see CNN feature maps highlight edges and corners, watch NMS filter 8 candidate boxes into objects, and recover depth and motion with stereo disparity and optical flow. If it doesn't load, <a href="/acrobuster-lessons/aima-viz/chapter-27/" target="_blank" rel="noopener">open in a new tab</a> (<a href="/acrobuster-lessons/aima-viz/chapter-27-zh/" target="_blank" rel="noopener">Chinese</a>). Built from <a href="https://github.com/jsurrea/aima-visualizations" target="_blank" rel="noopener">jsurrea/aima-visualizations</a> (MIT), self-hosted; the Chinese UI is a runtime overlay. Not this author's original algorithm work.</span></figcaption>
</figure>

## 練習題與解答 · Exercises & Answers

題目取自開源題庫 **aimacode/aima-exercises（MIT）** Ch24；以下三題**皆有作者官方解答（authorsanswer）**，解法依官方版本重述。

**練習 24.1（官方解）— 濃密樹蔭下的地面有許多光斑，為什麼它們看起來都是圓的？（葉隙根本不是圓的）**

> 官方解：**葉子之間的小縫隙其實各自是一台「針孔相機」。** 所以你看到的圓形光斑，其實是**圓形太陽本身的影像**。驗證法：下次日偏食時再看——隨著食甚推進，這些光斑會各自被咬掉一個新月形的缺口。（不管有沒有日食，把白紙放到樹蔭下比看粗糙地面更容易觀察到。）
> 教學點：這題是 **§24.2 影像成形最優雅的日常實證**——它直接示範「針孔相機」不是抽象模型，而是**只要有個小孔就會自動成像**的物理現象。光斑的形狀由**光源（太陽）的形狀**決定，不由孔的形狀決定。這也悄悄點出感知的反問題性格：**你看到的影像形狀，承載的是光源與成像幾何的資訊，不是孔的資訊**——要正確解讀，就得知道成像過程。

**練習 24.3（官方解）— 一個沿 y 軸的無限長朗伯圓柱，相機沿 +z 軸看，點光源在無限遠的 +x 軸。影像裡會看到什麼？畫等亮度輪廓線，它們等距嗎？**

> 官方解：朗伯表面的影像亮度 `I(x,y) = k·n(x,y)·s`。這裡光源方向 `s` 沿 x 軸。取圓柱的水平橫截面（x–z 平面）來看就夠了：**右半圓柱**上每點亮度 `I = k·cosθ`，**左半在陰影裡**（照不到）。因為 `x = r·cosθ`，可改寫成 `I(x) = kx/r`——這揭示了**被照亮部分的等亮度輪廓線必定等距**。從 z 軸看過去，就是一條條等距的垂直亮帶。
> 教學點：這題把 **§24.2 的朗伯著色模型**算到底——亮度只跟「表面法向量和光源方向的夾角餘弦」有關，跟你從哪看無關（朗伯＝漫反射，各方向看都一樣亮）。`I(x)=kx/r` 的線性關係是漂亮的結論：**亮度隨 x 線性變化 → 等亮度線等距**。這是「先懂正向成形，才能反推」的最佳示範：知道了光怎麼打在表面上，才看得懂影像裡的明暗梯度代表什麼。

**練習 24.6（官方解，是非題）— 關於立體、紋理、投影的四個敘述何者為真？**

> 官方解：
> **(a) 「在立體影像中找對應點是立體測深流程最簡單的一步」→ 假。** 這其實**相當難**，尤其當某些點只有一隻眼睛看得到、另一隻被遮擋時。
> **(b) 「從紋理求形狀可以靠把光條網格投到場景上做到」→ 真。** 網格製造出一種表面紋理，它的扭曲能給出表面朝向的好線索（這就是結構光）。
> **(c) 「場景中等長的線，投影到影像上一定等長」→ 假。** 透視縮短與透視效應，讓不同距離或朝向的等長線段投出不同長度。
> **(d) 「影像中的直線一定對應場景中的直線」→ 假。** 一個圓盤從邊緣方向看，影像裡會是一條直線。
> 教學點：這四小題把感知的核心陷阱一次掃過——**(a)** 點破「找對應點是三維視覺最難、不是最易」（呼應 §24.6）；**(c)(d)** 直接示範**反問題的歧義**：影像裡的長度、直線，都**不能天真地當成場景的長度、直線**（等長會投成不等長、圓盤會投成直線）。這正是我〈為什麼重要〉第一條橋的教科書註腳：**影像是世界經過有損投影的結果，要正確解讀必須懂成形、加先驗。**

::: en
Questions from the open-source **aimacode/aima-exercises (MIT)** Ch24; all three below **have official author solutions (authorsanswer)** and are restated. **24.1 (official) — why are the light spots under a leafy tree circular?** The small gaps between leaves act as pinhole cameras, so the circular spots are images of the circular sun (test during a solar eclipse: the spots get a crescent bite). Teaching note: the most elegant everyday proof of §24.2 image formation — a pinhole auto-forms an image; the spot's shape is set by the source (sun), not the hole, which quietly shows perception's inverse character: the image carries information about the source and imaging geometry, not the hole. **24.3 (official) — infinite Lambertian cylinder along y, camera along +z, point source at infinity on +x:** Lambertian brightness I = k·n·s; the lit right half has I = k·cosθ, the left half is in shadow; since x = r·cosθ, I(x) = kx/r — so the iso-brightness contours in the lit part are evenly spaced (evenly-spaced vertical bands from the z-axis). Teaching note: brightness depends only on the cosine of the angle between surface normal and light direction, not the viewpoint (Lambertian = diffuse); the linear I(x)=kx/r gives evenly-spaced iso-brightness lines — the best demo of 'understand the forward formation first.' **24.6 (official, true/false):** (a) False — finding correspondences is hard, especially under occlusion; (b) True — a projected grid creates texture whose distortion reveals surface orientation (structured light); (c) False — foreshortening/perspective make equal scene lengths project to different image lengths; (d) False — a disk viewed edge-on appears as a straight line. Teaching note: (a) corrects 'correspondence is the easiest step' (it's the hardest, §24.6); (c)(d) directly demonstrate the inverse problem's ambiguity — image lengths and lines can't be naively read as scene lengths and lines — the textbook footnote to my first bridge: the image is a lossy projection of the world; read it correctly only by understanding formation and adding priors.
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）Ch24（Perception）ex_1 / ex_3 / ex_6；三題均附官方作者解（`answers/authorsanswer.md`），本卡依官方解重述並加教學註解。Questions © aima-exercises (MIT); all three have official authorsanswer, restated with teaching notes.
:::

## 一句話帶走 · Takeaway

感知／電腦視覺（3rd Ch24 / 4th 美版 Ch25；本站 badge Ch27）的核心只有一個對比：**影像成形是 3D→2D 的正向確定投影；感知是它的反問題，天生歧義——一張 2D 影像對應無限多 3D 場景，所以不可能只靠像素解出來，一定要外加先驗與約束**（剛體、光源在上、物體有典型大小）。管線順「成形（針孔／透視／朗伯著色）→ 簡單特徵（邊緣＝高斯平滑＋Sobel＋NMS）→ 分類與偵測（CNN 學階層特徵＋邊界框＋NMS）→ 三維（立體視差／光流，靠找對應點）→ 應用」走。三條橋：**反問題＝觀測不足以定解、必須靠先驗**（＝貝氏骨架＝RAG 的「檢索不足別硬答」）、**手工管線可檢驗 vs CNN 黑箱**（效能與可查證常反向）、**高風險視覺裡信心≠正確、分布外會崩、對抗樣本能騙**（校準與穩健是倫理底線）。感知是「具身化 faithfulness」的入口——行動的可信，首先取決於感知的可信。

::: en
Perception / Computer Vision (3rd-ed Ch24 / 4th-ed US Ch25; site badge Ch27) reduces to one contrast: image formation is the forward, deterministic 3D→2D projection; perception is its inverse problem, inherently ambiguous — one 2D image maps to infinitely many 3D scenes, so it can't be solved from pixels alone and must add priors and constraints (rigid bodies, light-from-above, typical object sizes). The pipeline runs formation (pinhole/perspective/Lambert shading) → simple features (edges = Gaussian smoothing + Sobel + NMS) → classification and detection (CNN hierarchical features + bounding boxes + NMS) → 3D (stereo disparity / optical flow, via corresponding points) → applications. Three bridges: the inverse problem = observations underdetermine the solution, so you must add priors (= the Bayesian skeleton = RAG's 'don't force an answer when retrieval is insufficient'); hand-crafted pipeline is verifiable vs CNN black box (performance and verifiability often trade off); and in high-stakes vision, confidence ≠ accuracy, it breaks out-of-distribution, adversarial examples fool it (calibration and robustness are an ethical floor). Perception is the entrance to 'embodied faithfulness' — trustworthy action depends first on trustworthy perception.
:::
