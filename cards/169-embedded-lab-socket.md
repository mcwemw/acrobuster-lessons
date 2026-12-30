---
id: "169"
slug: embedded-lab-socket
tag: 嵌入式作業系統
title: "Lab 實戰③：socket client/server——被動的 server vs 主動的 client，以及一個 server 怎麼服務多個 client"
title_en: "Hands-on Lab ③: Socket Client/Server — the Passive Server vs the Active Client, and How One Server Serves Many Clients"
title_short: 網路 socket 實戰
summary: 我的統整觀點：這張把 卡164（communication）＋卡165/166（process/thread、manager-worker）落到網路程式上。socket 可以當成「一種周邊」，但它承載的是 client/server 模型——兩端的行為天生不對稱：client 是主動者（想要東西就 connect 去要），server 是被動者（不知道誰會來，只能先 bind 在自己的 IP／port 上 listen、有人來才 accept）。所以兩套 API 序列不同：server＝socket→bind（綁自己 IP，可用 INADDR_ANY 接受任何人）→listen→accept→read/write；client＝socket→（填 server 的 IP＋port）→connect→write/read。連上之後 read/write 要成對（一邊寫、一邊讀，誰先誰後＝兩邊先講好的 protocol）；用 getservbyname 把服務名查成 port、gethostbyname 把 DNS 名查成 IP，還要做 network/host byte order 轉換。最後一個關鍵：一個 server 只服務一個 client 很弱——要服務多個，就得把 accept 後的處理丟給 多工（fork/pthread，接回 卡166），master accept、worker 各服務一個連線（＝manager-worker，卡165）。board 細節（client 跑在板子、server 跑在 Linux、cross-compile 客戶端）只是脈絡，骨架＝通用 BSD socket 流程。commit 待推。
summary_en: "My unifying view: this card lands card 164 (communication) + cards 165/166 (process/thread, manager-worker) onto network code. A socket can be seen as 'a kind of peripheral,' but what it carries is the client/server model — the two ends are inherently asymmetric: the client is active (wants something → connect to ask), the server is passive (doesn't know who'll come, so it binds to its own IP/port, listens, and accepts only when someone arrives). Hence two different API sequences: server = socket→bind (to its own IP, INADDR_ANY to accept anyone)→listen→accept→read/write; client = socket→(fill server's IP+port)→connect→write/read. Once connected, read/write must pair (one writes, one reads; who goes first = a protocol both agreed on); getservbyname maps a service name to a port, gethostbyname a DNS name to an IP, plus network/host byte-order conversion. The final key: one server serving one client is weak — to serve many, hand the post-accept handling to multitasking (fork/pthread, back to card 166), the master accepts and workers each serve one connection (= manager-worker, card 165). Board specifics (client on the board, server on Linux, cross-compiled client) are context; the skeleton is the generic BSD socket flow."
links: [164-embedded-communication-wait, 166-embedded-task-api-toolbox, 165-embedded-task-decomposition-process-thread, 168-embedded-lab-driver-ioctl]
---

## 是什麼 · What it is

**這張把 <code>[[164-embedded-communication-wait]]</code> 的「通訊」落到真正的網路程式——socket。** 你可以把 socket 想成「一種周邊」（跟 <code>[[168-embedded-lab-driver-ioctl]]</code> 的 I/O 一樣要先「要到」一個資源），但它承載的是 **client/server 模型**，而這個模型的兩端**行為天生不對稱**：

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 320" width="100%" role="img" aria-label="client/server 不對稱:server 被動(socket→bind 綁自己IP→listen→accept 等人來);client 主動(socket→填 server IP/port→connect 去連)。連上後 read/write 成對。">
<rect x="0" y="0" width="720" height="320" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">client（主動）vs server（被動）</text>
<rect x="24" y="44" width="330" height="236" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="189" y="68" text-anchor="middle" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">server（被動：等人來）</text>
<g font-family="monospace" font-size="12" font-weight="700" text-anchor="middle" fill="#F5F7FC">
<rect x="44" y="82" width="290" height="32" rx="6" fill="#0F1535" stroke="#F2C14E"/><text x="189" y="103">socket()　取得資源</text>
<rect x="44" y="120" width="290" height="32" rx="6" fill="#0F1535" stroke="#F2C14E"/><text x="189" y="141">bind()　綁自己 IP（INADDR_ANY）</text>
<rect x="44" y="158" width="290" height="32" rx="6" fill="#0F1535" stroke="#F2C14E"/><text x="189" y="179">listen()　開始聽</text>
<rect x="44" y="196" width="290" height="32" rx="6" fill="#16351F" stroke="#34C759"/><text x="189" y="217" fill="#80E0A0">accept()　有人來才接</text>
<rect x="44" y="234" width="290" height="32" rx="6" fill="#0F1535" stroke="#F2C14E"/><text x="189" y="255">read / write</text>
</g>
<rect x="366" y="44" width="330" height="236" rx="10" fill="#122A44" stroke="#1E88E5" stroke-width="2"/>
<text x="531" y="68" text-anchor="middle" fill="#7FB8F0" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">client（主動：想要就去要）</text>
<g font-family="monospace" font-size="12" font-weight="700" text-anchor="middle" fill="#F5F7FC">
<rect x="386" y="82" width="290" height="32" rx="6" fill="#0F1535" stroke="#1E88E5"/><text x="531" y="103">socket()　取得資源</text>
<rect x="386" y="120" width="290" height="32" rx="6" fill="#0F1535" stroke="#1E88E5"/><text x="531" y="141">填 server 的 IP ＋ port</text>
<rect x="386" y="158" width="290" height="32" rx="6" fill="#16351F" stroke="#34C759"/><text x="531" y="179" fill="#80E0A0">connect()　主動連過去</text>
<rect x="386" y="196" width="290" height="32" rx="6" fill="#0F1535" stroke="#1E88E5"/><text x="531" y="217">write / read</text>
<rect x="386" y="234" width="290" height="32" rx="6" fill="#2A1830" stroke="#A78BFA"/><text x="531" y="255" fill="#C9B6FF">（兩邊 read/write 要成對＝protocol）</text>
</g>
<line x1="354" y1="212" x2="386" y2="174" stroke="#34C759" stroke-width="2" stroke-dasharray="4"/>
<text x="360" y="300" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">accept 和 connect 握上手，連線才算建立；之後誰先寫誰先讀，兩邊要先講好</text>
</svg>
<figcaption>↑ <strong>client/server 不對稱</strong>：<strong>server 被動</strong>——不知道誰會來，所以 <code>socket→bind</code>（綁自己 IP，可用 <code>INADDR_ANY</code> 接受任何人）<code>→listen→accept</code>（有人來才接）；<strong>client 主動</strong>——想要東西就 <code>socket→</code>填好 server 的 IP＋port <code>→connect</code> 連過去。<code>accept</code> 和 <code>connect</code> 握上手，連線才建立；之後 <code>read/write</code> 要**成對**（一邊寫、一邊讀，誰先誰後＝兩邊先講好的 <strong>protocol</strong>）。<span class="en">Client/server asymmetry: the server is passive — not knowing who'll come, it socket→bind (to its own IP, INADDR_ANY to accept anyone)→listen→accept (only when someone arrives); the client is active — wanting something, it socket→fill the server's IP+port→connect. accept and connect handshake to establish the connection; then read/write must pair (one writes, one reads; order = a protocol both agreed on).</span></figcaption>
</figure>

**幾個把名字變成位址的輔助**——socket 程式有一半工夫在「填對 server 的位址」：

| 輔助 | 做什麼 |
|---|---|
| **getservbyname** | 服務名（ftp／http…）→ port number（你不一定記得 http 是 80） |
| **gethostbyname** | DNS 名（`www.nctu.edu.tw`）→ IP |
| **htons／htonl**（byte order） | host ↔ network byte order 轉換（網路統一用 big-endian，填 port/IP 前要轉） |

這些填進 `sockaddr_in`（socket 位址結構）的 port 和 IP 兩欄，client 的 `connect` 才知道要連去哪。

**最後一個關鍵：一個 server 只服務一個 client，太弱。** 范例裡 server `accept` 一個 client 就開始 read/write——但真實 server 要同時服務很多 client。做法＝把 `accept` 之後的「服務這條連線」丟給**多工**：

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 700 220" width="100%" role="img" aria-label="一個 server 服務多 client:master 迴圈只做 accept,每接到一個連線就 fork/pthread 開一個 worker 去服務,master 立刻回去 accept 下一個。=manager-worker。">
<rect x="0" y="0" width="700" height="220" rx="16" fill="#0F1535"/>
<text x="350" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">一個 server 服務多 client＝manager-worker</text>
<rect x="40" y="50" width="180" height="120" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="130" y="74" text-anchor="middle" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">master</text>
<text x="130" y="96" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">迴圈只做 accept()</text>
<text x="130" y="116" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">接到一個就 fork/pthread</text>
<text x="130" y="136" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="11">立刻回去 accept 下一個</text>
<image href="../assets/acro-5a10.png" x="108" y="138" width="44" height="30"/>
<g font-family="Helvetica,Arial,sans-serif" font-size="11" text-anchor="middle" font-weight="700">
<rect x="300" y="52" width="180" height="32" rx="6" fill="#122A44" stroke="#1E88E5"/><text x="390" y="73" fill="#7FB8F0">worker 1 → client 1</text>
<rect x="300" y="94" width="180" height="32" rx="6" fill="#122A44" stroke="#1E88E5"/><text x="390" y="115" fill="#7FB8F0">worker 2 → client 2</text>
<rect x="300" y="136" width="180" height="32" rx="6" fill="#122A44" stroke="#1E88E5"/><text x="390" y="157" fill="#7FB8F0">worker 3 → client 3</text>
</g>
<g stroke="#34C759" stroke-width="2"><line x1="220" y1="90" x2="298" y2="68"/><line x1="220" y1="110" x2="298" y2="110"/><line x1="220" y1="130" x2="298" y2="152"/></g>
<text x="590" y="94" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">每個 worker</text>
<text x="590" y="112" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">各服務一條連線</text>
<text x="590" y="130" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="11">（卡165/166）</text>
<text x="350" y="204" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="11">把 single-server 的 sample 改成 multi-connect＝socket lab 的進階挑戰</text>
</svg>
<figcaption>↑ <strong>一個 server 服務多 client</strong>：master 迴圈只負責 <code>accept</code>，每接到一條連線就用 <strong>fork／pthread</strong>（<code>[[166-embedded-task-api-toolbox]]</code>）開一個 worker 去服務它，master 立刻回去 <code>accept</code> 下一個。這就是 <code>[[165-embedded-task-decomposition-process-thread]]</code> 的 <strong>manager-worker</strong> 模型——socket lab 的進階挑戰就是把「只服務一個」的範例改成「同時服務多個」。<span class="en">One server serving many clients: the master loop only accepts; each connection is handed to a worker via fork/pthread (card 166), and the master immediately goes back to accept the next. This is card 165's manager-worker model — the socket lab's advanced challenge is turning the "serve one" sample into "serve many at once."</span></figcaption>
</figure>

::: en
**Helpers that turn names into addresses:** half the work of socket code is "fill in the server's address right" — getservbyname (service name ftp/http → port), gethostbyname (DNS name → IP), htons/htonl (host↔network byte order; the network standardizes on big-endian). These fill the port and IP fields of sockaddr_in so the client's connect knows where to go. **The final key: one server serving one client is too weak.** In the sample the server accepts one client then read/writes — but a real server serves many at once. The method: hand the post-accept "serve this connection" to multitasking — the master loop only accepts and forks/spawns a worker per connection, then returns to accept — card 165's manager-worker; the socket lab's advanced challenge is turning "serve one" into "serve many."
:::

::: src
出處 Source：NYCU 嵌入式作業系統 OCW（106 學年度・黃育綸）Lab 3C（對應逐字稿檔 lec20「socket 程式＋client/server 模型：client 主動 connect／server 被動 bind-listen-accept、socket→bind(INADDR_ANY)→listen→accept vs socket→connect、read/write 成對＝protocol、getservbyname 服務名→port、gethostbyname DNS→IP、network/host byte order 轉換、sockaddr_in 填 port＋IP、單 server 服務多 client 需用 multitasking 把 sample 改 multi-connect」，及學生示範 lec12 socket 段：server 在 Linux 用 gcc 編、client 跑板子用 cross-compile、TCP 連線傳「hello」）為操作流程與術語引據。BSD socket API（socket/bind/listen/accept/connect）與 byte order 之通用模型補充引據：Linux man pages（man7.org socket(2)/bind(2)/accept(2)）、POSIX（The Open Group）。「socket＝一種周邊（呼應卡168 要先取得資源）、client/server 的主動/被動不對稱＝卡164 的 producer/consumer·loose/tight coupling 延伸、單 server→多 client 用 fork/pthread＝卡166/manager-worker 卡165」之統整與跨卡論述為作者原創教學設計；board（client 跑 PXA270、server 跑 Linux、特定 port）僅作脈絡引據，非骨架。Cited for the lab procedures/terms; the generic BSD socket model is enrichment cited to Linux man pages / POSIX; the "socket = a peripheral (echoing card 168)," "active/passive asymmetry extends card 164's producer/consumer & coupling," and "single→multi-client via fork/pthread = card 166 / manager-worker card 165" syntheses are the author's — board specifics are context only.
:::

---

**動手玩：把 server 和 client 的步驟各排成正確順序**——

<figure class="lesson-hero" style="margin:10px 0">
<div id="sk169" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：server 被動、client 主動，步驟各不同</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: step through each side; see where they handshake</div>
<div id="sk169-mode" style="text-align:center;font-size:13px;margin-bottom:8px"></div>
<div id="sk169-steps" style="display:flex;flex-direction:column;gap:5px;margin:8px 0"></div>
<div id="sk169-read" style="font-size:13px;margin:8px 2px;min-height:40px;line-height:1.6;background:#1A2140;border-radius:8px;padding:9px"></div>
<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">
<button type="button" id="sk169-step" style="flex:1;min-width:120px;padding:9px;border:none;border-radius:8px;background:#1E88E5;color:#F5F7FC;font-weight:700;cursor:pointer">下一步 ▶</button>
<button type="button" id="sk169-swap" style="flex:1;min-width:120px;padding:9px;border:none;border-radius:8px;background:#F2C14E;color:#0F1535;font-weight:700;cursor:pointer">切換 server／client 🔁</button>
</div>
</div>
<script>
(function(){
  var SERVER=[["socket()","取得 socket 資源（還沒連線）"],["bind()","綁自己的 IP／port（INADDR_ANY＝誰都可連）"],["listen()","開始聽，等人來"],["accept()","有人連進來才接 → 連線建立"],["read/write","和 client 通訊（成對）"]];
  var CLIENT=[["socket()","取得 socket 資源（還沒連線）"],["填 IP＋port","用 gethostbyname/getservbyname 查好 server 位址"],["connect()","主動連去 server → 握手"],["write/read","和 server 通訊（成對）"]];
  var modes=[["server（被動）",SERVER,"#F2C14E"],["client（主動）",CLIENT,"#1E88E5"]]; var mi=0; var t=-1;
  var modeEl=document.getElementById("sk169-mode"), stepsEl=document.getElementById("sk169-steps"), read=document.getElementById("sk169-read");
  function render(){
    var m=modes[mi]; modeEl.innerHTML='模式：<b style="color:'+m[2]+'">'+m[0]+'</b>';
    stepsEl.innerHTML="";
    m[1].forEach(function(s,i){
      var on=(i<=t);
      var d=document.createElement("div");
      d.style.cssText="border-radius:6px;padding:7px 10px;font-size:12px;font-weight:700;background:"+(on?(i===t?m[2]:"#2A3357"):"#141A33")+";color:"+(on&&i===t?"#0F1535":(on?"#F5F7FC":"#55608A"))+";font-family:monospace";
      d.innerHTML=(i+1)+". "+s[0]+(on?' <span style="font-family:Helvetica,Arial,sans-serif;font-weight:400">— '+s[1]+'</span>':'');
      stepsEl.appendChild(d);
    });
    if(t<0){ read.innerHTML='按「下一步」逐步展開 '+m[0]+' 的 socket 序列。注意 server 多了 bind/listen/accept（被動等人），client 是 connect（主動去連）。'; }
    else { var s=m[1][t];
      if(s[0]==="accept()"||s[0]==="connect()"){ read.innerHTML='<b style="color:#34C759">'+s[0]+'</b>：'+s[1]+'。<b>accept（server）和 connect（client）握上手，連線才算建立</b>——這是兩條序列交會的那一點。'; }
      else { read.innerHTML='<b style="color:'+m[2]+'">'+s[0]+'</b>：'+s[1]; }
    }
  }
  document.getElementById("sk169-step").onclick=function(){ var m=modes[mi]; if(t<m[1].length-1)t++; render(); };
  document.getElementById("sk169-swap").onclick=function(){ mi=(mi+1)%modes.length; t=-1; render(); };
  render();
})();
</script>
<figcaption>↑ 按「下一步」逐步展開：<strong>server</strong>＝socket→bind→listen→accept→read/write（被動等人）；<strong>client</strong>＝socket→填位址→connect→write/read（主動去連）。切換比較，注意 <code>accept</code>／<code>connect</code> 是兩邊握手、連線建立的交會點。<span class="en">Step through: server = socket→bind→listen→accept→read/write (passive); client = socket→fill address→connect→write/read (active). Toggle to compare; accept/connect is where the two handshake and the connection is established.</span></figcaption>
</figure>

## 為什麼重要 · Why it matters

**client/server 的不對稱，是 <code>[[164-embedded-communication-wait]]</code> producer/consumer 不對稱的網路版。** 概念卡講「ISR 只能當 producer、consumer 幾乎恆為 task」那種角色不對稱；socket 這裡是「client 主動（connect）、server 被動（bind-listen-accept）」。方向與主被動一旦錯置（例如 server 忘了 accept、或 client 拿自己的 IP 去 connect），連線就建不起來。而「read/write 要成對、誰先誰後要先講好」正是 <code>[[164-embedded-communication-wait]]</code> 的 tight coupling（雙向要約定）在 socket 上的樣子。

**「一個 server 服務多 client」把三件事接起來：socket＋多工＋manager-worker。** 單連線 server 只是教學起點；真實 server 的骨架是 master 迴圈 accept、每條連線丟給 fork/pthread 的 worker——這直接用上 <code>[[166-embedded-task-api-toolbox]]</code> 的 fork/pthread_create，結構是 <code>[[165-embedded-task-decomposition-process-thread]]</code> 的 manager-worker。所以 socket lab 不是孤立的網路練習，它是「把前面學的多工，用在一個真實會長大的需求上」——這也是整個 lab 系列的收尾：概念 → API → 真實系統。

**socket 也示範了「把資源抽象成描述符」的一致性。** 你 `socket()` 拿到的是一個 descriptor，跟 <code>[[168-embedded-lab-driver-ioctl]]</code> `open()` 拿到的 fd、<code>[[162-embedded-io-subsystem]]</code> 的 uniform API 是同一套「先取得一個資源代號，再用它讀寫」的模型。UNIX 把網路、檔案、裝置都抽象成「可讀寫的描述符」，所以 `read`／`write` 在 socket 上也能用——看懂這層一致性，你會發現整個系統的 I/O 其實是同一個心智模型的不同實例。

::: en
**The client/server asymmetry is the network version of card 164's producer/consumer asymmetry.** The concept card's "ISR can only be producer, consumer is almost always a task" role asymmetry here becomes "client active (connect), server passive (bind-listen-accept)." Get the direction or active/passive wrong (server forgets accept, or client connects with its own IP) and no connection forms. And "read/write must pair, order agreed in advance" is card 164's tight coupling on a socket. **"One server, many clients" ties three things together: socket + multitasking + manager-worker.** The single-connection server is only the teaching start; a real server's skeleton is a master accept-loop handing each connection to a fork/pthread worker — directly using card 166's fork/pthread_create, structured as card 165's manager-worker. So the socket lab isn't an isolated networking exercise — it's "apply the multitasking you learned to a real, growing need," the capstone of the lab series: concept → API → real system. **Socket also shows the consistency of "abstract a resource into a descriptor."** socket() returns a descriptor, like open()'s fd in card 168 and card 162's uniform API — the same "get a resource handle, then read/write it" model. UNIX abstracts network, files, and devices all as "read/writable descriptors," so read/write work on a socket too — see this consistency and the whole system's I/O is one mental model in different instances.
:::

::: src
出處 Source：同上（NYCU OCW 106・黃育綸 Lab 3C，及學生示範 lec12）。「client/server 不對稱＝卡164 producer/consumer 網路版、read/write 成對＝tight coupling、單→多 client 接 fork/pthread（卡166）與 manager-worker（卡165）、socket descriptor＝卡168/162 的一致描述符模型」之統整與跨卡論述為作者原創；board（client 跑板子、server 跑 Linux、特定 port）僅脈絡引據。Cited for the lab facts; the "client/server asymmetry = network version of card 164," "read/write pairing = tight coupling," "single→multi via fork/pthread (card 166) & manager-worker (card 165)," and "socket descriptor = the consistent descriptor model of cards 168/162" syntheses are the author's — board specifics are context only.
:::

## 練習題 · Practice

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz169" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：server 怎麼同時服務多人？</div>
<div id="qz169-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz169-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz169-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="你的單連線 server 是 socket→bind→listen→accept→read/write。要讓它<b>同時服務很多 client</b>，最標準的做法是？另外 client 端少了哪一步會連不上？";
  var OPT=["master 迴圈只做 accept，每接到一條連線就 fork/pthread 開一個 worker 去服務，master 立刻回去 accept 下一個（＝manager-worker）；client 少了 connect（或 IP/port 沒填對）就連不上","把 accept 放進 while(1) 自己一個一個慢慢服務就好","server 改用 connect 去主動連每個 client","把 bind 拿掉，client 就能連多個"]; var ANS=0;
  var EXP="【正解】A。單一 server 服務多 client 的標準骨架：master 迴圈只負責 accept，每接到一條連線就用 fork 或 pthread 開一個 worker 專門服務它，master 立刻回去 accept 下一個——這就是 manager-worker（卡165），用的是 fork/pthread（卡166）。若只用 while(1) 一個一個服務，前一個沒結束後面全部卡住。client 端的關鍵是 connect（主動連）＋把 server 的 IP/port 填對（gethostbyname/getservbyname）——少了 connect，client 只是拿到一個沒連線的 socket。server 的 bind 不能拿掉（它要綁在自己 IP 上等人連）。";
  var qEl=document.getElementById("qz169-q"), oEl=document.getElementById("qz169-opts"), eEl=document.getElementById("qz169-exp");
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
<figcaption>↑ 點一個選項即時對錯＋解析。關鍵：多 client＝master accept＋fork/pthread worker（manager-worker）；client 一定要 connect＋填對位址。<span class="en">Click for instant feedback; the key: many clients = master accept + fork/pthread workers (manager-worker); the client must connect and fill the right address.</span></figcaption>
</figure>

## 一句話帶走 · One line to take away

**socket 承載 client/server 模型，兩端行為不對稱：server 被動（socket→bind→listen→accept），client 主動（socket→填 server IP/port→connect）；accept 和 connect 握手才建立連線，之後 read/write 要成對（＝protocol）。輔助：getservbyname 服務名→port、gethostbyname DNS→IP、byte order 轉換。一個 server 服務多 client＝master 只 accept、每條連線丟給 fork/pthread 的 worker（manager-worker，接回 卡165/166）。這張是 卡164 通訊的網路手感版。**

::: en
**A socket carries the client/server model with asymmetric ends: the server is passive (socket→bind→listen→accept), the client active (socket→fill server IP/port→connect); accept and connect handshake to establish the connection, then read/write must pair (= protocol). Helpers: getservbyname (name→port), gethostbyname (DNS→IP), byte-order conversion. One server for many clients = master only accepts, each connection handed to a fork/pthread worker (manager-worker, back to cards 165/166). This is the hands-on network version of card 164's communication.**
:::
