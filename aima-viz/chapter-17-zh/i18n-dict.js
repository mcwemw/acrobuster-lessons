/* chapter-17-zh/i18n-dict.js — 繁體中文 overlay 字典（給 aima-viz/i18n.js 用）。
 * 第三方 jsurrea/aima-visualizations（MIT）互動模組的執行期中文介面：
 * i18n.js 就地替換「與鍵完全相符」的文字節點（長鍵 >=15 字另做子字串替換），
 * 不碰 KaTeX 數學原始碼，故不破壞公式。
 * 單一字母/純數學符號（U, R, P, v(S), Σ 等）刻意不列入，避免誤替換。 */
window.AIMA_I18N = {
  /* ---- 導覽 / 標題 ---- */
  "← Back to All Chapters": "← 返回所有章節",
  "Back to all chapters": "返回所有章節",
  "Multiagent Decision Making": "多代理決策",
  "Normal-form games, Nash equilibria, cooperative game theory, mechanism design, voting, and bargaining visualizations.":
    "常態形式賽局、納許均衡、合作賽局論、機制設計、投票與議價的互動視覺化。",

  /* ---- 六個分頁（§ 標題，jsurrea 自身編號）---- */
  "17.1 — Normal-Form Games & Nash Equilibria": "17.1 — 常態形式賽局與納許均衡",
  "17.2 — Repeated Games & Strategies": "17.2 — 重複賽局與策略",
  "17.3 — Cooperative Games & Shapley Value": "17.3 — 合作賽局與 Shapley 值",
  "17.4 — Auction Mechanisms": "17.4 — 拍賣機制",
  "17.5 — Voting Procedures": "17.5 — 投票程序",
  "17.6 — Bargaining": "17.6 — 議價",

  /* ---- 面板說明段落（長鍵，子字串替換）---- */
  "Explore payoff matrices, Nash equilibria, dominant strategies, and social welfare in two-player games.":
    "探索雙人賽局的報酬矩陣、納許均衡、優勢策略，以及社會福利。",
  "Simulate iterated prisoner's dilemma with strategies like Tit-for-Tat and Grim Trigger.":
    "用「以牙還牙」「永久報復」等策略模擬反覆囚徒困境。",
  "Compute fair value distributions using the Shapley value and analyze coalition stability via the core.":
    "用 Shapley 值算出公平的分配，並透過「核心（core）」分析聯盟的穩定性。",
  "Compare English, Vickrey, and VCG auction formats — observe how mechanism design affects bidder strategy and revenue.":
    "比較英式、Vickrey 與 VCG 拍賣——觀察機制設計如何影響出價策略與收益。",
  "Compare plurality, Borda count, instant-runoff, and Condorcet voting with interactive preference profiles.":
    "用互動式偏好檔，比較相對多數、Borda 計分、即時第二輪與 Condorcet 投票。",
  "Visualize Rubinstein alternating-offers and Zeuthen negotiation protocols.":
    "視覺化 Rubinstein 輪流出價與 Zeuthen 協商協定。",

  /* ---- 17.1 常態形式賽局 ---- */
  "Normal-Form Game": "常態形式賽局",
  "Payoff matrix": "報酬矩陣",
  "Dominant Strategies: ": "優勢策略：",
  "Pure Nash Equilibria: ": "純策略納許均衡：",
  "Mixed Strategy NE: ": "混合策略納許均衡：",
  "Pareto Optimal": "帕累托最優",
  "Social Welfare": "社會福利",
  "Utilitarian Welfare": "功利主義福利（總和）",
  "Egalitarian Welfare": "平等主義福利（最小值）",
  "Global Utility": "全域效用",
  "A Strategy: ": "A 的策略：",
  "B Strategy: ": "B 的策略：",
  "Agent A strategy": "代理 A 的策略",
  "Agent B strategy": "代理 B 的策略",

  /* ---- 17.2 重複賽局 ---- */
  "Repeated Game Simulator": "重複賽局模擬器",
  "Current Round: ": "目前回合：",
  "Last A Action: ": "A 上一步：",
  "Last B Action: ": "B 上一步：",
  "Agent A Total": "代理 A 累計",
  "Agent B Total": "代理 B 累計",
  "All Rounds": "所有回合",

  /* ---- 17.3 合作賽局 / Shapley ---- */
  "Shapley Values": "Shapley 值",
  "Characteristic Function v(S)": "特徵函數 v(S)",
  "Core Stability": "核心穩定性",
  "Optimal Coalition Structure": "最優聯盟結構",
  "Superadditive": "超可加性",
  "Player coalition diagram": "玩家聯盟圖",

  /* ---- 17.4 拍賣 ---- */
  "Auction Mechanisms": "拍賣機制",
  "English Auction (Ascending Price)": "英式拍賣（升價）",
  "Vickrey Auction (Second-Price Sealed-Bid)": "Vickrey 拍賣（第二價格密封投標）",
  "Bidder Valuations": "出價者的估值",
  "Valuations Overview": "估值總覽",
  "Revenue Comparison": "收益比較",
  "Winner Comparison": "得標者比較",
  "Price Paid": "實付價格",
  "Current price: ": "目前價格：",
  "Status: ": "狀態：",
  "Winner: ": "得標者：",
  "English auction steps": "英式拍賣步驟",
  "Reset English auction": "重設英式拍賣",

  /* ---- 17.5 投票 ---- */
  "Voting Procedures": "投票程序",
  "Plurality": "相對多數",
  "Borda Count": "Borda 計分",
  "Instant Runoff Voting (IRV)": "即時第二輪投票（IRV）",
  "Condorcet": "Condorcet",
  "No Condorcet winner (paradox)": "無 Condorcet 勝者（悖論）",
  "Condorcet Paradox Loaded": "已載入 Condorcet 悖論範例",
  "Voter Preferences (drag-free: pick rank order)": "選民偏好（免拖曳：直接選排序）",
  "Voter": "選民",
  "Winner": "勝者",
  "Winners": "勝者",
  "Eliminated": "已淘汰",
  "Load Condorcet paradox example": "載入 Condorcet 悖論範例",
  "Next IRV round": "下一輪 IRV",
  "Previous IRV round": "上一輪 IRV",
  "Reset IRV": "重設 IRV",

  /* ---- 17.6 議價 ---- */
  "Bargaining Protocols": "議價協定",
  "Rubinstein Alternating-Offers": "Rubinstein 輪流出價",
  "Zeuthen Protocol": "Zeuthen 協定",
  "Split of surplus:": "剩餘的分配：",
  "Zeuthen Round: ": "Zeuthen 回合：",

  /* ---- 共用控制項 ---- */
  "Action: ": "動作：",
  "Round": "回合",
  "Speed:": "速度：",
  "Reset": "重設",
  "State Inspection": "狀態檢視",
};
