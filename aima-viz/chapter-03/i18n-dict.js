/* 中文翻譯字典 — AIMA Ch03 Solving Problems by Searching (jsurrea viz). */
window.AIMA_I18N = {
  // 章首外殼
  "Solving Problems by Searching": "問題求解式搜尋",
  "Comprehensive interactive suite covering all 6 sections of Chapter 3: problem formulation, example problems (8-puzzle), search tree mechanics, uninformed search (BFS/DFS/UCS/IDDFS), informed heuristic search (Greedy/A*), and heuristic function analysis.":
    "涵蓋第 3 章全部 6 節的完整互動套件:問題形式化、範例問題(8-數字推盤)、搜尋樹機制、無資訊搜尋(BFS/DFS/UCS/IDDFS)、有資訊啟發式搜尋(Greedy/A*),以及啟發式函數分析。",
  "§3.1 Problem-Solving Agents": "§3.1 問題求解式代理人",
  "§3.2 Example Problems": "§3.2 範例問題",
  "§3.3 Search Algorithms (tree, node, frontier)": "§3.3 搜尋演算法(樹、節點、frontier)",
  "§3.4 Uninformed Search Strategies": "§3.4 無資訊搜尋策略",
  "§3.5 Informed (Heuristic) Search": "§3.5 有資訊(啟發式)搜尋",
  "§3.6 Heuristic Functions": "§3.6 啟發式函數",
  // 區塊 / 模組標題
  "Problem Formulation Builder": "問題形式化建構器",
  "Problem-Solving Agents": "問題求解式代理人",
  "Interactive 8-Puzzle": "互動 8-數字推盤",
  "Generic Search Tree Visualizer": "通用搜尋樹視覺化",
  "Uninformed Search Strategies": "無資訊搜尋策略",
  "Informed (Heuristic) Search": "有資訊(啟發式)搜尋",
  "Heuristic Lab — 8×8 Grid": "啟發式實驗室——8×8 格",
  "Romania Road Map — All Uninformed Algorithms": "羅馬尼亞公路圖——所有無資訊演算法",
  "Romania Road Map — Heuristic Algorithms": "羅馬尼亞公路圖——啟發式演算法",
  "Romania Route-Finding": "羅馬尼亞路徑搜尋",
  "Complexity Comparison": "複雜度比較",
  "Uninformed search algorithm comparison": "無資訊搜尋演算法比較",
  "Vacuum World": "吸塵器世界",
  "Search Algorithms": "搜尋演算法",
  "Heuristic Functions": "啟發式函數",
  "Heuristic Formula": "啟發式公式",
  "Heuristic value grid": "啟發式估值格",
  "Section navigation": "章節導覽",

  // 五/六元件
  "State Representation": "狀態表示",
  "Node Data Structure": "節點資料結構",
  "Data Structure": "資料結構",
  "Initial State  s₀": "初始狀態 s₀",
  "Actions  A(s)": "行動 A(s)",
  "Transition  T(s,a)": "轉移 T(s,a)",
  "Goal Test  G(s)": "目標測試 G(s)",
  "Path Cost  c(s,a,s′)": "路徑成本 c(s,a,s′)",
  "States  S": "狀態集 S",
  "State Space Graph": "狀態空間圖",
  "State space graph": "狀態空間圖",
  "state space graph": "狀態空間圖",
  "State Inspector": "狀態檢視器",
  "Example Problems": "範例問題",
  "Key Properties": "關鍵性質",
  "Notation": "符號說明",

  // 無資訊搜尋
  "Breadth-First Search": "廣度優先搜尋",
  "Depth-First Search": "深度優先搜尋",
  "Uniform-Cost Search": "一致成本搜尋",
  "Iterative Deepening DFS": "迭代加深深度優先搜尋",
  "Tree Search": "樹搜尋",
  "Graph Search": "圖搜尋",
  "Search Tree": "搜尋樹",
  "Search tree": "搜尋樹",
  "search tree": "搜尋樹",
  "Queue (FIFO)": "佇列(FIFO)",
  "Stack (LIFO)": "堆疊(LIFO)",
  "Stack (LIFO) per iteration": "每輪迭代一個堆疊(LIFO)",
  "Priority Queue (by f=g+h)": "優先佇列(依 f=g+h)",
  "Priority Queue (by g)": "優先佇列(依 g)",
  "Frontier": "邊界(frontier)",
  "frontier": "邊界(frontier)",
  "Explored": "已探集",
  "explored set": "已探集",
  "Start node": "起始節點",
  "Goal node": "目標節點",

  // 有資訊搜尋
  "Greedy Best-First": "貪婪最佳優先",
  "Greedy": "貪婪",
  "A* Search": "A* 搜尋",
  "A* with this h": "用此 h 的 A*",
  "Straight-Line Distance": "直線距離",
  "Manhattan Distance": "曼哈頓距離",
  "Heuristic: SLD to Bucharest": "啟發式:到 Bucharest 的直線距離",
  "Admissible?": "可採納?",
  "admissible": "可採納",
  "consistent": "一致",
  "dominant": "主控",
  "No (overestimates!)": "否(高估了!)",
  "Inadmissible (SLD × 1.5)": "不可採納(直線距離 × 1.5)",
  "Consistent ⟹ Admissible (but not vice versa)": "一致 ⟹ 可採納(但反之不然)",
  "Overestimates the true cost — violates admissibility. A* may miss optimal path!":
    "高估了真實成本——違反可採納性。A* 可能錯過最優路徑!",
  "Euclidean distance to goal. Admissible and consistent for grid movement.":
    "到目標的歐氏距離。對格狀移動是可採納且一致的。",
  "Sum of row+col distances. Admissible for 4-directional grid, consistent.":
    "行距離與列距離之和。對四方向格狀移動是可採納且一致的。",

  // 描述
  "Slide tiles to solve · Scramble for a new puzzle · BFS finds optimal solution":
    "滑動方塊求解 · 打亂換新題 · BFS 找到最優解",
  "Slide tiles to solve, or scramble and watch BFS solve it!":
    "滑動方塊求解,或打亂後看 BFS 解它!",
  "Slide tiles on a 3×3 board to reach goal configuration.":
    "在 3×3 盤上滑動方塊以達到目標配置。",
  "Step through BFS expansion — watch the search tree grow":
    "逐步展開 BFS——看著搜尋樹長出來",
  "BFS · DFS · UCS · IDDFS — select start and goal cities, then step or animate":
    "BFS · DFS · UCS · IDDFS——選起點與目標城市,然後單步或動畫播放",
  "Greedy Best-First · A* — heuristic: straight-line distance to Bucharest":
    "貪婪最佳優先 · A*——啟發式:到 Bucharest 的直線距離",
  "Click any cell to move the goal · Compare SLD, Manhattan, and inadmissible heuristics":
    "點任一格移動目標 · 比較直線距離、曼哈頓距離與不可採納啟發式",
  "Explores all nodes at depth d before depth d+1": "在進入深度 d+1 前,先展開深度 d 的所有節點",
  "No solution found within search depth. Try scrambling again.":
    "在搜尋深度內找不到解。再打亂一次試試。",
  "Nodes Expanded (8×8 grid, approx.)": "展開的節點數(8×8 格,約略)",

  // 控制 / 標籤
  "Back to all chapters": "回到所有章節",
  "Select algorithm": "選擇演算法",
  "Animation speed": "動畫速度",
  "Scramble puzzle": "打亂推盤",
  "Solve with BFS": "用 BFS 求解",
  "BFS Solve": "BFS 求解",
  "Reset to start": "重設到起點",
  "Reset solution playback": "重設解答播放",
  "Previous step": "上一步",
  "Next step": "下一步",
  "Step forward": "單步前進",
  "Step back": "單步後退",
  "Jump to end": "跳到結尾",
  "Current path": "目前路徑",
  "Path from Root": "從根節點起的路徑",
  "Running BFS…": "執行 BFS 中…",
  "Already solved!": "已經解好了!",
  "Scrambled! Click \"BFS Solve\" to see the solution.": "已打亂!點「BFS 求解」看解答。",
  "Press play or step forward to start.": "按播放或單步前進開始。",
  "Press ⏩ to start expanding nodes.": "按 ⏩ 開始展開節點。",
  "Reset. Slide tiles or scramble again.": "已重設。滑動方塊或再打亂一次。",
  "Keep going!": "繼續!",
  "Speed": "速度",
  "Step": "單步",
  "goal": "目標",
  "start": "起點",
  "order": "順序",
  "empty": "空",
  "blind": "盲目(無資訊)",

  // Vacuum problem
  "Clean both rooms with a vacuum agent.": "用吸塵器代理人清潔兩個房間。",
  "Agent location × dirt status of each room": "代理人位置 × 每個房間的髒污狀態",
  "Both rooms clean": "兩個房間都乾淨",
  "Only room A clean": "只有 A 房乾淨",
  "Only room B clean": "只有 B 房乾淨",
  "Left, Right, Suck": "左移、右移、吸塵",

  // Romania
  "Find a route between cities in Romania.": "在羅馬尼亞的城市之間找一條路徑。",
  "Drive to adjacent city": "開到相鄰城市",
  "Road distance in km": "公路距離(公里)",
  "Road distance in km": "公路距離(公里)",

  // 8-puzzle
  "Arrangement of 8 tiles + blank on 3×3 grid": "3×3 格上 8 個方塊 + 空格的排列",
  "Standard goal (1-8, blank)": "標準目標(1–8,空格)",
  "Reverse order (8-1, blank)": "反序(8–1,空格)",
  "Tiles in order 1–8, blank at bottom-right": "方塊依序 1–8,空格在右下",
  "blank tile": "空格方塊"
};
