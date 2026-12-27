// AIMA Ch19 — Learning from Examples · 中文介面對照表
// runtime overlay，供 ../i18n.js 使用（<15 字 exact、≥15 字 substring）。
// 僅翻 UI 字串，不動 KaTeX 數學節點。原始互動為 jsurrea/aima-visualizations (MIT)。
window.AIMA_I18N = {
  // 章 / 導覽
  "Learning from Examples": "從範例學習",
  "Forms of Learning": "學習的形式",
  "Supervised Learning": "監督式學習",
  "Unsupervised Learning": "非監督式學習",
  "Decision Trees": "決策樹",
  "Decision Tree": "決策樹",
  "Model Selection": "模型選擇",
  "Theory of Learning": "學習理論",
  "Linear Regression": "線性迴歸",
  "Ensemble Learning": "集成學習",

  // 學習形式卡
  "Supervised": "監督式",
  "Unsupervised": "非監督式",
  "Semi-supervised": "半監督式",
  "Reinforcement": "強化式",
  "Online": "線上(增量式)",
  "Learn from labeled (input, output) pairs. Goal: predict output for new inputs.": "從有標註的 (輸入,輸出) 對學習。目標:對新輸入預測輸出。",
  "Find structure in unlabeled data — clustering, dimensionality reduction.": "在未標註資料中找結構 — 分群、降維。",
  "Learn from rewards/penalties while interacting with an environment.": "在與環境互動時從獎勵／懲罰學習。",
  "Combine a small labeled set with a large unlabeled set.": "結合少量有標註資料與大量未標註資料。",
  "Update the model incrementally as each new example arrives.": "每來一筆新範例就增量更新模型。",

  // 監督式學習流程
  "The Supervised Learning Pipeline": "監督式學習流程",
  "Training Data": "訓練資料",
  "Feature Extraction": "特徵抽取",
  "Learning Algorithm": "學習演算法",
  "Hypothesis h": "假設 h",
  "Prediction": "預測",

  // 偏差–變異
  "Bias–Variance Tradeoff": "偏差–變異權衡",
  "Bias–Variance Demo": "偏差–變異示範",
  "High Bias (Underfitting)": "高偏差（欠擬合）",
  "High Variance (Overfitting)": "高變異（過擬合）",
  "Underfitting (High Bias)": "欠擬合（高偏差）",
  "Overfitting (High Variance)": "過擬合（高變異）",
  "Model too simple to capture the true pattern. High training and test error.": "模型太簡單,抓不到真正的規律。訓練與測試誤差都高。",
  "Model memorizes noise. Low training error but high test error.": "模型背下雜訊。訓練誤差低但測試誤差高。",
  "Fit a polynomial to noisy observations of sin(x). See how degree affects bias and variance.": "對 sin(x) 的含雜訊觀測擬合多項式。看階數如何影響偏差與變異。",
  "Noise Level: ": "雜訊程度: ",
  "Noise level": "雜訊程度",
  "Train (20)": "訓練 (20)",
  "Test (5)": "測試 (5)",
  "Train MSE: ": "訓練 MSE: ",
  "Test MSE: ": "測試 MSE: ",

  // 決策樹 / ID3
  "Decision Tree Learner (ID3)": "決策樹學習器 (ID3)",
  "Decision tree visualization": "決策樹視覺化",
  "Step-by-step ID3 on the restaurant dataset (12 examples, 10 attributes).": "在餐廳資料集上逐步執行 ID3（12 筆範例、10 個屬性）。",
  "Empty examples → default leaf": "空範例 → 預設葉節點",
  "Depth ": "深度 ",
  "Entropy H": "熵 H",
  "Binary Entropy": "二元熵",
  "Information Gains": "資訊增益",
  "Information Gain": "資訊增益",

  // 線性迴歸 / 梯度下降
  "Linear Regression (Gradient Descent)": "線性迴歸（梯度下降）",
  "Scatter plot — click to add points": "散佈圖 — 點擊新增資料點",
  "Click the chart to add data points. Watch gradient descent minimize MSE.": "點擊圖表新增資料點。看梯度下降最小化 MSE。",
  "Loss curve (MSE over iterations)": "損失曲線（MSE 隨迭代）",
  "Clear data points": "清除資料點",
  "Reset Data": "重設資料",
  "Learning rate": "學習率",
  "Iteration ": "迭代 ",

  // k-近鄰
  "k-Nearest Neighbors Classifier": "k-近鄰分類器",
  "k-NN visualization — click to set query point": "k-NN 視覺化 — 點擊設定查詢點",
  "Click the plot to place a query point. Shading shows the decision boundary.": "點擊圖表放置查詢點。陰影顯示決策邊界。",
  "Number of neighbors k": "鄰居數 k",
  "Distance metric": "距離度量",

  // 集成 / AdaBoost
  "AdaBoost Ensemble Learning": "AdaBoost 集成學習",
  "AdaBoost visualization": "AdaBoost 視覺化",
  "Press Next to start boosting": "按「下一步」開始 boosting",
  "Weight update formula": "權重更新公式",
  "Final prediction": "最終預測",
  "Feature ": "特徵 ",

  // 模型選擇
  "k-Fold Cross-Validation error estimate:": "k 折交叉驗證誤差估計:",
  "Collect & clean data": "蒐集並清理資料",
  "Feature engineering": "特徵工程",
  "Error analysis": "誤差分析",
  "Iterate & deploy": "迭代並部署",
  "Start with a simple model (majority class, linear model). Quantify the baseline.": "從簡單模型（多數類別、線性模型）開始。量化基準。",
  "Try several hypothesis classes. Use cross-validation to compare. Regularize.": "試幾種假設類別。用交叉驗證比較。做正則化。",
  "Inspect misclassified examples. Is error from bias (too simple) or variance (too complex)?": "檢視分類錯誤的範例。誤差來自偏差（太簡單）還是變異（太複雜）?",

  // 學習理論
  "Maximum allowable error": "最大可容許誤差",
  "Number of distinct hypotheses": "相異假設數",
  "hypothesis space size": "假設空間大小",
  "VC dimension": "VC 維度",
  "VC dimension bound (infinite hypothesis space):": "VC 維度界（無限假設空間）:",
  "Sample complexity bound (finite hypothesis space |H|):": "樣本複雜度界（有限假設空間 |H|）:",
  "With probability ≥ 1−δ, any consistent hypothesis has error ≤ ε.": "以機率 ≥ 1−δ,任何一致的假設其誤差 ≤ ε。",

  // 分頁標籤(數字與標籤同節點,短字需整串)
  "19.3 Decision Trees": "19.3 決策樹",
  "19.7 k-NN": "19.7 k-近鄰",
  "19.8 Ensemble": "19.8 集成學習",
  "19.9 ML Systems": "19.9 ML 系統",

  // 章首副標 + 各節說明
  "Decision trees, bias-variance tradeoff, linear regression, k-nearest neighbors, and ensemble methods with interactive training visualizations.": "決策樹、偏差–變異權衡、線性迴歸、k-近鄰與集成方法,搭配互動式訓練視覺化。",
  "Learning is the process of improving performance with experience. AIMA Chapter 19 focuses on ": "學習是透過經驗改善表現的過程。AIMA 第 19 章聚焦於",
  "A nonparametric method that classifies a query point by the plurality vote of its k nearest training examples. The decision boundary is computed by grid sampling.": "一種無母數方法:用查詢點最近 k 個訓練範例的多數投票來分類。決策邊界以網格取樣計算。",
  "AdaBoost combines weak learners (decision stumps) by re-weighting misclassified examples after each round. Point size reflects the current sample weight.": "AdaBoost 把弱學習器(決策樁)組合起來,每一輪後對分錯的範例重新加權。點的大小反映當前的樣本權重。",
};
