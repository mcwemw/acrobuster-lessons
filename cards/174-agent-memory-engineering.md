---
id: "174"
slug: agent-memory-engineering
tag: 代理工程
title: "Agent 的記憶工程：Capture → Store → Retrieve → Inject，以及為什麼 BM25 有天花板"
title_en: "Memory Engineering for Agents: Capture → Store → Retrieve → Inject, and Why BM25 Has a Ceiling"
title_short: Agent 記憶工程
summary: 我的統整觀點:coding agent 每次 session 結束就失憶，你得一再重述「這專案用 pnpm、commit 要中文」。記憶工程就是在 context window 之外做一層持久記憶，四個動詞:Capture(把互動中值得記的觀察抓下來)→ Store(寫進硬碟，SHA-256 去重)→ Retrieve(下次依當前任務找最相關的幾筆)→ Inject(在 token 預算內注回 context)。關鍵認知有三:①記憶是 Context 工程(決定模型眼前看得到什麼)不是讓模型更聰明；②它掛在 agent 生命週期的兩個攔截點——開工前(inject)、互動時(capture)，不必改 agent 核心；③純字面的 BM25 檢索有天花板(同義、換句話說就配不到)，所以業界走向 hybrid(BM25＋embedding)，而「記憶有沒有用」要用 Recall@k／MRR／nDCG 這種可客觀檢驗的指標量——這正是把主觀變可驗證的確定性外殼。這張卡用一門真實課程的作業當佐證(為本地 Pi coding agent 用 extension 做 Pi Memory，完全本地零雲端成本)，並用萌蝦家族(各自醒來失憶、靠共享記憶撈回進度)演全流程。四動詞框架與「記憶＝Context 工程、BM25 天花板、記憶要可量測」之論述為作者原創工作框架(對應其 memory DB 實務)；TAICA HW4／Pi 僅作「真實作業確實這樣教」的引據，不揭個人系統實作細節。
summary_en: "My unifying view: a coding agent forgets everything when a session ends, so you keep re-explaining 'this project uses pnpm, commits in Chinese.' Memory engineering builds a persistent layer outside the context window, in four verbs: Capture (grab worth-remembering observations) → Store (write to disk, SHA-256 dedup) → Retrieve (find the most relevant entries for the current task) → Inject (put them back into context within a token budget). Three key realizations: (1) memory is Context engineering (deciding what the model sees), not making the model smarter; (2) it hooks two lifecycle interception points — before the agent starts (inject) and during interaction (capture) — without touching the agent core; (3) purely lexical BM25 retrieval has a ceiling (synonyms/paraphrases miss), so industry moves to hybrid (BM25 + embedding), and 'is the memory useful?' must be measured with objective metrics like Recall@k / MRR / nDCG — the deterministic shell that turns subjective into verifiable. This card is evidenced by a real course assignment (build Pi Memory as an extension for a local Pi coding agent, fully local, zero cloud cost) and enacted by the crayfish family (each wakes amnesiac and recovers progress from shared memory). The four-verb framework and the 'memory = Context engineering / BM25 ceiling / memory must be measurable' arguments are the author's own working framework (matching her memory-DB practice); TAICA HW4 / Pi is cited only as evidence that a real assignment teaches this, with no personal-system internals exposed."
links: [171-genai-app-engineering-four-mindsets, 170-lossless-ir-db-compression, 172-deterministic-shell-probabilistic-core]
---

## 是什麼 · What it is

**一個每天都在發生的痛：** 昨天你告訴 coding agent「這專案用 `pnpm` 不要用 `npm`，測試是 `pnpm test`」；今天重開，它**完全忘了**，你又得講一遍。因為 LLM 的 context window 是**揮發性**的——session 一關，記憶歸零。

**記憶工程，就是在 context window 之外做一層持久記憶。** 它只有四個動詞：

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 300" width="100%" role="img" aria-label="記憶四動詞:互動時Capture抓觀察→Store寫硬碟(SHA256去重)→下次session依任務Retrieve最相關幾筆→token預算內Inject回context。Capture掛tool_call攔截點,Inject掛before_agent_start攔截點。">
<rect x="0" y="0" width="720" height="300" rx="16" fill="#0F1535"/>
<text x="360" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="17" font-weight="700">記憶四動詞：Capture → Store → Retrieve → Inject</text>
<!-- capture -->
<rect x="24" y="54" width="200" height="90" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="124" y="78" text-anchor="middle" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">① Capture 捕捉</text>
<text x="124" y="100" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">互動時抓下值得記的觀察</text>
<text x="124" y="118" text-anchor="middle" fill="#8892b0" font-family="monospace" font-size="10">攔截點：tool_call（remember）</text>
<image href="../assets/acro-5a10.png" x="102" y="120" width="44" height="20" preserveAspectRatio="xMidYMid slice"/>
<!-- store -->
<rect x="256" y="54" width="200" height="90" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="356" y="78" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">② Store 儲存</text>
<text x="356" y="100" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">寫進硬碟（JSON）</text>
<text x="356" y="118" text-anchor="middle" fill="#8892b0" font-family="monospace" font-size="10">SHA-256 去重，不存重複</text>
<image href="../assets/acro-ikari.png" x="334" y="120" width="44" height="20" preserveAspectRatio="xMidYMid slice"/>
<!-- retrieve -->
<rect x="256" y="166" width="200" height="90" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="356" y="190" text-anchor="middle" fill="#7FB8F0" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">③ Retrieve 檢索</text>
<text x="356" y="212" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">下次依當前任務找最相關幾筆</text>
<text x="356" y="230" text-anchor="middle" fill="#8892b0" font-family="monospace" font-size="10">BM25 top-k（有天花板，見下）</text>
<!-- inject -->
<rect x="488" y="166" width="208" height="90" rx="10" fill="#2A1830" stroke="#A78BFA" stroke-width="2"/>
<text x="592" y="190" text-anchor="middle" fill="#C9B6FF" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">④ Inject 注入</text>
<text x="592" y="212" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">token 預算內注回 context</text>
<text x="592" y="230" text-anchor="middle" fill="#8892b0" font-family="monospace" font-size="10">攔截點：before_agent_start</text>
<!-- arrows -->
<g stroke="#8892b0" stroke-width="2" fill="none" marker-end="url(#ar174)">
<line x1="224" y1="99" x2="252" y2="99"/>
<line x1="356" y1="148" x2="356" y2="162"/>
<line x1="456" y1="211" x2="484" y2="211"/>
</g>
<defs><marker id="ar174" markerWidth="9" markerHeight="9" refX="5" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#8892b0"/></marker></defs>
<text x="130" y="200" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">記憶掛在 agent</text>
<text x="130" y="218" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">生命週期的</text>
<text x="130" y="236" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="11">兩個攔截點上</text>
<text x="360" y="284" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">不改 agent 核心——記憶只是掛在生命週期事件上的 plugin</text>
</svg>
<figcaption>↑ <strong>記憶四動詞</strong>：① <strong>Capture</strong>（互動時抓下觀察，掛 <code>tool_call</code>／<code>remember</code>，5A10 負責）→ ② <strong>Store</strong>（寫硬碟、<code>SHA-256</code> 去重，IKARI 把關）→ ③ <strong>Retrieve</strong>（下次依任務找最相關幾筆，BM25 top-k）→ ④ <strong>Inject</strong>（token 預算內注回 context，掛 <code>before_agent_start</code>）。<strong>記憶掛在 agent 生命週期的兩個攔截點上，不改核心。</strong><span class="en">Memory's four verbs: Capture (grab observations during interaction, hook tool_call/remember) → Store (write to disk, SHA-256 dedup) → Retrieve (find the most relevant entries by task, BM25 top-k) → Inject (back into context within a token budget, hook before_agent_start). Memory hooks two lifecycle points without touching the core.</span></figcaption>
</figure>

**三個關鍵認知：**

| 認知 | 說明 |
|---|---|
| 記憶＝**Context 工程**，不是讓模型更聰明 | 它解的是「下次開工前，把對的舊資訊放回模型眼前」——這正是 <code>[[171-genai-app-engineering-four-mindsets]]</code> 的 Context 層；跟 RAG 是同一層的兄弟（RAG 取外部文件、memory 取過去經驗） |
| 掛**生命週期事件**，不改核心 | 開工前（`before_agent_start`）攔一次 → inject；互動時（`tool_call`）攔一次 → capture。記憶是 plugin，不是改寫 agent |
| **BM25 有天花板** → 走 hybrid | 純字面比對配不到「同義／換句話說」（你記「用 pnpm」、今天問「裝套件的指令」就可能漏）→ 業界補 embedding 語意檢索＝hybrid |

::: en
**A daily pain:** yesterday you told the agent "use pnpm, test is pnpm test"; today it forgot. The context window is volatile — close the session, memory resets. **Memory engineering builds a persistent layer outside the window**, in four verbs: Capture → Store (SHA-256 dedup) → Retrieve (by current task) → Inject (within a token budget). Three realizations: (1) memory is **Context engineering**, not a smarter model — it's card 171's Context layer, sibling to RAG (RAG fetches external docs, memory fetches past experience); (2) it hooks **lifecycle events** (before_agent_start = inject, tool_call = capture) without touching the core; (3) **BM25 has a ceiling** — lexical matching misses synonyms/paraphrases — so industry adds embedding semantic search = hybrid.
:::

::: src
出處 Source：「記憶四動詞 Capture/Store/Retrieve/Inject、記憶＝Context 工程、掛生命週期攔截點、BM25 字面天花板→hybrid、記憶效用須以 Recall@k/MRR/nDCG 客觀量測」為作者(Emma)工作框架，對應其自有 memory DB 實務（捕捉/儲存/檢索/注入與 sha 去重、BM25 語意檢索經驗；細節不外露）。被引據的真實作業為 TAICA 跨校課・成大 莊坤達「生成式 AI 應用系統與工程」HW4「Memory Engineering for Agents（為本地 Pi coding agent 以 extension 做 Pi Memory，完全本地零雲端 API）」公開作業頁(raw.githubusercontent.com/ktchuang/...)：明述 Capture→Store→Retrieve→Inject、SHA-256 去重、before_agent_start 注入／tool_call 捕捉兩攔截點、BM25 top-k 與 Recall@k/MRR/nDCG benchmark、以及「觀察 BM25 天花板理解業界為何走向 hybrid」之學習目標。本卡僅引其機制與術語作佐證，未複製作業內文。萌蝦家族為作者自有品牌角色之比喻。The four-verb framework and arguments are the author's own (matching her memory-DB practice); the cited assignment is the public TAICA/NCKU AIASE HW4 page (mechanisms/terms only, no assignment text reproduced). Crayfish are the author's own brand characters.
:::

---

**動手玩：跨兩個 session 走一遍記憶流程，看 agent 怎麼從「失憶反問」變成「記得就做」**——

<figure class="lesson-hero" style="margin:10px 0">
<div id="mm174" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：記憶流程逐步走</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: step through two sessions; watch capture → retrieve → inject</div>
<div id="mm174-steps" style="display:flex;flex-direction:column;gap:5px;margin:8px 0"></div>
<div id="mm174-read" style="font-size:13px;margin:8px 2px;min-height:48px;line-height:1.6;background:#1A2140;border-radius:8px;padding:10px"></div>
<button type="button" id="mm174-next" style="width:100%;padding:9px;border:none;border-radius:8px;background:#1E88E5;color:#F5F7FC;font-weight:700;cursor:pointer;margin-top:6px">下一步 ▶</button>
</div>
<script>
(function(){
  var ST=[
    {tag:"Session A",v:"① Capture",txt:"你說：「這專案用 pnpm，測試是 pnpm test」→ 記憶外掛在 tool_call 攔截，抓下這筆觀察。",col:"#F2C14E"},
    {tag:"Session A",v:"② Store",txt:"寫進硬碟 JSON；先算 SHA-256 比對——這筆沒存過才寫（去重，避免同一條記一百遍）。",col:"#34C759"},
    {tag:"Session A 結束",v:"（agent 失憶）",txt:"session 關掉，context window 清空。若沒有持久層，明天就得重講一遍。",col:"#55608A"},
    {tag:"Session B",v:"③ Retrieve",txt:"你重開 agent 說：「幫我跑測試」→ before_agent_start 攔截，用這句去 BM25 檢索硬碟，撈出最相關的 top-k 筆（命中昨天那條 pnpm）。",col:"#1E88E5"},
    {tag:"Session B",v:"④ Inject",txt:"在 token 預算內，把撈到的記憶格式化成一小段，注回 context——在模型讀到你的問題之前就補進去。",col:"#A78BFA"},
    {tag:"Session B",v:"✅ 結果",txt:"agent 直接回：「好，執行 pnpm test」——不再反問你用什麼套件管理器。記憶讓它跨 session 記得慣例。",col:"#34C759"}
  ];
  var i=-1; var steps=document.getElementById("mm174-steps"), read=document.getElementById("mm174-read"), btn=document.getElementById("mm174-next");
  function render(){
    steps.innerHTML="";
    ST.forEach(function(s,j){
      var on=(j<=i);
      var d=document.createElement("div");
      d.style.cssText="border-radius:6px;padding:7px 11px;font-size:12px;font-weight:700;background:"+(on?(j===i?s.col:"#2A3357"):"#141A33")+";color:"+(on&&j===i?"#0F1535":(on?"#F5F7FC":"#55608A"));
      d.innerHTML='<span style="font-family:monospace;font-size:10px;opacity:.8">['+s.tag+']</span> '+s.v;
      steps.appendChild(d);
    });
    if(i<0){ read.innerHTML='按「下一步」走一遍：Session A 把慣例記起來、存好；Session B 重開後 agent 本來失憶，但記憶流程把昨天的慣例撈回、注入，於是它直接記得。'; }
    else { read.innerHTML='<b style="color:'+ST[i].col+'">'+ST[i].v+'</b>：'+ST[i].txt; }
    btn.textContent = (i>=ST.length-1)? "重來 ↺":"下一步 ▶";
  }
  btn.onclick=function(){ i=(i>=ST.length-1)?-1:i+1; render(); };
  render();
})();
</script>
<figcaption>↑ 逐步走兩個 session：A 捕捉＋儲存（SHA 去重）→ B 重開雖失憶，但 Retrieve 撈回＋Inject 注入 → agent 記得慣例、不再反問。記憶不是讓模型變聰明，是把對的舊資訊在開工前放回它眼前。<span class="en">Step through two sessions: A captures + stores (SHA dedup) → B reopens amnesiac, but Retrieve + Inject bring the convention back → the agent remembers and stops re-asking. Memory doesn't make the model smarter; it puts the right past info back in front of it before work begins.</span></figcaption>
</figure>

## 為什麼重要 · Why it matters

**第一：記憶是 Context 工程，不是記憶體大小。** 很多人以為「agent 有記憶」＝塞更長的 context，但那只是把揮發性窗口撐大、關了還是忘。真正的記憶是一條**跨 session 的持久管線**：它的工程難點不在「記多少」，而在「下次怎麼只撈出這次用得到的那幾筆、且不爆 token 預算」——這完全是 <code>[[171-genai-app-engineering-four-mindsets]]</code> Context 層的核心，也和 <code>[[170-lossless-ir-db-compression]]</code> 同源（兩者都在解「有限窗口要放什麼」）。

**第二：BM25 的天花板，是「字面 ≠ 語意」的老問題。** 純字面檢索快又便宜，但你記「用 pnpm」、明天問「裝套件的指令是什麼」，字面對不上就漏召。這就是為什麼業界記憶／RAG 系統都走 **hybrid（BM25 ＋ embedding）**：字面抓精確關鍵詞、語意抓換句話說，兩者互補。認得這個天花板，你才知道何時該從「能跑」升級到「召得全」。

**第三：記憶「有沒有用」必須可量測——這就是確定性外殼。** 「我覺得加了記憶有變好」是玄學；用 **Recall@k／MRR／nDCG** 去量「該撈到的有沒有撈到、排得夠不夠前」才是工程。這正是 <code>[[172-deterministic-shell-probabilistic-core]]</code> 的精神落在記憶上：把主觀的「記憶品質」做成客觀、可比較、不可自我感覺良好的指標。**萌蝦家族每次醒來失憶卻能續工作，靠的不是誰記性好，是這條可被量測的記憶管線。**

::: en
**First: memory is Context engineering, not RAM size.** Many think "agent memory" = a longer context, but that just enlarges a volatile window — close it and it still forgets. Real memory is a cross-session persistent pipeline; the hard part isn't "how much" but "how to retrieve only the few entries useful this time, within a token budget" — card 171's Context layer, same root as card 170 (both solve "what to put in a finite window"). **Second: BM25's ceiling is the old "lexical ≠ semantic" problem.** Lexical search is fast and cheap, but if you stored "use pnpm" and later ask "what's the command to install packages," the words don't match and recall drops — which is why memory/RAG systems go hybrid (BM25 + embedding): lexical for exact keywords, semantic for paraphrases. **Third: whether memory "works" must be measurable — that's the deterministic shell.** "I feel it got better" is mysticism; Recall@k / MRR / nDCG measuring "did we retrieve what we should, ranked high enough" is engineering — card 172's spirit applied to memory. The crayfish family wakes amnesiac yet continues work not because anyone has a good memory, but because of this measurable memory pipeline.
:::

## 練習題 · Practice

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz174" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：為什麼純 BM25 的記憶檢索要升級成 hybrid？</div>
<div id="qz174-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz174-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz174-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="你的記憶存了一筆「這專案用 pnpm 安裝套件」。今天你問 agent「幫我把依賴裝起來」。純 BM25（字面）檢索很可能<b>漏掉</b>這筆記憶。最主要的原因、以及正解是？";
  var OPT=[
    "BM25 只比字面詞彙重疊，「裝依賴」和「pnpm 安裝套件」字面幾乎不重疊就配不到；加上 embedding 語意檢索（hybrid）才能靠語意相近把它撈回來",
    "因為 BM25 太慢了，換 embedding 比較快",
    "因為記憶存太多筆，BM25 撈不動",
    "因為沒有先做 SHA-256 去重"
  ]; var ANS=0;
  var EXP="【正解】A。BM25 是 lexical（字面）檢索：靠詞彙重疊算相關度。「幫我把依賴裝起來」與「這專案用 pnpm 安裝套件」講的是同一件事，但字面詞幾乎不重疊（依賴 vs 套件、裝 vs 安裝、沒出現 pnpm）→ BM25 給低分 → 漏召。這就是 lexical 的天花板。解法是 hybrid：embedding 把兩句話映到相近的語意向量，即使字面不同也能配上；BM25 負責精確關鍵詞、embedding 負責換句話說，互補。B 錯：BM25 其實很快，升級不是為速度。C 錯：筆數多不是漏這筆的原因，是字面對不上。D 錯：SHA-256 去重是避免存重複，與「換句話說配不到」無關。";
  var qEl=document.getElementById("qz174-q"), oEl=document.getElementById("qz174-opts"), eEl=document.getElementById("qz174-exp");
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
<figcaption>↑ 點一個選項即時對錯＋解析。關鍵：BM25 比字面、embedding 比語意；記憶要召得全，兩者互補＝hybrid。<span class="en">Click for feedback; the key: BM25 matches words, embedding matches meaning; to recall fully, combine them = hybrid.</span></figcaption>
</figure>

## 一句話帶走 · One line to take away

**Agent 的記憶不是更大的 context，是 context window 之外一條跨 session 的持久管線：Capture 抓觀察 → Store 存硬碟（SHA 去重）→ Retrieve 依任務撈最相關 → Inject 在 token 預算內注回，掛在開工前／互動時兩個生命週期攔截點、不改核心。它是 Context 工程（決定模型眼前看得到什麼），純 BM25 字面檢索有天花板要走 hybrid，而「記憶有沒有用」要用 Recall@k／MRR／nDCG 客觀量——把主觀記憶做成可驗證的確定性外殼。**

::: en
**An agent's memory isn't a bigger context — it's a cross-session persistent pipeline outside the window: Capture observations → Store to disk (SHA dedup) → Retrieve the most relevant by task → Inject within a token budget, hooked at before-start / during-interaction lifecycle points without touching the core. It's Context engineering (what the model sees); pure lexical BM25 has a ceiling and needs hybrid; and 'does the memory work?' is measured with Recall@k / MRR / nDCG — turning subjective memory into a verifiable deterministic shell.**
:::
