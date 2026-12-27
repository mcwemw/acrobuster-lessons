// AIMA Ch21 (站編號) — Learning Probabilistic Models / 學習機率模型 · 中文介面對照表
// runtime overlay，供 ../i18n.js 使用（<15 字 exact、≥15 字 substring）。
// 僅翻 UI 字串，不動 KaTeX / 數學符號（θ/α/β/a/b）/ 公式。原始互動為 jsurrea/aima-visualizations (MIT)。
window.AIMA_I18N = {
  // 章 / 導覽
  "Learning Probabilistic Models": "學習機率模型",
  "Prob. Models": "機率模型",
  "Back to all chapters": "回所有章節",
  "Back to All Chapters": "回所有章節",
  "Interactive visualizations for Bayesian learning, MLE, Beta conjugate prior, and the EM algorithm for Mixture of Gaussians — covering §21.1–21.3 with step-by-step playback.": "貝氏學習、最大似然估計（MLE）、Beta 共軛先驗，以及高斯混合的 EM 演算法之互動視覺化——涵蓋 §21.1–21.3，可逐步播放。",

  // 四大段落標題
  "Statistical Learning": "統計學習",
  "Bayesian Learning": "貝氏學習",
  "Bayesian learning": "貝氏學習",
  "Learning with Complete Data": "用完整資料學習",
  "Maximum Likelihood Estimation": "最大似然估計（MLE）",
  "Bayesian Parameter Learning": "貝氏參數學習",
  "Beta conjugate prior": "Beta 共軛先驗",
  "Beta distribution": "Beta 分布",
  "conjugate prior": "共軛先驗",
  "Learning with Hidden Variables: The EM Algorithm": "用隱藏變數學習：EM 演算法",
  "EM algorithm": "EM 演算法",
  "EM Algorithm": "EM 演算法",

  // 貝氏學習 / 糖果
  "Discrete (Candy)": "離散（糖果）",
  "Gaussian (Continuous)": "高斯（連續）",
  "MAP hypothesis": "MAP 假設",
  "Posterior mean": "後驗平均",
  "Posterior mean evolution": "後驗平均演化",
  "Prior distribution (no observations yet)": "先驗分布（尚無觀測）",
  "Prediction history chart": "預測歷史圖",
  "Observation Sequence (click to flip)": "觀測序列（點擊翻面）",
  "Observations (click to jump to step)": "觀測（點擊跳到該步）",
  "Observations so far (N)": "目前的觀測（N）",
  "Latest observation": "最新觀測",
  "N (observations)": "N（觀測數）",
  "Step (observations)": "步（觀測）",

  // MLE
  "MLE theta over time": "MLE θ 隨時間變化",
  "True Value": "真值",
  "Parameter": "參數",
  "distribution": "分布",
  "mean": "平均",

  // Beta 共軛先驗 / 虛擬計數
  "Total virtual count a+b": "虛擬計數總和 a+b",
  "virtual counts": "虛擬計數",
  "a (cherry count + prior)": "a（櫻桃計數＋先驗）",
  "b (lime count + prior)": "b（萊姆計數＋先驗）",
  "a₀ (virtual cherry count): ": "a₀（虛擬櫻桃計數）：",
  "b₀ (virtual lime count): ": "b₀（虛擬萊姆計數）：",
  "Initial alpha hyperparameter": "初始 alpha 超參數",
  "Initial beta hyperparameter": "初始 beta 超參數",
  "Uniform (no prior)": "均勻（無先驗）",
  "uniform prior": "均勻先驗",
  "Slight cherry bias": "輕微偏櫻桃",
  "Strong cherry belief": "強烈相信櫻桃",

  // EM / 高斯混合
  "E-step (Expectation)": "E 步（期望）",
  "M-step (Maximization)": "M 步（最大化）",
  "soft assignments": "軟指派",
  "hidden structure": "隱藏結構",
  "don't know which bag each came from": "不知道每顆來自哪個袋子",
  "Gaussian mixture model density chart": "高斯混合模型密度圖",
  "Gaussian density curve": "高斯密度曲線",
  "Component Parameters:": "成分參數：",
  "Log-likelihood over iterations": "對數似然隨迭代變化",
  "Higher (less negative) = better fit": "越高（越不負）＝擬合越好",
  "Key guarantee:": "關鍵保證：",
  "Converged": "已收斂",
  "Initialization": "初始化",
  "Init (iter 0)": "初始化（第 0 代）",
  "After 1 iter": "1 代之後",
  "Perfect fit (all same)": "完美擬合（全相同）",
  "Max EM iterations": "EM 最大迭代數",
  "Phase:": "階段：",

  // 共用控制 / 狀態
  "State Inspection": "狀態檢視",
  "Animation speed": "動畫速度",
  "Enter new data point": "輸入新資料點",
  "Enter value...": "輸入數值…",
  "What if?": "What if？",
  "Remove Last": "移除最後一筆",
  "Next ▶": "下一步 ▶",
  "Pause": "暫停",
  "Reset": "重置",
  "Step back": "退一步",
  "Step forward": "前進一步",
  "next": "下一步",
  "iter→": "迭代→",

  // 章首描述（fragment，被粗體切開）
  "Interactive visualizations for": "互動視覺化：",
  "for mixture models. All algorithms include step-by-step playback with state inspection panels.": "用於混合模型。所有演算法都可逐步播放、並附狀態檢視面板。",

  // 子段標題
  "Bayesian Learning — The Candy Bag Example": "貝氏學習 — 糖果袋範例",
  "Discrete MLE — Estimating": "離散 MLE — 估計",
  "Bayesian Parameter Learning — Beta Conjugate Prior": "貝氏參數學習 — Beta 共軛先驗",
  "Concept: Conjugate Prior — The Beta Family is Closed Under Update": "概念：共軛先驗 — Beta 家族對更新封閉",
  "EM Algorithm — Mixture of Gaussians": "EM 演算法 — 高斯混合",

  // §21.1 貝氏學習 prose（fragment）
  "There are five types of candy bags:": "糖果袋有五種：",
  "use probability to learn a theory of the world.": "用機率去學出一套對世界的理論。",
  "candy uses all hypotheses weighted by their posteriors — not just the best one:": "顆糖的預測會用所有假設、按其後驗加權——不是只用最好的那一條：",

  // §21.2 MLE prose
  "finds the parameter values that make the observed data most probable — it picks the hypothesis that assigns the highest probability to what we've actually seen.": "找出讓觀測資料最可能發生的那組參數——它挑的是「對已看到的資料賦予最高機率」的假設。",
  "MAP reduces to MLE. MLE is the default in statistics when there's no prior preference among hypotheses.": "MAP 退化成 MLE。當假設之間沒有先驗偏好時，統計上預設就用 MLE。",
  "The MLE estimate is simply the observed fraction:": "MLE 估計就是觀測到的比例：",
  "Add data points to see how the fitted Gaussian changes.": "加入資料點，看擬合的高斯如何變化。",
  "MLE estimate θ̂ over time (click observation to highlight)": "MLE 估計 θ̂ 隨時間（點觀測可highlight）",
  "MLE gives sample mean and std dev (Eq. 21.4).": "MLE 給出樣本均值與標準差（式 21.4）。",
  "Each bar shows the predicted lime probability after N observations. Bayesian prediction (teal) vs MAP prediction (orange dashed).": "每根長條是 N 次觀測後「預測為萊姆」的機率。貝氏預測（青）對比 MAP 預測（橘虛線）。",

  // §21.2.5 Beta prose（fragment + whole）
  "Instead of a point estimate, Bayesian learning maintains a full": "與其給一個點估計，貝氏學習維護一個完整的",
  "over the parameter θ. For a Bernoulli variable, the": "，涵蓋參數 θ。對一個白努利變數而言，",
  "is the perfect": "是最完美的",
  "observing a cherry increments a; observing a lime increments b.": "：觀察到一顆櫻桃就 a+1，觀察到一顆萊姆就 b+1。",
  "is a/(a+b). The hyperparameters a, b act as": "＝ a/(a+b)。超參數 a、b 扮演的角色是",
  "Adjust the hyperparameters to represent your prior belief. A larger": "調整超參數來表達你的先驗信念。較大的",
  "means stronger prior; the posterior will be less influenced by the same data.": "代表先驗越強；同樣的資料對後驗的影響就越小。",
  "— equivalent to having seen 0 cherry and 0 lime before any real data.": "——等於在看到任何真資料前，已先看過 0 顆櫻桃、0 顆萊姆。",
  "The posterior is still a Beta": "後驗仍是一個 Beta",
  "— just with updated hyperparameters. This is the": "——只是超參數更新了。這就是",
  "property.": "的性質。",

  // §21.3 EM prose
  "we can't compute MLE directly. The": "就無法直接算 MLE。",
  "alternates between:": "會在兩步之間反覆：",
  "Fix parameters → compute": "固定參數 → 計算",
  "how likely was each point generated by each component?": "每個點由各成分生成的機率有多大？",
  "Fix assignments → update parameters to maximize expected log-likelihood:": "固定指派 → 更新參數以最大化期望對數似然：",
  "Data points colored by most-probable component. Curves show component densities (scaled by weight).": "資料點依「最可能的成分」上色。曲線是各成分密度（按權重縮放）。",
  "EM converges to a local maximum.": "EM 收斂到一個局部最大值。",
  "log-likelihood is non-decreasing at every M-step. EM converges to a local maximum.": "每個 M 步對數似然都不下降。EM 收斂到局部最大值。",

  // === 2026-12-27 第3批：依 bundle 實際 text-node 切分校正（exact-match 優先，保證命中）===
  // §21.1 糖果 prose（實際節點：粗體/行內碼切開後的整段）
  "(all cherry) through": "（全櫻桃）到",
  "(all lime). You don't know which type you have — but after each candy you unwrap, you update your belief. This is": "（全萊姆）。你不知道自己拿到哪一種——但每拆開一顆糖，你就更新一次信念。這就是",
  ": use probability to learn a theory of the world.": "：用機率去學出一套對世界的理論。",

  // §21.2 MLE prose（修正：MLE 為獨立粗體，節點以 finds 起、actually 非 already）
  ", MAP reduces to MLE. MLE is the default in statistics when there's no prior preference among hypotheses.": "，MAP 退化成 MLE。當假設之間沒有先驗偏好時，統計上預設就用 MLE。",
  ". Log-likelihood:": "。對數似然：",

  // Bayesian 狀態面板
  "P(next = lime | d) — Bayesian prediction:": "P(next = lime | d) — 貝氏預測：",
  "Compare MAP prediction:": "對比 MAP 預測：",
  "(sharp but riskier)": "（更銳利但風險更高）",

  // §21.2.5 Beta prose
  "— Change the Prior": "— 改變先驗",
  "is the perfect conjugate prior: observing a cherry increments": "正是最完美的共軛先驗：觀察到一顆櫻桃就遞增",
  ". The hyperparameters": "。超參數",
  "Prior mean:": "先驗平均：",
  "— equivalent to having seen": "——相當於看過",
  "lime before any real data.": "顆萊姆（在任何真實資料之前）。",

  // §21.3.2 離散 EM 原始範例 + 資料註腳（數字被模板切開，整節點對照）
  "§21.3.2 Original Example: Mixed Candy Bags (Discrete EM)": "§21.3.2 原始範例：混合糖果袋（離散 EM）",
  "From the book (p. 793–794): Two bags of candy mixed together. Bag 1 is mostly cherry (θ_F1=0.8); Bag 2 mostly lime (θ_F2=0.3). We observe candies but": "出自書中（p. 793–794）：兩袋糖果混在一起。袋 1 以櫻桃為主（θ_F1=0.8）；袋 2 以萊姆為主（θ_F2=0.3）。我們只觀察到糖果，但",
  "(the Bag variable is hidden).": "（袋子這個變數是隱藏的）。",
  "Data: N=1000 candies. Log-likelihood after 1 iter: −2021 (from −2044). After 10 iters: −1982 (better than true model": "資料：N=1000 顆糖。1 代後對數似然：−2021（原為 −2044）。10 代後：−1982（比真實模型",
  "s −1990 on the sample!). This illustrates EM": "在樣本上的 −1990 還要好！）。這展示了 EM",
  "s convergence property from the book (Fig. 21.13b).": "的收斂性質（見書中圖 21.13b）。",

  // 連接詞 lead-in 片段（粗體前後的小節點）
  "Key insight: with a": "關鍵洞見：有了",
  "The prediction for the": "對",
  "act as": "扮演的角色是",
  ": Beta(1,1) = uniform prior (no prior knowledge).": "：Beta(1,1) = 均勻先驗（無先驗知識）。"
};
