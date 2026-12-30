---
id: "170"
slug: lossless-ir-db-compression
tag: RAG
title: "不失真 IR DB 壓縮：文字層壓好壓滿，向量層卡在 ~1.2×——省的空間是從召回借的"
title_en: "Lossless IR-DB Compression: Text Layers Crush, the Vector Layer Stalls at ~1.2× — the Space You Save Is Borrowed from Recall"
title_short: 不失真檢索壓縮
summary: 我的統整觀點:一個檢索資料庫(IR DB／RAG 索引)要壓的東西分三層,而「不失真(lossless)」在三層的命運天差地遠。①倒排索引(postings:排序整數序列)——排序後相鄰值接近,delta/gap 編碼後接 VByte／PForDelta／Elias-Fano／Roaring,無失真就能壓很兇。②文件原文(stored fields:位元組流)——LZ4／DEFLATE／zstd 通用壓縮,這就是「記錄層一律無失真」原則落地的地方。③向量 embedding(float 陣列)——這層才是硬傷:高熵 float 無失真幾乎壓不動,我拿 bge-m3 真跑過,zstd 只有 1.1×、byte-plane stream-split 也才 1.2×。要 32–64× 只能靠有損量化(float16→int8→PQ),而 recall@10 會從 1.000 一路掉到 0.841。所以關鍵判斷:文字層放心無失真壓好壓滿;向量層要想清楚「這次省的空間,是不是從召回(進而從 faithfulness)借來的」。本機實測、公開合成語料、無任何 IP。codec 清單為標準 IR 知識(Manning IIR Ch5／CSUR21 survey／Lucene·OpenSearch 文件引據),三層框架與「省空間=借召回」的論述為作者原創。
summary_en: "My unifying view: a retrieval DB (IR DB / RAG index) compresses three layers, and 'lossless' fares wildly differently across them. (1) Inverted index (postings: sorted integer sequences) — after sorting, neighbors are close, so delta/gap encoding + VByte/PForDelta/Elias-Fano/Roaring compress hard, losslessly. (2) Stored fields (document bytes) — general-purpose LZ4/DEFLATE/zstd; this is where the 'record layer is always lossless' principle lands. (3) Vector embeddings (float arrays) — the hard case: high-entropy floats barely compress losslessly; I measured bge-m3 for real — zstd only 1.1×, byte-plane stream-split just 1.2×. To hit 32–64× you must go lossy (float16→int8→PQ), and recall@10 slides from 1.000 down to 0.841. The key judgment: crush the text layers losslessly without worry; for the vector layer, ask whether the space you save is borrowed from recall (and thus from faithfulness). Measured locally on public synthetic data, no IP. The codec list is standard IR knowledge (cited to Manning IIR Ch5 / CSUR21 survey / Lucene & OpenSearch docs); the three-layer framing and the 'saved space = borrowed recall' thesis are the author's."
links: [01-rag-faithfulness, 88-rag-faithfulness-not-stuffing, 23-rag-two-failure-layers]
---

## 是什麼 · What it is

**一個檢索資料庫（IR DB／你的 RAG 索引）要壓縮的，不是一塊東西，是三層。** 問「不失真壓縮怎麼做」之前，要先知道你在壓哪一層——因為「無失真（lossless）」在這三層的命運天差地遠：

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 360" width="100%" role="img" aria-label="IR DB 三層壓縮:①倒排索引(整數序列)gap+VByte/Elias-Fano/Roaring 無失真壓很兇;②文件原文(位元組)LZ4/DEFLATE/zstd 無失真壓得好;③向量embedding(float)無失真只壓到1.2倍是硬傷。">
<rect x="0" y="0" width="720" height="360" rx="16" fill="#0F1535"/>
<text x="360" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="17" font-weight="700">IR DB 要壓的三層，「無失真」命運各不同</text>
<!-- layer 1 -->
<rect x="24" y="48" width="672" height="86" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="40" y="72" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">① 倒排索引 postings（排序整數序列：doc IDs / freq / positions）</text>
<text x="40" y="96" fill="#C8D0E8" font-family="monospace" font-size="12">gap/delta → VByte · PForDelta · Elias-Fano · Roaring · SIMD-BP128</text>
<text x="40" y="120" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12">排序後相鄰值接近 → 無失真就壓很兇（＋term dict front coding）</text>
<rect x="560" y="60" width="124" height="60" rx="8" fill="#0F1535" stroke="#34C759"/><text x="622" y="86" text-anchor="middle" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">無失真</text><text x="622" y="106" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">壓好壓滿</text>
<!-- layer 2 -->
<rect x="24" y="142" width="672" height="78" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="40" y="166" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">② 文件原文 stored fields（位元組流）</text>
<text x="40" y="190" fill="#C8D0E8" font-family="monospace" font-size="12">LZ4（快）· DEFLATE（高比率）· zstd（均衡）</text>
<text x="40" y="210" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12">＝「記錄層一律無失真」落地的地方</text>
<rect x="560" y="152" width="124" height="56" rx="8" fill="#0F1535" stroke="#F2C14E"/><text x="622" y="176" text-anchor="middle" fill="#F2C14E" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">無失真</text><text x="622" y="196" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">3–5× 常見</text>
<!-- layer 3 -->
<rect x="24" y="228" width="672" height="100" rx="10" fill="#2A1620" stroke="#E74238" stroke-width="2"/>
<text x="40" y="252" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="14" font-weight="700">③ 向量 embedding（高熵 float 陣列）← 硬傷</text>
<text x="40" y="276" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12">無失真：zstd 1.1× · stream-split 1.2×（幾乎壓不動）</text>
<text x="40" y="298" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12">要 32–64× → 只能有損量化（float16 → int8 → PQ），recall 會掉</text>
<rect x="560" y="240" width="124" height="76" rx="8" fill="#0F1535" stroke="#E74238"/><text x="622" y="266" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">無失真</text><text x="622" y="286" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">卡在 ~1.2×</text><image href="../assets/acro-ikari.png" x="600" y="292" width="44" height="30"/>
<text x="360" y="348" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">同一個「不失真」要求，在整數層／位元組層很划算，到了高熵 float 層幾乎無效</text>
</svg>
<figcaption>↑ <strong>IR DB 三層壓縮</strong>：① <strong>倒排索引</strong>（排序整數）排序後相鄰值接近，<code>gap/delta</code> 後接 <code>VByte／PForDelta／Elias-Fano／Roaring</code>，無失真就壓很兇；② <strong>文件原文</strong>（位元組）用 <code>LZ4／DEFLATE／zstd</code>，是「記錄層一律無失真」落地處；③ <strong>向量 embedding</strong>（高熵 float）是硬傷——無失真只壓到 ~1.2×。守門蝦 IKARI 守住向量層那道牆：**同一個「不失真」要求，在前兩層很划算，到了 float 層幾乎無效。**<span class="en">IR DB's three compressible layers: (1) inverted index (sorted integers) — neighbors close after sorting, so gap/delta + VByte/PForDelta/Elias-Fano/Roaring crush it losslessly; (2) stored fields (bytes) via LZ4/DEFLATE/zstd — where "record layer always lossless" lands; (3) vector embeddings (high-entropy floats) — the hard case, lossless caps ~1.2×. The same "lossless" demand pays off in the first two layers and nearly fails in the float layer.</span></figcaption>
</figure>

**為什麼整數層壓得動、float 層壓不動？** 一句話：**可預測性**。排序過的 doc ID、重複的文字 byte，熵低、模式多 → 無失真編碼有東西可省；而一條 L2-normalize 過的 embedding，每一維都是看似隨機的尾數位元，熵接近滿 → 無失真編碼無從下手。

| 層 | 壓什麼 | 無失真招式（引據） | 典型無失真增益 |
|---|---|---|---|
| 倒排索引 | 排序整數序列 | gap/delta → VByte · Elias γ/δ · PForDelta · Elias-Fano · Roaring | 很高（整數碼 + 位元封裝） |
| 文件原文 | 位元組流 | LZ4 / DEFLATE / zstd（Lucene 預設 LZ4、best_compression 走 DEFLATE、OpenSearch 加 zstd） | 3–5× |
| 向量 embedding | 高熵 float | zstd / byte-plane stream-split / ALP·Gorilla（專用 float codec） | **僅 ~1.1–1.5×** |

::: en
**Why do integers compress and floats don't? Predictability.** Sorted doc IDs and repeated text bytes are low-entropy with rich patterns, so lossless coding has something to remove; an L2-normalized embedding is near-random mantissa bits across every dimension — near-maximal entropy, nothing for lossless coding to grab. The inverted-index layer uses gap/delta + integer codes (VByte, Elias γ/δ, PForDelta, Elias-Fano, Roaring); the stored-field layer uses byte compressors (Lucene defaults to LZ4, best_compression to DEFLATE, OpenSearch adds zstd); the vector layer, even with specialized lossless float codecs (ALP, Gorilla), gains only ~1.1–1.5×.
:::

::: src
出處 Source：倒排索引整數壓縮（gap/delta、VByte、PForDelta、Elias-Fano、Roaring、SIMD-BP128）與 term dictionary front coding 之通用模型——Manning, Raghavan & Schütze《Introduction to Information Retrieval》Ch5（index compression）、Pibiri & Venturini "Techniques for Inverted Index Compression", ACM Computing Surveys 2021。文件原文位元組壓縮——Apache Lucene 官方文件（stored fields 預設 LZ4、DEFLATE_BEST_COMPRESSION）、OpenSearch index-codecs 文件（zstd）。向量無失真 float codec——ALP（Kuffo, Afroozeh & Boncz, SIGMOD 2024 / DuckDB）、Gorilla、Chimp128。以上為 codec 事實與增益數量級之引據。向量層實測數字見下方 widget（本機 bge-m3 自跑）。「IR DB＝三層壓縮、無失真在三層命運不同、整數可壓 vs float 不可壓＝可預測性/熵」之框架與論述為作者原創教學設計。Cited for codec facts and magnitudes; the three-layer framing, the lossless-fares-differently thesis, and the entropy/predictability explanation are the author's own; the vector-layer numbers are my own local bge-m3 benchmark (widget below).
:::

---

**動手玩：挑一種壓縮法，看它的壓縮比換到多少 recall**——下面是我拿 **bge-m3（1024 維、600 向量）本機實測**的真數字（recall@10 對比全精度 exact 最近鄰）：

<figure class="lesson-hero" style="margin:10px 0">
<div id="cx170" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：壓縮比 ↔ recall 的交易（bge-m3 實測）</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: pick a method; watch the compression ratio buy — or cost — recall</div>
<div id="cx170-chips" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:12px"></div>
<div id="cx170-panel" style="background:#1A2140;border-radius:10px;padding:14px;min-height:150px"></div>
</div>
<script>
(function(){
  var M=[
    {n:"raw float32",bpv:4096,r:1.0,rec:1.000,k:"無失真",note:"基準：全精度，沒壓。4 KB/向量。"},
    {n:"zstd-19 on raw",bpv:3802,r:1.1,rec:1.000,k:"無失真",note:"把原始 float byte 丟給 zstd：幾乎壓不動——高熵 float 沒有重複模式可省。"},
    {n:"stream-split + zstd",bpv:3471,r:1.2,rec:1.000,k:"無失真",note:"把每個 float 的 4 個 byte 拆成 4 平面再壓（符號/指數位元較相似）。這是無失真的『天花板』：1.2×，recall 完好無缺。"},
    {n:"float16 (halfvec)",bpv:2048,r:2.0,rec:0.999,k:"有損",note:"砍一半尾數位元。幾乎免費的甜蜜點：2×，recall 只掉 0.001。pgvector 的 halfvec 就是這個。"},
    {n:"int8 scalar quant",bpv:1024,r:4.0,rec:0.998,k:"有損",note:"每維線性量化成 8-bit。4×、recall 0.998——另一個高 CP 值甜蜜點。"},
    {n:"PQ m=128",bpv:128,r:32,rec:0.913,k:"有損",note:"Product Quantization：把向量切 128 段、各用 256 碼本編碼。32×，但 recall@10 掉到 0.913（約 -9%）。"},
    {n:"PQ m=64",bpv:64,r:64,rec:0.841,k:"有損",note:"切更粗 → 64×，recall@10 掉到 0.841（約 -16%）。壓越兇、召回越痛。"}
  ];
  var chips=document.getElementById("cx170-chips"), panel=document.getElementById("cx170-panel"); var cur=2;
  function bar(val,max,col,w){ var pct=Math.max(2,Math.round(val/max*100)); return '<div style="background:#0F1535;border-radius:6px;height:16px;width:'+w+';display:inline-block;vertical-align:middle;overflow:hidden"><div style="background:'+col+';height:16px;width:'+pct+'%"></div></div>'; }
  function render(){
    var m=M[cur]; var col=(m.k==="無失真")?"#34C759":"#E74238";
    var reccol=(m.rec>=0.99)?"#34C759":(m.rec>=0.90?"#F2C14E":"#E74238");
    var logr=Math.log2(m.r)/6; var pctr=Math.max(2,Math.round(logr*100));
    panel.innerHTML=
      '<div style="font-size:17px;font-weight:700;color:'+col+'">'+m.n+' <span style="font-size:12px;border:1px solid '+col+';border-radius:10px;padding:1px 8px;margin-left:6px">'+m.k+'</span></div>'+
      '<div style="margin:12px 0 4px;font-size:12px;color:#8892b0">壓縮比（對數刻度）</div>'+
      '<div style="background:#0F1535;border-radius:6px;height:18px;overflow:hidden"><div style="background:'+col+';height:18px;width:'+pctr+'%"></div></div>'+
      '<div style="font-size:22px;font-weight:700;margin-top:3px">'+ (m.r>=2?m.r.toFixed(0):m.r.toFixed(1)) +'× <span style="font-size:13px;color:#8892b0;font-weight:400">· '+m.bpv.toLocaleString()+' bytes/向量</span></div>'+
      '<div style="margin:14px 0 4px;font-size:12px;color:#8892b0">recall@10（對比全精度）</div>'+
      '<div style="background:#0F1535;border-radius:6px;height:18px;overflow:hidden"><div style="background:'+reccol+';height:18px;width:'+Math.round(m.rec*100)+'%"></div></div>'+
      '<div style="font-size:22px;font-weight:700;margin-top:3px;color:'+reccol+'">'+m.rec.toFixed(3)+'</div>'+
      '<div style="margin-top:14px;font-size:13px;line-height:1.6;color:#C8D0E8">'+m.note+'</div>';
  }
  M.forEach(function(m,i){
    var b=document.createElement("button"); b.type="button"; b.textContent=m.n;
    var col=(m.k==="無失真")?"#34C759":"#E74238";
    b.style.cssText="padding:6px 10px;border:2px solid "+col+";border-radius:16px;background:#141A33;color:#F5F7FC;font-weight:700;cursor:pointer;font-size:11px;font-family:Helvetica,Arial,sans-serif";
    b.onclick=function(){ cur=i; Array.prototype.forEach.call(chips.children,function(c,j){ c.style.background=(j===i)?col:"#141A33"; }); render(); };
    chips.appendChild(b);
  });
  chips.children[cur].style.background="#34C759"; render();
})();
</script>
<figcaption>↑ 點不同方法比較：<strong>綠＝無失真</strong>（recall 恆為 1.000，但壓縮比天花板只有 ~1.2×）；<strong>紅＝有損</strong>（壓縮比可衝到 64×，但 recall@10 一路掉到 0.841）。float16／int8 是甜蜜點（2–4×、recall≈0.998）；PQ 才換得到大壓縮比，代價是召回。<span class="en">Compare methods: green = lossless (recall always 1.000 but ratio caps ~1.2×); red = lossy (ratio up to 64× but recall@10 falls to 0.841). float16/int8 are sweet spots (2–4×, recall≈0.998); only PQ buys big ratios, at the cost of recall.</span></figcaption>
</figure>

> **兩個誠實註腳**：① PQ 的壓縮比是「漸近」值（每向量位元組換算）——PQ 另有與資料量無關的 codebook 固定成本（m=128 約 1 MB），要索引夠大（10 萬+ 向量）才攤得掉，小庫反而虧。② 向量無失真我只實測 zstd 與 stream-split；專用 float codec（ALP／Gorilla）文獻上對 embedding 增益也只同級（~1.1–1.5×），不改結論。

## 為什麼重要 · Why it matters

**第一課：先分層，再談「不失真」。** 「我的 RAG DB 怎麼壓？」不是一個問題，是三個。文字層（postings＋原文）**放心無失真壓好壓滿**，這是免費的午餐，且完全守住 <code>[[01-rag-faithfulness]]</code> 的「記錄層不能動底本」。真正要動腦的只有向量層——別把三層混為一談、也別以為「壓縮」是單一旋鈕。

**第二課：向量層的壓縮，本質是一場 recall（進而 faithfulness）的交易。** 這張卡的 widget 不是在教 codec，是在量一條交易曲線：無失真＝recall 1.000 但只省 1.2×；要省 32–64× 就得接受 recall@10 掉 9–16%。而 recall 掉 → 該被檢索到的證據沒進 context → 生成就更容易「言之鑿鑿卻無依據」，正是 <code>[[88-rag-faithfulness-not-stuffing]]</code> 說的「檢索到 ≠ 用對」的上游：**連檢索都沒檢索到，忠實度根本無從談起。** 省空間省到召回頭上，是把成本從「儲存帳」偷偷轉到「忠實度帳」。

**第三課：所以壓縮是一個要被評估、不能偷偷做的決定。** 跟 <code>[[23-rag-two-failure-layers]]</code> 的精神一致——檢索層的任何改動都要先量再上。換 halfvec／int8（recall≈0.998）通常安全；上 PQ 省 32–64× 之前，**一定要在自己的資料上量 recall 損失**，而不是看別人的 benchmark 拍板。甜蜜點（float16／int8）幾乎免費；大壓縮（PQ）要睜大眼睛，而且要能對稽核交代「我用這個 recall 換了這麼多空間」。

::: en
**Lesson 1: split layers before you talk "lossless."** "How do I compress my RAG DB?" is three questions. Crush the text layers (postings + stored) losslessly — a free lunch that fully respects card 01's "never touch the record layer." The only real thinking is the vector layer; don't conflate the three, and don't treat "compression" as one knob. **Lesson 2: vector-layer compression is a recall (hence faithfulness) trade.** The widget isn't teaching codecs — it's measuring a trade curve: lossless = recall 1.000 but only 1.2×; to save 32–64× you accept recall@10 dropping 9–16%. Lower recall → the right evidence never enters the context → generation more easily sounds confident yet ungrounded — the upstream of card 88's "retrieved ≠ used right": if you never retrieved it, faithfulness is moot. Saving space off recall quietly moves cost from the storage ledger to the faithfulness ledger. **Lesson 3: so compression is a decision to be evaluated, not made silently.** In the spirit of card 23 — measure any retrieval-layer change before shipping. halfvec/int8 (recall≈0.998) are usually safe; before PQ's 32–64×, measure the recall loss on your own data, not someone's benchmark. Sweet spots (float16/int8) are nearly free; big compression (PQ) needs open eyes and an auditable "I traded this much recall for this much space."
:::

::: src
出處 Source：codec 事實同上（Manning IIR Ch5／CSUR21／Lucene·OpenSearch 文件／ALP）。向量壓縮比與 recall@10 數字為本機 bge-m3 實測（1024 維、N=600、Q=100、公開合成語料、device=cpu）。「分層再談無失真、向量壓縮＝recall/faithfulness 交易、壓縮是要被評估的決定」之論述與跨卡連結（卡01/88/23）為作者原創教學設計。The codec facts are as cited above; the vector ratios and recall@10 are my own local bge-m3 benchmark; the "split layers first," "vector compression is a recall/faithfulness trade," and "compression is a decision to be evaluated" arguments and the cross-card links are the author's.
:::

## 練習題 · Practice

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz170" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：要把 RAG 索引縮小 30×，怎麼做才誠實？</div>
<div id="qz170-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz170-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz170-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="你的 RAG 索引太大，老闆要你縮 ~30×。索引有三塊：倒排索引(BM25)、文件原文、1024 維 bge-m3 向量。哪個做法<b>既能達標又誠實</b>？";
  var OPT=[
    "文件原文＋倒排索引照常走無失真(zstd/VByte 等，免費)；向量層先試 float16/int8(2–4×、recall≈0.998)，要再往 30× 只能上 PQ，而且<b>先在自己資料上量 recall@10 損失</b>再決定能不能接受",
    "對向量直接 zstd -19，反正無失真最安全，30× 一定壓得到",
    "把 1024 維向量無失真壓到 30× 即可，float 本來就很可壓",
    "全部三層都套 PQ，統一壓縮比最整齊"
  ]; var ANS=0;
  var EXP="【正解】A。①文字兩層(倒排+原文)無失真幾乎免費、又不動底本，先壓完賺到。②向量層無失真有天花板(~1.2×)，想都別想靠它達 30×(排除 B、C——C 更是錯在『float 很可壓』，高熵 embedding 恰恰相反)。③要 30× 只能有損量化，但 PQ 這種大壓縮會吃掉 recall(實測 32× → recall@10≈0.913)，所以<b>誠實</b>的關鍵是：先在自己的資料上量 recall 損失、能對稽核交代『用多少召回換多少空間』，而不是盲套。④PQ 是向量專用，對整數/位元組層套 PQ 沒有意義(排除 D)。記住：甜蜜點(float16/int8)幾乎免費，大壓縮(PQ)要睜大眼睛。";
  var qEl=document.getElementById("qz170-q"), oEl=document.getElementById("qz170-opts"), eEl=document.getElementById("qz170-exp");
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
<figcaption>↑ 點一個選項即時對錯＋解析。關鍵：文字層無失真免費壓；向量層達大壓縮只能有損，且要先量 recall 才誠實。<span class="en">Click for instant feedback; the key: text layers compress losslessly for free; big vector compression must be lossy, and measuring recall first is what makes it honest.</span></figcaption>
</figure>

## 一句話帶走 · One line to take away

**檢索資料庫要壓三層：倒排索引（整數）與文件原文（位元組）無失真就壓好壓滿（免費午餐、不動底本）；向量 embedding（高熵 float）才是硬傷——無失真卡在 ~1.2×，要 32–64× 只能有損量化，recall@10 會從 1.000 掉到 0.841。所以：文字層放心壓，向量層的每一分壓縮比，都要問清楚『這是不是從召回（進而 faithfulness）借來的』——而且要先量、能對稽核交代。**

::: en
**A retrieval DB compresses three layers: the inverted index (integers) and stored fields (bytes) crush losslessly (free lunch, record layer untouched); vector embeddings (high-entropy floats) are the hard case — lossless caps ~1.2×, and 32–64× demands lossy quantization that drops recall@10 from 1.000 to 0.841. So: compress the text layers freely, but for every bit of vector compression ask whether it's borrowed from recall (and thus faithfulness) — and measure it first, auditably.**
:::
