---
id: "154"
slug: embedded-scheduler-preemptive-priority
tag: 嵌入式作業系統
title: "嵌入式排程器：協調者只決定『誰上場』——排程演算法、搶佔性、Context Switch 三件事"
title_en: "The Embedded Scheduler: A Coordinator That Only Decides *Who Runs Next* — Algorithm, Preemption, and Context Switch"
title_short: 嵌入式搶佔式排程
summary: 我的統整觀點：嵌入式/即時系統的排程器不是「做事的人」，是「協調者」——它自己不執行任何工作，只反覆回答一個問題：現在這顆 CPU 該給誰？一個排程器由三個設計決策定義：①用什麼規則挑（排程演算法：先到先服務 FCFS／最短工作優先 SJF／優先序 priority-based）②挑到之後能不能插隊（搶佔 preemptive vs 非搶佔 non-preemptive）③被換下的人怎麼保存現場（context switch：存／還原一整組暫存器）。關鍵實證：同一組任務，搶佔式讓最高優先任務的反應延遲=0（一到就上），非搶佔式可能讓它等到前一個任務整段跑完——這就是硬即時系統必須搶佔的理由。
summary_en: "My unifying view: an embedded/real-time scheduler is not a worker but a *coordinator* — it executes nothing itself; it just repeatedly answers one question: who gets the CPU now? A scheduler is defined by three design decisions: (1) the rule for picking (algorithm: FCFS / Shortest-Job-First / priority-based); (2) whether a pick may cut in line (preemptive vs non-preemptive); (3) how a displaced task's state is saved (context switch: save/restore a whole register set). The key evidence: for the same task set, preemptive scheduling gives the highest-priority task a response latency of 0 (it runs the instant it arrives), whereas non-preemptive can make it wait for the running task's whole slice — which is exactly why hard-real-time systems must preempt."
links: [68-posix-threads-mutex, 75-kernel-synchronization, 12-process-is-load-bearing]
---

## 是什麼 · What it is

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 680 320" width="100%" role="img" aria-label="排程器三劍客：IKARI 守 Task Ready List 並數優先序、5A10 當排程器挑最高優先的任務上場、Manten 做 context switch 存還原暫存器。">
<rect x="0" y="0" width="680" height="320" rx="16" fill="#0F1535"/>
<text x="340" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="17" font-weight="700">排程器＝協調者，它只決定『誰上場』</text>
<text x="340" y="52" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="12">the scheduler is a coordinator — it only decides who runs next</text>
<g font-family="Helvetica,Arial,sans-serif">
<g>
<rect x="16" y="72" width="196" height="62" rx="12" fill="#F5F7FC"/>
<polygon points="96,134 120,134 102,152" fill="#F5F7FC"/>
<text x="114" y="98" text-anchor="middle" fill="#182046" font-size="14" font-weight="700">誰準備好了？剩幾個在排？</text>
<text x="114" y="120" text-anchor="middle" fill="#E74238" font-size="12" font-weight="700">Task Ready List · 守門＋數優先序</text>
</g>
<g>
<rect x="244" y="72" width="192" height="62" rx="12" fill="#F5F7FC"/>
<polygon points="324,134 348,134 330,152" fill="#F5F7FC"/>
<text x="340" y="98" text-anchor="middle" fill="#182046" font-size="14" font-weight="700">優先序最高的，你上！</text>
<text x="340" y="120" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">排程器本體 · 選題手</text>
</g>
<g>
<rect x="468" y="72" width="196" height="62" rx="12" fill="#F5F7FC"/>
<polygon points="548,134 572,134 554,152" fill="#F5F7FC"/>
<text x="566" y="98" text-anchor="middle" fill="#182046" font-size="13" font-weight="700">把你的暫存器存好，換他上</text>
<text x="566" y="120" text-anchor="middle" fill="#1E88E5" font-size="12" font-weight="700">Context Switch · 執行手</text>
</g>
</g>
<image href="../assets/acro-ikari.png" x="64" y="162" width="101" height="120"/>
<image href="../assets/acro-5a10.png" x="284" y="162" width="113" height="120"/>
<image href="../assets/acro-manten.png" x="506" y="162" width="118" height="120"/>
<g font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#C8D0E8">
<text x="114" y="302">IKARI 恆錨</text>
<text x="340" y="302">5A10 厲害小龍蝦</text>
<text x="566" y="302">Manten 滿分級</text>
</g>
</svg>
<figcaption>↑ 萌蝦三劍客<strong>扮演</strong>排程的三個機制：<strong>IKARI</strong> 守 <strong>Task Ready List</strong>（誰進入 ready、各是什麼優先序）、<strong>5A10</strong> 當排程器本體（挑最高優先的任務上場、決定要不要搶佔）、<strong>Manten</strong> 做 <strong>context switch</strong>（把被換下任務的整組暫存器存起來、還原要上場的那組）。<span class="en">The trio role-play the three scheduling mechanisms: IKARI keeps the Task Ready List (who is ready, each priority), 5A10 is the scheduler proper (pick the highest-priority ready task, decide whether to preempt), Manten performs the context switch (save the displaced task's register set, restore the incoming one).</span></figcaption>
</figure>

**一個排程器，由三個設計決策定義**——不管是 FreeRTOS、µC/OS 還是 Linux，拆開來都在回答這三題：

| 設計決策 Design decision | 在問什麼 | 常見選項 |
|---|---|---|
| ① 排程演算法 Algorithm | 多個 ready 任務，用什麼規則挑一個？ | 先到先服務 FCFS／最短工作優先 SJF／**優先序 priority-based** |
| ② 搶佔性 Preemption | 挑到之後，更急的來了能不能插隊？ | **搶佔 preemptive**／非搶佔 non-preemptive |
| ③ Context switch | 被換下的任務，現場怎麼保存、怎麼復原？ | 存／還原一整組暫存器（PC、SP、通用暫存器…） |

> 我的統整：很多人把排程器想成「作業系統在跑我的程式」——錯了。**排程器自己不做任何工作**，它是個**協調者（coordinator）**，定期醒來（比如每個 timer tick）只做一件事：看一眼 ready list，決定「這一刻 CPU 給誰」。把它看成協調者，上面三個決策就各歸其位：①是它挑人的**規則**、②是它能不能**打斷**正在跑的人、③是它換人時**怎麼不弄丟**被換下那位的進度。

::: en
**A scheduler is defined by three design decisions.** Whether FreeRTOS, µC/OS, or Linux, unpack any scheduler and it answers the same three questions: (1) the *algorithm* — given several ready tasks, what rule picks one (FCFS / Shortest-Job-First / priority-based)? (2) *preemption* — once picked, may a more urgent task cut in (preemptive vs non-preemptive)? (3) *context switch* — how is a displaced task's state saved and restored (a whole register set: PC, SP, general registers…)? My unifying point: people imagine "the OS is running my program" — wrong. The scheduler *does no work itself*; it is a **coordinator** that wakes periodically (e.g., each timer tick) and does exactly one thing: glance at the ready list and decide who gets the CPU right now. Seen as a coordinator, the three decisions fall into place: (1) its *rule* for picking, (2) whether it may *interrupt* the running task, (3) how it switches without *losing* the displaced task's progress.
:::

::: src
出處 Source：NYCU 嵌入式作業系統 OCW（106 學年度・黃育綸）Lec07–08「Multithreaded Programming、Task & Scheduler」，作為形式定義之引據。「排程器＝協調者、由三個設計決策定義」為作者統整軸，非講義原結構。Cited as reference for the formal definitions; the "scheduler = coordinator, defined by three design decisions" axis is the author's own synthesis, not the lecture's structure.
:::

---

**① 排程演算法：用什麼規則挑（§ 排程策略）**——同一刻有好幾個任務 ready，挑誰？三種經典規則，各有適用場景：

| 演算法 | 規則 | 白話譬喻 | 適用 |
|---|---|---|---|
| FCFS（先到先服務） | 誰先 ready 誰先跑，跑完才換下一個 | 銀行叫號：前一位開戶 30 分鐘，你就得等 30 分鐘 | 公平、簡單，但急件會被卡 |
| SJF（最短工作優先） | 先做**預估最短**的 | 作業堆裡先寫 10 分鐘能交的那份 | 工作時間**可預測**（如產線） |
| 優先序 priority-based | 先做**優先序最高**的 | 急診：心肌梗塞插到擦傷前面 | 即時系統主流（工作型態不可預測） |

> 嵌入式/即時系統幾乎都選 **priority-based**：因為進來的事件不可預測（中斷隨時到），你沒辦法像產線那樣預先算好 SJF；你能做的是**事先替每個任務標好優先序**，讓排程器照優先序挑。本卡後面都用 priority-based。

::: en
**(1) The algorithm — what rule picks.** FCFS (first-come-first-served: run whoever became ready first, to completion — fair but urgent jobs get stuck behind a 30-minute customer); SJF (shortest-job-first: do the shortest estimated job first — great when job lengths are *predictable*, e.g. a production line); priority-based (do the highest-priority first — an ER triages a heart attack ahead of a scratch). Embedded/real-time systems almost always pick priority-based: incoming events are unpredictable (interrupts arrive anytime), so you cannot precompute SJF; instead you *label each task with a priority up front* and let the scheduler pick by priority. The rest of this card uses priority-based.
:::

---

**② 搶佔 vs 非搶佔：挑到後能不能插隊（§ Preemptive / Non-preemptive）**——這是即時系統**最關鍵**的一題。白話：一個低優先任務正在跑，突然來了一個更急的——你讓不讓它插隊？

- **搶佔式 preemptive**：讓。立刻把正在跑的任務**按下暫停**（存好現場），讓更急的先上，急的跑完再把被打斷的接回去。
- **非搶佔式 non-preemptive**：不讓。正在跑的**先跑完**（或自己讓出／被 block），才輪到更急的。

**實際演練（3 個任務，優先序搶佔，單 CPU）**——約定：**數字小＝優先序高**（即時系統慣例）。

| 任務 Task | 優先序 Priority | 需時 Burst | 到達 Arrival |
|---|---|---|---|
| T1 | 1（最高 highest） | 3 | t=2 |
| T2 | 2 | 4 | t=0 |
| T3 | 3（最低 lowest） | 2 | t=0 |

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 420" width="100%" role="img" aria-label="搶佔 vs 非搶佔時間軸對照。上排搶佔式：t0-2 跑 T2，t2 時 T1 到達搶佔，t2-5 跑 T1，t5-7 跑 T2 剩餘，t7-9 跑 T3；T1 反應延遲 0。下排非搶佔式：t0-4 跑完 T2，t4-7 跑 T1，t7-9 跑 T3；T1 從 t2 到達等到 t4 才上，延遲 2，且若 T2 更長延遲更大。">
<rect x="0" y="0" width="720" height="420" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">同一組任務：搶佔 vs 非搶佔</text>
<!-- 時間刻度上 -->
<g font-family="Helvetica,Arial,sans-serif" font-size="11" fill="#8892b0" text-anchor="middle">
<text x="80" y="70">t=0</text><text x="150" y="70">2</text><text x="220" y="70">4</text><text x="290" y="70">6</text><text x="360" y="70">8</text><text x="395" y="70">9</text>
</g>
<!-- 搶佔式時間軸 -->
<text x="60" y="102" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">搶佔式</text>
<text x="60" y="118" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">preemptive</text>
<g stroke="#0A0A0F" stroke-width="1">
<rect x="80" y="88" width="70" height="34" fill="#1E88E5"/>
<rect x="150" y="88" width="105" height="34" fill="#E74238"/>
<rect x="255" y="88" width="70" height="34" fill="#1E88E5"/>
<rect x="325" y="88" width="70" height="34" fill="#F2C14E"/>
</g>
<g fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700" text-anchor="middle">
<text x="115" y="110">T2</text><text x="202" y="110">T1</text><text x="290" y="110">T2</text><text x="360" y="110" fill="#182046">T3</text>
</g>
<text x="150" y="140" text-anchor="middle" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">↑ T1 一到 (t=2) 就搶佔上場 → 反應延遲 = 0</text>
<!-- 刻度線 -->
<line x1="150" y1="84" x2="150" y2="150" stroke="#34C759" stroke-width="1.5" stroke-dasharray="3 3"/>
<!-- 時間刻度下 -->
<g font-family="Helvetica,Arial,sans-serif" font-size="11" fill="#8892b0" text-anchor="middle">
<text x="80" y="210">t=0</text><text x="150" y="210">2</text><text x="220" y="210">4</text><text x="290" y="210">6</text><text x="360" y="210">8</text><text x="395" y="210">9</text>
</g>
<!-- 非搶佔式時間軸 -->
<text x="60" y="242" fill="#E74238" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">非搶佔</text>
<text x="60" y="258" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">non-preempt</text>
<g stroke="#0A0A0F" stroke-width="1">
<rect x="80" y="228" width="140" height="34" fill="#1E88E5"/>
<rect x="220" y="228" width="105" height="34" fill="#E74238"/>
<rect x="325" y="228" width="70" height="34" fill="#F2C14E"/>
</g>
<g fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700" text-anchor="middle">
<text x="150" y="250">T2</text><text x="272" y="250">T1</text><text x="360" y="250" fill="#182046">T3</text>
</g>
<line x1="150" y1="224" x2="150" y2="300" stroke="#F2C14E" stroke-width="1.5" stroke-dasharray="3 3"/>
<line x1="220" y1="224" x2="220" y2="300" stroke="#E74238" stroke-width="1.5" stroke-dasharray="3 3"/>
<text x="185" y="284" text-anchor="middle" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">T1 從 t=2 到達</text>
<text x="185" y="298" text-anchor="middle" fill="#E74238" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">卻等到 t=4 才上 → 延遲 2</text>
<!-- 結論框 -->
<rect x="60" y="322" width="600" height="80" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="76" y="346" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">關鍵對照 · the key contrast</text>
<text x="76" y="368" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12">最高優先 T1 的反應延遲：搶佔式 = 0；非搶佔式 = 2（且 T2 越長、延遲越大，無上界）</text>
<text x="76" y="390" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12">→ 硬即時系統要求延遲有上界 ⇒ 必須搶佔。代價：搶佔越頻繁，context switch 的開銷越多。</text>
</svg>
<figcaption>↑ <strong>搶佔 vs 非搶佔（同一組 T1/T2/T3）</strong>。<strong>搶佔式</strong>：t=0 跑最高 ready 的 T2；t=2 最高優先 T1 一到，<strong>5A10</strong> 立刻搶佔、<strong>Manten</strong> 存好 T2 現場（已跑 2、剩 2），T1 上；t=5 T1 跑完，回頭把 T2 剩餘跑完（t=5–7），再跑 T3（t=7–9）。T1 的反應延遲＝<strong>0</strong>。<strong>非搶佔</strong>：T2 一旦開跑就整段跑完（t=0–4），T1 雖然 t=2 就到、也得等到 t=4；延遲＝<strong>2</strong>，而且 T2 若更長，延遲跟著變大、沒有上界。<strong>這就是硬即時系統必須搶佔的理由</strong>——它要保證「最急的事能在有界時間內上場」。<span class="en">Preemptive vs non-preemptive on the same T1/T2/T3. Preemptive: run T2 (highest ready) from t=0; at t=2 the top-priority T1 arrives, 5A10 preempts, Manten saves T2's state (ran 2, 2 left), T1 runs; at t=5 T1 finishes, T2's remainder runs (t=5–7), then T3 (t=7–9). T1's response latency = 0. Non-preemptive: once T2 starts it runs to completion (t=0–4), so T1 — though ready at t=2 — waits until t=4; latency = 2, and it grows unbounded with T2's length. That is why hard-real-time systems must preempt: they must guarantee the most urgent task runs within a bounded time. The cost: more frequent preemption means more context-switch overhead.</span></figcaption>
</figure>

<figure class="lesson-hero" style="margin:10px 0">
<div id="sch154" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：逐拍跑排程（搶佔 vs 非搶佔）</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: step the schedule tick by tick — same T1/T2/T3, flip preemption and watch T1's latency</div>
<svg viewBox="0 0 660 96" width="100%" role="img" aria-label="互動 Gantt：9 格時間單位，依目前模式與步數上色。">
<g id="sch154-cells"></g>
<g font-family="Helvetica,Arial,sans-serif" font-size="10" fill="#8892b0" text-anchor="middle">
<text x="30" y="88">t=0</text><text x="130" y="88">2</text><text x="230" y="88">4</text><text x="330" y="88">6</text><text x="430" y="88">8</text><text x="475" y="88">9</text>
</g>
</svg>
<div id="sch154-read" style="font-size:13px;margin:8px 2px;min-height:40px"></div>
<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">
<button type="button" id="sch154-mode" style="flex:1;min-width:150px;padding:8px;border:none;border-radius:8px;background:#34C759;color:#0F1535;font-weight:700;cursor:pointer">模式：搶佔 preemptive</button>
<button type="button" id="sch154-prev" style="padding:8px 14px;border:none;border-radius:8px;background:#2A3357;color:#F5F7FC;font-weight:700;cursor:pointer">◀ 上一拍</button>
<button type="button" id="sch154-next" style="padding:8px 14px;border:none;border-radius:8px;background:#1E88E5;color:#F5F7FC;font-weight:700;cursor:pointer">下一拍 ▶</button>
<button type="button" id="sch154-reset" style="padding:8px 14px;border:none;border-radius:8px;background:#2A3357;color:#F5F7FC;font-weight:700;cursor:pointer">重設</button>
</div>
</div>
<script>
(function(){
  var COL={T1:"#E74238",T2:"#1E88E5",T3:"#F2C14E"};
  var P=[{r:"T2",q:"T2, T3"},{r:"T2",q:"T2, T3"},{r:"T1",q:"T1, T2, T3"},{r:"T1",q:"T1, T2, T3"},{r:"T1",q:"T1, T2, T3"},{r:"T2",q:"T2, T3"},{r:"T2",q:"T2, T3"},{r:"T3",q:"T3"},{r:"T3",q:"T3"}];
  var N=[{r:"T2",q:"T2, T3"},{r:"T2",q:"T2, T3"},{r:"T2",q:"T2, T1, T3"},{r:"T2",q:"T2, T1, T3"},{r:"T1",q:"T1, T3"},{r:"T1",q:"T1, T3"},{r:"T1",q:"T1, T3"},{r:"T3",q:"T3"},{r:"T3",q:"T3"}];
  var pre=true, t=0;
  var cells=document.getElementById("sch154-cells");
  var read=document.getElementById("sch154-read");
  var bMode=document.getElementById("sch154-mode");
  function sched(){return pre?P:N;}
  function draw(){
    var s=sched(); var h="";
    for(var i=0;i<9;i++){
      var x=30+i*50; var fill=(i<t)?COL[s[i].r]:"#1A2140"; var stroke=(i<t)?"#0A0A0F":"#3A4680";
      h+='<rect x="'+x+'" y="20" width="48" height="40" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.5"/>';
      if(i<t){h+='<text x="'+(x+24)+'" y="45" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700" text-anchor="middle">'+s[i].r+'</text>';}
    }
    cells.innerHTML=h;
    var lat=pre?0:2;
    var msg;
    if(t===0){msg='時刻 t=0：按「下一拍 ▶」開始跑。';}
    else{var c=s[t-1];msg='時刻 t='+t+'　剛跑完的單位：<b style="color:'+COL[c.r]+'">'+c.r+'</b>　Ready List（高→低）：<b>'+c.q+'</b>';}
    msg+='<br>最高優先 <b style="color:#E74238">T1</b> 的反應延遲（到達 t=2 → 實際上場）：<b style="color:'+(lat===0?"#34C759":"#F2C14E")+'">'+lat+'</b>'+(lat===0?'（一到就搶佔上場）':'（得等 T2 整段跑完）');
    read.innerHTML=msg;
  }
  bMode.onclick=function(){pre=!pre; bMode.textContent=pre?"模式：搶佔 preemptive":"模式：非搶佔 non-preemptive"; bMode.style.background=pre?"#34C759":"#E74238"; bMode.style.color=pre?"#0F1535":"#FFFFFF"; draw();};
  document.getElementById("sch154-next").onclick=function(){if(t<9)t++; draw();};
  document.getElementById("sch154-prev").onclick=function(){if(t>0)t--; draw();};
  document.getElementById("sch154-reset").onclick=function(){t=0; draw();};
  draw();
})();
</script>
<figcaption>↑ <strong>動手玩的逐拍排程器</strong>：按「下一拍」看 CPU 一單位一單位跑；切「搶佔／非搶佔」看同一組 T1/T2/T3 下，最高優先 <strong>T1</strong> 的反應延遲如何從 <strong>0</strong>（搶佔）變成 <strong>2</strong>（非搶佔）。這就是上面靜態圖的互動版。<span class="en">Interactive tick-stepper: press "next" to advance the CPU one unit at a time; toggle preemptive/non-preemptive to watch T1's response latency change from 0 (preemptive) to 2 (non-preemptive) on the same T1/T2/T3 — the live version of the static figure above.</span></figcaption>
</figure>

---

**③ Context switch：換人時怎麼不弄丟現場（§ Context Switch）**——搶佔有個隱藏成本：每次換任務，都得把被換下那位的**整組暫存器**（PC 走到哪、SP 堆疊頂、所有通用暫存器、狀態旗標）存起來，再把要上場那位先前存的那組**還原**回 CPU。這組被存起來的東西，就叫 **context**。

> **白話**：像你跟 A 同學討論到一半（講到第 3 行），臨時要去處理 B 同學的事——你得先把「A 講到第 3 行」記在便利貼上（存 context），處理完 B（他講到第 5 行也記起來），再撕回 A 的便利貼接著第 3 行講。CPU 的「便利貼」就是那組暫存器。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 300" width="100%" role="img" aria-label="Context switch 示意：T2 正在跑，其暫存器(PC/SP/R0-Rn/旗標)被 Manten 存進 T2 的 TCB；再從 T1 的 TCB 把先前存的暫存器還原進 CPU，T1 開始跑。Process context 約 150 個暫存器比 Thread 約 50 個重。">
<rect x="0" y="0" width="700" height="300" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">Context Switch：存下場的、還原上場的</text>
<!-- CPU 中間 -->
<rect x="290" y="70" width="120" height="90" rx="10" fill="#2A3357" stroke="#F5F7FC" stroke-width="2"/>
<text x="350" y="100" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">CPU</text>
<text x="350" y="122" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">暫存器組</text>
<text x="350" y="138" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">PC·SP·R0–Rn·旗標</text>
<!-- T2 TCB 左 -->
<rect x="40" y="70" width="170" height="90" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="125" y="96" text-anchor="middle" fill="#1E88E5" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">T2 的 TCB</text>
<text x="125" y="118" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">存：跑到第 2 單位</text>
<text x="125" y="136" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">saved register set</text>
<!-- T1 TCB 右 -->
<rect x="490" y="70" width="170" height="90" rx="10" fill="#2A1012" stroke="#E74238" stroke-width="2"/>
<text x="575" y="96" text-anchor="middle" fill="#E74238" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">T1 的 TCB</text>
<text x="575" y="118" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">還原：上次存的現場</text>
<text x="575" y="136" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">restore register set</text>
<!-- 箭頭 存 -->
<path d="M288 100 L214 100" stroke="#1E88E5" stroke-width="3" fill="none" marker-end="url(#a1)"/>
<text x="250" y="92" text-anchor="middle" fill="#1E88E5" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">① 存</text>
<!-- 箭頭 還原 -->
<path d="M488 130 L412 130" stroke="#E74238" stroke-width="3" fill="none" marker-end="url(#a2)"/>
<text x="450" y="150" text-anchor="middle" fill="#E74238" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">② 還原</text>
<defs>
<marker id="a1" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#1E88E5"/></marker>
<marker id="a2" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#E74238"/></marker>
</defs>
<image href="../assets/acro-manten.png" x="312" y="168" width="76" height="92"/>
<text x="350" y="276" text-anchor="middle" fill="#1E88E5" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">Manten 搬現場</text>
<!-- process vs thread 註 -->
<rect x="40" y="186" width="250" height="72" rx="8" fill="#1A2140" stroke="#3A4680" stroke-width="1.5"/>
<text x="56" y="208" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">為什麼 thread 換得比 process 快？</text>
<text x="56" y="228" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">process 要存還原的暫存器多（含記憶體映射…）</text>
<text x="56" y="246" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">thread 共用位址空間，要存的少 → 切換輕</text>
<rect x="410" y="186" width="250" height="72" rx="8" fill="#1A2140" stroke="#3A4680" stroke-width="1.5"/>
<text x="426" y="208" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">所以 context switch 不是免費的</text>
<text x="426" y="228" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">搶佔越頻繁 → 切換次數越多 → 純開銷</text>
<text x="426" y="246" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">即時設計＝在「反應快」與「切換省」間取捨</text>
</svg>
<figcaption>↑ <strong>Context switch（接上面 t=2 搶佔那一刻）</strong>：T2 被 T1 搶佔時，<strong>Manten</strong> ①把 CPU 裡 T2 的暫存器組（PC 走到第 2 單位、SP、通用暫存器、旗標）存進 T2 的 <strong>TCB</strong>（Task Control Block）；②再從 T1 的 TCB 把 T1 上次存的現場還原進 CPU，T1 接著跑。被存起來的整組狀態＝<strong>context</strong>。<strong>thread 比 process 切得快</strong>，因為 process 要存還原的東西多（含位址空間相關），thread 共用位址空間、要存的少。所以搶佔有代價：切得越勤、純開銷越大——即時設計就是在「反應快」與「切換省」之間取捨。<span class="en">Context switch at the t=2 preemption: when T1 preempts T2, Manten (1) saves T2's register set in the CPU (PC at unit 2, SP, general registers, flags) into T2's TCB (Task Control Block); (2) restores T1's previously-saved state from T1's TCB into the CPU, and T1 resumes. The whole saved state = the context. A thread switch is cheaper than a process switch because a process has more to save/restore (address-space state); threads share the address space. So preemption has a cost: switching more often means more pure overhead — real-time design trades "fast response" against "cheap switching".</span></figcaption>
</figure>

**Task Ready List：協調者的工作檯**——IKARI 守的這張清單，是排程器唯一盯著的資料結構。規則很簡單：**裡面的任務狀態一定都是 ready**（被 block 的會被移出去 blocked list，解除後才放回來）；同優先序者，排在該優先序那條 list 的最後面（FIFO）。排程器每次就從這張 list 挑「優先序最高」的那個。

| 時刻 | 事件 | Ready List（IKARI 的清單，優先序高→低） | 5A10 挑誰上 |
|---|---|---|---|
| t=0 | T2、T3 ready | `[T2(p2), T3(p3)]` | T2 |
| t=2 | T1 到達（最高） | `[T1(p1), T2(p2,剩2), T3(p3)]` | **搶佔** → T1 |
| t=5 | T1 完成 | `[T2(p2,剩2), T3(p3)]` | T2 |
| t=7 | T2 完成 | `[T3(p3)]` | T3 |
| t=9 | T3 完成 | `[]` | 閒置 idle |

## 為什麼重要 · Why it matters

**把排程器看成「協調者」而非「執行者」，三個看似無關的名詞就被一條線串起來。** 很多教材把排程演算法、preemptive/non-preemptive、context switch 當三個獨立章節背——其實它們是**同一個協調者**的三個面向：挑人的規則、能不能打斷、換人怎麼不出錯。看懂這條線，你就知道為什麼它們總是一起出現、也知道調一個會牽動另一個（搶佔越兇 → context switch 越多）。

**這條線直接接到即時系統的核心保證。** 硬即時（hard real-time）系統的定義是「最急的事必須在**有界**時間內被處理」。上面那張時間軸已經證明：**非搶佔式做不到這個保證**（高優先任務的延遲會隨正在跑的任務長度無上界成長），所以嵌入式/即時系統幾乎一律選**優先序＋搶佔**。而一旦搶佔，就被迫面對 context switch 的開銷——這不是三個獨立知識點，是一個設計決策鏈。

**它也是「協調 vs 執行」這個更大樣式的一個實例。** 一個只負責「決定誰上場、不自己做事」的協調者，對應到很多系統裡的同一個角色：作業系統排程器之於任務、事件迴圈之於 callback、甚至多代理系統裡的 orchestrator 之於各個 agent。看懂排程器這個最乾淨的版本，之後遇到任何「協調者」都認得出它在回答的還是那三題。

::: en
**Seeing the scheduler as a coordinator (not a worker) threads three seemingly unrelated terms onto one line.** Textbooks often memorize scheduling algorithm, preemptive/non-preemptive, and context switch as three separate chapters — but they are three faces of *one coordinator*: the rule for picking, whether it may interrupt, and how it switches without error. Grasp the line and you see why they always appear together and why tuning one moves another (more preemption → more context switches). The line leads straight to the core guarantee of real-time systems: a hard-real-time system must handle the most urgent task within a *bounded* time, and the timeline above proves non-preemptive cannot guarantee this (the top task's latency grows unbounded with the running task's length) — hence embedded/real-time systems almost always choose priority + preemption, which in turn forces them to pay the context-switch cost. It is also one instance of a larger "coordinate vs. execute" pattern: a coordinator that only decides *who runs* maps onto the same role elsewhere — an OS scheduler to tasks, an event loop to callbacks, even a multi-agent orchestrator to its agents. Understand the cleanest version — the scheduler — and you will recognize any coordinator answering the same three questions.
:::

::: src
出處 Source：NYCU 嵌入式作業系統 OCW（106・黃育綸）Lec07–08（Task & Scheduler）、Lec18（Synchronization）為形式概念之引據。「協調者／三個設計決策／協調 vs 執行樣式」與搶佔 vs 非搶佔的延遲論證為作者原創統整與教學設計；搶佔式 T1 latency=0、非搶佔式無上界之 worked example 為作者自建、數字可逐步追。Cited for the formal concepts; the "coordinator / three design decisions / coordinate-vs-execute" framing and the latency argument are the author's synthesis and pedagogy, and the worked example is author-constructed with step-traceable numbers.
:::

## 練習題 · Practice

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz154" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：自己算一題</div>
<div id="qz154-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz154-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz154-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="單 CPU、優先序搶佔（數字小＝優先高）。T1(p1, 需時3, 到達 t=2)、T2(p2, 需時4, t=0)、T3(p3, 需時2, t=0)。請問 <b>T2 在什麼時刻全部完成</b>？（提示：T2 會被 T1 搶佔、之後再接回來）";
  var OPT=["t=4","t=6","t=7","t=9"]; var ANS=2;
  var EXP="【正解】t=7。T2 先跑 t=0→2（用掉 2），t=2 被更高優先的 T1 搶佔；T1 跑 t=2→5；T1 完成後 T2 接回剩下的 2 單位 t=5→7。所以 T2 在 <b>t=7</b> 完成（T3 最後跑 t=7→9）。";
  var qEl=document.getElementById("qz154-q"), oEl=document.getElementById("qz154-opts"), eEl=document.getElementById("qz154-exp");
  qEl.innerHTML=Q; var done=false;
  OPT.forEach(function(txt,idx){
    var b=document.createElement("button");
    b.type="button"; b.textContent=String.fromCharCode(65+idx)+". "+txt;
    b.style.cssText="text-align:left;padding:9px 12px;border:none;border-radius:8px;background:#2A3357;color:#F5F7FC;font-weight:700;cursor:pointer;font-family:Helvetica,Arial,sans-serif;font-size:13px";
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
<figcaption>↑ 點一個選項即時對錯＋解析。算得出 t=7，就代表你真的懂搶佔怎麼把 T2 切成兩段。<span class="en">Click an option for instant feedback and a worked explanation. Getting t=7 means you truly understand how preemption splits T2 into two runs.</span></figcaption>
</figure>

## 一句話帶走 · One line to take away

**排程器自己不做事——它是個協調者，只反覆回答「這一刻 CPU 給誰」；一個排程器就由三件事定義：用什麼規則挑（演算法）、挑到能不能插隊（搶佔）、換人怎麼存好現場（context switch）。即時系統選『優先序＋搶佔』，是為了讓最急的事延遲有上界，代價是扛下 context switch 的開銷。**

::: en
**A scheduler does no work itself — it is a coordinator that repeatedly answers "who gets the CPU now"; it is defined by three things: the rule for picking (algorithm), whether a pick may cut in line (preemption), and how a switch saves state (context switch). Real-time systems choose priority + preemption to bound the latency of the most urgent task, paying the context-switch overhead as the price.**
:::
