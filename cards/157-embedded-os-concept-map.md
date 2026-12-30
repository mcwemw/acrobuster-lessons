---
id: "157"
slug: embedded-os-concept-map
tag: 嵌入式作業系統
title: "嵌入式作業系統知識概念圖：三張卡其實是一條線——『插隊/打斷』是共同的病，『不可分割（原子性／互斥）』是共同的藥"
title_en: "An Embedded-OS Concept Map: The Three Cards Are One Line — 'Cutting In / Interruption' Is the Shared Disease, 'Indivisibility (Atomicity / Mutual Exclusion)' the Shared Cure"
title_short: 嵌入式OS概念圖
summary: 我的統整觀點：排程（154）、signal/timer（155）、同步（156）看起來是三個獨立題目，其實被一條主線串起來。主線是這樣——嵌入式系統裡總有東西會「插隊」進你正在跑的程式：排程器的搶佔會打斷任務、硬體中斷會打斷 CPU、signal 的 handler 會插進主程式。只要有插隊，而你的關鍵動作（讀-改-寫）又不是一步完成的，共享狀態就會算錯。三張卡其實都在處理這同一個病的不同面貌，而解藥也只有一種形狀：讓關鍵動作「不可分割」——在變數層叫原子性（sig_atomic_t）、在程式區段層叫互斥（臨界區＋mutex），極端時甚至直接關中斷把插隊整個擋掉（代價是凍結排程器）。這張概念圖把三卡的核心概念畫成一張可點的圖：點任一節點看它的角色與跨卡連結，點中央看主線，並附一張「遇到問題走哪張卡」的導航流程圖。
summary_en: "My unifying view: scheduling (154), signal/timer (155), and synchronization (156) look like three separate topics, but one line threads them. The line: in an embedded system something is always *cutting into* your running program — the scheduler's preemption interrupts a task, a hardware interrupt interrupts the CPU, a signal's handler cuts into the main program. Whenever there is cutting-in and your critical action (read-modify-write) is not a single step, shared state goes wrong. All three cards treat faces of this one disease, and the cure has only one shape: make the critical action *indivisible* — at the variable level it's atomicity (sig_atomic_t), at the code-region level it's mutual exclusion (critical section + mutex), and in the extreme you disable interrupts to block cutting-in entirely (at the cost of freezing the scheduler). This concept map draws the three cards' core concepts as one clickable graph: click any node for its role and cross-card links, click the center for the spine, plus a 'which card do I go to' navigation flowchart."
links: [154-embedded-scheduler-preemptive-priority, 155-embedded-signal-timer, 156-embedded-two-kinds-synchronization, 158-embedded-message-queue, 159-embedded-pipe-shared-memory, 160-embedded-semaphore-mutex, 75-kernel-synchronization]
---

## 是什麼 · What it is

**這張卡不教新機制，它把前三張卡接成一條線。** 讀過 <code>[[154-embedded-scheduler-preemptive-priority]]</code>（排程）、<code>[[155-embedded-signal-timer]]</code>（signal/timer）、<code>[[156-embedded-two-kinds-synchronization]]</code>（同步）之後，很容易把它們記成三個獨立章節。其實它們共用**同一條主線**——看懂這條線，三卡就從「三個要背的東西」變成「一個要懂的道理」。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 300" width="100%" role="img" aria-label="三卡主線總覽：中央是『插隊/打斷 → 需要不可分割』，三角三頂點分別是卡154排程(搶佔會打斷任務)、卡155 signal(handler插隊主程式)、卡156同步(臨界區會被打斷→要互斥)，三者都連回中央。">
<rect x="0" y="0" width="720" height="300" rx="16" fill="#0F1535"/>
<text x="360" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="17" font-weight="700">三張卡是一條線：插隊是病，不可分割是藥</text>
<text x="360" y="50" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="12">three cards, one line — cutting-in is the disease, indivisibility the cure</text>
<!-- 中央 hub -->
<rect x="266" y="118" width="188" height="64" rx="12" fill="#2A3357" stroke="#F5F7FC" stroke-width="2"/>
<text x="360" y="144" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">插隊 / 打斷</text>
<text x="360" y="166" text-anchor="middle" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">→ 關鍵動作要『不可分割』</text>
<!-- 154 -->
<rect x="40" y="76" width="170" height="60" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="125" y="100" text-anchor="middle" fill="#1E88E5" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">卡154 · 排程</text>
<text x="125" y="122" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">搶佔會打斷正在跑的任務</text>
<!-- 155 -->
<rect x="510" y="76" width="170" height="60" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="595" y="100" text-anchor="middle" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">卡155 · signal/timer</text>
<text x="595" y="122" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">handler 會插進主程式</text>
<!-- 156 -->
<rect x="275" y="228" width="170" height="60" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="360" y="252" text-anchor="middle" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">卡156 · 同步</text>
<text x="360" y="274" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">臨界區會被打斷 → 要互斥</text>
<!-- 連線 -->
<g stroke-width="2.5" fill="none">
<path d="M210 112 L264 132" stroke="#1E88E5"/>
<path d="M510 112 L456 132" stroke="#F2C14E"/>
<path d="M360 182 L360 226" stroke="#34C759"/>
</g>
<text x="232" y="104" fill="#1E88E5" font-family="Helvetica,Arial,sans-serif" font-size="10" font-weight="700">搶佔=打斷</text>
<text x="470" y="104" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="10" font-weight="700">handler=插隊</text>
<text x="368" y="208" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="10" font-weight="700">原子性／互斥=藥</text>
</svg>
<figcaption>↑ <strong>三卡主線總覽</strong>：中央是整個系列的核心——系統裡總有東西「插隊」進你正在跑的程式；只要關鍵動作不是一步完成，共享狀態就會出錯，解藥是讓它「不可分割」。三張卡各是這條線上的一個面向：<strong>154 排程</strong>的搶佔會打斷任務、<strong>155 signal</strong>的 handler 會插進主程式、<strong>156 同步</strong>正面處理「被打斷時怎麼保護資料」。下面那張圖是可點的完整版。<span class="en">Three-card overview: the center is the series' core — something always cuts into your running program; if the critical action isn't a single step, shared state breaks, and the cure is to make it indivisible. Each card is one face of this line: 154's preemption interrupts tasks, 155's handler cuts into the main program, 156 squarely handles "how to protect data when interrupted." The clickable full version is below.</span></figcaption>
</figure>

<figure class="lesson-hero" style="margin:10px 0">
<div id="cm157" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手點：嵌入式 OS 知識概念圖</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive concept map — click a node to light up its role and cross-card links; click the center for the spine</div>
<svg viewBox="0 0 760 540" width="100%" role="img" aria-label="嵌入式OS概念圖：藍=卡154排程、黃=卡155 signal/timer、綠=卡156同步，紫=卡158訊息佇列、青=卡159 pipe/共享記憶體(IPC實例)，圍繞中央『插隊↔不可分割』，點節點高亮其跨卡連結。">
<g id="cm157-edges"></g>
<g id="cm157-nodes"></g>
</svg>
<div id="cm157-read" style="font-size:13px;margin:10px 2px;min-height:76px;line-height:1.6;background:#1A2140;border-radius:10px;padding:10px"></div>
<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
<button type="button" id="cm157-spine" style="flex:1;min-width:140px;padding:8px;border:none;border-radius:8px;background:#F2C14E;color:#0F1535;font-weight:700;cursor:pointer">看主線（點中央）</button>
<button type="button" id="cm157-reset" style="padding:8px 14px;border:none;border-radius:8px;background:#2A3357;color:#F5F7FC;font-weight:700;cursor:pointer">清除高亮</button>
</div>
</div>
<script>
(function(){
  var HREF={"154":"154-embedded-scheduler-preemptive-priority.html","155":"155-embedded-signal-timer.html","156":"156-embedded-two-kinds-synchronization.html","158":"158-embedded-message-queue.html","159":"159-embedded-pipe-shared-memory.html","160":"160-embedded-semaphore-mutex.html"};
  var CC={"154":"#1E88E5","155":"#F2C14E","156":"#34C759","158":"#A78BFA","159":"#22C3B8","160":"#E879C7","hub":"#F5F7FC"};
  var N={
    hub:{x:380,y:248,w:170,card:"hub",lab:"插隊 ↔ 不可分割",role:"全系列主線。嵌入式系統裡總有東西會『插隊』進你正在跑的程式（搶佔、硬體中斷、signal handler）。只要有插隊、而關鍵動作（讀-改-寫）不是一步完成，共享狀態就會算錯。三張卡都在處理這同一個病——解藥只有一種形狀：讓關鍵動作『不可分割』（變數層=原子性 sig_atomic_t，程式區段層=互斥 臨界區+mutex，極端=關中斷擋掉插隊）。"},
    n1:{x:110,y:70,w:150,card:"154",lab:"排程器=協調者",role:"排程器自己不做事，只反覆決定『這一刻 CPU 給誰』。由三個設計決策定義：演算法、搶佔、context switch。"},
    n2:{x:150,y:160,w:86,card:"154",lab:"搶佔 preemption",role:"更急的任務可打斷正在跑的——這讓最高優先任務的反應延遲=0，但也意味著『任何任務都可能在半途被打斷』，是臨界區需要保護的根本原因。"},
    n3:{x:92,y:250,w:150,card:"154",lab:"context switch",role:"被打斷的任務，整組暫存器存進 TCB、之後再還原。搶佔越頻繁，這種純開銷越多。"},
    n4:{x:648,y:70,w:150,card:"155",lab:"signal=軟體中斷",role:"作業系統送給 process 的『軟體中斷』：時機不可控，但反應可事先登記（sigaction 登記 / kill 送 / handler 處理）。"},
    n5:{x:650,y:162,w:120,card:"155",lab:"handler 插隊",role:"signal 一到，handler 插進主程式跑。這正是『插隊』的軟體版——若和主程式共改一個變數，就會遺失更新。"},
    n6:{x:656,y:252,w:140,card:"155",lab:"sig_atomic_t",role:"把會被 handler 插隊存取的共享變數宣告成原子，保證對它的存取不可分割。這是『不可分割』在變數層的藥。"},
    n7:{x:560,y:70,w:116,card:"155",lab:"ITIMER 三鐘",role:"自動替你按門鈴：REAL 量牆上時鐘、VIRTUAL 量自己在 CPU 跑、PROF 量自己+核心替你做。『時間』不只一種。"},
    n8:{x:380,y:430,w:104,card:"156",lab:"同步兩類",role:"解同步題的第一刀：怕打架（並行讀寫）=資源同步；怕順序（要等狀態）=活動同步。拿錯工具正是同步 bug 的根因。"},
    n9:{x:214,y:360,w:168,card:"156",lab:"資源同步 臨界區+mutex",role:"把讀-改-寫包進臨界區、一次一人（互斥）。這是『不可分割』在程式區段層的藥，對應 sig_atomic_t 在變數層的角色。"},
    n10:{x:548,y:360,w:168,card:"156",lab:"活動同步 等待+喚醒",role:"不是怕打架而是怕順序：先到的 block 等待，狀態到齊那刻一起喚醒（集合發車 / barrier）。"},
    n11:{x:120,y:432,w:96,card:"156",lab:"關中斷",role:"單處理器上直接關中斷=擋掉所有插隊來護臨界區。副作用：等於暫時凍結排程器，連高優先任務也上不來——把同步和排程綁在一起。"},
    n12:{x:646,y:432,w:160,card:"158",lab:"訊息佇列 生產者-消費者",role:"卡158。有界佇列被生產者放、消費者取——同時用到兩類同步的『實例』：緩衝區被雙方同碰=資源同步；滿了送方等位、空了收方等料（兩張等待清單）=活動同步。它是把卡156抽象分類變具體的教材，也是反壓/解耦的骨架。"},
    n13:{x:300,y:505,w:140,card:"159",lab:"pipe byte-stream",role:"卡159。IPC 水管：無結構 byte stream（送 5 ≠ 收 5、只 FIFO、無優先序），附贈活動同步（空擋讀/滿擋寫），可用 select 做不忙等的非同步等待（接回卡155）。"},
    n14:{x:520,y:505,w:160,card:"159",lab:"共享記憶體 自備同步",role:"卡159。最快的 IPC：直接讀寫同一塊、不 copy，但零附贈同步——資源同步整碗還你，要自備 semaphore/mutex（接回卡156）。『IPC 光譜』最快卻最裸的一端。"},
    n15:{x:232,y:252,w:132,card:"160",lab:"號誌 semaphore",role:"卡160。同步的最小積木：一個值＋acquire/release。初始值設 1＝當『鎖』(互斥/資源同步)、設 0＝當『信號』(等待/活動同步)——同一機制、初始值決定一切。mutex＝加擁有權的 binary，才有遞迴鎖/刪除安全/避免『優先序反轉』協定(接回卡154優先序)。156/158/159 都在用的那顆原子。"}
  };
  var E=[
    ["n2","hub","搶佔=打斷的一種"],["n5","hub","handler=插隊"],
    ["n6","hub","藥：原子性"],["n9","hub","藥：互斥"],
    ["n2","n9","搶佔讓臨界區會被打斷→要互斥"],
    ["n5","n9","handler插隊=資源同步最小案例"],
    ["n6","n9","原子性↔互斥：同病不同藥"],
    ["n11","n2","關中斷=凍結排程器→壓住搶佔"],
    ["n4","n2","中斷是插隊的來源"],
    ["n1","n2",""],["n2","n3",""],
    ["n4","n5",""],["n5","n6",""],["n4","n7",""],
    ["n8","n9",""],["n8","n10",""],["n9","n11",""],
    ["n12","n9","佇列緩衝區→資源同步"],["n12","n10","兩張等待清單→活動同步"],["n12","n8","訊息佇列=兩類同步的實例"],
    ["n13","n12","同 IPC·都附贈活動同步"],["n13","n4","select→非同步免 busy-wait"],
    ["n14","n9","最快但自備互斥"],["n14","n12","無 copy vs copy 開銷"],
    ["n15","n9","init=1→鎖=互斥"],["n15","n10","init=0→信號=等待"],["n15","n2","priority inversion↔優先序搶佔"],["n15","hub","同步的最小積木"]
  ];
  var eG=document.getElementById("cm157-edges");
  var nG=document.getElementById("cm157-nodes");
  var read=document.getElementById("cm157-read");
  var sel=null;
  function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;");}
  function neigh(id){var r={};for(var i=0;i<E.length;i++){if(E[i][0]===id)r[E[i][1]]=1;if(E[i][1]===id)r[E[i][0]]=1;}return r;}
  function draw(){
    var nb=sel?neigh(sel):null;
    var eh="";
    for(var i=0;i<E.length;i++){
      var a=N[E[i][0]],b=N[E[i][1]],lab=E[i][2];
      var hot=sel&&(E[i][0]===sel||E[i][1]===sel);
      var col=hot?(CC[a.card]==="#F5F7FC"?"#F5F7FC":CC[a.card]):"#273155";
      var op=sel?(hot?1:0.18):0.5;
      eh+='<line x1="'+a.x+'" y1="'+a.y+'" x2="'+b.x+'" y2="'+b.y+'" stroke="'+col+'" stroke-width="'+(hot?2.6:1.4)+'" stroke-opacity="'+op+'"/>';
      if(hot&&lab){
        var mx=(a.x+b.x)/2, my=(a.y+b.y)/2;
        eh+='<rect x="'+(mx-lab.length*6.4-6)+'" y="'+(my-11)+'" width="'+(lab.length*12.8+12)+'" height="20" rx="5" fill="#0F1535" stroke="'+col+'" stroke-opacity="0.6"/>';
        eh+='<text x="'+mx+'" y="'+(my+3)+'" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="10" font-weight="700">'+esc(lab)+'</text>';
      }
    }
    eG.innerHTML=eh;
    var nh="";
    for(var k in N){
      var o=N[k], c=CC[o.card];
      var active=!sel||k===sel||(nb&&nb[k]);
      var op2=active?1:0.28;
      var isSel=(k===sel);
      var fill=(o.card==="hub")?"#2A3357":(o.card==="154"?"#122A44":(o.card==="155"?"#2A2410":(o.card==="158"?"#241A3A":(o.card==="159"?"#0E2E2B":(o.card==="160"?"#2E1830":"#13341F")))));
      nh+='<g style="cursor:pointer" data-id="'+k+'" opacity="'+op2+'">';
      nh+='<rect x="'+(o.x-o.w/2)+'" y="'+(o.y-16)+'" width="'+o.w+'" height="32" rx="9" fill="'+fill+'" stroke="'+c+'" stroke-width="'+(isSel?3:1.8)+'"/>';
      nh+='<text x="'+o.x+'" y="'+(o.y+5)+'" text-anchor="middle" fill="'+(o.card==="hub"?"#F5F7FC":c)+'" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">'+esc(o.lab)+'</text>';
      nh+='</g>';
    }
    nG.innerHTML=nh;
    var grp=nG.querySelectorAll("g[data-id]");
    for(var j=0;j<grp.length;j++){grp[j].onclick=function(){sel=this.getAttribute("data-id");draw();};}
    if(!sel){
      read.innerHTML='<span style="color:#8892b0">點任一節點，看它在做什麼、連到哪些別的概念（線上會標關係）。先點中央 <b style="color:#F2C14E">「插隊 ↔ 不可分割」</b>看貫穿三卡的主線。</span>';
    }else{
      var o=N[sel];
      var badge=(o.card==="hub")?'<b style="color:#F2C14E">主線</b>':'<b style="color:'+CC[o.card]+'">卡'+o.card+'</b>';
      var link=(o.card!=="hub")?' · <a href="'+HREF[o.card]+'" style="color:'+CC[o.card]+';font-weight:700">進入卡'+o.card+' →</a>':'';
      read.innerHTML=badge+' <b>'+esc(o.lab)+'</b>'+link+'<br><span style="color:#C8D0E8">'+esc(o.role)+'</span>';
    }
  }
  document.getElementById("cm157-spine").onclick=function(){sel="hub";draw();};
  document.getElementById("cm157-reset").onclick=function(){sel=null;draw();};
  draw();
})();
</script>
<figcaption>↑ <strong>可點的知識概念圖</strong>：藍＝卡154（排程）、黃＝卡155（signal/timer）、綠＝卡156（同步），中央白框是貫穿三卡的主線。點任一節點，會高亮它的跨卡連線（線上標出關係，例如「handler插隊=資源同步最小案例」），下方讀數顯示它的角色並給一個「進入該卡」的連結。先點中央看主線，再點各節點看它怎麼掛上這條線。<span class="en">Clickable concept map: blue = card 154 (scheduling), amber = 155 (signal/timer), green = 156 (synchronization); the white center box is the spine threading all three. Click any node to light up its cross-card edges (labeled with the relation, e.g. "handler cut-in = smallest case of resource sync"); the readout shows the node's role and a link into its card. Start with the center for the spine, then click nodes to see how each hangs on it.</span></figcaption>
</figure>

**概念 → 哪張卡 → 它回答的問題**——同一條線上的概念，各自回答一個小問題：

| 概念 Concept | 卡 | 它回答的問題 | 在主線上的角色 |
|---|---|---|---|
| 排程器＝協調者 | 154 | CPU 這一刻給誰？ | 定義「插隊」的來源之一（搶佔） |
| 搶佔 preemption | 154 | 更急的來了能插隊嗎？ | **病**：任何任務都可能被半途打斷 |
| context switch | 154 | 換人怎麼不弄丟現場？ | 插隊的代價（純開銷） |
| signal＝軟體中斷 | 155 | 不定時的事件怎麼程式化？ | 另一個「插隊」來源（軟體版） |
| handler 插隊 | 155 | 為什麼非同步容易錯？ | **病**：handler 插進主程式 |
| `sig_atomic_t` | 155 | 共享變數怎麼不被插壞？ | **藥**：不可分割（變數層） |
| 資源同步：臨界區＋mutex | 156 | 怎麼安全存取共享資料？ | **藥**：不可分割（程式區段層） |
| 活動同步：等待＋喚醒 | 156 | 怎麼等狀態到齊才走？ | 另一類問題（怕順序，非怕打架） |
| 關中斷 | 156 | 怎麼極端地擋掉插隊？ | 藥的極端版，代價＝凍結排程器 |
| 訊息佇列 生產者-消費者 | 158 | 兩個 task 怎麼安全又有序地傳資料？ | **實例**：一個結構同時用到兩類同步（緩衝區=資源、兩張等待清單=活動） |
| pipe byte-stream | 159 | 要簡單串流、不要訊息結構時用什麼？ | **IPC 光譜**中段：附贈活動同步，但 byte stream 無邊界 |
| 共享記憶體 自備同步 | 159 | 要最快、又願意自己扛同步時用什麼？ | **IPC 光譜**最快端：零附贈同步，資源同步整碗還你 |
| 號誌 semaphore | 160 | 互斥和同步底下共用的那塊積木是什麼？ | **原子**：init=1→鎖(互斥)、init=0→信號(同步)；mutex 加擁有權→避免優先序反轉 |

**基礎／應用卡（刻意不畫進主線圖）**——下面這幾張是嵌入式系統的基礎建設與應用模式。它們**沒有畫成上面那張主線 SVG 的節點**，是刻意的：主線圖只畫「插隊是病／不可分割是藥」這條論述，硬塞進去會稀釋主線、讓圖變成「什麼都連什麼」的雜訊。它們改用交叉連結（`[[ ]]`）接回主線，在這張表裡索引：

| 概念 Concept | 卡 | 它回答的問題 | 與主線的關係 |
|---|---|---|---|
| 開發模型＋BSP | 161 | host 開發、target 執行，中間怎麼接？ | **基礎**：把「會變的（綁板子的）」隔離在 BSP；跨編譯／image 組裝 |
| I/O 子系統 | 162 | 怎麼讓「換裝置、app 不動」？ | **基礎**：抽象層＋三張表；CPU 參與度光譜 programmed→interrupt→DMA 接回 155 |
| 動態記憶體 | 163 | 「還剩很多」為何還 malloc 失敗？ | **基礎**：破碎（external/internal）；heap＋allocation array 互補；pool 用 counting、metadata 用 mutex（接回 160） |
| 怎麼「等」communication | 164 | 等的時候 CPU 空不空轉？ | **應用**：busy-wait vs select（接回 155 門鈴）；barrier＝semaphore init-0（接回 160/156）；ISR 只能當 producer |
| 拆 task＋process/thread | 165 | 怎麼把程式拆成多支 task？選隔離還是共享？ | **設計**：按相依/重疊拆（非按 I/O）；process 隔離 vs thread 共享（thread 共享→接回 156 race）；zombie/orphan |
| task API 工具組 | 166 | 拆好後怎麼寫出來？ | **實作**：process 組 fork/wait/nice/exec vs thread 組 pthread_create/join/detach/exit（對照 fork↔create·wait↔join）；fork-then-exec＝shell 模型 |

**Lab 實戰卡（動手做，呼應概念卡）**——把概念落到板子上的手感版：

| Lab 實戰 | 卡 | 練什麼 | 呼應概念卡 |
|---|---|---|---|
| 開發/燒錄實戰 | 167 | host↔target 怎麼接、建 image、燒錄 | **161**：開發期 NFS vs 部署期 TFTP＋U-Boot；patch＝BSP；uImage＝kernel＋U-Boot 包裝；cross-toolchain |
| 周邊驅動實戰 | 168 | 一支 driver 控制多周邊 | **162**：menuconfig→.ko→insmod（driver table 多一列）→open/ioctl/close；ioctl command 分流＋為何打包成 struct |
| 網路 socket 實戰 | 169 | socket client/server | **164**＋165/166：server 被動 bind-listen-accept vs client 主動 connect；單→多 client 用 fork/pthread（manager-worker） |

::: en
**Concept → which card → the question it answers.** Concepts on the same line each answer a small question: scheduler-as-coordinator (154, "who gets the CPU now?", a source of cutting-in via preemption); preemption (154, "may a more urgent task cut in?", the *disease* — any task can be interrupted mid-run); context switch (154, "how to switch without losing state?", the cost of cutting-in); signal-as-software-interrupt (155, "how to program unpredictable events?", another cutting-in source); handler cut-in (155, "why is async bug-prone?", the *disease*); sig_atomic_t (155, "how not to corrupt a shared variable?", the *cure* at the variable level); resource sync / critical section + mutex (156, "how to access shared data safely?", the *cure* at the code-region level); activity sync / wait + wake (156, "how to wait until a state is ready?", a different class — ordering, not clashing); disabling interrupts (156, "how to block cutting-in in the extreme?", the extreme cure, cost = freezing the scheduler).
:::

::: src
出處 Source：本卡為前三張卡 <code>[[154-embedded-scheduler-preemptive-priority]]</code>、<code>[[155-embedded-signal-timer]]</code>、<code>[[156-embedded-two-kinds-synchronization]]</code> 的統整圖，底層概念之引據同為 NYCU 嵌入式作業系統 OCW（106 學年度・黃育綸）Lec07–08、Lec18、Lec22。「插隊=病／不可分割=藥」這條貫穿三卡的主線、概念圖的節點-連線結構、以及導航流程圖，為作者原創統整與教學設計，非講義原結構。This card is a synthesis map of the three prior cards; the underlying concepts are cited to the same NYCU Embedded-OS OCW lectures. The "cutting-in = disease / indivisibility = cure" spine, the node-edge structure of the map, and the navigation flowchart are the author's own synthesis and pedagogy, not the lecture's structure.
:::

## 為什麼重要 · Why it matters

**一張概念圖的價值，不在它畫了幾個節點，而在它畫了哪幾條線。** 三張卡各自都站得住，但把它們擺在一起、問「它們共用什麼？」，才看得到那條別人常漏掉的主線：**插隊是病、不可分割是藥**。有了這條線，你再遇到任何嵌入式並行題，不必從頭回想是哪一章，而是先問三刀——「誰先上 CPU？」（排程）、「不定時的事件怎麼接？」（signal/timer）、「碰同一份資料 / 要等狀態？」（同步）。下面這張流程圖就是把這三刀畫成導航。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 360" width="100%" role="img" aria-label="導航流程圖：遇到嵌入式並行/時序問題，先問是不是在爭 CPU/反應時間(→卡154排程)、是不是不定時外部事件要登記反應(→卡155 signal/timer)、是不是多方碰同一資料或要等狀態(→卡156同步，其中怕打架=資源同步、怕順序=活動同步)。">
<rect x="0" y="0" width="720" height="360" rx="16" fill="#0F1535"/>
<text x="360" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">導航：遇到問題，走哪張卡？</text>
<text x="360" y="50" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">which card for your problem — ask three cuts</text>
<!-- 起點 -->
<rect x="285" y="66" width="150" height="38" rx="10" fill="#2A3357" stroke="#F5F7FC" stroke-width="2"/>
<text x="360" y="90" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">嵌入式並行/時序問題</text>
<!-- Q1 -->
<path d="M360 104 L360 126" stroke="#8892b0" stroke-width="2" marker-end="url(#fa)"/>
<rect x="60" y="128" width="200" height="54" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="160" y="150" text-anchor="middle" fill="#1E88E5" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">在爭 CPU／要反應夠快？</text>
<text x="160" y="170" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">誰先上、能不能插隊</text>
<rect x="260" y="128" width="200" height="54" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="360" y="150" text-anchor="middle" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">不定時外部事件？</text>
<text x="360" y="170" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">要事先登記『響時做什麼』</text>
<rect x="460" y="128" width="200" height="54" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="560" y="150" text-anchor="middle" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">多方碰同一資料／等狀態？</text>
<text x="560" y="170" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">共享、或要等某件事先完成</text>
<path d="M360 126 L160 128" stroke="#1E88E5" stroke-width="1.6" fill="none"/>
<path d="M360 126 L560 128" stroke="#34C759" stroke-width="1.6" fill="none"/>
<!-- 卡結果 -->
<path d="M160 182 L160 206" stroke="#1E88E5" stroke-width="2" marker-end="url(#fa)"/>
<rect x="70" y="208" width="180" height="40" rx="9" fill="#0F1535" stroke="#1E88E5" stroke-width="2"/>
<text x="160" y="233" text-anchor="middle" fill="#1E88E5" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">→ 卡154 排程</text>
<path d="M360 182 L360 206" stroke="#F2C14E" stroke-width="2" marker-end="url(#fa)"/>
<rect x="270" y="208" width="180" height="40" rx="9" fill="#0F1535" stroke="#F2C14E" stroke-width="2"/>
<text x="360" y="233" text-anchor="middle" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">→ 卡155 signal/timer</text>
<path d="M560 182 L560 206" stroke="#34C759" stroke-width="2" marker-end="url(#fa)"/>
<rect x="470" y="208" width="180" height="40" rx="9" fill="#0F1535" stroke="#34C759" stroke-width="2"/>
<text x="560" y="233" text-anchor="middle" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">→ 卡156 同步</text>
<!-- 同步再分一刀 -->
<path d="M560 248 L560 268" stroke="#34C759" stroke-width="2" marker-end="url(#fa)"/>
<rect x="400" y="270" width="130" height="66" rx="9" fill="#16351F" stroke="#34C759" stroke-width="1.6"/>
<text x="465" y="292" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">怕打架？</text>
<text x="465" y="310" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">並行讀寫同一份</text>
<text x="465" y="327" text-anchor="middle" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="10" font-weight="700">→ 資源同步 mutex</text>
<rect x="545" y="270" width="140" height="66" rx="9" fill="#16351F" stroke="#34C759" stroke-width="1.6"/>
<text x="615" y="292" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">怕順序？</text>
<text x="615" y="310" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">要等狀態到齊</text>
<text x="615" y="327" text-anchor="middle" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="10" font-weight="700">→ 活動同步 等待喚醒</text>
<defs><marker id="fa" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#8892b0"/></marker></defs>
</svg>
<figcaption>↑ <strong>導航流程圖（三刀）</strong>：拿到一個嵌入式並行/時序問題，先問它在爭什麼。<strong>爭 CPU／要反應快</strong>→排程（卡154）；<strong>不定時外部事件、要登記反應</strong>→signal/timer（卡155）；<strong>多方碰同一份資料 or 要等狀態</strong>→同步（卡156），再切一刀：<strong>怕打架</strong>（並行讀寫）用資源同步（mutex），<strong>怕順序</strong>（等狀態到齊）用活動同步（等待＋喚醒）。這三刀就是上面概念圖那條主線的實用版。<span class="en">Navigation flowchart (three cuts): given an embedded concurrency/timing problem, ask what it contends for. Contending for CPU / needing fast response → scheduling (154); unpredictable external events needing a registered reaction → signal/timer (155); multiple parties touching the same data or waiting for a state → synchronization (156), then one more cut: fear a clash (concurrent read/write) → resource sync (mutex); fear an ordering (wait until ready) → activity sync (wait + wake). The three cuts are the practical form of the concept map's spine.</span></figcaption>
</figure>

**概念圖也是一種學習診斷。** 如果你能對著這張圖，從任一節點講出它連到的其他節點「為什麼連」（例如為什麼 `sig_atomic_t` 和 mutex 連在一起、為什麼關中斷會連到搶佔），那代表你真的把三張卡接起來了，而不只是分別背過。反過來，哪條線你講不出來，就是你該回去重讀的那張卡——這比「從頭再看一遍」精準得多。

::: en
**A concept map is also a learning diagnostic.** If, facing this map, you can say *why* any node connects to its neighbors (why `sig_atomic_t` links to mutex, why disabling interrupts links to preemption), you have truly joined the three cards rather than memorized them separately. Conversely, whichever edge you cannot explain is exactly the card to re-read — far more precise than "read it all again." The value of a concept map lies not in how many nodes it draws but in which edges: three cards each stand alone, but placing them together and asking "what do they share?" reveals the often-missed spine — cutting-in is the disease, indivisibility the cure. With that line, any future embedded concurrency problem reduces to three cuts (who gets the CPU? how to catch unpredictable events? sharing data / waiting for a state?), drawn as the navigation flowchart above.
:::

::: src
出處 Source：統整與教學設計（主線論述、概念圖結構、導航流程圖、以概念圖做學習診斷之方法）為作者原創；底層機制引據 NYCU 嵌入式作業系統 OCW（106・黃育綸）Lec07–08、Lec18、Lec22，詳見卡154/155/156 各自之出處欄。The synthesis and pedagogy (the spine argument, the map structure, the navigation flowchart, and using the map as a learning diagnostic) are the author's; underlying mechanisms are cited to the same NYCU Embedded-OS OCW lectures, detailed in the source blocks of cards 154/155/156.
:::

## 練習題 · Practice

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz157" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：把三卡接起來</div>
<div id="qz157-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz157-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz157-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="一個主程式用 counter 記錄事件次數，有個 signal handler 在事件到時做 counter++。主程式有時也會讀改 counter。這題在概念圖上是哪一條『跨卡』連線？要用什麼藥？";
  var OPT=["卡155 handler插隊 ↔ 卡156 資源同步；藥＝把 counter 原子化（sig_atomic_t）/包進臨界區","卡154 搶佔 ↔ 卡156 活動同步；藥＝等待+喚醒(barrier)","卡155 ITIMER ↔ 卡154 context switch；藥＝換更快的 timer","純卡154 問題；藥＝改用非搶佔式排程"]; var ANS=0;
  var EXP="【正解】A。handler 會插進主程式(卡155 的『handler 插隊』)，而主程式和 handler 共改同一個 counter(讀-改-寫)——這正是『資源同步最小案例』(卡156)，連線標的就是這條。藥是讓對 counter 的存取不可分割：變數層宣告 volatile sig_atomic_t，或把讀改寫包進臨界區。這不是『等狀態到齊』(活動同步)，所以 barrier 不對；也不是排程演算法能解的。";
  var qEl=document.getElementById("qz157-q"), oEl=document.getElementById("qz157-opts"), eEl=document.getElementById("qz157-exp");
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
<figcaption>↑ 點一個選項即時對錯＋解析。答得出「這是 handler插隊↔資源同步、藥是原子化」，就代表你讀的是概念圖那條線，不是三張孤立的卡。<span class="en">Click for instant feedback; answering "this is handler-cut-in ↔ resource-sync, cure = atomicity" means you are reading the map's spine, not three isolated cards.</span></figcaption>
</figure>

## 一句話帶走 · One line to take away

**排程、signal/timer、同步看似三題，其實一條線：系統裡總有東西會『插隊』進你正在跑的程式（搶佔、中斷、handler），只要關鍵動作不是一步完成，共享狀態就會壞——解藥永遠是『不可分割』（變數層的原子性、區段層的互斥，極端時關中斷）。遇到新問題先問三刀：爭 CPU？接外部事件？碰共享資料／等狀態？**

::: en
**Scheduling, signal/timer, and synchronization look like three topics but are one line: something always cuts into your running program (preemption, interrupts, handlers), and whenever the critical action isn't a single step, shared state breaks — the cure is always *indivisibility* (atomicity at the variable level, mutual exclusion at the region level, disabling interrupts in the extreme). On any new problem, ask three cuts: contending for CPU? catching external events? touching shared data / waiting for a state?**
:::
