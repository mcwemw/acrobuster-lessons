---
id: "177"
slug: spec-is-the-real-source-code
tag: 代理工程
title: "Vibe Coding 時代，規格(spec)才是真正的原始碼——你 debug 的是 spec，不是 code"
title_en: "In Vibe Coding, the Spec Is the Real Source Code — You Debug the Spec, Not the Code"
title_short: Spec 才是原始碼
summary: 我的統整觀點:當 80% 的 code 由 agent 生成，人手改那份 code 幾乎沒有意義——改完下一次重生成又被蓋掉。真正穩定、可重現、可驗證的控制面不是 code，是 spec(規格)。所以 Spec-Driven Development(SDD)不是「寫 code 前先寫文件」的老派儀式,而是把 spec 當成「人的意圖」與「機率式生成」之間那份確定性契約:PRD 講 what/why、SDD 講 how,而且驗收標準(acceptance criteria)要寫到能被機器判對錯。這直接呼應我一貫的 X-Driven 紀律:先有可驗證的規格/測試,才讓生成去填——生成是取樣,spec 是你拿來比對的那把尺。一個關鍵的操作轉向:系統壞了,你不是去手 patch 那段生成的 code(那是症狀),而是去改 spec 再重生成(治本)——因為 spec 是唯一真相源,手改 code 會讓 spec 與 code 漂移、下次重生成就打架。這也是為什麼 SDD 作業的重點是「把 spec 從 v1.0 優化到 v2.0」:你迭代的是規格,不是程式。SDD/PRD→SDD、vibe coding 的 spec 優化流程為該課程教材引據;「spec 才是原始碼、debug 的是 spec、spec 是可驗證性的控制面」與我 X-Driven 紀律之連結為作者原創。
summary_en: "My unifying view: when 80% of code is agent-generated, hand-editing that code is nearly pointless — the next regeneration overwrites your patch. The stable, reproducible, verifiable control surface is not the code, it's the spec. So Spec-Driven Development (SDD) isn't the old ritual of 'write docs before code' — it's treating the spec as the deterministic contract between human intent and probabilistic generation: a PRD states what/why, an SDD states how, and acceptance criteria must be written so a machine can judge pass/fail. This mirrors my standing X-Driven discipline: a verifiable spec/test comes first, then generation fills it in — generation is sampling, the spec is the ruler you measure against. A key operational flip: when the system breaks, you don't hand-patch the generated code (that's the symptom), you fix the spec and regenerate (the root) — because the spec is the single source of truth, and hand-editing code makes spec and code drift so the next regen fights you. This is why the SDD assignment is about optimizing the spec from v1.0 to v2.0: you iterate the specification, not the program. The PRD→SDD / spec-optimization flow is cited from the course material; the 'spec is the real source code / you debug the spec / spec is the control surface for verifiability' thesis and its link to my X-Driven discipline are the author's."
links: [172-deterministic-shell-probabilistic-core, 91-decompose-into-verification-gates, 90-be-the-boss-design-the-harness]
---

## 是什麼 · What it is

**在 AI 幫你寫掉 80% 程式碼的時代，一個反直覺但致命的事實：你手改的那份 code，幾乎沒有意義。** 因為下一次你換個 prompt 重新生成，patch 就被蓋掉了。那什麼才是穩定、可重現、可驗證的東西？**不是 code，是 spec（規格）。**

> **Spec-Driven Development（SDD）不是「寫 code 前先寫份文件」的老派儀式——它是把 spec 當成「人的意圖」與「機率式生成」之間那份確定性契約。**

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 320" width="100%" role="img" aria-label="SDD:人的意圖(PRD:what/why)→spec(確定性契約,含可被機器判對錯的驗收標準)→agent生成code(機率式取樣)→拿spec當尺去驗。系統壞了改spec再重生成,不是手patch code。spec是唯一真相源。">
<rect x="0" y="0" width="720" height="320" rx="16" fill="#0F1535"/>
<text x="360" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">spec 是意圖與生成之間的確定性契約</text>
<!-- intent -->
<rect x="24" y="60" width="150" height="90" rx="10" fill="#1A2140" stroke="#5BC0EB" stroke-width="2"/>
<text x="99" y="84" text-anchor="middle" fill="#8FD3F4" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">人的意圖</text>
<g fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11"><text x="40" y="106">PRD：what / why</text><text x="40" y="126">模糊、高層次</text><text x="40" y="144">「我想要一個…」</text></g>
<image href="../assets/acro-5a10.png" x="130" y="120" width="40" height="26"/>
<!-- spec (center, the contract) -->
<rect x="210" y="52" width="180" height="150" rx="12" fill="#16351F" stroke="#34C759" stroke-width="3"/>
<text x="300" y="78" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">spec（確定性契約）</text>
<g fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11"><text x="226" y="100">· SDD：how</text><text x="226" y="120">· 介面／資料流／邊界</text><text x="226" y="140">· 驗收標準(acceptance</text><text x="226" y="156">  criteria)：機器可判</text><text x="300" y="182" text-anchor="middle" fill="#80E0A0" font-weight="700">= 唯一真相源</text></g>
<!-- generation -->
<rect x="426" y="60" width="150" height="90" rx="10" fill="#2A1620" stroke="#E74238" stroke-width="2"/>
<text x="501" y="84" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">agent 生成 code</text>
<g fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11"><text x="442" y="106">機率式取樣</text><text x="442" y="126">每次可能不同</text><text x="442" y="144">= 可拋棄、可重生</text></g>
<image href="../assets/acro-manten.png" x="532" y="120" width="40" height="26"/>
<!-- verify -->
<rect x="600" y="60" width="96" height="90" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="648" y="84" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">驗</text>
<text x="648" y="106" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10.5">拿 spec</text>
<text x="648" y="122" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10.5">當尺比對</text>
<image href="../assets/acro-ikari.png" x="626" y="126" width="44" height="22"/>
<line x1="174" y1="105" x2="208" y2="115" stroke="#34C759" stroke-width="2" marker-end="url(#ar177)"/>
<line x1="390" y1="115" x2="424" y2="105" stroke="#E74238" stroke-width="2" marker-end="url(#ar177)"/>
<line x1="576" y1="105" x2="598" y2="105" stroke="#F2C14E" stroke-width="2" marker-end="url(#ar177)"/>
<!-- fix loop -->
<path d="M648 150 L648 250 L300 250 L300 204" fill="none" stroke="#FFD166" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#ar177)"/>
<text x="474" y="244" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">壞了→改 spec 再重生成（治本），不是手 patch code（症狀）</text>
<rect x="24" y="274" width="672" height="34" rx="8" fill="#141A33" stroke="#2A3357" stroke-width="1"/>
<text x="360" y="296" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="12.5" font-weight="700">你 debug 的是 spec，不是 code — 迭代規格(v1.0→v2.0)，不是迭代程式</text>
<defs><marker id="ar177" markerWidth="9" markerHeight="9" refX="5" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#8892b0"/></marker></defs>
</svg>
<figcaption>↑ 人的意圖（PRD：what/why，模糊）→ <strong>spec（SDD：how，含機器可判的驗收標準，唯一真相源）</strong>→ agent 生成 code（機率式、可拋棄可重生）→ 拿 spec 當尺去驗。系統壞了：<strong>改 spec 再重生成（治本）</strong>，不是手 patch 生成的 code（症狀、會讓 spec/code 漂移）。<span class="en">Intent (PRD: what/why, vague) → spec (SDD: how, with machine-checkable acceptance criteria, the single source of truth) → agent generates code (probabilistic, disposable, regenerable) → verify against the spec. When it breaks: fix the spec and regenerate (root cause), don't hand-patch generated code (symptom; causes spec/code drift).</span></figcaption>
</figure>

**為什麼「spec 才是原始碼」？** 因為可重現性：同一份精確 spec，今天和明天生成的 code 會收斂到同一個行為；而手改過的 code，一旦重生成就被蓋掉、還讓 spec 說謊。這就是為什麼 SDD 作業的重點是**「把 spec 從 v1.0 優化到 v2.0」——你迭代的是規格，不是程式**。

::: en
**In the era where AI writes 80% of your code, a counterintuitive but fatal fact: the code you hand-edit is nearly meaningless** — the next regeneration overwrites your patch. What's stable, reproducible, verifiable? Not the code — the spec. **SDD isn't the old ritual of "write docs before code"; it's treating the spec as the deterministic contract between human intent and probabilistic generation.** A PRD states what/why (vague, high-level); an SDD states how, with acceptance criteria written so a machine can judge pass/fail. **Why is the spec the "real source code"? Reproducibility:** one precise spec converges to the same behaviour today and tomorrow; hand-edited code gets overwritten on regen and makes the spec lie. That's why the SDD assignment is about **optimizing the spec from v1.0 to v2.0 — you iterate the specification, not the program.**
:::

::: src
出處 Source：Spec-Driven Development(SDD)、PRD→SDD 的區分、「把 spec 從 v1.0 優化到 v2.0」的迭代作業設計、vibe coding 下價值從「製造軟體」轉向「策展／分發／品質保證」、以及「軟體民主化催生新的軟體安全認證/品質保證」等事實，引據自 TAICA 跨校課・成大 莊坤達「生成式 AI 應用系統與工程」W2「Basis of Vibe Coding」與 HW2「規格 SDD 優化實作(v1.0→v2.0)」公開教材(github.com/ktchuang/TAICA_AIASE2026)。本卡僅引其課程主題與作業設計作佐證，未複製教材內文。「spec 才是真正的原始碼、你 debug 的是 spec 不是 code、spec 是可驗證性的確定性契約與控制面」之論述組織，及其與作者(Emma)自有 X-Driven 驗證紀律(先有可驗證規格/測試再讓生成去填、決定性閘門、Maker/Checker、不可自評)的連結，為作者原創教學設計。萌蝦家族為作者自有品牌角色之比喻。The SDD / PRD→SDD distinction and the v1.0→v2.0 spec-optimization assignment are cited from the public TAICA/NCKU AIASE W2 + HW2 material (course topics and assignment design only, no material text reproduced). The 'spec is the real source code' thesis and its link to the author's X-Driven verification discipline are the author's.
:::

---

**動手玩：哪一句是「可驗證的 spec」，哪一句只是「許願」？**——

<figure class="lesson-hero" style="margin:10px 0">
<div id="sp177" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：這句 spec 機器能判對錯嗎？</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: verifiable spec vs wishful prompt</div>
<div id="sp177-chips" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:12px"></div>
<div id="sp177-panel" style="background:#1A2140;border-radius:10px;padding:14px;min-height:150px"></div>
</div>
<script>
(function(){
  var T=[
    {n:"「做一個好用的股票查詢功能」",ok:false,note:"許願，不是 spec。『好用』無法被機器判對錯——沒有輸入格式、沒有輸出欄位、沒有邊界條件。agent 生成後你無從驗起，只能憑感覺。這正是 vibe coding 失控的起點。"},
    {n:"「輸入股票代號(4碼數字)，回傳最近 5 個交易日的收盤價 JSON；查無代號回傳 404 與錯誤訊息」",ok:true,note:"可驗證的 spec。輸入格式、輸出 schema、錯誤路徑都明確——機器可以自動判對錯(給 2330 應得 5 筆、給 9999 應得 404)。這份 spec 本身就是驗收標準。"},
    {n:"「讓它跑快一點」",ok:false,note:"許願。『快一點』沒有數字。可驗證版本要寫:『單次查詢 p95 延遲 < 300ms、記憶體 < 128MB』——有了數字才量得出來、才驗得了。"},
    {n:"「畫面要美觀、符合現代設計」",ok:false,note:"許願。美感無法機器判。若真要納入 spec,得降為可驗收項:『深色模式對比度 ≥ WCAG AA 4.5:1、行動版 375px 寬不破版』。"},
    {n:"「批次匯入 CSV 後，資料列數必須等於來源行數，且每列 6 個欄位齊全，否則整批 rollback」",ok:true,note:"可驗證的 spec:有不變式(列數相等)、有欄位完整性、有失敗行為(rollback)。這就是把『模糊目標拆成具體可測量指標』——把混亂變成 agent 可執行、你可驗證的清晰路徑。"}
  ];
  var chips=document.getElementById("sp177-chips"), panel=document.getElementById("sp177-panel"); var cur=0;
  function render(){
    var t=T[cur]; var col=t.ok?"#34C759":"#E74238"; var tag=t.ok?"✅ 可驗證的 spec":"❌ 只是許願（不可驗）";
    panel.innerHTML=
      '<div style="font-size:14px;font-weight:700;line-height:1.5">'+t.n+'</div>'+
      '<div style="margin:12px 0;font-size:18px;font-weight:700;color:'+col+'">'+tag+'</div>'+
      '<div style="font-size:13px;line-height:1.65;color:#E8ECF7">'+t.note+'</div>';
  }
  T.forEach(function(t,i){
    var b=document.createElement("button"); b.type="button"; b.textContent=(i+1);
    b.title=t.n;
    b.style.cssText="width:34px;height:34px;border:2px solid #2A3357;border-radius:17px;background:#141A33;color:#F5F7FC;font-weight:700;cursor:pointer;font-size:13px;font-family:Helvetica,Arial,sans-serif";
    b.onclick=function(){ cur=i; Array.prototype.forEach.call(chips.children,function(x,j){ var c=T[j].ok?"#34C759":"#E74238"; x.style.background=(j===i)?c:"#141A33"; x.style.color=(j===i)?"#0F1535":"#F5F7FC"; }); render(); };
    chips.appendChild(b);
  });
  chips.children[0].style.background="#E74238"; chips.children[0].style.color="#0F1535"; render();
})();
</script>
<figcaption>↑ 點編號 1–5：能寫出輸入格式／輸出 schema／邊界／數字門檻的才是可驗證 spec（機器能判對錯）；「好用、美觀、快一點」是許願（驗不了）。把模糊目標拆成具體可測量指標＝把混亂變成可驗證的路徑。<span class="en">Click 1–5: a spec with input format / output schema / boundaries / numeric thresholds is verifiable (machine-checkable); "nice, beautiful, faster" are wishes (unverifiable). Turning vague goals into concrete measurable criteria = turning chaos into a verifiable path.</span></figcaption>
</figure>

## 為什麼重要 · Why it matters

**第一：spec 是可驗證性的控制面。** <code>[[172-deterministic-shell-probabilistic-core]]</code> 說機率式核心要靠確定性外殼框住；SDD 就是在生成「之前」先立好那層外殼——驗收標準寫得夠硬，生成出來的 code 才有一把客觀的尺可以量。沒有 spec 的 vibe coding，等於沒有驗收條件的交付：你只能憑感覺說「看起來對」，這正是 <code>[[91-decompose-into-verification-gates]]</code> 要消滅的東西。

**第二：spec 是唯一真相源，所以你 debug 的是 spec。** 這是最大的操作轉向。傳統上 code 是真相，文件會過期；vibe coding 反過來——code 是機率式、可拋棄的產物，spec 才是穩定契約。系統壞了，去手 patch 生成的 code 是治標（下次重生成就被蓋掉，還讓 spec 與 code 漂移）；去改 spec 再重生成才是治本。**手改 code＝讓真相源說謊。**

**第三：這跟我一貫的 X-Driven 紀律是同一件事。** 先有可驗證的規格／測試，才讓生成去填——生成是取樣（<code>[[90-be-the-boss-design-the-harness]]</code>：你是設計 harness 的老闆，不是逐行校稿的工），spec 是你拿來比對的那把尺。SDD 把「spec v1.0→v2.0」當作業，正是在練「迭代規格而非程式」這個肌肉：規格講清楚了，生成自然收斂；規格含糊，再強的模型也只是把你的含糊放大。

::: en
**First: the spec is the control surface for verifiability.** Card 172 says the probabilistic core must be framed by a deterministic shell; SDD erects that shell *before* generation — only with hard-enough acceptance criteria does generated code have an objective ruler. Vibe coding without a spec is delivery without acceptance conditions — you can only *feel* it's right, exactly what card 91 kills. **Second: the spec is the single source of truth, so you debug the spec.** The big flip: traditionally code is truth and docs rot; in vibe coding it's reversed — code is probabilistic and disposable, the spec is the stable contract. Hand-patching generated code is a band-aid (overwritten on regen, causes spec/code drift); fixing the spec and regenerating is the cure. Hand-editing code makes the source of truth lie. **Third: this is my standing X-Driven discipline.** A verifiable spec/test first, then generation fills it (card 90: you're the boss designing the harness, not a line-by-line proofreader); the spec is your measuring ruler. The "spec v1.0→v2.0" assignment trains the muscle of iterating the spec, not the program: a clear spec makes generation converge; a vague spec means even the strongest model just amplifies your vagueness.
:::

## 練習題 · Practice

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz177" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：agent 生成的功能有個 bug，你最該怎麼修？</div>
<div id="qz177-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz177-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz177-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="情境：你用 SDD + agent 生成了一個 CSV 匯入功能。上線後發現:含逗號的欄位(如金額『1,200』)被切成兩欄，資料跑掉。你手上有一份 SDD spec。最該怎麼修？";
  var OPT=[
    "直接打開生成的 parser code，手動加一段處理引號的邏輯，改完就好",
    "在 spec 補上明確規則(『欄位值含逗號時須以雙引號包覆，解析須遵循 RFC 4180』)＋補一條驗收標準(含逗號欄位的測試列)，然後重新生成並拿 spec 驗",
    "回報給 agent『你 parser 寫錯了』，讓它自由發揮重寫一次",
    "把 CSV 改成 TSV 繞過問題，不動 spec 也不動 code"
  ]; var ANS=1;
  var EXP="【正解】B。這題考的就是『你 debug 的是 spec,不是 code』。bug 的根因是 spec 漏講了 CSV 的引號規則(RFC 4180)——spec 沒說清楚,生成自然收斂到錯的行為。正確動作:①在 spec 補明確規則、②補一條機器可判的驗收標準(一列含逗號的測試資料應被正確解析)、③重生成並拿 spec 當尺驗。這樣 spec 仍是唯一真相源、可重現、下次重生成不會再犯。A(手 patch code)是治標:下次換 prompt 重生成,你的 patch 被蓋掉,bug 回來,而且 spec 與 code 已漂移、spec 說謊。C 把根因(spec 含糊)丟給模型『自由發揮』,等於再賭一次機率,驗不了也不可重現。D 繞過不是修——真相源沒更新,問題只是被藏起來。口訣:規格含糊,再強的模型也只是放大你的含糊;改尺(spec),不是改量出來的東西(code)。";
  var qEl=document.getElementById("qz177-q"), oEl=document.getElementById("qz177-opts"), eEl=document.getElementById("qz177-exp");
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
<figcaption>↑ 點一個選項即時對錯＋解析。口訣：bug 的根因常在 spec（尺）不在 code（量出來的東西）；改 spec＋補驗收標準＋重生成，才可重現、不漂移。<span class="en">Click for feedback; the maxim: the root cause often lives in the spec (the ruler), not the code (the measurement); fix the spec + add acceptance criteria + regenerate for reproducibility without drift.</span></figcaption>
</figure>

## 一句話帶走 · One line to take away

**當 80% 的 code 由 agent 生成，手改 code 幾乎沒意義（下次重生成就蓋掉）——真正穩定、可重現、可驗證的控制面是 spec。Spec-Driven Development 的精髓不是「寫 code 前先寫文件」，而是把 spec 當成人意圖與機率生成之間的確定性契約：PRD 講 what/why、SDD 講 how，驗收標準要硬到機器能判對錯。所以你 debug 的是 spec 不是 code，系統壞了改 spec 再重生成（治本）而非手 patch（治標、會漂移），作業迭代的是「規格 v1.0→v2.0」而非程式。這跟 X-Driven 紀律同源：先有可驗證的尺，才讓生成去填；規格含糊，再強的模型也只是放大你的含糊。**

::: en
**When 80% of code is agent-generated, hand-editing code is nearly pointless (overwritten on regen) — the stable, reproducible, verifiable control surface is the spec. SDD's essence isn't "docs before code" but treating the spec as the deterministic contract between human intent and probabilistic generation: PRD states what/why, SDD states how, acceptance criteria hard enough for a machine to judge. So you debug the spec, not the code; when it breaks you fix the spec and regenerate (root cause), not hand-patch (band-aid that drifts); the assignment iterates the spec v1.0→v2.0, not the program. Same root as X-Driven discipline: a verifiable ruler first, then let generation fill it — a vague spec means even the strongest model just amplifies your vagueness.**
:::
