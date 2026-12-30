---
id: "163"
slug: embedded-memory
tag: 嵌入式作業系統
title: "動態記憶體：『剩多少』不等於『給得出來』——破碎的兩種臉，與管它的兩個互補結構"
title_en: "Dynamic Memory: 'How Much Is Left' ≠ 'How Much You Can Hand Out' — Two Faces of Fragmentation, and the Two Complementary Structures That Manage It"
title_short: 動態記憶體
summary: 我的統整觀點：嵌入式動態記憶體（heap／dynamic memory area＝開機載入、靜態與 stack 規劃完之後剩下的那塊）的核心難題是「剩多少 ≠ 給得出來」——因為記憶體會破碎（fragmentation），而破碎有兩張臉：①external（外部）破碎＝free 的格子加起來夠，但不連續，所以大 request 要不到（總共剩 60、最大連續只有 28，malloc 58 直接失敗）；可用 compaction（整併搬運，像磁碟重組）解。②internal（內部）破碎＝一塊 block 內部用不滿的浪費（給 128 的 block 裝 120 的需求，8 bytes 永遠卡在裡面）；compaction 救不了，只能靠 programmer 把尺寸設計好。而管理這塊 heap 的 control block 裡放兩個互補的資料結構：max-heap（把最大的 free block 放頂端，一比就知道『給不給得出』，O(1) 很快）＋allocation array（用首尾記一段 run 的長度，free 時把相鄰 run 併起來）——heap 答『夠不夠大』、array 答『free 後怎麼併』，各補對方的不足。最後：記憶體的 pool 用 counting semaphore 保護、control block 的 metadata 用 mutex 保護（接回卡160）。
summary_en: "My unifying view: the core problem of embedded dynamic memory (the heap / dynamic-memory area = what's left after boot loads the image and static/stack memory is planned) is 'how much is left ≠ how much you can hand out' — because memory fragments, and fragmentation has two faces: (1) external fragmentation = free cells sum to enough but aren't contiguous, so a large request can't be met (60 free total, largest contiguous only 28, malloc 58 fails outright), curable by compaction (defrag-style relocation); (2) internal fragmentation = waste inside a block that can't be filled (a 128-byte block for a 120-byte request wastes 8 bytes forever), which compaction can't fix — only the programmer designing sizes well can. The control block managing the heap holds two complementary structures: a max-heap (largest free block on top, so one comparison answers 'can I satisfy this?' in O(1)) and an allocation array (encodes a run's length at its head and tail, merging adjacent runs on free) — the heap answers 'is it big enough,' the array answers 'how to merge on free,' each covering the other's blind spot. Finally: the memory pool is guarded by a counting semaphore and the control-block metadata by a mutex (back to card 160)."
links: [162-embedded-io-subsystem, 160-embedded-semaphore-mutex, 161-embedded-dev-model-bsp]
---

## 是什麼 · What it is

**動態記憶體就是「開機、把所有靜態的東西都規劃完之後，剩下的那塊自由空間」。** 系統開機 → 硬體初始化 → 把 image 載進 RAM → 編譯期就知道大小的東西（全域／靜態變數、stack）先規劃掉 → **剩下的那一塊 free memory，就是 dynamic memory area，也叫 heap**。它給 `malloc` 用——要用的時候才跟它要，用完要還（`free`）；不還、要過頭了，它就告訴你「memory 不夠」。（`malloc` 才需要它；陣列這種編譯期就知道大小的，編譯時就配好了。）

> 注意別混：這裡的 **Dynamic Memory Allocation** 跟 **DMA（Direct Memory Access，卡162 的搬資料）是兩回事**，拼起來像但毫無關係。

**核心難題：「剩多少」不等於「給得出來」。** 你不停 malloc／free，這塊 heap 會**破碎（fragmentation）**。破碎有兩張臉：

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 320" width="100%" role="img" aria-label="破碎兩種:external 外部破碎=free格子加起來60但不連續,最大連續只28,malloc 58失敗;internal 內部破碎=128的block裝120需求,8 bytes卡在block內用不到。">
<rect x="0" y="0" width="700" height="320" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">破碎的兩張臉：剩多少 ≠ 給得出來</text>
<!-- external -->
<text x="30" y="62" fill="#E74238" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">① external 外部破碎：加起來夠，但不連續</text>
<g>
<rect x="30" y="74" width="60" height="30" fill="#1E88E5" stroke="#0F1535"/><rect x="90" y="74" width="40" height="30" fill="#F5F7FC" stroke="#0F1535"/><rect x="130" y="74" width="50" height="30" fill="#34C759" stroke="#0F1535"/><rect x="180" y="74" width="28" height="30" fill="#F5F7FC" stroke="#0F1535"/><rect x="208" y="74" width="50" height="30" fill="#A78BFA" stroke="#0F1535"/><rect x="258" y="74" width="40" height="30" fill="#F5F7FC" stroke="#0F1535"/><rect x="298" y="74" width="60" height="30" fill="#E879C7" stroke="#0F1535"/><rect x="358" y="74" width="28" height="30" fill="#F5F7FC" stroke="#0F1535"/>
</g>
<text x="40" y="94" fill="#0F1535" font-family="Helvetica,Arial,sans-serif" font-size="9" font-weight="700">用</text>
<text x="105" y="94" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="9">空</text>
<text x="408" y="86" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">白色＝free，加起來</text>
<text x="408" y="100" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">共 60，但最大連續只 28</text>
<rect x="30" y="118" width="500" height="30" rx="6" fill="#2A1012" stroke="#E74238"/>
<text x="40" y="138" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">malloc(58) → 失敗！58 &gt; 最大連續 28（雖然總 free 60 ≥ 58）</text>
<text x="30" y="170" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="11">↳ 解法：compaction 整併搬運（像磁碟重組），把 free 集中起來變連續</text>
<!-- internal -->
<text x="30" y="210" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">② internal 內部破碎：一塊 block 內部用不滿</text>
<rect x="30" y="222" width="280" height="40" rx="6" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<rect x="30" y="222" width="262" height="40" rx="6" fill="#1E88E5" opacity="0.5"/>
<text x="150" y="246" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">需求 120 bytes（藍）</text>
<text x="301" y="240" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="9" font-weight="700">8</text>
<text x="301" y="252" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="9" font-weight="700">浪費</text>
<text x="330" y="238" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">配了 128 的 block（整塊給）</text>
<text x="330" y="256" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">→ 8 bytes 永遠卡在 block 內</text>
<text x="30" y="296" fill="#E74238" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">↳ compaction 救不了！只能靠 programmer 把尺寸設計好</text>
</svg>
<figcaption>↑ <strong>破碎兩張臉</strong>：<strong>①external</strong>（外部）＝白色 free 格子加起來 60、但散開不連續，最大連續只 28，所以 <code>malloc(58)</code> 失敗——明明「還剩 60」卻給不出來；可用 <strong>compaction</strong>（整併搬運，像磁碟重組）集中 free 區塊來解。<strong>②internal</strong>（內部）＝整塊 128 的 block 配給 120 的需求，8 bytes 永遠卡在 block 裡；<strong>compaction 救不了</strong>，只能靠 programmer 把資料尺寸設計好。<span class="en">Two faces of fragmentation: external = free cells sum to 60 but are scattered, largest contiguous only 28, so malloc(58) fails even though 60 remains — curable by compaction (defrag-style relocation); internal = a 128-byte block for a 120-byte need wastes 8 bytes inside the block forever, which compaction can't fix — only good size design by the programmer can.</span></figcaption>
</figure>

::: en
**Dynamic memory is "the free space left after boot plans all the static stuff."** Boot → hardware init → load the image into RAM → reserve what's known at compile time (globals/statics, stack) → the leftover free block is the dynamic-memory area, a.k.a. the heap, used by malloc (ask when you need it, return it with free; overrun it and it tells you "out of memory"). Don't confuse Dynamic Memory Allocation with DMA (card 162) — similar letters, unrelated. The core problem: "how much is left ≠ how much you can hand out," because the heap fragments, with two faces — external (enough total but not contiguous → big request fails; fixable by compaction) and internal (waste inside a block → only good size design fixes it).
:::

::: src
出處 Source：NYCU 嵌入式作業系統 OCW（106 學年度・黃育綸）Lec16「Memory」為機制與術語引據（dynamic memory area＝heap＝開機規劃靜態後剩餘、malloc vs 編譯期靜態配置、Dynamic Memory Allocation≠DMA、external vs internal fragmentation、compaction 可解外部不可解內部、memory alignment 與架構相關、control block 內的 allocation array 首尾記 run 長度與 free 時相鄰併合、max-heap 快速取最大 available block、heap 配置時取最大再切割歸還餘量 reheapify、blocking/non-blocking 的 malloc/free、pool 用 counting semaphore／control block metadata 用 mutex 保護、NIC memory pool 多種固定尺寸與 1K 封包壓垮兩塊 512 導致系統 starve、MMU 有無與位址映射）。「剩多少≠給得出來」為破碎主軸、「heap 與 allocation array 是互補的一對、各補對方不足」「pool/metadata 兩層保護接回卡160」之統整與跨卡論述為作者原創教學設計，語意與講義一致。Cited for the mechanisms/terms; the "how-much-left ≠ allocatable" spine, the "heap and allocation array are a complementary pair" framing, and the two-level-protection tie to card 160 are the author's synthesis, faithful to the lecture.
:::

---

**管這塊 heap 的兩個互補結構——各補對方的不足**——記憶體管理的 control block 裡放兩樣東西，缺一不可：

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 260" width="100%" role="img" aria-label="兩個互補結構:max-heap 把最大free block放頂端,一比就知給不給得出(快);allocation array 首尾記run長度,free時把相鄰run併起來(可整併)。heap答夠不夠大,array答free後怎麼併。">
<rect x="0" y="0" width="700" height="260" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">control block 裡的兩個互補結構</text>
<rect x="30" y="46" width="310" height="180" rx="10" fill="#2A1830" stroke="#E879C7" stroke-width="2"/>
<text x="185" y="70" text-anchor="middle" fill="#E879C7" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">max-heap（最大堆）</text>
<circle cx="185" cy="98" r="18" fill="#E879C7"/><text x="185" y="103" text-anchor="middle" fill="#0F1535" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">20</text>
<circle cx="140" cy="138" r="15" fill="#5A3A55"/><text x="140" y="143" text-anchor="middle" fill="#F5F7FC" font-size="11">18</text>
<circle cx="230" cy="138" r="15" fill="#5A3A55"/><text x="230" y="143" text-anchor="middle" fill="#F5F7FC" font-size="11">11</text>
<line x1="185" y1="116" x2="140" y2="123" stroke="#8892b0"/><line x1="185" y1="116" x2="230" y2="123" stroke="#8892b0"/>
<text x="185" y="178" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">最大 free block 永遠在頂端</text>
<text x="185" y="198" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="11">一比就知「給不給得出」O(1)</text>
<text x="185" y="216" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="10">但不知道誰跟誰相鄰 → free 不好併</text>
<rect x="360" y="46" width="310" height="180" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="515" y="70" text-anchor="middle" fill="#7FB8F0" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">allocation array（配置陣列）</text>
<g font-family="monospace" font-size="11" font-weight="700" text-anchor="middle">
<rect x="378" y="86" width="40" height="26" fill="#0E2E2B" stroke="#34C759"/><text x="398" y="104" fill="#80E0A0">4</text>
<rect x="418" y="86" width="40" height="26" fill="#2A3357" stroke="#8892b0"/><text x="438" y="104" fill="#C8D0E8">·</text>
<rect x="458" y="86" width="40" height="26" fill="#0E2E2B" stroke="#34C759"/><text x="478" y="104" fill="#80E0A0">4</text>
<rect x="498" y="86" width="40" height="26" fill="#2A1012" stroke="#E74238"/><text x="518" y="104" fill="#FF8A80">0</text>
<rect x="538" y="86" width="40" height="26" fill="#2A1012" stroke="#E74238"/><text x="558" y="104" fill="#FF8A80">3</text>
<rect x="578" y="86" width="40" height="26" fill="#2A1012" stroke="#E74238"/><text x="598" y="104" fill="#FF8A80">3</text>
</g>
<text x="515" y="134" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="11">首尾記一段 run 的長度（free=長度／用=0..n）</text>
<text x="515" y="156" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">free 時看旁邊：相鄰 free 併起來（4+3→7）</text>
<text x="515" y="178" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="10">但找最大要從頭掃到尾 → 慢</text>
<text x="515" y="206" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">heap 答「夠不夠大」· array 答「free 後怎麼併」</text>
</svg>
<figcaption>↑ <strong>兩個互補結構</strong>：<strong>max-heap</strong> 把最大的 free block 放頂端 → 一個 request 進來，一比就知道「給不給得出」（O(1) 很快），<strong>但它不知道誰跟誰相鄰，free 時不好整併</strong>；<strong>allocation array</strong> 用首尾記一段 run 的長度，free 時看旁邊、把相鄰的 free run 併起來（4+3→7），<strong>但要找最大塊得從頭掃到尾、慢</strong>。所以 control block <strong>兩個都放</strong>：heap 答「夠不夠大」、array 答「free 後怎麼併」，各補對方的盲點。<span class="en">Two complementary structures: a max-heap keeps the largest free block on top, so a request is answered in O(1) ("can I satisfy it?"), but it doesn't know adjacency and can't merge well on free; the allocation array encodes a run's length at head/tail and merges adjacent free runs on free (4+3→7), but finding the largest means scanning head-to-tail (slow). So the control block keeps both — the heap answers "is it big enough," the array answers "how to merge on free."</span></figcaption>
</figure>

**配置策略（heap-driven）**：heap 不做「剛好最省」的配對——你要 15、頂端最大是 20，它就**把 20 那塊給你、切一刀：15 給你、剩 5 還回去 → 再 re-heapify**（重新把最大的浮到頂端）。下次你要 2，它又給你當時最大的 18，切 16 還回去。簡單、快，代價是可能切出更多碎片——所以才需要 array 在 free 時做整併補救。

| 另外兩個名詞 | 一句話 |
|---|---|
| **memory alignment**（對齊） | 32-bit 系統一次抓 4 bytes 對齊字（0-3、4-7…）；去抓跨界的 3-6，不支援兩抓的 CPU 就掛——**跟架構有關**，不是程式邏輯錯 |
| **MMU**（記憶體管理單元） | 現代處理器大多有 → 位址映射像 PC 一樣方便；古早如 ARM7 沒有 MMU → address map 要自己手動處理 |

## 為什麼重要 · Why it matters

**「剩多少 ≠ 給得出來」是整個記憶體管理的靈魂。** 新手看到「還剩 60」就以為能 malloc 58，錯——破碎讓「總量」和「可配置量」脫鉤。這跟 <code>[[162-embedded-io-subsystem]]</code> 的 block device「不滿一塊要補 padding」是同一個世界觀：記憶體不是連續的水、是一格一格的磚，能不能用看的是**連續性與形狀**，不是總和。

**兩個互補結構，是「沒有單一完美資料結構」的工程現實範例。** heap 查得快但 free 不好併；array 併得好但查得慢——與其硬湊一個全能結構，不如放兩個、各做自己最強的事。這跟 <code>[[158-embedded-message-queue]]</code> 的兩條 Task Waiting List、<code>[[160-embedded-semaphore-mutex]]</code> 的 init-1 vs init-0 是同一種「互補成對」的設計智慧：把一個難題拆成兩個各自單純的子問題。

**記憶體管理自己也要被同步保護——接回卡160。** 這塊 heap 的 **pool**（那一群等價的 memory block）用 <strong>counting semaphore</strong> 管（N 塊等價資源，正是 counting 的場景）；而 control block 裡的 **metadata（heap＋allocation array）**是臨界區，要用 <strong>mutex</strong> 保護——不然兩個 task 同時改 heap 就是 <code>[[156-embedded-two-kinds-synchronization]]</code> 的 race condition。所以記憶體不是孤立章節：它的保護機制就是前面學的號誌。NIC 的 memory pool（32／50／128… 多種固定尺寸）設計不好，一個 1K 封包壓垮兩塊 512、後面的尾巴永遠進不來 → 整個系統 starve 卡死——這就是 pool 尺寸配置的真實代價。

::: en
**"How much is left ≠ how much you can hand out" is the soul of memory management.** Beginners see "60 left" and assume malloc(58) works — wrong; fragmentation decouples total from allocatable. Same worldview as card 162's block device needing padding: memory isn't continuous water but discrete bricks; usability depends on contiguity and shape, not the sum. **Two complementary structures exemplify "there is no single perfect data structure":** the heap queries fast but merges poorly on free; the array merges well but queries slowly — rather than forcing one do-it-all structure, keep two, each doing what it's best at. Same complementary-pair wisdom as card 158's two task-waiting-lists and card 160's init-1-vs-init-0. **Memory management itself must be synchronization-protected — back to card 160:** the pool (a group of equivalent blocks) is managed by a counting semaphore (N equivalent resources — exactly counting's scenario), while the control-block metadata (heap + allocation array) is a critical section needing a mutex — otherwise two tasks mutating the heap is card 156's race condition. So memory isn't an isolated chapter: its protection *is* the semaphores learned earlier. A poorly sized NIC memory pool (fixed 32/50/128… sizes) where a 1K packet crushes two 512 blocks and the tail can never arrive starves the whole system — the real cost of pool sizing.
:::

::: src
出處 Source：NYCU 嵌入式作業系統 OCW（106・黃育綸）Lec16（Memory）為機制引據（見上）。「剩多少≠給得出來為靈魂」「兩個互補結構＝沒有單一完美結構的工程現實，與 158/160 互補成對同源」「pool＝counting semaphore／metadata＝mutex 接回 160、race 接回 156」之統整與跨卡論述為作者原創。Cited for the mechanisms; the "left ≠ allocatable soul," "complementary-structures / no-single-perfect-structure (akin to 158/160)," and "pool = counting semaphore / metadata = mutex (ties to 160/156)" syntheses are the author's.
:::

## 練習題 · Practice

<figure class="lesson-hero" style="margin:10px 0">
<div id="mem163" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：剩很多，為什麼 malloc 還失敗？</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: enough free in total, yet malloc fails — external fragmentation, fixed by freeing/merging</div>
<div id="mem163-bar" style="display:flex;gap:3px;margin:8px 0;height:40px"></div>
<div id="mem163-stat" style="font-family:monospace;font-size:13px;background:#182046;border:1px solid #1E88E5;border-radius:8px;padding:9px;margin-bottom:6px"></div>
<div id="mem163-read" style="font-size:13px;margin:8px 2px;min-height:40px;line-height:1.6;background:#1A2140;border-radius:8px;padding:9px"></div>
<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">
<button type="button" id="mem163-malloc" style="flex:1;min-width:120px;padding:9px;border:none;border-radius:8px;background:#1E88E5;color:#F5F7FC;font-weight:700;cursor:pointer">malloc(5) ▶</button>
<button type="button" id="mem163-free" style="flex:1;min-width:120px;padding:9px;border:none;border-radius:8px;background:#F2C14E;color:#0F1535;font-weight:700;cursor:pointer">釋放 B 塊（free）🔁</button>
<button type="button" id="mem163-reset" style="flex:1;min-width:90px;padding:9px;border:none;border-radius:8px;background:#2A3357;color:#F5F7FC;font-weight:700;cursor:pointer">重設</button>
</div>
</div>
<script>
(function(){
  // 12 cells: A=blue(3), free, B=magenta(2), free(4), C=green(1)
  var INIT=["A","A","A","0","0","B","B","0","0","0","0","C"];
  var cells=INIT.slice();
  var COL={"A":"#1E88E5","B":"#E879C7","C":"#34C759","N":"#A78BFA"};
  var bar=document.getElementById("mem163-bar");
  var stat=document.getElementById("mem163-stat");
  var read=document.getElementById("mem163-read");
  function largestRun(){ var best=0,cur=0; for(var i=0;i<cells.length;i++){ if(cells[i]==="0"){cur++; if(cur>best)best=cur;} else cur=0; } return best; }
  function totalFree(){ var t=0; for(var i=0;i<cells.length;i++) if(cells[i]==="0") t++; return t; }
  function render(){
    bar.innerHTML="";
    for(var i=0;i<cells.length;i++){
      var d=document.createElement("div");
      var v=cells[i];
      d.style.cssText="flex:1;border-radius:4px;border:1px solid #0F1535;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:"+(v==="0"?"#8892b0":"#0F1535")+";background:"+(v==="0"?"#F5F7FC":COL[v]);
      d.textContent=v==="0"?"":v;
      bar.appendChild(d);
    }
    stat.innerHTML='總 free：<b style="color:#80E0A0">'+totalFree()+'</b> 格　｜　最大連續：<b style="color:#FFD166">'+largestRun()+'</b> 格';
  }
  document.getElementById("mem163-malloc").onclick=function(){
    var need=5, run=largestRun(), tf=totalFree();
    if(run>=need){
      // fill first run of >=need with N
      var cur=0,start=-1;
      for(var i=0;i<cells.length;i++){ if(cells[i]==="0"){ if(start<0)start=i; cur++; if(cur>=need)break; } else {cur=0;start=-1;} }
      for(var j=start;j<start+need;j++) cells[j]="N";
      read.innerHTML='<span style="color:#34C759;font-weight:700">malloc(5) 成功</span>：找到一塊 ≥5 的連續 free run，配 5 格（紫 N）。現在連續性夠了才給得出來。';
    }else{
      read.innerHTML='<span style="color:#FF8A80;font-weight:700">malloc(5) 失敗！</span>總 free＝<b>'+tf+'</b>（≥5）但<b style="color:#FFD166">最大連續只有 '+run+'</b> &lt; 5 → 這就是 <b>external 外部破碎</b>：加起來夠、但不連續。先按「釋放 B 塊」把相鄰 free 併起來看看。';
    }
    render();
  };
  document.getElementById("mem163-free").onclick=function(){
    var had=false; for(var i=0;i<cells.length;i++) if(cells[i]==="B"){cells[i]="0";had=true;}
    if(had) read.innerHTML='<span style="color:#F2C14E;font-weight:700">free(B)</span>：B 的兩格還回去，和旁邊的 free 併成一大塊連續區（＝compaction/整併的效果）。現在再按 <b>malloc(5)</b>，就給得出來了！';
    else read.innerHTML='B 已經釋放過了。按「重設」從頭玩。';
    render();
  };
  document.getElementById("mem163-reset").onclick=function(){ cells=INIT.slice(); read.innerHTML='初始：A(3)、B(2)、C(1) 已配置，中間散著 free。先按 <b>malloc(5)</b> 看它為什麼失敗。'; render(); };
  read.innerHTML='初始：A(3)、B(2)、C(1) 已配置，中間散著 free。先按 <b>malloc(5)</b> 看它為什麼失敗。';
  render();
})();
</script>
<figcaption>↑ 先按 <strong>malloc(5)</strong>：總 free 有 6 格、卻失敗，因為最大連續只有 4（external 破碎）。再按 <strong>釋放 B 塊</strong>：B 的格子和旁邊 free 併成連續大塊，<strong>同一個 malloc(5) 就成功了</strong>——這就是「連續性，不是總量」決定給不給得出。<span class="en">Press malloc(5): 6 cells free total yet it fails because the largest contiguous run is only 4 (external fragmentation). Press "free B": B's cells merge with neighbours into one contiguous block, and the same malloc(5) now succeeds — contiguity, not total, decides.</span></figcaption>
</figure>

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz163" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：哪種破碎、怎麼解</div>
<div id="qz163-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz163-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz163-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="系統回報總共還剩 60 bytes，但 <b>malloc(58)</b> 卻失敗。最可能的原因與解法是？";
  var OPT=["external 外部破碎：free 不連續（最大連續 &lt; 58）→ 用 compaction 整併搬運來解","internal 內部破碎：block 內部浪費 → 用 compaction 來解","記憶體真的不夠，加大 RAM 就好","alignment 對齊問題，換 CPU"]; var ANS=0;
  var EXP="【正解】A。總 free 60 ≥ 58 卻失敗，典型 external（外部）破碎：free 的格子加起來夠，但被切得不連續，沒有一塊連續的 58。解法是 compaction（整併搬運，像磁碟重組）把 free 區塊集中成連續。注意：compaction 只能解外部破碎；internal（內部）破碎是 block 內部的浪費，compaction 救不了，只能靠 programmer 把尺寸設計好。";
  var qEl=document.getElementById("qz163-q"), oEl=document.getElementById("qz163-opts"), eEl=document.getElementById("qz163-exp");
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
<figcaption>↑ 點一個選項即時對錯＋解析。關鍵：總量夠卻失敗＝external 破碎、compaction 可解；internal 破碎只能靠設計。<span class="en">Click for instant feedback; the key: enough total yet failing = external fragmentation (compaction fixes it); internal fragmentation can only be fixed by design.</span></figcaption>
</figure>

## 一句話帶走 · One line to take away

**動態記憶體的核心是「剩多少 ≠ 給得出來」——破碎讓總量和可配置量脫鉤。破碎有兩張臉：external（加起來夠但不連續，compaction 可解）、internal（block 內部浪費，只能靠設計）。管它靠兩個互補結構：max-heap 快速答『夠不夠大』、allocation array 答『free 後怎麼併』。而這塊記憶體的 pool 用 counting semaphore、metadata 用 mutex 保護——記憶體管理的保命符，就是前面學的號誌。**

::: en
**The heart of dynamic memory is "how much is left ≠ how much you can hand out" — fragmentation decouples total from allocatable. Two faces: external (enough total but not contiguous; compaction fixes it) and internal (waste inside a block; only design fixes it). It's managed by two complementary structures: a max-heap answers "is it big enough" fast, an allocation array answers "how to merge on free." And this memory's pool is guarded by a counting semaphore, its metadata by a mutex — memory management's safety belt is the semaphores learned earlier.**
:::
