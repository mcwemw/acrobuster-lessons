---
id: "166"
slug: embedded-task-api-toolbox
tag: 嵌入式作業系統
title: "把設計變成程式：process 工具組 vs thread 工具組（fork/wait/nice/exec ↔ pthread）"
title_en: "Turning Design into Code: the process Toolbox vs the thread Toolbox (fork/wait/nice/exec ↔ pthread)"
title_short: task API 工具組
summary: 我的統整觀點：卡165 教你「怎麼拆、選隔離還是共享」；這張卡給你把它寫出來的兩套對應 POSIX 工具組。① process 工具組：fork() 生出一支一模一樣的 child，用**回傳值分身份**（child 拿到 0＝剛出生不知道自己名字、parent 拿到 child 的 PID＝它幫小孩取了名、<0＝fork 失敗）；wait() 等「所有」child 結束再收割、waitpid() 等「特定某支」PID；nice() 調優先序（值越大序越低，Linux 範圍 -20～19，用 getpriority 查上下限，但別全部調到最高）；exec 系列（execl/execlp/execle/execv/execvp…）用另一支程式「取代」當前 image（不返回）。② thread 工具組（POSIX pthread）：pthread_create（傳一個 routine ＋ 一個參數，thread id 用參數位址傳回，不像 fork 用回傳值）、pthread_join（等 thread 結束，類 waitpid）、pthread_detach（和 parent 切割、各自生死，類似設成不用收割）、pthread_exit（結束這支 thread）。③ 關鍵對照：fork↔pthread_create、wait/waitpid↔pthread_join、收割↔detach。編譯 pthread 要加 -lpthread（連結 libpthread，寫 pthread 時去掉 lib 前綴和 .a 後綴）。commit 待推。
summary_en: "My unifying view: card 165 teaches 'how to split, isolation or sharing'; this card gives the two matching POSIX toolboxes to write it. (1) process toolbox: fork() spawns an identical child and you tell roles apart by the return value (child gets 0 = just born, doesn't know its own name; parent gets the child's PID = it named the child; <0 = fork failed); wait() reaps after all children finish, waitpid() waits for one specific PID; nice() adjusts priority (larger value = lower priority, Linux range -20..19, use getpriority for bounds, but don't max everything out); the exec family (execl/execlp/execle/execv/execvp…) replaces the current image with another program (doesn't return). (2) thread toolbox (POSIX pthread): pthread_create (pass one routine + one argument, the thread id returned via a pointer argument, not a return value like fork), pthread_join (wait for a thread, like waitpid), pthread_detach (sever from the parent, independent lifetimes, like marking no-reap), pthread_exit (end this thread). (3) Key mapping: fork↔pthread_create, wait/waitpid↔pthread_join, reaping↔detach. Compiling pthread needs -lpthread (link libpthread; when writing pthread you drop the lib prefix and .a suffix)."
links: [165-embedded-task-decomposition-process-thread, 154-embedded-scheduler-preemptive-priority, 160-embedded-semaphore-mutex, 162-embedded-io-subsystem]
---

## 是什麼 · What it is

**卡165 講「怎麼拆、選隔離還是共享」；這張卡給你把它寫出來的兩套 POSIX 工具組。** 選了 process（隔離）就用 fork 那組，選了 thread（共享）就用 pthread 那組——兩套一一對應。

**① process 工具組：fork / wait / waitpid / nice / exec**——

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 260" width="100%" role="img" aria-label="fork() 生出一樣的 child,fork 之後兩支都跑同樣的 code;用回傳值分身份:child 拿到 0(剛出生不知自己名字),parent 拿到 child 的 PID(>0),<0 失敗。">
<rect x="0" y="0" width="700" height="260" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">fork()：用回傳值分辨 parent / child</text>
<rect x="270" y="44" width="160" height="34" rx="8" fill="#2A3357" stroke="#8892b0"/><text x="350" y="66" text-anchor="middle" fill="#F5F7FC" font-family="monospace" font-size="12" font-weight="700">pid = fork();</text>
<line x1="350" y1="78" x2="200" y2="104" stroke="#8892b0"/><line x1="350" y1="78" x2="500" y2="104" stroke="#8892b0"/>
<rect x="60" y="106" width="280" height="130" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="200" y="128" text-anchor="middle" fill="#7FB8F0" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">parent（父）</text>
<text x="200" y="150" text-anchor="middle" fill="#F5F7FC" font-family="monospace" font-size="12" font-weight="700">pid &gt; 0</text>
<text x="200" y="172" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">拿到 child 的 PID</text>
<text x="200" y="192" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="11">（我幫小孩取了名，</text>
<text x="200" y="208" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="11">看得到他的名字）</text>
<rect x="360" y="106" width="280" height="130" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="500" y="128" text-anchor="middle" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">child（子）</text>
<text x="500" y="150" text-anchor="middle" fill="#F5F7FC" font-family="monospace" font-size="12" font-weight="700">pid == 0</text>
<text x="500" y="172" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">拿到 0</text>
<text x="500" y="192" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="11">（剛出生，</text>
<text x="500" y="208" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="11">不知道自己叫什麼名字）</text>
<text x="350" y="252" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="11">pid &lt; 0（如 -1）＝fork 失敗，要去追錯誤訊息</text>
</svg>
<figcaption>↑ <strong>fork() 用回傳值分身份</strong>：fork 之後 parent 和 child 都跑 fork 後面那一大段「一模一樣」的 code，怎麼知道自己是誰？看 fork 的回傳值——<strong>child 拿到 <code>0</code></strong>（剛出生、不知道自己名字）、<strong>parent 拿到 child 的 PID（&gt;0）</strong>（它幫小孩取了名，看得到）、<strong><code>&lt;0</code>（如 -1）＝fork 失敗</strong>。這是 POSIX 的標準語意（child 得 0、parent 得 child PID）。<span class="en">fork() tells roles apart by return value: after fork, both parent and child run the identical code after fork — who am I? Check fork's return: the child gets 0 (just born, doesn't know its name), the parent gets the child's PID (>0) (it named the child), and <0 (e.g. -1) = fork failed. This is the POSIX standard semantics (child gets 0, parent gets the child's PID).</span></figcaption>
</figure>

| process API | 做什麼 | 記法 |
|---|---|---|
| **fork()** | 生出一支一模一樣的 child | 回傳值分身份：0＝child、&gt;0＝parent（child 的 PID）、&lt;0＝失敗 |
| **wait()** | 等「**所有**」fork 出的 child 都結束再收割 | 收割＝讀 exit status，把 zombie 從 table 清掉（卡165） |
| **waitpid()** | 等「**特定某支**」child（指定 PID） | 父知道 child PID，可只等那一支 |
| **nice()** | 調優先序 | **值越大→優先序越低**；Linux 範圍 **-20～19**，用 getpriority 查上下限；別全調最高（整個系統反而爛） |
| **exec 系列** | 用**另一支程式取代**當前 image | execl/execlp/execle/execv/execvp…；成功就**不返回**（整個被換掉，如 execlp 跑 `ls` 列出目錄） |

> 補一個講義帶過、但好用的 exec 命名規則：後綴 **`l`**＝參數用逐個列出（list，execl）、**`v`**＝參數用陣列（vector，execv）、**`p`**＝會去 PATH 找執行檔（execlp/execvp）、**`e`**＝自己帶環境變數 envp（execle）；沒 `e` 的就繼承呼叫者的 `environ`。常見組合＝「fork 生 child → child 裡 exec 換成目標程式」，這正是 shell 執行指令的模型。

**② thread 工具組（POSIX pthread）：create / join / detach / exit**——

| pthread API | 做什麼 | 對應 process 的 |
|---|---|---|
| **pthread_create** | 開一支 thread，傳**一個 routine ＋ 一個參數**；thread id 用**參數位址傳回**（不像 fork 用回傳值） | ≈ fork（但只能帶一個參數，多個要自己包成一包） |
| **pthread_join** | 在此等某支 thread 結束才往下（自己先 suspend） | ≈ waitpid（等特定） |
| **pthread_detach** | 和 parent 切割、各自生死，不用被 join 收割 | ≈「設成不用收割」 |
| **pthread_exit** | 結束這支 thread（不是用一般 exit） | ≈ process 的 exit |

> 典型結構：master thread 用 `pthread_create` 開好幾支 worker → 各自平行算 → master 用 `pthread_join` 在那裡等大家傳回。編譯**一定要加 `-lpthread`**（連結 libpthread）——注意：檔名是 `libpthread.a`，但寫 `-lpthread` 時要**去掉前面的 `lib` 和後面的 `.a`**（linker 會自動補），只留中間的 `pthread`；庫的路徑用 `-L` 指定。用到 pthread 的 attribute（屬性物件）配好後填進 `pthread_create` 第二個參數，用完該 destroy。

::: en
**Card 165 teaches how to split and whether to isolate or share; this card gives the two POSIX toolboxes to write it.** Choose process (isolation) → use the fork family; choose thread (sharing) → use pthread — one-to-one. The process toolbox: fork() (role by return value — 0 child, >0 parent's child-PID, <0 fail), wait() (reap all children), waitpid() (one specific PID), nice() (larger = lower priority, Linux -20..19), the exec family (replace the current image, doesn't return; suffixes l=list, v=vector, p=search PATH, e=pass envp; the classic fork-then-exec is the shell model). The thread toolbox (pthread): pthread_create (one routine + one argument; id via pointer, not return value), pthread_join (≈ waitpid), pthread_detach (sever, no reap needed), pthread_exit. Compile with -lpthread (the file is libpthread.a, but you write -lpthread, dropping lib and .a).
:::

::: src
出處 Source：NYCU 嵌入式作業系統 OCW（106 學年度・黃育綸）Lec21「Lab 4 Multi-tasking」為機制與 API 引據（fork 生一樣的 child、fork 後兩支跑相同 code、回傳值分身份 child 0／parent child-PID／&lt;0 失敗、wait 等全部 child／waitpid 等特定 PID 收割、nice 調優先序且值越大序越低並用 getpriority 查上下限、exec 系列 execl/execlp/execle 取代 image、pthread_create 傳 routine＋一個參數且 id 用參數傳回、pthread_join 等待、pthread_detach 切割、pthread_exit 結束、編譯 -lpthread 連結 libpthread 的 lib/.a 去除規則、pthread attribute 與 HPU destroy）。補充引據（講義未完整列或僅帶過）：nice 值 Linux 範圍 -20～19＝setpriority/nice man page；exec 後綴 l/v/p/e 意義＝exec(3) Linux man page（man7.org）/ Ubuntu manpage；fork 回傳 0 給 child、child PID 給 parent 之 POSIX 標準＝The Open Group / fork(2)。「兩套工具組一一對應卡165 的隔離/共享選擇、fork-then-exec＝shell 模型、fork↔create·wait↔join·收割↔detach 對照」之統整與跨卡論述為作者原創教學設計，語意與講義一致。Cited for the APIs; nice range, exec suffix meanings, and POSIX fork return values are enrichment cited to Linux man pages / The Open Group; the "two toolboxes mirror card 165's isolation/sharing choice" and the API mapping are the author's synthesis.
:::

---

**動手玩：fork() 回傳值，我是 parent 還是 child？**——

<figure class="lesson-hero" style="margin:10px 0">
<div id="tb166" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：fork() 之後，兩個分身各走哪條路？</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: one fork() call, two return values, two branches</div>
<div style="font-family:monospace;font-size:13px;background:#182046;border:1px solid #1E88E5;border-radius:8px;padding:9px;margin-bottom:8px;line-height:1.7">pid = fork();<br>&nbsp;&nbsp;if (pid &gt; 0) <span style="color:#7FB8F0">/* parent */</span><br>&nbsp;&nbsp;else if (pid == 0) <span style="color:#F2C14E">/* child */</span><br>&nbsp;&nbsp;else <span style="color:#FF8A80">/* fork failed */</span></div>
<div id="tb166-out" style="text-align:center;font-size:14px;margin:8px 0;min-height:26px;font-family:monospace;font-weight:700"></div>
<div id="tb166-read" style="font-size:13px;margin:8px 2px;min-height:40px;line-height:1.6;background:#1A2140;border-radius:8px;padding:9px"></div>
<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">
<button type="button" id="tb166-run" style="flex:1;min-width:120px;padding:9px;border:none;border-radius:8px;background:#1E88E5;color:#F5F7FC;font-weight:700;cursor:pointer">呼叫 fork() ▶</button>
<button type="button" id="tb166-case" style="flex:1;min-width:120px;padding:9px;border:none;border-radius:8px;background:#F2C14E;color:#0F1535;font-weight:700;cursor:pointer">換情境（正常／失敗）🔁</button>
</div>
</div>
<script>
(function(){
  var cases=["正常 fork 成功","fork 失敗（如記憶體不足）"]; var ci=0; var phase=0;
  var out=document.getElementById("tb166-out");
  var read=document.getElementById("tb166-read");
  function reset(){ phase=0; out.innerHTML='<span style="color:#8892b0">（還沒呼叫）</span>'; read.innerHTML='情境：<b>'+cases[ci]+'</b>。按「呼叫 fork()」看回傳值與分支。'; }
  document.getElementById("tb166-run").onclick=function(){
    if(ci===1){ out.innerHTML='<span style="color:#FF8A80">pid = -1 → else 分支</span>'; read.innerHTML='<b style="color:#FF8A80">fork 失敗</b>：回傳 <b>&lt;0（-1）</b>，沒有 child 被生出來。走 else 分支去處理錯誤（追 errno）。'; return; }
    phase=(phase%2)+1;
    if(phase===1){ out.innerHTML='<span style="color:#7FB8F0">parent 看到 pid = 1234（child 的 PID）→ if(pid&gt;0)</span>'; read.innerHTML='<b style="color:#7FB8F0">parent 分身</b>：fork 回傳 <b>child 的 PID（&gt;0）</b>——它幫小孩取了名、看得到。走 <code>if(pid&gt;0)</code> 做 parent 的事（之後可 wait/waitpid 收割這支 child）。再按一次看 child 分身。'; }
    else { out.innerHTML='<span style="color:#F2C14E">child 看到 pid = 0 → else if(pid==0)</span>'; read.innerHTML='<b style="color:#F2C14E">child 分身</b>：同一個 fork，child 這邊回傳 <b>0</b>——剛出生、不知道自己名字。走 <code>else if(pid==0)</code> 做 child 的事。關鍵：<b>一次 fork、兩個回傳值</b>，同一段 code 兩個分身各走各的路。'; }
  };
  document.getElementById("tb166-case").onclick=function(){ ci=(ci+1)%cases.length; reset(); };
  reset();
})();
</script>
<figcaption>↑ 按「呼叫 fork()」在 parent／child 兩個分身間切換看回傳值：parent 看到 child 的 PID（&gt;0）、child 看到 0、失敗是 &lt;0。換情境看 fork 失敗。核心：<strong>一次 fork、兩個回傳值</strong>，同段 code 兩分身分流。<span class="en">Press "call fork()" to toggle between the parent/child views of the return value: parent sees the child's PID (>0), child sees 0, failure is <0. Switch case to see a failed fork. The core: one fork, two return values, the same code forking into two.</span></figcaption>
</figure>

## 為什麼重要 · Why it matters

**兩套工具組，正好映射卡165「隔離 vs 共享」那個選擇。** 選 process（隔離）→ fork／wait／waitpid／nice／exec；選 thread（共享）→ pthread_create／join／detach／exit。而且兩套的「等小孩回來收割」長得一樣：process 用 <code>wait</code>／<code>waitpid</code>、thread 用 <code>pthread_join</code>；「不想收割、各自生死」process 靠不等，thread 用 <code>pthread_detach</code>。把這組對照記起來，你換平台只要查「這個 OS 的 create／wait／exit 叫什麼」，心智模型不用重學。

**fork-then-exec＝shell 執行指令的模型，也是「生一個分身去幹活」的通用招式。** 你在 shell 打 `ls`，shell 其實是 fork 生一個 child，然後在 child 裡 exec 成 `ls`——parent（shell）用 <code>wait</code> 等它做完再回到提示符。這個「fork 複製 → exec 換皮 → wait 收割」三步，是 UNIX 跑外部程式的骨架；看懂它，<code>[[162-embedded-io-subsystem]]</code> 裡「叫 driver 去做、完成回報」的分工你會更有感。

**優先序與連結，是兩個最常踩的實作坑。** `nice` 別把每支 task 都調到最高——優先序要整個專案一起規劃（全高＝等於沒調，系統反而爛），這呼應 <code>[[154-embedded-scheduler-preemptive-priority]]</code> 的排程公平性。而 pthread 忘了加 `-lpthread` 會連結失敗；記住「寫 `-lpthread`、檔名卻是 `libpthread.a`」這個去 `lib`／去 `.a` 的規則，省下一堆 debug 時間。

::: en
**The two toolboxes map exactly onto card 165's "isolation vs sharing."** Process (isolation) → fork/wait/waitpid/nice/exec; thread (sharing) → pthread_create/join/detach/exit. And "wait for the child and reap" looks the same: process uses wait/waitpid, thread uses pthread_join; "don't reap, independent lifetimes" is process-not-waiting vs thread's pthread_detach. Remember this mapping and porting platforms is just "what's this OS's create/wait/exit called" — no relearning the mental model. **fork-then-exec = the shell's model for running a command**, and the general move "spawn a clone to do work": typing `ls`, the shell forks a child and execs `ls` in it — the parent (shell) waits for it, then returns to the prompt. This "fork (copy) → exec (reskin) → wait (reap)" is UNIX's skeleton for running external programs; grasp it and card 162's "tell the driver to do it, it reports on completion" division of labor feels more natural. **Priority and linking are the two commonest implementation traps.** Don't nice every task to the max — priority is planned project-wide (all-high = no adjustment, worse system), echoing card 154's scheduling fairness. And forgetting -lpthread fails linking; remember "write -lpthread though the file is libpthread.a" (drop lib/.a) to save hours of debugging.
:::

::: src
出處 Source：NYCU 嵌入式作業系統 OCW（106・黃育綸）Lec21（見上）。fork-then-exec＝shell 執行指令模型、nice 全調最高反而爛、-lpthread 去 lib/.a 規則為講義與 UNIX 慣例之引據；exec 後綴與 nice 範圍補充引據同前（man7.org / The Open Group）。「兩套工具組映射卡165 隔離/共享、wait↔join·收割↔detach 對照、fork-then-exec 接回卡162 分工、nice 接回卡154 公平性」之統整與跨卡論述為作者原創。Cited for the APIs/conventions; the "two toolboxes mirror card 165," API mapping, "fork-then-exec → card 162," and "nice → card 154 fairness" syntheses are the author's.
:::

## 練習題 · Practice

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz166" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：fork() 回傳 0</div>
<div id="qz166-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz166-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz166-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="你的程式 <code>pid = fork();</code> 之後，這個分身讀到 <b>pid == 0</b>。它是誰、該走哪條路？另外，若要等這支做完再收割，process 版和 thread 版各用哪個 API？";
  var OPT=["它是 child（走 child 分支）；收割：process 用 wait/waitpid、thread 用 pthread_join","它是 parent；收割都用 wait()","它是 fork 失敗；要追 errno","它是 parent 的 PID；用 pthread_detach 收割"]; var ANS=0;
  var EXP="【正解】A。fork 回傳 0 給 child（剛出生、不知自己名字），所以讀到 0 的是 child、走 child 分支（parent 會拿到 child 的 PID>0，失敗才是 <0）。要等它做完收割：process 用 wait()（等全部）或 waitpid()（等特定 PID）；thread 用 pthread_join()。注意 detach 是「切割、不收割」，不是收割。";
  var qEl=document.getElementById("qz166-q"), oEl=document.getElementById("qz166-opts"), eEl=document.getElementById("qz166-exp");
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
<figcaption>↑ 點一個選項即時對錯＋解析。記住：child 得 0、parent 得 child PID；收割 process 用 wait/waitpid、thread 用 join（detach 是切割不是收割）。<span class="en">Click for instant feedback; remember: child gets 0, parent gets the child's PID; reap with wait/waitpid (process) or join (thread) — detach severs, it doesn't reap.</span></figcaption>
</figure>

## 一句話帶走 · One line to take away

**兩套對應的工具組把卡165 的「隔離 vs 共享」寫成程式：process 用 fork（回傳值分身份：child 0／parent child-PID／&lt;0 失敗）＋wait/waitpid 收割＋nice 調序（-20～19，值大序低）＋exec 換 image；thread 用 pthread_create（參數傳 id）＋join 等待＋detach 切割＋exit。對照記：fork↔create、wait↔join、收割↔detach。fork-then-exec＝shell 模型；pthread 編譯別忘 -lpthread（去 lib/.a）。**

::: en
**Two matching toolboxes turn card 165's "isolation vs sharing" into code: process uses fork (role by return value — child 0 / parent child-PID / <0 fail) + wait/waitpid to reap + nice for priority (-20..19, larger = lower) + exec to replace the image; thread uses pthread_create (id via argument) + join to wait + detach to sever + exit. Map them: fork↔create, wait↔join, reap↔detach. fork-then-exec = the shell model; don't forget -lpthread (drop lib/.a) when compiling pthread.**
:::
