---
id: "168"
slug: embedded-lab-driver-ioctl
tag: 嵌入式作業系統
title: "Lab 實戰②：一支 driver、一個 ioctl，控制 7段/鍵盤/LCD/音訊——為什麼 ioctl 要把模式和資料打成一包"
title_en: "Hands-on Lab ②: One Driver, One ioctl, Driving 7-seg/Keypad/LCD/Audio — Why ioctl Packs Mode and Data into One Struct"
title_short: 周邊驅動實戰
summary: 我的統整觀點：這張把 卡162（I/O 子系統＝uniform API／driver table／device table）落到手上。板子上一堆簡單周邊（LED、7段顯示器、keypad、LCD、audio codec），實作時發現它們幾乎只用三支 API：open、ioctl、close——因為這些都是簡單 I/O，與其每個周邊寫一支 driver，不如整併成一支 driver，用 ioctl 的 command 參數去區分「這次要控制哪個周邊、做什麼動作」。流程：① menuconfig 把 driver 標成 M（module）→ make 出 .ko（kernel object）→ 放進 rootfs。② 板子上 insmod 把 .ko 插進 kernel → driver table 多一列（一支 open、一支 ioctl、一支 close，各指到真正的函式）。③ 程式 open(device)→拿 fd→ioctl(fd, command, data)→close。關鍵洞察＝為什麼有 ioctl：read/write 塞不下「模式＋哪一顆＋什麼值」這種裝置專屬控制，所以 ioctl 的 data 位只給一格、你得把 mode＋index＋value 打成一個 struct（如 Seg7InfoT）塞進去——這正是 卡162 說的「ioctl＝uniform API 裡給裝置專屬控制的逃生口」。board 周邊細節只是脈絡，骨架＝Linux char device 的 .ko/insmod/open/ioctl 通用模型。commit 待推。
summary_en: "My unifying view: this card lands card 162 (I/O subsystem = uniform API / driver table / device table) in your hands. A board's many simple peripherals (LED, 7-segment, keypad, LCD, audio codec) turn out in practice to use just three APIs — open, ioctl, close — because they're all simple I/O; rather than one driver per peripheral, you merge them into one driver and use ioctl's command parameter to pick 'which peripheral, what action.' Flow: (1) menuconfig marks the driver M (module) → make a .ko (kernel object) → put it in rootfs; (2) on the board, insmod inserts the .ko into the kernel → one row is added to the driver table (an open, an ioctl, a close, each pointing to the real functions); (3) program does open(device) → fd → ioctl(fd, command, data) → close. The key insight — why ioctl exists: read/write can't hold device-specific control like 'mode + which unit + what value,' and ioctl gives only one data slot, so you pack mode+index+value into one struct (e.g. Seg7InfoT) — exactly card 162's 'ioctl = the uniform API's escape hatch for device-specific control.' Board-peripheral specifics are context; the skeleton is the generic Linux char-device .ko/insmod/open/ioctl model."
links: [162-embedded-io-subsystem, 167-embedded-lab-dev-flash, 169-embedded-lab-socket, 163-embedded-memory]
---

## 是什麼 · What it is

**這張把 <code>[[162-embedded-io-subsystem]]</code> 的三張表落到實際操作。** 做周邊實驗時你會有個發現：控制板子上那麼多不同的周邊（LED、7-segment、keypad、LCD、audio），程式裡來來去去幾乎只有三支 API——`open`、`ioctl`、`close`。為什麼這麼少？因為這些都是**簡單 I/O**，與其每個周邊寫一支完整 driver（小題大做），不如**整併成一支 driver，用 `ioctl` 的 command 去區分「要控制哪個周邊、做什麼」**。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 300" width="100%" role="img" aria-label="一支 driver 整併多周邊:程式只用 open/ioctl/close;driver table 一列(open/ioctl/close 指到真函式);ioctl 的 command 參數區分 7seg/keypad/LCD/LED/audio。">
<rect x="0" y="0" width="720" height="300" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">一支 driver，ioctl 的 command 分流各周邊</text>
<rect x="250" y="44" width="220" height="40" rx="8" fill="#182046" stroke="#1E88E5"/><text x="360" y="62" text-anchor="middle" fill="#7FB8F0" font-family="monospace" font-size="12" font-weight="700">open() / ioctl(cmd,data) / close()</text><text x="360" y="78" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="9">程式只看到這三支</text>
<rect x="250" y="100" width="220" height="48" rx="8" fill="#2A1838" stroke="#E879C7" stroke-width="2"/><text x="360" y="120" text-anchor="middle" fill="#E879C7" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">driver table 一列</text><text x="360" y="138" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">open→真open · ioctl→真ioctl · close→真close</text>
<image href="../assets/acro-ikari.png" x="474" y="96" width="44" height="52"/>
<line x1="360" y1="84" x2="360" y2="100" stroke="#8892b0"/>
<text x="360" y="172" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">ioctl 的 command 參數 → 分流到各周邊</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="10" text-anchor="middle" font-weight="700">
<rect x="30" y="188" width="120" height="44" rx="8" fill="#16351F" stroke="#34C759"/><text x="90" y="208" fill="#34C759">cmd=SET_7SEG</text><text x="90" y="224" fill="#C8D0E8">7 段顯示器</text>
<rect x="162" y="188" width="120" height="44" rx="8" fill="#2A2410" stroke="#F2C14E"/><text x="222" y="208" fill="#F2C14E">cmd=GET_KEY</text><text x="222" y="224" fill="#C8D0E8">keypad</text>
<rect x="294" y="188" width="120" height="44" rx="8" fill="#122A44" stroke="#1E88E5"/><text x="354" y="208" fill="#7FB8F0">cmd=LCD_WRITE</text><text x="354" y="224" fill="#C8D0E8">LCD</text>
<rect x="426" y="188" width="120" height="44" rx="8" fill="#2A1012" stroke="#E74238"/><text x="486" y="208" fill="#FF8A80">cmd=LED_SET</text><text x="486" y="224" fill="#C8D0E8">LED</text>
<rect x="558" y="188" width="130" height="44" rx="8" fill="#2A1830" stroke="#A78BFA"/><text x="623" y="208" fill="#C9B6FF">cmd=REC/PLAY</text><text x="623" y="224" fill="#C8D0E8">audio codec</text>
</g>
<text x="360" y="262" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="11">簡單 I/O 全整併在一支 driver，靠 command 區分，不必各寫一支</text>
<text x="360" y="284" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">（audio codec 較複雜，是另一支 driver；但模型一樣 open/ioctl/close）</text>
</svg>
<figcaption>↑ <strong>一支 driver 整併多周邊</strong>：程式只看到 <code>open／ioctl／close</code> 三支，<strong>driver table 就一列</strong>（三支各指到真正的函式），而 <strong><code>ioctl</code> 的 command 參數負責分流</strong>——`SET_7SEG`、`GET_KEY`、`LCD_WRITE`、`LED_SET`… 決定這次控制哪個周邊、做什麼。簡單 I/O 全整併在一支 driver，不必每個周邊各寫一支（audio codec 較複雜，獨立成另一支，但模型一樣）。<span class="en">One driver merges many peripherals: the program sees only open/ioctl/close, the driver table has one row (three functions pointing to the real ones), and ioctl's command parameter does the routing — SET_7SEG, GET_KEY, LCD_WRITE, LED_SET… pick which peripheral and action. Simple I/O all merged into one driver (the audio codec, being more complex, is a separate driver, but the model is the same).</span></figcaption>
</figure>

**做出來並掛上去的流程**——

| 步驟 | 指令／動作 | 對應概念 |
|---|---|---|
| ① 設定 | **menuconfig** → Device Drivers → Character Device → 找到板子的 driver，標 **M** | M＝做成 module（用時才載）；能看到這項代表 BSP patch 成功（<code>[[167-embedded-lab-dev-flash]]</code>） |
| ② 編譯 | `make` → 產出 **`.ko`**（kernel object＝kernel module） | .ko 要放進 rootfs 才在板子上留得住 |
| ③ 掛載 | 板子上 **`insmod`** 把 `.ko` 插進 kernel | **driver table 多一列**（<code>[[162-embedded-io-subsystem]]</code>）；`lsmod` 可查、`rmmod` 可卸 |
| ④ 使用 | `open(device)` → fd → `ioctl(fd, cmd, data)` → `close` | 這就是 <code>[[162-embedded-io-subsystem]]</code> 的 uniform API 在手上的樣子 |

**關鍵洞察：為什麼需要 ioctl？** 因為 `read`／`write` 只處理「一串資料進出」，塞不下「用 **pattern** 還是 **hex** 模式、要控制**第幾顆**、顯示**什麼值**」這種**裝置專屬控制**。而 `ioctl` 的介面最後只給你**一格 data**——所以你得把 mode＋index＋value **打成一個 struct**（例如 7-segment 的 `Seg7InfoT`：`{mode, which, value}`）塞進那一格。這正是 <code>[[162-embedded-io-subsystem]]</code> 說的「**ioctl＝uniform API 裡給裝置專屬控制的逃生口**」在 lab 裡的具體長相。

::: en
**The make-and-mount flow:** (1) menuconfig → Device Drivers → Character Device → find the board's driver, mark M (module; seeing the entry at all means the BSP patch succeeded, card 167); (2) make → .ko (kernel object = module), placed in rootfs to persist on the board; (3) on the board, insmod inserts the .ko → one row added to the driver table (card 162; lsmod lists, rmmod unloads); (4) open(device) → fd → ioctl(fd, cmd, data) → close — card 162's uniform API in your hands. **The key insight — why ioctl?** read/write only handle "a stream of data in/out" and can't carry device-specific control like "pattern vs hex mode, which unit, what value." ioctl's interface gives only one data slot — so you pack mode+index+value into one struct (e.g. the 7-segment's Seg7InfoT: {mode, which, value}) into that slot. This is exactly card 162's "ioctl = the uniform API's escape hatch for device-specific control," made concrete in the lab.
:::

::: src
出處 Source：NYCU 嵌入式作業系統 OCW（106 學年度・黃育綸）Lab 3A/B（對應逐字稿檔 lec06「編 device driver＝Major/char device、menuconfig Y/M/N、.ko、insmod、open/ioctl 控 LED、畫 driver/device table」、lec19「Lab3B：7-segment（Seg7InfoT 打包 mode＋which＋value、pattern vs hex）、keypad（ioctl get/clear/cancel character、empty-check、mask hi/lo nibble）、LCD（ioctl write/cursor get-set/draw image，2D 故 command 較多）、audio codec（獨立 Codec driver、record/play 到寫死的 buffer）、所有簡單 I/O 整併一支 driver 用 command 分流」，及學生示範 lec12）為操作流程與術語引據。char device／kernel module／insmod/lsmod/rmmod／ioctl 之通用 Linux 模型補充引據：Linux Device Drivers（LDD3）、ioctl(2)／Linux man pages（man7.org）。「一支 driver＋ioctl command 分流多周邊、.ko/insmod→driver table 一列、為什麼需要 ioctl（read/write 塞不下裝置專屬控制→打包成 struct）＝卡162 逃生口的具體化、M＝module 呼應卡167 BSP」之統整與跨卡論述為作者原創教學設計；board 周邊（PXA270 的 LED/7seg/LCD/codec、Seg7InfoT 等）僅作脈絡引據，非骨架。Cited for the lab procedures/terms; the generic char-device/module/ioctl model is enrichment cited to LDD3 / Linux man pages; the "one driver + ioctl-command routing," ".ko/insmod → one driver-table row," "why ioctl (pack into a struct) = card 162's escape hatch made concrete," and "M = module echoing card 167's BSP" are the author's synthesis — board peripherals are context only, not the skeleton.
:::

---

**動手玩：同一個 ioctl，command 不同就控制不同周邊**——

<figure class="lesson-hero" style="margin:10px 0">
<div id="io168" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：按一個周邊，看它怎麼經同一支 driver</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: same open/ioctl/close; the command parameter picks the peripheral</div>
<div style="font-family:monospace;font-size:12px;background:#182046;border:1px solid #1E88E5;border-radius:8px;padding:9px;margin-bottom:8px">fd = open("/dev/lcd_driver");<br>ioctl(fd, <b id="io168-cmd" style="color:#FFD166">?</b>, <b id="io168-data" style="color:#80E0A0">?</b>);<br>close(fd);</div>
<div id="io168-read" style="font-size:13px;margin:8px 2px;min-height:48px;line-height:1.6;background:#1A2140;border-radius:8px;padding:9px"></div>
<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">
<button type="button" class="io168-b" data-k="seg" style="flex:1;min-width:90px;padding:8px;border:none;border-radius:8px;background:#34C759;color:#0F1535;font-weight:700;cursor:pointer">7 段顯示器</button>
<button type="button" class="io168-b" data-k="key" style="flex:1;min-width:90px;padding:8px;border:none;border-radius:8px;background:#F2C14E;color:#0F1535;font-weight:700;cursor:pointer">keypad</button>
<button type="button" class="io168-b" data-k="lcd" style="flex:1;min-width:90px;padding:8px;border:none;border-radius:8px;background:#1E88E5;color:#F5F7FC;font-weight:700;cursor:pointer">LCD</button>
<button type="button" class="io168-b" data-k="led" style="flex:1;min-width:90px;padding:8px;border:none;border-radius:8px;background:#E74238;color:#FFFFFF;font-weight:700;cursor:pointer">LED</button>
</div>
</div>
<script>
(function(){
  var M={
    seg:{cmd:"SET_7SEG",data:"&amp;seg7info",msg:'<b style="color:#34C759">7 段顯示器</b>：command=<b>SET_7SEG</b>，data 要帶「模式＋第幾顆＋什麼值」→ 塞不進單一數字，所以打包成 <b>struct Seg7InfoT {mode, which, value}</b> 丟進那一格。這就是為什麼要 ioctl（read/write 塞不下）。'},
    key:{cmd:"GET_KEY",data:"&amp;ch",msg:'<b style="color:#F2C14E">keypad</b>：command=<b>GET_KEY</b>，data 是「接回來的按鍵」→ 用指標傳回（input）。先檢查非 empty 再 get，讀到後遮掉 hi nibble 留 lo nibble 判斷按了哪顆。'},
    lcd:{cmd:"LCD_WRITE",data:"&amp;display",msg:'<b style="color:#7FB8F0">LCD</b>：command=<b>LCD_WRITE</b>（還有 cursor get/set、draw image…）。LCD 是 2D I/O 較複雜，所以它的 command 比別人多——但一樣走同一支 open/ioctl/close。'},
    led:{cmd:"LED_SET",data:"idx (D9~D16)",msg:'<b style="color:#FF8A80">LED</b>：command=<b>LED_SET</b>，data 指定第幾顆（D9~D16，或全部）。最單純的 I/O，一個 command＋一個 index 就控制。'}
  };
  var cmdEl=document.getElementById("io168-cmd"), dataEl=document.getElementById("io168-data"), read=document.getElementById("io168-read");
  Array.prototype.forEach.call(document.querySelectorAll(".io168-b"),function(b){
    b.onclick=function(){ var m=M[b.getAttribute("data-k")]; cmdEl.innerHTML=m.cmd; dataEl.innerHTML=m.data; read.innerHTML=m.msg+'<br><span style="color:#8892b0">↑ 注意：open/ioctl/close 三支沒變，只有 command 和 data 換了——一支 driver 服務全部。</span>'; };
  });
  read.innerHTML='按一個周邊，看 <code>ioctl</code> 的 command 和 data 怎麼變——而 open/ioctl/close 三支始終不變。';
})();
</script>
<figcaption>↑ 按不同周邊：<code>open／ioctl／close</code> 三支永遠不變，只有 <code>ioctl</code> 的 <strong>command</strong>（SET_7SEG／GET_KEY／LCD_WRITE／LED_SET）和 <strong>data</strong> 換掉——一支 driver 服務全部周邊。7 段顯示器那格特別看：data 要打包成 struct，正是「為什麼需要 ioctl」。<span class="en">Press different peripherals: open/ioctl/close never change, only ioctl's command (SET_7SEG/GET_KEY/LCD_WRITE/LED_SET) and data — one driver serves all. Note the 7-segment: its data must be packed into a struct — exactly "why ioctl is needed."</span></figcaption>
</figure>

## 為什麼重要 · Why it matters

**這張把 <code>[[162-embedded-io-subsystem]]</code> 從「圖上的三張表」變成「手上的 open/ioctl/close」。** 概念卡說 I/O 子系統＝uniform API＋driver table＋device table；在 lab 裡你真的 `insmod` 一個 `.ko`，driver table 就真的多一列，你真的只用 open/ioctl/close 控制一切。最有感的是 **ioctl 存在的理由**：你會親手遇到「read/write 塞不下模式＋哪顆＋什麼值」的窘境，然後被迫把它們打包成一個 struct——那一刻你才真懂「ioctl＝裝置專屬控制的逃生口」不是教科書術語，是被現實逼出來的設計。

**「整併成一支 driver」是嵌入式的務實取捨。** 課堂版的 driver 每個裝置各寫一支、介面漂亮；但板子上一堆 LED、7-seg 這種簡單 I/O，每個都寫一支太浪費，所以整併成一支、用 command 分流。看懂這點，你讀真實世界的 driver 才不會困惑「怎麼跟課本長得不一樣」——務實系統常這樣整併。這也呼應 <code>[[167-embedded-lab-dev-flash]]</code> 的 Y／M／N：把這支整併 driver 編成 **M（module）**，用到周邊時才 `insmod` 載進來，省資源。

**module（.ko）化，是「要用才載」的 I/O 版本。** driver 編成 module、`insmod` 時才進 kernel、`rmmod` 可卸——這跟 <code>[[163-embedded-memory]]</code> 的「動態配置、要用才要」、<code>[[164-embedded-communication-wait]]</code> 的「註冊事件才反應」是同一種「按需」哲學在不同層的展現。嵌入式資源有限，能延後載入、能卸載，就是省。

::: en
**This turns card 162 from "three tables on a diagram" into "open/ioctl/close in your hands."** The concept card says the I/O subsystem = uniform API + driver table + device table; in the lab you really insmod a .ko and the driver table really gains a row, and you really control everything with open/ioctl/close. The most visceral part is *why ioctl exists*: you hit the bind where read/write can't carry "mode + which + value" and are forced to pack them into a struct — that moment makes "ioctl = escape hatch for device-specific control" not a textbook term but a design forced by reality. **"Merge into one driver" is embedded's pragmatic trade-off.** The classroom driver writes one per device with clean interfaces; but a board full of simple I/O like LEDs and 7-seg would waste effort one-per-device, so you merge into one and route by command. Grasp this and real-world drivers won't confuse you with "why isn't this like the textbook" — pragmatic systems merge like this. It echoes card 167's Y/M/N: compile this merged driver as M (module), insmod only when a peripheral is used, saving resources. **Module-ization (.ko) is the I/O version of "load only when needed."** A driver built as a module, entering the kernel only at insmod, removable with rmmod — the same "on-demand" philosophy as card 163's dynamic allocation and card 164's register-then-react, at a different layer. With limited embedded resources, deferring loading and allowing unloading is frugality.
:::

::: src
出處 Source：同上（NYCU OCW 106・黃育綸 Lab 3A/B）。「概念三張表→手上 open/ioctl/close、ioctl 存在理由被現實逼出、整併 driver＝務實取捨呼應卡167 Y/M/N、module＝按需哲學呼應卡163/164」之統整與跨卡論述為作者原創；board 周邊與 Seg7InfoT 等僅脈絡引據。Cited for the lab facts; the "three tables → open/ioctl/close in hand," "why ioctl forced by reality," "merged driver = pragmatic trade-off echoing card 167," and "module = on-demand (cards 163/164)" syntheses are the author's — board peripherals are context only.
:::

## 練習題 · Practice

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz168" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：為什麼要 ioctl？</div>
<div id="qz168-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz168-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz168-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="你要控制 7 段顯示器：得指定「用 hex 還是 pattern 模式、第幾顆、顯示什麼值」。為什麼用 <b>ioctl</b> 而不是 write？而 insmod 一個 .ko 之後，系統裡發生了什麼？";
  var OPT=["write 只處理一串資料進出，塞不下這種裝置專屬控制 → 用 ioctl，且把 mode+which+value 打包成一個 struct 塞進它唯一的 data 格；insmod 後 driver table 多一列（open/ioctl/close 指到真函式）","write 比較慢，ioctl 比較快","ioctl 可以傳很多個參數，write 只能一個","insmod 會重編整個 kernel"]; var ANS=0;
  var EXP="【正解】A。read/write 的語意是「一串 bytes 進出」，承載不了「模式＋哪一顆＋什麼值」這種裝置專屬控制；ioctl 就是 uniform API 給這類控制的逃生口。但 ioctl 介面只給一格 data，所以要把 mode+which+value 打包成一個 struct（如 Seg7InfoT）塞進去。insmod 把 .ko（kernel module）插進 kernel → driver table 多一列，之後程式 open 這個 device 就能用 ioctl 控制它。（這正是卡162 的 uniform API／driver table 在手上的樣子。）";
  var qEl=document.getElementById("qz168-q"), oEl=document.getElementById("qz168-opts"), eEl=document.getElementById("qz168-exp");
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
<figcaption>↑ 點一個選項即時對錯＋解析。關鍵：ioctl＝裝置專屬控制的逃生口，一格 data 放不下就打包成 struct；insmod→driver table 多一列。<span class="en">Click for instant feedback; the key: ioctl = escape hatch for device-specific control, pack into a struct when one data slot isn't enough; insmod → one more driver-table row.</span></figcaption>
</figure>

## 一句話帶走 · One line to take away

**板子上一堆簡單周邊（LED/7段/keypad/LCD/audio）實作時幾乎只用 open/ioctl/close——整併成一支 driver、用 ioctl 的 command 分流各周邊。流程：menuconfig 標 M → make 出 .ko → insmod 插進 kernel（driver table 多一列）→ open/ioctl/close 控制。為什麼要 ioctl：read/write 塞不下「模式＋哪顆＋什麼值」這種裝置專屬控制，只好打包成 struct 塞進它唯一的 data 格——這就是 卡162 的「ioctl＝逃生口」在手上的樣子。**

::: en
**A board's many simple peripherals (LED/7-seg/keypad/LCD/audio) in practice use just open/ioctl/close — merged into one driver, routed by ioctl's command. Flow: menuconfig mark M → make a .ko → insmod into the kernel (one more driver-table row) → open/ioctl/close to control. Why ioctl: read/write can't carry device-specific control like "mode + which + value," so you pack it into a struct in ioctl's single data slot — card 162's "ioctl = escape hatch," in your hands.**
:::
