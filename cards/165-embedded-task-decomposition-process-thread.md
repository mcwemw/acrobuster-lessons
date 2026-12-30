---
id: "165"
slug: embedded-task-decomposition-process-thread
tag: 嵌入式作業系統
title: "把一支程式拆成多支 task：怎麼拆、何時拆，與 process（隔離）vs thread（共享）的取捨"
title_en: "Splitting One Program into Many Tasks: How, When, and the process (isolation) vs thread (sharing) Trade-off"
title_short: 拆 task
summary: 我的統整觀點：學會 task／多工後，真正的功夫不是「會不會呼叫 API」，而是「怎麼把一支程式拆成多支 task」這個設計思考。① 何時值得拆？看三個特性：有段 code 會等很久、有段 code 很吃 CPU、有無法預期的非同步事件要即時回應（async event＝不知道下一刻會發生什麼，vs sync event＝每 N 秒固定來）。② 怎麼拆才對？按「相依／可重排／可交錯／可重疊」去拆——例如 Routine1、Routine2 若可交叉執行就各切一支 task，但 Final 若必須等 1、2 都做完才能動，它就得「等」這兩支；**最常見的壞拆法是按 Input／Output／LCD 習慣性亂切，那沒意義**，要分析真實的相依與重疊。③ 拆出來後選 process 還是 thread？這等於選「隔離 vs 共享」：process 各有獨立 address space（大學路 vs 光復路——同一個位址值卻在不同位址空間，一支死掉另一支還活著＝強隔離），thread 共用同一 address space（改 A=5 會影響同 process 內其他 thread＝易干擾，但 context 較小、較省）。另補：child 做完、結果還沒被 parent 用 wait／waitpid 收割的那段＝zombie；parent 先死、child 被 init(PID 1) 收養＝orphan。commit 待推。
summary_en: "My unifying view: after learning tasks/multitasking, the real skill isn't 'can you call the API' but the design thinking of 'how to split one program into many tasks.' (1) When is it worth splitting? Three traits: a segment that waits a long time, a segment that is CPU-heavy, and unpredictable async events needing immediate response (async = you don't know what happens next, vs sync = arrives every N seconds). (2) How to split right? By dependency / reorderability / interleaving / overlap — e.g. if Routine1 and Routine2 can interleave, make each its own task, but if Final must wait for both 1 and 2, it must wait on them; the most common bad split is habitually cutting by Input/Output/LCD, which is meaningless — analyze real dependency and overlap. (3) process or thread? That equals isolation vs sharing: processes each have a separate address space (University Rd vs Guangfu Rd — the same address value but in different address spaces, one dies and the other lives = strong isolation); threads share one address space (setting A=5 affects other threads in the same process = easy interference, but smaller/cheaper context). Also: the span where a child has finished but its result hasn't been reaped by the parent via wait/waitpid = zombie; a parent dying first so the child is adopted by init (PID 1) = orphan."
links: [166-embedded-task-api-toolbox, 156-embedded-two-kinds-synchronization, 154-embedded-scheduler-preemptive-priority, 164-embedded-communication-wait]
---

## 是什麼 · What it is

**學會「多工」之後，真正的功夫是設計思考：怎麼把一支程式拆成多支 task。** 課堂反覆強調的一句話：不要爬著說「老師，我用傳統循序寫法做完就好」——那你沒學到東西。要練的是「同一件事，用 task 的方式我可以怎麼設計」，因為擴充性會差很多（有組同學比賽時圖省事用傳統寫法，進複賽要加功能時只能整個重寫）。

**① 何時值得拆成 task？看三個特性**——不是每種應用都適合多工：

| 特性 | 問自己 |
|---|---|
| 有段 code 會**等很久** | 它乾等的時候，CPU 能不能去做別的？（接回 <code>[[164-embedded-communication-wait]]</code>） |
| 有段 code 很**吃 CPU** | 它能不能和別的工作平行跑？ |
| 有**非同步事件**要即時回應 | **async event**＝不知道下一刻會發生什麼（web server 不知幾秒後有人連進來）；**sync event**＝每 N 秒固定來。async 特別適合用 task |

**② 怎麼拆才對？按「相依／可重排／可交錯／可重疊」拆，不是按 I/O 亂切**——

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 300" width="100%" role="img" aria-label="怎麼拆 task:Routine1/2 可交錯→各切一支 task 平行;Final 必須等1、2都做完才能動→它要等這兩支(相依)。壞拆法=按 Input/Output/LCD 習慣亂切,沒意義。">
<rect x="0" y="0" width="700" height="300" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">怎麼拆：按相依/重疊，不是按 I/O</text>
<text x="30" y="58" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">✔ 好：分析真實相依</text>
<rect x="30" y="70" width="170" height="40" rx="8" fill="#122A44" stroke="#1E88E5"/><text x="115" y="95" text-anchor="middle" fill="#7FB8F0" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">Task: Routine1</text>
<rect x="30" y="118" width="170" height="40" rx="8" fill="#2A2410" stroke="#F2C14E"/><text x="115" y="143" text-anchor="middle" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">Task: Routine2</text>
<text x="210" y="112" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">可交錯/重疊 → 各切一支平行跑</text>
<rect x="260" y="94" width="170" height="40" rx="8" fill="#16351F" stroke="#34C759"/><text x="345" y="119" text-anchor="middle" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">Task: Final</text>
<line x1="200" y1="90" x2="258" y2="108" stroke="#E74238" stroke-width="2" marker-end="url(#a165)"/>
<line x1="200" y1="138" x2="258" y2="120" stroke="#E74238" stroke-width="2" marker-end="url(#a165)"/>
<defs><marker id="a165" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#E74238"/></marker></defs>
<text x="440" y="110" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="10">Final 相依：必須等 1、2</text>
<text x="440" y="124" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="10">都做完才能動 → 要「等」</text>
<image href="../assets/acro-5a10.png" x="620" y="78" width="46" height="56"/>
<text x="30" y="196" fill="#E74238" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">✘ 壞：按 Input/Output/LCD 習慣亂切</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="11" text-anchor="middle">
<rect x="30" y="210" width="120" height="36" rx="8" fill="#2A1012" stroke="#5A1A1C"/><text x="90" y="233" fill="#FF8A80">Input 一支</text>
<rect x="160" y="210" width="120" height="36" rx="8" fill="#2A1012" stroke="#5A1A1C"/><text x="220" y="233" fill="#FF8A80">Output 一支</text>
<rect x="290" y="210" width="120" height="36" rx="8" fill="#2A1012" stroke="#5A1A1C"/><text x="350" y="233" fill="#FF8A80">LCD 一支</text>
</g>
<text x="440" y="232" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">習慣這樣切，但沒分析相依＝沒意義</text>
<text x="350" y="278" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">拆 task 的重點：分析哪些能交錯/重疊/相依，不是照 I/O 直覺切</text>
</svg>
<figcaption>↑ <strong>怎麼拆 task</strong>：分析真實關係——Routine1、Routine2 若能**交錯/重疊**就各切一支 task 平行跑；但 Final 若**相依**於 1、2（必須兩者都做完才能動），它就得「等」這兩支。<strong>最常見的壞拆法是按 Input／Output／LCD 習慣性亂切</strong>——那沒分析相依、沒意義。拆 task 是設計，不是直覺。<span class="en">How to split tasks: analyze the real relationships — if Routine1 and Routine2 can interleave/overlap, make each its own task running in parallel; but if Final depends on 1 and 2 (must wait for both), it must wait on them. The most common bad split is habitually cutting by Input/Output/LCD — that analyzes no dependency and is meaningless. Splitting tasks is design, not instinct.</span></figcaption>
</figure>

**③ 拆出來後，選 process 還是 thread？＝選「隔離 vs 共享」**——兩者最大差別在 **address space（位址空間）**：

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 290" width="100%" role="img" aria-label="process vs thread:process 各有獨立 address space(大學路 vs 光復路,同位址值卻在不同空間,一支死另一支活=強隔離);thread 共用同一 address space(改 A=5 影響同 process 內其他 thread=易干擾,但 context 小較省)。">
<rect x="0" y="0" width="700" height="290" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">process（隔離）vs thread（共享）</text>
<rect x="30" y="46" width="310" height="224" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="185" y="70" text-anchor="middle" fill="#7FB8F0" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">process：各自獨立 address space</text>
<rect x="50" y="86" width="125" height="80" rx="8" fill="#0F1535" stroke="#1E88E5"/><text x="112" y="106" text-anchor="middle" fill="#7FB8F0" font-size="11" font-weight="700">Process A</text><text x="112" y="128" text-anchor="middle" fill="#F5F7FC" font-size="11">A = 3</text><text x="112" y="150" text-anchor="middle" fill="#8892b0" font-size="9">「大學路」空間</text>
<rect x="195" y="86" width="125" height="80" rx="8" fill="#0F1535" stroke="#1E88E5"/><text x="257" y="106" text-anchor="middle" fill="#7FB8F0" font-size="11" font-weight="700">Process B</text><text x="257" y="128" text-anchor="middle" fill="#F5F7FC" font-size="11">A = 5</text><text x="257" y="150" text-anchor="middle" fill="#8892b0" font-size="9">「光復路」空間</text>
<text x="185" y="192" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">同一位址值、不同位址空間 → 互不干擾</text>
<text x="185" y="214" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">強隔離：A 死掉，B 還活著</text>
<text x="185" y="234" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">瀏覽器一個分頁崩，別的分頁沒事</text>
<text x="185" y="256" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="10">代價：context 大、切換較貴</text>
<rect x="360" y="46" width="310" height="224" rx="10" fill="#2A1830" stroke="#E879C7" stroke-width="2"/>
<text x="515" y="70" text-anchor="middle" fill="#E879C7" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">thread：共用同一 address space</text>
<rect x="380" y="86" width="270" height="80" rx="8" fill="#0F1535" stroke="#E879C7"/>
<text x="515" y="106" text-anchor="middle" fill="#F5F7FC" font-size="11" font-weight="700">同一個 Process 內</text>
<text x="515" y="128" text-anchor="middle" fill="#FFD166" font-size="12" font-weight="700">共享 A = 5</text>
<text x="440" y="150" text-anchor="middle" fill="#E879C7" font-size="9">Thread1</text><text x="515" y="150" text-anchor="middle" fill="#E879C7" font-size="9">Thread2</text><text x="590" y="150" text-anchor="middle" fill="#E879C7" font-size="9">Thread3</text>
<text x="515" y="192" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">改 A=5 → 三支 thread 全看到 → 易干擾</text>
<text x="515" y="214" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">沒協調好 = 回到卡156 race condition</text>
<text x="515" y="236" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="10">好處：context 小、切換較省</text>
<image href="../assets/acro-ikari.png" x="492" y="242" width="40" height="46"/>
</svg>
<figcaption>↑ <strong>process vs thread＝隔離 vs 共享</strong>：<strong>process</strong> 各有獨立 address space——Process A 的 <code>A=3</code> 在「大學路」空間、Process B 的 <code>A=5</code> 在「光復路」空間，<strong>同一個位址值卻在不同位址空間，互不干擾</strong>，一支死掉另一支還活著（強隔離）；代價是 context 大、切換較貴。<strong>thread</strong> 共用同一 address space——改 <code>A=5</code> 同 process 內三支 thread 全看到，<strong>容易互相干擾（沒協調好就是 <code>[[156-embedded-two-kinds-synchronization]]</code> 的 race condition）</strong>，但好處是 context 小、切換較省。<span class="en">process vs thread = isolation vs sharing: processes each own an address space — A's A=3 in the "University Rd" space, B's A=5 in the "Guangfu Rd" space — the same address value but in different address spaces, mutually isolated, one dies and the other lives (strong isolation), at the cost of a larger, pricier context; threads share one address space — setting A=5 is seen by all threads in the process, easy to interfere (uncoordinated = card 156's race condition), but with a smaller, cheaper context.</span></figcaption>
</figure>

**zombie 與 orphan——兩個特殊生命週期狀態**。child 執行完、但結果還沒被 parent 收割的那段，叫 **zombie**（買菜比喻：你買完菜、工作結束了，但菜還在你的菜籃裡，要等 parent 來拿走你才算真正結束）。parent 要用 <code>wait</code>／<code>waitpid</code> 讀 child 的 exit status 來「收割」，entry 才從 process table 移除——所以看到一堆 zombie 別怕，它只是「做完、還沒被收割」的狀態，不是鬼。補一個講義沒提、但該成對記的：**parent 先死、child 還在跑 → child 變 orphan（孤兒），被 init（PID 1）收養**。

::: en
**zombie and orphan — two special lifecycle states.** The span where a child has finished but its result hasn't been reaped by the parent is called a zombie (the groceries analogy: you've bought the groceries and finished, but they're still in your basket — only when the parent takes them are you truly done). The parent must call wait/waitpid to read the child's exit status and reap it, removing the entry from the process table — so a pile of zombies isn't scary, it's just "done, not yet reaped," not a ghost. One pairing the lecture omitted but worth remembering: if the parent dies first while the child still runs, the child becomes an orphan, adopted by init (PID 1).
:::

::: src
出處 Source：NYCU 嵌入式作業系統 OCW（106 學年度・黃育綸）Lec09「Process / Thread」為機制與比喻引據（多工拆 task 的設計思考、傳統循序 vs task 寫法與擴充性、Routine1/2/Final 的可重排/交錯/重疊/相依、按 I/O 亂切為反例、適合多工的三特性、async vs sync event、manager-worker 與 peer-to-peer model、process vs thread＝address space 隔離 vs 共用、大學路/光復路位址空間比喻、同位址值不同位址空間、thread 共用 context 較小而易干擾、zombie 買菜比喻與 wait 收割、fork vs pthread_create 概念）。zombie↔orphan 成對、orphan 被 init(PID 1) 收養、wait/waitpid 讀 exit status 收割為補充引據：fork(2) Linux man page（man7.org）、wait(2)、POSIX（The Open Group）。「拆 task＝設計思考(相依/重疊)、process vs thread＝隔離 vs 共享這把工程取捨尺、thread 共用→接回卡156 race」之統整與跨卡論述為作者原創教學設計，語意與講義一致。Cited for the mechanisms/analogies; zombie↔orphan pairing and reaping facts are enrichment cited to Linux man pages / POSIX; the "split = design thinking (dependency/overlap)" spine and "process vs thread = isolation vs sharing" lever (and thread-sharing → card 156 race) are the author's synthesis.
:::

---

**動手玩：改一個變數，process 和 thread 的差別**——

<figure class="lesson-hero" style="margin:10px 0">
<div id="dec165" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：Task-1 把共享變數 A 改成 5，Task-2 看得到嗎？</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: process = isolated address space; thread = shared address space</div>
<div id="dec165-mode" style="text-align:center;font-size:13px;margin-bottom:8px"></div>
<div style="display:flex;gap:10px;margin:8px 0">
<div id="dec165-t1" style="flex:1;background:#122A44;border:1px solid #1E88E5;border-radius:8px;padding:10px;text-align:center;font-family:monospace;font-size:13px"></div>
<div id="dec165-t2" style="flex:1;background:#2A2410;border:1px solid #F2C14E;border-radius:8px;padding:10px;text-align:center;font-family:monospace;font-size:13px"></div>
</div>
<div id="dec165-read" style="font-size:13px;margin:8px 2px;min-height:40px;line-height:1.6;background:#1A2140;border-radius:8px;padding:9px"></div>
<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">
<button type="button" id="dec165-set" style="flex:1;min-width:150px;padding:9px;border:none;border-radius:8px;background:#1E88E5;color:#F5F7FC;font-weight:700;cursor:pointer">Task-1 執行 A = 5 ▶</button>
<button type="button" id="dec165-swap" style="flex:1;min-width:150px;padding:9px;border:none;border-radius:8px;background:#F2C14E;color:#0F1535;font-weight:700;cursor:pointer">切換 process／thread 🔁</button>
</div>
</div>
<script>
(function(){
  var modes=["process（獨立空間）","thread（共享空間）"]; var mi=0;
  var A1=3, A2=3; // start both 3
  var modeEl=document.getElementById("dec165-mode");
  var t1=document.getElementById("dec165-t1"), t2=document.getElementById("dec165-t2");
  var read=document.getElementById("dec165-read");
  function render(){
    modeEl.innerHTML='模式：<b style="color:'+(mi===0?"#7FB8F0":"#E879C7")+'">'+modes[mi]+'</b>';
    t1.innerHTML='<b style="color:#7FB8F0">Task-1</b><br>A = <b style="font-size:18px">'+A1+'</b>';
    t2.innerHTML='<b style="color:#F2C14E">Task-2</b><br>A = <b style="font-size:18px">'+A2+'</b>';
  }
  document.getElementById("dec165-set").onclick=function(){
    A1=5;
    if(mi===1){ A2=5; read.innerHTML='<b style="color:#E879C7">thread（共享 address space）</b>：Task-1 改 A=5，<b style="color:#FF8A80">Task-2 的 A 也變成 5</b>——兩支共用同一塊記憶體。好處是省、傳資料快；壞處是容易互相干擾，沒用 mutex 協調好就是 <b>卡156 的 race condition</b>。'; }
    else { read.innerHTML='<b style="color:#7FB8F0">process（獨立 address space）</b>：Task-1 改 A=5，<b style="color:#80E0A0">Task-2 的 A 還是 3</b>——兩支各有自己的位址空間（大學路 vs 光復路）。強隔離、互不干擾，一支崩另一支沒事；代價是 context 較大、切換較貴。'; }
    render();
  };
  document.getElementById("dec165-swap").onclick=function(){ mi=(mi+1)%modes.length; A1=3; A2=3; read.innerHTML='已切到 <b>'+modes[mi]+'</b>，變數重設為 3。按「Task-1 執行 A = 5」看 Task-2 會不會跟著變。'; render(); };
  read.innerHTML='兩支 task 的 A 都是 3。按「Task-1 執行 A = 5」，看 Task-2 的 A 會不會被影響——process 不會、thread 會。';
  render();
})();
</script>
<figcaption>↑ 按「Task-1 執行 A = 5」：<strong>process</strong> 模式下 Task-2 的 A 還是 3（獨立空間、互不干擾）；<strong>thread</strong> 模式下 Task-2 的 A 也變 5（共享空間、容易干擾 → 沒協調好就是卡156 的 race）。切換模式比較。<span class="en">Press "Task-1 sets A=5": in process mode Task-2's A stays 3 (isolated); in thread mode Task-2's A also becomes 5 (shared → uncoordinated = card 156's race). Toggle to compare.</span></figcaption>
</figure>

## 為什麼重要 · Why it matters

**「隔離 vs 共享」是嵌入式並行設計最核心的那把取捨尺。** 要穩健、要一支崩不拖垮全部 → 選 process（獨立 address space，強隔離）；要省、要資料傳得快、context 切換便宜 → 選 thread（共享 address space）。但共享的代價是：同 process 內 thread 改同一個變數會互相看到 → 沒用 mutex 協調好，就是 <code>[[156-embedded-two-kinds-synchronization]]</code> 的 race condition。所以「選 thread」這個決定，直接把你推回同步那一章——設計是連動的，不是獨立選單。

**拆 task 是設計，不是 API。** 這張卡講「怎麼想」，<code>[[166-embedded-task-api-toolbox]]</code> 講「怎麼寫」（fork／wait／nice／exec 對 pthread 兩套工具組）。先把相依與重疊分析對，才有意義去寫 API；反過來，API 背得再熟、拆錯了照樣要重寫（複賽重寫的教訓）。而這些 task 拆好之後，誰先上 CPU、誰被搶佔，就是 <code>[[154-embedded-scheduler-preemptive-priority]]</code> 的排程器在管——拆 task 定義了排程器的工作對象。

**補一個現代細節讓隔離的代價更精確：fork 其實沒那麼貴。** 直覺上「process 各有獨立 address space」像是要整塊複製記憶體，但 Linux 的 fork 用 **copy-on-write**——建立時只複製 page table 和 task 結構，真正的記憶體頁要等有人寫才分裂。所以「process 隔離貴」主要貴在 context 和切換，不是 fork 當下整碗複製。這個認識會影響你「拆幾支 process 才划算」的判斷。

::: en
**"Isolation vs sharing" is the central trade-off lever in embedded concurrency design.** For robustness — one crash not dragging down the rest — pick process (separate address space, strong isolation); for frugality — fast data sharing, cheap context switches — pick thread (shared address space). But sharing's cost is that threads in one process see each other's writes to the same variable — uncoordinated by a mutex, that's card 156's race condition. So "choose thread" pushes you straight back to the synchronization chapter — design is coupled, not an independent menu. **Splitting tasks is design, not API:** this card is "how to think," card 166 is "how to write" (fork/wait/nice/exec vs pthread toolboxes). Analyze dependency and overlap correctly first; memorizing the API won't save a wrong split (the "rewrite before the finals" lesson). Once tasks are split, who gets the CPU and who is preempted is card 154's scheduler — splitting defines the scheduler's workload. **A modern detail that sharpens the cost of isolation: fork isn't that expensive.** Intuitively "separate address space" sounds like copying all memory, but Linux fork uses copy-on-write — at creation it only copies page tables and the task struct; real pages split only when someone writes. So "process isolation is costly" is mostly about context and switching, not a whole-memory copy at fork — which should inform "how many processes is it worth splitting into."
:::

::: src
出處 Source：NYCU 嵌入式作業系統 OCW（106・黃育綸）Lec09（見上）。copy-on-write fork 之補充引據：fork(2) Linux man page（man7.org，"fork() is implemented using copy-on-write pages"）。「隔離 vs 共享＝核心取捨尺」「選 thread→接回卡156 race」「拆 task 定義卡154 排程對象、how-to-think vs how-to-write(卡166)」之統整與跨卡論述為作者原創。Cited for the mechanisms; copy-on-write is enrichment cited to the Linux fork(2) man page; the "isolation-vs-sharing lever," "choosing thread → card 156 race," and "split defines card 154's workload / think-vs-write (card 166)" syntheses are the author's.
:::

## 練習題 · Practice

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz165" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：同位址、不同結果</div>
<div id="qz165-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz165-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz165-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="你在 debug，發現兩個執行單元裡的變數 A 都印出同一個位址 0x7fffE00，但一個是 3、一個是 5，彼此改了也互不影響。這兩個單元最可能是？";
  var OPT=["兩支 process（同一位址值，但在不同 address space → 互相隔離）","同一 process 的兩支 thread（共享 address space）","同一支程式的兩次呼叫","記憶體壞了"]; var ANS=0;
  var EXP="【正解】A。同一個位址值、卻能各存各的、互不影響 → 它們在不同的 address space，這正是 process 的隔離特性（大學路的 100 號 ≠ 光復路的 100 號）。若是同 process 的 thread，共用 address space，改 A=5 另一支就會看到 5、不可能一個 3 一個 5 還互不影響。這也是為什麼 process 一支崩、另一支還能活。";
  var qEl=document.getElementById("qz165-q"), oEl=document.getElementById("qz165-opts"), eEl=document.getElementById("qz165-exp");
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
<figcaption>↑ 點一個選項即時對錯＋解析。關鍵：同一位址值 ≠ 同一位址空間——process 隔離的招牌特徵。<span class="en">Click for instant feedback; the key: same address value ≠ same address space — the signature of process isolation.</span></figcaption>
</figure>

## 一句話帶走 · One line to take away

**拆 task 是設計思考，不是背 API：何時拆看「等很久／吃 CPU／非同步事件」三特性，怎麼拆按「相依／重疊」而非按 I/O 亂切。拆出來選 process 還是 thread＝選隔離還是共享——process 各有獨立 address space（同位址值不同空間，一崩不拖垮全部，但 context 貴；fork 其實用 copy-on-write 沒那麼貴），thread 共用 address space（省但易干擾，沒協調好就是卡156 race）。child 做完沒被收割＝zombie，parent 先死＝orphan 被 init 收養。**

::: en
**Splitting tasks is design thinking, not API memorization: when to split follows three traits (long wait / CPU-heavy / async events), how to split follows dependency/overlap, not habitual I/O cuts. Choosing process vs thread = isolation vs sharing — processes own separate address spaces (same address value, different space; one crash doesn't drag down the rest, but context is costly; fork actually uses copy-on-write, so it's not that costly), threads share an address space (frugal but interference-prone; uncoordinated = card 156's race). A child done but unreaped = zombie; a parent dying first = an orphan adopted by init.**
:::
