---
id: "178"
slug: three-agent-loops-react-reflect-multi
tag: 代理工程
title: "三種 agent 迴圈：ReAct、Reflection、Multi-Agent——真正的工程單位是『迴圈』不是『模型』"
title_en: "Three Agent Loops: ReAct, Reflection, Multi-Agent — the Unit of Engineering Is the Loop, Not the Model"
title_short: 三種 agent 迴圈
summary: 我的統整觀點:很多人以為「把 agent 做強」等於「換更強的模型」,其實真正的工程單位是迴圈(loop)——你怎麼讓它 think→act→observe 地轉。三種基本迴圈形狀,各解一種失效:①ReAct(Reason+Act)讓模型「邊想邊用工具、看到結果再想下一步」,解的是「閉門空想→幻覺」;②Reflection 讓模型「做完先自我批評、再修一版」,解的是「一次就交、錯了也不知」;③Multi-Agent 把一個大迴圈拆成分工的小迴圈(Planner/Tool/Critic),解的是「一個腦又要規劃又要執行又要審、全攪在一起」。但迴圈越自主,不可預測性越高——所以每種迴圈都要配一個「出口判準」(什麼時候停、怎麼知道對),否則就是空轉燒 token。這正是我四大工程思維裡的 Loop Engineering:內迴圈(任務內自我修正,如 ReAct/Reflection)+外迴圈(跨 session 把教訓沉澱成 SOP)。關鍵不是迴圈多炫,是每個迴圈都有可驗證的收斂條件。ReAct/Reflection/Multi-Agent 的定義與課程對 Agentic Engineering 的框架為該課程教材引據;「迴圈是工程單位、每個迴圈都要有可驗證出口、對應我 Loop Engineering 內外迴圈」之連結為作者原創。
summary_en: "My unifying view: many think 'making an agent stronger' means 'swapping in a stronger model'; the real unit of engineering is the loop — how you make it turn think→act→observe. Three basic loop shapes, each fixing one failure: (1) ReAct (Reason+Act) lets the model 'think, use a tool, see the result, then think the next step' — fixing 'armchair reasoning → hallucination'; (2) Reflection makes the model 'self-critique then revise' — fixing 'one-shot delivery, wrong and unaware'; (3) Multi-Agent splits one big loop into specialized small loops (Planner/Tool/Critic) — fixing 'one brain planning + executing + reviewing all tangled together'. But the more autonomous the loop, the more unpredictable — so every loop needs an exit criterion (when to stop, how to know it's right), else it spins and burns tokens. This is Loop Engineering in my four engineering mindsets: an inner loop (in-task self-correction, e.g. ReAct/Reflection) + an outer loop (distilling lessons into SOPs across sessions). The point isn't how fancy the loop is, it's that every loop has a verifiable convergence condition. The ReAct/Reflection/Multi-Agent definitions and the course's Agentic-Engineering framing are cited from the course material; the 'loop is the unit of engineering / every loop needs a verifiable exit / maps to my inner-and-outer Loop Engineering' thesis is the author's."
links: [171-genai-app-engineering-four-mindsets, 172-deterministic-shell-probabilistic-core, 82-self-refinement-loop-not-self-scoring-gate]
---

## 是什麼 · What it is

**「把 agent 做強」的直覺答案是「換更強的模型」。但這常常不是重點。** 真正的工程單位是**迴圈（loop）**——你怎麼安排它 `think → act → observe` 地轉。模型是零件，迴圈才是機器。三種基本迴圈形狀，各自解掉一種典型失效：

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 340" width="100%" role="img" aria-label="三種agent迴圈:ReAct(reason→act→observe循環,解閉門空想幻覺);Reflection(draft→self-critique→revise,解一次交錯了不知);Multi-Agent(Planner/Tool/Critic分工小迴圈,解一個腦全攪在一起)。每種都要有出口判準(何時停/怎知對)。">
<rect x="0" y="0" width="720" height="340" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">三種迴圈形狀，各解一種失效</text>
<!-- ReAct -->
<rect x="20" y="46" width="216" height="240" rx="12" fill="#12243A" stroke="#5BC0EB" stroke-width="2"/>
<text x="128" y="70" text-anchor="middle" fill="#8FD3F4" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">① ReAct</text>
<text x="128" y="88" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10.5">Reason + Act</text>
<circle cx="128" cy="160" r="54" fill="none" stroke="#5BC0EB" stroke-width="2" stroke-dasharray="4 3"/>
<text x="128" y="138" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">reason</text>
<text x="170" y="166" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">act</text>
<text x="128" y="190" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">observe</text>
<image href="../assets/acro-5a10.png" x="106" y="150" width="44" height="22"/>
<text x="128" y="244" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="10.5" font-weight="700">解：閉門空想→幻覺</text>
<text x="128" y="262" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">邊想邊查、看結果再想</text>
<!-- Reflection -->
<rect x="252" y="46" width="216" height="240" rx="12" fill="#1A2140" stroke="#A78BFA" stroke-width="2"/>
<text x="360" y="70" text-anchor="middle" fill="#C4B5FD" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">② Reflection</text>
<text x="360" y="88" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10.5">自我批評再修</text>
<rect x="300" y="108" width="120" height="26" rx="6" fill="#241A40" stroke="#A78BFA" stroke-width="1.5"/><text x="360" y="125" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="10.5">draft 初稿</text>
<rect x="300" y="146" width="120" height="26" rx="6" fill="#241A40" stroke="#A78BFA" stroke-width="1.5"/><text x="360" y="163" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="10.5">self-critique 批評</text>
<rect x="300" y="184" width="120" height="26" rx="6" fill="#241A40" stroke="#A78BFA" stroke-width="1.5"/><text x="360" y="201" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="10.5">revise 修一版</text>
<line x1="360" y1="134" x2="360" y2="145" stroke="#A78BFA" stroke-width="2" marker-end="url(#ar178)"/><line x1="360" y1="172" x2="360" y2="183" stroke="#A78BFA" stroke-width="2" marker-end="url(#ar178)"/>
<image href="../assets/acro-ikari.png" x="338" y="212" width="44" height="22"/>
<text x="360" y="252" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="10.5" font-weight="700">解：一次交、錯了不知</text>
<text x="360" y="270" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">⚠ 自評≠獨立驗證</text>
<!-- Multi-Agent -->
<rect x="484" y="46" width="216" height="240" rx="12" fill="#2A1620" stroke="#F2C14E" stroke-width="2"/>
<text x="592" y="70" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">③ Multi-Agent</text>
<text x="592" y="88" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10.5">分工的小迴圈</text>
<rect x="516" y="106" width="152" height="24" rx="6" fill="#33240E" stroke="#F2C14E" stroke-width="1.5"/><text x="592" y="122" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="10.5">Planner 規劃</text>
<rect x="516" y="138" width="152" height="24" rx="6" fill="#33240E" stroke="#F2C14E" stroke-width="1.5"/><text x="592" y="154" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="10.5">Tool/Worker 執行</text>
<rect x="516" y="170" width="152" height="24" rx="6" fill="#33240E" stroke="#F2C14E" stroke-width="1.5"/><text x="592" y="186" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="10.5">Critic 審查</text>
<line x1="592" y1="130" x2="592" y2="137" stroke="#F2C14E" stroke-width="2" marker-end="url(#ar178)"/><line x1="592" y1="162" x2="592" y2="169" stroke="#F2C14E" stroke-width="2" marker-end="url(#ar178)"/>
<image href="../assets/acro-manten.png" x="570" y="200" width="44" height="22"/>
<text x="592" y="252" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="10.5" font-weight="700">解：一個腦全攪在一起</text>
<text x="592" y="270" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">規劃／執行／審查分開</text>
<rect x="20" y="300" width="680" height="30" rx="8" fill="#141A33" stroke="#2A3357" stroke-width="1"/>
<text x="360" y="320" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">共同鐵律：每個迴圈都要有「出口判準」——何時停、怎麼知道對（否則空轉燒 token）</text>
<defs><marker id="ar178" markerWidth="8" markerHeight="8" refX="4.5" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#8892b0"/></marker></defs>
</svg>
<figcaption>↑ ① <strong>ReAct</strong>（reason→act→observe 循環）解「閉門空想→幻覺」——邊想邊用工具、看到結果再想下一步（5A10 取料查證）。② <strong>Reflection</strong>（draft→自我批評→修）解「一次就交、錯了也不知」——但自評≠獨立驗證（IKARI 把關）。③ <strong>Multi-Agent</strong>（Planner/Tool/Critic）解「一個腦又規劃又執行又審、全攪在一起」——分工（Manten 執行）。共同鐵律：每個迴圈都要有可驗證的出口判準。<span class="en">(1) ReAct (reason→act→observe) fixes armchair reasoning→hallucination — think, use a tool, see the result, think the next step. (2) Reflection (draft→self-critique→revise) fixes one-shot delivery — but self-critique ≠ independent verification. (3) Multi-Agent (Planner/Tool/Critic) fixes one-brain-does-everything via division of labour. Iron rule: every loop needs a verifiable exit criterion.</span></figcaption>
</figure>

| 迴圈 | 一句話 | 解掉的失效 | 出口判準（怎麼知道該停） |
|---|---|---|---|
| **ReAct** | 邊想邊用工具，看結果再想下一步 | 閉門空想 → 幻覺 | 拿到足夠證據／工具回報達標／步數上限 |
| **Reflection** | 做完先自我批評，再修一版 | 一次就交、錯了不知 | 修正收斂（沒新問題）或達外部驗收標準 |
| **Multi-Agent** | 拆成 Planner／Tool／Critic 分工 | 一個腦全攪在一起 | Critic 通過＋計畫項目全完成 |

::: en
**The intuitive answer to "make the agent stronger" is "swap in a stronger model" — often not the point.** The real unit of engineering is the **loop** — how you arrange `think → act → observe`. The model is a part; the loop is the machine. Three basic shapes, each fixing a failure: **ReAct** (reason→act→observe) fixes armchair reasoning→hallucination; **Reflection** (draft→self-critique→revise) fixes one-shot delivery; **Multi-Agent** (Planner/Tool/Critic) fixes one-brain-does-everything. But the more autonomous the loop, the more unpredictable — so **every loop needs an exit criterion** (when to stop, how to know it's right), else it spins and burns tokens.
:::

::: src
出處 Source：ReAct(Reason+Act)、Reflection、Multi-Agent 三種 agent 架構/工作流,以及「Agentic Engineering＝人類高階指導+判斷+監督而非全自動」「開發者從碼農轉為架構師/orchestrator」「可觀測性與防禦性設計」等框架,引據自 TAICA 跨校課・成大 莊坤達「生成式 AI 應用系統與工程」W3「From Agentic Product to Agentic Engineering」(含 Agent 架構設計 ReAct/Reflection/Multi-Agent、Karpathy 編碼三時代)與 W5「Practice of Agentic Coding」公開教材(github.com/ktchuang/TAICA_AIASE2026)。ReAct 為 Yao et al. 2022、Reflexion 為 Shinn et al. 2023 之學界概念,此處採其通用定義。本卡僅引架構概念作佐證,未複製教材內文。「迴圈(而非模型)才是工程單位、每個迴圈都要有可驗證的出口判準、三迴圈對應作者四大工程思維中的 Loop Engineering(內迴圈任務內自我修正+外迴圈跨 session 沉澱 SOP)、Reflection 自評≠獨立驗證」之論述組織,為作者(Emma)原創教學設計。萌蝦家族為作者自有品牌角色之比喻。The ReAct/Reflection/Multi-Agent patterns and the Agentic-Engineering framing are cited from the public TAICA/NCKU AIASE W3+W5 material (ReAct: Yao et al. 2022; Reflexion: Shinn et al. 2023 — common definitions). The 'loop is the unit of engineering / every loop needs a verifiable exit / maps to the author's inner-and-outer Loop Engineering' thesis is the author's.
:::

---

**動手玩：給一個失效場景，挑最對症的迴圈**——

<figure class="lesson-hero" style="margin:10px 0">
<div id="lp178" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：這個毛病，該用哪種迴圈？</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: match the failure to the loop</div>
<div id="lp178-chips" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:12px"></div>
<div id="lp178-panel" style="background:#1A2140;border-radius:10px;padding:14px;min-height:150px"></div>
</div>
<script>
(function(){
  var T=[
    {n:"它不查資料、憑記憶瞎掰一個 API 參數",ans:"ReAct",col:"#5BC0EB",note:"典型幻覺=閉門空想。用 ReAct:讓它先 act(查官方文件/跑一次看報錯)再 reason 下一步,用『觀察到的事實』取代『腦補』。出口判準:工具回報證實參數存在。"},
    {n:"它一次就把答案交出來，常有低級錯但自己沒發現",ans:"Reflection",col:"#A78BFA",note:"一次交、錯了不知。用 Reflection:做完先自我批評(有沒有漏邊界?跟 spec 對得上嗎?)再修一版。⚠️但自評有天花板——高風險時 Reflection 不能取代獨立驗證(見卡82/172),要配外部 checker。出口判準:修到不再冒新問題、或過外部驗收。"},
    {n:"同一個模型又要規劃又要寫又要自己審，審查形同虛設",ans:"Multi-Agent",col:"#F2C14E",note:"一個腦全攪在一起,球員兼裁判。用 Multi-Agent 把迴圈拆開:Planner 規劃、Tool/Worker 執行、Critic 獨立審查(不同 context 甚至不同模型)。出口判準:Critic 通過+計畫項目全完成。這也呼應『不可自評』。"},
    {n:"它陷進無止境的來回，一直改一直試、永遠不收斂、token 狂燒",ans:"出口判準",col:"#34C759",note:"這不是缺某種迴圈,是缺『出口判準』!任何迴圈沒有收斂條件(步數上限/證據達標/Critic 通過)都會空轉。迴圈的工程重點從來不是轉得多炫,是何時該停、怎麼知道對。"}
  ];
  var chips=document.getElementById("lp178-chips"), panel=document.getElementById("lp178-panel"); var cur=0;
  function render(){
    var t=T[cur];
    panel.innerHTML=
      '<div style="font-size:14px;font-weight:700;line-height:1.5">毛病：'+t.n+'</div>'+
      '<div style="margin:12px 0;font-size:20px;font-weight:700;color:'+t.col+'">→ '+t.ans+'</div>'+
      '<div style="font-size:13px;line-height:1.65;color:#E8ECF7">'+t.note+'</div>';
  }
  T.forEach(function(t,i){
    var b=document.createElement("button"); b.type="button"; b.textContent=t.ans;
    b.style.cssText="padding:7px 12px;border:2px solid #2A3357;border-radius:16px;background:#141A33;color:#F5F7FC;font-weight:700;cursor:pointer;font-size:11.5px;font-family:Helvetica,Arial,sans-serif";
    b.onclick=function(){ cur=i; Array.prototype.forEach.call(chips.children,function(x,j){ x.style.background=(j===i)?T[j].col:"#141A33"; x.style.color=(j===i)?"#0F1535":"#F5F7FC"; }); render(); };
    chips.appendChild(b);
  });
  chips.children[0].style.background=T[0].col; chips.children[0].style.color="#0F1535"; render();
})();
</script>
<figcaption>↑ 點不同毛病：瞎掰→ReAct（邊查邊想）；一次交錯了不知→Reflection（但自評有天花板）；球員兼裁判→Multi-Agent（獨立 Critic）；永遠不收斂→其實缺的是「出口判準」。<span class="en">Click a failure: fabricating → ReAct; one-shot-and-unaware → Reflection (but self-critique has a ceiling); player-and-referee → Multi-Agent (independent Critic); never converges → what's actually missing is an exit criterion.</span></figcaption>
</figure>

## 為什麼重要 · Why it matters

**第一：迴圈是工程單位，不是模型。** 這是整張卡的骨。<code>[[171-genai-app-engineering-four-mindsets]]</code> 把 Loop Engineering 列為四大工程思維之一是有原因的——換更強的模型只是換零件，但一個設計粗糙的迴圈（沒工具、不反思、不分工）給它再強的模型也救不了；一個設計好的迴圈，中等模型也能穩定交付。你要工程的是「它怎麼轉」，不是「它多聰明」。

**第二：三種迴圈對應我 Loop Engineering 的內／外迴圈。** ReAct 和 Reflection 是**內迴圈**——在一個任務「之內」自我修正（邊做邊查、做完自評再修）。Multi-Agent 則是把內迴圈拆成分工。而我框架裡還有一層**外迴圈**：跨 session 把這次踩的坑、學到的判準，沉澱成下次的 SOP／記憶（<code>[[82-self-refinement-loop-not-self-scoring-gate]]</code> 講的就是這種「精煉而非自評打分」）。內迴圈讓單次任務收斂，外迴圈讓系統越用越聰明。

**第三：每個迴圈都要有可驗證的出口，否則就是昂貴的空轉。** 迴圈越自主，越可能原地打轉、一直燒 token。所以工程重點永遠是收斂條件：ReAct 要有「證據夠了就停」、Reflection 要有「改到不冒新問題或過外部驗收」、Multi-Agent 要有「Critic 通過」。而且 Reflection 的自我批評有天花板——**自評不等於獨立驗證**（<code>[[172-deterministic-shell-probabilistic-core]]</code>）；高風險任務的 Critic 要獨立、不能球員兼裁判。迴圈不是越炫越好，是每一圈都知道何時停、怎麼知道對。

::: en
**First: the loop is the unit of engineering, not the model.** Card 171 lists Loop Engineering as one of the four mindsets for a reason — a stronger model just swaps a part, but a crudely designed loop (no tools, no reflection, no division of labour) can't be saved by any model, while a well-designed loop delivers reliably even with a mid model. Engineer *how it turns*, not *how smart it is*. **Second: the three loops map to my inner/outer Loop Engineering.** ReAct and Reflection are the *inner loop* — self-correction *within* one task. Multi-Agent splits that inner loop by role. My framework adds an *outer loop*: distilling this run's pitfalls and criteria into next time's SOP/memory (card 82: refinement, not self-scoring). The inner loop converges a task; the outer loop makes the system smarter with use. **Third: every loop needs a verifiable exit, else it's expensive spinning.** The more autonomous, the more it can loop in place and burn tokens — so the engineering is always the convergence condition: ReAct "stop when evidence suffices," Reflection "revise until no new problems / passes external acceptance," Multi-Agent "Critic approves." And Reflection's self-critique has a ceiling — self-critique ≠ independent verification (card 172); a high-stakes Critic must be independent, not player-and-referee. A loop isn't better for being fancier; it's better when every turn knows when to stop and how to know it's right.
:::

## 練習題 · Practice

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz178" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：一個高風險任務，為什麼 Reflection 迴圈還不夠？</div>
<div id="qz178-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz178-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz178-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="情境：agent 要產一份對外的法遵報告(錯了代價很高)。你已加了 Reflection 迴圈——它做完會自我批評、再修一版。為什麼這樣還不夠穩？最該補什麼？";
  var OPT=[
    "補一個獨立的 Critic（不同 context／不同模型）＋可機器判的外部驗收標準；Reflection 的自評有天花板，不能球員兼裁判",
    "不用補，Reflection 已經會自我批評，模型自己檢查過就夠了",
    "換成最強最貴的模型，模型夠強就不會錯，迴圈設計不重要",
    "多跑幾輪 Reflection，反省越多次一定越正確"
  ]; var ANS=0;
  var EXP="【正解】A。Reflection 是『同一個腦自己批評自己』——它的盲點(漏想的邊界、系統性偏誤)往往自評也看不到,這就是『自評≠獨立驗證』的天花板(卡82/172)。高風險任務要補:①獨立的 Critic(不同 context 甚至不同模型,才跳得出原本的盲點)、②機器可判的外部驗收標準(給客觀的尺,不靠感覺)。這等於把 Reflection 內迴圈升級成 Multi-Agent 的獨立審查,並接上『不可自評』原則。B 錯在把自評當驗證——球員兼裁判,盲點照樣漏。C 錯在以為『換強模型』能取代迴圈設計:再強的模型自評仍有系統盲點,且高風險下你需要的是可驗證性不是賭運氣(呼應卡171『迴圈才是工程單位』)。D 錯在以為反省次數=正確性:沒有獨立出口判準,多跑只是把同一個盲點反覆確認、還燒更多 token。口訣:內迴圈自評收斂,高風險要外迴圈/獨立 Critic 把關。";
  var qEl=document.getElementById("qz178-q"), oEl=document.getElementById("qz178-opts"), eEl=document.getElementById("qz178-exp");
  qEl.innerHTML=Q; var done=false;
  OPT.forEach(function(txt,idx){
    var b=document.createElement("button");
    b.type="button"; b.innerHTML=String.fromCharCode(65+idx)+". "+txt;
    b.style.cssText="text-align:left;padding:9px 12px;border:none;border-radius:8px;background:#2A3357;color:#F5F7FC;font-weight:700;cursor:pointer;font-family:Helvetica,Arial,sans-serif;font-size:13px;line-height:1.5";
    b.onclick=function(){
      if(done)return; done=true; var ok=(idx===ANS);
      b.style.background=ok?"#34C759":"#E74238"; b.style.color=ok?"#0F1535":"#FFFFFF";
      if(!ok){oEl.children[ANS].style.background="#34C759"; oEl.children[ANS].style.color="#0F1535";}
      eEl.innerHTML='<span style="color:'+(ok?"#34C759":"#F2C14E")+';font-weight:700">'+(ok?"答對了！":"再想想，看解析：")+'</span><br>'+EXP;
    };
    oEl.appendChild(b);
  });
})();
</script>
<figcaption>↑ 點一個選項即時對錯＋解析。口訣：內迴圈（ReAct／Reflection）讓單次任務收斂；高風險要補獨立 Critic ＋機器可判的外部驗收（自評≠獨立驗證）。<span class="en">Click for feedback; the maxim: inner loops (ReAct/Reflection) converge a single task; high-stakes work needs an independent Critic + machine-checkable external acceptance (self-critique ≠ independent verification).</span></figcaption>
</figure>

## 一句話帶走 · One line to take away

**把 agent 做強的重點不是換更強的模型，是設計它的迴圈（think→act→observe）。三種基本形狀各解一種失效：ReAct（邊想邊用工具）治閉門空想的幻覺、Reflection（做完自我批評再修）治一次交錯了不知、Multi-Agent（Planner／Tool／Critic 分工）治一個腦全攪在一起。它們對應我 Loop Engineering 的內迴圈（任務內自我修正）＋外迴圈（跨 session 把教訓沉澱成 SOP／記憶）。鐵律：每個迴圈都要有可驗證的出口判準（何時停、怎麼知道對），否則就是昂貴的空轉；而 Reflection 的自評有天花板——高風險任務要配獨立 Critic，自評不等於獨立驗證。模型是零件，迴圈才是機器。**

::: en
**Making an agent stronger isn't about a stronger model — it's about designing its loop (think→act→observe). Three basic shapes each fix a failure: ReAct (think-while-using-tools) cures armchair hallucination; Reflection (self-critique then revise) cures one-shot-and-unaware; Multi-Agent (Planner/Tool/Critic) cures one-brain-does-everything. They map to my Loop Engineering: an inner loop (in-task self-correction) + an outer loop (distilling lessons into SOPs/memory across sessions). Iron rule: every loop needs a verifiable exit criterion (when to stop, how to know it's right), else it's expensive spinning; and Reflection's self-critique has a ceiling — high-stakes work needs an independent Critic, because self-critique ≠ independent verification. The model is a part; the loop is the machine.**
:::
