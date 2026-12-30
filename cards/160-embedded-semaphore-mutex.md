---
id: "160"
slug: embedded-semaphore-mutex
tag: 嵌入式作業系統
title: "號誌（semaphore）：同步的最小積木——一個值、兩個動作，設 1 是『鎖』、設 0 是『信號』"
title_en: "The Semaphore: The Atom of Synchronization — One Value, Two Operations; Init to 1 for a Lock, 0 for a Signal"
title_short: 號誌與 Mutex
summary: 我的統整觀點：號誌是前面幾張卡一直在用、卻沒被正式定義的那塊同步積木。它極簡——一個整數 value、兩個動作（acquire 取得＝鎖、release 釋放＝開鎖），外加一張 Task Waiting List（搶不到的人在這排隊）。神奇的是：只憑『初始值設多少』這一個選擇，它就長出兩種完全相反的用途——①初始值設 1：當『鎖』用，保護共享資源一次只有一個人進（＝卡156 的資源同步、互斥）；②初始值設 0：當『信號』用，我先讓自己卡住等，直到別人 release 通知我（＝卡156 的活動同步）。同一個機制，一邊是鎖、一邊是信號。counting 版把 1 放大成 N，保護『N 份一模一樣的資源』（如 N 台相同印表機；資源不等價就不能用）。mutex 是『加了擁有權』的 binary semaphore，擁有權再帶出三件事：遞迴鎖、刪除安全、以及避免『優先序反轉』的協定（優先序繼承／天花板）——優先序反轉正是即時系統的經典陷阱，接回卡154 的優先序搶佔。
summary_en: "My unifying view: the semaphore is the synchronization atom the earlier cards kept using but never formally defined. It is minimal — one integer value, two operations (acquire = lock, release = unlock), plus a Task Waiting List (those who can't get it queue here). The magic: a single choice — what you set the initial value to — grows two opposite uses. (1) Init to 1: use it as a *lock*, protecting a shared resource so only one enters at a time (= card 156's resource sync / mutual exclusion). (2) Init to 0: use it as a *signal*, blocking yourself to wait until someone else releases to notify you (= card 156's activity sync). One mechanism, a lock on one side and a signal on the other. The counting version scales 1 up to N, protecting 'N identical resources' (e.g. N equivalent printers; don't use it when resources aren't equivalent). A mutex is a binary semaphore 'with ownership,' and ownership brings three more things: recursive locking, deletion safety, and protocols to avoid *priority inversion* (priority inheritance / ceiling) — priority inversion being the classic real-time trap, tying back to card 154's priority preemption."
links: [156-embedded-two-kinds-synchronization, 154-embedded-scheduler-preemptive-priority, 158-embedded-message-queue, 157-embedded-os-concept-map]
---

## 是什麼 · What it is

**號誌是同步的最小積木——極簡到只有一個值、兩個動作。** <code>[[156-embedded-two-kinds-synchronization]]</code> 的 mutex、<code>[[158-embedded-message-queue]]</code> 的 binary semaphore ACK、<code>[[159-embedded-pipe-shared-memory]]</code> 開共享記憶體要搭的那個 semaphore——講的都是它。這張卡把它正式講清楚。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 680 320" width="100%" role="img" aria-label="號誌三劍客：IKARI 守號誌的 value 與 Task Waiting List、5A10 做 acquire(取得/鎖)、Manten 做 release(釋放/信號)。中央強調:初始值設1=當鎖、設0=當信號。">
<rect x="0" y="0" width="680" height="320" rx="16" fill="#0F1535"/>
<text x="340" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="17" font-weight="700">號誌＝一個值＋兩個動作，初始值決定它是鎖還是信號</text>
<text x="340" y="52" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="12">a value + acquire/release; the initial value decides: lock or signal</text>
<g font-family="Helvetica,Arial,sans-serif">
<g>
<rect x="16" y="72" width="196" height="62" rx="12" fill="#F5F7FC"/>
<polygon points="96,134 120,134 102,152" fill="#F5F7FC"/>
<text x="114" y="98" text-anchor="middle" fill="#182046" font-size="13" font-weight="700">value＋誰在排隊等</text>
<text x="114" y="120" text-anchor="middle" fill="#E74238" font-size="12" font-weight="700">守 Control Block·Waiting List</text>
</g>
<g>
<rect x="244" y="72" width="192" height="62" rx="12" fill="#F5F7FC"/>
<polygon points="324,134 348,134 330,152" fill="#F5F7FC"/>
<text x="340" y="98" text-anchor="middle" fill="#182046" font-size="13" font-weight="700">acquire：值&gt;0 就拿、否則去等</text>
<text x="340" y="120" text-anchor="middle" fill="#34C759" font-size="12" font-weight="700">取得＝鎖 lock</text>
</g>
<g>
<rect x="468" y="72" width="196" height="62" rx="12" fill="#F5F7FC"/>
<polygon points="548,134 572,134 554,152" fill="#F5F7FC"/>
<text x="566" y="98" text-anchor="middle" fill="#182046" font-size="13" font-weight="700">release：值+1、喚醒一個等待者</text>
<text x="566" y="120" text-anchor="middle" fill="#1E88E5" font-size="12" font-weight="700">釋放＝開鎖／發信號</text>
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
<figcaption>↑ 萌蝦三劍客<strong>扮演</strong>號誌的三件事：<strong>IKARI</strong> 守號誌的 <strong>value</strong> 與 <strong>Task Waiting List</strong>（搶不到的人在這排隊）；<strong>5A10</strong> 做 <strong>acquire</strong>（值大於 0 就拿走、值減 1；否則去 waiting list 等）；<strong>Manten</strong> 做 <strong>release</strong>（值加 1，若有人在等就喚醒一個）。號誌是 kernel 物件，跟 Task 一樣有 Control Block（ID、名稱、value、Task Waiting List）。<span class="en">The trio role-play the three parts of a semaphore: IKARI keeps the value and Task Waiting List (those who can't get it queue here); 5A10 does acquire (if value &gt; 0, take it and decrement; else wait in the list); Manten does release (increment, and wake one waiter if any). A semaphore is a kernel object with a Control Block (ID, name, value, Task Waiting List), just like a task.</span></figcaption>
</figure>

**同一個號誌，初始值決定它是『鎖』還是『信號』**——這是號誌最漂亮、也最常被搞混的地方：

| 初始值 | 當什麼用 | 怎麼運作 | 是哪類同步（回 <code>[[156-embedded-two-kinds-synchronization]]</code>） |
|---|---|---|---|
| **1** | **鎖 lock** | 進臨界區前 acquire（1→0），用完 release（0→1）；第二人 acquire 不到就等 | **資源同步**（互斥，一次一人） |
| **0** | **信號 signal** | 我先 acquire 一個值是 0 的號誌 → 立刻被卡住等；別人 release（0→1）通知我 → 我才往下走 | **活動同步**（等某件事發生） |

> 我的統整：**號誌的『初始值』就是它的設計。** 設 1，第一個 acquire 的人拿得到、是來『鎖門』的 → 保護資源；設 0，第一個 acquire 的人拿不到、是來『等信號』的 → 協調時序。同一套 acquire/release，方向一轉，用途完全相反。看懂這一點，你就不會再把「semaphore 到底在鎖什麼還是在等什麼」搞混——答案全寫在初始值裡。

::: en
**The initial value *is* the design.** Set it to 1 and the first acquirer succeeds — it came to *lock a door* → protect a resource. Set it to 0 and the first acquirer fails — it came to *wait for a signal* → coordinate timing. Same acquire/release, reversed direction, opposite purpose. Grasp this and you'll never again confuse "is this semaphore locking something or waiting for something" — the answer is written in the initial value: init 1 = mutual exclusion (resource sync); init 0 = synchronization (activity sync).
:::

::: src
出處 Source：NYCU 嵌入式作業系統 OCW（106 學年度・黃育綸）Lec13「Communication & Synchronization、IPC」為機制與術語之引據（semaphore＝kernel object with value + Task Waiting List、acquire/release、binary 初始 1=mutual exclusion／初始 0=synchronization 的雙 FSM、counting semaphore 保護 N 份 equivalent resource、mutex＝binary+ownership+recursive+task-deletion-safety+priority-inversion protocol、priority inheritance vs ceiling、哲學家晚餐、wait&signal / multiple-wait&signal(flush) 等 pattern）。「初始值即設計（1=鎖、0=信號）」「號誌＝同步最小積木、接起 156/158/159」之統整軸為作者原創教學設計，語意與講義一致。Cited for the mechanisms/terms; the "initial value is the design (1 = lock, 0 = signal)" and "semaphore = the atom beneath 156/158/159" framings are the author's synthesis, faithful to the lecture.
:::

---

**動手玩：一個號誌，切換『鎖 / 信號 / 計數』三種用法**——

<figure class="lesson-hero" style="margin:10px 0">
<div id="sem160" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：號誌的 value 與 Task Waiting List</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: acquire / release and watch the value and who blocks — switch lock / signal / counting</div>
<div style="text-align:center;margin:6px 0"><span style="font-size:12px;color:#8892b0">號誌 value</span>　<span id="sem160-val" style="font-size:34px;font-weight:700;color:#F5F7FC">1</span>　<span style="font-size:12px;color:#8892b0">· 等待中</span> <span id="sem160-wait" style="font-size:22px;font-weight:700;color:#F2C14E">0</span> <span style="font-size:12px;color:#8892b0">人</span></div>
<div id="sem160-read" style="font-size:13px;margin:8px 2px;min-height:44px;line-height:1.6;background:#1A2140;border-radius:8px;padding:9px"></div>
<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">
<button type="button" id="sem160-lock" style="flex:1;min-width:92px;padding:7px;border:none;border-radius:8px;background:#34C759;color:#0F1535;font-weight:700;cursor:pointer">鎖 init=1</button>
<button type="button" id="sem160-sig" style="flex:1;min-width:92px;padding:7px;border:none;border-radius:8px;background:#2A3357;color:#F5F7FC;font-weight:700;cursor:pointer">信號 init=0</button>
<button type="button" id="sem160-cnt" style="flex:1;min-width:92px;padding:7px;border:none;border-radius:8px;background:#2A3357;color:#F5F7FC;font-weight:700;cursor:pointer">計數 init=3</button>
</div>
<div style="display:flex;gap:8px;flex-wrap:wrap">
<button type="button" id="sem160-acq" style="flex:1;min-width:120px;padding:9px;border:none;border-radius:8px;background:#1E88E5;color:#F5F7FC;font-weight:700;cursor:pointer">Task acquire ▶</button>
<button type="button" id="sem160-rel" style="flex:1;min-width:120px;padding:9px;border:none;border-radius:8px;background:#F2C14E;color:#0F1535;font-weight:700;cursor:pointer">Task release ◀</button>
<button type="button" id="sem160-reset" style="padding:9px 12px;border:none;border-radius:8px;background:#2A3357;color:#F5F7FC;font-weight:700;cursor:pointer">重設</button>
</div>
</div>
<script>
(function(){
  var INIT={lock:1,sig:0,cnt:3}; var ROLE={lock:"初始 1 → 當『鎖』：第一個 acquire 拿得到（護資源，互斥）",sig:"初始 0 → 當『信號』：第一個 acquire 就卡住等，要別人 release 才放行（同步）",cnt:"初始 3 → 當『計數』：保護 3 份一模一樣的資源，第 4 個 acquire 才會等"};
  var mode="lock", val=INIT.lock, wait=0, tid=0;
  var elV=document.getElementById("sem160-val"), elW=document.getElementById("sem160-wait"), read=document.getElementById("sem160-read");
  var btns={lock:document.getElementById("sem160-lock"),sig:document.getElementById("sem160-sig"),cnt:document.getElementById("sem160-cnt")};
  function render(msg){
    elV.textContent=val; elV.style.color=val>0?"#34C759":"#E74238";
    elW.textContent=wait; elW.style.color=wait>0?"#E74238":"#F2C14E";
    read.innerHTML='<b style="color:#8892b0">'+ROLE[mode]+'</b><br>'+(msg||'按 acquire 取得、release 釋放。切上面三顆看初始值如何改變它的角色。');
    for(var k in btns){var s=(k===mode); btns[k].style.background=s?"#34C759":"#2A3357"; btns[k].style.color=s?"#0F1535":"#F5F7FC";}
  }
  function setMode(m){mode=m; val=INIT[m]; wait=0; tid=0; render();}
  document.getElementById("sem160-acq").onclick=function(){
    tid++; var t="T"+tid;
    if(val>0){val--; render(t+' acquire 成功（value→'+val+'）'+(mode==="lock"||mode==="cnt"?' → 進入臨界區':' → 繼續往下跑'));}
    else{wait++; render('<b style="color:#E74238">'+t+' acquire 失敗</b>：value=0 → 被 block 進 Task Waiting List（目前 '+wait+' 人在等，要有人 release 才被喚醒）');}
  };
  document.getElementById("sem160-rel").onclick=function(){
    if(wait>0){wait--; render('release → <b style="color:#34C759">喚醒一個等待者</b>（仍 '+wait+' 人在等；value 維持 '+val+'，因為名額直接交棒給被喚醒的人）');}
    else{val++; render('release（value→'+val+'）'+(mode==="sig"&&val===1?' ← 這一下就是『發信號』：等信號的人被放行':''));}
  };
  document.getElementById("sem160-reset").onclick=function(){setMode(mode);};
  btns.lock.onclick=function(){setMode("lock");};
  btns.sig.onclick=function(){setMode("sig");};
  btns.cnt.onclick=function(){setMode("cnt");};
  render();
})();
</script>
<figcaption>↑ <strong>動手玩的號誌</strong>：切「鎖 init=1」連按 acquire——第一個拿到、第二個就被 block 進 Task Waiting List（互斥）；切「信號 init=0」按 acquire——第一個就卡住等，要按 release 才放行（同步）；切「計數 init=3」——前 3 個 acquire 都拿得到、第 4 個才等。同一套 acquire/release，<strong>初始值不同、角色完全不同</strong>。<span class="en">Interactive semaphore: in "lock init=1," repeated acquire — the first gets it, the second blocks onto the Task Waiting List (mutual exclusion); in "signal init=0," the first acquire blocks, needing release to proceed (synchronization); in "counting init=3," the first three acquire, the fourth waits. Same acquire/release, the initial value entirely changes the role.</span></figcaption>
</figure>

**counting 號誌：把 1 放大成 N，但只護『等價』資源**——binary 是 N=1。當你有 **N 份一模一樣**的資源（例如 N 台相同印表機），就用 counting：初始值 N，每 acquire 一台減 1，到 0 第 N+1 個人才等。**關鍵限制**：這 N 份必須**等價（equivalent）**——若其中一台是彩雷、其他是黑白，使用者會指定要哪一台，就不能用 counting（它分不出「哪一台」，只數「還剩幾台」）。

---

**mutex＝『加了擁有權』的 binary semaphore，擁有權再帶出三件事（§ mutex）**——mutex 本質是 binary semaphore，但多了 **ownership（擁有權）**：只有鎖它的那隻 task 能解鎖（一般 binary semaphore 誰都能 release）。擁有權一來，就帶出三個 binary semaphore 沒有的特性：

| mutex 特性 | 解決什麼 |
|---|---|
| **① 擁有權 ownership** | 只有鎖的人能開；一般 semaphore 可被別的 task 誤 release |
| **② 遞迴鎖 recursive locking** | 同一隻 task 巢狀呼叫、重複鎖同一資源不會自鎖死（用 lock counter 記次數，要解一樣多次） |
| **③ 刪除安全 task deletion safety** | 持鎖的 task 被刪除時，自動釋放它held 的資源，避免號誌「遺失」 |
| **④ 優先序反轉協定** | 避免下面那個即時系統的經典陷阱 |

**優先序反轉（priority inversion）：高優先任務被低優先任務卡住（§ 接回 <code>[[154-embedded-scheduler-preemptive-priority]]</code>）**——情境：低優先 L 先鎖了資源 R；高優先 H 來了、要 R 卻鎖不到 → H 去等；這時中優先 M 進來，沒人擋它 → M 一路跑完。結果完成順序變成 **M → H → L**，高優先的 H 反而被 M 卡在後面——這就叫優先序「反轉」。在工具機/公控這種硬即時場景，H 可能是「偵測到異常要緊急停機」，被卡住就可能釀成公安事故。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 340" width="100%" role="img" aria-label="優先序反轉時間軸。上:無協定—低優先L鎖R、高優先H要R被擋去等、中優先M插進來跑完、L才釋放R、H才跑、完成序MHL(反轉)。下:優先序繼承—H被擋時把L臨時升到H優先序,L快速跑完釋放R,H接手,完成序HML(正確)。">
<rect x="0" y="0" width="720" height="340" rx="16" fill="#0F1535"/>
<text x="360" y="26" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">優先序反轉 與 優先序繼承</text>
<!-- 無協定 -->
<text x="60" y="58" fill="#E74238" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">無協定</text>
<text x="60" y="73" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="9">no protocol</text>
<g stroke="#0A0A0F" stroke-width="1">
<rect x="110" y="46" width="90" height="26" fill="#1E88E5"/>
<rect x="320" y="46" width="150" height="26" fill="#F2C14E"/>
<rect x="470" y="46" width="70" height="26" fill="#1E88E5"/>
<rect x="540" y="46" width="110" height="26" fill="#E74238"/>
</g>
<g fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700" text-anchor="middle">
<text x="155" y="64">L 鎖 R</text><text x="395" y="64" fill="#182046">M 跑完</text><text x="505" y="64">L 放 R</text><text x="595" y="64">H 跑</text>
</g>
<path d="M205 40 L205 30" stroke="#E74238" stroke-width="2"/>
<text x="250" y="36" text-anchor="middle" fill="#E74238" font-family="Helvetica,Arial,sans-serif" font-size="10" font-weight="700">H 來要 R → 鎖不到 → 等（被 M 插隊）</text>
<text x="360" y="92" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">完成序：M → H → L（優先序反轉！H 被 M 卡在後面）</text>
<line x1="40" y1="108" x2="680" y2="108" stroke="#2A3357" stroke-width="1"/>
<!-- 繼承 -->
<text x="60" y="140" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">優先序繼承</text>
<text x="60" y="155" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="9">inheritance</text>
<g stroke="#0A0A0F" stroke-width="1">
<rect x="110" y="128" width="90" height="26" fill="#1E88E5"/>
<rect x="200" y="128" width="90" height="26" fill="#9C6ADE"/>
<rect x="290" y="128" width="150" height="26" fill="#E74238"/>
<rect x="440" y="128" width="150" height="26" fill="#F2C14E"/>
</g>
<g fill="#FFFFFF" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700" text-anchor="middle">
<text x="155" y="146">L 鎖 R</text><text x="245" y="146">L↑升</text><text x="365" y="146">H 跑</text><text x="515" y="146" fill="#182046">M 跑</text>
</g>
<path d="M200 122 L200 112" stroke="#E74238" stroke-width="2"/>
<text x="250" y="118" text-anchor="middle" fill="#9C6ADE" font-family="Helvetica,Arial,sans-serif" font-size="10" font-weight="700">H 被擋 → 把 L 臨時升到 H 的優先序 → L 快跑完放 R</text>
<text x="360" y="174" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">完成序：H → M → L（正確！M 擋不住被升級的 L）</text>
<!-- 兩協定說明 -->
<rect x="40" y="194" width="640" height="130" rx="10" fill="#1A2140" stroke="#3A4680" stroke-width="1.5"/>
<text x="56" y="218" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">兩種避免反轉的協定（擇一）</text>
<text x="56" y="244" fill="#9C6ADE" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">① 優先序繼承 priority inheritance</text>
<text x="76" y="264" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">H 被 L 擋住時，把 L 臨時『升』到 H 的優先序 → L 不會被 M 插隊、能快點放 R</text>
<text x="56" y="290" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">② 優先序天花板 priority ceiling</text>
<text x="76" y="310" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">一鎖資源就直接把持鎖者升到預設的『天花板』優先序 → 同樣讓它先做完再放 R</text>
</svg>
<figcaption>↑ <strong>優先序反轉與其解法</strong>。<strong>上（無協定）</strong>：L 鎖 R → H 要 R 被擋去等 → M 趁虛插隊跑完 → L 才放 R → H 才跑；完成序 <strong>M→H→L</strong>，高優先 H 竟被中優先 M 卡在後面＝反轉。<strong>下（優先序繼承）</strong>：H 一被 L 擋住，就把 L 臨時升到 H 的優先序，M 擋不住被升級的 L，L 快跑完放 R，H 接手 → 完成序回到 <strong>H→M→L</strong>。另一招<strong>優先序天花板</strong>：一鎖資源就把持鎖者升到預設天花板。<strong>一般 semaphore 不處理這個，只有 mutex 的協定會。</strong><span class="en">Priority inversion and its fix. Top (no protocol): L locks R → H needs R and blocks → M cuts in and finishes → L finally releases R → H runs; order M→H→L, the high-priority H stuck behind medium M = inversion. Bottom (priority inheritance): the moment H is blocked by L, L is temporarily raised to H's priority, so M can't cut in, L finishes fast and releases R, H resumes → order back to H→M→L. The alternative, priority ceiling, raises the lock holder to a preset ceiling on acquisition. A plain semaphore doesn't handle this; only a mutex's protocol does.</span></figcaption>
</figure>

## 為什麼重要 · Why it matters

**號誌是『兩類同步』底下那顆共用的原子。** <code>[[156-embedded-two-kinds-synchronization]]</code> 把同步分成資源同步與活動同步；這張卡告訴你：**兩者其實是同一個號誌、設不同初始值**——設 1 是互斥（資源同步），設 0 是信號（活動同步）。<code>[[158-embedded-message-queue]]</code> 的 interlock 用 binary semaphore 回 ACK、<code>[[159-embedded-pipe-shared-memory]]</code> 的共享記憶體要搭 semaphore 保護，也都是這顆原子的應用。把號誌學透，上面那些機制就不是各自獨立的 API，而是同一塊積木的不同拼法。

**priority inversion 把同步和排程縫在一起，是即時系統最經典的陷阱。** 你以為「把任務優先序排對」就沒事了（<code>[[154-embedded-scheduler-preemptive-priority]]</code>），但只要牽涉共享資源的鎖，低優先任務就可能把高優先任務卡住，再被中優先任務插隊——優先序實際上被反轉。這不是理論：火星探路者號（Mars Pathfinder）就因優先序反轉反覆重開機，靠開啟 priority inheritance 才修好。所以「選對 mutex（有協定）而非裸 semaphore」在硬即時場景是攸關安全的決定。

**『初始值即設計』是一個可遷移的思考習慣。** 一個極簡機制（值＋兩動作），靠一個參數（初始值）就展開出相反的兩種語意——這種「少量狀態、靠初始條件決定行為」的設計，在很多系統裡反覆出現。先在號誌這個最乾淨的例子看懂它，之後遇到類似設計你會更快抓到重點：先問「它的初始狀態是什麼？」

::: en
**The semaphore is the shared atom beneath the two kinds of synchronization.** Card 156 splits sync into resource and activity; this card shows they are *the same semaphore with different initial values* — set 1 for mutual exclusion (resource sync), set 0 for a signal (activity sync). Card 158's interlock ACK via a binary semaphore and card 159's shared memory guarded by a semaphore are applications of the same atom. Learn the semaphore thoroughly and those mechanisms stop being separate APIs and become different assemblies of one brick. Priority inversion stitches synchronization to scheduling and is the classic real-time trap: you think "assign priorities correctly" suffices (card 154), but once a shared-resource lock is involved, a low-priority task can block a high-priority one and then be cut in on by a medium task — priorities effectively inverted. This is not theoretical: the Mars Pathfinder repeatedly reset due to priority inversion and was fixed by enabling priority inheritance. So "choose a mutex with a protocol, not a bare semaphore" is a safety-critical decision in hard-real-time settings. Finally, "the initial value is the design" is a transferable habit: one minimal mechanism (a value + two operations) unfolds into opposite semantics via a single parameter — a "little state, behavior set by initial condition" design recurring across systems. See it on the cleanest example, and next time ask first: what is its initial state?
:::

::: src
出處 Source：NYCU 嵌入式作業系統 OCW（106・黃育綸）Lec13（Communication & Synchronization、IPC）為機制引據（semaphore/mutex、binary 雙 FSM、counting equivalent-resource、mutex 四特性、priority inversion 與 inheritance/ceiling 協定、工具機安全舉例）。火星探路者號案例為業界公認之 priority inversion 經典事件（作者補充之佐證，非講義內容）。「初始值即設計」「號誌＝同步最小積木、縫起 154/156/158/159」之統整為作者原創論述。Cited for the mechanisms; the Mars Pathfinder case is a widely-known industry example added by the author (not from the lecture); the "initial value is the design" and "semaphore as the atom" syntheses are the author's.
:::

## 練習題 · Practice

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz160" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：優先序反轉</div>
<div id="qz160-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz160-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz160-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="低優先 L 先鎖住資源 R；高優先 H 來了要 R、鎖不到而等待；中優先 M 不需要 R。<b>用一般 semaphore（無任何協定）</b>，三者的完成順序最可能是？";
  var OPT=["H → M → L（照優先序）","M → H → L（優先序反轉）","L → M → H","三者同時完成"]; var ANS=1;
  var EXP="【正解】B：M → H → L。L 鎖著 R，H 要 R 被擋去等；此時不需要 R 的 M 沒人擋，一路跑完；L 之後才釋放 R，H 才接手。於是完成序是 M→H→L——高優先 H 竟排在中優先 M 後面＝優先序反轉。修法：改用有『優先序繼承／天花板』協定的 <b>mutex</b>，把持鎖的 L 臨時升級、讓它快點放 R，完成序才會回到 H→M→L。一般 semaphore 不處理這個。";
  var qEl=document.getElementById("qz160-q"), oEl=document.getElementById("qz160-opts"), eEl=document.getElementById("qz160-exp");
  qEl.innerHTML=Q; var done=false;
  OPT.forEach(function(txt,idx){
    var b=document.createElement("button");
    b.type="button"; b.textContent=String.fromCharCode(65+idx)+". "+txt;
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
<figcaption>↑ 點一個選項即時對錯＋解析。答得出「M→H→L、這是優先序反轉、要用有協定的 mutex」，就代表你把同步和排程接起來了。<span class="en">Click for instant feedback; answering "M→H→L, this is priority inversion, use a mutex with a protocol" means you've connected synchronization to scheduling.</span></figcaption>
</figure>

## 一句話帶走 · One line to take away

**號誌是同步的最小積木：一個值、acquire/release 兩個動作，初始值設 1 就是『鎖』（互斥／資源同步）、設 0 就是『信號』（同步／活動同步）——同一個機制，初始值決定一切。counting 把 1 放大成 N（護 N 份等價資源）；mutex＝加了擁有權的 binary，才有遞迴鎖、刪除安全、以及避免『優先序反轉』的協定（繼承／天花板）——那是即時系統攸關安全的經典陷阱。**

::: en
**A semaphore is the atom of synchronization: one value, two operations (acquire/release); init to 1 and it's a *lock* (mutual exclusion / resource sync), init to 0 and it's a *signal* (synchronization / activity sync) — same mechanism, the initial value decides everything. Counting scales 1 to N (for N equivalent resources); a mutex is a binary with ownership, which is what gives it recursive locking, deletion safety, and protocols to avoid *priority inversion* (inheritance / ceiling) — the safety-critical classic trap of real-time systems.**
:::
