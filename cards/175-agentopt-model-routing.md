---
id: "175"
slug: agentopt-model-routing
tag: 代理工程
title: "別把最強模型放最重要的位置：Agent 管線的模型配製與成本"
title_en: "Don't Put the Strongest Model in the Most Important Seat: Model Casting & Cost in Agent Pipelines"
title_short: 模型配製與成本
summary: 我的統整觀點:做 multi-agent 管線時，最直覺的假設是「把最強的模型(Opus)放在最重要的位置(Planner)就會最好」——這個假設是錯的，而且錯得很貴。一份大規模實驗(9 模型×81 組合)顯示:Ministral 8B 當 Planner＋Opus 當 Solver＝74%，Opus 當 Planner＝31%，差 42 個百分點，而贏的那組 Planner 價格只有 Opus 的 1/33。原因很反直覺:Opus 太強，強到不願委派任務(9 種 Opus-planner 組合有 7 種出現「不委派」)。所以 Planner 需要的不是「聰明」，是「守規矩」。延伸三個教訓:①任務類型決定分工(工具型→弱模型當 Planner、純推理→強模型獨挑、批判→Critic 選擇影響小、多步長程→便宜跑主迴圈＋強模型按需當顧問)；②能力過剩是陷阱(太強會繞過該遵守的流程)；③別信直覺——連 AI 自己推薦的組合都很差，要系統化搜索(Arm Elimination 省 40–60% 預算)。另有反直覺數字:grammar 約束的 structured CoT 砍 97% thinking token，accuracy 反而+14pp。這呼應我的模型階梯 SOP(本地為主、依複雜度換檔、便宜墊底、別預設最強最好)。數據引據自該課程整理的 AgentOpt 研究與 W8 教材；「配製＞堆最強、能力過剩陷阱、別信直覺」之框架與我 SOP 的連結為作者原創。
summary_en: "My unifying view: in a multi-agent pipeline, the intuitive assumption is 'put the strongest model (Opus) in the most important seat (Planner) and you'll get the best result' — and it's wrong, expensively. A large experiment (9 models × 81 combos) shows: Ministral 8B as Planner + Opus as Solver = 74%, Opus as Planner = 31% — a 42-point gap, and the winning Planner costs 1/33 of Opus. The reason is counterintuitive: Opus is so strong it won't delegate (7 of 9 Opus-planner combos showed 'no delegation'). So a Planner needs not 'smart' but 'rule-following.' Three lessons: (1) task type decides casting (tool-use → weak model as Planner, pure reasoning → strong model solo, critique → Critic choice barely matters, long-horizon → cheap main loop + strong model as on-demand advisor); (2) over-capability is a trap (too strong bypasses the process it should follow); (3) don't trust intuition — even an AI's recommended combos are poor; search systematically (Arm Elimination saves 40–60% budget). Also counterintuitive: grammar-constrained structured CoT cuts 97% of thinking tokens yet gains +14pp accuracy. This echoes my model-ladder SOP (local-first, switch tier by complexity, cheap at the floor, don't assume strongest is best). Figures are cited from the course's write-up of the AgentOpt research and W8 material; the 'casting > stacking the strongest, over-capability trap, don't trust intuition' framing and its link to my SOP are the author's."
links: [171-genai-app-engineering-four-mindsets, 173-llm-judge-governance-at-scale, 172-deterministic-shell-probabilistic-core]
---

## 是什麼 · What it is

**一個幾乎人人都會犯的直覺錯誤：** 做 multi-agent 管線時，你會自然假設「把最強的模型放在最重要的位置，結果就最好」——最重要的位置通常是 **Planner**（規劃者，決定整個任務怎麼拆、誰做什麼）。所以你把 Opus 放 Planner。**這個假設是錯的，而且錯得很貴。**

一份用 9 個模型、81 種組合跑的大規模實驗（AgentOpt）顯示：

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 270" width="100%" role="img" aria-label="同一管線只換Planner:Ministral 8B(弱)當Planner+Opus當Solver=74%,Opus當Planner=31%,差42個百分點,而贏的Planner只要Opus 1/33價格。因為Opus太強不願委派。">
<rect x="0" y="0" width="720" height="270" rx="16" fill="#0F1535"/>
<text x="360" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">同一管線，只換 Planner，結果天差地遠（HotpotQA 多跳問答）</text>
<!-- winner -->
<rect x="40" y="56" width="640" height="78" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="60" y="82" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">🏆 Ministral 8B（弱模型）當 Planner ＋ Opus 當 Solver</text>
<text x="60" y="106" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12">Planner 乖乖拆任務、委派給 Solver → 整條管線發揮</text>
<text x="60" y="126" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">Planner 價格只有 Opus 的 1/33（Ministral 8B 端側小模型）</text>
<rect x="556" y="72" width="104" height="46" rx="8" fill="#0F1535" stroke="#34C759"/><text x="608" y="102" text-anchor="middle" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="24" font-weight="700">74%</text>
<!-- loser -->
<rect x="40" y="146" width="640" height="78" rx="10" fill="#2A1620" stroke="#E74238" stroke-width="2"/>
<text x="60" y="172" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">❌ Opus（最強模型）當 Planner ＋ 任何 Solver</text>
<text x="60" y="196" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12">Opus 太強 → 不願委派、自己想全包 → 管線垮掉（9 組有 7 組「不委派」）</text>
<text x="60" y="216" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">最貴的模型、最差的結果；倒數 11 名全是 Opus 當 Planner</text>
<rect x="556" y="162" width="104" height="46" rx="8" fill="#0F1535" stroke="#E74238"/><text x="608" y="192" text-anchor="middle" fill="#E74238" font-family="Helvetica,Arial,sans-serif" font-size="24" font-weight="700">31%</text>
<text x="360" y="252" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">差 42 個百分點 · Planner 需要的不是「聰明」，是「守規矩」</text>
</svg>
<figcaption>↑ 同一任務、同一管線架構，<strong>只調換 Planner</strong>：Ministral 8B（弱、便宜 1/33）當 Planner ＝ 74%；Opus（最強）當 Planner ＝ 31%，差 <strong>42 個百分點</strong>。原因反直覺——<strong>Opus 太強，強到不願委派</strong>（9 種 Opus-planner 組合有 7 種出現「不委派」行為，自己想全包）。<strong>Planner 需要的不是聰明，是守規矩。</strong><span class="en">Same task and pipeline, only the Planner swapped: Ministral 8B (weak, 1/33 the price) as Planner = 74%; Opus (strongest) as Planner = 31% — a 42-point gap. The reason is counterintuitive — Opus is so strong it won't delegate (7 of 9 Opus-planner combos refused to delegate). A Planner needs rule-following, not brilliance.</span></figcaption>
</figure>

**從這個結果長出三個教訓——任務類型決定最佳分工：**

| 任務類型 | 最佳分工（引據 AgentOpt 跨基準） |
|---|---|
| 需要**工具使用**（如多跳問答 HotpotQA） | 弱模型當 Planner 可能更好——不搶活、乖乖委派 |
| **純推理**（如研究生科學問答 GPQA） | 強模型獨挑；這是少數「直接用最強就對了」的情形 |
| 需要**批判審查**（如數學 MathQA 的 Critic） | Critic 模型選擇影響很小，不值得花大錢（9 個 Critic 差距僅約 3pp） |
| **多步長程**（如 SWE-bench） | 便宜模型跑主迴圈 ＋ 強模型按需當「顧問」（Anthropic Advisor 模式） |

> **還有一個反直覺數字（structured CoT）**：在程式競賽基準上，用 ~20 行 grammar 約束，**砍掉 97% 的 thinking token，accuracy 反而 +14 個百分點**。直覺「想越多答越好」，數據完全相反——想太多反而發散。

::: en
**A near-universal intuitive mistake:** building a multi-agent pipeline, you assume "put the strongest model in the most important seat (Planner) for the best result." Wrong, and expensively so. A 9-model × 81-combo experiment (AgentOpt): Ministral 8B as Planner + Opus as Solver = 74%; Opus as Planner = 31% — a 42-point gap, and the winning Planner costs 1/33 of Opus. Why? Opus is so strong it won't delegate (7 of 9 Opus-planner combos refused). A Planner needs rule-following, not brilliance. Task type decides casting: tool-use (HotpotQA) → weak Planner may win; pure reasoning (GPQA) → strong model solo (one of the few "just use the strongest"); critique (MathQA Critic) → Critic choice barely matters, don't overspend; long-horizon (SWE-bench) → cheap main loop + strong model as on-demand advisor. And one more counterintuitive figure: a ~20-line grammar constraint (structured CoT) cuts 97% of thinking tokens yet gains +14pp accuracy — "think more, answer better" is backwards; overthinking diverges.
:::

::: src
出處 Source：本卡數據引據自 TAICA 跨校課・成大 莊坤達「生成式 AI 應用系統與工程」W8「Token Economy and API Cost Control」公開教材(raw.githubusercontent.com/ktchuang/...)，其整理自 Columbia DAPLab 的 **AgentOpt** 研究(9 模型×81 組合；Ministral 8B Planner＋Opus Solver＝74.27% vs Opus Planner＝31.71%、7/9 Opus-planner 不委派、成本倍數差 21–118×、Arm Elimination 省搜索預算)與 structured-CoT 觀察(LiveCodeBench v6，FSM_PLAN 砍 97% thinking token、Pass@1 +14pp，來源 github.com/andthattoo/structured-cot)、Anthropic Advisor Tool。上述為第三方研究數據之引據，非作者原創實驗。「別把最強放最重要位置、配製＞堆最強、能力過剩陷阱、任務類型決定分工、別信(AI 的)直覺」之論述組織，以及與作者自有「模型階梯 SOP(本地為主／依複雜度換檔／便宜墊底)」的連結，為作者原創教學設計。萌蝦家族為作者自有品牌角色之比喻。Figures are cited from the public TAICA/NCKU AIASE W8 material, itself citing Columbia DAPLab's AgentOpt study, the structured-CoT observation, and Anthropic's Advisor Tool — third-party data, not the author's experiments. The organizing argument and the link to the author's own model-ladder SOP are the author's. Crayfish are the author's own brand characters.
:::

---

**動手玩：把 Planner／Solver 換成不同模型，看準確率和成本怎麼翻轉**——

<figure class="lesson-hero" style="margin:10px 0">
<div id="ao175" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：Planner × Solver 配製（HotpotQA 多跳問答）</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: the strongest model in the Planner seat is NOT the best</div>
<div id="ao175-chips" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:12px"></div>
<div id="ao175-panel" style="background:#1A2140;border-radius:10px;padding:14px;min-height:150px"></div>
</div>
<script>
(function(){
  var C=[
    {n:"Ministral 8B（Planner）+ Opus（Solver）",acc:74,cost:"低（Planner 僅 Opus 1/33 價）",col:"#34C759",note:"🏆 最佳。弱但守規矩的 Planner 乖乖拆任務、委派給強 Solver 去解——各司其職，便宜又準。"},
    {n:"Opus（Planner）+ 任何（Solver）",acc:31,cost:"高（最貴的模型）",col:"#E74238",note:"❌ 最差。Opus 太強不願委派、想自己全包 → 管線垮。最貴卻倒數——『能力過剩陷阱』的教科書案例。"},
    {n:"Opus 單獨（純推理 GPQA）",acc:75,cost:"高",col:"#1E88E5",note:"少數『直接用最強就對了』的情形：純推理、不需委派時，強模型獨挑反而最好。配製要看任務類型。"},
    {n:"Opus(答)+Haiku(Critic)（MathQA）",acc:99,cost:"中（Critic 省）",col:"#F2C14E",note:"需要批判審查時，Critic 模型選誰影響很小（9 個 Critic 差僅約 3pp）→ Critic 用便宜的就好，別浪費。"}
  ];
  var chips=document.getElementById("ao175-chips"), panel=document.getElementById("ao175-panel"); var cur=0;
  function render(){
    var c=C[cur];
    panel.innerHTML=
      '<div style="font-size:15px;font-weight:700;color:'+c.col+'">'+c.n+'</div>'+
      '<div style="display:flex;gap:10px;margin:12px 0;flex-wrap:wrap">'+
        '<div style="flex:1;min-width:120px;background:#0F1535;border:1px solid '+c.col+';border-radius:8px;padding:10px"><div style="font-size:11px;color:#8892b0">準確率</div><div style="font-size:28px;font-weight:700;color:'+c.col+'">'+c.acc+'%</div></div>'+
        '<div style="flex:2;min-width:160px;background:#0F1535;border:1px solid #2A3357;border-radius:8px;padding:10px"><div style="font-size:11px;color:#8892b0">成本</div><div style="font-size:15px;font-weight:700;margin-top:6px">'+c.cost+'</div></div>'+
      '</div>'+
      '<div style="font-size:13px;line-height:1.65;color:#E8ECF7">'+c.note+'</div>';
  }
  C.forEach(function(c,i){
    var b=document.createElement("button"); b.type="button"; b.textContent=(i===0?"🏆 ":i===1?"❌ ":"")+c.n.split("（")[0];
    b.style.cssText="padding:7px 12px;border:2px solid "+c.col+";border-radius:16px;background:#141A33;color:#F5F7FC;font-weight:700;cursor:pointer;font-size:11px;font-family:Helvetica,Arial,sans-serif";
    b.onclick=function(){ cur=i; Array.prototype.forEach.call(chips.children,function(x,j){ x.style.background=(j===i)?C[j].col:"#141A33"; x.style.color=(j===i)?"#0F1535":"#F5F7FC"; }); render(); };
    chips.appendChild(b);
  });
  chips.children[0].style.background=C[0].col; chips.children[0].style.color="#0F1535"; render();
})();
</script>
<figcaption>↑ 點不同配製：最強模型（Opus）放 Planner 座位反而最差（31%），放 Solver 座位、讓便宜的 Ministral 8B 當 Planner 才最好（74%）。配製要看任務類型——純推理時強模型獨挑（GPQA 75%）、批判時 Critic 用便宜的（MathQA 99%）。<span class="en">Pick a casting: the strongest (Opus) in the Planner seat is worst (31%); as Solver with cheap Ministral 8B planning is best (74%). Casting depends on task type — strong solo for pure reasoning (GPQA 75%), cheap Critic for critique (MathQA 99%).</span></figcaption>
</figure>

## 為什麼重要 · Why it matters

**第一：能力過剩是陷阱，不是保險。** 最反直覺的教訓——把太強的模型放在需要「守規矩、肯委派」的位置，它會用自己的聰明繞過你設計的流程（Opus 不委派、想全包）。這跟堆硬體不一樣：模型不是越強越安全。回看 <code>[[171-genai-app-engineering-four-mindsets]]</code> 的 Harness 層，這正是為什麼 harness 要「定義不可談判的規則」——有時你需要的是一個會乖乖照流程走的角色，而不是一個聰明到想自己發揮的角色。

**第二：配製＞堆最強，省的不是小錢。** 成本倍數差距 21–118×（數學任務最極端：準確率相近，成本差 118×）。對你這種**本地為主、依複雜度換檔、便宜墊底**的模型階梯來說，這份實驗是強力背書：日常跑便宜／本地、關鍵才升檔、強模型退居「按需顧問」（Anthropic Advisor 模式＝Haiku 跑主迴圈、Opus 幕後只在關鍵被呼叫）——既省錢又常常更準。

**第三：別信直覺，連 AI 自己的直覺也別信。** 實驗裡連 GPT-4.1 推薦的組合都很差（HotpotQA 只有 34%，遠低於最佳 74%）；局部搜索（Hill Climbing）也只有一半機率找到最佳。結論是：模型配製要**系統化搜索**（Arm Elimination 靠信賴區間逐輪淘汰，省 40–60% 搜索預算），而且要像 <code>[[173-llm-judge-governance-at-scale]]</code> 那樣用客觀指標量——不是憑感覺挑一組就上。**agent 的競爭力，一半在把對的模型放對位置。**

::: en
**First: over-capability is a trap, not insurance.** The most counterintuitive lesson — put too strong a model where you need rule-following and delegation, and it uses its smarts to bypass your process (Opus won't delegate). Unlike hardware, stronger isn't safer. In card 171's Harness layer, this is why a harness "defines non-negotiable rules" — sometimes you need a role that follows the process, not one smart enough to improvise. **Second: casting beats stacking the strongest, and the savings aren't small.** Cost gaps of 21–118× (MathQA most extreme: similar accuracy, 118× cost). For a local-first, tier-by-complexity, cheap-at-the-floor model ladder, this experiment is strong backing: run cheap/local daily, escalate only when critical, keep the strong model as an on-demand advisor (Anthropic's Advisor: Haiku runs the loop, Opus called only at key moments) — cheaper and often more accurate. **Third: don't trust intuition — not even an AI's.** Even GPT-4.1's recommended combos were poor (HotpotQA 34% vs best 74%); hill-climbing found the best only half the time. Casting needs systematic search (Arm Elimination saves 40–60% of the search budget) measured by objective metrics like card 173's — not a vibe pick. Half an agent's edge is putting the right model in the right seat.
:::

## 練習題 · Practice

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz175" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：為什麼最強的 Opus 當 Planner 反而最差？</div>
<div id="qz175-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz175-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz175-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="實驗裡 Opus 當 Planner 的組合準確率只有 31%、倒數 11 名全是它，但 Opus 當 Solver(讓便宜的 Ministral 8B 當 Planner)卻能到 74%。最主要的原因是？";
  var OPT=[
    "Planner 的職責是『拆任務、委派給別人做』；Opus 太強，強到不願委派、想自己全包，破壞了管線分工——Planner 要的是『守規矩肯委派』，不是『最聰明』",
    "因為 Opus 的 context window 比較小，放 Planner 裝不下",
    "因為 Ministral 8B 其實比 Opus 更聰明",
    "因為 Planner 不需要用到 LLM，隨便放都一樣"
  ]; var ANS=0;
  var EXP="【正解】A。這題的精髓是『角色職責 ≠ 模型強弱』。Planner 的工作是把複雜任務拆開、分派給 Solver 去執行——這個角色需要的美德是『肯委派、照規矩走』。Opus 太強，傾向自己把事全包了（實驗:9 種 Opus-planner 組合有 7 種出現『不委派』），結果管線的分工垮掉、Solver 閒置，準確率崩到 31%。換成守規矩的弱 Planner＋強 Solver，各司其職就衝到 74%，而且 Planner 便宜 33 倍。這就是『能力過剩陷阱』：太聰明會繞過你要它遵守的流程。B 錯:與 context window 大小無關。C 錯:Ministral 8B 不是更聰明，是更『適合當 Planner 這個角色』。D 錯:Planner 當然用 LLM，而且選誰影響巨大(差 42pp)。";
  var qEl=document.getElementById("qz175-q"), oEl=document.getElementById("qz175-opts"), eEl=document.getElementById("qz175-exp");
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
<figcaption>↑ 點一個選項即時對錯＋解析。關鍵：角色職責 ≠ 模型強弱；Planner 要『守規矩肯委派』，能力過剩反而繞過流程。<span class="en">Click for feedback; the key: role duty ≠ model strength; a Planner needs rule-following and delegation — over-capability bypasses the process.</span></figcaption>
</figure>

## 一句話帶走 · One line to take away

**做 multi-agent 管線，別把最強的模型塞進最重要的位置：實驗顯示弱但守規矩的 Ministral 8B 當 Planner＋Opus 當 Solver＝74%，Opus 自己當 Planner 只有 31%（還貴 33 倍），因為太強的模型不願委派——能力過剩是陷阱。配製要看任務類型（工具型用弱 Planner、純推理強模型獨挑、批判 Critic 用便宜的、長程便宜跑主迴圈＋強模型當顧問），要系統化搜索、用客觀指標量，別信直覺。省的是 21–118 倍成本。**

::: en
**In a multi-agent pipeline, don't jam the strongest model into the most important seat: a weak-but-rule-following Ministral 8B as Planner + Opus as Solver = 74%, while Opus as its own Planner = 31% (and 33× pricier), because a too-strong model won't delegate — over-capability is a trap. Cast by task type (weak Planner for tool-use, strong model solo for pure reasoning, cheap Critic for critique, cheap main loop + strong advisor for long-horizon), search systematically, measure with objective metrics, and don't trust intuition. The savings are 21–118× in cost.**
:::
