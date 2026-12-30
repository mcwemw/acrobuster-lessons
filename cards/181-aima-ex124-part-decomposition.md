---
id: "181"
slug: aima-ex124-part-decomposition
tag: AI/AIMA
title: "AIMA 練習 12.4 白話拆解：把「成員」換成「部分」——窮盡覆蓋免費，互斥才是真正的約束"
title_en: "AIMA Exercise 12.4, in Plain Words: Swap Member for Part — Exhaustive Cover Comes Free, Disjoint Is the Real Constraint"
title_short: AIMA 12.4 部件劃分
summary: 我的統整觀點:這題表面在考 FOL 定義,骨子裡在教一個結構洞察——「範疇版(用成員∈)」與「組合版(用部分 PartOf)」是同構的,你只要把「屬於」整個換成「是部分」,三個定義就平移過去。真正的教學點不在定義本身,而在「是否 PartPartition(s, BunchOf(s))?」這個問句:BunchOf(s) 天生就把 s 所有元素的部分全收進來,所以「窮盡覆蓋(ExhaustivePartDecomposition)」恆成立、不花力氣;真正可能壞掉的只有「兩兩不共享部分(PartwiseDisjoint)」。所以結論是漂亮的充要條件:PartPartition(s, BunchOf(s)) 當且僅當 PartwiseDisjoint(s)。反例用萌蝦分蛋糕:5A10 切左 2/3、Manten 切右 2/3,中間 1/3 兩人都算到→合起來還是整塊蛋糕(窮盡✓),但重疊了(互斥✗)→不是劃分。這跟範疇版的 Partition=Disjoint+ExhaustiveDecomposition 一模一樣:覆蓋容易、互斥才是你要盯的那條。三個定義與充要條件、以及「蛋糕=官方手指/手掌反例的等價」皆與 aima-exercises 官方作者解 authorsanswer 一致;「同構平移、窮盡免費互斥才是真約束」之白話解讀與萌蝦生活化演練為作者原創教學。
summary_en: "My unifying view: on the surface this tests FOL definitions; underneath it teaches a structural insight — the category version (using Member/∈) and the part version (using PartOf) are isomorphic; replace 'belongs to' wholesale with 'is a part of' and the three definitions carry straight over. The real teaching point isn't the definitions but the question 'is PartPartition(s, BunchOf(s))?': BunchOf(s) by construction gathers all parts of all elements of s, so exhaustive cover (ExhaustivePartDecomposition) always holds for free; the only thing that can break is pairwise non-sharing of parts (PartwiseDisjoint). Hence the clean biconditional: PartPartition(s, BunchOf(s)) iff PartwiseDisjoint(s). Counterexample with the crayfish family sharing a cake: 5A10 cuts the left 2/3, Manten cuts the right 2/3, both count the middle third → together still the whole cake (exhaustive ✓) but overlapping (disjoint ✗) → not a partition. This mirrors the category Partition = Disjoint + ExhaustiveDecomposition exactly: cover is easy, disjointness is the one to watch. The three definitions, the biconditional, and the cake being equivalent to the official hand/fingers counterexample all match the aima-exercises official author solution (authorsanswer); the plain-language 'isomorphic carry-over / exhaustive is free, disjoint is the real constraint' reading and the crayfish real-life drill are the author's teaching."
links: [112-aima-ch10-knowledge-representation, 110-aima-ch08-first-order-logic]
---

## 是什麼 · What it is

**這題（AIMA 練習 12.4）給你一個「成員版」的範疇劃分三件組，要你照樣造一個「部分版」。** 白話說：原本談「一個集合的*成員*怎麼劃分它所屬的範疇」，現在改談「一個東西的*部分*怎麼劃分它整體」。核心動作只有一個——**把「屬於（Member／∈）」整個換成「是部分（PartOf）」**，定義就平移過去了。

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 250" width="100%" role="img" aria-label="同構平移:範疇版(成員∈)三件組 Disjoint/ExhaustiveDecomposition/Partition,把∈換成PartOf,得組合版 PartwiseDisjoint/ExhaustivePartDecomposition/PartPartition。結構一樣,只換一個關係。">
<rect x="0" y="0" width="720" height="250" rx="16" fill="#0F1535"/>
<text x="360" y="30" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">同構平移：只把「∈」換成「PartOf」</text>
<!-- left: member version -->
<rect x="28" y="50" width="280" height="170" rx="12" fill="#12243A" stroke="#5BC0EB" stroke-width="2"/>
<text x="168" y="74" text-anchor="middle" fill="#8FD3F4" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">範疇版（成員 ∈）</text>
<g fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12"><text x="46" y="104">Disjoint（兩兩無共同成員）</text><text x="46" y="134">ExhaustiveDecomposition</text><text x="62" y="152">（成員窮盡覆蓋父範疇）</text><text x="46" y="184">Partition ＝ 前兩者</text></g>
<image href="../assets/acro-5a10.png" x="262" y="188" width="40" height="26"/>
<!-- arrow -->
<line x1="312" y1="135" x2="406" y2="135" stroke="#34C759" stroke-width="3" marker-end="url(#ar181)"/>
<text x="359" y="124" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">∈ → PartOf</text>
<text x="359" y="152" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">結構不變</text>
<!-- right: part version -->
<rect x="412" y="50" width="280" height="170" rx="12" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="552" y="74" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">組合版（部分 PartOf）</text>
<g fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12"><text x="430" y="104">PartwiseDisjoint（兩兩無共同部分）</text><text x="430" y="134">ExhaustivePartDecomposition</text><text x="446" y="152">（部分窮盡覆蓋整體）</text><text x="430" y="184">PartPartition ＝ 前兩者</text></g>
<image href="../assets/acro-manten.png" x="646" y="188" width="40" height="26"/>
<defs><marker id="ar181" markerWidth="9" markerHeight="9" refX="5" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#34C759"/></marker></defs>
</svg>
<figcaption>↑ 範疇版三件組（左，5A10）把「屬於 ∈」整個換成「是部分 PartOf」，就得到組合版（右，Manten）。結構完全同構，只換了一個關係。<span class="en">Replace Member/∈ wholesale with PartOf and the category triple (left) becomes the part triple (right) — structurally isomorphic, one relation swapped.</span></figcaption>
</figure>

**三個定義（白話＋形式）：**

| 名稱 | 白話 | 形式（把 ∈ 換成 PartOf 即得） |
|---|---|---|
| **PartwiseDisjoint(s)** | s 裡的東西**兩兩不共享任何部分** | `∀o₁,o₂ (o₁∈s ∧ o₂∈s ∧ o₁≠o₂) ⇒ ¬∃p (PartOf(p,o₁) ∧ PartOf(p,o₂))` |
| **ExhaustivePartDecomposition(s, o)** | o 的部分**恰好**是 s 各元素部分的**聯集** | `∀p (PartOf(p,o) ⇔ ∃o₂ (o₂∈s ∧ PartOf(p,o₂)))` |
| **PartPartition(s, o)** | 上面兩個**同時**成立 | `ExhaustivePartDecomposition(s,o) ∧ PartwiseDisjoint(s)` |

::: en
**This exercise (AIMA 12.4) gives you a "member version" category-partition triple and asks you to build the "part version."** In plain words: instead of "how a set's *members* partition the category they belong to," now "how a thing's *parts* partition the whole." The single core move: **replace Member/∈ wholesale with PartOf**, and the definitions carry over. *PartwiseDisjoint(s)*: elements of s share no part pairwise. *ExhaustivePartDecomposition(s,o)*: o's parts are exactly the union of the parts of s's elements. *PartPartition(s,o)*: both at once.
:::

::: src
出處 Source：題目 aimacode/aima-exercises（MIT）Ch12（＝AIMA 3rd-ed Ch10）kr-exercises.tex id=12.4（repo ex_10，**有官方作者解 authorsanswer**；2026-12-09 取得、2026-12-28 核對官方解狀態）。本卡三個定義（PartwiseDisjoint／ExhaustivePartDecomposition／PartPartition）與下節充要條件、及蛋糕反例為官方「手與手指」反例之等價改寫，**皆與官方作者解 authorsanswer 一致**。概念脈絡見 Russell & Norvig *AIMA* §10.1–10.2（categories, Member, PartOf, BunchOf, ExhaustiveDecomposition, Partition, Disjoint）。「範疇版與組合版同構、只換一個關係」「窮盡覆蓋免費、互斥才是真約束」之白話解讀，及萌蝦分蛋糕的生活化演練，為作者原創教學設計。Question © aima-exercises (MIT); the three definitions, the biconditional, and the cake counterexample (equivalent to the official hand/fingers one) all match the official authorsanswer. Concept context: R&N AIMA §10.1–10.2. The "isomorphic carry-over / exhaustive is free, disjoint is the real constraint" reading and the crayfish-cake drill are the author's.
:::

---

## 核心問題：是否 PartPartition(s, BunchOf(s))？

**真正的考點在這個問句。** `BunchOf(s)` 的定義，就是「把 s 中**所有元素的所有部分**都收進來當自己部分」的那個整體物件。順著定義推——

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 300" width="100%" role="img" aria-label="流程圖:問 PartPartition(s, BunchOf(s))? → 檢查①ExhaustivePartDecomposition:因BunchOf定義恆成立(免費) → 檢查②PartwiseDisjoint:s的元素兩兩共享部分嗎? 不共享→是劃分;共享→不是劃分。結論 iff PartwiseDisjoint(s)。">
<rect x="0" y="0" width="720" height="300" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">流程圖：PartPartition(s, BunchOf(s)) 成立嗎？</text>
<rect x="250" y="44" width="220" height="38" rx="19" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="360" y="68" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="12.5" font-weight="700">問：PartPartition(s, BunchOf(s))?</text>
<!-- check 1 -->
<line x1="360" y1="82" x2="360" y2="100" stroke="#8892b0" stroke-width="2" marker-end="url(#ar181b)"/>
<rect x="160" y="100" width="400" height="48" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="360" y="120" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="12.5" font-weight="700">① 窮盡覆蓋 ExhaustivePartDecomposition？</text>
<text x="360" y="138" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">BunchOf 定義上就收齊所有部分 → 恆成立（免費 ✓）</text>
<!-- check 2 -->
<line x1="360" y1="148" x2="360" y2="166" stroke="#8892b0" stroke-width="2" marker-end="url(#ar181b)"/>
<rect x="210" y="166" width="300" height="44" rx="10" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/>
<text x="360" y="186" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="12.5" font-weight="700">② 互斥 PartwiseDisjoint？</text>
<text x="360" y="203" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">s 的元素兩兩共享部分嗎？（這條才可能壞）</text>
<!-- branches -->
<line x1="300" y1="210" x2="200" y2="242" stroke="#34C759" stroke-width="2" marker-end="url(#ar181b)"/>
<text x="214" y="230" fill="#34C759" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">不共享</text>
<rect x="70" y="244" width="240" height="44" rx="10" fill="#16351F" stroke="#34C759" stroke-width="2"/>
<text x="190" y="264" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">✅ 是劃分 PartPartition</text>
<text x="190" y="281" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10.5">兩條件都成立</text>
<line x1="420" y1="210" x2="520" y2="242" stroke="#E74238" stroke-width="2" marker-end="url(#ar181b)"/>
<text x="508" y="230" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">共享</text>
<rect x="410" y="244" width="240" height="44" rx="10" fill="#2A1620" stroke="#E74238" stroke-width="2"/>
<text x="530" y="264" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">❌ 不是劃分</text>
<text x="530" y="281" text-anchor="middle" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="10.5">覆蓋✓但重疊，互斥✗</text>
<defs><marker id="ar181b" markerWidth="8" markerHeight="8" refX="4.5" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#8892b0"/></marker></defs>
</svg>
<figcaption>↑ 流程：①窮盡覆蓋因 BunchOf 的定義<strong>恆成立（免費）</strong>；所以成敗全看 ②互斥——s 的元素<strong>兩兩共享部分嗎</strong>？不共享＝劃分，共享＝只覆蓋不劃分。<span class="en">Flow: exhaustive cover always holds by BunchOf's definition (free); success hinges entirely on disjointness — do s's elements share any part pairwise? No = partition, yes = covers but not a partition.</span></figcaption>
</figure>

> **結論（充要條件）：`PartPartition(s, BunchOf(s))` 當且僅當 `PartwiseDisjoint(s)`。** 窮盡覆蓋那半是定義白送的；真正卡關的永遠是互斥那半。

::: en
**The real crux is this question.** `BunchOf(s)` is by definition the whole whose parts are *all parts of all elements of s*. Following the definition: **exhaustive cover always holds** (free, by BunchOf's definition), so the outcome depends entirely on **disjointness** — do s's elements share any part pairwise? Hence the biconditional: **`PartPartition(s, BunchOf(s))` iff `PartwiseDisjoint(s)`.** The cover half is handed to you by definition; the disjoint half is the only thing that can fail.
:::

---

## 真實演練：萌蝦分蛋糕 · Worked example: the crayfish split a cake

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 230" width="100%" role="img" aria-label="蛋糕反例:整塊蛋糕分三段(左1/3、中1/3、右1/3)。5A10拿『左2/3』(左+中),Manten拿『右2/3』(中+右),中間1/3兩人都算到=共享部分。合起來=整塊蛋糕(窮盡✓)但重疊(互斥✗)→不是劃分。">
<rect x="0" y="0" width="720" height="230" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="15" font-weight="700">s = { 左 2/3 塊、右 2/3 塊 }，問這是整塊蛋糕的劃分嗎？</text>
<!-- cake thirds -->
<rect x="160" y="70" width="133" height="70" fill="#6B4226" stroke="#F5F7FC" stroke-width="1.5"/>
<rect x="293" y="70" width="134" height="70" fill="#A86B3C" stroke="#F5F7FC" stroke-width="1.5"/>
<rect x="427" y="70" width="133" height="70" fill="#6B4226" stroke="#F5F7FC" stroke-width="1.5"/>
<text x="226" y="110" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">左 1/3</text>
<text x="360" y="105" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">中 1/3</text>
<text x="360" y="122" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="10">（被共享）</text>
<text x="493" y="110" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">右 1/3</text>
<!-- 5A10 bracket left 2/3 -->
<path d="M160 64 L160 56 L427 56 L427 64" fill="none" stroke="#5BC0EB" stroke-width="2"/>
<text x="293" y="50" text-anchor="middle" fill="#8FD3F4" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">5A10 拿「左 2/3」＝左+中</text>
<image href="../assets/acro-5a10.png" x="120" y="86" width="40" height="26"/>
<!-- Manten bracket right 2/3 -->
<path d="M293 146 L293 154 L560 154 L560 146" fill="none" stroke="#F2C14E" stroke-width="2"/>
<text x="426" y="170" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">Manten 拿「右 2/3」＝中+右</text>
<image href="../assets/acro-manten.png" x="562" y="86" width="40" height="26"/>
<rect x="110" y="186" width="500" height="34" rx="8" fill="#2A1620" stroke="#E74238" stroke-width="1.5"/>
<text x="360" y="207" text-anchor="middle" fill="#FF8A80" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">合起來＝整塊蛋糕（窮盡 ✓）但中段被兩人共享（互斥 ✗）→ 不是劃分</text>
<image href="../assets/acro-ikari.png" x="616" y="188" width="46" height="30"/>
</svg>
<figcaption>↑ 5A10 宣稱「左 2/3」、Manten 宣稱「右 2/3」，中間 1/3 兩隻都算進自己那塊＝**共享部分**。兩塊合起來確實是整塊蛋糕（<code>BunchOf</code> 窮盡覆蓋 ✓），但因為重疊，**不是劃分**（互斥 ✗）——IKARI 抓包。這正是官方「手掌被各手指共享」反例的等價版。<span class="en">5A10 claims the left 2/3, Manten the right 2/3; the middle third is counted by both = a shared part. Together they are the whole cake (BunchOf's exhaustive cover ✓), but the overlap means it's not a partition (disjoint ✗) — IKARI catches it. Equivalent to the official "palm shared by the fingers" counterexample.</span></figcaption>
</figure>

**動手玩：切一刀 vs 貪心切——哪種才是劃分？**

<figure class="lesson-hero" style="margin:10px 0">
<div id="pp181" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：這樣分蛋糕，是 PartPartition 嗎？</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: exhaustive is free, disjoint is the real test</div>
<div id="pp181-chips" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:12px"></div>
<div id="pp181-panel" style="background:#1A2140;border-radius:10px;padding:14px;min-height:150px"></div>
</div>
<script>
(function(){
  var T=[
    {n:"s = { 左 1/2、右 1/2 }（正中一刀）",ok:true,cover:"✓ 窮盡",dis:"✓ 互斥",note:"乾淨對半、不重疊、也沒遺漏→兩條件都過。是 PartPartition。這就是『切一刀』的理想劃分。"},
    {n:"s = { 左 2/3、右 2/3 }（兩隻都想多拿）",ok:false,cover:"✓ 窮盡",dis:"✗ 共享中段",note:"合起來還是整塊(窮盡✓),但中間 1/3 被兩塊共享(互斥✗)→不是劃分。覆蓋騙過你,互斥才是破綻。(＝本卡主反例／官方手指反例)"},
    {n:"s = { 左 1/3、右 1/3 }（只切兩小塊）",ok:false,cover:"✗ 漏中段",dis:"✓ 互斥",note:"這兩塊不重疊(互斥✓),但中間 1/3 沒被任何一塊收到→BunchOf 不是整塊蛋糕。注意:此時 BunchOf(s)=左+右兩段,對『這個 BunchOf』它其實仍是劃分;但若問的『整體 o』指整塊蛋糕,就不窮盡。點出窮盡是『相對於哪個整體』。"},
    {n:"s = { 上半、下半、左半 }",ok:false,cover:"✓ 窮盡",dis:"✗ 大量重疊",note:"三塊蓋滿整塊(窮盡✓),但左上角同時屬於『上半』『左半』『(部分)下半』→嚴重共享(互斥✗)。塊數多不等於劃分,重疊才是關鍵。"}
  ];
  var chips=document.getElementById("pp181-chips"), panel=document.getElementById("pp181-panel"); var cur=0;
  function render(){
    var t=T[cur]; var col=t.ok?"#34C759":"#E74238"; var tag=t.ok?"✅ 是 PartPartition":"❌ 不是 PartPartition";
    panel.innerHTML=
      '<div style="font-size:14px;font-weight:700;line-height:1.5">'+t.n+'</div>'+
      '<div style="margin:10px 0;display:flex;gap:10px;flex-wrap:wrap"><span style="font-size:12px;padding:3px 9px;border-radius:12px;background:#16351F;color:#80E0A0;font-weight:700">窮盡覆蓋 '+t.cover+'</span><span style="font-size:12px;padding:3px 9px;border-radius:12px;background:#2A2410;color:#FFD166;font-weight:700">互斥 '+t.dis+'</span></div>'+
      '<div style="font-size:17px;font-weight:700;color:'+col+';margin-bottom:6px">'+tag+'</div>'+
      '<div style="font-size:13px;line-height:1.65;color:#E8ECF7">'+t.note+'</div>';
  }
  T.forEach(function(t,i){
    var b=document.createElement("button"); b.type="button"; b.textContent=(i+1);
    b.title=t.n;
    b.style.cssText="width:34px;height:34px;border:2px solid #2A3357;border-radius:17px;background:#141A33;color:#F5F7FC;font-weight:700;cursor:pointer;font-size:13px;font-family:Helvetica,Arial,sans-serif";
    b.onclick=function(){ cur=i; Array.prototype.forEach.call(chips.children,function(x,j){ var c=T[j].ok?"#34C759":"#E74238"; x.style.background=(j===i)?c:"#141A33"; x.style.color=(j===i)?"#0F1535":"#F5F7FC"; }); render(); };
    chips.appendChild(b);
  });
  chips.children[0].style.background="#34C759"; chips.children[0].style.color="#0F1535"; render();
})();
</script>
<figcaption>↑ 點編號 1–4：對半一刀＝劃分；左 2/3+右 2/3＝重疊不劃分；左 1/3+右 1/3＝漏中段（點出窮盡是「相對於哪個整體」）；上半+下半+左半＝塊數多但大量重疊。口訣：窮盡常常免費，互斥才是你要盯的那條。<span class="en">Click 1–4: clean halves = partition; left-2/3 + right-2/3 = overlap, not a partition; left-1/3 + right-1/3 = misses the middle (exhaustiveness is relative to which whole); top+bottom+left = many pieces but heavy overlap. Maxim: exhaustive cover is often free; disjointness is the one to watch.</span></figcaption>
</figure>

## 為什麼重要 · Why it matters

**第一：同構是最省力的學習槓桿。** 你已經會「範疇版」的 Partition＝Disjoint＋ExhaustiveDecomposition，這題要的不是全新知識，而是認出「組合版」跟它**結構一模一樣**，只把關係從「屬於（∈）」換成「是部分（PartOf）」。看出同構，三個定義不用硬背、直接平移——這也是本體論工程裡成員關係與部件關係被平行處理的原因（見 <code>[[112-aima-ch10-knowledge-representation]]</code> §10.1–10.2）。

**第二：真正的約束是互斥，不是覆蓋。** 這題的漂亮之處在 `BunchOf(s)` 讓「窮盡覆蓋」自動成立，把你的注意力逼到唯一會壞的地方——**有沒有共享部分**。這是一個通用的解題直覺：面對「這是不是一個劃分／分割」的問題，先別急著檢查有沒有蓋滿（常常免費），**先問有沒有重疊**。資料切片、測試集切分、責任劃分、記憶體分區……「不重疊」幾乎永遠比「蓋滿」更難保證、也更容易被忽略。

**第三：形式定義要配一個你戳得破的反例，才算真懂。** 官方作者解用「手掌被各手指共享」當反例；本卡用萌蝦分蛋糕的「中段被兩塊共享」，兩者**邏輯等價**。能自己造出一個反例（而不只是背定義），才證明你抓到了「充要條件」的那個「要」——`PartwiseDisjoint` 一旦不成立，`PartPartition` 立刻垮。這呼應整個 FOL 訓練（<code>[[110-aima-ch08-first-order-logic]]</code>）：定義的價值在它能被精確地滿足或違反。

::: en
**First: isomorphism is the cheapest learning lever.** You already know the category Partition = Disjoint + ExhaustiveDecomposition; this exercise asks you to *recognize* that the part version is structurally identical, swapping ∈ for PartOf. See the isomorphism and the three definitions carry over without memorizing — which is why ontological engineering treats membership and part relations in parallel (card 112, §10.1–10.2). **Second: the real constraint is disjointness, not cover.** The beauty here is that `BunchOf(s)` makes exhaustive cover automatic, forcing your attention onto the only thing that can fail — *shared parts*. A general problem-solving instinct: facing "is this a partition/split?", don't rush to check full coverage (often free) — *first ask whether anything overlaps*. Data splits, train/test partitions, responsibility boundaries, memory partitions — "non-overlapping" is almost always harder to guarantee, and easier to miss, than "covers everything." **Third: a formal definition isn't understood until you can break it with a counterexample.** The official solution uses "a palm shared by the fingers"; this card uses the crayfish cake's shared middle — logically equivalent. Being able to *construct* a counterexample (not just recite the definition) proves you grasped the "iff": the moment `PartwiseDisjoint` fails, `PartPartition` collapses. This echoes all of FOL training (card 110): a definition's worth is that it can be precisely satisfied or violated.
:::

## 練習題 · Practice

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz181" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：為什麼 PartPartition(s, BunchOf(s)) 的成敗只看 PartwiseDisjoint(s)？</div>
<div id="qz181-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz181-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz181-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="BunchOf(s) 的定義是『以 s 中所有元素的所有部分為自己部分』的整體。問:為什麼『PartPartition(s, BunchOf(s)) 當且僅當 PartwiseDisjoint(s)』——也就是成敗只取決於互斥、與窮盡覆蓋無關？";
  var OPT=[
    "因為 ExhaustivePartDecomposition(s, BunchOf(s)) 依 BunchOf 的定義『恆成立』(BunchOf 就是把 s 元素的所有部分收齊的那個整體,所以『o 的部分恰好是各元素部分的聯集』自動為真);PartPartition=窮盡∧互斥,窮盡那半被定義白送,剩下唯一可能壞的就是互斥 PartwiseDisjoint",
    "因為 PartwiseDisjoint 本來就蘊含 ExhaustivePartDecomposition，互斥成立覆蓋就自動成立",
    "因為 BunchOf(s) 永遠讓 s 的元素互不共享部分，所以兩條件永遠同時成立",
    "因為窮盡覆蓋在數學上根本不是劃分的必要條件，可以直接忽略"
  ]; var ANS=0;
  var EXP="【正解】A。關鍵在 BunchOf 的定義:它就是『把 s 裡每個元素的每個部分都收進來』的那個整體 o。於是 ExhaustivePartDecomposition(s,o)——要求『o 的部分 ⇔ 存在某元素含此部分』——兩個方向都由定義直接成立(⇐:元素的部分當然是 BunchOf 的部分;⇒:BunchOf 沒有多出來的部分)。所以『窮盡覆蓋』這半永遠為真、不花力氣。PartPartition=ExhaustivePartDecomposition ∧ PartwiseDisjoint,既然前者恆真,整個合取就等價於後者 → PartPartition(s,BunchOf(s)) iff PartwiseDisjoint(s)。B 錯:互斥與窮盡是獨立的兩回事,互斥不蘊含窮盡(例:s={左1/3,右1/3}互斥但對整塊蛋糕不窮盡)。C 錯:BunchOf 完全不保證互斥——反例就是左2/3+右2/3共享中段。D 錯:窮盡是劃分定義的一半(Partition=Disjoint+ExhaustiveDecomposition),不能忽略;只是此題因 BunchOf 讓它恰好免費成立。口訣:窮盡被定義白送,互斥才是你要戳的那條。";
  var qEl=document.getElementById("qz181-q"), oEl=document.getElementById("qz181-opts"), eEl=document.getElementById("qz181-exp");
  qEl.innerHTML=Q; var done=false;
  OPT.forEach(function(txt,idx){
    var b=document.createElement("button");
    b.type="button"; b.innerHTML=String.fromCharCode(65+idx)+". "+txt;
    b.style.cssText="text-align:left;padding:9px 12px;border:none;border-radius:8px;background:#2A3357;color:#F5F7FC;font-weight:700;cursor:pointer;font-family:Helvetica,Arial,sans-serif;font-size:13px;line-height:1.5";
    b.onclick=function(){
      if(done)return; done=true; var ok=(idx===ANS);
      b.style.background=ok?"#34C759":"#E74238"; b.style.color=ok?"#0F1535":"#FFFFFF";
      if(!ok){oEl.children[ANS].style.background="#34C759"; oEl.children[ANS].style.color="#0F1535";}
      eEl.innerHTML='<span style="color:'+(ok?"#34C759":"#F2C14E")+';font-weight:700">'+(ok?"答對了！":"再想想，看解析：")+'</span><br>'+EXP;
    };
    oEl.appendChild(b);
  });
})();
</script>
<figcaption>↑ 點一個選項即時對錯＋解析。口訣：BunchOf 讓窮盡覆蓋被定義白送，所以 PartPartition 成敗只剩互斥 PartwiseDisjoint 這一條。<span class="en">Click for feedback; the maxim: BunchOf makes exhaustive cover free by definition, so PartPartition hinges only on PartwiseDisjoint.</span></figcaption>
</figure>

## 一句話帶走 · One line to take away

**AIMA 12.4 教的不是三個新定義，是一個結構洞察：把「成員（∈）」整個換成「部分（PartOf）」，範疇版的 Disjoint／ExhaustiveDecomposition／Partition 就同構平移成 PartwiseDisjoint／ExhaustivePartDecomposition／PartPartition。而問「是否 PartPartition(s, BunchOf(s))？」的巧妙在：BunchOf 讓「窮盡覆蓋」被定義白送、恆成立，所以答案收斂成漂亮的充要條件——當且僅當 PartwiseDisjoint(s)（兩兩不共享部分）。反例：萌蝦分蛋糕，5A10 的「左 2/3」與 Manten 的「右 2/3」共享中段，合起來是整塊（窮盡✓）卻重疊（互斥✗）＝不是劃分（等價於官方手掌被手指共享）。通用直覺：判斷任何「劃分／分割」，先別查有沒有蓋滿（常免費），先問有沒有重疊——互斥幾乎永遠是真正難保證的那一條。**

::: en
**AIMA 12.4 teaches not three new definitions but one structural insight: replace Member/∈ wholesale with PartOf and the category triple (Disjoint / ExhaustiveDecomposition / Partition) carries over isomorphically to PartwiseDisjoint / ExhaustivePartDecomposition / PartPartition. The cleverness of "is PartPartition(s, BunchOf(s))?" is that BunchOf makes exhaustive cover free by definition, so the answer collapses to a clean biconditional — iff PartwiseDisjoint(s) (no shared parts pairwise). Counterexample: the crayfish split a cake; 5A10's "left 2/3" and Manten's "right 2/3" share the middle — together the whole cake (exhaustive ✓) yet overlapping (disjoint ✗) = not a partition (equivalent to the official palm-shared-by-fingers). General instinct: to judge any partition/split, don't check full coverage first (often free) — ask about overlap first; disjointness is almost always the hard part to guarantee.**
:::
