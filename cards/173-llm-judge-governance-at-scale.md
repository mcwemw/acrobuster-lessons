---
id: "173"
slug: llm-judge-governance-at-scale
tag: 代理工程
title: "大規模 LLM-as-judge 怎麼做到可信：雙模型盲評 × 分歧閘 × 人工覆核"
title_en: "Trustworthy LLM-as-Judge at Scale: Dual-Model Blind Eval × Divergence Gate × Human Review"
title_short: 大規模判官治理
summary: 我的統整觀點:用 LLM 當裁判去評幾百份作業，省時又一致，但危險在於——裁判自己也會錯、會偏、會被鑽。所以可信的大規模評分不是「叫 GPT 打個分」，而是一套治理機制:①成本分層(便宜模型先做結構化摘要、貴模型只做關鍵判斷)；②雙模型盲評(兩個不同家族的模型各自獨立評，互相當對照)；③分歧閘(兩模型給分差超過門檻就自動標記)；④人工覆核(高分歧案例一定進人審才定案)；⑤程序先定(規則、門檻、facet 在看資料前就定好，結果不能回頭改程序)。這正是我 judge-pilot 的治理骨架。這張卡用一份真實課程的評分報告當佐證:它對 590 位學生用三層 LLM 分工(Haiku 摘要→Opus 建分類→Opus＋GPT-5.5 雙模型盲評 Phase1/2)，兩模型給分差中位數僅 -2.80、29 位 |Δ|>10 被標、|Δ|≥20 自動進人工覆核。並用萌蝦家族演:5A10 與 Manten 當兩個獨立裁判、IKARI 守分歧閘把爭議案送人審。「判官要被治理、裁判本身要被驗、分歧要送人、程序先於結果」為作者原創工作框架(judge-pilot/evaluate-the-evaluator 延伸)；TAICA HW3 評分報告僅作「真實大規模評分確實這樣治理」的引據，非骨架。
summary_en: "My unifying view: using an LLM to judge hundreds of assignments is fast and consistent, but the danger is that the judge itself errs, is biased, and can be gamed. So trustworthy grading at scale isn't 'ask GPT for a score' — it's a governance stack: (1) cost tiering (a cheap model does structured summaries first, an expensive one only the key judgments); (2) dual-model blind eval (two different model families judge independently as mutual controls); (3) a divergence gate (auto-flag when the two scores differ beyond a threshold); (4) human review (high-divergence cases must go to a human before finalizing); (5) procedure-first (rules, thresholds, facets fixed before seeing data; results can't retro-edit the procedure). That's the governance backbone of my judge-pilot. This card uses a real course's grading report as evidence: it graded 590 students with a 3-layer LLM pipeline (Haiku summarize → Opus taxonomy → Opus + GPT-5.5 dual-model blind eval of Phase 1/2); the two models' median score diff was only -2.80, 29 students with |Δ|>10 were flagged, and |Δ|≥20 auto-routed to human review. The crayfish family enacts it: 5A10 and Manten as two independent judges, IKARI guarding the divergence gate that sends disputes to human review. 'The judge must be governed, the judge itself must be verified, divergence goes to a human, procedure precedes results' is the author's own framework (extending judge-pilot / evaluate-the-evaluator); the TAICA HW3 grading report is cited only as evidence that real large-scale grading is governed this way — not as the backbone."
links: [172-deterministic-shell-probabilistic-core, 24-evaluate-the-evaluator, 23-rag-two-failure-layers]
---

## 是什麼 · What it is

**用 LLM 當裁判去評幾百份作業，誘惑很大**——快、不累、比人一致。但危險也在這：**裁判自己會錯、會偏、會被鑽**。同一份作業，換個模型、換個 prompt 順序，分數可能就不一樣。所以「可信的大規模評分」從來不是「叫 GPT 打個分」，而是一套**治理機制**——把一個會錯的裁判，框成一個結果可被信任的系統（這正是 <code>[[172-deterministic-shell-probabilistic-core]]</code> 確定性外殼在「評分」上的樣子）。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 360" width="100%" role="img" aria-label="大規模LLM判官治理流程:便宜模型先結構化摘要→兩個不同模型獨立盲評→比對給分差→差距小直接採用,差距大送人工覆核。程序門檻先定。">
<rect x="0" y="0" width="720" height="360" rx="16" fill="#0F1535"/>
<text x="360" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="17" font-weight="700">大規模 LLM 判官的治理流程</text>
<!-- tier1 cheap -->
<rect x="24" y="52" width="672" height="52" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="44" y="74" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">① 成本分層：便宜模型先做結構化摘要（590 份 × 廉價 pass）</text>
<text x="44" y="94" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">貴模型只花在關鍵判斷上——省錢也降每次呼叫的雜訊</text>
<!-- tier2 dual blind -->
<rect x="24" y="116" width="328" height="96" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="188" y="138" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">② 裁判 A（模型甲）</text>
<text x="188" y="160" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">獨立盲評 7 個 facet</text>
<image href="../assets/acro-5a10.png" x="166" y="168" width="44" height="30"/>
<rect x="368" y="116" width="328" height="96" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="532" y="138" text-anchor="middle" fill="#7FB8F0" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">② 裁判 B（模型乙・不同家族）</text>
<text x="532" y="160" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">獨立盲評 7 個 facet</text>
<image href="../assets/acro-manten.png" x="510" y="168" width="44" height="30"/>
<text x="360" y="150" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">↔ 互為對照</text>
<!-- tier3 gate -->
<rect x="24" y="224" width="672" height="58" rx="10" fill="#2A1830" stroke="#A78BFA" stroke-width="2"/>
<text x="44" y="246" fill="#C9B6FF" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">③ 分歧閘：比對兩裁判給分差 |Δ|</text>
<text x="44" y="268" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">|Δ| 小 → 一致，直接採用平均　｜　|Δ| 大 → 標記，不自動定分</text>
<image href="../assets/acro-ikari.png" x="636" y="232" width="44" height="30"/>
<!-- tier4 human / out -->
<rect x="24" y="294" width="328" height="42" rx="10" fill="#16351F" stroke="#34C759"/>
<text x="188" y="320" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">一致 → 自動定分</text>
<rect x="368" y="294" width="328" height="42" rx="10" fill="#2A1620" stroke="#E74238"/>
<text x="532" y="320" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">④ 高分歧 → 人工覆核才定案</text>
</svg>
<figcaption>↑ <strong>大規模 LLM 判官的治理流程</strong>：① <strong>成本分層</strong>（便宜模型先摘要、貴模型只做關鍵判斷）→ ② <strong>雙模型盲評</strong>（兩個不同家族的模型各自獨立評，互為對照，5A10／Manten）→ ③ <strong>分歧閘</strong>（IKARI 比對兩裁判給分差 |Δ|）→ ④ <strong>|Δ| 小自動定分；|Δ| 大送人工覆核</strong>。一個會錯的裁判，被框成一個結果可信的系統。<span class="en">Governance flow for large-scale LLM judging: (1) cost tiering (cheap model summarizes, expensive one judges) → (2) dual-model blind eval (two different families judge independently as controls) → (3) divergence gate (IKARI compares |Δ|) → (4) small |Δ| auto-finalizes; large |Δ| goes to human review. A fallible judge, framed into a trustworthy system.</span></figcaption>
</figure>

**把這套治理拆成五條，每一條都在擋一種「裁判不可信」的失效：**

| 治理機制 | 擋哪種失效 |
|---|---|
| ① 成本分層（便宜摘要＋貴判斷） | 擋「一次塞太多給貴模型」的雜訊與燒錢；每次呼叫更聚焦 |
| ② 雙模型盲評（不同家族、各自獨立） | 擋「單一模型的系統性偏誤」——同家族會一起錯，異家族才互為對照 |
| ③ 分歧閘（|Δ| 超門檻就標） | 擋「把不確定當確定」——兩裁判吵架＝這題本來就難判，不能裝沒事 |
| ④ 人工覆核（高分歧才進人審） | 擋「全自動的傲慢」——機器處理 95%、人只看最該看的 5% |
| ⑤ 程序先於結果（規則/門檻先定） | 擋「看了分數再調規則」的事後合理化——結果不能回頭改程序 |

::: en
**Using an LLM to judge hundreds of assignments is tempting** — fast, tireless, more consistent than a human. But the danger: the judge itself errs, is biased, can be gamed; swap the model or prompt order and the score shifts. So trustworthy large-scale grading is never "ask GPT for a score" — it's a governance stack that frames a fallible judge into a system whose results can be trusted (card 172's deterministic shell, applied to grading). Five mechanisms, each blocking a failure mode: (1) cost tiering (cheap summary + expensive judgment) blocks noise and cost; (2) dual-model blind eval across different families blocks single-model systematic bias (same family errs together); (3) a divergence gate (flag when |Δ| exceeds a threshold) blocks treating uncertainty as certainty — two judges disagreeing means the item is genuinely hard; (4) human review for high-divergence cases blocks full-automation hubris — machines handle 95%, humans see the crucial 5%; (5) procedure-before-results (rules/thresholds fixed first) blocks post-hoc rationalization — results can't retro-edit the procedure.
:::

::: src
出處 Source：「大規模 LLM 判官需治理:成本分層／雙模型盲評／分歧閘／人工覆核／程序先於結果」為作者(Emma)的工作框架，延伸自其 judge-pilot 預註冊治理與 <code>[[24-evaluate-the-evaluator]]</code>「驗你的裁判」(皆作者自有，細節不外露)。被引據的真實案例為 TAICA 跨校課・成大 莊坤達「生成式 AI 應用系統與工程」HW3 公開評分分析報告(ktchuang.github.io/TAICA_AIASE2026/homeworks/HW3_result)：對 590 位學生採三層 LLM 分工(Haiku 4.5 結構化摘要 → Opus 4.7 map-reduce 建 22 類 taxonomy → Opus 4.7＋GPT-5.5 平行盲評 Phase1/2，每生×2 phase×2 model＝4 次)，兩模型加權總分差中位數 −2.80、29 位 |Δ|>10 標記、|Δ|≥20 寫入 _grade_review_index 並人工覆核，Batch API 約 50% 折扣；報告另列 7 facet 與常見 anti-pattern(無 reranking/hybrid retrieval、固定 chunking、無增量 hash)。本卡僅引其數據與機制作佐證，未複製報告內文。萌蝦家族為作者自有品牌角色之比喻。The governance framework is the author's own (extending judge-pilot and card 24); the cited case is the public TAICA/NCKU AIASE HW3 grading report (figures and mechanisms only, no report text reproduced). Crayfish are the author's own brand characters.
:::

---

**動手玩：兩個裁判各給一位學生打分，看分歧閘怎麼決定「自動定分」還是「送人審」**——

<figure class="lesson-hero" style="margin:10px 0">
<div id="jg173" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：雙裁判給分 → 分歧閘路由</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: pick a student; see how |Δ| routes the decision</div>
<div id="jg173-chips" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:12px"></div>
<div id="jg173-panel" style="background:#1A2140;border-radius:10px;padding:14px;min-height:170px"></div>
</div>
<script>
(function(){
  // 門檻：|Δ|<10 一致自動定分;10-20 標記;>=20 送人工覆核
  var S=[
    {n:"學生 A",a:88,b:90,note:"兩裁判幾乎一致——這份作業好壞分明，判起來沒懸念。"},
    {n:"學生 B",a:76,b:82,note:"小分歧(6 分)——落在容忍範圍，取平均即可，但系統仍記錄下來。"},
    {n:"學生 C",a:71,b:84,note:"中度分歧(13 分)——超過標記門檻，自動寫進複核清單、提醒人留意，但未必要改。"},
    {n:"學生 D",a:58,b:85,note:"高度分歧(27 分)——兩個不同家族的模型嚴重不同調，代表這份作業有『模型難判』的特徵(最主觀的整合品質 facet 常如此)。絕不能自動定分，一定進人工覆核。"}
  ];
  var chips=document.getElementById("jg173-chips"), panel=document.getElementById("jg173-panel"); var cur=0;
  function route(d){
    if(d<10) return {t:"一致 → 自動定分",col:"#34C759",act:"採兩裁判平均，直接定案"};
    if(d<20) return {t:"中度分歧 → 標記複核清單",col:"#F2C14E",act:"寫入 _grade_review_index，提醒人留意（未必改分）"};
    return {t:"高度分歧 → 送人工覆核",col:"#E74238",act:"不自動定分，必經人審才定案"};
  }
  function render(){
    var s=S[cur]; var d=Math.abs(s.a-s.b); var r=route(d);
    panel.innerHTML=
      '<div style="font-size:17px;font-weight:700">'+s.n+'</div>'+
      '<div style="display:flex;gap:10px;margin:12px 0;flex-wrap:wrap">'+
        '<div style="flex:1;min-width:120px;background:#16351F;border:1px solid #34C759;border-radius:8px;padding:10px"><div style="font-size:11px;color:#80E0A0">裁判 A（模型甲）🦐</div><div style="font-size:26px;font-weight:700">'+s.a+'</div></div>'+
        '<div style="flex:1;min-width:120px;background:#122A44;border:1px solid #1E88E5;border-radius:8px;padding:10px"><div style="font-size:11px;color:#7FB8F0">裁判 B（模型乙）🦐</div><div style="font-size:26px;font-weight:700">'+s.b+'</div></div>'+
        '<div style="flex:1;min-width:120px;background:#0F1535;border:1px solid '+r.col+';border-radius:8px;padding:10px"><div style="font-size:11px;color:#8892b0">給分差 |Δ|</div><div style="font-size:26px;font-weight:700;color:'+r.col+'">'+d+'</div></div>'+
      '</div>'+
      '<div style="font-size:14px;font-weight:700;color:'+r.col+'">分歧閘：'+r.t+'</div>'+
      '<div style="font-size:12px;color:#C8D0E8;margin-top:2px">→ '+r.act+'</div>'+
      '<div style="font-size:13px;color:#E8ECF7;margin-top:10px;line-height:1.6">'+s.note+'</div>';
  }
  S.forEach(function(s,i){
    var b=document.createElement("button"); b.type="button"; b.textContent=s.n;
    b.style.cssText="padding:7px 14px;border:2px solid #2A3357;border-radius:16px;background:#141A33;color:#F5F7FC;font-weight:700;cursor:pointer;font-size:12px;font-family:Helvetica,Arial,sans-serif";
    b.onclick=function(){ cur=i; Array.prototype.forEach.call(chips.children,function(c,j){ c.style.background=(j===i)?"#2A3357":"#141A33"; }); render(); };
    chips.appendChild(b);
  });
  chips.children[0].style.background="#2A3357"; render();
})();
</script>
<figcaption>↑ 點不同學生：給分差 |Δ| 小（A/B）＝兩裁判一致、可自動定分；|Δ| 中（C）＝標記提醒；|Δ| 大（D）＝兩個不同家族模型嚴重不同調＝這題本來就難判，<strong>一定送人工覆核</strong>。分歧不是雜訊，是「這題需要人」的訊號。<span class="en">Pick a student: small |Δ| (A/B) = judges agree, auto-finalize; medium (C) = flag; large (D) = two different families strongly disagree = a genuinely hard case, must go to human review. Divergence isn't noise — it's the signal that this case needs a human.</span></figcaption>
</figure>

## 為什麼重要 · Why it matters

**第一：分歧是訊號，不是雜訊。** 最反直覺、也最重要的一點：兩個裁判吵架時，正確的動作不是「取平均蓋過去」，而是**把它當成『這題本來就難判』的警報**。真實報告裡，高分歧集中在最主觀的 facet（整合品質、檔案完整度判斷）——這完全合理：客觀的東西兩個模型會一致，會吵的地方就是人該介入的地方。分歧閘的本質，是**讓系統誠實承認自己不確定**，而不是用一個平均數假裝確定。

**第二：異家族才是真對照，同家族會一起錯。** 用兩個同公司、同訓練法的模型互評，它們的偏誤高度相關——一起對、一起錯，你得到的是虛假的信心。用兩個不同家族（例如 Anthropic × OpenAI）盲評，偏誤才會錯開，分歧才有診斷價值。這和 <code>[[172-deterministic-shell-probabilistic-core]]</code> 的 non-gameable 同源：對照要來自你控制之外的獨立來源，不能自己跟自己對。

**第三：程序先於結果，是公平的底線。** 幾百人的評分最怕「看了分數再調規則」。可信的做法是：facet、權重、門檻、normalize 政策全部在看資料前定好，事後只能照規則跑、標記爭議、人工覆核，**不能回頭改程序去遷就某個結果**。這正是我 judge-pilot 的核心紀律，也呼應 <code>[[24-evaluate-the-evaluator]]</code>：連裁判都要被驗，連程序都要先凍結。**大規模自動評分能不能服人，不在模型多強，在治理多嚴。**

::: en
**First: divergence is signal, not noise.** The counterintuitive key: when two judges disagree, the right move isn't to average it away but to treat it as an alarm that the case is genuinely hard. In the real report, high divergence clustered on the most subjective facets — exactly right: objective things both models agree on; where they argue is where a human should step in. A divergence gate lets the system honestly admit uncertainty instead of faking certainty with a mean. **Second: different families are the real control; same family errs together.** Two models from the same lab and training recipe have highly correlated biases — right together, wrong together, giving false confidence. Two different families (e.g. Anthropic × OpenAI) blind-judging let biases diverge so disagreement has diagnostic value — the same root as card 172's non-gameable: the control must come from an independent source outside your control. **Third: procedure before results is the floor of fairness.** With hundreds graded, the worst sin is adjusting rules after seeing scores. The trustworthy way: facets, weights, thresholds, normalization fixed before data; afterward only run the rules, flag disputes, human-review — never retro-edit the procedure to fit a result. That's judge-pilot's core discipline and card 24's spirit: even the judge is verified, even the procedure is frozen first. Whether automated grading at scale convinces people rests not on model strength but on governance rigor.
:::

## 練習題 · Practice

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz173" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：為什麼要用兩個『不同家族』的模型盲評？</div>
<div id="qz173-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz173-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz173-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="大規模評分用兩個<b>不同家族</b>的模型(例如 Anthropic × OpenAI)各自獨立盲評，而不是用同一個模型跑兩次、或兩個同公司的模型。最主要的理由是？";
  var OPT=[
    "不同家族的系統性偏誤會錯開，兩者分歧才有診斷價值——可以標記出『模型難判』的案例送人工；同家族偏誤高度相關，會一起錯給你虛假信心",
    "這樣算出來的平均分數比較高",
    "因為一個模型太慢，要兩個分攤速度",
    "為了湊滿 4 次 API 呼叫的額度"
  ]; var ANS=0;
  var EXP="【正解】A。雙模型盲評的目的不是『多一個分數取平均』，而是『製造一個獨立對照』。同公司、同訓練法的模型，偏誤高度相關——它們會在同樣的地方一起對、一起錯，你拿到的一致是假的安心。換成不同家族，偏誤才會錯開：它們一致的地方比較可信，它們分歧的地方正好標記出『這題客觀上就難判』，可以送人工覆核。這呼應卡172 的 non-gameable(對照要來自你控制之外)與卡24(驗你的裁判)。B 錯：盲評不是為了拉高分、分歧大的還會被扣進人審。C 錯:速度不是理由，而且是平行各評全部、非分攤。D 錯：呼叫次數是結果不是目的。";
  var qEl=document.getElementById("qz173-q"), oEl=document.getElementById("qz173-opts"), eEl=document.getElementById("qz173-exp");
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
<figcaption>↑ 點一個選項即時對錯＋解析。關鍵：雙模型不是為了取平均，是為了製造「你控制之外的獨立對照」，讓分歧能診斷出該送人審的難案。<span class="en">Click for instant feedback; the key: dual models aren't for averaging — they create an independent control outside your control, so divergence can diagnose the hard cases that need a human.</span></figcaption>
</figure>

## 一句話帶走 · One line to take away

**用 LLM 大規模評分，重點不是「模型多會打分」，是「治理多嚴」：便宜模型先摘要、貴模型只做關鍵判斷；兩個不同家族的模型獨立盲評互為對照；給分差超門檻就標記；高分歧一定送人工覆核；而且 facet／權重／門檻要在看資料前就凍結，結果不能回頭改程序。分歧不是雜訊，是「這題需要人」的訊號——把一個會錯的裁判，框成一個結果可信的系統。**

::: en
**Grading at scale with an LLM is about governance rigor, not how well the model scores: a cheap model summarizes and an expensive one makes only the key judgments; two different model families judge blind as mutual controls; divergence beyond a threshold is flagged; high-divergence cases always go to human review; and facets/weights/thresholds are frozen before seeing data, with results never retro-editing the procedure. Divergence isn't noise — it's the signal that a case needs a human. Frame a fallible judge into a trustworthy system.**
:::
