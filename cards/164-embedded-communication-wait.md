---
id: "164"
slug: embedded-communication-wait
tag: 嵌入式作業系統
title: "怎麼『等』才對：busy-wait vs select、誰產誰收的不對稱、與用號誌蓋出 barrier"
title_en: "How to 'Wait' Right: busy-wait vs select, the Producer/Consumer Asymmetry, and Building a Barrier from a Semaphore"
title_short: 怎麼等
summary: 我的統整觀點：task 之間、ISR 與 task 之間的 communication，真正的分野不在「用 message queue 還是 pipe」（那是卡158/159 的事），而在「等的時候 CPU 到底在不在空轉」。① busy-wait＝polling＝一直看手錶問「好了沒」，CPU 在你手上被你空轉燒掉；② select＝先在手錶設鬧鐘（註冊你感興趣的事件 ready-for-read／write／execute ＋一個 timeout），事件沒來你被 block，但 CPU 跑去做別的 task 有意義的事——同一個「別預測、只登記反應」的卡155 門鈴哲學。select 的 timeout 值決定行為：N＞0（等 N 秒）、0（＝退化成 busy-wait/polling）、NULL（永遠等到事件才動）。再疊三組配對語彙：producer/consumer（且**ISR 只能當 producer、consumer 幾乎永遠是 task**，光碟機 copy 完由 ISR 回報成敗＝這是考試陷阱）、signal-centric（只在乎事件發生）vs data-centric（事件＋資料）、loosely coupled（單向不回）vs tightly coupled（雙向要 ACK）。最後用 semaphore 初值 0 蓋出 barrier（運動會起跑線：大家都到齊、聽槍聲一起放行）＝卡160 init-0 與卡156 activity 同步的實際應用。
summary_en: "My unifying view: the real divide in task-to-task and ISR-to-task communication isn't 'message queue vs pipe' (that's cards 158/159) but 'while waiting, is the CPU spinning or not.' (1) busy-wait = polling = constantly checking your watch 'ready yet?', burning CPU you hold; (2) select = set an alarm first (register the events you care about — ready-for-read/write/execute — plus a timeout), and if the event hasn't come you block while the CPU does meaningful work on other tasks — the same 'don't predict, just register a reaction' doorbell philosophy as card 155. select's timeout value sets behavior: N>0 (wait N), 0 (degenerates to busy-wait/polling), NULL (wait forever until the event). Then three pairings: producer/consumer (and an ISR can only be the producer, the consumer is almost always a task — the CD drive reporting copy success/failure via its ISR is the exam trap), signal-centric (only the event matters) vs data-centric (event + data), loosely coupled (one-way, no reply) vs tightly coupled (two-way, needs an ACK). Finally, build a barrier from a semaphore initialized to 0 (the race-start line: everyone arrives, the gun releases all at once) = the real application of card 160's init-0 and card 156's activity synchronization."
links: [160-embedded-semaphore-mutex, 159-embedded-pipe-shared-memory, 155-embedded-signal-timer, 156-embedded-two-kinds-synchronization]
---

## 是什麼 · What it is

**communication 把前面所有 primitive『用起來』，而第一個、也是最關鍵的設計問題是：等的時候 CPU 在不在空轉？** 兩個 task、或一支 ISR 和一個 task，要靠 message queue／shared memory／pipe（卡158／159）傳訊息或資料。但在「對方還沒好」的那段時間，你怎麼等，決定了整個系統的效率——有兩種姿勢：

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 300" width="100%" role="img" aria-label="busy-wait vs select:busy-wait 一直看手錶問好了沒,CPU 空轉燒掉;select 設鬧鐘註冊事件+timeout,事件沒來就 block,CPU 跑去做別的 task。">
<rect x="0" y="0" width="700" height="300" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">等的時候，CPU 在不在空轉？</text>
<rect x="30" y="48" width="310" height="230" rx="10" fill="#2A1012" stroke="#E74238" stroke-width="2"/>
<text x="185" y="72" text-anchor="middle" fill="#E74238" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">busy-wait（polling）</text>
<text x="185" y="92" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">一直看手錶：好了沒？好了沒？</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="10" text-anchor="middle">
<rect x="55" y="108" width="50" height="28" rx="4" fill="#5A1A1C"/><text x="80" y="126" fill="#FF8A80">問</text>
<rect x="110" y="108" width="50" height="28" rx="4" fill="#5A1A1C"/><text x="135" y="126" fill="#FF8A80">問</text>
<rect x="165" y="108" width="50" height="28" rx="4" fill="#5A1A1C"/><text x="190" y="126" fill="#FF8A80">問</text>
<rect x="220" y="108" width="50" height="28" rx="4" fill="#5A1A1C"/><text x="245" y="126" fill="#FF8A80">問</text>
<rect x="275" y="108" width="50" height="28" rx="4" fill="#5A1A1C"/><text x="300" y="126" fill="#FF8A80">問</text>
</g>
<text x="185" y="166" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">CPU 全程被這個 task 占著</text>
<text x="185" y="188" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="11">空轉燒掉，什麼有意義的事都沒做</text>
<image href="../assets/acro-5a10.png" x="162" y="200" width="46" height="56"/>
<text x="185" y="272" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">心一直在手錶上</text>
<rect x="360" y="48" width="310" height="230" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="515" y="72" text-anchor="middle" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">select（註冊事件 ＋ timeout）</text>
<text x="515" y="92" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">設鬧鐘：事件到了震動通知我</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="10" text-anchor="middle">
<rect x="385" y="108" width="80" height="28" rx="4" fill="#1E3A5F"/><text x="425" y="126" fill="#7FB8F0">做別的 task</text>
<rect x="470" y="108" width="80" height="28" rx="4" fill="#1E3A5F"/><text x="510" y="126" fill="#7FB8F0">做別的 task</text>
<rect x="555" y="108" width="90" height="28" rx="4" fill="#2A2410"/><text x="600" y="126" fill="#F2C14E">🔔事件到</text>
</g>
<text x="515" y="166" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">這個 task 被 block，但 CPU 沒閒著</text>
<text x="515" y="188" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="11">CPU 跑去做別的 task 有意義的事</text>
<image href="../assets/acro-ikari.png" x="492" y="200" width="46" height="56"/>
<text x="515" y="272" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">＝卡155 門鈴：別預測，只登記反應</text>
</svg>
<figcaption>↑ <strong>busy-wait vs select</strong>：<strong>busy-wait</strong>（polling）像一直翻手錶問「好了沒」，CPU 全程被這個 task 占著空轉；<strong>select</strong> 先設鬧鐘——向 OS 註冊你感興趣的事件（ready-for-read／write／execute）＋一個 timeout，事件沒來你被 block，但 <strong>CPU 跑去做別的 task 有意義的事</strong>。這正是 <code>[[155-embedded-signal-timer]]</code> 的門鈴哲學：別預測何時好，只登記反應。<span class="en">busy-wait (polling) is like flipping your watch "ready yet?", the CPU held by this task spinning; select sets an alarm first — register the events you care about (ready-for-read/write/execute) plus a timeout, and if the event hasn't arrived you block while the CPU does meaningful work on other tasks — card 155's doorbell: don't predict when, just register a reaction.</span></figcaption>
</figure>

**select 的 timeout 值，決定你的 task 怎麼等**——這是考試常問、務必記住的三個值：

| timeout 值 | 行為 | 等於 |
|---|---|---|
| **N > 0** | 等 N 秒；事件到就動，到 N 秒還沒到就放棄、往下走 | 有耐心但有底線的等 |
| **0** | 問一下、立刻返回，不等 | **退化成 busy-wait／polling**（non-blocking 試一下） |
| **NULL** | 永遠等，直到事件發生才動 | 死等（事件不來就一直被 queue 住，如「等太陽從西邊出來」） |

::: en
**Communication puts the earlier primitives to use, and the first and most crucial design question is: while waiting, is the CPU spinning?** Two tasks, or an ISR and a task, pass messages/data via message queue / shared memory / pipe (cards 158/159). But during "the other side isn't ready," *how you wait* decides the system's efficiency. select's timeout value sets the behavior: N>0 (wait N then give up), 0 (return immediately = degenerates to busy-wait/polling), NULL (wait forever until the event).
:::

::: src
出處 Source：NYCU 嵌入式作業系統 OCW（106 學年度・黃育綸）Lec17「Communication」為機制與術語引據（busy-wait＝polling＝看手錶比喻、select＝設鬧鐘註冊事件＋timeout 比喻、select 的 ready-for-read／write／execute descriptor、task model timeout 三值 N／0／NULL 與其行為、ISR 優先序遠高於 task、producer 可為 ISR 或 task 而 consumer 幾乎恆為 task 且為考試易錯點、光碟機 copy 由 driver 下令而 ISR 於完成時回報成敗帶資料、signal-centric vs data-centric、loosely coupled＝單向不回＝non-interlock vs tightly coupled＝雙向需 ACK、為何有結構訊息需求用 message queue 而非 pipe／shared memory、task 事件可同步或非同步而 ISR 事件必非同步、資料交付隱含交棒控制衍生 master/slave 便於 debug、barrier＝運動會起跑線 activity 同步且以 semaphore 初值 0 實作、counting semaphore 之上再加負載平衡 protocol 需 communication）。「等的時候 CPU 空不空轉＝busy-wait vs select 主軸」「select＝卡155 門鈴哲學」「barrier＝卡160 init-0 與卡156 activity 同步的應用」「producer/consumer 不對稱為考試陷阱」之統整與跨卡論述為作者原創教學設計，語意與講義一致。Cited for the mechanisms/terms; the "CPU-spinning-while-waiting (busy-wait vs select)" spine, the "select = card 155 doorbell" tie, the "barrier = application of card 160 init-0 / card 156 activity sync," and the producer/consumer-asymmetry framing are the author's synthesis, faithful to the lecture.
:::

---

**誰產、誰收：一個不對稱，正是考試陷阱**——資料的兩端叫 **producer**（產生方）和 **consumer**（接收方）。task↔task 時誰當哪個都行；但一旦有一邊是 **ISR**，方向就不自由了：

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 220" width="100%" role="img" aria-label="producer/consumer 不對稱:ISR 只能當 producer(事件發生時回報成敗帶資料),consumer 幾乎永遠是 task。光碟機 copy 完 ISR 回報 complete/fail。">
<rect x="0" y="0" width="700" height="220" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">ISR 只能當 producer（考試易錯）</text>
<rect x="40" y="56" width="200" height="90" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="140" y="84" text-anchor="middle" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">ISR（光碟機）</text>
<text x="140" y="106" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">copy 完成的那一瞬被啟動</text>
<text x="140" y="126" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">producer：回報 complete／fail</text>
<rect x="460" y="56" width="200" height="90" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="560" y="84" text-anchor="middle" fill="#7FB8F0" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">Task</text>
<text x="560" y="106" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">拿到成敗結果再決定下一步</text>
<text x="560" y="126" text-anchor="middle" fill="#7FB8F0" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">consumer</text>
<line x1="240" y1="101" x2="455" y2="101" stroke="#34C759" stroke-width="3" marker-end="url(#ar164)"/>
<defs><marker id="ar164" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 Z" fill="#34C759"/></marker></defs>
<text x="350" y="92" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">資料（成敗＋結果）單向流</text>
<text x="350" y="178" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">你叫的是 driver 去 copy（不是叫 ISR）；ISR 只在完成那一刻起來回報</text>
<text x="350" y="200" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="11">反過來「task 把資料塞給 ISR 當 consumer」幾乎不會出現 → 考題常用這點騙你</text>
</svg>
<figcaption>↑ <strong>producer/consumer 不對稱</strong>：你叫 driver 去 copy 光碟，copy 完成的那一瞬 <strong>ISR 被啟動、回報成敗（complete／fail）＝producer</strong>；<strong>task 收結果再決定下一步＝consumer</strong>。反向「把資料交給 ISR 當 consumer」幾乎不出現——<strong>ISR 只能當 producer、consumer 幾乎永遠是 task</strong>，這是考題最愛的陷阱。ISR 的另一個關鍵：優先序遠高於任何 task（見 <code>[[155-embedded-signal-timer]]</code> 的插隊）。<span class="en">The producer/consumer asymmetry: you tell the driver to copy the disc; the instant it finishes, the ISR fires and reports success/failure = producer; the task consumes the result and decides next = consumer. The reverse ("hand data to an ISR as consumer") almost never happens — an ISR can only be the producer, the consumer is almost always a task — a favorite exam trap. ISR's other key trait: priority far above any task (card 155's cutting-in).</span></figcaption>
</figure>

**兩組再加的配對語彙**（都可單用或合用）：

| 維度 | 兩端 | 差別 |
|---|---|---|
| 在乎什麼 | **signal-centric** vs **data-centric** | 只在乎「事件發生了」（敲門聲）／還要知道「內容是什麼」（成績單，要拿出來看才知過沒過） |
| 回不回 | **loosely coupled**（＝non-interlock，單向不回） vs **tightly coupled**（雙向、收到要回 ACK） | tight：Task1→Q2→Task2 收走後把 ACK 丟回 Q1 給 Task1 讀 → 有去有回 |

> 事件產生的時機：**task 可同步也可非同步，但 ISR 的事件一定是非同步**（interrupt 隨時會來）。而「A 把資料交給 B」常隱含「換你做了」的交棒控制 → 系統裡自然浮現 **master/slave** 結構，debug 時從 master 往下追最快找到苦主。

## 為什麼重要 · Why it matters

**「怎麼等」是 blocking／non-blocking 的具體化，也是嵌入式效能的分水嶺。** 資源受限的嵌入式系統，CPU 空轉 polling 是奢侈的浪費；select（註冊事件＋timeout）讓同一顆 CPU 在等待期間服務別的 task。這跟 <code>[[162-embedded-io-subsystem]]</code> 的 CPU 參與度光譜（programmed I/O→interrupt→DMA）是同一把尺——核心問題永遠是「CPU 這段時間有沒有被浪費」。timeout 的三個值（N／0／NULL）則把「等多久」變成你 task 行為的開關，寫得好不好差在這裡。

**barrier 是把前面的 primitive 疊成『模式』的範例——用 semaphore 初值 0 蓋出來。** 運動會起跑線：所有 task 跑到同一條線上等，聽到槍聲（signal）才一起放行。怎麼讓大家都卡在線上？用 <code>[[160-embedded-semaphore-mutex]]</code> 的 semaphore **初值設 0**——每個人來都想 acquire，但值是 0 誰都拿不到 → 全部 block 在這裡；等條件成立再一次 release。這正是卡160「init-0＝同步（等訊號）」與 <code>[[156-embedded-two-kinds-synchronization]]</code>「activity 同步」的實際應用：primitive 不是拿來背的，是拿來蓋 barrier、master/slave、負載平衡這些真實模式的。

**communication 把整個系列收口：單一 primitive 之上還有協定。** 30 台印表機用 counting semaphore（卡160）就能管並行數；但若要再做負載平衡（讓每台碳粉消耗均勻），就得在 semaphore 之上再加一層 communication 協定來協調——primitive 是磚，protocol 是房子。看懂這層，你就知道 message queue／semaphore／signal 不是孤立知識點，而是能組合成系統行為的積木。

::: en
**"How to wait" concretizes blocking/non-blocking and is the efficiency watershed in embedded.** On resource-constrained systems, spinning the CPU on polling is a luxury waste; select (register events + timeout) lets one CPU serve other tasks while waiting — the same ruler as card 162's CPU-involvement spectrum (programmed I/O → interrupt → DMA): the core question is always "is the CPU wasted during this interval." The three timeout values (N/0/NULL) turn "how long to wait" into a switch on your task's behavior. **A barrier is the example of stacking primitives into a *pattern* — built from a semaphore initialized to 0:** the race-start line, where all tasks wait and are released together by the gun (signal). How to make everyone block at the line? A semaphore initialized to 0 (card 160) — everyone tries to acquire, but the value is 0 so no one can, and all block until the condition releases them — the real application of card 160's "init-0 = synchronization (wait for a signal)" and card 156's "activity synchronization." **Communication closes the series: above a single primitive sits a protocol.** 30 printers are managed by a counting semaphore for concurrency (card 160); load-balancing (even toner wear) requires a communication protocol layered on top — primitives are bricks, protocols are the house. See this and you know message queue / semaphore / signal aren't isolated facts but blocks that compose into system behavior.
:::

::: src
出處 Source：NYCU 嵌入式作業系統 OCW（106・黃育綸）Lec17（Communication）為機制引據（見上）。「怎麼等＝blocking/non-blocking 具體化、與卡162 CPU 參與度光譜同尺」「barrier＝semaphore init-0 蓋成、為卡160/156 的應用」「primitive 之上還有 protocol（印表機負載平衡）」之統整與跨卡論述為作者原創。Cited for the mechanisms; the "how-to-wait = concretized blocking (same ruler as card 162)," "barrier = built from semaphore init-0, an application of cards 160/156," and "protocols above primitives" syntheses are the author's.
:::

## 練習題 · Practice

<figure class="lesson-hero" style="margin:10px 0">
<div id="cw164" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：同一段等待，CPU 被浪費了多少？</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: busy-wait burns the CPU polling; select frees it for other tasks</div>
<div id="cw164-mode" style="text-align:center;font-size:13px;margin-bottom:8px"></div>
<div id="cw164-track" style="display:flex;gap:3px;height:34px;margin:8px 0"></div>
<div id="cw164-read" style="font-size:13px;margin:8px 2px;min-height:40px;line-height:1.6;background:#1A2140;border-radius:8px;padding:9px"></div>
<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">
<button type="button" id="cw164-step" style="flex:1;min-width:120px;padding:9px;border:none;border-radius:8px;background:#1E88E5;color:#F5F7FC;font-weight:700;cursor:pointer">下一刻 ▶</button>
<button type="button" id="cw164-swap" style="flex:1;min-width:120px;padding:9px;border:none;border-radius:8px;background:#F2C14E;color:#0F1535;font-weight:700;cursor:pointer">切換 busy-wait／select 🔁</button>
</div>
</div>
<script>
(function(){
  // event arrives at tick index 5 (of 0..7). busy-wait: every tick = poll (wasted). select: ticks 0..4 = other task, tick5 = event.
  var modes=["busy-wait","select"]; var mi=0; var t=0; var CAP=8; var EVENT=5;
  var modeEl=document.getElementById("cw164-mode");
  var track=document.getElementById("cw164-track");
  var read=document.getElementById("cw164-read");
  function render(){
    modeEl.innerHTML='模式：<b style="color:'+(mi===0?"#FF8A80":"#80E0A0")+'">'+modes[mi]+'</b>　（事件在第 '+EVENT+' 刻到）';
    track.innerHTML="";
    var wasted=0;
    for(var i=0;i<CAP;i++){
      var d=document.createElement("div");
      var label, bg, fg="#0F1535";
      if(i>EVENT){ label=""; bg="#2A3357"; }
      else if(i===EVENT){ label="🔔到"; bg="#F2C14E"; }
      else if(mi===0){ label="問"; bg=(i<=t?"#E74238":"#5A1A1C"); if(i<=t)wasted++; }
      else { label="別task"; bg=(i<=t?"#1E88E5":"#1E3A5F"); }
      if(i>t){ bg=(i>EVENT)?"#2A3357":(mi===0?"#5A1A1C":"#1E3A5F"); }
      d.style.cssText="flex:1;border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;color:"+fg+";background:"+bg;
      d.textContent=label;
      track.appendChild(d);
    }
    var reached=Math.min(t,EVENT);
    if(mi===0){
      read.innerHTML='busy-wait：到第 '+t+' 刻為止，CPU <b style="color:#FF8A80">每一刻都在空轉問『好了沒』</b>（紅＝浪費）。這段時間這顆 CPU 什麼有意義的事都沒做。';
    }else{
      read.innerHTML='select：到第 '+t+' 刻為止，task 被 block，CPU <b style="color:#80E0A0">每一刻都跑去做別的 task</b>（藍＝有用）。等事件到第 '+EVENT+' 刻，鬧鐘通知，才回來處理。';
    }
    if(t>=EVENT){ read.innerHTML+='<br><b style="color:#F2C14E">🔔 事件到了！</b>兩種模式都在這一刻拿到事件——但 busy-wait 白燒了 '+EVENT+' 刻 CPU，select 一刻都沒浪費。'; }
  }
  document.getElementById("cw164-step").onclick=function(){ if(t<CAP-1)t++; render(); };
  document.getElementById("cw164-swap").onclick=function(){ mi=(mi+1)%modes.length; t=0; render(); };
  render();
})();
</script>
<figcaption>↑ 按「下一刻」推進到事件抵達（第 5 刻）。<strong>busy-wait</strong> 每一刻都紅（CPU 空轉問「好了沒」）；<strong>select</strong> 每一刻都藍（CPU 去做別的 task）。兩者同一刻拿到事件，但一個白燒 5 刻 CPU、一個零浪費。<span class="en">Step to the event (tick 5): busy-wait is red every tick (CPU spinning on "ready yet?"), select is blue every tick (CPU on other tasks). Both get the event at the same tick, but one burns 5 ticks of CPU and the other wastes none.</span></figcaption>
</figure>

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz164" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：誰是 producer？</div>
<div id="qz164-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz164-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz164-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="你叫光碟機 driver 把檔案 copy 到硬碟；copy 完成的那一瞬，光碟機的 <b>ISR</b> 被啟動、回報成功或失敗。你的 <b>task</b> 收到結果再決定下一步。誰是 data producer、誰是 consumer？";
  var OPT=["ISR 是 producer（回報成敗帶資料），task 是 consumer","task 是 producer，ISR 是 consumer","兩個都是 producer","光碟機 driver 是 consumer"]; var ANS=0;
  var EXP="【正解】A。資料（成敗＋結果）是 ISR 在完成那一刻產生、單向流給 task，所以 ISR＝producer、task＝consumer。關鍵陷阱：你叫的是 driver 去 copy（不是把資料交給 ISR），ISR 只在中斷發生那一刻起來回報。規則記住：ISR 只能當 producer，consumer 幾乎永遠是 task——反向幾乎不出現，考題最愛用這點騙人。";
  var qEl=document.getElementById("qz164-q"), oEl=document.getElementById("qz164-opts"), eEl=document.getElementById("qz164-exp");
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
<figcaption>↑ 點一個選項即時對錯＋解析。記住不對稱：ISR 只能當 producer、consumer 幾乎永遠是 task。<span class="en">Click for instant feedback; remember the asymmetry: an ISR can only be the producer, the consumer is almost always a task.</span></figcaption>
</figure>

## 一句話帶走 · One line to take away

**communication 的關鍵不是用 queue 還是 pipe，而是『等的時候 CPU 空不空轉』：busy-wait（polling）白燒 CPU，select（註冊事件＋timeout）讓 CPU 去做別的——同卡155 門鈴哲學。timeout 三值 N／0／NULL 是 task 行為開關。再記一個不對稱：ISR 只能當 producer、consumer 幾乎永遠是 task。最後，primitive 能疊成模式——semaphore 初值 0 就蓋出 barrier（大家一起等、一起放行）。**

::: en
**The key to communication isn't queue vs pipe but "while waiting, does the CPU spin": busy-wait (polling) burns CPU, select (register events + timeout) frees it for other tasks — card 155's doorbell. The three timeout values N/0/NULL are a switch on task behavior. Remember one asymmetry: an ISR can only be the producer, the consumer is almost always a task. Finally, primitives stack into patterns — a semaphore initialized to 0 builds a barrier (all wait, all released together).**
:::
