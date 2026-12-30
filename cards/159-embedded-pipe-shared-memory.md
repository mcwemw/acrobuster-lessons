---
id: "159"
slug: embedded-pipe-shared-memory
tag: 嵌入式作業系統
title: "IPC 三兄弟的光譜：你拿到多少『附贈的同步』——訊息佇列、pipe、共享記憶體"
title_en: "The IPC Spectrum — How Much Synchronization Comes Bundled: Message Queue, Pipe, Shared Memory"
title_short: Pipe 與共享記憶體
summary: 我的統整觀點：訊息佇列、pipe、共享記憶體這三種行程間通訊（IPC），差別不只是『怎麼傳』，而是一條更有用的軸——『OS 幫你把同步附贈了多少』。①共享記憶體（shared memory）最快：OS 只給你一塊兩個行程都看得到的記憶體，直接讀寫、不經核心緩衝、不 copy，但它幾乎零附贈同步——誰能寫、何時能讀全要你自己用 semaphore/mutex 扛（回卡156 的資源同步）。②pipe（水管）附贈了活動同步：空了讀方被 block、滿了寫方被 block，自動等待喚醒；但它是『無結構的 byte stream』——送 5 個 byte 不等於收到 5 個，沒有訊息邊界、只有 FIFO、不支援優先序；它用兩個 descriptor（一讀一寫），並能用 select 做『不忙等的非同步等待』（接回卡155）。③訊息佇列附贈最多：活動同步＋訊息邊界結構＋可選優先序。所以這條光譜是：附贈越多越安全好用，但通常越慢／拷貝越多；共享記憶體最快卻最『裸』，要你自己補同步。選 IPC＝在『安全省事』與『速度』之間，照你的應用挑一個點。
summary_en: "My unifying view: message queue, pipe, and shared memory (three IPC mechanisms) differ not merely in *how* they move data but along a more useful axis — *how much synchronization the OS bundles for you*. (1) Shared memory is fastest: the OS just hands you a region both processes can see, read/written directly — no kernel buffer, no copy — but it bundles almost zero sync; who may write and when you may read is entirely yours to enforce with a semaphore/mutex (back to card 156's resource sync). (2) A pipe bundles activity sync: empty blocks the reader, full blocks the writer, auto wait/wake; but it is an *unstructured byte stream* — writing 5 bytes doesn't mean receiving 5, no message boundaries, FIFO only, no priority; it uses two descriptors (one read, one write) and can use select for *non-busy-wait asynchronous waiting* (back to card 155). (3) A message queue bundles the most: activity sync + message-boundary structure + optional priority. So the spectrum: more bundled = safer and easier but usually slower / more copying; shared memory is fastest yet most 'raw,' requiring you to add the sync. Choosing an IPC = picking a point between 'safe and easy' and 'fast,' by your application."
links: [158-embedded-message-queue, 156-embedded-two-kinds-synchronization, 157-embedded-os-concept-map, 155-embedded-signal-timer]
---

## 是什麼 · What it is

**三種行程間通訊（IPC），別只比『怎麼傳』，要比『OS 幫你把同步附贈了多少』。** 讀過 <code>[[158-embedded-message-queue]]</code>（訊息佇列）之後，再加上 pipe 和共享記憶體，你會發現它們排成一條很有用的光譜——附贈的同步越多，用起來越安全省事，但通常越慢；越少，越快越自由，但出錯全算你的。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 300" width="100%" role="img" aria-label="IPC 光譜：左端共享記憶體最快但零附贈同步(自備 semaphore)、中間 pipe 附贈活動同步但是無結構 byte stream、右端訊息佇列附贈最多(活動同步+訊息邊界+優先序)。軸向:左=快/裸、右=安全/省事。">
<rect x="0" y="0" width="700" height="300" rx="16" fill="#0F1535"/>
<text x="350" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="17" font-weight="700">IPC 光譜：你拿到多少『附贈的同步』</text>
<text x="350" y="50" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="12">how much synchronization the OS bundles — fast/raw ←→ safe/easy</text>
<!-- 軸 -->
<line x1="60" y1="92" x2="640" y2="92" stroke="#3A4680" stroke-width="2" marker-start="url(#axL)" marker-end="url(#axR)"/>
<text x="90" y="80" fill="#22C3B8" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">快 · 裸（自備同步）</text>
<text x="610" y="80" text-anchor="end" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">安全 · 省事（附贈多）</text>
<defs>
<marker id="axL" markerWidth="9" markerHeight="9" refX="3" refY="3" orient="auto"><path d="M6 0 L0 3 L6 6 z" fill="#3A4680"/></marker>
<marker id="axR" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#3A4680"/></marker>
</defs>
<!-- 共享記憶體 -->
<rect x="40" y="112" width="190" height="150" rx="10" fill="#0E2E2B" stroke="#22C3B8" stroke-width="2"/>
<text x="135" y="136" text-anchor="middle" fill="#22C3B8" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">共享記憶體</text>
<text x="135" y="154" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">shared memory</text>
<text x="135" y="178" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">最快：直接讀寫</text>
<text x="135" y="196" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">不經核心緩衝·不 copy</text>
<text x="135" y="222" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">零附贈同步</text>
<text x="135" y="240" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">自備 semaphore/mutex</text>
<!-- pipe -->
<rect x="255" y="112" width="190" height="150" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="350" y="136" text-anchor="middle" fill="#1E88E5" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">pipe 水管</text>
<text x="350" y="154" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">byte stream</text>
<text x="350" y="178" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">附贈活動同步</text>
<text x="350" y="196" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">空擋讀·滿擋寫·可 select</text>
<text x="350" y="222" text-anchor="middle" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">無結構 byte</text>
<text x="350" y="240" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">無訊息邊界·只 FIFO</text>
<!-- 訊息佇列 -->
<rect x="470" y="112" width="190" height="150" rx="10" fill="#241A3A" stroke="#A78BFA" stroke-width="2"/>
<text x="565" y="136" text-anchor="middle" fill="#A78BFA" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">訊息佇列</text>
<text x="565" y="154" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">message queue（卡158）</text>
<text x="565" y="178" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">附贈最多</text>
<text x="565" y="200" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">活動同步＋訊息邊界</text>
<text x="565" y="222" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">＋可選優先序</text>
<text x="565" y="240" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10">結構化·最省事</text>
<text x="350" y="286" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">三者都能做『生產者–消費者』；差別在附贈的同步與結構，換來的代價是速度</text>
</svg>
<figcaption>↑ <strong>IPC 光譜</strong>：同樣是行程間傳資料，三種機制差在「OS 附贈多少同步」。<strong>共享記憶體</strong>最快（直接讀寫同一塊、不 copy），但幾乎零附贈同步——資源同步要你自己用 semaphore/mutex 扛；<strong>pipe</strong> 附贈了活動同步（空擋讀、滿擋寫、可用 select 非同步等待），但資料是無結構 byte stream（沒有訊息邊界、只 FIFO）；<strong>訊息佇列</strong>附贈最多（活動同步＋訊息邊界＋可選優先序），最省事。越往右越安全省事，越往左越快越自由。<span class="en">The IPC spectrum: all three move data between processes, differing in how much sync the OS bundles. Shared memory is fastest (direct access to one region, no copy) but bundles almost no sync — you own resource sync via semaphore/mutex; a pipe bundles activity sync (empty blocks the reader, full the writer, select for async waiting) but data is an unstructured byte stream (no message boundaries, FIFO only); a message queue bundles the most (activity sync + message boundaries + optional priority), the easiest to use. Rightward = safer/easier, leftward = faster/freer.</span></figcaption>
</figure>

**三者對照**——

| | 共享記憶體 shared memory | pipe 水管 | 訊息佇列 message queue |
|---|---|---|---|
| 資料單位 | 原始記憶體（你自己定格式） | **byte stream**（無結構） | **訊息**（有邊界） |
| 附贈同步 | **幾乎零**（自備 semaphore） | 活動同步（空/滿自動 block-wake） | 活動同步（兩張等待清單） |
| 順序／優先序 | 看你怎麼用 | **只 FIFO**，無優先序 | FIFO，**可選優先序** |
| 速度／開銷 | **最快**（直接讀寫、不 copy） | 中（經核心緩衝） | 中（可能 copy，見卡158） |
| 典型用途 | 大量資料共享、要極快 | 生產者–消費者、shell 的 `\|` | 結構化訊息傳遞、廣播 |

::: en
**Side by side.** Shared memory: data unit = raw memory (you define the format); bundled sync ≈ none (bring your own semaphore); ordering = up to you; speed = fastest (direct, no copy); use = large/fast data sharing. Pipe: data unit = byte stream (unstructured); bundled sync = activity sync (auto block/wake on empty/full); ordering = FIFO only, no priority; speed = medium (via kernel buffer); use = producer–consumer, the shell's `|`. Message queue: data unit = messages (bounded); bundled sync = activity sync (two waiting lists); ordering = FIFO with optional priority; speed = medium (may copy, see card 158); use = structured messaging, broadcast.
:::

::: src
出處 Source：NYCU 嵌入式作業系統 OCW（106 學年度・黃育綸）Lec15「Pipe、Shared Memory」為機制之引據（pipe＝無結構 byte stream、送 N byte ≠ 收 N byte、兩個 descriptor 一讀一寫、只 FIFO 無優先序、空/滿阻塞、named vs unnamed pipe、select 非同步等待避免 busy-wait、shared memory 各行程自有位址空間需告知位置、用 semaphore 開啟、最快）。「IPC 光譜＝附贈同步多寡」這條統整軸、三者對照與下方 worked example／互動為作者統整與教學設計，語意與講義一致。Cited for the mechanisms; the "IPC spectrum = how much sync is bundled" axis and the worked example/interactive are the author's synthesis, faithful to the lecture.
:::

---

**pipe 的招牌反直覺：送 5 個 byte，不等於收到 5 個（§ byte stream）**——pipe 像一根水管，裡面流的是**沒有結構的 byte**，不是一包一包的訊息。所以「送方送了 5 個 byte，收方會收到幾個？」這問題本身是錯的——收方愛讀幾個讀幾個：R1 讀 1 個、R2 讀 3 個，管裡就還剩 1 個。**寫入的邊界在讀取時完全消失**，這是 pipe 跟訊息佇列最大的不同。

<figure class="lesson-hero" style="margin:10px 0">
<div id="pip159" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：pipe 是 byte stream（寫入邊界會消失）</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: write 5 bytes, then read 1 / read 3 — reads ignore write boundaries, leftover stays</div>
<svg viewBox="0 0 520 70" width="100%" role="img" aria-label="互動 pipe：一條 byte 水管，寫入加 byte、讀取移走 byte,顯示剩幾個。">
<g id="pip159-strip"></g>
</svg>
<div id="pip159-read" style="font-size:13px;margin:8px 2px;min-height:42px;line-height:1.6;background:#1A2140;border-radius:8px;padding:9px"></div>
<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">
<button type="button" id="pip159-w" style="flex:1;min-width:120px;padding:9px;border:none;border-radius:8px;background:#1E88E5;color:#F5F7FC;font-weight:700;cursor:pointer">送方寫 5 bytes ▶</button>
<button type="button" id="pip159-r1" style="padding:9px 12px;border:none;border-radius:8px;background:#F2C14E;color:#0F1535;font-weight:700;cursor:pointer">收方讀 1</button>
<button type="button" id="pip159-r3" style="padding:9px 12px;border:none;border-radius:8px;background:#F2C14E;color:#0F1535;font-weight:700;cursor:pointer">收方讀 3</button>
<button type="button" id="pip159-reset" style="padding:9px 12px;border:none;border-radius:8px;background:#2A3357;color:#F5F7FC;font-weight:700;cursor:pointer">重設</button>
</div>
</div>
<script>
(function(){
  var MAX=12, buf=[], nid=1;
  var strip=document.getElementById("pip159-strip");
  var read=document.getElementById("pip159-read");
  function draw(msg){
    var h=""; var n=Math.min(buf.length,MAX);
    for(var i=0;i<MAX;i++){
      var x=20+i*40; var on=i<buf.length;
      h+='<rect x="'+x+'" y="14" width="36" height="34" rx="5" fill="'+(on?"#122A44":"#141A33")+'" stroke="'+(on?"#1E88E5":"#2A3357")+'" stroke-width="1.5"/>';
      if(on){h+='<text x="'+(x+18)+'" y="36" fill="#7FB8F0" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700" text-anchor="middle">'+buf[i]+'</text>';}
    }
    strip.innerHTML=h;
    read.innerHTML='管裡現有 <b>'+buf.length+'</b> 個 byte（FIFO，先進先出）<br>'+(msg||'按「送方寫 5 bytes」灌入，再用「讀 1 / 讀 3」取——你會看到讀取<b>不照寫入的邊界</b>。');
  }
  document.getElementById("pip159-w").onclick=function(){
    if(buf.length+5>MAX){draw('<b style="color:#E74238">管快滿了！</b>再寫會超過顯示上限——真實 pipe 滿了時，寫方會被 block（活動同步）。先讀掉一些再寫。');return;}
    for(var i=0;i<5;i++)buf.push("b"+(nid++)); draw('送方一次寫入 <b style="color:#7FB8F0">5 個 byte</b>。注意：這「5 個一批」的邊界，收方讀的時候<b>看不到</b>。');
  };
  function rd(k){
    if(buf.length===0){draw('<b style="color:#F2C14E">管是空的！</b>收方讀不到 → 被 block（活動同步：等有 byte 進來才被喚醒）。');return;}
    var got=Math.min(k,buf.length); buf.splice(0,got);
    draw('收方要讀 '+k+' 個，實際讀到 <b style="color:#80E0A0">'+got+'</b> 個 → 管裡還剩 <b>'+buf.length+'</b> 個。<b style="color:#F2C14E">看到了嗎？</b>讀取量跟當初「寫 5」的邊界無關——byte stream 沒有訊息邊界。');
  }
  document.getElementById("pip159-r1").onclick=function(){rd(1);};
  document.getElementById("pip159-r3").onclick=function(){rd(3);};
  document.getElementById("pip159-reset").onclick=function(){buf=[]; nid=1; draw();};
  draw();
})();
</script>
<figcaption>↑ <strong>動手玩的 pipe byte stream</strong>：按「寫 5 bytes」灌一批，再按「讀 1」「讀 3」——你會看到收方讀到的數量，跟送方「一批 5 個」的邊界完全無關（讀 1 剩 4、再讀 3 剩 1）。這就是 pipe 跟訊息佇列的關鍵差異：pipe 裡**只有 byte、沒有訊息邊界**，所以也無法支援優先序。管空了讀方 block、管滿了寫方 block（活動同步）。<span class="en">Interactive pipe byte stream: write a batch of 5, then read 1 / read 3 — the amount read has nothing to do with the sender's "batch of 5" boundary (read 1 leaves 4, read 3 leaves 1). That is the key difference from a message queue: a pipe holds only bytes, no message boundaries, so it can't support priority either. Empty blocks the reader, full blocks the writer (activity sync).</span></figcaption>
</figure>

**pipe 的另外兩個重點**：

- **兩個 descriptor（一讀一寫）**：開 pipe 會拿到一組兩個 descriptor `fd[0]`（讀）、`fd[1]`（寫），各司其職——拿寫的 descriptor 去讀會錯。跟你寫 C 開檔拿一個 file descriptor 類似，只是 pipe 把讀/寫分成兩個。
- **named vs unnamed pipe**：**unnamed pipe（無名）**不出現在檔案系統裡，常用在有親屬關係的行程間（像 shell 的 `cmd1 | cmd2`）；**named pipe（有名，FIFO）**在檔案系統裡有個名字、像檔案一樣可被開啟，讓**沒有親屬關係**的行程也能接上。
- **用 select 做『不忙等』的非同步等待**：你不知道 pipe 何時會有料／有空位，與其寫個迴圈一直去問（**busy-wait**，空轉燒 CPU），不如用 **select**：把 descriptor 登記給 OS，說「ready for read／ready for write 時再叫我」，期間去做別的事。這跟 <code>[[155-embedded-signal-timer]]</code> 的 signal 是同一個非同步樣式——**不預測時機、只登記反應，由一個「盯哨的」在狀態到時叫你**（講義的比喻：你不知道地震何時來，但可以派人盯著，一發生就通知你）。

---

**共享記憶體：最快，但它把同步整碗交還給你（§ shared memory）**——每個行程有自己的位址空間（address space），彼此看不到對方的記憶體。共享記憶體就是 OS 開一塊**兩個行程都 map 得到**的區域：你寫進去，對方立刻讀得到，**不經核心緩衝、不做 copy**——所以它是三者裡**最快**的。代價是：OS 幾乎什麼同步都不幫你做。

> **關鍵推論**：共享記憶體把 <code>[[156-embedded-two-kinds-synchronization]]</code> 的**資源同步整碗還給你**。兩個行程同時寫同一塊、就是 race condition——要自己配 **semaphore／mutex** 保護（講義裡開共享記憶體時正是搭一個 semaphore）。這也正好解釋了 pipe/訊息佇列為什麼「慢一點」：它們多做的事（緩衝、邊界、自動 block-wake）就是幫你把同步附贈好了；共享記憶體省掉這些所以快，但省掉的部分變成你的責任。開共享記憶體時要給大小、權限（read-only／owner 等）與一個系統 key，**有相同 key 的行程才找得到同一塊**。

## 為什麼重要 · Why it matters

**「附贈多少同步」這條軸，把三個 IPC 機制從『三個要背的 API』變成『一條可推理的光譜』。** 一旦抓到「越往快走、同步責任越回到你身上」，你選 IPC 就不再靠記憶，而是問兩個問題：我**在乎速度到什麼程度**？我**願意自己扛多少同步**？要極快又能自己管好同步（例如大塊影像緩衝）→ 共享記憶體；要簡單的串流生產者–消費者 → pipe；要結構化訊息、甚至廣播／優先序 → 訊息佇列。這跟 <code>[[158-embedded-message-queue]]</code> 講的 copy 開銷是同一枚硬幣的兩面：共享記憶體快，正因為它不 copy。

**它也把前幾張卡的線收攏起來。** pipe 的 **select／非同步等待**接回 <code>[[155-embedded-signal-timer]]</code> 的「不預測時機、只登記反應」；共享記憶體要你**自備 mutex**，直接把你丟回 <code>[[156-embedded-two-kinds-synchronization]]</code> 的資源同步；而三者全都是「生產者–消費者」的載體，呼應 <code>[[157-embedded-os-concept-map]]</code> 那條「插隊是病、不可分割是藥」的主線——只是這次換個問法：**OS 替你把『藥』附贈了多少？** 附贈越少（共享記憶體），你越要自己開藥。

**最後一個實務判斷力：快不一定好。** 共享記憶體最快，但「最快」常常也是「最容易出 race、最難除錯」的那個——因為沒有任何護欄。工程上的成熟，不是永遠挑最快的，而是**挑剛好夠用、且你扛得起其同步責任**的那一個。這正是嵌入式/即時系統設計反覆出現的那種權衡。

::: en
**The "how much sync is bundled" axis turns three IPC mechanisms from three APIs to memorize into one reasoned spectrum.** Once you grasp "the faster you go, the more sync responsibility returns to you," choosing an IPC is no longer memory but two questions: how much do I care about speed, and how much sync am I willing to own? Extreme speed with self-managed sync (e.g. a large image buffer) → shared memory; a simple streaming producer–consumer → pipe; structured messages, even broadcast/priority → message queue. This is the other face of the copy overhead in <code>[[158-embedded-message-queue]]</code>: shared memory is fast precisely because it doesn't copy. It also gathers the earlier cards' threads: the pipe's select/async waiting ties back to <code>[[155-embedded-signal-timer]]</code> ("don't predict the timing, register the reaction"); shared memory's bring-your-own-mutex drops you straight into <code>[[156-embedded-two-kinds-synchronization]]</code>'s resource sync; and all three are producer–consumer carriers, echoing <code>[[157-embedded-os-concept-map]]</code>'s spine ("cutting-in is the disease, indivisibility the cure") — reframed here as: how much of the cure did the OS bundle for you? The less it bundles (shared memory), the more you must prescribe yourself. A final piece of judgment: fast isn't always good — shared memory is fastest, but "fastest" is often "most race-prone and hardest to debug" because it has no guardrails. Engineering maturity isn't always picking the fastest; it's picking the one that is *just enough and whose sync burden you can carry* — the recurring trade-off of embedded/real-time design.
:::

::: src
出處 Source：NYCU 嵌入式作業系統 OCW（106・黃育綸）Lec15（Pipe、Shared Memory）為機制引據。「IPC 光譜＝附贈同步多寡」「快不一定好／選剛好夠用」之統整與跨卡收攏（select↔卡155、自備 mutex↔卡156、生產者–消費者↔卡157/158）為作者原創論述。Cited for the mechanisms; the "IPC spectrum = bundled-sync" axis, the "fast isn't always good" judgment, and the cross-card gathering are the author's.
:::

## 練習題 · Practice

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz159" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：byte stream 會剩幾個？</div>
<div id="qz159-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz159-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz159-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="送方往一個空 pipe 寫入 5 個 byte。接著 R1 讀 2 個 byte、R2 讀 1 個 byte。此時 pipe 裡還剩幾個 byte？（提示：pipe 是無結構 byte stream）";
  var OPT=["5（因為送方送了 5 個就要收 5 個）","0（讀過就清空）","2","無法判斷，要看訊息邊界"]; var ANS=2;
  var EXP="【正解】2。pipe 是 byte stream，沒有訊息邊界：寫入的「5 個一批」在讀取時不存在。R1 讀 2、R2 讀 1，共取走 3 個，5−3＝剩 2 個留在管裡。選項 D 錯在『pipe 根本沒有訊息邊界可看』——那是訊息佇列(卡158)才有的東西。";
  var qEl=document.getElementById("qz159-q"), oEl=document.getElementById("qz159-opts"), eEl=document.getElementById("qz159-exp");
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
<figcaption>↑ 點一個選項即時對錯＋解析。算得出「剩 2」、且知道『pipe 沒有訊息邊界』，就代表你抓到 byte stream 跟訊息佇列的本質差異。<span class="en">Click for instant feedback; getting "2 left" and knowing a pipe has no message boundaries means you grasp the essential difference between a byte stream and a message queue.</span></figcaption>
</figure>

## 一句話帶走 · One line to take away

**三種 IPC 的真正差別，是『OS 附贈了多少同步』：共享記憶體最快但零附贈（自備 mutex＝卡156 資源同步整碗還你）、pipe 附贈活動同步但資料是無結構 byte stream（送 5 ≠ 收 5、只 FIFO、可用 select 非同步等待）、訊息佇列附贈最多（活動同步＋訊息邊界＋優先序）。選 IPC＝在『速度』與『願意自己扛多少同步』之間挑一個點——快不一定好。**

::: en
**The real difference among the three IPCs is how much sync the OS bundles: shared memory is fastest but bundles none (bring your own mutex = card 156's resource sync, handed back whole); a pipe bundles activity sync but data is an unstructured byte stream (write 5 ≠ read 5, FIFO only, select for async waiting); a message queue bundles the most (activity sync + message boundaries + priority). Choosing an IPC = picking a point between speed and how much sync you're willing to own — and fast isn't always good.**
:::
