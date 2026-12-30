---
id: "162"
slug: embedded-io-subsystem
tag: 嵌入式作業系統
title: "I/O 子系統：一層抽象讓『換裝置、app 不動』——三張表，與搬資料的 CPU 參與度光譜"
title_en: "The I/O Subsystem: One Abstraction So 'Swap the Device, the App Doesn't Change' — Three Tables, and the CPU-Involvement Spectrum"
title_short: I/O 子系統
summary: 我的統整觀點：I/O 子系統的核心是一層抽象——在 app 和千百種裝置之間插一層，讓 app 只用一套 uniform API（create/open/read/write/close/ioctl）講話，底層裝置或 driver 換掉時 app 完全不動（網路卡被雷打壞、換一張別家的，叫車程式不用重編）。這層抽象靠三張表撐起來：①uniform API（每個 driver 都要掛上的窄介面）②driver table（把 uniform 的 write 對應到某個 driver 真正的 write 函式；裝 driver＝加一列）③device table（同一個 driver 的多個 virtual instance，如 TTY0/TTY1，各自記自己的狀態）。「怎麼跟裝置講話」又分兩個子問題：定址（port-mapped vs memory-mapped，base+offset）與搬資料時的 CPU 參與度光譜（programmed I/O 全程盯著→interrupt 事件來才理→DMA 幾乎不管，交給 DMA 控制器，但速度卡在記憶體/IO 較慢的那邊）。裝置本身還分 character（一次一 byte、無結構）vs block（一次一塊、要補 padding）兩種脾氣。
summary_en: "My unifying view: the heart of the I/O subsystem is one abstraction — a layer between the app and myriad devices so the app speaks only a uniform API (create/open/read/write/close/ioctl), and when the underlying device or driver is swapped the app doesn't change at all (a NIC fried by lightning, replaced by another brand, and the ride-hailing app needs no recompile). That abstraction stands on three tables: (1) the uniform API (the narrow interface every driver must plug into); (2) the driver table (maps the uniform write to some driver's actual write function; installing a driver = adding a row); (3) the device table (multiple virtual instances of one driver, e.g. TTY0/TTY1, each keeping its own state). 'How to talk to a device' splits in two: addressing (port-mapped vs memory-mapped, base+offset) and the CPU-involvement spectrum when moving data (programmed I/O watches the whole time → interrupt handles only when the event arrives → DMA barely intervenes, handing it to a DMA controller, though speed is bounded by the slower of memory/IO). Devices themselves come in two temperaments: character (one byte at a time, unstructured) vs block (one block at a time, needing padding)."
links: [161-embedded-dev-model-bsp, 155-embedded-signal-timer, 159-embedded-pipe-shared-memory, 163-embedded-memory]
---

## 是什麼 · What it is

**I/O 子系統的核心是一層抽象：把『會變的裝置細節』擋在 app 外面。** 同樣講「I/O」，角色不同、意思不同：寫 **app** 的人想的是「open 一個裝置 → read/write → close」；寫 **OS** 的人要做的是「收到 I/O request → 找到那顆實體裝置 → 綁對的 driver → 把 request 交給 driver → driver 去跟裝置互動」。I/O 子系統就是夾在中間、把這兩邊接起來又隔開來的那一層。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 300" width="100%" role="img" aria-label="I/O 子系統抽象:上面 Application 用 uniform API,中間 I/O 子系統(IKARI 守三張表),下面各種 device driver 與實體裝置;換 driver 上層 app 不動。">
<rect x="0" y="0" width="700" height="300" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">I/O 子系統＝app 與裝置之間的抽象層</text>
<!-- app 層 -->
<rect x="60" y="48" width="580" height="40" rx="8" fill="#182046" stroke="#1E88E5" stroke-width="1.5"/>
<text x="350" y="72" text-anchor="middle" fill="#7FB8F0" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">Application：只用 uniform API（open / read / write / close / ioctl）</text>
<!-- 子系統層 -->
<rect x="60" y="104" width="580" height="64" rx="8" fill="#2A1838" stroke="#E879C7" stroke-width="2"/>
<text x="350" y="126" text-anchor="middle" fill="#E879C7" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">I/O 子系統（抽象層）· 三張表</text>
<text x="350" y="148" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">uniform API ＋ driver table（API→真正的 driver 函式）＋ device table（virtual instance 狀態）</text>
<image href="../assets/acro-ikari.png" x="300" y="150" width="46" height="56"/>
<!-- driver 層 -->
<g font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700" text-anchor="middle">
<rect x="70" y="212" width="150" height="46" rx="8" fill="#16351F" stroke="#34C759"/><text x="145" y="232" fill="#34C759">TTY driver</text><text x="145" y="250" fill="#8892b0" font-size="10">終端機</text>
<rect x="275" y="212" width="150" height="46" rx="8" fill="#16351F" stroke="#34C759"/><text x="350" y="232" fill="#34C759">NIC driver</text><text x="350" y="250" fill="#8892b0" font-size="10">網路卡(可換廠牌)</text>
<rect x="480" y="212" width="150" height="46" rx="8" fill="#16351F" stroke="#34C759"/><text x="555" y="232" fill="#34C759">LCD driver</text><text x="555" y="250" fill="#8892b0" font-size="10">螢幕</text>
</g>
<g stroke="#8892b0" stroke-width="1.5"><line x1="350" y1="88" x2="350" y2="104"/><line x1="145" y1="168" x2="145" y2="212"/><line x1="350" y1="168" x2="350" y2="212"/><line x1="555" y1="168" x2="555" y2="212"/></g>
<text x="350" y="284" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">↑ 換掉任一 driver／裝置（例如 NIC 壞了換別家），上層 app 一行都不用改</text>
</svg>
<figcaption>↑ <strong>I/O 子系統＝抽象層</strong>：上層 <strong>app</strong> 只用一套 <strong>uniform API</strong>（open/read/write/close/ioctl）；中間 <strong>I/O 子系統</strong>（<strong>IKARI</strong> 守三張表）把 app 的呼叫對應到下層正確的 <strong>device driver</strong>。好處：換掉任一 driver 或實體裝置（例如網路卡被雷打壞、換一張別家的），上層 app <strong>一行都不用改、不用重編</strong>。這跟 <code>[[161-embedded-dev-model-bsp]]</code> 的 BSP 是同一招——把「會變的」隔離起來。<span class="en">The I/O subsystem is an abstraction layer: apps use one uniform API (open/read/write/close/ioctl); the subsystem (IKARI keeps three tables) maps app calls to the correct device driver below. Payoff: swap any driver or physical device (a NIC fried by lightning, replaced by another brand) and the app needs no change, no recompile — the same move as the BSP in card 161: isolate what changes.</span></figcaption>
</figure>

**撐起抽象的三張表**——I/O 子系統這一節的重點，就是這三張表：

| 表 | 做什麼 | 關鍵 |
|---|---|---|
| ① uniform API（narrow interface） | 每個 driver 都要實作同一組介面 | create/open/read/write/close/**ioctl**（裝置專屬控制的逃生口） |
| ② **driver table** | 把 uniform 的 `write` 對應到某 driver 真正的 `write` 函式 | 裝 driver＝加一列；app 呼叫 `write` 時查這張表找到真函式 |
| ③ **device table** | 同一 driver 的多個 **virtual instance**（如 TTY0、TTY1） | 每個 instance 各記自己的狀態；都 refer 到同一個 driver |

> 我的統整：**driver table 答「這個 API 實際是誰做」，device table 答「這一份工作是哪個 instance 的」。** 你在終端機開了兩個分頁 TTY0、TTY1，它們共用同一個 TTY driver（driver table 指同一份函式），但各自的游標位置、緩衝內容不同（device table 各記各的狀態）——所以你在 TTY1 編譯的錯誤訊息不會跑到 TTY0 去。`ioctl` 則是 uniform API 裡留給「裝置專屬控制」的逃生口（LCD 要你畫、keypad 要你讀、7-段顯示要你點哪一槓，控制指令天差地遠，塞不進統一的 read/write，就走 ioctl）。

::: en
**The driver table answers "who actually does this API," the device table answers "which instance this job belongs to."** Open two terminal tabs TTY0 and TTY1: they share one TTY driver (the driver table points to the same functions), but each has its own cursor and buffer (the device table keeps separate state) — so a compile error in TTY1 doesn't appear in TTY0. `ioctl` is the uniform API's escape hatch for device-specific control (an LCD wants you to draw, a keypad to read, a 7-segment which bar to light — controls too different for a unified read/write, so they go through ioctl).
:::

::: src
出處 Source：NYCU 嵌入式作業系統 OCW（106 學年度・黃育綸）Lec05「I/O Subsystem」為機制與術語之引據（I/O 對 app vs OS 的不同定義、I/O 子系統＝抽象層、uniform/narrow API create/open/read/write/close/ioctl、driver table、device table 與 virtual instance、port-mapped vs memory-mapped I/O、base+offset、DMA 與其速度受 memory/IO/DMA 三者影響、character vs block device、block 的 padding 與 deferred write、NIC 自適應封包故不歸類 char/block、driver porting implementation-dependent）。「抽象層＝把會變的擋在 app 外、靠三張表實現；換裝置 app 不動；CPU 參與度光譜 programmed→interrupt→DMA」之統整軸為作者原創教學設計，語意與講義一致。Cited for the mechanisms/terms; the "abstraction = isolate change via three tables; swap-device-app-unchanged; CPU-involvement spectrum" framing is the author's synthesis, faithful to the lecture.
:::

---

**動手玩：換 driver，app 的呼叫一個字都沒改**——

<figure class="lesson-hero" style="margin:10px 0">
<div id="iod162" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：uniform write() 怎麼經 driver table 找到真函式</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: the app's write() is fixed; swapping the NIC only changes the driver-table row</div>
<div style="font-family:monospace;font-size:13px;background:#182046;border:1px solid #1E88E5;border-radius:8px;padding:9px;margin-bottom:8px">App（固定不變）：<b style="color:#7FB8F0">write(nic_fd, data)</b></div>
<div id="iod162-route" style="text-align:center;font-size:13px;margin:8px 0;min-height:24px"></div>
<div id="iod162-driver" style="font-family:monospace;font-size:13px;background:#16351F;border:1px solid #34C759;border-radius:8px;padding:9px;margin-bottom:8px"></div>
<div id="iod162-read" style="font-size:13px;margin:8px 2px;min-height:40px;line-height:1.6;background:#1A2140;border-radius:8px;padding:9px"></div>
<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">
<button type="button" id="iod162-write" style="flex:1;min-width:130px;padding:9px;border:none;border-radius:8px;background:#1E88E5;color:#F5F7FC;font-weight:700;cursor:pointer">App 呼叫 write() ▶</button>
<button type="button" id="iod162-swap" style="flex:1;min-width:130px;padding:9px;border:none;border-radius:8px;background:#F2C14E;color:#0F1535;font-weight:700;cursor:pointer">網路卡壞了，換一張 🔁</button>
</div>
</div>
<script>
(function(){
  var drivers=["realtek","3com"]; var di=0;
  var route=document.getElementById("iod162-route");
  var drv=document.getElementById("iod162-driver");
  var read=document.getElementById("iod162-read");
  function show(){ drv.innerHTML='driver table：<b style="color:#80E0A0">write → '+drivers[di]+'_write()</b>　（目前裝的網路卡 driver）'; }
  function go(animate){
    show();
    if(animate){
      route.innerHTML='<span style="color:#E879C7">↓ 查 driver table…</span>';
      read.innerHTML='App 的 <b style="color:#7FB8F0">write()</b> 呼叫沒變 → I/O 子系統查 driver table → 對應到目前 driver 的 <b style="color:#80E0A0">'+drivers[di]+'_write()</b> → 資料送出。';
    }else{
      route.innerHTML='<span style="color:#8892b0">按「App 呼叫 write()」看它怎麼被路由</span>';
      read.innerHTML='App 永遠只呼叫同一個 <b>write()</b>。底層裝哪張網路卡，只改 driver table 那一列的對應。';
    }
  }
  document.getElementById("iod162-write").onclick=function(){go(true);};
  document.getElementById("iod162-swap").onclick=function(){
    di=(di+1)%drivers.length; show();
    route.innerHTML='<span style="color:#F2C14E">🔁 driver table 改列：write → '+drivers[di]+'_write()</span>';
    read.innerHTML='換成 <b style="color:#F2C14E">'+drivers[di]+'</b> 網路卡：<b>只改了 driver table 這一列</b>。App 的 write() 一個字都沒動——這就是 I/O 子系統抽象的價值。再按一次「App 呼叫 write()」看它改送到新 driver。';
  };
  go(false);
})();
</script>
<figcaption>↑ <strong>動手玩的 driver table 路由</strong>：App 永遠只呼叫同一個 <code>write()</code>；按「換一張網路卡」只會改 driver table 那一列（realtek_write ↔ 3com_write），<strong>app 原始碼一個字都沒改</strong>。再按「App 呼叫 write()」，同一個呼叫就被路由到新的 driver。這就是「換裝置、app 不動」的實作機制。<span class="en">Interactive driver-table routing: the app always calls the same write(); "replace the NIC" only changes one driver-table row (realtek_write ↔ 3com_write), with zero change to app source; calling write() again routes the same call to the new driver — the mechanism behind "swap the device, the app doesn't change."</span></figcaption>
</figure>

---

**搬資料的 CPU 參與度光譜：programmed I/O → interrupt → DMA（§ data transfer）**——同樣把資料搬進／搬出裝置，CPU 要盯多緊？三種做法是一條「CPU 參與度」光譜：

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 250" width="100%" role="img" aria-label="CPU 參與度光譜:programmed I/O(CPU 全程輪詢盯著,最浪費)→interrupt-driven(CPU 去做別的,裝置好了才中斷通知)→DMA(DMA 控制器直接在記憶體與IO間搬,CPU 幾乎不管)。DMA 速度卡在 memory/IO 較慢者。">
<rect x="0" y="0" width="700" height="250" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">搬資料：CPU 要盯多緊？（參與度光譜）</text>
<line x1="60" y1="56" x2="640" y2="56" stroke="#3A4680" stroke-width="2"/>
<text x="80" y="48" fill="#E74238" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">CPU 全程盯（浪費）</text>
<text x="620" y="48" text-anchor="end" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">CPU 幾乎不管（省）</text>
<rect x="40" y="72" width="195" height="150" rx="10" fill="#2A1012" stroke="#E74238" stroke-width="2"/>
<text x="137" y="96" text-anchor="middle" fill="#E74238" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">programmed I/O</text>
<text x="137" y="116" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">輪詢 polling</text>
<text x="137" y="142" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">CPU 一直問</text>
<text x="137" y="162" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">「好了沒？好了沒？」</text>
<text x="137" y="188" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="10">空轉燒 CPU</text>
<rect x="252" y="72" width="195" height="150" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="349" y="96" text-anchor="middle" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">interrupt-driven</text>
<text x="349" y="116" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">中斷驅動</text>
<text x="349" y="142" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">CPU 去做別的</text>
<text x="349" y="162" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">裝置好了才中斷通知</text>
<text x="349" y="188" text-anchor="middle" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="10">＝卡155 的門鈴/插隊</text>
<rect x="464" y="72" width="196" height="150" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="562" y="96" text-anchor="middle" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">DMA</text>
<text x="562" y="116" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">direct memory access</text>
<text x="562" y="142" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">DMA 控制器直接搬</text>
<text x="562" y="162" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">memory↔IO，CPU 不介入</text>
<text x="562" y="188" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="10">但速度卡在較慢的那邊</text>
<text x="350" y="240" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">DMA 的傳輸速度同時受 I/O 速度、記憶體速度、DMA 速度三者牽制——卡在最慢的那個</text>
</svg>
<figcaption>↑ <strong>CPU 參與度光譜</strong>：<strong>programmed I/O</strong>（輪詢）CPU 一直問「好了沒」，空轉最浪費；<strong>interrupt-driven</strong> CPU 先去做別的，裝置好了才用中斷通知（正是 <code>[[155-embedded-signal-timer]]</code> 的門鈴/插隊樣式）；<strong>DMA</strong> 把搬運整個交給 DMA 控制器、CPU 幾乎不介入，但傳輸速度會卡在 I/O／記憶體／DMA <strong>三者裡最慢的那個</strong>（加了 DMA 不保證一定快）。<span class="en">The CPU-involvement spectrum: programmed I/O (polling) has the CPU constantly asking "ready yet?", wasting cycles; interrupt-driven lets the CPU do other work and be notified by an interrupt when ready (exactly card 155's doorbell / cutting-in pattern); DMA hands the whole transfer to a DMA controller with the CPU barely involved, but throughput is bounded by the slowest of I/O / memory / DMA (adding DMA doesn't guarantee speed).</span></figcaption>
</figure>

**裝置的兩種脾氣，與定址的兩種做法**——

| 分類 | 兩種 | 差別 |
|---|---|---|
| 裝置傳輸 | **character**（一次一 byte，無結構；鍵盤、滑鼠、serial） vs **block**（一次一塊 256/512/1024…；硬碟） | block 遇不滿一塊要補 **padding**＋協定標記，或 deferred write 累積（省 padding 但有遺失與多一次 copy 的風險） |
| I/O 定址 | **port-mapped**（I/O 自成位址空間，需特殊 CPU 指令） vs **memory-mapped**（I/O 併進記憶體位址空間，不需特殊指令，但定址空間變大→位址線變多→成本） | 兩者都用 **base + offset** 算最終位址 |

> 註：**網路卡（NIC）不歸 character／block**——它會隨流量自適應封包大小（32／512／1024…）、還自帶一顆處理器，不像「很笨、你說多大就多大」的一般裝置，所以另外處理。

## 為什麼重要 · Why it matters

**I/O 子系統是「把會變的隔離起來」在裝置這一側的實作。** <code>[[161-embedded-dev-model-bsp]]</code> 的 BSP 把「跟板子綁死的」隔離起來；I/O 子系統把「跟裝置綁死的」隔離起來——兩者同一個原則、不同層面。有了這層抽象，寫 app 的人專心寫 app、寫 driver 的廠商專心寫 driver，中間靠 uniform API 這個約定接上。看懂三張表，你就知道「換網路卡 app 不用改」不是魔法，是 driver table 換一列而已。

**CPU 參與度光譜把 I/O 接回整個系列的主線。** interrupt-driven I/O 就是 <code>[[155-embedded-signal-timer]]</code> 的門鈴——不預測何時好、只登記反應，裝置好了用中斷插進來通知。而 DMA 的「速度卡在最慢那個」「多一次 data copy 會崩效能」，又跟 <code>[[159-embedded-pipe-shared-memory]]</code> 的 copy 開銷、<code>[[163-embedded-memory]]</code> 的記憶體速度是同一組權衡。I/O 從來不是孤立章節，它和中斷、記憶體、通訊全綁在一起。

**抽象有成本，不是免費的。** 多一層 indirection（查表、對應）就多一點開銷；嵌入式又資源受限，所以這層抽象要設計得夠薄。這也是為什麼 I/O 子系統的介面是「narrow」（窄）API——介面越小，抽象越便宜、越好移植。工程判斷力在這裡：抽象換來的是「換裝置不改 app」的可維護性，代價是一點點 indirection 開銷，值不值得看你的系統。

::: en
**The I/O subsystem is "isolate what changes" implemented on the device side.** Card 161's BSP isolates what's tied to the board; the I/O subsystem isolates what's tied to the device — one principle, two levels. With this abstraction, app writers focus on apps and driver vendors on drivers, joined by the uniform-API contract. Understand the three tables and "swap the NIC without changing the app" is no magic — it's one changed row in the driver table. The CPU-involvement spectrum ties I/O back to the series' spine: interrupt-driven I/O *is* card 155's doorbell — don't predict when it's ready, register the reaction, be notified by an interrupt cutting in. And DMA's "bounded by the slowest" and "an extra data copy collapses throughput" are the same trade-offs as card 159's copy overhead and card 163's memory speed. I/O is never an isolated chapter; it's bound up with interrupts, memory, and communication. Finally, abstraction isn't free: each layer of indirection (table lookup, mapping) adds overhead, and embedded is resource-constrained, so this layer must be thin — which is why the I/O subsystem's interface is a *narrow* API (smaller interface, cheaper abstraction, easier porting). The engineering judgment: abstraction buys "swap device without touching the app" maintainability at the cost of a little indirection — worth it depending on your system.
:::

::: src
出處 Source：NYCU 嵌入式作業系統 OCW（106・黃育綸）Lec05（I/O Subsystem）為機制引據（見上）。「抽象＝把會變的隔離（對應 161 BSP）」「CPU 參與度光譜接回 155 中斷、159 copy、163 記憶體」「narrow API＝薄抽象」之統整與跨卡論述為作者原創。Cited for the mechanisms; the "abstraction = isolate change (parallels 161 BSP)," "CPU-involvement spectrum ties to 155/159/163," and "narrow API = thin abstraction" syntheses are the author's.
:::

## 練習題 · Practice

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz162" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：換了網路卡</div>
<div id="qz162-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz162-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz162-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="叫車 app 透過網路卡送資料，呼叫的是 uniform 的 <b>write()</b>。某天網路卡壞了，換成不同廠牌。理想的 I/O 子系統設計下，<b>需要改什麼</b>？";
  var OPT=["只要裝新網路卡的 driver（driver table 多一列對應），app 不用改也不用重編","app 的每個 write() 都要改成新廠牌的函式","整個 OS 要重編","改 memory-mapped 位址就好"]; var ANS=0;
  var EXP="【正解】A。I/O 子系統的 uniform API 讓 app 永遠只呼叫同一個 write()；換網路卡只是在 driver table 裡把 write 對應到新 driver 的 write 函式（裝 driver＝加/換一列）。app 原始碼一個字不用改、不用重編——這正是這層抽象的價值（＝把會變的裝置細節隔離起來，同 161 BSP 的精神）。";
  var qEl=document.getElementById("qz162-q"), oEl=document.getElementById("qz162-opts"), eEl=document.getElementById("qz162-exp");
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
<figcaption>↑ 點一個選項即時對錯＋解析。答得出「只動 driver table、app 不改」，就代表你抓到 I/O 子系統抽象的價值。<span class="en">Click for instant feedback; answering "only the driver table changes, the app doesn't" means you grasp the value of the I/O-subsystem abstraction.</span></figcaption>
</figure>

## 一句話帶走 · One line to take away

**I/O 子系統是一層抽象：讓 app 只用 uniform API（open/read/write/close/ioctl），換裝置或 driver 時 app 一個字都不用改——靠三張表實現（uniform API／driver table／device table）。搬資料則是一條 CPU 參與度光譜：programmed I/O 全程盯→interrupt 事件來才理（＝卡155 門鈴）→DMA 幾乎不管（但速度卡在最慢的那邊）。抽象把『會變的裝置細節』隔離起來，跟 BSP 同一招。**

::: en
**The I/O subsystem is an abstraction: apps use only a uniform API (open/read/write/close/ioctl), so swapping a device or driver changes not one line of the app — implemented by three tables (uniform API / driver table / device table). Moving data is a CPU-involvement spectrum: programmed I/O watches throughout → interrupt handles only on the event (= card 155's doorbell) → DMA barely intervenes (but speed is bounded by the slowest part). The abstraction isolates volatile device details — the same move as the BSP.**
:::
