---
id: "156"
slug: embedded-two-kinds-synchronization
tag: 嵌入式作業系統
title: "同步有兩種，別搞混：『安全存取共享資源』vs『等某個狀態發生』"
title_en: "Two Kinds of Synchronization, Don't Conflate Them: 'Safe Access to a Shared Resource' vs 'Wait Until a State Happens'"
title_short: 兩類同步
summary: 我的統整觀點：很多人把「同步」當成一個東西，其實它分兩類、問的問題不同。①資源同步（resource synchronization）：怕的是多個任務同時讀寫同一份資料造成資料落差，要問的是「我現在能不能安全存取？」——答案靠把讀-改-寫包成一個不可分割的臨界區（critical section），用 mutex 或關中斷來保護。②活動同步（activity synchronization）：怕的不是打架，而是「某個狀態到了沒」，要問的是「可以往下走了嗎？」——例如等一團人到齊才發車；沒到齊的先去等（block），到齊的那一刻才一起喚醒。兩類的共同機制是「臨界區＋等待」，但一個在保護資料、一個在協調時序。關中斷雖能護臨界區，卻會干擾優先序排程，要小心用。
summary_en: "My unifying view: people treat 'synchronization' as one thing, but it splits into two kinds asking different questions. (1) Resource synchronization: the fear is several tasks reading/writing the same data at once causing inconsistency; the question is 'can I access safely right now?' — answered by wrapping read-modify-write into an indivisible critical section, protected by a mutex or by disabling interrupts. (2) Activity synchronization: the fear isn't a clash but 'has a certain state been reached?'; the question is 'may I proceed?' — e.g., a bus departs only when the whole group has arrived; early arrivals block and wait, and all are woken the instant the state is reached. Both share the 'critical section + waiting' machinery, but one protects data while the other coordinates timing. Disabling interrupts guards a critical section but perturbs priority scheduling, so use it with care."
links: [154-embedded-scheduler-preemptive-priority, 155-embedded-signal-timer, 75-kernel-synchronization, 61-kernel-mutex]
---

## 是什麼 · What it is

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 680 320" width="100%" role="img" aria-label="同步兩類：左邊資源同步，IKARI 守臨界區門（一次一人）、5A10 等鎖、Manten 在臨界區內安全讀改寫；右邊活動同步，等狀態到齊才一起放行。">
<rect x="0" y="0" width="680" height="320" rx="16" fill="#0F1535"/>
<text x="340" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="17" font-weight="700">同步兩類：護資料 vs 等狀態</text>
<text x="340" y="52" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="12">synchronization splits in two: protect data vs wait for a state</text>
<!-- 左半：資源同步 -->
<rect x="20" y="66" width="315" height="150" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="177" y="88" text-anchor="middle" fill="#1E88E5" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">① 資源同步 resource</text>
<text x="177" y="108" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">「我能不能安全存取？」怕讀寫打架</text>
<rect x="120" y="120" width="114" height="34" rx="6" fill="#2A3357" stroke="#F5F7FC"/>
<text x="177" y="142" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">臨界區 一次一人</text>
<!-- 右半：活動同步 -->
<rect x="345" y="66" width="315" height="150" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="502" y="88" text-anchor="middle" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">② 活動同步 activity</text>
<text x="502" y="108" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">「可以往下走了嗎？」等狀態到齊</text>
<rect x="445" y="120" width="114" height="34" rx="6" fill="#2A3357" stroke="#F5F7FC"/>
<text x="502" y="142" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">到齊才一起放行</text>
<image href="../assets/acro-ikari.png" x="60" y="172" width="80" height="96"/>
<image href="../assets/acro-5a10.png" x="180" y="172" width="88" height="96"/>
<image href="../assets/acro-manten.png" x="430" y="172" width="92" height="96"/>
<g font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#C8D0E8">
<text x="100" y="284">IKARI 守門</text>
<text x="224" y="284">5A10 等鎖</text>
<text x="476" y="284">Manten 放行</text>
</g>
<text x="177" y="306" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">護資料不落差</text>
<text x="502" y="306" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">協調時序</text>
</svg>
<figcaption>↑ 同步分兩類：<strong>資源同步</strong>（左）怕「讀寫打架」，用 <strong>IKARI</strong> 守臨界區（一次一人）、<strong>5A10</strong> 搶不到鎖就去等；<strong>活動同步</strong>（右）怕「狀態還沒到」，由 <strong>Manten</strong> 在狀態到齊那刻一起放行等待的人。兩類共用「臨界區＋等待」機制，但目的不同——一個護資料、一個協調時序。<span class="en">Two kinds: resource sync (left) fears a read/write clash — IKARI guards the critical section (one at a time), 5A10 blocks if it can't get the lock; activity sync (right) fears "the state isn't ready yet" — Manten releases all waiters the instant the state is reached. Both share "critical section + waiting," but one protects data, the other coordinates timing.</span></figcaption>
</figure>

**兩類同步，問的問題不同**——

| | ① 資源同步 Resource | ② 活動同步 Activity |
|---|---|---|
| 怕什麼 | 多人同時讀寫 → 資料落差 | 某個狀態還沒到就往下走 |
| 要問 | 我現在能**安全存取**嗎？ | 我可以**往下走**了嗎？ |
| 典型 | 兩個任務同改一個計數器／緩衝區 | 等一團人到齊才發車、生產者等緩衝區有料 |
| 機制 | 臨界區＋互斥（mutex／關中斷） | 等待佇列＋喚醒（狀態到就 wake） |

> 我的統整：這個分類是解同步題的第一刀。拿到題先問「這是怕打架，還是怕順序？」——**怕打架**（同一份資料被並行讀寫）就是資源同步，往 mutex／臨界區想；**怕順序**（A 要等 B 完成某事）就是活動同步，往等待／喚醒想。搞混了就會拿錯工具：用 mutex 去解「等到齊」會卡死，用 flag 旋轉去解「護資料」會漏更新。

::: en
**Two kinds, different questions.** Resource sync: fear = concurrent read/write → data inconsistency; question = "can I access safely now?"; typical = two tasks updating one counter/buffer; mechanism = critical section + mutual exclusion (mutex / disabling interrupts). Activity sync: fear = proceeding before a state is ready; question = "may I proceed?"; typical = a bus departs only when the group has arrived, a producer waiting for a non-empty buffer; mechanism = wait queue + wakeup. My unifying point: this taxonomy is the first cut when solving a sync problem — ask "is this a clash or an ordering?" A clash (one datum read/written in parallel) is resource sync → think mutex/critical section; an ordering (A must wait for B to finish something) is activity sync → think wait/wake. Conflate them and you grab the wrong tool: a mutex to solve "wait for everyone" deadlocks; a spin flag to "protect data" loses updates.
:::

::: src
出處 Source：NYCU 嵌入式作業系統 OCW（106・黃育綸）Lec18「Synchronization」為概念引據（resource vs activity synchronization、critical section、mutex、interrupt locking 及其優先序注意事項）。「兩類同步＝解題第一刀」之框架與下方 worked example 為作者統整與教學設計，語意與講義一致。Cited for the concepts; the "two kinds = first cut" framing and the worked examples are the author's synthesis and pedagogy, faithful to the lecture.
:::

---

**① 資源同步：臨界區 ＋ 互斥（§ critical section / mutex）**——問題的根：`counter++` 看起來一步，其實是**讀→改→寫**三步。兩個任務同時做，就可能都讀到舊值、各加一次、各寫回，結果只加了一次（遺失更新）。把這三步包進**臨界區**（一次只准一個任務進去），問題就解了——這就是互斥（mutual exclusion，mutex 的字源）。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 300" width="100%" role="img" aria-label="資源同步：左邊無鎖，兩任務同時 counter++ 都讀到100各寫101，遺失更新；右邊有鎖，IKARI 守臨界區一次一人，T_A 讀改寫完101 T_B 才進得來寫102，正確。">
<rect x="0" y="0" width="700" height="300" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">資源同步：臨界區保護 counter++</text>
<!-- 無鎖 -->
<rect x="20" y="48" width="320" height="230" rx="10" fill="#2A1012" stroke="#E74238" stroke-width="2"/>
<text x="180" y="72" text-anchor="middle" fill="#E74238" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">無鎖 no lock → 遺失更新</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="11" fill="#C8D0E8">
<text x="36" y="100">T_A 讀 100</text><text x="200" y="100">T_B 讀 100（也讀到舊值）</text>
<text x="36" y="126">T_A 加→101</text><text x="200" y="126">T_B 加→101</text>
<text x="36" y="152">T_A 寫 101</text><text x="200" y="152">T_B 寫 101</text>
</g>
<rect x="36" y="168" width="268" height="40" rx="6" fill="#3A1518" stroke="#E74238"/>
<text x="170" y="192" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">兩次 ++ 只加到 101（應為 102）</text>
<text x="180" y="236" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">讀-改-寫交錯 → 一次更新被蓋掉</text>
<text x="180" y="258" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">race condition</text>
<!-- 有鎖 -->
<rect x="360" y="48" width="320" height="230" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="520" y="72" text-anchor="middle" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">有鎖 mutex → 正確</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="11" fill="#C8D0E8">
<text x="376" y="100">T_A 鎖門 → 讀100 加 寫101 → 開門</text>
<text x="376" y="126">T_B 此時搶鎖失敗 → 去等 (block)</text>
<text x="376" y="152">T_A 開門後，T_B 才進：讀101 寫102</text>
</g>
<rect x="376" y="168" width="288" height="40" rx="6" fill="#13341F" stroke="#34C759"/>
<text x="520" y="192" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">兩次 ++ 正確加到 102</text>
<image href="../assets/acro-ikari.png" x="372" y="214" width="46" height="56"/>
<text x="460" y="238" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">IKARI 守臨界區：一次只放一人進</text>
<text x="460" y="258" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">mutual exclusion</text>
</svg>
<figcaption>↑ <strong>資源同步（兩任務同做 counter++）</strong>：<strong>無鎖</strong>時 T_A、T_B 可能都讀到 100、各加成 101、各寫回，兩次 ++ 只到 101（應為 102）＝遺失更新。<strong>有鎖</strong>時 <strong>IKARI</strong> 守臨界區一次只放一人：T_A 鎖門做完讀-改-寫（→101）再開門，T_B 搶鎖失敗先去等（block），等 T_A 開門才進來讀 101 寫 102，結果正確。<span class="en">Resource sync (two tasks both do counter++). Without a lock, T_A and T_B may both read 100, both add to 101, both write back — two increments reach only 101 (should be 102), a lost update. With a mutex, IKARI lets one into the critical section at a time: T_A locks, does read-modify-write (→101), unlocks; T_B, failing to acquire, blocks, then enters after T_A unlocks, reading 101 and writing 102 — correct.</span></figcaption>
</figure>

<figure class="lesson-hero" style="margin:10px 0">
<div id="rce156" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：兩任務搶改 counter（有鎖 vs 無鎖）</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: step two tasks doing counter++ with / without a lock</div>
<div style="text-align:center;margin:8px 0"><span style="font-size:12px;color:#8892b0">記憶體裡的 counter</span><br><span id="rce156-mem" style="font-size:40px;font-weight:700;color:#F5F7FC">100</span></div>
<div id="rce156-read" style="font-size:13px;margin:8px 2px;min-height:40px;text-align:center"></div>
<div style="display:flex;gap:8px;flex-wrap:wrap">
<button type="button" id="rce156-mode" style="flex:1;min-width:150px;padding:8px;border:none;border-radius:8px;background:#E74238;color:#FFFFFF;font-weight:700;cursor:pointer">模式：無鎖 no lock</button>
<button type="button" id="rce156-next" style="padding:8px 14px;border:none;border-radius:8px;background:#1E88E5;color:#F5F7FC;font-weight:700;cursor:pointer">下一步 ▶</button>
<button type="button" id="rce156-reset" style="padding:8px 14px;border:none;border-radius:8px;background:#2A3357;color:#F5F7FC;font-weight:700;cursor:pointer">重設</button>
</div>
</div>
<script>
(function(){
  var NO=[{d:"初始：counter = 100",m:100},{d:"T_A 讀 counter（讀到 100）",m:100},{d:"T_B 也讀 counter（沒鎖 → 也讀到舊值 100）",m:100},{d:"T_A 在暫存器加 → 101（還沒寫回）",m:100},{d:"T_B 在暫存器加 → 101",m:100},{d:"T_A 寫回 101",m:101},{d:"T_B 寫回 101 → 蓋掉 T_A！兩次 ++ 只到 101（應為 102）＝遺失更新",m:101,bad:true}];
  var LK=[{d:"初始：counter = 100",m:100},{d:"T_A 鎖門（T_B 之後搶鎖會失敗 → 去等 block）",m:100},{d:"T_A 讀 100",m:100},{d:"T_A 加 → 101",m:100},{d:"T_A 寫回 101",m:101},{d:"T_A 開門（喚醒在等的 T_B）",m:101},{d:"T_B 鎖門、讀 101",m:101},{d:"T_B 加 → 102",m:101},{d:"T_B 寫回 102、開門 → 正確！",m:102,ok:true}];
  var lock=false, s=0;
  var mem=document.getElementById("rce156-mem");
  var read=document.getElementById("rce156-read");
  var bMode=document.getElementById("rce156-mode");
  function steps(){return lock?LK:NO;}
  function draw(){
    var a=steps(); var st=a[s];
    mem.textContent=st.m;
    mem.style.color=st.bad?"#E74238":(st.ok?"#34C759":"#F5F7FC");
    var tag=st.bad?'<b style="color:#E74238">【錯】</b> ':(st.ok?'<b style="color:#34C759">【對】</b> ':'');
    read.innerHTML='步 '+s+'／'+(a.length-1)+'　'+tag+st.d+(s<a.length-1?'':'　—— 按「重設」或切模式再比一次');
  }
  bMode.onclick=function(){lock=!lock; s=0; bMode.textContent=lock?"模式：有鎖 mutex":"模式：無鎖 no lock"; bMode.style.background=lock?"#34C759":"#E74238"; bMode.style.color=lock?"#0F1535":"#FFFFFF"; draw();};
  document.getElementById("rce156-next").onclick=function(){if(s<steps().length-1)s++; draw();};
  document.getElementById("rce156-reset").onclick=function(){s=0; draw();};
  draw();
})();
</script>
<figcaption>↑ <strong>動手玩的競態步進器</strong>：「無鎖」逐步點下去，會看到 T_A、T_B 讀到同一個舊值、各加各寫，最後 counter 只到 <strong>101</strong>（遺失更新）；切「有鎖」再跑一次，T_B 被擋著等，等 T_A 做完才進，counter 正確到 <strong>102</strong>。親手把兩條路各走一遍，就懂臨界區在保護什麼。<span class="en">Interactive race stepper: step through "no lock" and watch T_A and T_B read the same stale value, each add and write, so counter reaches only 101 (lost update); switch to "mutex" and T_B is held waiting until T_A finishes, so counter correctly reaches 102. Walk both paths and you feel what the critical section protects.</span></figcaption>
</figure>

> **關中斷也能護臨界區，但要小心（§ interrupt locking）**：在單處理器上，另一種保護臨界區的方法是「進臨界區前關掉中斷」——沒有中斷就沒有搶佔，沒人能插進來。但副作用是：**關中斷等於暫時凍結排程器**，連更高優先序的任務也上不來。所以關中斷只能用在**極短**的臨界區，且要警覺它跟優先序排程的衝突（這正是講義提醒「用 interrupt locking 要注意優先序」的原因）。

---

**② 活動同步：等狀態到齊才放行（§ activity synchronization）**——這裡不是怕打架，而是「**時序**」：某件事得等另一件事先完成。經典例子是**集合發車**——巴士要等一團人**全部到齊**才開；先到的人沒事做，先去等（block），**最後一個到的那一刻**，狀態達成，大家一起被喚醒、一起出發。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 280" width="100%" role="img" aria-label="活動同步：集合發車。三名乘客陸續到達並登記、先到的 block 等待，計數到 3 時狀態達成，Manten 一起喚醒全部、發車。">
<rect x="0" y="0" width="700" height="280" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">活動同步：到齊才發車（barrier）</text>
<!-- 三步 -->
<g stroke="#8892b0" stroke-width="2" fill="none"><path d="M212 120 L246 120" marker-end="url(#ab)"/><path d="M450 120 L484 120" marker-end="url(#ab)"/></g>
<defs><marker id="ab" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#8892b0"/></marker></defs>
<!-- 狀態1 -->
<rect x="30" y="60" width="180" height="120" rx="10" fill="#1A2140" stroke="#3A4680" stroke-width="1.5"/>
<text x="120" y="84" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">1 人到：登記＋等</text>
<text x="120" y="110" text-anchor="middle" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="22" font-weight="700">1 / 3</text>
<text x="120" y="140" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">沒到齊 → P1 去等 (block)</text>
<text x="120" y="162" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">waiting</text>
<!-- 狀態2 -->
<rect x="246" y="60" width="180" height="120" rx="10" fill="#1A2140" stroke="#3A4680" stroke-width="1.5"/>
<text x="336" y="84" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">2 人到：還是等</text>
<text x="336" y="110" text-anchor="middle" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="22" font-weight="700">2 / 3</text>
<text x="336" y="140" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">P1、P2 都在等佇列</text>
<text x="336" y="162" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">waiting</text>
<!-- 狀態3 -->
<rect x="484" y="60" width="190" height="120" rx="10" fill="#13341F" stroke="#34C759" stroke-width="2.5"/>
<text x="579" y="84" text-anchor="middle" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">3 人到：狀態達成！</text>
<text x="579" y="110" text-anchor="middle" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="22" font-weight="700">3 / 3</text>
<text x="579" y="140" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">一起喚醒 → 發車</text>
<text x="579" y="162" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="10">wake all · go</text>
<image href="../assets/acro-manten.png" x="300" y="196" width="60" height="72"/>
<text x="400" y="228" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">Manten：數到 3（狀態到齊）那刻，一起喚醒所有等待者</text>
<text x="400" y="250" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">沒到齊沒人空轉——先到的 block，不佔 CPU</text>
</svg>
<figcaption>↑ <strong>活動同步（集合發車，到齊＝3 人）</strong>：P1 先到，發現沒到齊 → 登記後去**等（block，不佔 CPU 空轉）**；P2 到，一樣等；P3 到的那一刻計數到 3、**狀態達成**，<strong>Manten</strong> 把等待佇列裡的人**一起喚醒**、發車。重點：先到的人**不是忙等**（不會一直問「到了沒」燒 CPU），而是 block 讓出 CPU，由到齊那刻的喚醒事件把他們叫回來。<span class="en">Activity sync (group departure, threshold = 3). P1 arrives, sees the group isn't complete, registers and blocks (no CPU spin); P2 arrives and also waits; the instant P3 arrives the count hits 3, the state is reached, and Manten wakes all waiters and departs. Key: early arrivals don't busy-wait (no "are we there yet?" burning CPU) — they block, yielding the CPU, and the wakeup event at completion brings them back.</span></figcaption>
</figure>

## 為什麼重要 · Why it matters

**「兩類同步」是一把分辨的刀，讓你不拿錯工具。** 同步 bug 往往源於沒先分清楚：這題到底是**怕並行讀寫**（資源），還是**怕順序顛倒**（活動）？分清楚了，工具就自明——資源同步找互斥（mutex／臨界區／短暫關中斷），活動同步找等待＋喚醒（條件變數／semaphore 的計數語意／barrier）。很多初學者用 mutex 硬解「等到齊」而卡死、或用旋轉 flag 護資料而漏更新，根因都是沒先做這一刀分類。

**它也連到前兩張卡的同一條線。** <code>[[155-embedded-signal-timer]]</code> 的 `sig_atomic_t` 是資源同步的最小案例（handler 插隊 → 保護共享變數）；<code>[[154-embedded-scheduler-preemptive-priority]]</code> 的搶佔正是臨界區會被打斷的原因（所以要互斥）。而「關中斷護臨界區會凍結排程器」這一點，直接把同步和排程綁在一起：**保護的範圍越大，犧牲的即時性越多**——這是即時系統設計永遠在權衡的那條線。

**更廣地看，這是並行系統的共同骨架。** 不管嵌入式 RTOS、多執行緒、還是分散式系統，並行協調都逃不出這兩類：保護共享狀態（互斥）與協調事件時序（同步點）。先認得這兩類，之後遇到任何並行機制（mutex、semaphore、condition variable、channel、barrier），你都能問對問題：它在護資料，還是在等狀態？

::: en
**"Two kinds" is a discerning cut that stops you grabbing the wrong tool.** Sync bugs often come from not first asking: is this a fear of *concurrent read/write* (resource) or of *wrong ordering* (activity)? Settle that and the tool is obvious — resource sync → mutual exclusion (mutex / critical section / brief interrupt-off); activity sync → wait + wake (condition variable / counting-semaphore semantics / barrier). Beginners who force a mutex to "wait for everyone" deadlock, or spin a flag to "protect data" and lose updates — both skip this cut. It also connects to the same line as the previous two cards: the `sig_atomic_t` of <code>[[155-embedded-signal-timer]]</code> is the smallest case of resource sync (a handler cutting in → protect a shared variable); the preemption in <code>[[154-embedded-scheduler-preemptive-priority]]</code> is exactly why a critical section can be interrupted (hence mutual exclusion). And "disabling interrupts to guard a critical section freezes the scheduler" ties sync to scheduling directly: the wider the protected region, the more real-time responsiveness you sacrifice — the eternal trade-off of real-time design. More broadly, this is the skeleton of all concurrency — embedded RTOS, multithreading, or distributed systems: concurrent coordination always reduces to these two, protecting shared state (mutual exclusion) and coordinating event timing (synchronization points). Recognize the two and you can ask the right question of any mechanism (mutex, semaphore, condition variable, channel, barrier): is it protecting data, or waiting for a state?
:::

::: src
出處 Source：NYCU 嵌入式作業系統 OCW（106・黃育綸）Lec18（Synchronization）為概念引據。resource／activity 兩分、critical section、mutex、interrupt locking 之優先序注意事項出自講義；「兩類＝解題第一刀」「保護範圍 vs 即時性的權衡」與跨卡連結為作者論述。Cited for the concepts; the "two kinds = first cut" and "protection-width vs responsiveness trade-off" framings and the cross-card links are the author's.
:::

## 練習題 · Practice

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz156" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：這是哪一類？會出什麼錯？</div>
<div id="qz156-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz156-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz156-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="初始 counter=5。兩個任務各做一次 counter++，<b>沒有鎖</b>。最壞情況下，最終 counter 可能是多少？";
  var OPT=["一定是 7","6","5","8"]; var ANS=1;
  var EXP="【正解】6。這是<b>資源同步</b>問題（怕讀寫打架）。無鎖最壞情況：兩任務都讀到舊值 5、各加成 6、各寫回 6 → 一次更新被蓋掉（遺失更新）→ 最終只有 6（本該 7）。要保證得到 7，就得把 counter++ 包進臨界區、用 mutex 互斥。";
  var qEl=document.getElementById("qz156-q"), oEl=document.getElementById("qz156-opts"), eEl=document.getElementById("qz156-exp");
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
<figcaption>↑ 點一個選項即時對錯＋解析。答得出「最壞是 6、因為遺失更新」，就代表你認得資源同步的病根。<span class="en">Click for instant feedback; answering "worst case 6, due to a lost update" means you recognize the root cause in resource synchronization.</span></figcaption>
</figure>

## 一句話帶走 · One line to take away

**同步不是一個東西，是兩類：『安全存取共享資源』（怕讀寫打架 → 臨界區＋互斥）和『等某個狀態發生』（怕順序顛倒 → 等待＋喚醒）。拿到同步題先問這一刀：是怕打架，還是怕順序？分清楚，工具就自明——拿錯工具正是同步 bug 的常見根因。**

::: en
**Synchronization isn't one thing but two: 'safe access to a shared resource' (fear a read/write clash → critical section + mutual exclusion) and 'wait until a state happens' (fear wrong ordering → wait + wake). Make this cut first on any sync problem: a clash, or an ordering? Settle it and the tool is self-evident — grabbing the wrong tool is the common root of sync bugs.**
:::
