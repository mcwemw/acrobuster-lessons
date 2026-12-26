/* chapter-12-zh/i18n-dict.js — 繁體中文 overlay 字典（給 aima-viz/i18n.js 用）。
 * 第三方 jsurrea/aima-visualizations（MIT）互動模組的執行期中文介面：
 * i18n.js 只就地替換「與下列鍵完全相符」的文字節點（長鍵 >=15 字另做子字串替換），
 * 一律不碰 KaTeX 數學原始碼（含 \text, \land ... 的節點不列入字典），故不會破壞公式渲染。 */
window.AIMA_I18N = {
  /* ---- 導覽 / 標題 ---- */
  "← Back to All Chapters": "← 返回所有章節",
  "Quantifying Uncertainty": "量化不確定性",
  "Probability axioms, joint distributions, Bayes' rule, and naive Bayes with interactive demos.":
    "機率公理、聯合分布、貝氏規則，以及樸素貝氏——皆附互動示範。",

  /* ---- 段落標題與副標 ---- */
  "§12.1–12.2 Probability Axiom Explorer": "§12.1–12.2 機率公理探索",
  "Explore the Kolmogorov axioms and basic probability rules": "探索柯氏公理與基本機率規則",
  "§12.3 Full Joint Distribution": "§12.3 完整聯合分布",
  "P(Cavity, Toothache, Catch) — click values to condition on them":
    "P(蛀牙, 牙痛, 探針卡住) — 點選數值即以其為條件",
  "§12.4 Independence Explorer": "§12.4 獨立性探索",
  "Weather and Dental health are independent — probability of one does not affect the other":
    "天氣與牙齒健康彼此獨立——其一的機率不影響另一個",
  "§12.5 Bayes' Rule Demo": "§12.5 貝氏規則示範",
  "Step-by-step: P(Meningitis | Stiff neck) using the meningitis example from the book":
    "逐步演示：用課本的腦膜炎例子算 P(腦膜炎 | 脖子僵硬)",
  "§12.6 Naive Bayes Classifier": "§12.6 樸素貝氏分類器",
  "Text classification using the naive Bayes assumption": "用樸素貝氏假設做文字分類",
  "§12.7 Wumpus World Uncertainty": "§12.7 Wumpus 世界的不確定性",
  "Click cells to mark breeze, Shift+click to mark safe. See pit probabilities update.":
    "點擊格子標記微風，Shift+點擊標記安全。觀察陷阱機率如何更新。",

  /* ---- 公理探索面板 ---- */
  "Kolmogorov Axioms": "柯氏機率公理",
  "Axiom 1": "公理 1",
  "Axiom 1 ✓": "公理 1 ✓",
  "Axiom 2 ✓": "公理 2 ✓",
  "Axiom 3 (Inclusion-Exclusion)": "公理 3（排容原理）",
  "Input Probabilities": "輸入機率",
  "Max: min(P(A), P(B)) =": "上限：min(P(A), P(B)) =",
  "Computed Values": "計算結果",
  "(product rule)": "（乘積規則）",
  "Valid distribution P(A) + P(¬A) = 1": "有效分布 P(A) + P(¬A) = 1",

  /* ---- 聯合分布面板 ---- */
  "Joint Distribution Table": "聯合分布表",
  "Marginalization": "邊際化",
  "Inference Results": "推論結果",
  "Known Values": "已知值",
  "Show P(Cavity, Toothache)": "顯示 P(蛀牙, 牙痛)",
  "Hide P(Cavity, Toothache)": "隱藏 P(蛀牙, 牙痛)",

  /* ---- 獨立性面板 ---- */
  "Independence condition": "獨立條件",
  "Independent ✓": "獨立 ✓",
  "Not independent": "不獨立",
  "Independent Joint (P(A)×P(B))": "獨立聯合 (P(A)×P(B))",
  "Actual Joint": "實際聯合",
  "(= independent)": "（= 獨立）",
  "Dependency offset": "相依偏移",
  "Adjust to introduce/remove dependency": "調整以加入／移除相依",

  /* ---- 貝氏面板 ---- */
  "Conditional inference formula": "條件推論公式",
  "Bayes verification": "貝氏驗證",
  "Prior Probability": "先驗機率",
  "Prior probability of meningitis: very rare disease": "腦膜炎的先驗機率：非常罕見的疾病",
  "Conditional Independence: Toothache ⊥ Catch | Cavity": "條件獨立：牙痛 ⊥ 探針卡住 | 蛀牙",
  "Select Evidence": "選擇證據",
  "Prior": "先驗",
  "Posterior": "後驗",
  "Likelihood": "概似",
  "Step": "步驟",

  /* ---- 樸素貝氏面板 ---- */
  "Classification Results": "分類結果",
  "Select Words": "選擇詞彙",
  "News": "新聞", "Business": "財經", "Weather": "天氣", "Sports": "運動",
  "election": "選舉", "vote": "投票", "president": "總統", "goal": "進球",
  "team": "球隊", "match": "賽事", "stock": "股票", "market": "市場",
  "profit": "獲利", "rain": "降雨", "sunny": "晴天", "temperature": "氣溫",
  "weather": "天氣", "policy": "政策", "champion": "冠軍", "forecast": "預報",
  "business": "財經", "news": "新聞", "sports": "運動",

  /* ---- Wumpus 面板 ---- */
  "About the Wumpus World": "關於 Wumpus 世界",
  "🎯 Show Probabilities": "🎯 顯示機率",
  "🎯 Hide Probabilities": "🎯 隱藏機率",
  "📖 Book Example": "📖 課本範例",
  "Click: breeze | Shift+click: safe": "點擊：微風 | Shift+點擊：安全",
  "High P(pit)": "高 P(陷阱)",
  "per non-start cell": "每個非起點格",
  "Prior:": "先驗：",
  "Cells adjacent to a pit show a breeze. P(pit) is computed by frontier enumeration: all configurations of pits on frontier squares consistent with breeze observations are enumerated, weighted by their prior probability, and normalized to give posterior pit probabilities.":
    "鄰接陷阱的格子會出現微風。P(陷阱) 以「邊界列舉」計算：枚舉所有與微風觀察一致的邊界格陷阱配置，依其先驗機率加權，再正規化得到後驗陷阱機率。",

  /* ---- 共用值 / 按鈕 ---- */
  "Cavity": "蛀牙", "cavity": "蛀牙", "¬Cavity": "非蛀牙", "¬cavity": "非蛀牙",
  "Toothache": "牙痛", "toothache": "牙痛", "¬toothache": "非牙痛",
  "Catch": "探針卡住", "catch": "探針卡住", "¬catch": "非探針卡住",
  "Sunny": "晴天", "¬Sunny": "非晴天",
  "Breezy": "有微風", "Safe": "安全", "✓ Safe": "✓ 安全",
  "Color Scale": "色階", "Probability Color Scale": "機率色階",
  "▶ Next": "▶ 下一步", "◀ Back": "◀ 返回", "▶ Play": "▶ 播放", "⏸ Pause": "⏸ 暫停",
  "|◀ Reset": "|◀ 重設", "↺ Reset": "↺ 重設", "Reset": "重設"
};
