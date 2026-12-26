/* chapter-13-zh/i18n-dict.js — 繁體中文 overlay 字典（給 aima-viz/i18n.js 用）。
 * 第三方 jsurrea/aima-visualizations（MIT）互動模組的執行期中文介面：
 * i18n.js 只就地替換「與下列鍵完全相符」的文字節點（長鍵 >=15 字另做子字串替換），
 * 一律不碰 KaTeX 數學原始碼（含 \text, \prod ... 的節點不列入字典），故不會破壞公式渲染。 */
window.AIMA_I18N = {
  /* ---- 導覽 / 標題 ---- */
  "← Back to All Chapters": "← 返回所有章節",
  "Probabilistic Reasoning": "機率推理",
  "Bayesian network builder, variable elimination, MCMC, and causal inference visualizations.":
    "貝氏網路建構器、變數消去、MCMC 與因果推論視覺化。",

  /* ---- 分頁 / 面板標題 ---- */
  "Bayesian Networks": "貝氏網路",
  "Joint Probability": "聯合機率",
  "Exact Inference": "精確推論",
  "Approximate Sampling": "近似抽樣",
  "Gibbs Sampling": "吉布斯抽樣",
  "Causal Networks": "因果網路",
  "Path Explorer": "路徑探索",
  "Network Diagram": "網路圖",
  "Variable Elimination": "變數消去",

  /* ---- 範例網路 ---- */
  "Alarm Network": "警報器網路",
  "Sprinkler Network": "灑水器網路",

  /* ---- 操作提示 ---- */
  "Select a node to see its CPT": "選一個節點以查看它的條件機率表（CPT）",
  "Click a node to select it and highlight its Markov blanket.":
    "點一個節點以選取它，並高亮其馬可夫毯。",
  "Click two nodes to check if they are path-connected.":
    "點兩個節點，檢查它們是否路徑相連。",
  "Set all variables to compute joint probability.":
    "設定所有變數以計算聯合機率。",
  "Click each variable to toggle T/F/unset.":
    "點每個變數切換 真／假／未設。",

  /* ---- 圖例 / 小標 ---- */
  "■ Markov Blanket": "■ 馬可夫毯",
  "■ Selected": "■ 已選取",
  "Markov Blanket": "馬可夫毯",
  "Selected": "已選取",
  "Node A:": "節點 A：",
  "Node B:": "節點 B：",
  "parents": "父節點",
  "Evidence": "證據",
  "Query": "查詢",
  "Posterior": "後驗",
  "Result": "結果",
  "Samples": "樣本數",
  "Sample": "抽樣",
  "Run": "執行",
  "Step": "單步",
  "Reset": "重設",
  "True": "真", "False": "假", "unset": "未設",
  "T": "真", "F": "假",
  "Connected": "相連", "Not connected": "不相連",
  "d-separated": "d-分離", "d-connected": "d-相連",

  /* ---- 警報器網路節點（經典 burglar-alarm）---- */
  "Burglary": "竊盜", "Earthquake": "地震", "Alarm": "警報",
  "JohnCalls": "John打電話", "MaryCalls": "Mary打電話",
  /* ---- 灑水器網路節點 ---- */
  "Cloudy": "多雲", "Sprinkler": "灑水器", "Rain": "下雨",
  "WetGrass": "草地濕", "Wet Grass": "草地濕"
};
