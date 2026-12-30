---
id: "179"
slug: markdown-is-the-agents-native-tongue
tag: 代理工程
title: "Markdown 是 agent 的母語——結構化的脈絡,就是你寫給它的『程式』"
title_en: "Markdown Is the Agent's Native Tongue — Structured Context Is the 'Program' You Write for It"
title_short: Markdown 是 agent 母語
summary: 我的統整觀點:很多人把 prompt 當成「對話」,其實對 agent 來說,一份結構良好的 Markdown 文件才是它最吃得準的『介面語言』。為什麼是 Markdown?因為它同時滿足兩端:人讀得懂(標題/清單/表格的層次是人類視覺語言)、模型也解析得準(明確的區塊邊界讓它知道什麼是指令、什麼是資料、什麼是範例)——它是人與模型之間少數『雙方都不吃虧』的格式。這把一件事講白了:Context Engineering(脈絡工程)的實體載體,往往就是你寫的那幾份結構化 Markdown(角色設定、任務規格、常備慣例、知識索引)。它們不是說明文件,是你寫給 agent 的『程式』:標題是函式、清單是步驟、表格是查找表、區塊邊界是型別。於是「agent 表現好不好」很大一部分=「你的 Markdown 脈絡寫得好不好」:含糊的標題、攪在一起的指令與資料、沒有邊界的大段文字,模型就只能猜。這也連到我一貫主張:脈絡要分層(穩定的慣例 vs 當下的任務)、要能被重讀(記憶=把對的東西放回視窗),而非塞爆。Markdown 作為 AI 溝通語言、及課程對軟體品質(可維護/效能/安全)的重視為該課程教材引據;「Markdown 是雙方都不吃虧的介面、結構化脈絡=寫給 agent 的程式、agent 表現≈脈絡品質」與我 Context Engineering 主張之連結為作者原創。
summary_en: "My unifying view: many treat a prompt as 'conversation'; to an agent, a well-structured Markdown document is the interface language it parses most reliably. Why Markdown? It satisfies both ends: humans read it (headings/lists/tables are our visual language) and models parse it precisely (clear block boundaries tell it what's instruction, what's data, what's example) — one of the few formats where neither side loses. This makes something plain: the physical carrier of Context Engineering is often the few structured Markdown files you write (role, task spec, standing conventions, knowledge index). They aren't documentation — they're the 'program' you write for the agent: headings are functions, lists are steps, tables are lookup tables, block boundaries are types. So 'how well the agent performs' is largely 'how well your Markdown context is written': vague headings, instruction tangled with data, boundaryless walls of text — and the model can only guess. This links to my standing view: layer the context (stable conventions vs the current task), make it re-readable (memory = putting the right thing back in the window), don't just stuff it. Markdown-as-AI-language and the course's emphasis on software quality are cited from the course material; the 'Markdown is a no-loss interface / structured context is the program you write for the agent / performance ≈ context quality' thesis and its link to my Context Engineering view are the author's."
links: [171-genai-app-engineering-four-mindsets, 86-memory-is-rereading, 174-agent-memory-engineering]
---

## 是什麼 · What it is

**很多人把 prompt 當成「跟 AI 聊天」。但對 agent 來說，一份結構良好的 Markdown 文件，才是它最吃得準的『介面語言』。** 為什麼偏偏是 Markdown？因為它是人與模型之間少數**「雙方都不吃虧」**的格式：

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 300" width="100%" role="img" aria-label="Markdown同時滿足人(讀得懂:標題清單表格的層次)與模型(解析得準:區塊邊界分清指令/資料/範例)。所以結構化Markdown就是寫給agent的程式:標題=函式,清單=步驟,表格=查找表,邊界=型別。agent表現≈脈絡品質。">
<rect x="0" y="0" width="720" height="300" rx="16" fill="#0F1535"/>
<text x="360" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">Markdown：人與模型「雙方都不吃虧」的介面</text>
<!-- human side -->
<rect x="24" y="50" width="200" height="150" rx="10" fill="#12243A" stroke="#5BC0EB" stroke-width="2"/>
<text x="124" y="74" text-anchor="middle" fill="#8FD3F4" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">人讀得懂</text>
<g fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11"><text x="40" y="98"># 標題＝層次</text><text x="40" y="120">- 清單＝步驟</text><text x="40" y="142">| 表格 | ＝對照</text><text x="40" y="164">**粗體**＝重點</text><text x="40" y="186">視覺上一眼看懂結構</text></g>
<image href="../assets/acro-5a10.png" x="180" y="170" width="40" height="26"/>
<!-- markdown center -->
<rect x="268" y="66" width="184" height="118" rx="12" fill="#16351F" stroke="#34C759" stroke-width="3"/>
<text x="360" y="98" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">Markdown</text>
<text x="360" y="122" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">同一份文件</text>
<text x="360" y="142" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">兩端都滿足</text>
<text x="360" y="166" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="11.5" font-weight="700">= agent 的母語</text>
<!-- model side -->
<rect x="496" y="50" width="200" height="150" rx="10" fill="#2A1620" stroke="#F2C14E" stroke-width="2"/>
<text x="596" y="74" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">模型解析得準</text>
<g fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11"><text x="512" y="98">區塊邊界分清：</text><text x="512" y="120">· 哪段是指令</text><text x="512" y="142">· 哪段是資料</text><text x="512" y="164">· 哪段是範例</text><text x="512" y="186">不必猜你的意圖</text></g>
<image href="../assets/acro-manten.png" x="652" y="170" width="40" height="26"/>
<line x1="224" y1="125" x2="266" y2="125" stroke="#34C759" stroke-width="2" marker-end="url(#ar179)"/>
<line x1="494" y1="125" x2="452" y2="125" stroke="#34C759" stroke-width="2" marker-end="url(#ar179)" transform="rotate(180 473 125)"/>
<rect x="24" y="216" width="672" height="68" rx="10" fill="#141A33" stroke="#2A3357" stroke-width="1"/>
<text x="360" y="240" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">所以結構化 Markdown ＝ 你寫給 agent 的「程式」</text>
<text x="360" y="262" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11.5">標題＝函式 · 清單＝步驟 · 表格＝查找表 · 區塊邊界＝型別</text>
<text x="360" y="279" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="11.5" font-weight="700">agent 表現好不好 ≈ 你的 Markdown 脈絡寫得好不好</text>
<defs><marker id="ar179" markerWidth="9" markerHeight="9" refX="5" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#34C759"/></marker></defs>
</svg>
<figcaption>↑ Markdown 同時滿足兩端：人靠標題／清單／表格一眼看懂層次（5A10），模型靠區塊邊界分清「指令／資料／範例」不必猜（Manten）。所以一份結構化 Markdown 不是說明文件，是你寫給 agent 的<strong>「程式」</strong>：標題＝函式、清單＝步驟、表格＝查找表、邊界＝型別。<span class="en">Markdown satisfies both ends: humans grasp structure at a glance via headings/lists/tables; models use block boundaries to separate instruction/data/example without guessing. So a structured Markdown file isn't documentation — it's the "program" you write for the agent: headings=functions, lists=steps, tables=lookup tables, boundaries=types.</span></figcaption>
</figure>

**把這點講白：Context Engineering（脈絡工程）的實體載體，往往就是你寫的那幾份結構化 Markdown**——角色設定、任務規格、常備慣例、知識索引。它們不是給人看的附註，是給 agent 執行的指令集。於是一個樸素但強大的推論：**「agent 表現好不好」很大一部分 ＝「你的 Markdown 脈絡寫得好不好」。** 含糊的標題、指令和資料攪在一起、沒有邊界的大段文字——模型就只能用猜的。

::: en
**Many treat a prompt as "chatting with AI." To an agent, a well-structured Markdown document is the interface language it parses most reliably.** Why Markdown specifically? It's one of the few formats where **neither side loses**: humans read it (headings/lists/tables are our visual language) and models parse it precisely (clear block boundaries separate instruction, data, and example). **Put plainly: the physical carrier of Context Engineering is often the few structured Markdown files you write** — role, task spec, standing conventions, knowledge index. They're not annotations for humans; they're an instruction set the agent executes. Hence a plain but powerful corollary: **"how well the agent performs" is largely "how well your Markdown context is written."** Vague headings, instruction tangled with data, boundaryless walls of text — and the model can only guess.
:::

::: src
出處 Source：「Markdown 作為 AI 溝通語言／渲染」(W1 主題與 HW1「Markdown 創作與渲染實作」)、課程對軟體品質三面向(可維護性 Maintainability／效能 Performance／安全性)的強調、AGENTS.md 與 Context Engineering 的課程主題,引據自 TAICA 跨校課・成大 莊坤達「生成式 AI 應用系統與工程」W1「課程介紹、Markdown 作為 AI 溝通語言」與 W5「Practice of Agentic Coding(AGENTS.md 與 Context Engineering)」公開教材(github.com/ktchuang/TAICA_AIASE2026)。AGENTS.md 為業界通用的 agent 脈絡檔慣例。本卡僅引課程主題作佐證,未複製教材內文,亦未揭露任何個人系統實作細節。「Markdown 是人與模型雙方都不吃虧的介面、結構化 Markdown＝寫給 agent 的程式(標題=函式/清單=步驟/表格=查找表/邊界=型別)、agent 表現≈脈絡品質、脈絡要分層且可重讀而非塞爆」之論述組織,及其與作者(Emma)Context Engineering 主張之連結,為作者原創教學設計。萌蝦家族為作者自有品牌角色之比喻。Markdown-as-AI-language (W1/HW1), the three software-quality dimensions, and the AGENTS.md/Context-Engineering topics are cited from the public TAICA/NCKU AIASE W1+W5 material (topics only, no material text reproduced, no personal infrastructure disclosed). The 'no-loss interface / structured context is the program / performance ≈ context quality / layer-and-reread not stuff' thesis is the author's.
:::

---

**動手玩：同一個意圖，兩種寫法，模型吃進去差多少？**——

<figure class="lesson-hero" style="margin:10px 0">
<div id="md179" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：一坨 vs 結構化，切換看差別</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: wall-of-text vs structured Markdown</div>
<div style="display:flex;gap:6px;justify-content:center;margin-bottom:12px">
<button type="button" id="md179-b0" style="padding:7px 14px;border:2px solid #E74238;border-radius:16px;background:#E74238;color:#0F1535;font-weight:700;cursor:pointer;font-size:12px;font-family:Helvetica,Arial,sans-serif">❌ 一坨文字</button>
<button type="button" id="md179-b1" style="padding:7px 14px;border:2px solid #2A3357;border-radius:16px;background:#141A33;color:#F5F7FC;font-weight:700;cursor:pointer;font-size:12px;font-family:Helvetica,Arial,sans-serif">✅ 結構化 Markdown</button>
</div>
<div id="md179-panel" style="background:#1A2140;border-radius:10px;padding:14px;min-height:190px"></div>
</div>
<script>
(function(){
  var A='<div style="font-size:12px;color:#FF8A80;font-weight:700;margin-bottom:8px">❌ 一坨文字（指令、資料、範例全攪在一起）</div>'+
    '<div style="font-family:ui-monospace,monospace;font-size:12px;line-height:1.7;color:#E8ECF7;white-space:pre-wrap;background:#0F1535;border-radius:8px;padding:10px">幫我把使用者資料整理一下然後如果是 VIP 要特別標記還有記得按日期排序資料像是王小明 2026-01-05 一般陳大華 2026-03-02 VIP 李美華 2026-02-11 VIP 輸出成表格謝謝</div>'+
    '<div style="font-size:12px;color:#C8D0E8;margin-top:10px;line-height:1.6">模型得自己猜：哪句是指令、哪段是資料、VIP 判斷規則是什麼、日期格式、要幾欄。邊界糊 → 全靠猜 → 結果不穩、難重現。</div>';
  var B='<div style="font-size:12px;color:#80E0A0;font-weight:700;margin-bottom:8px">✅ 結構化 Markdown（指令／規則／資料／輸出各有區塊）</div>'+
    '<div style="font-family:ui-monospace,monospace;font-size:12px;line-height:1.6;color:#E8ECF7;white-space:pre-wrap;background:#0F1535;border-radius:8px;padding:10px"># 任務\n整理使用者名單並輸出表格。\n\n## 規則\n- 依「註冊日期」升冪排序\n- 等級為 VIP 者，姓名後加 🏆\n\n## 資料\n| 姓名 | 日期 | 等級 |\n|---|---|---|\n| 王小明 | 2026-01-05 | 一般 |\n| 陳大華 | 2026-03-02 | VIP |\n| 李美華 | 2026-02-11 | VIP |\n\n## 輸出\n排序後的 Markdown 表格</div>'+
    '<div style="font-size:12px;color:#C8D0E8;margin-top:10px;line-height:1.6">標題分清「任務／規則／資料／輸出」＝函式簽章；清單＝明確步驟；表格＝型別清楚的資料。模型不必猜，結果穩定、可重現、可驗收。</div>';
  var panel=document.getElementById("md179-panel"); var b0=document.getElementById("md179-b0"), b1=document.getElementById("md179-b1");
  function sel(which){
    if(which===0){ b0.style.background="#E74238";b0.style.color="#0F1535";b0.style.borderColor="#E74238"; b1.style.background="#141A33";b1.style.color="#F5F7FC";b1.style.borderColor="#2A3357"; panel.innerHTML=A; }
    else { b1.style.background="#34C759";b1.style.color="#0F1535";b1.style.borderColor="#34C759"; b0.style.background="#141A33";b0.style.color="#F5F7FC";b0.style.borderColor="#2A3357"; panel.innerHTML=B; }
  }
  b0.onclick=function(){sel(0);}; b1.onclick=function(){sel(1);}; sel(0);
})();
</script>
<figcaption>↑ 切換兩種寫法：同一個意圖，「一坨文字」逼模型猜邊界（哪是指令、哪是資料、VIP 規則）→ 不穩；「結構化 Markdown」用標題＋清單＋表格把指令／規則／資料／輸出分區 → 模型不必猜，穩定可驗收。這就是脈絡工程的最小實作。<span class="en">Toggle: same intent — a wall of text forces the model to guess boundaries (instruction vs data vs VIP rule) → unstable; structured Markdown separates task/rules/data/output with headings+lists+tables → no guessing, stable and verifiable. This is Context Engineering at its smallest.</span></figcaption>
</figure>

## 為什麼重要 · Why it matters

**第一：脈絡的品質，常比模型的強弱更決定結果。** <code>[[171-genai-app-engineering-four-mindsets]]</code> 把 Context Engineering 列為四大工程思維之一，正因為同一個模型，餵一坨攪在一起的文字、和餵一份結構清楚的 Markdown，輸出的穩定度天差地遠。把 Markdown 當「寫給 agent 的程式」去寫——標題是函式、清單是步驟、表格是查找表、區塊邊界是型別——你就從「許願式聊天」升級成「可重現的介面呼叫」。

**第二：脈絡要分層，不是越多越好。** 把「穩定的常備慣例」（角色、風格、長期規則）和「當下的任務規格」分開放，是因為兩者的生命週期不同、該被重讀的時機也不同。全部塞成一大坨，不但模型注意力被稀釋，你自己也維護不動。<code>[[86-memory-is-rereading]]</code> 講得直接：記憶不是把全部塞進視窗，是在對的時機把對的那一塊 Markdown 放回視窗。脈絡工程的功夫，一半在「寫清楚」，一半在「只放該放的」。

**第三：結構化脈絡是品質與可維護性的根。** 課程強調 AI 時代不變的核心是軟體「品質」（可維護、效能、安全）。對 agent 系統來說，這份品質的第一道關卡就是脈絡檔本身——結構清楚、邊界分明、分層可重讀的 Markdown，才改得動、驗得了、交得出去；糊成一坨的脈絡，就是技術債的起點。<code>[[174-agent-memory-engineering]]</code> 的記憶管線（撈回→注入）要能運作，前提也是被撈回的那塊脈絡本身結構良好。

::: en
**First: context quality often decides the result more than model strength.** Card 171 lists Context Engineering as a core mindset precisely because the same model, fed a tangled wall of text versus a cleanly structured Markdown, differs enormously in output stability. Write Markdown as "the program you write for the agent" — headings as functions, lists as steps, tables as lookup tables, boundaries as types — and you upgrade from wishful chatting to reproducible interface calls. **Second: layer the context; more isn't better.** Separate "stable standing conventions" (role, style, long-term rules) from "the current task spec" because their lifecycles and re-read timings differ. Cram it all into one blob and you dilute the model's attention and can't maintain it yourself. Card 86 says it bluntly: memory isn't stuffing everything into the window, it's putting the right Markdown block back at the right time. Half of Context Engineering is "write it clearly," the other half is "include only what belongs." **Third: structured context is the root of quality and maintainability.** The course stresses that the unchanging core in the AI era is software quality (maintainable, performant, secure). For an agent system, the first gate of that quality is the context files themselves — only clear, well-bounded, layered, re-readable Markdown is changeable, verifiable, deliverable; a tangled blob is where tech debt begins. Card 174's memory pipeline (retrieve→inject) also presupposes that the retrieved block is itself well-structured.
:::

## 練習題 · Practice

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz179" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：agent 常忽略你的某條規則，最可能的根因與修法？</div>
<div id="qz179-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz179-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz179-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="情境：你給 agent 的脈絡檔裡，有一條重要規則被埋在一大段敘述文字的中間(沒有標題、沒有條列)。agent 常常忽略它。最可能的根因與最該做的修法是？";
  var OPT=[
    "把那條規則抽成明確的結構(例如獨立標題下的一條 **粗體清單項**)，讓它有清楚的區塊邊界——根因是脈絡沒結構、規則與敘述攪在一起，模型難以辨識它是『指令』",
    "規則重複寫 20 遍塞滿整份文件，講越多次模型越不會忘",
    "換一個更強更貴的模型，模型夠強就會自己看出埋起來的規則",
    "把整份脈絡檔全部改成一大段連續文字，反正模型都讀得到"
  ]; var ANS=0;
  var EXP="【正解】A。根因是『脈絡沒結構』:規則埋在敘述中間、沒有區塊邊界,模型無從分辨這句是『該遵守的指令』還是『背景敘述』,自然容易略過。修法就是用 Markdown 的結構把它『升格』成明確指令——獨立標題、條列、粗體,給它清楚的邊界(標題=函式、清單=步驟的精神)。這就是 Context Engineering 的日常:不是寫更多,是寫更有結構。B 錯在以為『重複=強調』:塞 20 遍只會稀釋注意力、膨脹 token、更難維護,呼應卡86『記憶不是塞爆視窗』。C 錯在把脈絡問題甩鍋給模型:再強的模型面對無結構的脈絡仍得猜,脈絡品質常比模型強弱更決定結果(卡171)。D 完全相反:把唯一的結構也拆掉,等於讓所有指令都退化成『要用猜的』,結果更不穩。口訣:規則被忽略,先看它在脈絡裡『有沒有被寫成一條看得出來的指令』。";
  var qEl=document.getElementById("qz179-q"), oEl=document.getElementById("qz179-opts"), eEl=document.getElementById("qz179-exp");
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
<figcaption>↑ 點一個選項即時對錯＋解析。口訣：規則被忽略，先看它在脈絡裡「有沒有被寫成一條看得出來的指令」；脈絡工程是寫得更有結構，不是寫更多。<span class="en">Click for feedback; the maxim: if a rule is ignored, first check whether it's written as a *recognizable instruction* in the context; Context Engineering is writing with more structure, not writing more.</span></figcaption>
</figure>

## 一句話帶走 · One line to take away

**對 agent 來說，一份結構良好的 Markdown 才是它最吃得準的介面語言——因為它人讀得懂、模型也解析得準，是雙方都不吃虧的格式。所以結構化 Markdown 不是說明文件，是你寫給 agent 的『程式』：標題＝函式、清單＝步驟、表格＝查找表、區塊邊界＝型別。推論很樸素但關鍵：agent 表現好不好，很大一部分＝你的 Markdown 脈絡寫得好不好；指令與資料攪成一坨，模型只能猜。脈絡工程的功夫一半在「寫清楚」（給邊界、分指令／資料／範例），一半在「分層只放該放的」（穩定慣例 vs 當下任務、記憶是重讀不是塞爆）。寫更有結構，不是寫更多。**

::: en
**To an agent, a well-structured Markdown document is the interface language it parses most reliably — because humans read it and models parse it, a format where neither side loses. So structured Markdown isn't documentation; it's the 'program' you write for the agent: headings=functions, lists=steps, tables=lookup tables, block boundaries=types. The corollary is plain but key: how well the agent performs is largely how well your Markdown context is written; tangle instruction with data and the model can only guess. Half of Context Engineering is "write it clearly" (give boundaries, separate instruction/data/example), half is "layer it and include only what belongs" (stable conventions vs current task; memory is re-reading, not stuffing). Write with more structure, not more.**
:::
