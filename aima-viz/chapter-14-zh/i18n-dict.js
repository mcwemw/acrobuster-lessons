/* chapter-14-zh/i18n-dict.js — 繁體中文 overlay 字典（給 aima-viz/i18n.js 用）。
 * 第三方 jsurrea/aima-visualizations（MIT）互動模組的執行期中文介面：
 * i18n.js 只就地替換「與下列鍵完全相符」的文字節點（長鍵 >=15 字另做子字串替換），
 * 一律不碰 KaTeX 數學原始碼（含 \text, \prod ... 的節點不列入字典），故不會破壞公式渲染。
 * 單一字母/純數學符號（X, e, t, α, σ, ∑, ⊤ 等）刻意不列入，避免誤替換。 */
window.AIMA_I18N = {
  /* ---- 導覽 / 標題 ---- */
  "← Back to All Chapters": "← 返回所有章節",
  "Probabilistic Reasoning over Time": "時序機率推理",
  "HMMs, Kalman filters, particle filters, and dynamic Bayesian networks over time.":
    "隨時間演變的隱馬可夫模型、卡爾曼濾波、粒子濾波與動態貝氏網路。",

  /* ---- 四個分頁（§標題）---- */
  "§14.1–14.2 Time & Inference in Temporal Models": "§14.1–14.2 時序模型中的時間與推論",
  "§14.3 Hidden Markov Models": "§14.3 隱馬可夫模型（HMM）",
  "§14.4 Kalman Filters": "§14.4 卡爾曼濾波",
  "§14.5 Particle Filter & Dynamic Bayesian Networks": "§14.5 粒子濾波與動態貝氏網路",

  /* ---- 面板標題 ---- */
  "Temporal Model — Umbrella World": "時序模型 — 雨傘世界",
  "HMM Robot Localization — 4×4 Grid": "HMM 機器人定位 — 4×4 網格",
  "Viterbi Most-Likely Path": "Viterbi 最可能路徑",
  "1D Kalman Filter": "一維卡爾曼濾波",
  "2D Kalman Filter (Constant Velocity)": "二維卡爾曼濾波（等速模型）",
  "Particle Filter — Umbrella World": "粒子濾波 — 雨傘世界",
  "Particle Filter vs Exact Filtering": "粒子濾波 對比 精確濾波",

  /* ---- 說明段落 ---- */
  "lets us track hidden state X (Rain/NoRain) through time using two models: a":
    "讓我們用兩個模型隨時間追蹤隱藏狀態 X（下雨/不下雨）：一個是",
  "transition model": "轉移模型",
  "sensor model": "感測模型",
  "is diagonal with P(e_t | X_t).": "為對角矩陣，其元素為 P(e_t | X_t)。",
  "Markov assumption": "馬可夫假設",
  "A robot moves on a grid, sensing walls (N/E/S/W). We track its location distribution using HMM forward filtering. The observation matrix":
    "機器人在網格上移動，感測四方的牆（北/東/南/西）。我們用 HMM forward 濾波追蹤它的位置分布。觀測矩陣",
  "State = [x, y, vx, vy]. Robot moves in a circle; only position [x,y] is observed.":
    "狀態 = [x, y, vx, vy]。機器人繞圈移動；只觀測到位置 [x,y]。",
  "Particle filters approximate the belief distribution with N weighted samples (particles). Each cycle:":
    "粒子濾波用 N 個加權樣本（粒子）近似信念分布。每個循環：",
  "= sensor error rate (each bit independently wrong with prob ε)":
    "= 感測器錯誤率（每個位元各自以機率 ε 出錯）",
  "(Higher σ_z = trust prediction more)": "（σ_z 越大＝越信任預測）",

  /* ---- 標籤 / 狀態 ---- */
  "Rain": "下雨",
  "NoRain": "不下雨",
  "Rain (state 0)": "下雨（狀態 0）",
  "NoRain (state 1)": "不下雨（狀態 1）",
  "🌧 Rain": "🌧 下雨",
  "☀️ NoRain": "☀️ 不下雨",
  "🌧 Rain particles": "🌧 下雨粒子",
  "☀️ NoRain particles": "☀️ 不下雨粒子",
  "☂️ Umbrella": "☂️ 帶傘",
  "☂️ umbrella": "☂️ 帶傘",
  "Observation:": "觀測：",
  "Observation": "觀測",
  "Evidence:": "證據：",
  "Obs": "觀測",
  "State": "狀態",
  "State at Day": "第幾天的狀態",
  "Step": "步",
  "Day": "天",
  "Phase:": "階段：",
  "Weight": "加權",
  "Propagate": "傳播",
  "Resample": "重取樣",
  "resample": "重取樣",
  "After resample:": "重取樣後：",
  "Particles:": "粒子數：",
  "Particle P(Rain) ≈": "粒子估計 P(下雨) ≈",
  "Predicted P(Rain) — next": "預測 P(下雨) — 下一步",
  "Exact P(Rain) =": "精確 P(下雨) =",
  "Path probability:": "路徑機率：",
  "Most likely path": "最可能路徑",
  "Most likely state sequence:": "最可能的狀態序列：",
  "Most likely: state": "最可能：狀態",
  "Top-3 most probable states:": "最可能的前三個狀態：",
  "True now": "真實當前",
  "True path": "真實路徑",
  "Filtered": "濾波結果",
  "Filter": "濾波",
  "HMM Filter": "HMM 濾波",
  "Smooth": "平滑",
  "Viterbi": "Viterbi",
  "Details": "細節",
  "Speed": "速度",
  "Show SIS": "顯示 SIS",
  "🎲 Randomize": "🎲 隨機化",
  "steps": "步",
  "— Exact filter": "— 精確濾波",
  "-- Particle filter": "-- 粒子濾波",
  "P(Stay Rain) =": "P(維持下雨) =",
  "P(Umbrella|Rain) =": "P(帶傘|下雨) =",
  "P(X_t | X_t-1) and a": "P(X_t | X_{t-1})，以及一個",
};
