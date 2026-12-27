// AIMA Ch23 (jsurrea 編號) — Reinforcement Learning / 強化學習 · 中文介面對照表
// runtime overlay，供 ../i18n.js 使用（<15 字 exact、≥15 字 substring）。
// 僅翻 UI 字串，不動 KaTeX / 數學符號（θ/α/γ/Û/Q）/ 公式 / SVG path。原始互動為 jsurrea/aima-visualizations (MIT)。
window.AIMA_I18N = {
  // 章 / 導覽
  "Reinforcement Learning": "強化學習",
  "Back to all chapters": "回所有章節",
  "← Back": "← 返回",
  "Section navigation": "章節導覽",
  "TD learning, Q-learning, SARSA, function approximation, policy gradient, and inverse RL on interactive grid worlds.": "在互動網格世界上實作 TD 學習、Q 學習、SARSA、函數近似、策略梯度與逆向 RL。",
  "WALL": "牆",
  "STEP": "步驟",
  "θ parameters": "θ 參數",

  // 六個分頁 nav
  "Passive RL": "被動 RL",
  "TD Learning": "TD 學習",
  "Q-Learning": "Q 學習",
  "Func. Approx": "函數近似",
  "Policy Gradient": "策略梯度",
  "Inverse RL": "逆向 RL",

  // 六段標題
  "§23.2–23.3 Active & Passive RL — Grid World": "§23.2–23.3 主動與被動 RL — 網格世界",
  "§23.2.3 Passive TD(0) — Utility Convergence": "§23.2.3 被動 TD(0) — 效用收斂",
  "§23.3.3 Q-Learning — Q-Table Heat Map": "§23.3.3 Q 學習 — Q 表熱圖",
  "§23.4 Linear Function Approximation": "§23.4 線性函數近似",
  "§23.5 Policy Gradient — Softmax Policy & REINFORCE": "§23.5 策略梯度 — Softmax 策略與 REINFORCE",
  "§23.6 Inverse Reinforcement Learning": "§23.6 逆向強化學習",

  // 播放 / 通用控制
  "Playback controls": "播放控制",
  "Playback speed": "播放速度",
  "Speed:": "速度：",
  "Step back": "退一步",
  "Step backward": "退一步",
  "Step forward": "前進一步",
  "Episodes:": "回合數：",
  "Number of episodes": "回合數",
  "Episodes": "回合",
  "Episode": "回合",
  "Show episode:": "顯示回合：",
  "Learning rate": "學習率",
  "Discount factor": "折扣因子",
  "Discount": "折扣",
  "Step size": "步長",
  "Temperature": "溫度",

  // 狀態檢視
  "State inspection": "狀態檢視",
  "STATE INSPECTION — ep": "狀態檢視 — 回合",
  "Total reward:": "總獎勵：",
  "States visited:": "造訪過的狀態：",
  "Select state to inspect": "選擇要檢視的狀態",

  // 網格世界 / 被動
  "Grid world with utility values and policy arrows": "網格世界，含效用值與策略箭頭",
  "TD update rule:": "TD 更新規則：",
  "TD utility convergence chart": "TD 效用收斂圖",
  "TRIAL": "試驗",

  // Q 學習
  "Click a cell to inspect Q-values": "點一個格子檢視 Q 值",
  "Q-value table": "Q 值表",
  "Q-VALUES — state": "Q 值 — 狀態",
  "Q-VALUES —": "Q 值 —",
  "Q-values for selected state": "所選狀態的 Q 值",
  "Episode summary": "回合摘要",
  "EPISODE": "回合",
  "States in Q-table:": "Q 表中的狀態數：",
  "Heat-map: max Q per state": "熱圖：每個狀態的最大 Q",
  "Total reward per episode": "每回合總獎勵",
  "Reward history": "獎勵歷史",
  "near goal": "接近目標",
  "near pit": "接近陷阱",

  // 函數近似
  "Linear approximation:": "線性近似：",
  "Theta parameter values": "θ 參數值",
  "Estimated Û_θ(s)": "估計 Û_θ(s)",
  "Algorithm controls": "演算法控制",
  "Step TD update": "執行一步 TD 更新",
  "Step TD Update": "執行一步 TD 更新",
  "Run 20 steps": "跑 20 步",
  "Current transition:": "目前的轉移：",
  "TD error history": "TD 誤差歷史",

  // 策略梯度
  "Softmax policy:": "Softmax 策略：",
  "REINFORCE with": "REINFORCE 搭配",
  "Policy gradient updates": "策略梯度更新",
  "REINFORCE LOG": "REINFORCE 記錄",
  "No updates yet.": "尚無更新。",
  "Click a button above.": "點上方按鈕。",

  // 逆向 RL
  "Feature-matching IRL:": "特徵匹配 IRL：",
  "Expert trajectories": "專家軌跡",
  "Candidate policy": "候選策略",
  "Grid with inferred reward heat-map and trajectories": "網格：推得的獎勵熱圖與軌跡",
  "Inferred reward weights w (IRL)": "推得的獎勵權重 w（IRL）",
  "Reward weight bar chart": "獎勵權重長條圖",
  "Feature expectations comparison": "特徵期望比較",
  "IRL iterations:": "IRL 迭代：",
  "IRL iterations": "IRL 迭代"
};
