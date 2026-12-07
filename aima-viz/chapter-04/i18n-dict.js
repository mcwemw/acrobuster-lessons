/* 中文翻譯字典 — AIMA Ch04 Search in Complex Environments (jsurrea viz). */
window.AIMA_I18N = {
  // 章首外殼
  "Search in Complex Environments": "複雜環境中的搜尋",
  "Hill climbing, simulated annealing, genetic algorithms, beam search, gradient descent, AND-OR search, belief states, and online search.":
    "爬山法、模擬退火、基因演算法、束搜尋、梯度下降、AND-OR 搜尋、信念狀態,以及線上搜尋。",
  "§4.1 Local Search": "§4.1 局部搜尋",
  "§4.1 Beam": "§4.1 束搜尋",
  "§4.2 Continuous": "§4.2 連續空間",
  "§4.3 AND-OR": "§4.3 AND-OR",
  "§4.4 Belief States": "§4.4 信念狀態",
  "§4.5 Online": "§4.5 線上搜尋",
  "§4.1–4.1.4 — Local Search & Optimization": "§4.1–4.1.4 — 局部搜尋與最佳化",
  "§4.1.3 — Local Beam Search": "§4.1.3 — 局部束搜尋",
  "§4.2 — Local Search in Continuous Spaces": "§4.2 — 連續空間中的局部搜尋",
  "§4.3 — Search with Nondeterministic Actions": "§4.3 — 不確定動作的搜尋",
  "§4.4 — Partially Observable Environments": "§4.4 — 部分可觀察環境",
  "§4.5 — Online Search & Unknown Environments": "§4.5 — 線上搜尋與未知環境",
  "Local Search & Optimization": "局部搜尋與最佳化",
  "Local Search in Continuous Spaces": "連續空間中的局部搜尋",
  "Search with Nondeterministic Actions": "不確定動作的搜尋",
  "Partially Observable Environments": "部分可觀察環境",
  "Online Search & Unknown Environments": "線上搜尋與未知環境",
  "Local search algorithms operate on a single current state and move to neighboring states. Unlike systematic search, they use little memory and can find good solutions in large or infinite state spaces where systematic search is infeasible.":
    "局部搜尋演算法只在單一的當前狀態上運作,並移動到相鄰狀態。不同於系統性搜尋,它們用很少的記憶體,且能在系統性搜尋不可行的大型或無限狀態空間中找到不錯的解。",
  // 區塊 / 模組標題
  "Local Search Visualizer": "局部搜尋視覺化",
  "Hill Climbing": "爬山法",
  "Simulated Annealing": "模擬退火",
  "Genetic Algorithm": "基因演算法",
  "Local Beam Search": "局部束搜尋",
  "Gradient Descent (Continuous Spaces)": "梯度下降(連續空間)",
  "AND-OR Search — Erratic Vacuum World": "AND-OR 搜尋——反覆無常的吸塵器世界",
  "Belief-State Search (Sensorless / Conformant)": "信念狀態搜尋(無感測／一致性)",
  "Online Search — Unknown Environments": "線上搜尋——未知環境",
  "Online DFS": "線上深度優先搜尋",
  "Vacuum World States": "吸塵器世界狀態",
  "Explore hill climbing, simulated annealing, and genetic algorithms — each navigating a discrete landscape without a fixed goal state.":
    "探索爬山法、模擬退火與基因演算法——每一種都在沒有固定目標狀態的離散地景上尋路。",
  "Builds a conditional plan for nondeterministic actions.": "為不確定的動作建立條件計畫。",
  "Instead of one state, beam search tracks": "束搜尋不是只追一個狀態,而是追蹤",
  "must succeed for every possible outcome.": "必須對每一個可能的結果都成功。",
  "With no sensors, the agent maintains a": "在沒有感測器的情況下,代理人維持一個",

  // 控制 / 標籤
  "Algorithm selector": "演算法選擇器",
  "Section navigation": "章節導覽",
  "State inspection panel": "狀態檢視面板",
  "Playback speed": "播放速度",
  "Step forward": "單步前進",
  "Step backward": "單步後退",
  "Step": "單步",
  "Speed": "速度",
  "Status": "狀態",
  "Action": "動作",
  "Action Applied": "已套用的動作",
  "Decision": "決策",
  "Node Type": "節點類型",
  "Back to all chapters": "回到所有章節",
  "Ready to start.": "準備開始。",
  "Local maximum reached": "已到達局部最大值",

  // Hill / landscape
  "Current State": "目前狀態",
  "Best Value": "最佳值",
  "Value f(x)": "f(x) 值",
  "Successors": "後繼節點",
  "Successor": "後繼節點",

  // SA
  "Temperature": "溫度",
  "Probability": "接受機率",
  "Iteration": "迭代次數",

  // GA
  "Genetic algorithm population": "基因演算法族群",
  "Initial population": "初始族群",
  "Generation": "世代",
  "Best fitness": "最佳適應度",
  "Pop size": "族群大小",

  // Gradient
  "Step size alpha": "步長 α",
  "Position (x)": "位置 (x)",

  // AND-OR
  "AND nodes": "AND 節點",
  "OR nodes": "OR 節點",
  "Maintains": "維持",

  // Belief state
  "Belief State Size": "信念狀態大小",
  "belief state": "信念狀態",
  "Before → After": "之前 → 之後",

  // Online / maze
  "Search Tree (exploration order)": "搜尋樹(探索順序)",
  "Path from Root": "從根節點起的路徑",
  "States Visited": "已造訪狀態數",
  "Visited States": "已造訪的狀態",
  "Visited": "已造訪",
  "Visiting State": "正在造訪狀態",
  "S Start (1,1)": "S 起點 (1,1)",
  "Moving right": "向右移動",
  "Moving left": "向左移動",
  "H updated to": "H 更新為",
  "H = learned heuristic value": "H = 學到的啟發式估值"
};
