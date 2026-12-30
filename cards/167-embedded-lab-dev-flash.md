---
id: "167"
slug: embedded-lab-dev-flash
tag: 嵌入式作業系統
title: "Lab 實戰①：把 host 和板子接起來、建 image、燒錄——開發期走 NFS、部署期走 TFTP＋U-Boot"
title_en: "Hands-on Lab ①: Wiring Host to Target, Building an Image, Flashing — NFS at Dev Time, TFTP + U-Boot at Deploy Time"
title_short: 開發/燒錄實戰
summary: 我的統整觀點：這張把 卡161（開發模型＋BSP）落到手上。嵌入式開發的實際流程有「兩條路」，用兩套不同機制，常被初學者搞混：① 開發期（頻繁改程式）走 NFS——host 上編譯、把 binary 丟進一個 NFS 分享目錄，板子 mount 後在 /mnt 就看得到、直接跑，改一次看一次、不用燒錄。② 部署期（換 kernel／rootfs）走 TFTP＋U-Boot——把 host 建好的 uImage（kernel）和 rootfs 用 TFTP 抓到板子、進 U-Boot 做 erase→cp.b（binary copy）燒進 flash、bootm 開機。建 image 的鏈：kernel source（＋板子專屬 patch＝BSP 接縫，vanilla Linux 沒有的 driver 靠它補）→ make（defconfig/menuconfig，Y/M/N 決定 driver 綁進核心/做 module/不要）→ zImage → mkimage 包成 U-Boot 格式的 uImage；rootfs 另外用 mkfs.jffs2 做。跨平台靠 cross-toolchain（host 的 x86 編出板子的 ARM code）。常見坑：config 多一個空格就編譯失敗、燒錄時一排「TTT」＝TFTP timeout、patch 只能打一次（重打→redefinition）。board 細節（PXA270 等）只是脈絡，骨架是通用的 Linux/U-Boot 流程。commit 待推。
summary_en: "My unifying view: this card lands card 161 (dev model + BSP) in your hands. Real embedded development has two paths using two different mechanisms, often confused by beginners: (1) dev time (frequent code changes) uses NFS — compile on the host, drop the binary into an NFS-shared directory, the board mounts it and sees it under /mnt and runs it directly, edit-and-see with no flashing; (2) deploy time (swapping kernel/rootfs) uses TFTP + U-Boot — TFTP-fetch the host-built uImage (kernel) and rootfs to the board, enter U-Boot, erase → cp.b (binary copy) into flash, bootm to boot. The image-build chain: kernel source (+ a board-specific patch = the BSP seam, supplying drivers vanilla Linux lacks) → make (defconfig/menuconfig; Y/M/N decides driver built-in / module / excluded) → zImage → mkimage wraps it into a U-Boot-format uImage; rootfs is built separately with mkfs.jffs2. Cross-platform relies on a cross-toolchain (the host's x86 builds the board's ARM code). Common pitfalls: one extra space in config fails the build, a row of 'TTT' while flashing = TFTP timeout, a patch applies only once (re-applying → redefinition). Board details (PXA270 etc.) are just context; the skeleton is the generic Linux/U-Boot flow."
links: [161-embedded-dev-model-bsp, 166-embedded-task-api-toolbox, 168-embedded-lab-driver-ioctl, 162-embedded-io-subsystem]
---

## 是什麼 · What it is

**這張把 <code>[[161-embedded-dev-model-bsp]]</code> 的「host 開發、target 執行」落到實際操作。** 嵌入式開發最常讓初學者卡住的，是沒搞清楚「有兩條路、用兩套機制」——一條給開發期（頻繁改程式），一條給部署期（換整個 kernel／rootfs）：

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 320" width="100%" role="img" aria-label="兩條路:開發期走 NFS(host 編譯→丟 NFS 目錄→板子 mount /mnt 直接跑,改一次看一次免燒錄);部署期走 TFTP+U-Boot(建 uImage/rootfs→TFTP 抓→U-Boot erase/cp.b 燒 flash→bootm)。">
<rect x="0" y="0" width="720" height="320" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">兩條路：別混在一起</text>
<rect x="24" y="44" width="340" height="256" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="194" y="68" text-anchor="middle" fill="#7FB8F0" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">開發期：NFS（改程式）</text>
<text x="194" y="90" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">頻繁改、要快、不想每次燒錄</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="11" text-anchor="middle">
<rect x="44" y="104" width="300" height="34" rx="6" fill="#0F1535" stroke="#1E88E5"/><text x="194" y="126" fill="#F5F7FC">① host 上 cross-compile 出 binary</text>
<rect x="44" y="144" width="300" height="34" rx="6" fill="#0F1535" stroke="#1E88E5"/><text x="194" y="166" fill="#F5F7FC">② 丟進 NFS 分享目錄</text>
<rect x="44" y="184" width="300" height="34" rx="6" fill="#0F1535" stroke="#1E88E5"/><text x="194" y="206" fill="#F5F7FC">③ 板子 mount → /mnt 看得到</text>
<rect x="44" y="224" width="300" height="34" rx="6" fill="#16351F" stroke="#34C759"/><text x="194" y="246" fill="#80E0A0">④ 直接 ./跑，改一次看一次</text>
</g>
<text x="194" y="282" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">雙向、即時、免燒錄</text>
<rect x="380" y="44" width="316" height="256" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="538" y="68" text-anchor="middle" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">部署期：TFTP＋U-Boot（換 kernel）</text>
<text x="538" y="90" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">換整個 kernel／rootfs，要寫進 flash</text>
<g font-family="Helvetica,Arial,sans-serif" font-size="11" text-anchor="middle">
<rect x="398" y="104" width="282" height="34" rx="6" fill="#0F1535" stroke="#F2C14E"/><text x="539" y="126" fill="#F5F7FC">① build uImage（kernel）＋ rootfs</text>
<rect x="398" y="144" width="282" height="34" rx="6" fill="#0F1535" stroke="#F2C14E"/><text x="539" y="166" fill="#F5F7FC">② TFTP 抓到板子記憶體</text>
<rect x="398" y="184" width="282" height="34" rx="6" fill="#0F1535" stroke="#F2C14E"/><text x="539" y="206" fill="#F5F7FC">③ U-Boot：erase → cp.b 燒進 flash</text>
<rect x="398" y="224" width="282" height="34" rx="6" fill="#2A1012" stroke="#E74238"/><text x="539" y="246" fill="#FF8A80">④ bootm 從記憶體開機</text>
</g>
<text x="538" y="282" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">單向燒錄、較慢、動核心才用</text>
<image href="../assets/acro-manten.png" x="636" y="250" width="44" height="52"/>
</svg>
<figcaption>↑ <strong>開發期 vs 部署期</strong>：改應用程式走 <strong>NFS</strong>（host 編好 binary 丟進分享目錄、板子 mount 後在 <code>/mnt</code> 直接跑，雙向即時、免燒錄）；換整個 kernel／rootfs 才走 <strong>TFTP＋U-Boot</strong>（TFTP 把 host 建好的 uImage/rootfs 抓到板子 → U-Boot <code>erase</code>→<code>cp.b</code> 燒進 flash → <code>bootm</code> 開機）。搞混這兩條路，是初學者第一個大坑。<span class="en">Dev time vs deploy time: changing the app uses NFS (host-built binary dropped in a shared dir, the board mounts it and runs it straight from /mnt — two-way, instant, no flashing); swapping the whole kernel/rootfs uses TFTP + U-Boot (TFTP fetches the host-built uImage/rootfs to the board → U-Boot erase→cp.b into flash → bootm). Confusing the two paths is the beginner's first big trap.</span></figcaption>
</figure>

**建 image 的鏈——以及 BSP 藏在哪**。部署那條路最關鍵的是「怎麼把一份 kernel 變成板子能開機的 uImage」：

| 步驟 | 做什麼 | 對應概念 |
|---|---|---|
| kernel source ＋ **patch** | 打上板子專屬修補 | **patch＝BSP 接縫**：vanilla Linux 沒有的板子 driver 靠它補進來（<code>[[161-embedded-dev-model-bsp]]</code>） |
| `make` 設定 | defconfig（預設）或 **menuconfig**（選單）；每個 driver 標 **Y／M／N** | Y＝綁進核心每次開機載、M＝做成 module 用時才載、N＝不要（沒硬體就別編） |
| `make` → **zImage** | 編譯＋壓縮出 kernel image | — |
| **mkimage** → **uImage** | 把 zImage 包成 **U-Boot 認得的格式**（加 ARCH/load/entry 標頭） | uImage＝「給 U-Boot 開機用的 kernel」 |
| **mkfs.jffs2** → rootfs | 另外做檔案系統 image | kernel 和 rootfs **可分開燒**（改 rootfs 不必重燒 kernel） |

> 跨平台怎麼成立？靠 **cross-toolchain**——host 是 x86，卻能編出板子那顆 ARM 的 code（裝好 toolchain、把它的路徑加進 PATH）。這就是 <code>[[161-embedded-dev-model-bsp]]</code> 說的「host 開發、target 執行」在指令層的樣子，也和 <code>[[166-embedded-task-api-toolbox]]</code> 的 `-l` 連結庫、PATH 設定同一個世界。

::: en
**The image-build chain — and where the BSP hides.** The deploy path's crux is turning a kernel into a board-bootable uImage: kernel source + a board-specific patch (the patch *is* the BSP seam — drivers vanilla Linux lacks come in here); make config via defconfig or menuconfig, each driver marked Y (built-in, loaded every boot) / M (module, loaded on demand) / N (excluded — no hardware, don't build); make → zImage (compiled+compressed); mkimage → uImage (wrapped in U-Boot's format with ARCH/load/entry headers); mkfs.jffs2 → rootfs built separately (kernel and rootfs flash independently). Cross-platform works via a cross-toolchain — the x86 host builds the board's ARM code (install it, add to PATH) — card 161's "host develops, target runs" at the command level, same world as card 166's -l linking and PATH setup.
:::

::: src
出處 Source：NYCU 嵌入式作業系統 OCW（106 學年度・黃育綸）Lab 0–2（對應逐字稿檔 lec02「環境建置」、lec03「Lab1 板子連線＋NFS＋toolchain」、lec04「Lab2 建 kernel uImage＋rootfs＋U-Boot 燒錄」，及學生示範 lec10/11）為操作流程與術語引據（host/target 四 IP、RS-232 serial console 透過 PuTTY（baud 9600/115200、8N1）、ifconfig 暫時／/etc/network/interfaces 永久、NFS＝nfs-kernel-server＋/etc/exports＋板子 mount 到 /mnt、TFTP＝xinetd/tftpd 抓檔、cross-toolchain 裝 /opt 並加入 .bashrc PATH、kernel patch＝板子驅動、make mrproper/defconfig/menuconfig、Y/M/N、zImage/vmlinux、mkimage 轉 uImage（ARCH=arm、load/entry addr、約 1.5MB）、mkfs.jffs2 做 rootfs、U-Boot 進入法（開機倒數 5 秒按鍵）、setenv/saveenv/bootargs、tftp→protect off→erase→cp.b 燒錄、bootm、kernel 與 rootfs 可分開燒、坑：config 多空格編譯失敗／一排 T＝TFTP timeout／patch 只能打一次否則 redefinition）。GCC `-o`／`-lm`、man page 之通用用法補充引據：GCC 文件、Linux man pages（man7.org）、U-Boot 文件。「開發期 NFS vs 部署期 TFTP＋U-Boot 兩條路的對照、patch＝BSP 接縫、uImage＝kernel＋U-Boot 包裝、呼應卡161/162/166」之統整與跨卡論述為作者原創教學設計；board（PXA270 等商用板）與課程 lab 講義細節僅作脈絡引據，非骨架。Cited for the lab procedures/terms; generic tool usage is enrichment cited to GCC/Linux-man/U-Boot docs; the "dev-NFS vs deploy-TFTP two-paths" contrast, "patch = BSP seam," "uImage = kernel + U-Boot wrapper," and the ties to cards 161/162/166 are the author's synthesis — board/handout specifics are context only, not the skeleton.
:::

---

**動手玩：我現在是「改程式」還是「換核心」？走哪條路？**——

<figure class="lesson-hero" style="margin:10px 0">
<div id="df167" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：選一種改動，看它走哪條路</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: app change → NFS; kernel/rootfs change → TFTP + U-Boot flash</div>
<div id="df167-path" style="display:flex;gap:3px;height:36px;margin:8px 0"></div>
<div id="df167-read" style="font-size:13px;margin:8px 2px;min-height:48px;line-height:1.6;background:#1A2140;border-radius:8px;padding:9px"></div>
<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">
<button type="button" id="df167-app" style="flex:1;min-width:140px;padding:9px;border:none;border-radius:8px;background:#1E88E5;color:#F5F7FC;font-weight:700;cursor:pointer">改了應用程式 ▶</button>
<button type="button" id="df167-kern" style="flex:1;min-width:140px;padding:9px;border:none;border-radius:8px;background:#F2C14E;color:#0F1535;font-weight:700;cursor:pointer">換了 kernel／rootfs ▶</button>
</div>
</div>
<script>
(function(){
  var NFS=["host 編譯","丟 NFS 目錄","板子 mount","/mnt 直接跑"];
  var FLASH=["build uImage","TFTP 抓","U-Boot erase/cp.b","bootm 開機"];
  var path=document.getElementById("df167-path");
  var read=document.getElementById("df167-read");
  function draw(steps,color){
    path.innerHTML="";
    steps.forEach(function(s){
      var d=document.createElement("div");
      d.style.cssText="flex:1;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:#0F1535;background:"+color;
      d.textContent=s; path.appendChild(d);
    });
  }
  document.getElementById("df167-app").onclick=function(){
    draw(NFS,"#1E88E5");
    read.innerHTML='<b style="color:#7FB8F0">改應用程式 → 走 NFS</b>：host 編好 binary 丟進 NFS 分享目錄，板子 mount 後在 <code>/mnt</code> 直接跑。<b style="color:#80E0A0">不用燒錄</b>，改一次看一次——開發期這樣最快。';
  };
  document.getElementById("df167-kern").onclick=function(){
    draw(FLASH,"#F2C14E");
    read.innerHTML='<b style="color:#F2C14E">換 kernel／rootfs → 走 TFTP＋U-Boot</b>：build 出 uImage/rootfs，TFTP 抓到板子 → 進 U-Boot <code>erase</code>→<code>cp.b</code> 燒進 flash → <code>bootm</code> 開機。<b style="color:#FFD166">要燒錄、較慢</b>，動到核心才用這條。';
  };
  draw(["？","？","？","？"],"#2A3357");
  read.innerHTML='選一種改動：改應用程式 vs 換 kernel／rootfs，看它各走哪條路。初學者最常把這兩條搞混。';
})();
</script>
<figcaption>↑ 按「改了應用程式」走 NFS 四步（免燒錄、即時）；按「換了 kernel／rootfs」走 TFTP＋U-Boot 四步（要燒進 flash）。記住：<strong>動應用＝NFS、動核心＝燒錄</strong>。<span class="en">"Changed the app" → the NFS four steps (no flash, instant); "swapped kernel/rootfs" → the TFTP+U-Boot four steps (into flash). Remember: touch the app = NFS, touch the kernel = flash.</span></figcaption>
</figure>

## 為什麼重要 · Why it matters

**兩條路的差別，就是「改一行 code」和「重做一個系統」的差別。** 開發期你會改程式幾百次，每次都燒 flash 會慢死、也折損 flash 壽命——所以用 NFS 把 host 和板子的檔案接起來，改完即時在板子上跑。只有動到 kernel／rootfs（換 driver、改開機設定）才值得走 TFTP＋U-Boot 的燒錄流程。看懂這條分界，你就不會在開發期傻傻地每次都重燒整顆系統。

**patch＝BSP，是整條鏈裡最該認得的一環。** <code>[[161-embedded-dev-model-bsp]]</code> 說 BSP 是「隔離會變的（綁板子的）」那層；在 lab 裡它具體化成一個 **kernel patch**——vanilla Linux 不認得 PXA270 的 LCD／7-segment，這些 driver 就是靠 patch 補進 kernel 的。所以「換板子只要換 BSP」在這裡變成「換板子只要換那個 patch 和 defconfig」。而 Y／M／N 的選擇，正是 <code>[[162-embedded-io-subsystem]]</code> driver 要不要進系統的開關、也呼應 <code>[[161-embedded-dev-model-bsp]]</code> 的 image 組裝（要把哪些模組組進這份 image）。

**坑都長在「大小寫、空格、順序」這種地方。** config 檔多一個空格、IP 少打一個字母，就整個編譯／連線失敗；patch 打第二次會 redefinition；燒錄時看到一排 `TTT` 不是亂碼，是 TFTP timeout（抓不到資料，多半 IP／server 設錯）。嵌入式開發的 debug 有很大一部分是這種「環境與流程」的細節，不是演算法——這也是為什麼這門課要你親手走一遍，而不是只聽概念。

::: en
**The two paths are the difference between "changing a line" and "rebuilding a system."** In dev you change code hundreds of times; flashing each time is painfully slow and wears the flash — so NFS bridges host and board files for instant on-board runs. Only touching kernel/rootfs (swapping a driver, changing boot settings) is worth the TFTP+U-Boot flash flow. Grasp this boundary and you won't re-flash the whole system every edit. **patch = BSP is the one link to recognize:** card 161's BSP ("isolate what's board-tied") materializes here as a kernel patch — vanilla Linux doesn't know the PXA270's LCD/7-segment, so those drivers come in via the patch. "Swap the board → swap the BSP" becomes "swap the patch and defconfig." And the Y/M/N choice is card 162's "does this driver enter the system" switch, echoing card 161's image assembly. **The traps live in case, spaces, and order:** one extra space in a config, one missing letter in an IP, and the whole build/connection fails; a patch applied twice gives redefinition; a row of TTT while flashing isn't garbage — it's a TFTP timeout (can't reach data, usually a wrong IP/server). Much of embedded debugging is these environment/workflow details, not algorithms — which is why the course makes you walk it by hand, not just hear the concept.
:::

::: src
出處 Source：同上（NYCU OCW 106・黃育綸 Lab 0–2）。「兩條路＝改一行 vs 重做系統、patch＝BSP 具體化、Y/M/N＝卡162 driver 開關與卡161 image 組裝、坑在大小寫/空格/順序」之統整與跨卡論述為作者原創；board 與講義細節僅脈絡引據。Cited for the lab facts; the "two-paths," "patch = BSP materialized," "Y/M/N = card 162 switch / card 161 assembly," and "traps in case/space/order" syntheses are the author's — board/handout specifics are context only.
:::

## 練習題 · Practice

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz167" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：改一行就重燒？</div>
<div id="qz167-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz167-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz167-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="你在 debug 一支應用程式，改了一行 code 想在板子上看結果。最有效率的做法是？另外，開發期用的 <b>NFS</b> 和燒錄期用的 <b>TFTP</b> 差在哪？";
  var OPT=["host 重編 → 丟 NFS 分享目錄 → 板子 /mnt 直接跑（免燒錄）；NFS＝雙向分享檔案、TFTP＝單向抓檔來燒 flash","每次都重建 uImage 用 U-Boot 燒進 flash","直接在板子上用 vim 寫整支程式","改 kernel patch 再重燒整顆系統"]; var ANS=0;
  var EXP="【正解】A。改應用程式走 NFS 最快：host 編好丟進 NFS 目錄，板子 mount 後在 /mnt 直接跑，改一次看一次、完全不用燒錄。只有動 kernel/rootfs 才走 TFTP＋U-Boot 燒 flash。差別：NFS 是開發期的雙向檔案分享（Network File System）、TFTP 是部署期單向抓檔（把 uImage/rootfs 抓來燒）。每改一行就重燒整顆系統＝又慢又傷 flash，是初學者最常犯的錯。";
  var qEl=document.getElementById("qz167-q"), oEl=document.getElementById("qz167-opts"), eEl=document.getElementById("qz167-exp");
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
<figcaption>↑ 點一個選項即時對錯＋解析。關鍵：動應用＝NFS（免燒錄）、動核心＝TFTP＋U-Boot（燒 flash）。<span class="en">Click for instant feedback; the key: touch the app = NFS (no flash), touch the kernel = TFTP + U-Boot (flash).</span></figcaption>
</figure>

## 一句話帶走 · One line to take away

**嵌入式開發有兩條路別搞混：改程式走 NFS（host 編→丟分享目錄→板子 /mnt 直接跑，免燒錄），換 kernel／rootfs 才走 TFTP＋U-Boot（build uImage→TFTP 抓→erase/cp.b 燒 flash→bootm）。建 image 的鏈裡 patch＝BSP（補板子專屬 driver）、Y/M/N＝driver 要不要進核心、mkimage 把 zImage 包成 uImage。跨平台靠 cross-toolchain。坑都在大小寫/空格/順序，一排 TTT＝TFTP timeout。這張是 卡161 的手感版。**

::: en
**Embedded dev has two paths — don't confuse them: changing code uses NFS (host build → shared dir → board runs from /mnt, no flash); swapping kernel/rootfs uses TFTP + U-Boot (build uImage → TFTP-fetch → erase/cp.b into flash → bootm). In the image-build chain, patch = BSP (board-specific drivers), Y/M/N = whether a driver enters the kernel, mkimage wraps zImage into uImage. Cross-platform relies on a cross-toolchain. Traps live in case/space/order; a row of TTT = TFTP timeout. This is the hands-on version of card 161.**
:::
