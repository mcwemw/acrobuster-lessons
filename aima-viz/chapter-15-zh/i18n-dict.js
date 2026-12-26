/* chapter-15-zh/i18n-dict.js — 繁體中文 overlay 字典（給 aima-viz/i18n.js 用）。
 * 第三方 jsurrea/aima-visualizations（MIT）互動模組的執行期中文介面：
 * i18n.js 就地替換「與鍵完全相符」的文字節點（長鍵 >=15 字另做子字串替換），
 * 不碰 KaTeX 數學原始碼（含 \text, \sum... 的節點不列入字典），故不破壞公式。
 * 單一字母/純數學符號（U, EU, R, P, k, max 等）刻意不列入，避免誤替換。 */
window.AIMA_I18N = {
  /* ---- 導覽 / 標題 ---- */
  "← Back to All Chapters": "← 返回所有章節",
  "Making Simple Decisions": "做簡單決策",
  "Utility functions, decision networks, value of information, and human preference anomalies.":
    "效用函數、決策網路、情報價值，以及人類偏好的異常。",

  /* ---- 七個分頁（§標題）---- */
  "§15.1 Maximum Expected Utility": "§15.1 最大期望效用（MEU）",
  "§15.2 Utility Axioms & Paradoxes": "§15.2 效用公理與悖論",
  "§15.3 Utility Functions": "§15.3 效用函數",
  "§15.4 Multiattribute Utility": "§15.4 多屬性效用",
  "§15.5 Decision Network Evaluator": "§15.5 決策網路評估器",
  "§15.6 Value of Information": "§15.6 情報價值（VOI）",
  "§15.7 Unknown Preferences & Off-Switch": "§15.7 未知偏好與關機問題",

  /* ---- 面板說明段落 ---- */
  "Compare actions by their expected utility. The MEU principle states that a rational agent should choose the action maximizing expected utility.":
    "用期望效用比較各行動。MEU 原則：理性代理應選擇期望效用最大的行動。",
  "Enter option names and pairwise preferences. If A ≻ B and B ≻ C, transitivity requires A ≻ C.":
    "輸入選項名稱與兩兩偏好。若 A ≻ B 且 B ≻ C，遞移性要求 A ≻ C。",
  "Rational preferences must satisfy orderability, transitivity, continuity, substitutability, monotonicity, and decomposability.":
    "理性偏好必須滿足：可排序、可遞移、連續、可替換、單調、可分解。",
  "Utility functions encode risk attitude. Risk-averse agents have concave utility (logarithmic/power with ρ<1); risk-seeking agents have convex utility.":
    "效用函數編碼風險態度。風險趨避者的效用是凹的（對數／ρ<1 的冪次）；風險追求者的效用是凸的。",
  "When choices have multiple attributes, use dominance, additive value functions, or stochastic dominance to compare options.":
    "當選項有多個屬性時，用支配、加法價值函數或隨機支配來比較。",
  "Distribution A first-order stochastically dominates B if F_A(x) ≤ F_B(x) for all x.":
    "若對所有 x 都有 F_A(x) ≤ F_B(x)，則分布 A 一階隨機支配 B。",
  "Decision networks (influence diagrams) extend Bayesian networks with decision and utility nodes. Evaluate by computing expected utility for each decision value.":
    "決策網路（影響圖）在貝氏網路上加入決策節點與效用節點。對每個決策值計算期望效用來評估。",
  "VPI measures how much perfect information about a variable is worth. Gathering information is rational only when VPI exceeds its cost.":
    "VPI 衡量「取得某變數的完美情報」值多少。只有當 VPI 超過成本時，蒐集情報才理性。",
  "When selecting the best of k options, the winner regresses toward the mean. The distribution of max(X₁,…,Xₖ) shifts right but becomes harder to beat.":
    "從 k 個選項挑最好者時，贏家會回歸均值。max(X₁,…,Xₖ) 的分布右移，但越來越難超越。",
  "When utility functions are uncertain, agents should defer to humans. The off-switch game shows why corrigible AI is rational.":
    "當效用函數不確定時，代理應順從人類。關機賽局說明為何「可被糾正的 AI」才理性。",

  /* ---- 模組 / 按鈕 / 標籤 ---- */
  "Maximum Expected Utility": "最大期望效用",
  "Expected Utility": "期望效用",
  "Utility Axioms & Paradoxes": "效用公理與悖論",
  "Utility Functions": "效用函數",
  "Utility": "效用",
  "Multiattribute Utility": "多屬性效用",
  "Additive Value": "加法價值",
  "Decision Value": "決策值",
  "Value of Information": "情報價值",
  "VPI Calculator": "VPI 計算器",
  "Info Gathering": "蒐集情報",
  "Forecast": "預報",
  "Posterior Probabilities": "後驗機率",
  "Transitivity Checker": "遞移性檢查器",
  "Check Transitivity": "檢查遞移性",
  "Check Stochastic Dominance": "檢查隨機支配",
  "Stochastic Dominance": "隨機支配",
  "Dominance": "支配",
  "No dominance": "無支配",
  "Allais Paradox": "Allais 悖論",
  "Optimizer's Curse": "最佳化者的詛咒",
  "Off-Switch Game": "關機賽局",
  "Uncertain Utility": "不確定效用",
  "Unknown Preferences & Off-Switch": "未知偏好與關機",
  "Compute MEU": "計算 MEU",
  "Best Action:": "最佳行動：",
  "Find Optimal Order": "找最佳順序",
  "Rank by": "排序依據",
  "Results": "結果",
  "Reset": "重設",
  "Option": "選項",
  "Name:": "名稱：",
  "Mean:": "平均：",
  "Std:": "標準差：",
  "Standard deviations": "標準差",
  "Amount ($)": "金額（$）",
  "Add Action": "新增行動",
  "Decision node": "決策節點",
  "Utility node": "效用節點",
  "Chance node": "機率節點",
  "Best": "最佳",
  "Step": "步",
  "Human error prob": "人類出錯機率",
  "Deference margin:": "順從邊際：",
  "Insurance Premium = EMV − CE =": "保險費 ＝ EMV − 確定等價 ＝",
  "Preferred (A ≻ B)": "較偏好（A ≻ B）",
  "Dispreferred (A ≺ B)": "較不偏好（A ≺ B）",
  "Indifferent (A ~ B)": "無差異（A ~ B）",
  "risk-averse": "風險趨避",
  "Linear": "線性",
  "Logarithmic": "對數",
  "Exponential": "指數",
  "Power": "冪次",
  "defer": "順從",
  "search": "搜尋",
  "treasure": "寶藏",

  /* ---- 多屬性範例（汽車/機場/地點）---- */
  "Fast Car vs Cheap Car": "快車 vs 便宜車",
  "Fast Car vs Safe Car": "快車 vs 安全車",
  "Safe Car vs Cheap Car": "安全車 vs 便宜車",
  "Airport Site": "機場選址",
  "Air Traffic": "航空運量",
  "Treasure Hunt": "尋寶",
  "Beach": "海灘",
  "Cave": "洞窟",
  "Forest": "森林",
  "Mountain": "高山",

  /* ---- 檢查結果 ---- */
  "✓ No transitivity violations found": "✓ 未發現遞移性違反",
  "✓ Should Defer": "✓ 應該順從",
};
