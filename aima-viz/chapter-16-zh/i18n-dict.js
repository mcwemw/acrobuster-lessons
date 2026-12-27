/* chapter-16-zh/i18n-dict.js — 繁體中文 overlay 字典（給 aima-viz/i18n.js 用）。
 * 第三方 jsurrea/aima-visualizations（MIT）互動模組的執行期中文介面：
 * i18n.js 就地替換「與鍵完全相符」的文字節點（長鍵 >=15 字另做子字串替換），
 * 不碰 KaTeX 數學原始碼（含 \text, \sum, \gamma... 的節點不列入字典），故不破壞公式。
 * 單一字母/純數學符號（U, R, P, γ, s, s', max, Σ 等）刻意不列入，避免誤替換。 */
window.AIMA_I18N = {
  /* ---- 導覽 / 標題 ---- */
  "← Back to All Chapters": "← 返回所有章節",
  "Making Complex Decisions": "做複雜決策",
  "MDP grid worlds, value iteration, policy iteration, bandit problems, and partially observable MDPs.":
    "MDP 格子世界、值迭代、策略迭代、吃角子老虎問題，以及部分可觀測 MDP（POMDP）。",

  /* ---- 五個分頁（§標題）---- */
  "MDP Grid World (§16.1)": "MDP 格子世界（§16.1）",
  "Value Iteration (§16.2.1)": "值迭代（§16.2.1）",
  "Policy Iteration (§16.2.2)": "策略迭代（§16.2.2）",
  "Multi-Armed Bandit (§16.3)": "多臂吃角子老虎（§16.3）",
  "POMDP Belief Updates & Value Iteration (§16.4–16.5)": "POMDP 信念更新與值迭代（§16.4–16.5）",

  /* ---- 面板說明段落（長鍵，子字串替換）---- */
  "The classic 4×3 grid-world MDP. Cells are colored by utility — red (low) to green (high) — and policy arrows show the optimal action.":
    "經典的 4×3 格子世界 MDP。格子依效用著色——紅（低）到綠（高）——箭頭標出每格的最優行動。",
  "Iteratively applies the Bellman update to all states until utility values converge, then extracts a greedy policy.":
    "反覆對所有狀態套用 Bellman 更新，直到效用值收斂，再萃取出貪婪策略。",
  "Alternates between evaluating the current policy and improving it by acting greedily, until the policy stabilises.":
    "在「評估目前策略」與「貪婪地改進策略」之間交替，直到策略穩定不再變動。",
  "Explore the exploration-exploitation trade-off. UCB1 and Thompson Sampling balance trying new arms vs. exploiting the best known arm.":
    "探索「探索 vs 利用」的取捨。UCB1 與 Thompson 抽樣在「試新拉桿」與「吃定目前最好的拉桿」之間拿捏平衡。",
  "Two-state POMDP (A and B). The agent stays in A for reward +1, B for -1. Partial observability via a noisy sensor. Alpha-vectors define the value function over the belief simplex.":
    "兩狀態 POMDP（A 與 B）。代理在 A 得獎勵 +1、在 B 得 −1。透過有雜訊的感測器只能部分觀測。α 向量在信念單純形上定義價值函數。",

  /* ---- 控制項 / 面板 ---- */
  "Step reward": "步驟獎勵",
  "Discount": "折扣",
  "Speed:": "速度：",
  "Speed": "速度",
  "Reset": "重設",
  "↺ Reset": "↺ 重設",
  "⏮ Back": "⏮ 上一步",
  "Step ⏭": "單步 ⏭",
  "⏮ Shallower": "⏮ 較淺",
  "Deeper ⏭": "較深 ⏭",
  "State Panel": "狀態面板",
  "Iteration": "迭代次數",
  "Utility values:": "效用值：",
  "Utilities:": "效用：",
  "Phase:": "階段：",
  "Policy comparison": "策略比較",
  "Before": "之前",
  "After": "之後",
  "Algorithm:": "演算法：",
  "Arm statistics:": "拉桿統計：",
  "Cumulative regret": "累積後悔值",
  "Regret": "後悔值",
  "Round": "回合",
  "Value": "價值",
  "Belief update:": "信念更新：",
  "Best action:": "最佳行動：",
  "Best action: ": "最佳行動：",
  "Step through depths:": "逐層推進：",
  "Play": "播放",
  "Pause": "暫停",
};
