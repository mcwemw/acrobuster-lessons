---
id: "176"
slug: skill-vs-subagent
tag: 代理工程
title: "Skill 還是 Sub-Agent？能用 Skill 就不用 Sub-Agent——因為 autonomy 是成本，不是功能"
title_en: "Skill or Sub-Agent? Prefer Skill — Because Autonomy Is a Cost, Not a Feature"
title_short: Skill vs Sub-Agent
summary: 我的統整觀點:要擴充 agent 的能力有兩種模式，很多人預設「開個子代理(sub-agent)最強」，這常常是錯的。判斷只要問一句話:「這個操作需要它自己決定『下一步做什麼』嗎？」不需要→用 Skill(確定性工具/函式，caller 完全掌控、stateless、明確 schema、可驗證性高)；需要自主 plan→act→observe→用 Sub-Agent(有自己的 agentic loop、可持 context、吃自然語言 goal、可驗證性低)。核心設計原則:能用 Skill 就不用 Sub-Agent，因為 Autonomy↑ → Unpredictability↑ → Harness(驗證/防護)成本↑——autonomy 是你要付的成本，不是免費的功能。一個真實案例:YC 總裁的 gstack 用 23 個「純 Markdown」的 skill 組出一支虛擬工程團隊(Think→Plan→Build→Review→Ship)，效果media多代理系統相當，但沒有一個是會自主迴圈的 agent——真正的智慧來自流程編排，不是 agent 自主性。這正是我自己踩過的痛:一個確定性的任務(regex 過濾 log)開了子代理，反而因跨 session 脆弱連死兩次，改回同步腳本一次就過。選錯工具，不是子代理不夠努力。Skill/Sub-Agent 的區分與比較表為該課程教材引據；「autonomy 是成本、能用 Skill 就不用 Sub-Agent」與我的選型教訓之連結為作者原創。
summary_en: "My unifying view: there are two ways to extend an agent's capability, and many default to 'spin up a sub-agent' — often wrong. The decision is one question: does this operation need to decide its own next step? No → use a Skill (deterministic tool/function, caller fully in control, stateless, explicit schema, high verifiability); needs autonomous plan→act→observe → use a Sub-Agent (its own agentic loop, can hold context, takes a natural-language goal, low verifiability). Core principle: prefer Skill over Sub-Agent, because Autonomy↑ → Unpredictability↑ → Harness (verification/guarding) cost↑ — autonomy is a cost you pay, not a free feature. A real case: YC's president's gstack composes a virtual engineering team (Think→Plan→Build→Review→Ship) from 23 pure-Markdown skills, matching multi-agent systems, yet none is a self-looping agent — the real intelligence comes from workflow orchestration, not agent autonomy. This is a pain I hit myself: a deterministic task (regex-filtering a log) run as a sub-agent died twice from cross-session fragility; rewritten as a synchronous script, it passed first try. Wrong tool, not a lazy sub-agent. The Skill/Sub-Agent distinction and comparison table are cited from the course material; the 'autonomy is a cost / prefer Skill' thesis and the link to my own tooling lesson are the author's."
links: [172-deterministic-shell-probabilistic-core, 171-genai-app-engineering-four-mindsets, 175-agentopt-model-routing]
---

## 是什麼 · What it is

**要給 agent 加一個新能力，有兩種模式**——很多人反射性地「開個子代理（sub-agent）去做」，覺得那最強、最彈性。**這常常是錯的，而且很貴。** 判斷其實只要問一句話：

> **「這個操作，需要它自己決定『下一步做什麼』嗎？」**

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 300" width="100%" role="img" aria-label="決策:這操作需要自己決定下一步嗎?不需要→Skill(確定性工具,caller掌控,可驗證性高,harness成本低)。需要→Sub-Agent(自主loop,可持context,可驗證性低,harness成本高)。原則:能用Skill就不用Sub-Agent。">
<rect x="0" y="0" width="720" height="300" rx="16" fill="#0F1535"/>
<text x="360" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">一句話決策：需要自己決定「下一步」嗎？</text>
<rect x="260" y="48" width="200" height="40" rx="20" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="360" y="73" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">需要自主決策嗎？</text>
<!-- no -> skill -->
<line x1="300" y1="88" x2="180" y2="120" stroke="#34C759" stroke-width="2" marker-end="url(#ar176)"/>
<text x="210" y="106" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">不需要</text>
<rect x="30" y="122" width="300" height="150" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="180" y="146" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">Skill（確定性工具）</text>
<g fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11.5"><text x="50" y="170">· caller 完全掌控控制流</text><text x="50" y="192">· stateless、明確 schema（參數）</text><text x="50" y="214">· 純執行，無自主決策</text><text x="50" y="236" fill="#80E0A0">· 可驗證性高、harness 成本低</text></g>
<image href="../assets/acro-ikari.png" x="276" y="238" width="44" height="28"/>
<!-- yes -> subagent -->
<line x1="420" y1="88" x2="540" y2="120" stroke="#E74238" stroke-width="2" marker-end="url(#ar176)"/>
<text x="500" y="106" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">需要</text>
<rect x="390" y="122" width="300" height="150" rx="10" fill="#2A1620" stroke="#E74238" stroke-width="2"/>
<text x="540" y="146" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">Sub-Agent（自主代理）</text>
<g fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11.5"><text x="410" y="170">· 有自己的 plan→act→observe 迴圈</text><text x="410" y="192">· 可持 context／memory</text><text x="410" y="214">· 吃高層次自然語言 goal</text><text x="410" y="236" fill="#FF8A80">· 可驗證性低、harness 成本高</text></g>
<image href="../assets/acro-manten.png" x="636" y="238" width="44" height="28"/>
<defs><marker id="ar176" markerWidth="9" markerHeight="9" refX="5" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#8892b0"/></marker></defs>
<text x="360" y="292" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">設計原則：能用 Skill 就不用 Sub-Agent（Autonomy↑ → Unpredictability↑ → Harness 成本↑）</text>
</svg>
<figcaption>↑ <strong>一句話決策</strong>：操作<strong>不需要</strong>自己決定下一步 → <strong>Skill</strong>（確定性工具：caller 掌控、stateless、明確 schema、純執行、<strong>可驗證性高</strong>，IKARI）；<strong>需要</strong>自主 plan→act→observe → <strong>Sub-Agent</strong>（自己的 agentic loop、可持 context、吃自然語言 goal、<strong>可驗證性低</strong>，Manten）。原則：<strong>能用 Skill 就不用 Sub-Agent</strong>——因為 Autonomy↑ → Unpredictability↑ → Harness 成本↑。<span class="en">One-question decision: doesn't need to decide its next step → Skill (deterministic tool, caller-controlled, stateless, explicit schema, high verifiability); needs autonomous plan→act→observe → Sub-Agent (own loop, holds context, natural-language goal, low verifiability). Principle: prefer Skill — because Autonomy↑ → Unpredictability↑ → Harness cost↑.</span></figcaption>
</figure>

**為什麼預設 Skill？因為 autonomy 不是免費功能，是你要付的成本：**

| 面向 | Skill | Sub-Agent |
|---|---|---|
| 本質 | 確定性工具／函式 | 自主推理的獨立 agent |
| 控制流 | Caller 完全掌控 | 有自己的 agentic loop |
| 決策 | 無，純執行 | 自行 plan → act → observe |
| 狀態 | Stateless | 可持 context／memory |
| 接口 | 明確 schema（參數） | 高層次 goal（自然語言） |
| **可驗證性** | **高（deterministic）** | **低（probabilistic）** |
| **Harness 成本** | **低** | **高（要防它亂跑、要驗它結果）** |

> **一個反直覺的真實案例（gstack）**：YC 總裁 Garry Tan 開源的 gstack，用 **23 個「純 Markdown」的 skill**（`/office-hours`、`/plan-eng-review`、`/cso`、`/ship`…）組出一支虛擬工程團隊（Think→Plan→Build→Review→Ship），效果與多代理系統相當——**但沒有一個是會自主迴圈的 agent**。真正的智慧來自**流程編排**（workflow orchestrator），不是 agent 自主性。

::: en
**Two ways to add a capability** — many reflexively "spin up a sub-agent," thinking it's strongest and most flexible. Often wrong, and expensive. The decision is one question: **does this operation need to decide its own next step?** No → **Skill** (deterministic tool: caller-controlled, stateless, explicit schema, pure execution, high verifiability). Needs autonomous plan→act→observe → **Sub-Agent** (own loop, holds context, natural-language goal, low verifiability). **Why default to Skill? Autonomy isn't a free feature — it's a cost:** Autonomy↑ → Unpredictability↑ → Harness (verification/guarding) cost↑. A counterintuitive real case: YC president Garry Tan's gstack composes a virtual engineering team (Think→Plan→Build→Review→Ship) from **23 pure-Markdown skills**, matching multi-agent systems — yet none is a self-looping agent. The real intelligence comes from workflow orchestration, not agent autonomy.
:::

::: src
出處 Source：Skill vs Sub-Agent 的區分、比較表(本質/控制流/決策/狀態/接口/可驗證性)、設計原則「能用 Skill 就不用 Sub-Agent」「Autonomy↑→Unpredictability↑→Harness 成本↑」、gstack(garrytan/gstack，23 個 Markdown slash command 組虛擬團隊、Skills＞Sub-Agents、智慧來自流程編排)之事實，引據自 TAICA 跨校課・成大 莊坤達「生成式 AI 應用系統與工程」W5「Practice of Agentic Coding」與 W7「Agentic Stack」公開教材(raw.githubusercontent.com/ktchuang/...)。本卡僅引其架構概念與案例作佐證，未複製教材內文。「autonomy 是成本不是功能」之論述組織，及其與作者(Emma)自有選型教訓（確定性任務誤開子代理因跨 session 脆弱而失敗、改同步腳本即過；sessions_spawn 可靠度優於 in-process 子代理）的連結，為作者原創教學設計。萌蝦家族為作者自有品牌角色之比喻。The Skill/Sub-Agent distinction, comparison table, design principle, and gstack case are cited from the public TAICA/NCKU AIASE W5/W7 material (concepts/case only, no material text reproduced). The 'autonomy is a cost' organizing argument and its link to the author's own tooling lesson are the author's. Crayfish are the author's own brand characters.
:::

---

**動手玩：幾個真實任務，判斷該用 Skill 還是 Sub-Agent**——

<figure class="lesson-hero" style="margin:10px 0">
<div id="ss176" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：這個任務該用哪個？</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: pick a task; see whether it needs autonomy</div>
<div id="ss176-chips" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:12px"></div>
<div id="ss176-panel" style="background:#1A2140;border-radius:10px;padding:14px;min-height:140px"></div>
</div>
<script>
(function(){
  var T=[
    {n:"用 regex 過濾一份 log",ans:"Skill",col:"#34C759",note:"確定性任務：輸入 log、輸出過濾結果，規則固定、不需要『決定下一步』。用 Skill（甚至一支同步腳本）。開子代理＝over-engineering，還因跨 session 脆弱容易死——這是我真的踩過的坑。"},
    {n:"把 Markdown 轉成 PDF",ans:"Skill",col:"#34C759",note:"明確 schema（輸入檔→輸出檔）、純執行、可驗證（檔案存在且格式對）。教科書級的 Skill。"},
    {n:"查一筆資料庫、回傳結果",ans:"Skill",col:"#34C759",note:"固定邏輯、caller 掌控、stateless。Skill。別為了『看起來高級』包成 agent。"},
    {n:"讀一篇論文、自己決定要查哪些延伸資料、整理成 brief",ans:"Sub-Agent",col:"#E74238",note:"需要自主 plan→act→observe：它得自己判斷讀到哪、要不要再查、何時收斂。這才值得付 autonomy 的成本——但記得配驗證（Maker/Checker）框住它。"},
    {n:"對一份程式做多輪對抗式審查、自己決定追哪條線",ans:"Sub-Agent",col:"#E74238",note:"真正需要自主判斷與迭代。用 Sub-Agent，但 harness 成本高：要獨立驗證它的結論（呼應卡172/173）。"}
  ];
  var chips=document.getElementById("ss176-chips"), panel=document.getElementById("ss176-panel"); var cur=0;
  function render(){
    var t=T[cur];
    panel.innerHTML=
      '<div style="font-size:15px;font-weight:700">任務：'+t.n+'</div>'+
      '<div style="margin:12px 0;font-size:22px;font-weight:700;color:'+t.col+'">→ 用 '+t.ans+'</div>'+
      '<div style="font-size:13px;line-height:1.65;color:#E8ECF7">'+t.note+'</div>';
  }
  T.forEach(function(t,i){
    var b=document.createElement("button"); b.type="button"; b.textContent=t.n;
    b.style.cssText="padding:7px 11px;border:2px solid #2A3357;border-radius:16px;background:#141A33;color:#F5F7FC;font-weight:700;cursor:pointer;font-size:11px;font-family:Helvetica,Arial,sans-serif";
    b.onclick=function(){ cur=i; Array.prototype.forEach.call(chips.children,function(x,j){ x.style.background=(j===i)?T[j].col:"#141A33"; x.style.color=(j===i)?"#0F1535":"#F5F7FC"; }); render(); };
    chips.appendChild(b);
  });
  chips.children[0].style.background=T[0].col; chips.children[0].style.color="#0F1535"; render();
})();
</script>
<figcaption>↑ 點不同任務：確定性、規則固定、不需自主決策的（過濾 log／轉 PDF／查資料庫）＝ Skill；真的需要自己決定下一步、迭代收斂的（讀論文做 brief／對抗審查）＝ Sub-Agent（但要配驗證框住）。<span class="en">Pick a task: deterministic, fixed-rule, no autonomy needed (filter log / convert PDF / query DB) = Skill; genuinely needs to decide next steps and iterate (paper brief / adversarial review) = Sub-Agent (but wrap it in verification).</span></figcaption>
</figure>

## 為什麼重要 · Why it matters

**第一：autonomy 是成本，不是功能。** 這是整張卡的核心，也最違反直覺。開一個會自主推理的 sub-agent，看起來「比較強」，但你同時買進了不可預測性——它可能亂跑、繞過你的流程、產生你沒驗過的結果。於是你得花 harness 成本去框它（驗證、沙箱、權限、防呆）。<code>[[172-deterministic-shell-probabilistic-core]]</code> 說可驗證性是生死線：Skill 天生可驗證（deterministic），Sub-Agent 天生難驗（probabilistic）。所以**預設 Skill，不是因為它弱，是因為它便宜且可信**。

**第二：智慧常來自編排，不是自主性。** gstack 用 23 個死板的 Markdown skill 組出媲美多代理團隊的產出，證明了一件事：你要的「聰明的系統」往往不是「一堆聰明的 agent」，而是「一條編排得好的確定性流程」。這跟 <code>[[175-agentopt-model-routing]]</code> 同一個精神——把對的簡單元件放對位置，勝過堆一堆強但難控的東西。

**第三：這是我真的用痛換來的教訓。** 我曾把一個確定性任務（用 regex 清洗一份 log）開成子代理——結果它因為綁在會被回收的行程上、跨 session 脆弱，連死兩次；改寫成一支同步腳本，一次就過。**選錯工具，不是子代理不夠努力。** 可靠度排序大致是：主流程同步腳本 ＞ 脫離 session 的背景程序 ＞ 由 gateway 管的常駐子代理 ＞ 綁在當下行程的 in-process 子代理。**先問那句話——不需要自主決策，就別付 autonomy 的帳。**

::: en
**First: autonomy is a cost, not a feature.** The core and most counterintuitive point. A self-reasoning sub-agent looks "stronger," but you also buy unpredictability — it may wander, bypass your process, produce unverified results — so you pay harness cost to contain it. Card 172 says verifiability is the life-or-death line: Skills are inherently verifiable (deterministic), Sub-Agents inherently hard to verify (probabilistic). So prefer Skill not because it's weak but because it's cheap and trustworthy. **Second: intelligence often comes from orchestration, not autonomy.** gstack matches a multi-agent team with 23 rigid Markdown skills, proving the "smart system" you want is often not "many smart agents" but "one well-orchestrated deterministic flow" — the same spirit as card 175: right simple parts in the right seats beat stacking strong-but-uncontrollable things. **Third: a lesson I paid for.** I once ran a deterministic task (regex-cleaning a log) as a sub-agent — bound to a reclaimable process, cross-session fragile, it died twice; rewritten as a synchronous script, it passed first try. Wrong tool, not a lazy sub-agent. Reliability roughly ranks: synchronous main-flow script > detached background process > gateway-managed persistent sub-agent > in-process sub-agent bound to the current process. Ask the question first — if it doesn't need autonomy, don't pay for it.
:::

## 練習題 · Practice

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz176" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：一個「批次把 500 張圖壓縮成縮圖」的任務，該用什麼？</div>
<div id="qz176-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz176-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz176-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="任務：把資料夾裡 500 張圖各壓成 256px 縮圖、輸出到另一個資料夾。規則固定、沒有任何需要『當場判斷下一步』的地方。最該用什麼？";
  var OPT=[
    "Skill（甚至一支同步腳本）——確定性、明確輸入輸出、純執行、可驗證（數縮圖張數＋檢查尺寸）。開 sub-agent 只會買進不必要的不可預測性與 harness 成本",
    "Sub-Agent，因為 500 張很多，需要一個聰明的 agent 自主管理",
    "Sub-Agent，這樣比較有彈性，之後好擴充",
    "先開一個 Planner sub-agent，再開 500 個 worker sub-agent 各壓一張"
  ]; var ANS=0;
  var EXP="【正解】A。問那句話:『壓縮縮圖需要它自己決定下一步嗎？』——完全不需要，規則固定(讀圖→resize 256px→存檔)。這是確定性任務的典型，用 Skill 或一支同步腳本最對:可驗證(數張數、檢查尺寸)、可重現、便宜、不會跨 session 死。B/C 把『資料量大』或『看起來有彈性』當成開 sub-agent 的理由，都是誤區——autonomy 是成本不是功能，確定性任務開 agent＝over-engineering。D 更是災難:500 個子代理不但沒必要，還會爆成本與不可預測性(呼應卡175『能力過剩／堆一堆強東西反而糟』)。口訣:不需要自主決策，就別付 autonomy 的帳。";
  var qEl=document.getElementById("qz176-q"), oEl=document.getElementById("qz176-opts"), eEl=document.getElementById("qz176-exp");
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
<figcaption>↑ 點一個選項即時對錯＋解析。口訣：不需要自主決策，就別付 autonomy 的帳；確定性任務用 Skill／腳本，別 over-engineer 成 agent。<span class="en">Click for feedback; the maxim: if it doesn't need autonomy, don't pay for it — deterministic tasks use a Skill/script, don't over-engineer into an agent.</span></figcaption>
</figure>

## 一句話帶走 · One line to take away

**擴充 agent 能力先問一句：「這操作需要自己決定下一步嗎？」不需要就用 Skill（確定性工具，caller 掌控、可驗證性高、harness 成本低），需要自主 plan→act→observe 才用 Sub-Agent（可驗證性低、harness 成本高）。原則是「能用 Skill 就不用 Sub-Agent」，因為 autonomy 是你要付的成本、不是免費功能——它買進不可預測性，你得花驗證與防護去框它。智慧常來自流程編排（gstack 用 23 個純 Markdown skill 組出虛擬團隊），不是 agent 自主性。確定性任務 over-engineer 成 agent，只會又貴又脆。**

::: en
**To extend an agent, ask first: does this operation need to decide its own next step? No → Skill (deterministic tool, caller-controlled, high verifiability, low harness cost); needs autonomous plan→act→observe → Sub-Agent (low verifiability, high harness cost). The rule is 'prefer Skill,' because autonomy is a cost you pay, not a free feature — it buys unpredictability you must contain with verification and guarding. Intelligence often comes from workflow orchestration (gstack builds a virtual team from 23 pure-Markdown skills), not agent autonomy. Over-engineering a deterministic task into an agent is just pricier and more fragile.**
:::
