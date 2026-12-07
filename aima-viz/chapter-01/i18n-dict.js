/* 中文翻譯字典 — AIMA Ch01 Introduction (jsurrea viz).
 * key = 正規化後的英文(decode &amp;、collapse 空白);value = 中文。
 * 由 acrobuster-lessons 加掛,非 jsurrea 上游。aima-viz/i18n.js 讀取本檔做 中/EN 切換。*/
window.AIMA_I18N = {
  // ── 章首 ─────────────────────────────────────────
  "Introduction": "導論",
  "The four approaches to AI, foundations from 8 disciplines, history of AI, the standard model of rational agents, state-of-the-art capabilities, and risks and benefits.":
    "AI 的四種取向、來自 8 門學科的奠基、AI 的歷史、理性代理人的標準模型、最先進的能力,以及風險與效益。",
  "Uses logic and formal rules to model correct reasoning. Rooted in Aristotle's syllogisms and modern mathematical logic — if the premises are true, the conclusion must follow.":
    "用邏輯與形式規則來建模「正確的推理」。根源於亞里斯多德的三段論與現代數理邏輯——前提為真,結論就必然成立。",
  // ── 區塊 / 模組標題 ──────────────────────────────
  "The Four Approaches to AI": "AI 的四種取向",
  "The Foundations of AI": "AI 的奠基學科",
  "AI History Timeline": "AI 歷史時間軸",
  "Standard Agent-Environment Loop": "標準代理人–環境迴圈",
  "Standard Agent-Environment Model Loop": "標準代理人–環境模型迴圈",
  "The State of the Art in AI": "AI 的發展現況",
  "The State of the Art": "發展現況",
  "Risks and Benefits of AI": "AI 的風險與效益",
  "The Value Alignment Problem": "價值對齊問題",
  "Key Contributions": "關鍵貢獻",
  "Environment Updates": "環境更新",
  "Category legend": "類別圖例",
  "Performance vs Humans": "表現 vs 人類",
  "Filter by domain": "依領域篩選",
  "Filter by human comparison": "依與人類比較篩選",
  "Sort capabilities": "排序能力",
  "Back to all chapters": "回到所有章節",

  // ── 四種取向 ─────────────────────────────────────
  "Acting Humanly": "像人地行動",
  "Thinking Humanly": "像人地思考",
  "Acting Rationally": "理性地行動",
  "Thinking Rationally": "理性地思考",
  "The Turing Test approach": "圖靈測試取向",
  "The cognitive modelling approach": "認知建模取向",
  "The \"laws of thought\" approach": "「思維法則」取向",
  "The rational agent approach": "理性代理人取向",
  "A machine passes the Turing Test if an interrogator cannot distinguish it from a human.":
    "若詢問者無法把機器和人類區分開來,機器就通過圖靈測試。",
  "Requires NLP, knowledge representation, automated reasoning, and machine learning.":
    "需要自然語言處理、知識表示、自動推理與機器學習。",
  "This requires understanding how humans actually reason, via cognitive science and neuroscience.":
    "這需要透過認知科學與神經科學,理解人類實際上如何推理。",
  "Systems that think like humans must be able to model human thought processes.":
    "像人一樣思考的系統,必須能模擬人類的思考歷程。",
  "A rational agent acts to achieve the best expected outcome given its percepts and knowledge.":
    "理性代理人依其感知與知識,採取能達成最佳期望結果的行動。",
  "This is the approach adopted by AIMA — broader than \"laws of thought\" and more tractable.":
    "這是 AIMA 採用的取向——比「思維法則」更廣、也更可行。",

  // ── 代理人迴圈 ───────────────────────────────────
  "Agent": "代理人",
  "Environment": "環境",
  "Performance": "績效",
  "Percept (sensors)": "感知(感測器)",
  "Action (actuators)": "行動(執行器)",
  "Play": "播放",
  "Step": "單步",
  "Year": "年份",
  "Examples": "範例",
  "Domain": "領域",
  "Pause auto-play": "暫停自動播放",
  "Auto-play the agent loop": "自動播放代理人迴圈",
  "Step forward through the agent loop": "單步前進代理人迴圈",
  "Reset to initial state": "重設為初始狀態",

  // ── 發展現況:能力 ───────────────────────────────
  "Image Recognition": "影像辨識",
  "Speech Recognition": "語音辨識",
  "Machine Translation": "機器翻譯",
  "Reading Comprehension": "閱讀理解",
  "Autonomous Driving": "自動駕駛",
  "Autonomous vehicles": "自駕車",
  "Skin Cancer Diagnosis": "皮膚癌診斷",
  "Deep Learning Revolution": "深度學習革命",
  "Recommendation systems": "推薦系統",
  "Chatbots / conversational agents": "聊天機器人／對話代理人",
  "Large Language Models": "大型語言模型",
  "Automated theorem provers": "自動定理證明器",
  "Deep Blue / AlphaGo": "深藍／AlphaGo",
  "StarCraft II": "星海爭霸 II",

  // ── 與人類比較的標籤 ─────────────────────────────
  "Exceeds Human": "超越人類",
  "Matches Human": "達到人類水準",
  "Approaching Human": "接近人類",
  "Below Human": "低於人類",
  "Happening Now": "正在發生",
  "No capabilities match the selected filters.": "沒有能力符合所選的篩選條件。",

  // ── 風險 ─────────────────────────────────────────
  "Lethal Autonomous Weapons": "致命自主武器",
  "Biased Decision Making": "有偏差的決策",
  "Mass Surveillance & Manipulation": "大規模監控與操弄",
  "Safety-Critical Failures": "安全關鍵失效",
  "Impact on Employment": "對就業的衝擊",
  "AI-Powered Cybersecurity Threats": "AI 驅動的資安威脅",
  "👑 King Midas Problem": "👑 邁達斯王問題",
  "🦍 Gorilla Problem": "🦍 大猩猩問題",
  "Gorilla Problem": "大猩猩問題",
  "The Standard Model's Flaw": "標準模型的缺陷",
  "No additional risks visible at this capability level.": "此能力等級下沒有額外可見的風險。",
  // NOTE: 不收 "King Midas problem"/"gorilla problem"/"value alignment problem" 這類
  // 小寫短語——它們只出現在夾 <strong> 的組合句中,逐節點翻會造成半中半英,
  // 寧可整句留英文(乾淨)。整句要中文需走 source rebuild。
  "Adjust to see which risks become relevant as AI systems become more capable.":
    "調整滑桿,看看當 AI 系統能力越強時,哪些風險會變得相關。",

  // ── 效益 ─────────────────────────────────────────
  "Freedom from Menial Work": "從瑣碎勞務中解放",
  "Accelerate Scientific Discovery": "加速科學發現",
  "Cure Diseases": "治癒疾病",
  "Combat Climate Change": "對抗氣候變遷",
  "AI can automate repetitive, dangerous, or tedious tasks — freeing humans for creative, social, and high-level cognitive work.":
    "AI 能自動化重複、危險或乏味的工作,讓人類騰出手來做有創意、社會性與高階認知的工作。",

  // ── 時間軸事件 ───────────────────────────────────
  "Dartmouth Workshop — Birth of AI": "達特茅斯研討會——AI 的誕生",
  "First AI Winter Begins": "第一次 AI 寒冬開始",
  "Second AI Winter": "第二次 AI 寒冬",
  "Expert Systems Boom": "專家系統熱潮",
  "Deep Blue Defeats Kasparov": "深藍擊敗卡斯帕洛夫",
  "Deep Blue defeats Kasparov, 1997": "深藍擊敗卡斯帕洛夫,1997",
  "AlphaGo Defeats Lee Sedol": "AlphaGo 擊敗李世乭",
  "AlphaGo defeats Lee Sedol, 2016": "AlphaGo 擊敗李世乭,2016",
  "General Problem Solver (GPS)": "通用問題求解器(GPS)",
  "McCulloch & Pitts Neural Model": "McCulloch & Pitts 神經元模型",
  "Logic Theorist": "邏輯理論家",
  "Lisp & the Logic Theorist": "Lisp 與邏輯理論家",
  "ELIZA (Weizenbaum, 1966)": "ELIZA(Weizenbaum,1966)",

  // ── 奠基學科 ─────────────────────────────────────
  "Computer Engineering": "計算機工程",
  "Control Theory": "控制理論",
  "Select a discipline to explore its impact on AI": "選一個學科,探索它對 AI 的影響",
  "💡 What if this discipline hadn't contributed to AI?": "💡 如果這門學科沒有對 AI 做出貢獻會怎樣?",
  "What if this discipline hadn't contributed to AI?": "如果這門學科沒有對 AI 做出貢獻會怎樣?",

  // ── 長段描述(發展現況/風險/效益) ────────────────
  "AI systems deployed in high-stakes domains (self-driving cars, medical diagnosis, aircraft) can fail catastrophically. The 2018 Uber and 2018 Tesla fatal accidents highlighted challenges in edge-case handling.":
    "部署在高風險領域(自駕車、醫療診斷、航空)的 AI 系統可能災難性地失效。2018 年 Uber 與 Tesla 的致命事故,凸顯了處理邊界案例的難題。",
  "AI systems trained on historical data inherit and can amplify societal biases. Documented cases include discriminatory parole risk scores (COMPAS), biased loan approval systems, and facial recognition errors on darker skin tones.":
    "用歷史資料訓練的 AI 系統會繼承、甚至放大社會偏見。已記錄的案例包括帶歧視的假釋風險評分(COMPAS)、有偏差的貸款核准系統,以及對深膚色辨識錯誤的人臉辨識。",
  "AI-enabled weapons can select and engage targets without human oversight. Their scalability (millions of autonomous drones at low cost) creates unprecedented asymmetric warfare risks. A UN Group of Governmental Experts reached formal stage in 2017.":
    "AI 武器可在無人監督下自行選定並攻擊目標。其可規模化(百萬台低成本自主無人機)帶來前所未有的不對稱戰爭風險。聯合國政府專家小組於 2017 年進入正式階段。",
  "The king wished for everything he touched to turn to gold — achieving his stated goal perfectly, but starving as a result. An AI that optimises the wrong proxy can devastate the thing it was meant to protect.":
    "國王希望他碰到的一切都變成黃金——完美達成了他明說的目標,卻因此餓死。優化了錯誤代理指標的 AI,可能摧毀它原本要保護的東西。",
  "The rational agent model assumes we can fully specify the performance measure. But human values are complex, context-dependent, and partially unknowable — making complete specification impossible.":
    "理性代理人模型假設我們能完整指定績效測量。但人類價值複雜、依脈絡而變、且部分不可知——使得完整指定成為不可能。",
  "Gorillas are not threatened by malice, but by humans who are simply more powerful and pursue different goals. Once a superintelligent AI exists, humanity may be in the same position as gorillas.":
    "大猩猩受到的威脅不是來自惡意,而是來自單純更強大、且追求不同目標的人類。一旦超智慧 AI 出現,人類可能就處在大猩猩的位置。",
  "Automation displaces routine cognitive and manual jobs. While new jobs may emerge, the transition could deepen inequality if the benefits of AI accrue primarily to capital owners and highly skilled workers.":
    "自動化取代了例行的認知與勞力工作。雖然可能出現新職位,但若 AI 的好處主要歸於資本擁有者與高技能工作者,這個轉型可能加深不平等。",
  "AI-powered facial recognition enables authoritarian mass surveillance. Algorithmic recommender systems can amplify political polarisation, spread disinformation, and enable micro-targeted propaganda.":
    "AI 驅動的人臉辨識助長威權式的大規模監控。演算法推薦系統可能放大政治極化、散播不實資訊,並使微定向的宣傳成為可能。",
  "AI diagnostic systems match or exceed specialist physicians in radiology, pathology, and dermatology. Personalised medicine and accelerated drug development could save millions of lives.":
    "AI 診斷系統在放射科、病理科與皮膚科已達到或超越專科醫師。個人化醫療與加速的藥物開發,有望拯救數百萬人的生命。",
  "AI optimises energy grids, improves weather forecasting, accelerates clean energy research, and can reduce emissions in logistics, manufacturing, and agriculture.":
    "AI 優化電網、改善天氣預報、加速潔淨能源研究,並能在物流、製造與農業中減少排放。",
  "AI systems like AlphaFold have already transformed structural biology. AI assists drug discovery, materials science, climate modelling, and mathematics.":
    "像 AlphaFold 這樣的 AI 系統已經改變了結構生物學。AI 協助藥物發現、材料科學、氣候建模與數學。"
};
