/* 中文翻譯字典 — AIMA Ch02 Intelligent Agents (jsurrea viz). */
window.AIMA_I18N = {
  // 章首外殼
  "Intelligent Agents": "智慧代理人",
  "PEAS framework, environment properties, five agent architectures, rationality, and interactive simulations of simple-reflex and model-based vacuum agents.":
    "PEAS 框架、環境性質、五種代理人架構、理性,以及簡單反射與模型式吸塵器代理人的互動模擬。",
  "Vacuum Cleaner World — Simple Reflex": "吸塵器世界——簡單反射",
  // 區塊 / 模組標題
  "Rationality & Performance Measures": "理性與績效測量",
  "PEAS Framework Builder": "PEAS 框架建構器",
  "PEAS framework": "PEAS 框架",
  "Environment Properties": "環境性質",
  "Agent Type Explorer": "代理人類型探索器",
  "Vacuum Cleaner World — Model-Based": "吸塵器世界——模型式",
  "Recommended Architecture": "推薦的架構",
  "Agent architectures": "代理人架構",
  "Internal World Model": "內部世界模型",
  "State / Action Space": "狀態／行動空間",
  "Episode Structure": "情節結構",

  // 代理人類型
  "Simple Reflex Agent": "簡單反射代理人",
  "Model-Based Agent": "模型式代理人",
  "model-based reflex agent": "模型式反射代理人",
  "simple-reflex vacuum agent": "簡單反射吸塵器代理人",
  "Goal-Based Agent": "目標導向代理人",
  "Utility-Based Agent": "效用導向代理人",
  "Learning Agent": "學習型代理人",
  "Agent type": "代理人類型",
  "Agent Count": "代理人數量",
  "Vacuum agent": "吸塵器代理人",
  "rational agent": "理性代理人",
  "Goal-Directed Behaviour": "目標導向行為",
  "Selects actions based solely on the current percept, ignoring history. Uses condition-action rules.":
    "只根據目前的感知選擇動作,忽略歷史。使用條件–動作規則。",
  "Maintains an internal state to track the world. Uses a model of how the world evolves to handle partial observability.":
    "維持一個內部狀態來追蹤世界。用「世界如何演變」的模型來處理部分可觀察性。",
  "Combines world knowledge with goal information, searching or planning to find action sequences that achieve the goal.":
    "結合世界知識與目標資訊,透過搜尋或規劃找出能達成目標的動作序列。",
  "Uses a utility function to measure desirability of states, choosing actions that maximise expected utility when goals conflict.":
    "用效用函數衡量各狀態的可取程度,當目標衝突時選擇能最大化期望效用的動作。",
  "Has a learning element that improves the performance element over time using a critic and problem generator.":
    "擁有學習元件,透過評論者與問題產生器,隨時間改進績效元件。",
  "Utility-Based Agent — uncertainty and sequential decisions demand expected-utility maximisation.":
    "效用導向代理人——不確定性與序列決策要求最大化期望效用。",
  "Goal-Based Agent — sequential decisions require planning ahead to achieve goals.":
    "目標導向代理人——序列決策需要預先規劃以達成目標。",
  "Learning Agent — must discover environment dynamics before it can plan.":
    "學習型代理人——必須先摸清環境動態,才能規劃。",

  // 代理人元件
  "Performance Measure": "績效測量",
  "Performance measure": "績效測量",
  "performance measure": "績效測量",
  "Performance element": "績效元件",
  "Learning Element": "學習元件",
  "Learning element": "學習元件",
  "Problem generator": "問題產生器",
  "Utility function": "效用函數",
  "Utility / Preferences": "效用／偏好",
  "State (internal model)": "狀態(內部模型)",
  "Internal state": "內部狀態",
  "Condition-action rules": "條件–動作規則",
  "Decision-making module": "決策模組",
  "Search / planning": "搜尋／規劃",
  "Prior Knowledge": "先備知識",
  "Prior knowledge": "先備知識",
  "Goal description": "目標描述",
  "Capabilities": "能力",
  "Components": "組件",
  "Agent Believes": "代理人相信",
  "Agent believes": "代理人相信",
  "Available actions": "可用動作",

  // 環境性質(七維度問題)
  "Can the agent access the complete state of the environment at each step?":
    "代理人在每一步能否取得環境的完整狀態?",
  "Fully observable environments eliminate the need for internal state.":
    "完全可觀察的環境,讓內部狀態變得不必要。",
  "Partially observable ones require memory or estimation.":
    "部分可觀察的環境則需要記憶或估計。",
  "Is the environment populated by a single agent, or must the agent account for":
    "環境中只有單一代理人,還是代理人必須考量",
  "other agents whose behavior depends on its own? Multiagent environments may be":
    "行為取決於自己的其他代理人?多代理人環境可能是",
  "competitive, cooperative, or both.": "競爭、合作,或兩者兼具。",
  "Does the agent know the \"laws of physics\" of the environment—the outcomes of all":
    "代理人是否知道環境的「物理法則」——也就是所有",
  "actions? If the environment is unknown, the agent must explore and learn how it works":
    "動作的結果?若環境未知,代理人必須探索並學會它如何運作",
  "In episodic environments each action is independent of past and future actions.":
    "在情節式環境中,每個動作都獨立於過去與未來的動作。",
  "Sequential environments require the agent to consider long-term consequences of actions.":
    "序列式環境要求代理人考量動作的長期後果。",
  "Does the environment change while the agent is deliberating?":
    "當代理人還在思考時,環境是否會改變?",
  "Dynamic environments place time pressure on the agent.":
    "動態環境給代理人帶來時間壓力。",
  "Semidynamic environments change the performance score, not the environment itself.":
    "半動態環境改變的是績效分數,而非環境本身。",
  "Stochastic environments require the agent to reason about probabilities of outcomes.":
    "隨機環境要求代理人推理各結果的機率。",
  "Are the states and actions discrete (finite, enumerable) or continuous":
    "狀態與動作是離散的(有限、可列舉)還是連續的",
  "than discrete ones.": "比離散的更難。",
  "What does the agent know about the world before acting?":
    "代理人在行動前對世界知道些什麼?",
  "What is a rational agent?": "什麼是理性代理人?",
  "How do we score success?": "我們如何為成功評分?",
  "What can the agent actually do?": "代理人實際上能做什麼?",
  "What has the agent observed to date?": "代理人到目前為止觀察到了什麼?",
  "Toggle the 7 properties and see which agent architecture AIMA recommends.":
    "切換這 7 個性質,看看 AIMA 推薦哪種代理人架構。",
  "Fully Observable": "完全可觀察",
  "Partially Observable": "部分可觀察",

  // PEAS 範例
  "Automated Taxi Driver": "自動計程車司機",
  "Automated taxi driver": "自動計程車司機",
  "Taxi Driving": "計程車駕駛",
  "Medical Diagnosis System": "醫療診斷系統",
  "Medical Diagnosis": "醫療診斷",
  "Medical diagnosis system": "醫療診斷系統",
  "Image Analysis System": "影像分析系統",
  "Image Analysis": "影像分析",
  "Internet Shopping Agent": "網路購物代理人",
  "English Language Tutor": "英語家教",
  "Part-Picking Robot": "揀料機器人",
  "Refinery Controller": "煉油廠控制器",
  "Chess-Playing Agent": "下棋代理人",
  "Automated Stock Trader": "自動股票交易員",
  "Email Spam Filter": "電子郵件垃圾過濾器",
  "Crossword Puzzle": "填字遊戲",
  "Recommendation system": "推薦系統",
  "Industrial controller optimising purity, yield, and safety in a chemical plant.":
    "在化工廠中優化純度、產率與安全的工業控制器。",
  "Autonomous vehicle navigating real streets with traffic and pedestrians.":
    "在有車流與行人的真實街道上行駛的自駕車。",
  "Computer-vision system categorising objects in satellite or video feeds.":
    "為衛星或影像串流中的物件分類的電腦視覺系統。",
  "Adaptive tutoring system delivering exercises and feedback to students.":
    "為學生提供練習與回饋的適性教學系統。",
  "Classifier deciding whether each incoming email is spam or legitimate.":
    "判定每封進來的郵件是垃圾郵件還是正常郵件的分類器。",
  "Card game with hidden opponent hands and chance-driven card draws.":
    "對手手牌隱藏、抽牌帶運氣成分的紙牌遊戲。",
  "Diagnostic system selecting tests and treatments for patients.":
    "為病人選擇檢查與治療的診斷系統。",
  "Trading agent placing buy/sell orders in a financial market.":
    "在金融市場下買/賣單的交易代理人。",
  "Board game where dice introduce randomness into each move.":
    "每步都因骰子而帶隨機性的桌遊。",
  "Solver fills in a blank crossword grid with no time limit.":
    "在沒有時間限制下填滿空白填字格的求解器。",
  "Robotic arm placing parts from a conveyor belt into bins.":
    "把輸送帶上的零件放進料箱的機械手臂。",

  // PEAS 細項
  "Comfortable ride": "舒適的乘坐",
  "Safe trip": "安全的行程",
  "Fast arrival": "快速抵達",
  "Legal driving": "合法駕駛",
  "Roads & traffic": "道路與車流",
  "Other vehicles": "其他車輛",
  "Steering wheel": "方向盤",
  "Signal / horn": "方向燈／喇叭",
  "Sonar / LIDAR": "聲納／光達",
  "Camera arrays": "相機陣列",
  "GPS route planner": "GPS 路徑規劃",
  "Correct diagnosis": "正確診斷",
  "Patient well-being": "病人福祉",
  "Minimise cost": "最小化成本",
  "Avoid unnecessary tests": "避免不必要的檢查",
  "Order tests": "開立檢查",
  "Treatment referral": "治療轉介",
  "Print diagnosis": "印出診斷",
  "Lab results": "檢驗結果",
  "Lab equipment": "實驗設備",
  "Vital-sign monitors": "生命徵象監測器",
  "Medical records": "病歷",
  "Medical staff": "醫療人員",
  "Correct object categorisation": "正確的物件分類",
  "Speed of analysis": "分析速度",
  "Image datasets": "影像資料集",
  "Image metadata": "影像中繼資料",
  "Satellite / video feeds": "衛星／影像串流",
  "Pixel data": "像素資料",
  "Varied lighting": "多變的光照",
  "Find best price": "找出最佳價格",
  "User satisfaction": "使用者滿意度",
  "Place orders": "下訂單",
  "Display search results": "顯示搜尋結果",
  "Product databases": "產品資料庫",
  "Online retailers": "線上零售商",
  "Review scrapers": "評論爬蟲",
  "Web crawlers": "網路爬蟲",
  "Internet / APIs": "網際網路／API",
  "User queries": "使用者查詢",
  "User preferences": "使用者偏好",
  "Correct item specification": "正確的品項規格",
  "Win the game": "贏得遊戲",
  "Minimise opponent score": "最小化對手分數",
  "Legal moves only": "只走合法步",
  "Opponent moves": "對手的步",
  "Opponent player": "對手玩家",
  "Chess board": "棋盤",
  "Board state input": "盤面狀態輸入",
  "Move selection display": "選步顯示",
  "Maximize profits": "最大化利潤",
  "Place orders": "下單",
  "Price feeds": "價格資料流",
  "Portfolio manager": "投資組合管理",
  "High recall & precision": "高召回率與精確率",
  "Labelled output": "標註輸出",
  "Keyboard input": "鍵盤輸入",
  "Display / speech": "顯示／語音",
  "Display questions": "顯示題目",
  "Harder poles": "更難的題目",
  "Database updates": "資料庫更新",
  "Send notifications": "發送通知",
  "Alert notifications": "警示通知",

  // Vacuum world
  "Vacuum world state": "吸塵器世界狀態",
  "Vacuum cleaner (simple)": "吸塵器(簡單)",
  "Partially observable vacuum": "部分可觀察的吸塵器",
  "Select initial world state": "選擇初始世界狀態",
  "Both rooms are clean — no action needed.": "兩個房間都乾淨——不需要動作。",
  "what it has seen and doesn't oscillate once it knows both rooms are clean.":
    "它看過的狀態,一旦知道兩個房間都乾淨就不再來回擺盪。",

  // 控制
  "Back to all chapters": "回到所有章節",
  "Select agent": "選擇代理人",
  "Select initial world state": "選擇初始世界狀態",
  "Reset simulation": "重設模擬",
  "Step forward": "單步前進",
  "Step backward": "單步後退",
  "Playback controls": "播放控制",
  "Clock / time controls": "時脈／時間控制",
  "Section navigation": "章節導覽",
  "Initial State": "初始狀態",
  "Score": "分數",
  "Actual": "實際",
  "expected": "期望",
  "score −= 1 per action": "每個動作 score −= 1",
  "King Midas": "邁達斯王",
  "What If": "假設情境",

  // 評分規則說明
  "performance based on available information.": "依可得資訊評量績效。",
  "before it can behave rationally.": "才能表現得理性。"
};
