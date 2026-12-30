---
id: "158"
slug: embedded-message-queue
tag: 嵌入式作業系統
title: "訊息佇列：一個資料結構，同時要兩類同步——『生產者–消費者』怎麼把抽象的同步變具體"
title_en: "Message Queues: One Data Structure That Needs Both Kinds of Synchronization — How Producer–Consumer Makes Abstract Sync Concrete"
title_short: 訊息佇列
summary: 我的統整觀點：訊息佇列（message queue）不是一個新機制，它是卡156『兩類同步』的實體教材。一條有容量上限的佇列被『生產者』放訊息、被『消費者』取訊息，它同時逼你面對兩類同步：①佇列的緩衝區被送方和收方同時碰，是資源同步（要互斥保護）；②滿了送不進、空了取不到，就得等——送方滿了被 block 進『Sending Task Waiting List』、收方空了被 block 進『Receiving Task Waiting List』，到有空位／有料那刻才被喚醒，這是活動同步。所以兩個等待清單不是實作細節，它們就是『兩類同步』在一個資料結構上的具象。其餘設計都圍著這條線轉：阻塞策略（不等／等一下／等到底）、讀法（讀走就砍的 destructive vs 留著給多人讀的 non-destructive，後者才能做廣播）、配置（共用大通鋪 system pool 會超賣 vs 獨占 private buffer）、以及拷貝開銷（跨行程要 copy，量大會嚴重拖效能）。
summary_en: "My unifying view: a message queue is not a new mechanism — it is the physical teaching material for card 156's 'two kinds of synchronization.' A bounded queue that a producer fills and a consumer drains forces both kinds at once: (1) the queue's buffer is touched by sender and receiver together — resource synchronization (needs mutual exclusion); (2) full means you can't send, empty means you can't receive, so you must wait — a full-blocked sender goes on the Sending Task Waiting List, an empty-blocked receiver on the Receiving Task Waiting List, each woken the instant a slot frees / data arrives — activity synchronization. So the two waiting lists aren't an implementation detail; they are 'two kinds of sync' made concrete on one data structure. Everything else orbits this line: blocking policy (don't wait / wait a while / wait forever), read mode (destructive removes on read vs non-destructive leaves it for multiple readers — only the latter supports broadcast), allocation (shared system pool that overbooks vs dedicated private buffer), and copy overhead (inter-process copies can badly hurt throughput)."
links: [156-embedded-two-kinds-synchronization, 157-embedded-os-concept-map, 155-embedded-signal-timer, 154-embedded-scheduler-preemptive-priority]
---

## 是什麼 · What it is

**訊息佇列把卡156那條抽象的「兩類同步」變成一個你摸得到的資料結構。** 讀 <code>[[156-embedded-two-kinds-synchronization]]</code> 時，「資源同步 vs 活動同步」還是兩個概念；到了訊息佇列，它們同時長在同一個東西上——一條**有容量上限**的佇列，生產者往裡放、消費者往外取。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 680 320" width="100%" role="img" aria-label="訊息佇列三劍客：IKARI 守佇列緩衝區(一次一人動它=資源同步)、5A10 當生產者(佇列滿了就被 block 進 Sending Waiting List)、Manten 當消費者(佇列空了就被 block 進 Receiving Waiting List)。">
<rect x="0" y="0" width="680" height="320" rx="16" fill="#0F1535"/>
<text x="340" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="17" font-weight="700">訊息佇列＝一個資料結構，兩類同步同時上身</text>
<text x="340" y="52" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="12">one queue, both kinds of synchronization at once</text>
<!-- 生產者 -->
<text x="92" y="86" text-anchor="middle" fill="#1E88E5" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">生產者 producer</text>
<path d="M150 150 L250 150" stroke="#1E88E5" stroke-width="3" fill="none" marker-end="url(#mq1)"/>
<text x="200" y="140" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">送 send</text>
<!-- 佇列 -->
<g stroke="#0A0A0F" stroke-width="1.5">
<rect x="256" y="132" width="40" height="36" fill="#34C759"/><rect x="296" y="132" width="40" height="36" fill="#34C759"/>
<rect x="336" y="132" width="40" height="36" fill="#1A2140"/><rect x="376" y="132" width="40" height="36" fill="#1A2140"/>
</g>
<text x="336" y="118" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">佇列緩衝區（容量上限）· 一次一人動它＝資源同步</text>
<text x="336" y="188" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">FIFO buffer, bounded capacity</text>
<!-- 消費者 -->
<path d="M416 150 L516 150" stroke="#F2C14E" stroke-width="3" fill="none" marker-end="url(#mq2)"/>
<text x="466" y="140" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">收 receive</text>
<text x="574" y="86" text-anchor="middle" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">消費者 consumer</text>
<defs>
<marker id="mq1" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#1E88E5"/></marker>
<marker id="mq2" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#F2C14E"/></marker>
</defs>
<image href="../assets/acro-5a10.png" x="40" y="168" width="100" height="110"/>
<image href="../assets/acro-ikari.png" x="286" y="196" width="94" height="110"/>
<image href="../assets/acro-manten.png" x="526" y="168" width="104" height="110"/>
<g font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#C8D0E8">
<text x="90" y="292">5A10：滿了被 block</text>
<text x="333" y="292">IKARI 守緩衝區</text>
<text x="578" y="292">Manten：空了被 block</text>
</g>
</svg>
<figcaption>↑ 萌蝦三劍客<strong>扮演</strong>訊息佇列的兩類同步：<strong>IKARI</strong> 守佇列緩衝區，一次只放一人動它（<strong>資源同步</strong>）；<strong>5A10</strong> 當生產者，佇列<strong>滿了</strong>送不進，就被 block 進 <strong>Sending Task Waiting List</strong>（<strong>活動同步</strong>：等有空位才被喚醒）；<strong>Manten</strong> 當消費者，佇列<strong>空了</strong>取不到，就被 block 進 <strong>Receiving Task Waiting List</strong>（<strong>活動同步</strong>：等有料才被喚醒）。<span class="en">The trio role-play the queue's two kinds of sync: IKARI guards the buffer (one at a time = resource sync); 5A10 the producer blocks onto the Sending Task Waiting List when the queue is full (activity sync: woken when a slot frees); Manten the consumer blocks onto the Receiving Task Waiting List when the queue is empty (activity sync: woken when data arrives).</span></figcaption>
</figure>

**訊息佇列的組成**——跟 semaphore 類似，它是一個核心物件（kernel object），有名稱/ID，外加一塊存資料的緩衝區與兩張等待清單：

| 欄位 | 是什麼 |
|---|---|
| Q 名稱／Q ID | 識別這個佇列（像 semaphore 的 name/id） |
| 緩衝區 buffer | 真正存訊息的記憶體 |
| Q 長度 queue length | 最多能放**幾則**訊息（例：4 則） |
| 單則最大長度 max message length | 每則訊息最多**多大**（例：1K）；兩者相乘＝緩衝區大小 |
| **Receiving Task Waiting List** | 佇列**空**時，取不到訊息而被 block 的收方們排這裡 |
| **Sending Task Waiting List** | 佇列**滿**時，送不進訊息而被 block 的送方們排這裡 |

> 我的統整：**兩張等待清單不是實作細節，它們就是卡156「兩類同步」在一個資料結構上的具象。** 收方清單對應「空了要等料」、送方清單對應「滿了要等位」——兩者都是**活動同步**（等某個狀態到）；而緩衝區本身被送收雙方同時碰，是**資源同步**（要互斥）。一個訊息佇列，把兩類同步縫在一起。

::: en
**Anatomy of a message queue.** Like a semaphore, it is a kernel object with a name/ID, plus a data buffer and two waiting lists: Q length (how *many* messages fit, e.g. 4), max message length (how *big* each may be, e.g. 1K; their product is the buffer size), a Receiving Task Waiting List (receivers blocked because the queue is *empty*), and a Sending Task Waiting List (senders blocked because the queue is *full*). My unifying point: the two waiting lists aren't an implementation detail — they are card 156's "two kinds of sync" made concrete on one structure. The receiving list is "empty → wait for data," the sending list is "full → wait for a slot" — both *activity synchronization*; meanwhile the buffer, touched by both sides, is *resource synchronization* (needs mutual exclusion). One queue stitches both kinds together.
:::

::: src
出處 Source：NYCU 嵌入式作業系統 OCW（106 學年度・黃育綸）Lec14「Message Queues」為機制與術語之引據（Q length / max message length、Receiving & Sending Task Waiting List、full/empty 狀態機、阻塞策略、destructive / non-destructive read、system pool vs private buffer、通訊 pattern）。「訊息佇列＝兩類同步的實體教材／兩張等待清單＝活動同步的具象、緩衝區＝資源同步」這條統整軸與下方 worked example、互動元件為作者統整與教學設計，語意與講義一致。Cited for the mechanisms/terms; the "message queue = physical teaching material for the two kinds of sync" framing and the worked example / interactive are the author's synthesis, faithful to the lecture.
:::

---

**兩類同步，長在同一個佇列上（§ 對照卡156）**——

| 佇列的這個面向 | 發生什麼 | 是哪一類同步（回 <code>[[156-embedded-two-kinds-synchronization]]</code>） |
|---|---|---|
| 緩衝區被送方＋收方同時讀寫 | 兩方同時動佇列的 head/tail/計數 → 可能壞掉 | **資源同步**：臨界區＋互斥保護佇列結構 |
| 佇列**空**，收方取不到 | 收方 block 進 Receiving Waiting List，有料才喚醒 | **活動同步**：等「非空」這個狀態 |
| 佇列**滿**，送方送不進 | 送方 block 進 Sending Waiting List，有空位才喚醒 | **活動同步**：等「非滿」這個狀態 |

<figure class="lesson-hero" style="margin:10px 0">
<div id="mq158" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：有容量上限的佇列（生產者–消費者）</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive bounded queue — send till full (sender blocks), receive till empty (receiver blocks)</div>
<svg viewBox="0 0 520 110" width="100%" role="img" aria-label="互動佇列：三格容量，依目前內容上色;滿時下一次送會讓生產者 block、空時下一次收會讓消費者 block。">
<g id="mq158-slots"></g>
<text x="260" y="104" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">容量 capacity = 3（FIFO，先進先出）</text>
</svg>
<div id="mq158-read" style="font-size:13px;margin:8px 2px;min-height:46px;line-height:1.6;background:#1A2140;border-radius:8px;padding:9px"></div>
<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">
<button type="button" id="mq158-send" style="flex:1;min-width:120px;padding:9px;border:none;border-radius:8px;background:#1E88E5;color:#F5F7FC;font-weight:700;cursor:pointer">生產者送 ▶</button>
<button type="button" id="mq158-recv" style="flex:1;min-width:120px;padding:9px;border:none;border-radius:8px;background:#F2C14E;color:#0F1535;font-weight:700;cursor:pointer">消費者收 ▶</button>
<button type="button" id="mq158-reset" style="padding:9px 14px;border:none;border-radius:8px;background:#2A3357;color:#F5F7FC;font-weight:700;cursor:pointer">重設</button>
</div>
</div>
<script>
(function(){
  var CAP=3, q=[], nid=1;
  var slots=document.getElementById("mq158-slots");
  var read=document.getElementById("mq158-read");
  function draw(msg){
    var h="";
    for(var i=0;i<CAP;i++){
      var x=30+i*150; var filled=i<q.length;
      h+='<rect x="'+x+'" y="18" width="140" height="56" rx="8" fill="'+(filled?"#13341F":"#141A33")+'" stroke="'+(filled?"#34C759":"#2A3357")+'" stroke-width="2"/>';
      if(filled){h+='<text x="'+(x+70)+'" y="52" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700" text-anchor="middle">'+q[i]+'</text>';}
      else{h+='<text x="'+(x+70)+'" y="52" fill="#3A4680" font-family="Helvetica,Arial,sans-serif" font-size="13" text-anchor="middle">空 empty</text>';}
    }
    slots.innerHTML=h;
    var st='佇列：<b>'+q.length+' / '+CAP+'</b>'+(q.length===CAP?'（<b style="color:#E74238">滿 full</b>）':(q.length===0?'（<b style="color:#F2C14E">空 empty</b>）':'（非空非滿）'));
    read.innerHTML=st+'<br>'+(msg||'按「生產者送」放訊息、「消費者收」取訊息。送到滿、收到空，看誰被 block。');
  }
  document.getElementById("mq158-send").onclick=function(){
    if(q.length>=CAP){draw('<b style="color:#E74238">滿了！</b>生產者送不進 → 被 block 進 <b>Sending Task Waiting List</b>（活動同步：等有人收走、空出位子才被喚醒）。');}
    else{var m="M"+(nid++); q.push(m); draw('送入 <b style="color:#80E0A0">'+m+'</b>。（若原本是空的，正卡在 Receiving List 的消費者此刻被喚醒）');}
  };
  document.getElementById("mq158-recv").onclick=function(){
    if(q.length===0){draw('<b style="color:#F2C14E">空了！</b>消費者取不到 → 被 block 進 <b>Receiving Task Waiting List</b>（活動同步：等有人送來、有料才被喚醒）。');}
    else{var m=q.shift(); draw('收走 <b style="color:#80E0A0">'+m+'</b>。（若原本是滿的，正卡在 Sending List 的生產者此刻被喚醒）');}
  };
  document.getElementById("mq158-reset").onclick=function(){q=[]; nid=1; draw();};
  draw();
})();
</script>
<figcaption>↑ <strong>動手玩的有界佇列</strong>：一直按「生產者送」，到第 4 次佇列滿了，生產者就被 block 進 <strong>Sending Waiting List</strong>；一直按「消費者收」，收到空了，消費者被 block 進 <strong>Receiving Waiting List</strong>。兩種 block 都是<strong>活動同步</strong>（等某個狀態）；而佇列本身一次只容一人動（<strong>資源同步</strong>）。親手把它送滿、收空，兩類同步就都摸到了。<span class="en">Interactive bounded queue: keep pressing "send" and on the 4th the queue is full, so the producer blocks onto the Sending Waiting List; keep pressing "receive" and when empty the consumer blocks onto the Receiving Waiting List. Both blocks are activity sync (waiting for a state); the queue itself admits one mutator at a time (resource sync). Fill it and drain it by hand and you have touched both kinds.</span></figcaption>
</figure>

---

**三種阻塞策略：被擋住時要等多久（§ blocking policy）**——送方滿了、收方空了，被擋住的那位怎麼辦？三選一：

| 策略 | 行為 | 白話 |
|---|---|---|
| 不等 non-blocking | 滿／空就**直接走**，不等 | 像 UDP：丟不進去就算了，我不卡在這 |
| 等一下 blocking with timeout | 等**一段時間**（如 5 秒），逾時就走 | 收信按幾下，沒來就去做別的 |
| 等到底 blocking forever | **一直等**到有位子／有料 | 等到地老天荒 |

**兩種讀法：讀走就砍 vs 讀了還在（§ destructive / non-destructive read）**——

- **Destructive read（讀走就砍）**：一則訊息被某個 task 讀走，就從佇列**消失**，別人讀不到。預設、常見。
- **Non-destructive read（讀了還在）**：讀走後訊息**仍留在**佇列，可被多個 task 各讀一次。

> **關鍵推論**：**廣播（broadcast，一送多收）一定要 non-destructive read**——若是 destructive，第一個收方就把訊息砍了，其他人讀不到。所以「系統支援廣播 ⇔ 它的訊息佇列支援 non-destructive read」。這是一條可雙向推的 if-and-only-if。

## 為什麼重要 · Why it matters

**訊息佇列是「生產者–消費者」這個樣式最乾淨的載體，而這個樣式無所不在。** 一邊產資料、一邊耗資料，中間用一條有界佇列解耦——這正是 pipeline、actor model、Go 的 channel、各種 task queue 的共同骨架。看懂訊息佇列的兩張等待清單，你就看懂了所有「生產者–消費者」為什麼能**解耦速度**：生產快了就被滿擋住（反壓 backpressure）、消費快了就被空擋住，雙方不必同步在同一拍上。

**它把卡156那條線從抽象變成可操作。** 在 <code>[[156-embedded-two-kinds-synchronization]]</code>，「資源同步 vs 活動同步」還是分類法；在這裡，你能**指著一個真實物件**說出哪部分是哪類：緩衝區＝資源同步、兩張等待清單＝活動同步。能在實物上指認分類，才算真的會用這把刀——這也是為什麼它在 <code>[[157-embedded-os-concept-map]]</code> 的概念圖裡，是掛在「同步」那一群下面的**實例節點**。

**通訊 pattern 又把它接回前面幾張卡。** 講義整理的幾種 pattern，剛好把整個系列串起來：**non-interlock 單向**（丟了不等回應，像 UDP）；**interlock 單向**（資料走佇列、但用一個 <strong>binary semaphore</strong> 回傳「我收到了」做同步——這就接回 semaphore／<code>[[155-embedded-signal-timer]]</code> 那種「用一個輕量 kernel 物件做同步」的想法）；**interlock 雙向**（兩條佇列，有去有回）；**broadcast**（一送多收，需 non-destructive read）。

**最後一個實務提醒：拷貝開銷會咬人。** 跨行程送訊息，因為位址空間不同，常要把資料**copy 到一塊共用記憶體**再讓對方讀。訊息小、用得少時無所謂；但訊息大、用得頻繁時，多一次 memory copy 可能讓吞吐量斷崖下滑（講義舉的實例：一張標稱 100mbps、實測 70mbps 的網路卡，底層多做一次 copy 後掉到只剩個位數 mbps）。有些系統改用**指標傳遞**避免 copy，所以用訊息佇列前，務必先搞清楚你的系統是「copy 式」還是「指標式」。

::: en
**Message queues are the cleanest carrier of the producer–consumer pattern, which is everywhere.** One side produces, one consumes, decoupled by a bounded queue — the skeleton of pipelines, the actor model, Go channels, and task queues. Understanding the two waiting lists is understanding why producer–consumer *decouples speed*: a fast producer is held by "full" (backpressure), a fast consumer by "empty," so neither must march in lockstep. It also turns card 156's line from abstract into operational: there, "resource vs activity sync" is a taxonomy; here you can *point at a real object* and name which part is which — buffer = resource sync, the two waiting lists = activity sync. Naming the taxonomy on a concrete object is what using the cut really means — which is why, in <code>[[157-embedded-os-concept-map]]</code>, it is an *instance node* hanging under the "synchronization" cluster. The communication patterns then tie it back to the earlier cards: non-interlock one-way (fire-and-forget, UDP-like); interlock one-way (data via the queue, but a *binary semaphore* returns "received" for sync — the same "use a lightweight kernel object to synchronize" idea as semaphores / <code>[[155-embedded-signal-timer]]</code>); interlock two-way (two queues, round trip); broadcast (one-to-many, needs non-destructive read). A practical caveat: copy overhead bites — inter-process sends often *copy* data into shared memory because address spaces differ; fine for small, rare messages, but with large, frequent ones an extra memory copy can collapse throughput (the lecture's example: a nominal-100 Mbps NIC measuring 70 Mbps dropped to single-digit Mbps once one extra copy was added at the bottom layer). Some systems pass *pointers* to avoid the copy, so before using a message queue, find out whether yours is copy-based or pointer-based.
:::

::: src
出處 Source：NYCU 嵌入式作業系統 OCW（106・黃育綸）Lec14（Message Queues）為機制與通訊 pattern 之引據（non-interlock / interlock 單雙向 / broadcast、binary semaphore 回傳 ACK、copy 開銷與網路卡實例、destructive/non-destructive read 與廣播的 iff 關係、system pool 超賣 vs private buffer）。「訊息佇列＝生產者–消費者樣式載體／把卡156兩類同步變具體／pattern 串回前卡」之統整與跨卡論述為作者原創。Cited for the mechanisms and communication patterns; the "carrier of producer–consumer / makes card 156 concrete / patterns thread back to earlier cards" synthesis is the author's.
:::

## 練習題 · Practice

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz158" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：一送多收</div>
<div id="qz158-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz158-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz158-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="你要設計『一個感測器發一筆資料，三個不同的 task 都要各自收到同一筆』的廣播（broadcast）。這個系統的訊息佇列<b>必須</b>支援哪種讀法？為什麼？";
  var OPT=["Non-destructive read：讀走後訊息仍留著，三個 task 才都讀得到","Destructive read：第一個讀走就砍掉，最省記憶體","隨便哪種都行，廣播跟讀法無關","要改用 blocking-forever 策略才能廣播"]; var ANS=0;
  var EXP="【正解】A。廣播＝一送多收，三個 task 都要讀到同一筆。若是 destructive read，第一個 task 讀走就把訊息砍了，另外兩個就讀不到 → 廣播失敗。所以廣播一定要 non-destructive read（讀了還在）。這是一條可雙向推的關係：支援廣播 ⇔ 訊息佇列支援 non-destructive read。（阻塞策略 blocking-forever 管的是『被擋住等多久』，跟能不能廣播無關。）";
  var qEl=document.getElementById("qz158-q"), oEl=document.getElementById("qz158-opts"), eEl=document.getElementById("qz158-exp");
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
<figcaption>↑ 點一個選項即時對錯＋解析。答得出「廣播 ⇔ non-destructive read」，就代表你抓到讀法和通訊 pattern 的綁定關係。<span class="en">Click for instant feedback; answering "broadcast ⇔ non-destructive read" means you grasp how read mode binds to the communication pattern.</span></figcaption>
</figure>

## 一句話帶走 · One line to take away

**訊息佇列不是新機制，是卡156『兩類同步』的實體教材：一條有界佇列，緩衝區被送收雙方同碰＝資源同步，滿了送方等位／空了收方等料＝活動同步（那兩張等待清單就是它）。它是『生產者–消費者』最乾淨的載體——看懂它，你就懂了反壓、解耦，以及為什麼廣播一定要 non-destructive read。**

::: en
**A message queue isn't a new mechanism but the physical teaching material for card 156's "two kinds of sync": a bounded queue whose buffer, touched by both sides, is resource sync, while full-sender-waits / empty-receiver-waits is activity sync (those two waiting lists are exactly that). It is the cleanest carrier of producer–consumer — understand it and you understand backpressure, decoupling, and why broadcast must use non-destructive read.**
:::
