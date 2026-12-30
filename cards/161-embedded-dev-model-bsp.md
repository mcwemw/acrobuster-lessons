---
id: "161"
slug: embedded-dev-model-bsp
tag: 嵌入式作業系統
title: "嵌入式開發的鴻溝：你不能在目標機上寫程式——host／target 分工、cross compile 與 BSP 接縫"
title_en: "The Embedded Development Gap: You Can't Develop On the Target — Host/Target Split, Cross-Compilation, and the BSP Seam"
title_short: Host/Target 與 BSP
summary: 我的統整觀點：嵌入式開發跟桌面開發最大的不同，是你沒辦法在目標機上直接寫程式——目標板又小、沒鍵盤、處理器還跟你的 PC 不一樣。於是整套工具鏈都圍著『跨越 host（你的 PC）與 target（板子）這道鴻溝』打轉：在 host 上用 cross compiler 編出 target 看得懂的碼（host 是 IA、target 可能是 ARM，host 編出來的執行檔在 target 上根本不會動）、用 debug agent 隔空除錯（出貨時拿掉以縮小 image）、把所有 .o 經 archive／link／Make 組成一個 image 燒進板子。而這個 image 的分層（kernel → system library → TCP/IP → BSP）裡，BSP（Board Support Package，板級支援包）就是那道鴻溝的接縫——它裝的是跟板子綁死的東西（device driver、ISR、記憶體與接腳配置），所以同一套上層碼只要換 BSP 就能搬到不同板子。再配合模組化＋Makefile 的 0/1 開關，一份原始碼就能編出符合不同客戶需求的多個 image。理解『host/target 鴻溝＋BSP 接縫』，你就懂了嵌入式開發所有工具為什麼長這樣。
summary_en: "My unifying view: the biggest difference from desktop development is that you *cannot* develop on the target — the board is small, keyboard-less, and its processor differs from your PC. So the whole toolchain revolves around *bridging the gap between host (your PC) and target (the board)*: on the host you use a cross compiler to produce code the target understands (the host is IA, the target may be ARM; a host-built executable simply won't run on the target), a debug agent to debug remotely (removed at shipping to shrink the image), and archive/link/Make to assemble all the .o files into one image to burn onto the board. In that image's layers (kernel → system library → TCP/IP → BSP), the BSP (Board Support Package) is the seam across the gap — it holds everything tied to the board (device drivers, ISRs, memory and pin configuration), so the same upper layers port to a different board just by swapping the BSP. With modularity plus Makefile 0/1 switches, one codebase compiles into several images for different customers. Grasp 'host/target gap + BSP seam' and you understand why every embedded tool looks the way it does."
links: [162-embedded-io-subsystem, 163-embedded-memory, 154-embedded-scheduler-preemptive-priority, 160-embedded-semaphore-mutex]
---

## 是什麼 · What it is

**嵌入式開發的第一個事實：你不能在目標機上寫程式。** 目標板又小、沒鍵盤、螢幕頂多一小塊，處理器還跟你的 PC 不一樣。所以你在一台**開發主機（host）**上寫、編、除錯，再把成品送到**目標板（target）**上跑——嵌入式工具鏈幾乎全都是為了跨越這道 host／target 鴻溝而生。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 300" width="100%" role="img" aria-label="host/target 鴻溝：左 host(PC, IA 處理器, 寫+編+除錯) 與右 target(板子, ARM, 執行), 中間用 serial/JTAG/Ethernet 連, cross compiler 把 IA 上寫的碼編成 ARM 看得懂的 image。">
<rect x="0" y="0" width="700" height="300" rx="16" fill="#0F1535"/>
<text x="350" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="17" font-weight="700">跨越 host／target 鴻溝</text>
<text x="350" y="50" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="12">you develop on the host, it runs on the target — bridge the gap</text>
<!-- host -->
<rect x="30" y="76" width="220" height="150" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="140" y="100" text-anchor="middle" fill="#1E88E5" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">host 開發主機（你的 PC）</text>
<text x="140" y="122" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">處理器 IA（x86）· 跑 Windows/Mac</text>
<text x="140" y="146" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">在這裡：寫程式·編譯·除錯</text>
<text x="140" y="170" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">cross compiler（ARM-gcc）</text>
<text x="140" y="190" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">source-level debugger</text>
<!-- target -->
<rect x="450" y="76" width="220" height="150" rx="10" fill="#2A1012" stroke="#E74238" stroke-width="2"/>
<text x="560" y="100" text-anchor="middle" fill="#E74238" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">target 目標板</text>
<text x="560" y="122" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">處理器 ARM/MIPS · 跑 EOS</text>
<text x="560" y="146" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">在這裡：執行 image</text>
<text x="560" y="170" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">debug agent（出貨拿掉）</text>
<text x="560" y="190" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">小·無鍵盤·資源受限</text>
<!-- 連線 -->
<line x1="250" y1="130" x2="450" y2="130" stroke="#34C759" stroke-width="2.5" marker-end="url(#g1)"/>
<text x="350" y="122" text-anchor="middle" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">serial（console/下載）</text>
<line x1="250" y1="162" x2="450" y2="162" stroke="#F2C14E" stroke-width="2.5" marker-end="url(#g2)"/>
<text x="350" y="178" text-anchor="middle" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">JTAG（除錯）· Ethernet（傳 image）</text>
<defs>
<marker id="g1" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#34C759"/></marker>
<marker id="g2" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#F2C14E"/></marker>
</defs>
<image href="../assets/acro-5a10.png" x="40" y="232" width="56" height="62"/>
<text x="150" y="258" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">5A10 在 host 上 cross compile</text>
<image href="../assets/acro-manten.png" x="606" y="232" width="58" height="62"/>
<text x="540" y="258" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">Manten 在 target 上執行</text>
</svg>
<figcaption>↑ <strong>host／target 鴻溝</strong>：你在 <strong>host</strong>（你的 PC，處理器是 IA/x86）寫程式、編譯、除錯；成品在 <strong>target</strong>（板子，處理器可能是 ARM）上跑。兩者處理器不同，所以 host 直接編出來的執行檔在 target 上<strong>根本不會動</strong>——要用 <strong>cross compiler</strong>（在 IA 上跑、但編出 ARM 碼）。中間用 serial（console/下載）、JTAG（除錯）、Ethernet（傳 image）連。<span class="en">The host/target gap: you write, compile, and debug on the host (your PC, an IA/x86 processor); the product runs on the target (a board, perhaps ARM). Different processors, so a host-built executable simply won't run on the target — you need a cross compiler (runs on IA, emits ARM code). They connect over serial (console/download), JTAG (debug), and Ethernet (image transfer).</span></figcaption>
</figure>

**host vs target：在哪開發 vs 在哪跑**——

| | host 開發主機 | target 目標板 |
|---|---|---|
| 角色 | 寫程式、編譯、除錯 | 執行最終 image |
| 處理器 | IA / x86（你的 PC） | ARM / MIPS…（看產品） |
| 為何要 cross compile | — | host 的 ISA ≠ target → host 編的執行檔 target 跑不動 |
| 除錯 | source-level debugger | debug agent（替你讀暫存器；**出貨拿掉**以縮小 image） |

> 我的統整：**所有「嵌入式特有」的工具，根源都是這道鴻溝。** cross compiler 跨處理器、debug agent 跨機器除錯、image 燒錄跨主機到板子——沒有這道鴻溝，你就跟寫桌面程式一樣在同一台機器編了直接跑（native development）。嵌入式之所以「麻煩」，就是因為開發的地方和執行的地方不是同一台。

::: en
**Every "embedded-specific" tool traces back to this gap.** The cross compiler bridges processors, the debug agent bridges machines for debugging, image burning bridges host to board. Without the gap you'd compile-and-run on one machine like desktop (native) development. Embedded is "awkward" precisely because where you develop and where it runs are not the same machine.
:::

::: src
出處 Source：NYCU 嵌入式作業系統 OCW（106 學年度・黃育綸）Lec01「Introduction、Embedded Systems、Development of Embedded Systems、Embedded OS」為機制與術語之引據（硬軟體協同設計、host/target、serial/JTAG/Ethernet 連線、cross compiler、native vs cross development、source-level debugger + debug agent、編譯→archive(ar)→link→image(ELF/Hex)、Make/Makefile、symbol table / relocation table、linker section directive、EOS 分層 kernel/system library/TCP-IP/BSP、BSP=device driver/ISR/memory/pin config、模組化+Makefile 多 image）。「host/target 鴻溝＋BSP 接縫＝嵌入式工具鏈的總綱」之統整軸為作者原創教學設計，語意與講義一致。Cited for the mechanisms/terms; the "host/target gap + BSP seam = the organizing principle of the embedded toolchain" framing is the author's synthesis, faithful to the lecture.
:::

---

**從原始碼到 image：編譯 → 連結 → 燒錄（§ build toolchain）**——桌面開發你按個鍵就跑；嵌入式要走完一條鏈，把上萬個檔案組成一個能燒進板子的 image：

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 220" width="100%" role="img" aria-label="build 流程圖：原始碼.c/.h → preprocess → cross compile → 物件檔.o(多個) → archive(ar→.a)/link → image(ELF/Hex) → 燒進 target 的 Flash。Make/Makefile 自動化整條；linker section directive 控制誰放哪。">
<rect x="0" y="0" width="720" height="220" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">原始碼 → image：Make 把整條鏈自動化</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700" text-anchor="middle">
<rect x="20" y="70" width="104" height="50" rx="8" fill="#1A2140" stroke="#3A4680"/><text x="72" y="92" fill="#F5F7FC">原始碼</text><text x="72" y="108" fill="#8892b0" font-size="10">.c / .h</text>
<rect x="150" y="70" width="110" height="50" rx="8" fill="#122A44" stroke="#1E88E5"/><text x="205" y="90" fill="#1E88E5">cross compile</text><text x="205" y="108" fill="#8892b0" font-size="10">preprocess+編譯</text>
<rect x="286" y="70" width="104" height="50" rx="8" fill="#1A2140" stroke="#3A4680"/><text x="338" y="92" fill="#F5F7FC">物件檔 .o</text><text x="338" y="108" fill="#8892b0" font-size="10">多個</text>
<rect x="416" y="70" width="120" height="50" rx="8" fill="#16351F" stroke="#34C759"/><text x="476" y="90" fill="#34C759">archive / link</text><text x="476" y="108" fill="#8892b0" font-size="10">ar→.a · 解符號</text>
<rect x="562" y="70" width="138" height="50" rx="8" fill="#2A1012" stroke="#E74238"/><text x="631" y="90" fill="#E74238">image</text><text x="631" y="108" fill="#8892b0" font-size="10">ELF/Hex → 燒 Flash</text>
</g>
<g stroke="#8892b0" stroke-width="2" fill="none" marker-end="url(#ba)">
<path d="M124 95 L148 95"/><path d="M260 95 L284 95"/><path d="M390 95 L414 95"/><path d="M536 95 L560 95"/>
</g>
<defs><marker id="ba" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#8892b0"/></marker></defs>
<rect x="60" y="150" width="600" height="52" rx="8" fill="#1A2140" stroke="#3A4680" stroke-width="1.5"/>
<text x="76" y="172" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">兩張看不見但關鍵的表：symbol table（名稱→位址）＋ relocation table（多個 .o 各自從 0 編，連結時重定位避免衝突）</text>
<text x="76" y="192" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">→ 當機時的 core dump 給你一個位址，靠這兩張表就能回推是哪個變數／哪一行出錯。linker 的 section directive 還能控制誰放近誰（跳轉省一點）。</text>
</svg>
<figcaption>↑ <strong>build 流程</strong>：原始碼 →（cross）編譯成一堆物件檔 `.o` → archive（`ar` → `.a`）／link 解符號、重定位 → 產出可燒錄的 image（ELF/Hex）。<strong>Make＋Makefile</strong> 把這條（上萬檔）自動化，你不用手動編一萬次。背後兩張表很關鍵：<strong>symbol table</strong>（名稱→位址，編譯器眼裡只有符號不是變數名）＋ <strong>relocation table</strong>（每個 `.o` 都從 0 編，連結時要重定位避免撞位址）——當機 core dump 給的位址，就是靠它們回推到你的變數與行號。<span class="en">The build flow: source → (cross-)compile into object files .o → archive (ar → .a) / link (resolve symbols, relocate) → a burnable image (ELF/Hex). Make + Makefile automates this (thousands of files) so you don't compile a thousand times by hand. Two key tables: the symbol table (name→address; the compiler sees symbols, not variable names) and the relocation table (each .o compiles from 0, so linking must relocate to avoid address clashes) — a crash core dump gives an address, and these tables map it back to your variable and line.</span></figcaption>
</figure>

---

**EOS 的分層，與那道接縫：BSP（§ layered structure）**——嵌入式作業系統由下而上分層，最關鍵的一層是 **BSP（Board Support Package，板級支援包）**：

<figure class="lesson-hero" style="margin:10px 0">
<div id="img161" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：一份原始碼，用 Makefile 開關編出不同 image</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: toggle modules (0/1) to assemble a per-customer image — see what goes in</div>
<div id="img161-stack" style="margin:4px 0"></div>
<div id="img161-read" style="font-size:13px;margin:8px 2px;min-height:40px;line-height:1.6;background:#1A2140;border-radius:8px;padding:9px"></div>
<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">
<button type="button" data-k="tcp" class="img161-t" style="flex:1;min-width:96px;padding:7px;border:none;border-radius:8px;background:#34C759;color:#0F1535;font-weight:700;cursor:pointer">TCP/IP ✓</button>
<button type="button" data-k="nfs" class="img161-t" style="flex:1;min-width:96px;padding:7px;border:none;border-radius:8px;background:#2A3357;color:#F5F7FC;font-weight:700;cursor:pointer">NFS</button>
<button type="button" data-k="dbg" class="img161-t" style="flex:1;min-width:96px;padding:7px;border:none;border-radius:8px;background:#34C759;color:#0F1535;font-weight:700;cursor:pointer">Debug Agent ✓</button>
<button type="button" data-k="appB" class="img161-t" style="flex:1;min-width:96px;padding:7px;border:none;border-radius:8px;background:#2A3357;color:#F5F7FC;font-weight:700;cursor:pointer">App B</button>
</div>
</div>
<script>
(function(){
  var opt={tcp:true,nfs:false,dbg:true,appB:false};
  var stack=document.getElementById("img161-stack");
  var read=document.getElementById("img161-read");
  function row(name,sub,on,fixed,col){
    return '<div style="display:flex;align-items:center;gap:8px;margin:3px 0;padding:7px 10px;border-radius:8px;background:'+(on?col:"#141A33")+';border:1px solid '+(on?"#0A0A0F":"#2A3357")+';opacity:'+(on?1:0.5)+'">'
      +'<span style="font-weight:700;color:'+(on?"#FFFFFF":"#55608A")+'">'+name+'</span>'
      +'<span style="font-size:10px;color:'+(on?"#D8E0F5":"#55608A")+'">'+sub+'</span>'
      +'<span style="margin-left:auto;font-size:10px;font-weight:700;color:'+(on?"#FFFFFF":"#55608A")+'">'+(fixed?"必含":(on?"編入 1":"排除 0"))+'</span></div>';
  }
  function draw(msg){
    var h="";
    h+=row("Application","你的服務/APP"+(opt.appB?" + App B":""),true,false,"#182046");
    h+=row("TCP/IP stack","要上網路才需要",opt.tcp,false,"#1E4620");
    h+=row("NFS","網路檔案系統(走 RPC→TCP/IP)",opt.nfs,false,"#1E4620");
    h+=row("Debug Agent","除錯用·出貨要拿掉",opt.dbg,false,"#4A3A10");
    h+=row("System Library","libc 等",true,true,"#122A44");
    h+=row("Kernel","scheduler / semaphore / mutex",true,true,"#2A1838");
    h+=row("BSP 板級支援包","device driver · ISR · 記憶體/接腳配置 ← 換板子只改這層",true,true,"#3A1518");
    stack.innerHTML=h;
    if(opt.nfs&&!opt.tcp){read.innerHTML='<b style="color:#E74238">相依性問題：</b>NFS 走 RPC → 需要 TCP/IP，但你把 TCP/IP 關了。真實 Makefile 會因缺相依而編不起來——模組之間有依賴。';return;}
    var n=2+(opt.tcp?1:0)+(opt.nfs?1:0)+(opt.dbg?1:0); // libc+kernel+optional (BSP+app 視為骨架)
    read.innerHTML=(msg||'切上面開關（＝Makefile 的 0/1）組出這台客戶要的 image。')+'<br><b>此 image 含選用模組 '+n+' 項</b>。'+(opt.dbg?'<b style="color:#F2C14E"> 注意：Debug Agent 還在 → 出貨前記得關掉，image 才會縮小。</b>':' Debug Agent 已關 → 出貨瘦身版。');
  }
  var btns=document.querySelectorAll(".img161-t");
  for(var i=0;i<btns.length;i++){btns[i].onclick=function(){var k=this.getAttribute("data-k"); opt[k]=!opt[k]; this.style.background=opt[k]?"#34C759":"#2A3357"; this.style.color=opt[k]?"#0F1535":"#F5F7FC"; this.textContent=this.textContent.replace(/ ✓$/,""); if(opt[k])this.textContent+=" ✓"; draw('已'+(opt[k]?'編入':'排除')+'『'+this.textContent.replace(" ✓","")+'』模組');};}
  draw();
})();
</script>
<figcaption>↑ <strong>動手玩的 image 組裝器</strong>：同一份原始碼，靠 Makefile 的 0/1 開關決定哪些模組編進這台客戶的 image。底層 <strong>BSP／Kernel／System Library</strong> 是骨架（必含）；<strong>TCP/IP、NFS、Debug Agent、App B</strong> 是選用。試著只開 NFS 不開 TCP/IP——會踩到相依性（NFS 走 RPC→需要 TCP/IP）；把 Debug Agent 關掉，就是出貨瘦身版。<strong>BSP 是換板子時唯一要改的那層。</strong><span class="en">Interactive image assembler: one codebase, Makefile 0/1 switches decide which modules compile into this customer's image. BSP/Kernel/System Library are the required skeleton; TCP/IP, NFS, Debug Agent, App B are optional. Enable NFS without TCP/IP to hit a dependency (NFS runs over RPC→needs TCP/IP); turn off Debug Agent for the slimmed shipping build. The BSP is the one layer you change to port to a new board.</span></figcaption>
</figure>

## 為什麼重要 · Why it matters

**一道鴻溝，解釋了整條工具鏈。** 為什麼要 cross compiler？因為 host 和 target 處理器不同。為什麼要 debug agent？因為你沒法在沒鍵盤的板子上開 IDE。為什麼出貨要把 debug agent 拿掉？因為 target 資源受限、image 要小。為什麼要 Make？因為上萬檔手動編會瘋掉。把「host／target 鴻溝」當成總綱，這些工具就不是一堆要記的名詞，而是同一個問題的各個解法。

**BSP 是「可攜性」的接縫，也是分工的邊界。** 上層的 kernel、library、你的 app 都盡量跟板子無關；所有跟板子綁死的東西（device driver、ISR、記憶體與接腳配置）集中在 BSP。於是換一塊板子，理論上只要換 BSP、上層不動——這跟軟體工程「把會變的隔離起來」是同一個原則。看懂 BSP，你就懂為什麼嵌入式特別強調模組化：模組化不是潔癖，是讓一份原始碼能服務多個客戶（Makefile 的 0/1 開關）、能搬到多塊板子的前提。

**這張卡是其他嵌入式卡的『為什麼』。** 為什麼 <code>[[154-embedded-scheduler-preemptive-priority]]</code> 的排程器要那麼省、<code>[[163-embedded-memory]]</code> 要斤斤計較記憶體、<code>[[160-embedded-semaphore-mutex]]</code> 的 mutex 要管優先序反轉？因為 target 是個資源受限、常要即時、還可能攸關安全的專用機器。先懂了嵌入式系統的開發現實，再回頭看那些 runtime 機制，你會更知道它們在省什麼、保證什麼。

::: en
**One gap explains the whole toolchain.** Why a cross compiler? Host and target processors differ. Why a debug agent? You can't open an IDE on a keyboard-less board. Why remove it at shipping? The target is resource-constrained and the image must be small. Why Make? Compiling thousands of files by hand is madness. Treat "the host/target gap" as the organizing principle and these tools stop being nouns to memorize — they're solutions to one problem. The BSP is the seam of *portability* and the boundary of division of labor: upper layers (kernel, library, your app) stay board-agnostic; everything board-specific (device drivers, ISRs, memory and pin config) concentrates in the BSP, so porting to a new board ideally means swapping only the BSP — the same principle as "isolate what changes" in software engineering. That's why embedded stresses modularity: not tidiness, but the precondition for one codebase to serve many customers (Makefile 0/1 switches) and many boards. This card is the *why* behind the others: why card 154's scheduler must be lean, card 163 must count every byte, card 160's mutex must handle priority inversion — because the target is a resource-constrained, often real-time, sometimes safety-critical dedicated machine. Understand the development reality first, and those runtime mechanisms read more clearly as what they save and what they guarantee.
:::

::: src
出處 Source：NYCU 嵌入式作業系統 OCW（106・黃育綸）Lec01（Introduction / Development of Embedded Systems / Embedded OS）為機制引據（見上）。「鴻溝＝工具鏈總綱」「BSP＝可攜性接縫、對應軟工『隔離會變的』」「本卡是其他卡的為什麼」之統整與跨卡論述為作者原創。Cited for the mechanisms; the "gap = organizing principle," "BSP = portability seam (isolate-what-changes)," and "this card is the why behind the others" syntheses are the author's.
:::

## 練習題 · Practice

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz161" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：換一塊板子</div>
<div id="qz161-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz161-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz161-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="你的產品原本跑在 A 板（某 ARM 晶片），現在要移植到 B 板（不同 ARM 晶片、不同周邊接腳）。理想的分層設計下，<b>主要該改哪一層</b>，上層 app 盡量不動？";
  var OPT=["BSP（板級支援包）：device driver / ISR / 記憶體與接腳配置","Kernel：重寫 scheduler 與 semaphore","Application：每支 app 都改一遍","System Library：換掉 libc"]; var ANS=0;
  var EXP="【正解】A：BSP。所有跟板子綁死的東西（device driver、ISR、記憶體/接腳配置）都集中在 BSP 這層；換板子理論上只要換 BSP，上層的 kernel/library/app 不動。這正是分層與模組化的目的——把『會變的』隔離起來。（換不同處理器架構時還要換對應的 cross compiler，但程式分層上主要動的是 BSP。）";
  var qEl=document.getElementById("qz161-q"), oEl=document.getElementById("qz161-opts"), eEl=document.getElementById("qz161-exp");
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
<figcaption>↑ 點一個選項即時對錯＋解析。答得出「換 BSP、上層不動」，就代表你抓到分層與可攜性的設計意圖。<span class="en">Click for instant feedback; answering "swap the BSP, leave the upper layers" means you grasp the intent of layering and portability.</span></figcaption>
</figure>

## 一句話帶走 · One line to take away

**嵌入式開發的總綱是一道鴻溝：你在 host（PC，IA）寫、編、除錯，成品在 target（板子，ARM…）上跑——cross compiler、debug agent、image 燒錄全是為了跨越它。EOS 分層裡 BSP 是那道接縫（device driver/ISR/記憶體/接腳），換板子只改它；再配模組化＋Makefile 開關，一份原始碼就能編出多台客戶要的 image。這張卡是其他嵌入式卡的『為什麼』。**

::: en
**The organizing principle of embedded development is a gap: you write, compile, and debug on the host (PC, IA); the product runs on the target (board, ARM…) — the cross compiler, debug agent, and image burning all exist to cross it. In the EOS layers the BSP is that seam (device drivers/ISRs/memory/pins); porting to a new board changes only it, and with modularity plus Makefile switches, one codebase compiles into many customers' images. This card is the *why* behind the other embedded cards.**
:::
