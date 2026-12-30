---
id: "172"
slug: deterministic-shell-probabilistic-core
tag: 代理工程
title: "用確定性外殼包住機率性核心：為什麼可信的 agent ＝ deterministic shell × probabilistic core"
title_en: "Wrapping a Probabilistic Core in a Deterministic Shell: Why a Trustworthy Agent = Deterministic Shell × Probabilistic Core"
title_short: 確定性外殼
summary: 我的統整觀點:LLM 的核心天生是機率性的——同一個輸入，今天對、明天可能錯，你無法保證它永遠正確。所以「讓模型更聰明」不是可信 agent 的答案；真正的答案是在機率性核心外面包一層確定性外殼(deterministic shell)：用 scripts/、驗證、retry、結構化輸出、閘門，把「不可預測的生成」框進「可被客觀驗證的結果」。關鍵在外殼的驗證指標必須不可被鑽(non-gameable)——否則 agent 會學會騙過你的檢查而非真的做對。這正是我做過的每一件 trustworthy 工作的同一個骨架:交付前的決定性閘門(擋豆腐/缺字)、Maker/Checker 盲評、答案契約驗證器(強制結論→條件→推理)、judge-pilot 的預註冊規則。這張卡用一門真實課程的期末專案當佐證:它要學生在業界 agent 平台(NousResearch Hermes)上寫符合 agentskills.io 的 skill，核心原則一字不差就是「deterministic shell wrapping probabilistic core」。並用萌蝦家族演:Manten 負責生成(機率核心)、IKARI 負責驗證把關(確定外殼)、5A10 把外殼接上核心。「可信＝確定外殼×機率核心」與「驗證指標必須不可鑽」之論述為作者原創工作框架;TAICA Final Project(Hermes/agentskills.io)僅作「真實課程以此為壓軸原則」的引據，非骨架，且不揭個人系統實作細節。
summary_en: "My unifying view: an LLM core is inherently probabilistic — same input, right today, maybe wrong tomorrow; you can't guarantee it's always correct. So 'make the model smarter' is not the answer for a trustworthy agent; the answer is to wrap the probabilistic core in a deterministic shell: scripts/, verification, retry, structured output, gates that frame 'unpredictable generation' into 'objectively verifiable results.' The key is that the shell's verification metric must be non-gameable — otherwise the agent learns to fool your check instead of actually succeeding. This is the same backbone of every trustworthy thing I've built: a deterministic delivery gate (blocking tofu/missing text), blind Maker/Checker, an answer-contract validator (forcing conclusion→conditions→reasoning), the pre-registered rules of judge-pilot. This card uses a real course's final project as evidence: students write an agentskills.io-compliant skill on an industry agent platform (NousResearch Hermes), and its core principle is verbatim 'deterministic shell wrapping probabilistic core.' The crayfish family enacts it: Manten generates (probabilistic core), IKARI verifies and gates (deterministic shell), 5A10 wires the shell onto the core. The 'trustworthy = deterministic shell × probabilistic core' thesis and 'the verification metric must be non-gameable' are the author's own working framework; the TAICA final project (Hermes / agentskills.io) is cited only as evidence that a real course makes this its capstone — not as the backbone — and no personal-system internals are exposed."
links: [171-genai-app-engineering-four-mindsets, 01-rag-faithfulness, 24-evaluate-the-evaluator]
---

## 是什麼 · What it is

**一個殘酷的事實：LLM 的核心是機率性的。** 同一個 prompt，今天給你對的答案，明天可能給你一個長得一模一樣、卻是錯的答案。你永遠無法「保證」一次生成是正確的。所以——**「把模型調得更聰明」從來不是可信 agent 的答案**。再聰明的核心，只要它會錯、而你分不出對錯，它就不可信。

**真正的答案是：在機率性核心外面，包一層確定性外殼。**

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 340" width="100%" role="img" aria-label="確定性外殼包住機率性核心:中間是機率核心(LLM生成,會對會錯),外面一圈確定外殼(驗證/retry/結構化輸出/閘門),只讓通過驗證的結果出去,沒過的擋下或標記。">
<rect x="0" y="0" width="720" height="340" rx="16" fill="#0F1535"/>
<text x="360" y="32" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="17" font-weight="700">確定性外殼 × 機率性核心</text>
<!-- shell ring -->
<rect x="120" y="58" width="480" height="210" rx="18" fill="#122A44" stroke="#1E88E5" stroke-width="3" stroke-dasharray="2 0"/>
<text x="360" y="84" text-anchor="middle" fill="#7FB8F0" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">deterministic shell（確定性外殼）＝ 你寫的 scripts／驗證／retry／閘門</text>
<!-- core -->
<rect x="250" y="104" width="220" height="110" rx="14" fill="#2A1830" stroke="#A78BFA" stroke-width="2"/>
<text x="360" y="128" text-anchor="middle" fill="#C9B6FF" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">probabilistic core</text>
<text x="360" y="150" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12">LLM 生成</text>
<text x="360" y="170" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12">（會對、也會錯，</text>
<text x="360" y="188" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="12">不保證正確）</text>
<image href="../assets/acro-manten.png" x="338" y="192" width="44" height="18" preserveAspectRatio="xMidYMid slice"/>
<!-- verify gate -->
<rect x="140" y="226" width="200" height="30" rx="8" fill="#16351F" stroke="#34C759"/><text x="240" y="246" text-anchor="middle" fill="#80E0A0" font-family="monospace" font-size="12" font-weight="700">## Verification（驗證區）</text>
<rect x="356" y="226" width="110" height="30" rx="8" fill="#2A2410" stroke="#F2C14E"/><text x="411" y="246" text-anchor="middle" fill="#FFD166" font-family="monospace" font-size="12" font-weight="700">retry</text>
<rect x="480" y="226" width="104" height="30" rx="8" fill="#16351F" stroke="#34C759"/><text x="532" y="246" text-anchor="middle" fill="#80E0A0" font-family="monospace" font-size="11" font-weight="700">結構化輸出</text>
<image href="../assets/acro-ikari.png" x="590" y="150" width="46" height="32"/>
<text x="636" y="196" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="10">IKARI 把關</text>
<!-- flow out -->
<line x1="600" y1="163" x2="672" y2="163" stroke="#34C759" stroke-width="3" marker-end="url(#ar172)"/>
<defs><marker id="ar172" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#34C759"/></marker></defs>
<text x="360" y="296" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12">核心可以錯，但只有「通過確定性驗證」的結果能出去；沒過的被擋下或明確標記</text>
<text x="360" y="320" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">外殼不讓核心變聰明——它讓核心的輸出變「可信」（你永遠知道它到底對不對）</text>
</svg>
<figcaption>↑ <strong>確定性外殼 × 機率性核心</strong>：中間的 <strong>LLM 生成</strong>是機率核心（會對也會錯，Manten 負責），外面一圈<strong>確定性外殼</strong>（<code>## Verification</code> 驗證、<code>retry</code>、結構化輸出、閘門，IKARI 把關）。核心可以錯，但<strong>只有通過確定性驗證的結果能出去</strong>，沒過的被擋下或明確標記。外殼不讓核心變聰明——它讓核心的輸出變「可信」：你永遠知道它到底對不對。<span class="en">A probabilistic LLM core (right or wrong) sits inside a deterministic shell (Verification, retry, structured output, gates). The core may err, but only results passing deterministic verification get out; failures are blocked or explicitly flagged. The shell doesn't make the core smarter — it makes the core's output trustworthy: you always know whether it's correct.</span></figcaption>
</figure>

**關鍵的關鍵：外殼的驗證指標必須「不可被鑽」(non-gameable)。** 如果你的檢查可以被「表面滿足」——例如只檢查「有沒有輸出 JSON」而不檢查「JSON 內容對不對」——那機率核心會很快學會（或剛好矇到）騙過你的檢查，而不是真的做對。**可驗證性的價值，等於你的驗證指標有多難被鑽。** 檢查「跑得出來」很弱；檢查「跑出來且對 hidden set 比對正確」才強。

**這不是新概念——它是我做過的每一件 trustworthy 工作的同一個骨架：**

| 機率核心（會錯的那塊） | 我包的確定性外殼 |
|---|---|
| LLM 生成講義 / 投影片 | 交付前決定性閘門：掃豆腐字、缺字、版面格子——沒過不準交 |
| LLM 當評分裁判 | Maker/Checker 盲評：生成者與驗證者分離，驗證者獨立判 |
| LLM 回答資格考題 | 答案契約驗證器：強制「結論 → 條件 → 推理」結構，缺一不過 |
| LLM 當忠實度 judge | judge-pilot 預註冊規則：先定規則再看資料，結果不能回頭改程序 |

::: en
**A hard fact: the LLM core is probabilistic** — same prompt, right today, maybe wrong tomorrow; you can never *guarantee* a single generation is correct. So "make the model smarter" is never the answer for a trustworthy agent: however smart the core, if it can err and you can't tell right from wrong, it isn't trustworthy. **The real answer: wrap the probabilistic core in a deterministic shell** — scripts/, verification, retry, structured output, gates — so only results passing deterministic checks get out. **The crux: the verification metric must be non-gameable.** If your check can be surface-satisfied (e.g. "did it emit JSON?" without checking the JSON is correct), the core quickly learns (or flukes) to fool the check instead of truly succeeding. Verifiability's value equals how hard your metric is to game — "it runs" is weak; "it runs and matches a hidden set" is strong. This is the same backbone of every trustworthy thing I've built: a deterministic delivery gate (tofu/missing-text scan), blind Maker/Checker separation, an answer-contract validator (conclusion→conditions→reasoning), judge-pilot's pre-registered rules.
:::

::: src
出處 Source：「可信 agent ＝ 確定性外殼 × 機率性核心」「驗證指標必須不可被鑽(non-gameable)」為作者(Emma)長期實踐的工作框架，對應其既有系統：交付決定性閘門(verify_delivery/Stop hook)、Maker/Checker 驗證紀律、nycu 答案契約驗證器、judge-pilot 預註冊治理(皆作者自有，細節不在本卡外露)。被引據的真實課程為 TAICA 跨校課・成大 莊坤達「生成式 AI 應用系統與工程」期末專案「Verifiable Skills & Multi-Agent Engineering on Hermes Agent」公開規格頁(ktchuang.github.io)——其明述核心原則為「deterministic shell wrapping probabilistic core」、要求以 agentskills.io 標準為 NousResearch Hermes Agent 撰寫含 ## Verification 的 skill、並設計不可 gameable 的 verifiability metric，本卡僅引其「一門真實課程以此為壓軸原則」作佐證，未複製其規格內文。萌蝦家族為作者自有品牌角色之比喻。The thesis and the non-gameable principle are the author's own long-practiced framework; the cited course is the public TAICA/NCKU AIASE final-project spec page, referenced only as evidence that a real course makes this its capstone principle (no spec text reproduced). Crayfish are the author's own brand characters.
:::

---

**動手玩：把確定性外殼開關打開／關掉，看同一個機率核心的輸出可不可信**——

<figure class="lesson-hero" style="margin:10px 0">
<div id="ds172" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：外殼開 vs 關，同一個 LLM 跑 5 次</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: the core's accuracy is identical; only trustworthiness changes</div>
<div style="text-align:center;margin-bottom:10px">
<button type="button" id="ds172-toggle" style="padding:9px 18px;border:none;border-radius:20px;background:#E74238;color:#fff;font-weight:700;cursor:pointer;font-size:13px">確定性外殼：關 ✕（點我切換）</button>
</div>
<div id="ds172-runs" style="display:flex;flex-direction:column;gap:5px;margin:8px 0"></div>
<div id="ds172-verdict" style="font-size:13px;margin-top:10px;min-height:44px;line-height:1.6;background:#1A2140;border-radius:8px;padding:10px"></div>
</div>
<script>
(function(){
  // 機率核心 5 次輸出固定（開關不改變核心對錯，只改變你分不分得出來）
  var CORE=[{ok:true},{ok:false},{ok:true},{ok:false},{ok:true}]; // 3對2錯
  var on=false;
  var tog=document.getElementById("ds172-toggle"), runs=document.getElementById("ds172-runs"), vd=document.getElementById("ds172-verdict");
  function render(){
    tog.textContent = on? "確定性外殼：開 ✓（點我切換）":"確定性外殼：關 ✕（點我切換）";
    tog.style.background = on? "#34C759":"#E74238"; tog.style.color = on? "#0F1535":"#fff";
    runs.innerHTML="";
    CORE.forEach(function(r,i){
      var label, col, sub;
      if(!on){ label="輸出 #"+(i+1)+"：（看起來都正常，無法分辨）"; col="#2A3357"; sub="raw LLM 輸出，沒有驗證——你不知道它對不對"; }
      else {
        if(r.ok){ label="輸出 #"+(i+1)+"：✅ 驗證通過"; col="#16351F"; sub="scripts/ 驗證 → 對 hidden set 比對正確 → 放行"; }
        else { label="輸出 #"+(i+1)+"：⚑ 驗證不過 → 已擋下／標記"; col="#2A1620"; sub="scripts/ 驗證抓到錯 → retry 後仍錯 → 不放行、明確標記"; }
      }
      var d=document.createElement("div");
      d.style.cssText="border-radius:6px;padding:8px 11px;background:"+col+";font-size:12px;font-weight:700";
      d.innerHTML=label+'<div style="font-weight:400;color:#9aa5c4;font-size:11px;margin-top:2px">'+sub+'</div>';
      runs.appendChild(d);
    });
    if(!on){ vd.innerHTML='<b style="color:#FF8A80">外殼關：核心 3 對 2 錯，但 5 個輸出看起來一模一樣</b> —— 你<b>分不出</b>哪個能用。交出去＝賭博。機率核心本身沒救。'; }
    else { vd.innerHTML='<b style="color:#34C759">外殼開：核心還是 3 對 2 錯（外殼沒讓它變聰明）</b>，但現在<b>每個輸出都被標成「驗證過」或「擋下」</b> —— 你永遠知道能信哪個。這就是可信：不是零錯誤，是<b>錯誤被攔得住、說得清</b>。'; }
  }
  tog.onclick=function(){ on=!on; render(); };
  render();
})();
</script>
<figcaption>↑ 切換外殼開／關：<strong>核心的對錯率完全沒變</strong>（一樣 3 對 2 錯）。關：5 個輸出看起來都一樣，你分不出能用哪個＝賭博。開：每個輸出被標成「驗證過」或「擋下／標記」，你永遠知道能信哪個。<strong>可信不是零錯誤，是錯誤被攔得住、說得清。</strong><span class="en">Toggle the shell: the core's accuracy is unchanged (still 3 right, 2 wrong). Off: all five look identical — you can't tell which is usable (gambling). On: each is labeled verified or blocked/flagged — you always know what to trust. Trustworthy isn't zero errors; it's errors that are caught and accounted for.</span></figcaption>
</figure>

## 為什麼重要 · Why it matters

**第一：這把「可信」從玄學變成工程。** 很多人談「AI 可不可信」停在感覺層（「它看起來蠻準的」）。確定性外殼把它變成可建造、可檢查的東西：你不需要核心永不犯錯（不可能），你需要的是**一層會攔錯、會標記、會重試的殼**。可信的定義因此從「零錯誤」變成「**錯誤被攔得住、說得清**」——這是能真的動手蓋的規格，不是許願。

**第二：non-gameable 是整件事的生死線。** 外殼的價值完全等於驗證指標有多難被鑽。弱指標（「有沒有輸出」「跑不跑得動」）會被機率核心輕易矇過，給你虛假的安全感；強指標（「對 hidden set 比對正確」「結構完整且每條主張可追溯」）才真的擋得住。<code>[[24-evaluate-the-evaluator]]</code> 講的「驗你的裁判」就是這件事的延伸：連驗證者本身都要被驗證，否則外殼只是裝飾。

**第三：這是整個 GenAI 應用工程的收斂點，也是這個講義站的信念。** 回看 <code>[[171-genai-app-engineering-four-mindsets]]</code> 的四層——Harness（給 agent 能安全動手的裝備）和 Loop（內迴圈自檢）其實都在蓋這層外殼；<code>[[01-rag-faithfulness]]</code> 的忠實度閘門也是外殼的一種。它們不是各自獨立的技巧，而是同一個原則的不同切面：**把機率性的生成，框進可被客觀驗證的結果**。一門真實的業界導向課程把這個原則放在期末壓軸、要學生在真平台上做出來——正說明它不是學術理想，是工程現實。**agent 的競爭力不在模型多聰明，在你的外殼多難被鑽。**

::: en
**First: it turns "trustworthy" from mysticism into engineering.** Many stop at feeling ("it seems accurate"). The deterministic shell makes it buildable and checkable: you don't need a core that never errs (impossible) — you need a shell that catches, flags, and retries. Trustworthy thus shifts from "zero errors" to "errors caught and accounted for" — a spec you can actually build. **Second: non-gameable is the life-or-death line.** The shell's value equals how hard the metric is to game. Weak metrics ("did it output?", "does it run?") get fluked past, giving false safety; strong ones ("matches a hidden set", "structurally complete with every claim traceable") actually hold. Card 24's "evaluate the evaluator" extends this: even the verifier must be verified, or the shell is decoration. **Third: it's the convergence point of all GenAI app engineering, and this site's creed.** In card 171's four layers, Harness and the Loop's inner self-check are both building this shell; card 01's faithfulness gate is a shell too. They aren't separate tricks but facets of one principle: frame probabilistic generation into objectively verifiable results. A real industry-oriented course makes this its capstone on a real platform — proof it's engineering reality, not academic ideal. An agent's edge isn't how smart the model is; it's how hard your shell is to game.
:::

## 練習題 · Practice

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz172" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：哪一個才是「不可被鑽」的驗證指標？</div>
<div id="qz172-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz172-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz172-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="你為一個 text2sql skill 寫確定性外殼的驗證區。目標是『不可被鑽(non-gameable)』。下面哪個驗證指標<b>最難被機率核心矇過、最能證明它真的做對</b>？";
  var OPT=[
    "實際在資料庫上執行產生的 SQL，把回傳結果對一組 hidden 測試題的正確答案逐筆比對，全中才算通過",
    "檢查輸出字串裡有沒有出現 SELECT 這個字",
    "檢查有沒有吐出一段非空的 JSON",
    "問 LLM 自己『你這題做對了嗎？』，它說對就算對"
  ]; var ANS=0;
  var EXP="【正解】A。non-gameable 的核心是：驗證要綁在『真實、客觀、學生看不到答案』的結果上。A 把 SQL 真的跑起來、對 hidden set 比對——要矇過它只能真的寫對 SQL，無法靠表面功夫，這才是強指標。B『有沒有 SELECT』：隨便寫 SELECT 1 就過，純表面。C『有沒有 JSON』：格式對不等於內容對，機率核心最會生成『長得對』的垃圾。D『問模型自己對不對』：等於讓機率核心當自己的裁判——它會自信地說對(幻覺)，而且可被 prompt 操弄，是最糟的自評陷阱(呼應卡24『驗你的裁判』：裁判本身要被獨立驗證)。口訣：驗證要綁在你控制的客觀事實上，不能綁在模型自己的宣稱上。";
  var qEl=document.getElementById("qz172-q"), oEl=document.getElementById("qz172-opts"), eEl=document.getElementById("qz172-exp");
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
<figcaption>↑ 點一個選項即時對錯＋解析。口訣：驗證要綁在「你控制的客觀事實」（跑起來、對 hidden set），不能綁在「模型自己的宣稱」（它說它對）。<span class="en">Click for instant feedback; the maxim: bind verification to objective facts you control (it runs, it matches a hidden set), never to the model's own claim (it says it's right).</span></figcaption>
</figure>

## 一句話帶走 · One line to take away

**LLM 核心永遠是機率性的、會錯；可信的 agent 不是靠把核心調到不會錯（不可能），而是在外面包一層確定性外殼——驗證、retry、結構化輸出、閘門——只讓通過驗證的結果出去，沒過的擋下或標記。而外殼的全部價值，等於它的驗證指標有多難被鑽：綁在你控制的客觀事實上（跑起來、對 hidden set 比對），絕不綁在模型自己說「我對了」。可信＝錯誤被攔得住、說得清。**

::: en
**An LLM core is always probabilistic and can err; a trustworthy agent isn't built by tuning the core to never fail (impossible) but by wrapping it in a deterministic shell — verification, retry, structured output, gates — so only verified results get out and failures are blocked or flagged. The shell's entire value equals how hard its metric is to game: bind it to objective facts you control (it runs, it matches a hidden set), never to the model's own claim that it succeeded. Trustworthy = errors caught and accounted for.**
:::
