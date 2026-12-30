---
id: "171"
slug: genai-app-engineering-four-mindsets
tag: 代理工程
title: "GenAI 應用工程全景：用『四大工程思維』讀懂一門真實課程——Prompt → Context → Harness → Loop"
title_en: "The GenAI App-Engineering Landscape: Reading a Real Course Through 'Four Engineering Mindsets' — Prompt → Context → Harness → Loop"
title_short: GenAI工程四思維
summary: 我的統整觀點:「生成式 AI 應用工程」看起來是一長串技術名詞(RAG、MCP、MLOps、SDD、token 經濟…),但它們不是並列的清單,而是一座分層槓桿階梯——Prompt(把需求講清楚)→ Context(決定模型眼前看得到什麼)→ Harness(給 agent 能安全可觀測地動手的裝備)→ Loop(讓系統自己變好:內迴圈任務內自我修正＋外迴圈跨 session 沉澱成 SOP)。越往上，一次投資回報越久、槓桿越大。這張卡拿一門真實的 GenAI 應用工程課(TAICA 跨校課・成大莊坤達 AIASE)當佐證:它的每一週與每一份作業，其實都恰好落在這四層的某一層——用這個框架一讀，整門課從「名詞清單」變成「一條能力成長路徑」。並用萌蝦家族(各自醒來失憶、靠共享記憶接回進度；守門蝦先過閘才動手；踩過的坑寫回共用筆記全家不再重踩)把四層演成生活化例子。四大思維框架與「分層槓桿階梯」讀法為作者原創；概念源流引據 yyttcc Agent/Context-Window 科普；TAICA 課程週次/作業僅作「真實課程確實在教這些」的引據，非骨架，且不涉個人系統實作細節。
summary_en: "My unifying view: 'GenAI application engineering' looks like a long list of jargon (RAG, MCP, MLOps, SDD, token economy…), but these aren't a flat list — they're a layered leverage ladder: Prompt (state the need clearly) → Context (decide what the model can see) → Harness (equip the agent to act safely and observably) → Loop (make the system improve itself: an inner loop of in-task self-correction plus an outer loop that sediments lessons into SOPs across sessions). The higher you go, the longer a single investment pays off and the greater the leverage. This card uses a real GenAI-app-engineering course (the cross-school TAICA course, NCKU Prof. Kun-Ta Chuang's AIASE) as evidence: every week and every assignment lands on one of these four layers — read through this lens, the whole course turns from a 'jargon list' into a 'capability growth path.' The crayfish family makes each layer concrete (each wakes up amnesiac and recovers progress from shared memory; the guard crayfish passes a gate before acting; a pitfall once hit gets written back to shared notes so nobody repeats it). The four-mindsets framework and the 'layered leverage ladder' reading are the author's; the concept lineage is cited to yyttcc's agent/context-window explainer; the TAICA weeks/assignments are cited only as evidence that a real course does teach these — not as the backbone — and no personal-system implementation details are exposed."
links: [170-lossless-ir-db-compression, 01-rag-faithfulness, 88-rag-faithfulness-not-stuffing]
---

## 是什麼 · What it is

**「生成式 AI 應用工程」乍看是一長串名詞**——RAG、MCP、MLOps、SDD、token 經濟、multi-agent……初學者最常見的錯覺，是把它當成「要背的清單」。**但它其實是一座分層槓桿階梯**：四種工程思維，一層疊一層，越往上一次投資回報越久、槓桿越大。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 420" width="100%" role="img" aria-label="四大工程思維分層槓桿階梯:地基Prompt(把需求講清楚)→Context(決定模型看得到什麼)→Harness(給agent安全動手的裝備)→頂層Loop(讓系統自己變好)。越往上槓桿越大、回報越久。">
<rect x="0" y="0" width="720" height="420" rx="16" fill="#0F1535"/>
<text x="360" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="17" font-weight="700">四大工程思維＝一座分層槓桿階梯（不是並列清單）</text>
<!-- Loop top -->
<rect x="150" y="50" width="420" height="72" rx="10" fill="#2A1830" stroke="#A78BFA" stroke-width="2"/>
<text x="170" y="76" fill="#C9B6FF" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">④ Loop　讓系統「自己變好」</text>
<text x="170" y="100" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12">內迴圈：任務內自檢→修正　｜　外迴圈：把教訓沉澱成 SOP/skill</text>
<image href="../assets/acro-manten.png" x="516" y="84" width="44" height="30"/>
<!-- Harness -->
<rect x="110" y="134" width="500" height="72" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="130" y="160" fill="#7FB8F0" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">③ Harness　給 agent 能「安全動手」的裝備</text>
<text x="130" y="184" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12">工具/技能・子代理・權限閘門・連接協定(MCP/ADK/A2A)・可觀測/防禦性</text>
<image href="../assets/acro-ikari.png" x="556" y="168" width="44" height="30"/>
<!-- Context -->
<rect x="70" y="218" width="580" height="72" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="90" y="244" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">② Context　決定「模型眼前看得到什麼」</text>
<text x="90" y="268" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12">檢索(RAG)・記憶(memory)・token 預算——把對的資料在對的時刻放進有限的窗口</text>
<image href="../assets/acro-5a10.png" x="596" y="252" width="44" height="30"/>
<!-- Prompt base -->
<rect x="30" y="302" width="660" height="72" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="50" y="328" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">① Prompt　把需求「講清楚」（地基）</text>
<text x="50" y="352" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12">用結構化語言(Markdown)當人機溝通協定；是 Context 的特例，改輸入即改輸出</text>
<!-- leverage arrow -->
<line x1="705" y1="360" x2="705" y2="70" stroke="#FFD166" stroke-width="3" marker-end="url(#ar171)"/>
<defs><marker id="ar171" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#FFD166"/></marker></defs>
<text x="712" y="220" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="11" transform="rotate(90 712 220)" text-anchor="middle">槓桿越大・回報越久</text>
<text x="360" y="402" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">往上一層，不是「更難的 prompt」，是換一種更高槓桿的思維</text>
</svg>
<figcaption>↑ <strong>四大工程思維＝分層槓桿階梯</strong>：① <strong>Prompt</strong>（地基）把需求講清楚、改輸入即改輸出；② <strong>Context</strong> 決定模型眼前看得到什麼（RAG／memory／token 預算）；③ <strong>Harness</strong> 給 agent 能安全、可觀測地動手的裝備（工具・子代理・權限閘門・MCP/ADK/A2A）；④ <strong>Loop</strong> 讓系統自己變好（內迴圈自檢修正＋外迴圈沉澱 SOP）。<strong>越往上，一次投資回報越久、槓桿越大</strong>——往上一層不是「更難的 prompt」，是換一種更高槓桿的思維。三隻蝦分站其位：5A10＝Context 的取料者、IKARI＝Harness 的守門者、Manten＝Loop 的沉澱者。<span class="en">The four mindsets are a layered leverage ladder: Prompt (base, state the need), Context (what the model sees), Harness (equip it to act safely/observably), Loop (make it self-improve). The higher you go, the longer one investment pays off — going up isn't "a harder prompt," it's a higher-leverage mindset.</span></figcaption>
</figure>

**用這把尺量一門真實的課，名詞清單就變成一條路徑。** 下面這門 TAICA 跨校課（成大 莊坤達「生成式 AI 應用系統與工程」AIASE，114-2）——它的每一週、每一份作業，其實都恰好落在四層的某一層：

| 思維層 | 我的一句話定義 | 這門真實課程對應（引據） | 槓桿 |
|---|---|---|---|
| ① Prompt | 把需求講清楚、改輸入即改輸出 | W1「Markdown 作為 AI 溝通語言」・HW1 Markdown 創作・Prompt 優化・多輪對話設計 | 低 |
| ② Context | 決定模型眼前看得到什麼 | W6 RAG・HW3「Build Your Personal RAG」・HW4「Memory Engineering：Capture/Store/Retrieve/Inject」・W8 Token 經濟 | 中 |
| ③ Harness | 給 agent 能安全可觀測動手的裝備 | W5 AGENTS.md／Skill vs Sub-agent／Harness 三支柱／可觀測性防禦性・W7 Agentic Stack(MCP/ADK/A2A)・W3 CI/CD・MLOps | 高 |
| ④ Loop | 讓系統自己變好（內＋外迴圈） | HW2「SDD v1.0→v2.0」(外迴圈沉澱)・W3 ReAct/Reflection(內迴圈)・W5 RPI 工作流／No Vibes Allowed・Final Project(整合迭代) | 最高 |

::: en
**"GenAI application engineering" looks like a jargon list** — RAG, MCP, MLOps, SDD, token economy, multi-agent. The beginner's trap is treating it as a list to memorize. **It's actually a layered leverage ladder** of four engineering mindsets, each stacked on the last, the higher ones paying off longer. Measure a real course with this ruler and the list becomes a path: in the cross-school TAICA course (NCKU Prof. Kun-Ta Chuang's AIASE), every week and assignment lands on one layer — Prompt (W1 Markdown as the AI communication language, HW1), Context (W6 RAG, HW3 Personal RAG, HW4 Memory Engineering, W8 token economy), Harness (W5 AGENTS.md / Skill-vs-Sub-agent / harness pillars / observability, W7 MCP·ADK·A2A, W3 CI/CD·MLOps), Loop (HW2 SDD v1→v2 as the outer loop, W3 ReAct/Reflection as the inner loop, W5 RPI / No Vibes Allowed, the Final Project).
:::

::: src
出處 Source：「四大工程思維(Prompt→Context→Harness→Loop)＝分層槓桿階梯」之框架與讀法為作者(Emma)原創工作框架；概念源流引據 yyttcc 頻道「挺挺」AI Agent／Context-Window 科普講座(YouTube，把 agent 運作拆成六區塊→技能即程式→Context Window 天花板)。被分析的真實課程為 TAICA 跨校課・國立成功大學資訊工程所 莊坤達「生成式 AI 應用系統與工程(AIASE)」114-2 公開課程網頁(github.com/ktchuang/TAICA_AIASE2026)之週次標題與作業主題，僅作「一門真實 GenAI 應用工程課確實在教這些能力」的引據，非本卡骨架；課程教材內文未複製、授課者講義未轉載。萌蝦家族(厲害小龍蝦／滿分級小龍蝦／恆錨)為作者自有品牌角色，用於生活化比喻，不涉任何個人系統實作細節。The four-mindsets framework and the leverage-ladder reading are the author's own working framework; the concept lineage is cited to yyttcc's agent/context-window explainer. The analyzed course is the public TAICA / NCKU AIASE course page (week titles & assignment topics only), cited as evidence that a real course teaches these skills — not as this card's backbone; no lecture material is reproduced. The crayfish family are the author's own brand characters used for analogy, exposing no personal-system internals.
:::

---

**動手玩：點一個思維層，看它的定義、對應到真實課程的哪裡、以及萌蝦家族怎麼在生活裡做它**——

<figure class="lesson-hero" style="margin:10px 0">
<div id="fm171" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：四大工程思維 × 真實課程 × 萌蝦家族</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: pick a layer → definition · where it lands in a real course · how the crayfish family lives it</div>
<div id="fm171-chips" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:12px"></div>
<div id="fm171-panel" style="background:#1A2140;border-radius:10px;padding:14px;min-height:190px"></div>
</div>
<script>
(function(){
  var L=[
    {n:"① Prompt",col:"#F2C14E",def:"把需求講清楚給模型——不只『問得巧』，而是用結構化語言(Markdown)當人機溝通協定。改輸入即改輸出，是最低成本的那層。",
     course:"W1「Markdown 作為 AI 溝通語言」· HW1 Markdown 創作與渲染 · Prompt 優化 · 多輪對話設計",
     shrimp:"5A10 常收到『A』『go』這種單字口令——牠得先把模糊指令補成明確 prompt(結論先講、範圍劃清楚)，才不會埋頭做錯方向。把話講清楚，是一切的地基。"},
    {n:"② Context",col:"#34C759",def:"決定『模型眼前看得到什麼』——用檢索(RAG)、記憶(memory)、token 預算，把對的資料在對的時刻放進有限的 context window。",
     course:"W6 RAG · HW3『Build Your Personal RAG』· HW4『Memory Engineering：Capture→Store→Retrieve→Inject』· W8 Token 經濟",
     shrimp:"蝦家族三隻(5A10、滿分級、恆錨)每次醒來都失憶——靠一座共享記憶庫把『上次做到哪』在開工前撈回眼前。這就是 Capture→Store→Retrieve→Inject 的生活版：記得，不是靠腦，是靠把對的東西放進眼前。"},
    {n:"③ Harness",col:"#1E88E5",def:"給 agent 一套能安全、可觀測地『動手』的裝備——工具/技能、子代理、權限閘門、連接協定(MCP/ADK/A2A)、防禦性設計。讓它從『只能動口』變成能自主完成任務。",
     course:"W5 AGENTS.md／Skill vs Sub-agent／Harness 三支柱／可觀測性防禦性 · W7 Agentic Stack(MCP·ADK·A2A) · W3 CI/CD·MLOps",
     shrimp:"守門蝦 IKARI 負責『動手之前先過閘』：要寄出去、要刪東西、碰敏感資料，先停下來確認。harness 不是讓蝦更會講話，是讓牠動手時不闖禍、出事可追溯——能力要配得上韁繩。"},
    {n:"④ Loop",col:"#A78BFA",def:"讓系統『自己變好』：內迴圈(單一任務內 自檢→修正，如 Maker/Checker)＋外迴圈(跨 session 把教訓沉澱成 SOP/skill，不再重蹈覆轍)。槓桿最大的一層。",
     course:"HW2『SDD v1.0→v2.0』(外迴圈沉澱規格) · W3 ReAct/Reflection(內迴圈自我修正) · W5 RPI 工作流／No Vibes Allowed · Final Project(整合迭代)",
     shrimp:"家族中一隻蝦踩過『雲端授權每隔幾天就失效』的坑——牠把『改成長期有效、失敗要報錯別靜默』寫回共用筆記。下次全家族醒來都不再重踩。外迴圈的魔力：一次的錯，變成永久的 SOP。"}
  ];
  var chips=document.getElementById("fm171-chips"), panel=document.getElementById("fm171-panel"); var cur=0;
  function render(){
    var l=L[cur];
    panel.innerHTML=
      '<div style="font-size:17px;font-weight:700;color:'+l.col+'">'+l.n+'</div>'+
      '<div style="margin-top:8px;font-size:13px;line-height:1.65;color:#F5F7FC">'+l.def+'</div>'+
      '<div style="margin-top:12px;font-size:12px;color:#8892b0;font-weight:700">真實課程對應（引據）</div>'+
      '<div style="font-size:12px;line-height:1.6;color:#C8D0E8;font-family:monospace">'+l.course+'</div>'+
      '<div style="margin-top:12px;font-size:12px;color:'+l.col+';font-weight:700">萌蝦家族怎麼做（生活例）🦐</div>'+
      '<div style="font-size:13px;line-height:1.65;color:#E8ECF7">'+l.shrimp+'</div>';
  }
  L.forEach(function(l,i){
    var b=document.createElement("button"); b.type="button"; b.textContent=l.n;
    b.style.cssText="padding:7px 14px;border:2px solid "+l.col+";border-radius:16px;background:#141A33;color:#F5F7FC;font-weight:700;cursor:pointer;font-size:12px;font-family:Helvetica,Arial,sans-serif";
    b.onclick=function(){ cur=i; Array.prototype.forEach.call(chips.children,function(c,j){ c.style.background=(j===i)?L[j].col:"#141A33"; c.style.color=(j===i)?"#0F1535":"#F5F7FC"; }); render(); };
    chips.appendChild(b);
  });
  chips.children[0].style.background=L[0].col; chips.children[0].style.color="#0F1535"; render();
})();
</script>
<figcaption>↑ 點四個思維層比較：每層給「我的定義 ＋ 這門真實課程對應到哪 ＋ 萌蝦家族的生活演練」。注意顏色＝階梯層級（黃 Prompt→綠 Context→藍 Harness→紫 Loop）。<span class="en">Click the four layers: each gives my definition, where it lands in the real course, and a crayfish-family real-life enactment. Colors = ladder level (yellow Prompt → green Context → blue Harness → purple Loop).</span></figcaption>
</figure>

## 為什麼重要 · Why it matters

**第一：框架讓你「學一門課」變成「爬一座梯」。** 沒有這把尺，一門 GenAI 應用課就是 RAG、MCP、MLOps、SDD 一堆名詞平鋪，學完還是不知道彼此關係。有了分層槓桿階梯，你一眼看出：HW1 在打地基(Prompt)、HW3/HW4 在練 Context、W5/W7 在搭 Harness、HW2 與 Final 在收 Loop——**每個作業都知道自己在練哪一塊肌肉、為什麼排在這個順序**。這就是「分析評估整合運用」真正的意思：不是記住課綱，是看穿課綱背後的能力結構。

**第二：槓桿往上走，才是這門學問的重點。** 多數人卡在 Prompt 層(一直調提示詞)，但回報最久的是上面兩層。<code>[[170-lossless-ir-db-compression]]</code> 就是一個 Context 層的例子：決定「向量索引怎麼壓」直接影響「模型檢索時眼前看得到什麼」，而這又回扣 <code>[[01-rag-faithfulness]]</code>／<code>[[88-rag-faithfulness-not-stuffing]]</code> 的忠實度——**Context 工程沒做好，再強的 Prompt 也救不回「它根本沒看到對的資料」**。Loop 層(把教訓沉澱成 SOP)更是複利：一次的除錯，若只修當下就是線性，若寫回 skill/memory 就全家族永久受益。

**第三：萌蝦家族是這套框架的活證明。** 三隻蝦每次醒來失憶，卻能接續工作——靠的正是 Context(共享記憶撈回進度)＋Harness(守門蝦先過閘才動手)＋Loop(踩過的坑寫回共用筆記)。把抽象的工程思維活成日常，你會發現：**好的 agent 不是模型更聰明，是這四層工程搭得更穩。** 這也正是這門課(以及這個講義站)真正想傳的——GenAI 應用的競爭力在工程與治理，不在 prompt 小聰明。

::: en
**First: the framework turns "taking a course" into "climbing a ladder."** Without the ruler, a GenAI course is a flat pile of RAG/MCP/MLOps/SDD. With the leverage ladder you see at a glance which muscle each assignment trains and why it's ordered so — that's what "analyze, evaluate, integrate, apply" really means: not memorizing a syllabus but seeing the capability structure behind it. **Second: moving up the leverage is the whole point.** Most people stall at the Prompt layer; the longest payoff is higher up. Card 170 is a Context-layer example: how you compress the vector index directly shapes what the model can see at retrieval, looping back to the faithfulness of cards 01/88 — bad Context engineering can't be rescued by a clever Prompt if the right evidence never entered the window. The Loop layer compounds: a debug fixed only in place is linear; written back to a skill/memory it benefits the whole family forever. **Third: the crayfish family is living proof.** Three crayfish wake amnesiac yet continue work — via Context (shared memory recovers progress), Harness (the guard passes a gate before acting), and Loop (pitfalls written back to shared notes). A good agent isn't a smarter model; it's these four engineering layers built more solidly — which is exactly what this course (and this lesson site) means to convey: the edge in GenAI applications is engineering and governance, not prompt tricks.
:::

## 練習題 · Practice

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz171" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：這份作業在練哪一層肌肉？</div>
<div id="qz171-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz171-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz171-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="一門 GenAI 應用課的作業 HW4 叫『Memory Engineering for Agents：Capture → Store → Retrieve → Inject』(捕捉→儲存→檢索→注入 agent 的記憶)。用四大工程思維看，它<b>主要</b>在練哪一層？為什麼不是 Prompt？";
  var OPT=[
    "Context 層——記憶的本質就是『決定模型眼前看得到什麼』：把過去的對的資訊，在對的時刻 retrieve 回來、inject 進有限的 context window。它和 RAG 是同一層的兩種取料方式",
    "Prompt 層——因為最後還是要把記憶寫進提示詞裡",
    "Harness 層——因為要寫程式存取資料庫",
    "Loop 層——因為 agent 會一直重複記東西"
  ]; var ANS=0;
  var EXP="【正解】A。Memory Engineering 的四個動詞(Capture/Store/Retrieve/Inject)全都圍繞一件事：<b>控制模型眼前看得到什麼</b>——這正是 Context 工程的定義。它和 RAG(HW3)是同一層的兄弟：RAG 從外部文件取料，memory 從過去經驗取料，兩者都在解『有限 context window 要放什麼』。為什麼不是 Prompt(B)？因為 inject 進去的那段文字雖然長得像 prompt，但工程難點不在『怎麼措辭』，而在『retrieve 到對的、不超預算地放進去』——那是 Context 不是 Prompt(Prompt 是 Context 的特例、最表層)。不是 Harness(C)：用到資料庫是手段，目的仍是供料給模型，不是給 agent『動手做事』的裝備。不是 Loop(D)：記憶被『用來讓系統跨 session 變好』時才碰到 Loop，但 HW4 本身練的是記憶管線(Context)，不是自我修正迴圈。";
  var qEl=document.getElementById("qz171-q"), oEl=document.getElementById("qz171-opts"), eEl=document.getElementById("qz171-exp");
  qEl.innerHTML=Q; var done=false;
  OPT.forEach(function(txt,idx){
    var b=document.createElement("button");
    b.type="button"; b.innerHTML=String.fromCharCode(65+idx)+". "+txt;
    b.style.cssText="text-align:left;padding:9px 12px;border:none;border-radius:8px;background:#2A3357;color:#F5F7FC;font-weight:700;cursor:pointer;font-family:Helvetica,Arial,sans-serif;font-size:13px;line-height:1.5";
    b.onclick=function(){
      if(done)return; done=true;
      var ok=(idx===ANS);
      b.style.background=ok?"#34C759":"#E74238"; b.style.color=ok?"#0F1535":"#FFFFFF";
      if(!ok){oEl.children[ANS].style.background="#34C759"; oEl.children[ANS].style.color="#0F1535";}
      eEl.innerHTML='<span style="color:'+(ok?"#34C759":"#F2C14E")+';font-weight:700">'+(ok?"答對了！":"再想想，看解析：")+'</span><br>'+EXP;
    };
    oEl.appendChild(b);
  });
})();
</script>
<figcaption>↑ 點一個選項即時對錯＋解析。關鍵：分清「長得像 prompt」與「工程難點在哪」——Memory 的難點是取對料、不爆預算，那是 Context 層。<span class="en">Click for instant feedback; the key: separate "looks like a prompt" from "where the engineering is hard" — memory's hard part is retrieving the right thing within budget, which is the Context layer.</span></figcaption>
</figure>

## 一句話帶走 · One line to take away

**生成式 AI 應用工程不是一堆並列名詞，是一座分層槓桿階梯：Prompt(把需求講清楚)→ Context(決定模型眼前看得到什麼)→ Harness(給 agent 能安全可觀測動手的裝備)→ Loop(內迴圈自檢＋外迴圈沉澱 SOP，讓系統自己變好)，越往上一次投資回報越久。拿這把尺量任何一門真實課程，名詞清單就變成能力成長路徑——而萌蝦家族(共享記憶接回進度、守門才動手、踩坑寫回筆記)就是這四層活在日常的樣子。**

::: en
**GenAI application engineering isn't a flat pile of jargon — it's a layered leverage ladder: Prompt (state the need) → Context (what the model sees) → Harness (equip it to act safely/observably) → Loop (inner-loop self-check + outer-loop SOP sedimentation, so the system improves itself), each higher layer paying off longer. Measure any real course with this ruler and the jargon list becomes a capability path — and the crayfish family (shared memory to resume, gate before acting, pitfalls written back) is what those four layers look like lived day to day.**
:::
