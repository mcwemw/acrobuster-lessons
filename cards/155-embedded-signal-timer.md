---
id: "155"
slug: embedded-signal-timer
tag: 嵌入式作業系統
title: "Signal 是作業系統的門鈴：不知道何時響，但能事先登記『響時我做什麼』——兼談三種計時鐘"
title_en: "A Signal Is the OS Doorbell: You Don't Know When It Rings, but You Can Register What to Do When It Does — Plus Three Kinds of Timer"
title_short: Signal 與三種 Timer
summary: 我的統整觀點：signal 是一種非同步通知——你無法掌握它何時發生，但你知道它發生時該做什麼。於是處理 signal 就拆成三件事：①登記（用 sigaction 把「某個 signal → 某個 handler 函式」綁起來＝catch）②送（用 kill 把某號 signal 送給某個 process）③處理（signal 一到，handler 被叫起來跑）。因為 handler 會「插」進你正在跑的程式，共享變數的更新必須是原子的（宣告成 sig_atomic_t）。timer 則是「自動替你按門鈴」的機制：setitimer 設一次性＋週期，時間到就自動送 signal；三種計時各量不同的「時間」——ITIMER_REAL 量牆上時鐘（送 SIGALRM）、ITIMER_VIRTUAL 只量你自己在 CPU 上跑的時間（送 SIGVTALRM）、ITIMER_PROF 量你自己＋替你做的核心工作（送 SIGPROF）。
summary_en: "My unifying view: a signal is an asynchronous notification — you cannot control *when* it fires, but you know *what* to do when it does. So handling a signal splits into three things: (1) register (bind 'this signal → this handler' with sigaction = catch); (2) send (deliver signal number N to a process with kill); (3) handle (when the signal arrives, the handler is invoked). Because the handler *cuts into* your running program, shared-variable updates must be atomic (declare them sig_atomic_t). A timer is 'ring the doorbell for you automatically': setitimer sets an initial + interval period and sends a signal when it expires; three timers measure different notions of 'time' — ITIMER_REAL counts wall-clock time (sends SIGALRM), ITIMER_VIRTUAL counts only your own on-CPU user time (SIGVTALRM), ITIMER_PROF counts your own plus kernel work done on your behalf (SIGPROF)."
links: [154-embedded-scheduler-preemptive-priority, 65-interrupt-handlers, 75-kernel-synchronization]
---

## 是什麼 · What it is

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 680 320" width="100%" role="img" aria-label="Signal 三劍客：IKARI 登記 signal→handler 的對應（catch）、5A10 決定送哪號 signal 給誰（kill）、Manten 在 signal 一到時執行 handler 並守住原子性。">
<rect x="0" y="0" width="680" height="320" rx="16" fill="#0F1535"/>
<text x="340" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="17" font-weight="700">Signal＝門鈴：不知何時響，先登記『響時做什麼』</text>
<text x="340" y="52" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="12">a signal is a doorbell — register what to do before it rings</text>
<g font-family="Helvetica,Arial,sans-serif">
<g>
<rect x="16" y="72" width="196" height="62" rx="12" fill="#F5F7FC"/>
<polygon points="96,134 120,134 102,152" fill="#F5F7FC"/>
<text x="114" y="98" text-anchor="middle" fill="#182046" font-size="13" font-weight="700">SIGUSR1 來的話，跑這支</text>
<text x="114" y="120" text-anchor="middle" fill="#E74238" font-size="12" font-weight="700">登記 catch · sigaction</text>
</g>
<g>
<rect x="244" y="72" width="192" height="62" rx="12" fill="#F5F7FC"/>
<polygon points="324,134 348,134 330,152" fill="#F5F7FC"/>
<text x="340" y="98" text-anchor="middle" fill="#182046" font-size="13" font-weight="700">送 SIGUSR1 給 3423 號！</text>
<text x="340" y="120" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">送 send · kill</text>
</g>
<g>
<rect x="468" y="72" width="196" height="62" rx="12" fill="#F5F7FC"/>
<polygon points="548,134 572,134 554,152" fill="#F5F7FC"/>
<text x="566" y="98" text-anchor="middle" fill="#182046" font-size="13" font-weight="700">門鈴響！跑 handler、別被打斷</text>
<text x="566" y="120" text-anchor="middle" fill="#1E88E5" font-size="12" font-weight="700">處理 handle · atomic</text>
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
<figcaption>↑ 萌蝦三劍客<strong>扮演</strong> signal 的三件事：<strong>IKARI</strong> 登記「SIGUSR1 → 我的 handler」（<strong>sigaction</strong>，＝catch，守住對應表）、<strong>5A10</strong> 決定送哪一號 signal 給哪個 process（<strong>kill</strong>）、<strong>Manten</strong> 在 signal 一到時把 handler 叫起來跑、並守住更新的原子性。<span class="en">The trio role-play the three parts of a signal: IKARI registers "SIGUSR1 → my handler" (sigaction = catch; keeps the dispatch table), 5A10 decides which signal number to send to which process (kill), and Manten runs the handler the instant the signal arrives, guarding the atomicity of updates.</span></figcaption>
</figure>

**signal 的三件事**——signal 是一種**非同步通知**：它可能在你程式跑到任何一行時突然到來。白話：你不知道門鈴**何時**響，但你可以事先貼一張紙「門鈴響了就去開門」。

| 動作 | 系統呼叫 | 在做什麼 |
|---|---|---|
| ① 登記 catch | `sigaction(SIGUSR1, &act, &old)` | 把「某號 signal → 某個 handler 函式」綁起來；`old` 存舊的處置，之後可還原 |
| ② 送 send | `kill(3423, SIGUSR1)` | 把某號 signal 送給某個 process（3423＝PID）；shell 的 `kill -USR1 3423` 同一件事 |
| ③ 處理 handle | （自動）handler 被叫起來 | signal 一到，正在跑的程式被打斷，跳去跑 handler，跑完再回來 |

> 我的統整：signal 的本質是「**時機不可控、但反應可預先定義**」。這跟中斷（interrupt）是同一個樣式——只是 signal 是**作業系統送給 process 的「軟體中斷」**，interrupt 是**硬體送給 CPU 的**。看懂這點，sigaction 就是「幫這個 signal 掛一個中斷服務常式」、kill 就是「軟體層的觸發中斷」。

::: en
**The three parts of a signal.** A signal is an *asynchronous notification*: it may arrive while your program is on any line. You don't know *when* the doorbell rings, but you can post a note in advance: "when it rings, answer the door." (1) Register/catch — `sigaction(SIGUSR1, &act, &old)` binds "signal N → handler function" (and saves the old disposition in `old` to restore later). (2) Send — `kill(3423, SIGUSR1)` delivers signal N to a process (3423 = PID); the shell's `kill -USR1 3423` is the same thing. (3) Handle — when the signal arrives, the running program is interrupted, jumps to the handler, then returns. My unifying point: a signal's essence is "the timing is uncontrollable, but the response is pre-defined" — the same pattern as a hardware interrupt, except a signal is the OS's *software interrupt to a process*, while an interrupt is *hardware's to the CPU*. So sigaction is "install an interrupt service routine for this signal," and kill is "trigger that interrupt in software."
:::

::: src
出處 Source：NYCU 嵌入式作業系統 OCW（106・黃育綸）Lec22「Lab 7: Signal and Timer」為 API 與機制之引據（sigaction / kill / ITIMER / sig_atomic_t）。「signal＝門鈴／軟體中斷、三件事（登記-送-處理）」為作者統整軸；下方 handler-cut-in 與三鐘量測 worked example 為作者設計、語意與講義一致。Cited for the APIs/mechanisms; the "doorbell / software-interrupt, three parts" framing is the author's synthesis, and the worked examples are author-designed and semantically faithful to the lecture.
:::

---

**為什麼 handler 裡要小心：它會「插」進你正在跑的程式（§ sig_atomic_t）**——handler 不是排隊等你跑完才跑，而是**插隊**：你主程式跑到一半，signal 一到就跳去 handler。如果主程式和 handler 都在改同一個變數（例如一個計數器 `counter++`），而 `counter++` 其實是「讀→加→寫」三步，中間被 handler 插進來就會算錯。

> **白話**：你正在數錢（讀出 100 →準備寫 101），數到一半門鈴響，你跑去開門（handler 也把錢改成別的數），回來接著把「101」寫下去——門鈴那次的更新就被蓋掉了。解法：把這種「一氣呵成不能被打斷」的變數宣告成 **`volatile sig_atomic_t`**，保證對它的存取是**原子**（不可分割）的。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 300" width="100%" role="img" aria-label="handler 插入示意：主程式執行 counter++ 的讀-加-寫三步，中途 signal 到達、跳去 handler 也動 counter，回來寫回舊值造成遺失更新；宣告 sig_atomic_t 可保證原子存取。">
<rect x="0" y="0" width="700" height="300" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">handler 會插隊 → 共享變數要原子</text>
<!-- 主程式時間線 -->
<text x="60" y="80" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">主程式</text>
<line x1="60" y1="100" x2="640" y2="100" stroke="#3A4680" stroke-width="2"/>
<g stroke="#0A0A0F" stroke-width="1">
<rect x="90" y="86" width="90" height="28" fill="#1E88E5"/>
<rect x="180" y="86" width="90" height="28" fill="#1E88E5"/>
<rect x="470" y="86" width="110" height="28" fill="#1E88E5"/>
</g>
<g fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700" text-anchor="middle">
<text x="135" y="104">讀 counter=100</text><text x="225" y="104">加 →101</text><text x="525" y="104">寫回 101（蓋掉！）</text>
</g>
<!-- signal 箭頭 -->
<path d="M300 70 L300 84" stroke="#F2C14E" stroke-width="2.5" fill="none" marker-end="url(#sg)"/>
<text x="300" y="64" text-anchor="middle" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">signal 到！插隊</text>
<defs><marker id="sg" markerWidth="9" markerHeight="9" refX="4" refY="6" orient="auto"><path d="M0 0 L8 0 L4 8 z" fill="#F2C14E"/></marker></defs>
<!-- handler 時間線 -->
<text x="60" y="190" fill="#E74238" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">handler</text>
<line x1="300" y1="160" x2="470" y2="160" stroke="#3A4680" stroke-width="2"/>
<rect x="320" y="146" width="130" height="28" fill="#E74238" stroke="#0A0A0F"/>
<text x="385" y="164" fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700" text-anchor="middle">counter 改成 200</text>
<path d="M300 100 L300 146" stroke="#8892b0" stroke-width="1.5" stroke-dasharray="3 3"/>
<path d="M455 160 L470 114" stroke="#8892b0" stroke-width="1.5" stroke-dasharray="3 3" marker-end="url(#rt)"/>
<defs><marker id="rt" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#8892b0"/></marker></defs>
<text x="385" y="192" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">handler 把 counter 設成 200</text>
<!-- 結論 -->
<rect x="60" y="214" width="580" height="72" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="76" y="238" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">遺失更新 lost update：handler 寫的 200 被主程式的「寫回 101」蓋掉</text>
<text x="76" y="260" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12">根因：counter++ 是讀-加-寫三步，不是不可分割的一步</text>
<text x="76" y="280" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">解法：volatile sig_atomic_t counter; → 對它的存取保證原子</text>
</svg>
<figcaption>↑ <strong>為什麼 handler 裡要用 <code>sig_atomic_t</code></strong>：主程式做 `counter++`（讀 100 → 加成 101 → 還沒寫回），中途 signal 插隊、handler 把 counter 改成 200；主程式回來把「101」寫下去，<strong>handler 那次的更新（200）就被蓋掉</strong>＝遺失更新。根因是 `counter++` 其實是三步、不是原子。把變數宣告成 <code>volatile sig_atomic_t</code>，就保證對它的存取不可分割。<span class="en">Why handlers need <code>sig_atomic_t</code>: the main program does `counter++` (read 100 → add to 101 → not yet written back); a signal cuts in, the handler sets counter to 200; the main program then writes "101", overwriting the handler's 200 — a lost update. The cause: `counter++` is three steps, not atomic. Declaring the variable <code>volatile sig_atomic_t</code> guarantees indivisible access.</span></figcaption>
</figure>

---

**Timer：自動替你按門鈴（§ ITIMER）**——與其自己三不五時去問「時間到了嗎」，不如交給 timer：用 `setitimer` 設「第一次多久後響、之後每隔多久響」，到點它就**自動送一個 signal 給你**，你用上面那套 catch 接住就行。三種 timer 量的是**不同的「時間」**：

| Timer | 量什麼時間 | 送哪個 signal | 白話 |
|---|---|---|---|
| `ITIMER_REAL` | 牆上時鐘（真實流逝） | `SIGALRM` | 不管你在不在跑，秒針照走 |
| `ITIMER_VIRTUAL` | 只算你**自己在 CPU 上跑**的時間 | `SIGVTALRM` | 你發呆、等 I/O、別人幫你做的都不算 |
| `ITIMER_PROF` | 你自己 ＋ 核心**替你做**的工作 | `SIGPROF` | 加上你呼叫的 system call，但 block 等 I/O 不算 |

**實際演練（一個任務的時間被切成四段）**——假設某任務依序：自己跑 `X1` → 閒置/sleep `X2` → 呼叫 system call `X3`（請核心幫忙） → 自己跑 `X4`。三種 timer 各會數到多少？

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 340" width="100%" role="img" aria-label="三種 ITIMER 計時對照。任務時間軸四段：X1 自己跑、X2 閒置、X3 呼叫 system call、X4 自己跑。ITIMER_REAL 算全部 X1+X2+X3+X4；ITIMER_VIRTUAL 只算自己在 CPU 跑的 X1+X4；ITIMER_PROF 算自己加替你做的 X1+X3+X4，閒置 X2 不算。">
<rect x="0" y="0" width="700" height="340" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">三種 timer 量不同的『時間』</text>
<!-- 任務四段時間軸 -->
<g stroke="#0A0A0F" stroke-width="1">
<rect x="60" y="56" width="150" height="34" fill="#1E88E5"/>
<rect x="210" y="56" width="120" height="34" fill="#4A5578"/>
<rect x="330" y="56" width="150" height="34" fill="#9C6ADE"/>
<rect x="480" y="56" width="150" height="34" fill="#1E88E5"/>
</g>
<g fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700" text-anchor="middle">
<text x="135" y="78">X1 自己跑</text><text x="270" y="78">X2 閒置</text><text x="405" y="78">X3 syscall</text><text x="555" y="78">X4 自己跑</text>
</g>
<!-- REAL -->
<rect x="60" y="112" width="570" height="26" rx="5" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="72" y="130" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">ITIMER_REAL　= X1+X2+X3+X4（全部，牆上時鐘）→ SIGALRM</text>
<!-- VIRTUAL -->
<g stroke="#0A0A0F" stroke-width="1"><rect x="60" y="158" width="150" height="26" fill="#1E88E5"/><rect x="480" y="158" width="150" height="26" fill="#1E88E5"/></g>
<rect x="210" y="158" width="270" height="26" fill="#1A2140"/>
<text x="345" y="176" fill="#6676A0" font-family="Helvetica,Arial,sans-serif" font-size="11" text-anchor="middle">（X2、X3 不算）</text>
<text x="60" y="202" fill="#1E88E5" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">ITIMER_VIRTUAL = X1+X4（只算自己在 CPU 跑）→ SIGVTALRM</text>
<!-- PROF -->
<g stroke="#0A0A0F" stroke-width="1"><rect x="60" y="224" width="150" height="26" fill="#9C6ADE"/><rect x="330" y="224" width="150" height="26" fill="#9C6ADE"/><rect x="480" y="224" width="150" height="26" fill="#9C6ADE"/></g>
<rect x="210" y="224" width="120" height="26" fill="#1A2140"/>
<text x="270" y="242" fill="#6676A0" font-family="Helvetica,Arial,sans-serif" font-size="11" text-anchor="middle">（X2 不算）</text>
<text x="60" y="268" fill="#B18AE8" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">ITIMER_PROF　 = X1+X3+X4（自己＋替你做的 syscall，閒置不算）→ SIGPROF</text>
<rect x="60" y="286" width="570" height="40" rx="8" fill="#1A2140" stroke="#3A4680" stroke-width="1.5"/>
<text x="76" y="310" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12">→ 想量「真實過了多久」用 REAL；量「我的程式實際佔了多少 CPU」用 VIRTUAL／PROF（profiling 用）。</text>
</svg>
<figcaption>↑ <strong>三種 timer 量不同的時間（同一個四段任務）</strong>：<strong>REAL</strong> 不管你在不在跑，牆上秒針照走，數 `X1+X2+X3+X4`；<strong>VIRTUAL</strong> 只算「你自己在 CPU 上跑」的 `X1+X4`（閒置 X2、system call X3 都不是你自己在跑，不算）；<strong>PROF</strong> 算「你自己＋核心替你做的」`X1+X3+X4`（把你呼叫的 syscall X3 加回來，但閒置 X2 仍不算）。所以同一任務、三個鐘讀數不同——想量真實流逝用 REAL，想量程式實際吃多少 CPU（做 profiling）用 VIRTUAL/PROF。<span class="en">Three timers, same four-phase task. REAL counts wall-clock regardless of whether you run: X1+X2+X3+X4. VIRTUAL counts only your own on-CPU time: X1+X4 (idle X2 and syscall X3 are not you running). PROF counts your own plus kernel work on your behalf: X1+X3+X4 (adds the syscall X3 back, but idle X2 still doesn't count). Same task, three different readings — use REAL for elapsed time, VIRTUAL/PROF for how much CPU your program actually consumes (profiling).</span></figcaption>
</figure>

<figure class="lesson-hero" style="margin:10px 0">
<div id="tmr155" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：三種 timer 各數到哪幾段？</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: click a timer and see which phases it counts</div>
<svg viewBox="0 0 660 80" width="100%" role="img" aria-label="互動四段時間軸，依所選 timer 高亮計入的段。">
<g id="tmr155-segs"></g>
</svg>
<div id="tmr155-read" style="font-size:14px;margin:10px 2px;min-height:44px;text-align:center"></div>
<div style="display:flex;gap:8px;flex-wrap:wrap">
<button type="button" id="tmr155-real" style="flex:1;min-width:90px;padding:8px;border:none;border-radius:8px;background:#34C759;color:#0F1535;font-weight:700;cursor:pointer">ITIMER_REAL</button>
<button type="button" id="tmr155-virt" style="flex:1;min-width:90px;padding:8px;border:none;border-radius:8px;background:#2A3357;color:#F5F7FC;font-weight:700;cursor:pointer">ITIMER_VIRTUAL</button>
<button type="button" id="tmr155-prof" style="flex:1;min-width:90px;padding:8px;border:none;border-radius:8px;background:#2A3357;color:#F5F7FC;font-weight:700;cursor:pointer">ITIMER_PROF</button>
</div>
</div>
<script>
(function(){
  var SEG=[{n:"X1 自己跑",c:"#1E88E5",w:150},{n:"X2 閒置",c:"#4A5578",w:120},{n:"X3 syscall",c:"#9C6ADE",w:150},{n:"X4 自己跑",c:"#1E88E5",w:150}];
  var M={real:{on:[1,1,1,1],sig:"SIGALRM",f:"X1+X2+X3+X4",d:"牆上時鐘：不管你在不在跑，全算"},virt:{on:[1,0,0,1],sig:"SIGVTALRM",f:"X1+X4",d:"只算你自己在 CPU 上跑的；閒置、syscall 都不算"},prof:{on:[1,0,1,1],sig:"SIGPROF",f:"X1+X3+X4",d:"你自己＋核心替你做的 syscall；閒置仍不算"}};
  var segs=document.getElementById("tmr155-segs");
  var read=document.getElementById("tmr155-read");
  var btns={real:document.getElementById("tmr155-real"),virt:document.getElementById("tmr155-virt"),prof:document.getElementById("tmr155-prof")};
  function draw(k){
    var m=M[k]; var x=30; var h="";
    for(var i=0;i<4;i++){
      var on=m.on[i]===1;
      h+='<rect x="'+x+'" y="18" width="'+SEG[i].w+'" height="38" fill="'+(on?SEG[i].c:"#141A33")+'" stroke="'+(on?"#0A0A0F":"#2A3357")+'" stroke-width="1.5"/>';
      h+='<text x="'+(x+SEG[i].w/2)+'" y="42" fill="'+(on?"#FFFFFF":"#55608A")+'" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700" text-anchor="middle">'+SEG[i].n+'</text>';
      if(!on){h+='<text x="'+(x+SEG[i].w/2)+'" y="70" fill="#55608A" font-family="Helvetica,Arial,sans-serif" font-size="10" text-anchor="middle">不算</text>';}
      x+=SEG[i].w;
    }
    segs.innerHTML=h;
    read.innerHTML='<b>'+k.toUpperCase()+'</b> ＝ <b style="color:#F2C14E">'+m.f+'</b>　送出 <b>'+m.sig+'</b><br><span style="color:#C8D0E8;font-size:12px">'+m.d+'</span>';
    for(var key in btns){var sel=(key===k); btns[key].style.background=sel?"#34C759":"#2A3357"; btns[key].style.color=sel?"#0F1535":"#F5F7FC";}
  }
  btns.real.onclick=function(){draw("real");};
  btns.virt.onclick=function(){draw("virt");};
  btns.prof.onclick=function(){draw("prof");};
  draw("real");
})();
</script>
<figcaption>↑ <strong>動手玩的 timer 計算器</strong>：點 REAL／VIRTUAL／PROF，看同一個四段任務下，各 timer 把哪幾段算進去、公式是什麼、到點送哪個 signal。親手點一輪，「三種時間」的差別就很直覺。<span class="en">Interactive timer calculator: click REAL / VIRTUAL / PROF to see which of the four phases each counts, its formula, and which signal it fires — the three notions of "time" become intuitive once you click through them.</span></figcaption>
</figure>

## 為什麼重要 · Why it matters

**signal 把「非同步事件」變成可程式化的東西。** 真實系統裡，事件不會乖乖等你問——使用者按 Ctrl-C、子行程結束、timer 到點、另一個行程要通知你……這些都在你無法預測的時刻發生。signal 給你一套乾淨的辦法：**事先登記反應**，然後繼續做你的事，事件來了自動跳去處理。看懂「時機不可控、反應可預先定義」，你就抓到了所有非同步程式設計（包含 async/await、event loop、callback）的共同骨架。

**它也解釋了為什麼非同步這麼容易出錯。** handler 會「插隊」進主程式——這正是 race condition 的溫床。`sig_atomic_t` 這個小細節背後是一個大原則：**只要有東西會在你讀-改-寫中間插進來，共享狀態就需要原子性保護**。這跟多執行緒要用 mutex、kernel 要用 spinlock 是同一個病、不同的藥（見 <code>[[75-kernel-synchronization]]</code>、<code>[[68-posix-threads-mutex]]</code>）。

**三種 timer 教你一件事：「時間」不是只有一種。** 牆上時鐘、我的 CPU 時間、我＋核心替我做的時間——量錯了鐘，你的 profiling 數字就會騙你（例如一個狂等 I/O 的程式，REAL 很大但 VIRTUAL 很小，代表瓶頸不在 CPU）。這是嵌入式/即時系統做效能分析時的基本分辨力。

::: en
**Signals make asynchronous events programmable.** In real systems, events don't wait to be polled — Ctrl-C, a child exiting, a timer firing, another process notifying you — all at unpredictable moments. Signals give a clean approach: *register the reaction in advance*, carry on, and jump to handle it when the event arrives. Grasp "timing uncontrollable, reaction pre-defined" and you have the skeleton shared by all async programming (async/await, event loops, callbacks). It also explains why async is so bug-prone: a handler *cuts into* the main program — the breeding ground of race conditions. The small detail `sig_atomic_t` encodes a big principle: *anything that can cut into your read-modify-write needs atomic protection for shared state* — the same disease as multithreading needing a mutex or the kernel needing a spinlock, a different cure (see <code>[[75-kernel-synchronization]]</code>, <code>[[68-posix-threads-mutex]]</code>). Finally, three timers teach that "time" isn't one thing: wall-clock, my CPU time, my-plus-kernel time — measure with the wrong clock and your profiling lies (an I/O-bound program has large REAL but tiny VIRTUAL, so the bottleneck isn't the CPU). That is basic discernment for performance analysis in embedded/real-time systems.
:::

::: src
出處 Source：NYCU 嵌入式作業系統 OCW（106・黃育綸）Lec22（Signal and Timer）為機制引據。「signal＝軟體中斷／非同步樣式」「時間不只一種」之統整與跨卡連結（race/atomicity → mutex/spinlock）為作者論述。Cited for mechanisms; the "signal = software interrupt / async pattern" and "time isn't one thing" syntheses, and the cross-card links (race/atomicity → mutex/spinlock), are the author's.
:::

## 練習題 · Practice

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz155" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：挑對的鐘</div>
<div id="qz155-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz155-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz155-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="一個任務依序：自己跑 10ms → 等 I/O 被 block 50ms → 自己跑 10ms。若用 <b>ITIMER_VIRTUAL</b> 計時，它會數到多少？";
  var OPT=["20ms","50ms","60ms","70ms"]; var ANS=0;
  var EXP="【正解】20ms。VIRTUAL 只算「你自己在 CPU 上跑」的時間＝10＋10＝20ms；等 I/O 被 block 的 50ms 不是你在跑，不算。（對照：ITIMER_REAL 會數到 70ms＝牆上時鐘全算。）";
  var qEl=document.getElementById("qz155-q"), oEl=document.getElementById("qz155-opts"), eEl=document.getElementById("qz155-exp");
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
<figcaption>↑ 點一個選項即時對錯＋解析。分得出 VIRTUAL（20）和 REAL（70），就代表你抓到「時間不只一種」。<span class="en">Click for instant feedback; telling VIRTUAL (20) from REAL (70) apart means you grasped that "time isn't one thing."</span></figcaption>
</figure>

## 一句話帶走 · One line to take away

**Signal 是作業系統的門鈴：你控制不了它何時響，但你能事先登記『響時我做什麼』——登記（sigaction）＋送（kill）＋處理（handler，因會插隊故共享變數要 sig_atomic_t）。Timer 是自動替你按門鈴，而三種鐘量的是三種不同的『時間』（真實／我的 CPU／我＋核心）。**

::: en
**A signal is the OS doorbell: you can't control when it rings, but you can register what to do when it does — register (sigaction) + send (kill) + handle (handler; since it cuts in, shared variables need sig_atomic_t). A timer rings the doorbell for you automatically, and its three clocks measure three different notions of "time" (real / my CPU / my-plus-kernel).**
:::
