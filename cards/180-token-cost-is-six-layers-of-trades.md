---
id: "180"
slug: token-cost-is-six-layers-of-trades
tag: 代理工程
title: "省 token 不是『叫模型講短一點』——成本來自 6 層，每個省錢機制都在拿東西換"
title_en: "Cutting Token Cost Isn't 'Tell the Model to Be Brief' — Cost Lives in 6 Layers, and Every Saving Trades Something Away"
title_short: Token 成本的 6 層
summary: 我的統整觀點:很多人以為「省 token＝叫模型講精簡」或「開個 cache 就解決」。其實 LLM 成本來自 6 個不同層次(L0 訓練資料→L1 訓練算力→L2 推論算力→L3 API 定價→L4 應用層→L5 產品定價),工程師 90% 的優化空間在 L4(生成/脈絡/架構),但每一層的 trade-off 邏輯完全不同。核心心法:天下沒有免費的 cache——每個省錢機制都在拿某樣東西換。省延遲換折扣(Batch −50%/Priority +150%)、換記憶穩定省讀取(prompt cache read −90%,但寫入要 1.25–2×、且要算 break-even、改動 system prompt/tool schema 會整個失效)、接受較弱模型換低價(同家族 5–51× 價差)。而且標價≠有效成本:換 tokenizer 同樣文字可能多 35% token,每 token 單價沒漲但實付漲了。這直接呼應我一貫的 model-ladder SOP(本地為主、依複雜度換檔、便宜墊底)與誠實紀律(別被「省 90%」字面騙,要算 break-even、驗 effective cost)。還有一條治理交叉:self-hosting(Ollama/vLLM)讓你自付 L1–L3 算力,但 IP 留本機——成本決策與資料主權是同一張表。Cost Stack 6 層 12 機制、L3 七大契約軸、cache/tokenizer 數字為該課程教材引據;「每個省錢機制都是 trade、標價≠有效成本、對應我 model-ladder 與 IP 本機原則」之組織為作者原創。
summary_en: "My unifying view: many think 'saving tokens = tell the model to be concise' or 'just turn on a cache.' In fact LLM cost lives in 6 distinct layers (L0 training data → L1 training compute → L2 inference compute → L3 API pricing → L4 application → L5 product pricing); 90% of an engineer's optimization room is at L4 (generation/context/architecture), but each layer's trade-off logic differs completely. The core idea: there's no free cache — every saving trades something away. Trade latency for a discount (Batch −50% / Priority +150%); trade prefix stability for cheap reads (prompt cache read −90%, but writes cost 1.25–2×, you must compute break-even, and changing the system prompt/tool schema invalidates it all); accept a weaker model for a lower price (5–51× in-family gap). And the sticker price ≠ the effective cost: a new tokenizer can turn the same text into 35% more tokens — per-token price unchanged, but you pay more. This mirrors my standing model-ladder SOP (local-first, shift tier by complexity, cheap at the floor) and honesty discipline (don't be fooled by '−90%' at face value — compute break-even, verify effective cost). One governance crossover: self-hosting (Ollama/vLLM) makes you pay L1–L3 compute yourself but keeps IP on-box — cost decisions and data sovereignty are the same table. The 6-layer/12-mechanism Cost Stack, the L3 seven-axis contracts, and the cache/tokenizer figures are cited from the course material; the 'every saving is a trade / sticker ≠ effective / maps to my model-ladder and IP-on-box principles' framing is the author's."
links: [175-agentopt-model-routing, 84-choose-model, 171-genai-app-engineering-four-mindsets]
---

## 是什麼 · What it is

**關於省 LLM 成本，三個常見誤解：**❌「省 token 就是叫模型講精簡一點」❌「省 token 是 prompt engineering 的副產品」❌「cache 跟 batch 就是全部解法」。**真相是：成本來自 6 個不同層次，每層有截然不同的 trade-off——而且每個省錢機制，都在拿某樣東西換。**

<figure class="lesson-hero" style="margin:10px 0">
<svg viewBox="0 0 720 360" width="100%" role="img" aria-label="Cost Stack 6層:L5產品定價→L4應用層(主場,工程師90%優化在此:生成/脈絡/架構)→L3 API定價(7大契約軸,每個是trade)→L2推論算力→L1訓練算力→L0訓練資料(2026新上游)。錢由上往下流,優化在L4。self-hosting你自付L1-L3但IP留本機。">
<rect x="0" y="0" width="720" height="360" rx="16" fill="#0F1535"/>
<text x="360" y="28" text-anchor="middle" fill="#F5F7FC" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="700">Cost Stack：成本住在 6 層，主場在 L4</text>
<text x="612" y="26" text-anchor="middle" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="10">錢↓往下流</text>
<!-- layers -->
<rect x="40" y="40" width="560" height="34" rx="7" fill="#1A2140" stroke="#5B6480" stroke-width="1.5"/><text x="56" y="62" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">L5 產品／使用者層</text><text x="590" y="62" text-anchor="end" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">定價·用量上限·SLA（不在工程範圍）</text>
<rect x="40" y="80" width="560" height="44" rx="7" fill="#16351F" stroke="#34C759" stroke-width="3"/><text x="56" y="100" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="13" font-weight="700">L4 應用層 ★主場</text><text x="56" y="117" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">GENERATION（壓量）· CONTEXT（重用/cache）· ARCHITECTURE（路由/多代理）</text><text x="590" y="100" text-anchor="end" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="11" font-weight="700">工程師 90% 優化在此</text><image href="../assets/acro-manten.png" x="548" y="104" width="44" height="18"/>
<rect x="40" y="130" width="560" height="34" rx="7" fill="#2A2410" stroke="#F2C14E" stroke-width="2"/><text x="56" y="152" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">L3 API 定價層</text><text x="590" y="152" text-anchor="end" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">7 大契約軸：每個都是一個 trade</text>
<rect x="40" y="170" width="560" height="30" rx="7" fill="#1A2140" stroke="#5B6480" stroke-width="1.5"/><text x="56" y="190" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">L2 推論算力層</text><text x="590" y="190" text-anchor="end" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">vLLM·batching·量化（多數 app 看不見）</text>
<rect x="40" y="206" width="560" height="30" rx="7" fill="#1A2140" stroke="#5B6480" stroke-width="1.5"/><text x="56" y="226" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">L1 訓練算力層</text><text x="590" y="226" text-anchor="end" fill="#8892b0" font-family="Helvetica,Arial,sans-serif" font-size="11">$10M–$1B+ CAPEX（app 完全看不見）</text>
<rect x="40" y="242" width="560" height="34" rx="7" fill="#241A40" stroke="#A78BFA" stroke-width="2"/><text x="56" y="264" fill="#C4B5FD" font-family="Helvetica,Arial,sans-serif" font-size="12" font-weight="700">L0 訓練資料層 ★2026 新</text><text x="590" y="264" text-anchor="end" fill="#C8D0E8" font-family="Helvetica,Arial,sans-serif" font-size="11">內容授權·Pay-Per-Crawl = 新上游</text>
<!-- self-hosting bracket -->
<path d="M28 85 L20 85 L20 231 L28 231" fill="none" stroke="#5BC0EB" stroke-width="2"/>
<text x="16" y="162" text-anchor="middle" fill="#8FD3F4" font-family="Helvetica,Arial,sans-serif" font-size="10" font-weight="700" transform="rotate(-90 16 162)">self-host：你自付 L1–L3，但 IP 留本機</text>
<rect x="40" y="290" width="560" height="54" rx="8" fill="#141A33" stroke="#2A3357" stroke-width="1"/>
<text x="320" y="312" text-anchor="middle" fill="#80E0A0" font-family="Helvetica,Arial,sans-serif" font-size="12.5" font-weight="700">天下沒有免費的 cache：每個省錢機制都在拿東西換</text>
<text x="320" y="333" text-anchor="middle" fill="#FFD166" font-family="Helvetica,Arial,sans-serif" font-size="11.5" font-weight="700">而且標價 ≠ 有效成本（tokenizer 換了，同樣文字可能多 35% token）</text>
<image href="../assets/acro-ikari.png" x="612" y="300" width="46" height="30"/>
</svg>
<figcaption>↑ 成本住在 6 層（L0 訓練資料→…→L5 產品定價），錢由上往下流，但工程師 <strong>90% 的優化空間在 L4 應用層</strong>（壓生成量／管脈絡重用／選架構，Manten 執行）。L3 的 7 大契約軸每個都是一個 trade。鐵律：<strong>天下沒有免費的 cache</strong>，每個省錢機制都在拿某樣東西換；而且<strong>標價≠有效成本</strong>（tokenizer 換代同文可能多 35% token，IKARI 要獨立驗）。self-hosting 讓你自付 L1–L3 算力，但 IP 留本機。<span class="en">Cost lives in 6 layers (L0 training data → … → L5 product pricing); money flows top-down, but 90% of an engineer's room is at L4 (compress generation / reuse context / pick architecture). Each of L3's 7 contract axes is a trade. Iron rule: no free cache — every saving trades something away; and sticker price ≠ effective cost (a tokenizer change can mean 35% more tokens for the same text). Self-hosting makes you pay L1–L3 compute but keeps IP on-box.</span></figcaption>
</figure>

**L3 的 7 大契約軸——每一個都是「你給出什麼、換到什麼」：**

| 軸 | 你給出 | 你拿到 |
|---|---|---|
| 時間 | 容忍延遲 | Batch −50% ／ Priority +150%（反向 trade：花錢換快） |
| 記憶 | prefix 穩定不變 | prompt cache read −90%（但寫入 1.25–2×，要算 break-even） |
| 能力 | 接受較低能力模型 | 同家族 5–51× 價差 |
| 承諾 | 預付／包月 | Flat rate、容量保證 |
| 預測 | 預測一部分輸出 | 猜對的那段免費 |
| 格式 | 接受結構化輸出 | 少 retry、間接省錢 |
| 客製 | Fine-tune 投資 | 長期單價降（但需穩定 workload＋完整 eval） |

::: en
**Three common myths about cutting LLM cost:** ❌ "saving tokens = tell the model to be concise," ❌ "it's a by-product of prompt engineering," ❌ "cache and batch are the whole solution." **The truth: cost lives in 6 distinct layers with completely different trade-offs — and every saving mechanism trades something away.** 90% of an engineer's room is at L4 (generation/context/architecture). L3's seven contract axes are each a "give X, get Y" trade: trade latency for a discount; trade prefix stability for −90% cache reads (but writes cost 1.25–2×, so compute break-even); accept a weaker model for a 5–51× price gap. And the sticker price ≠ the effective cost — a new tokenizer can turn the same text into 35% more tokens.
:::

::: src
出處 Source：Cost Stack(6 成本層 L0–L5 × 12 機制、L4=工程師 90% 優化主場、GENERATION/CONTEXT/ARCHITECTURE 三類)、「三種誤解」、L3 七大契約軸(時間 Batch−50%/Priority+150%、記憶 prompt cache read−90% 寫入 1.25×(5min)/2×(1hr)、能力 5–51× 價差、承諾/預測/格式/客製)、prompt cache break-even(5-min 讀 1 次即划算/1-hr 讀≥2 次)、cache invalidation(改 system prompt/tool schema 整組失效)、tokenizer drift(新 tokenizer 同文多 ~35% token→effective cost 漲)、self-hosting(Ollama/vLLM/LiteLLM 跨 L1–L3)等事實與數字,引據自 TAICA 跨校課・成大 莊坤達「生成式 AI 應用系統與工程」W8「Token Economy and API Cost Control」公開教材(github.com/ktchuang/TAICA_AIASE2026)。本卡僅引其框架與數字作佐證,未複製教材內文。「每個省錢機制都是一個 trade(天下沒有免費的 cache)、標價≠有效成本要獨立驗、6 層對應我 model-ladder SOP(本地為主/依複雜度換檔/便宜墊底)與誠實紀律(別被『省90%』字面騙、算 break-even)、self-hosting 成本決策與 IP 本機主權是同一張表」之論述組織,為作者(Emma)原創教學設計。本卡不揭露任何個人系統實作細節。萌蝦家族為作者自有品牌角色之比喻。The 6-layer/12-mechanism Cost Stack, the three myths, the L3 seven contract axes, cache break-even and invalidation, tokenizer drift, and self-hosting are cited from the public TAICA/NCKU AIASE W8 material (framework and figures only, no material text reproduced). The 'every saving is a trade / sticker ≠ effective / maps to the author's model-ladder SOP and IP-on-box governance' framing is the author's; no personal infrastructure is disclosed.
:::

---

**動手玩：點一個省錢機制，看它其實在拿什麼換**——

<figure class="lesson-hero" style="margin:10px 0">
<div id="tk180" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:16px;font-weight:700;text-align:center;margin-bottom:4px">▶ 動手玩：天下沒有免費的 cache——你在拿什麼換？</div>
<div style="font-size:11px;color:#8892b0;text-align:center;margin-bottom:10px">interactive: every saving mechanism and what it trades away</div>
<div id="tk180-chips" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:12px"></div>
<div id="tk180-panel" style="background:#1A2140;border-radius:10px;padding:14px;min-height:150px"></div>
</div>
<script>
(function(){
  var T=[
    {n:"Prompt Cache（省 90% 讀取）",col:"#F2C14E",give:"你給出：prefix 必須穩定不變",note:"讀取 −90% 很誘人,但:①寫入要 1.25×(5分)~2×(1小時),所以要算 break-even——Anthropic 5 分鐘 cache 讀 1 次就划算、1 小時 cache 要讀≥2 次才回本;②只讀 1 次卻開 1 小時 cache＝你多付寫入、更貴;③改動 system prompt 或 tool schema 會讓整組 cache 失效(tool 定義在 cache 最前端)。別被『省90%』字面騙。"},
    {n:"Batch（省 50%）",col:"#5BC0EB",give:"你給出：容忍最多 24 小時延遲",note:"Batch −50% 是拿『即時性』換的。離線跑的評測、批次清洗、非互動任務超適合;但使用者在等畫面的即時互動完全不能用。反向的 Priority tier 則是 +150% 花錢換更快——兩端都是時間×金錢的 trade。"},
    {n:"換便宜模型（省 5–51×）",col:"#34C759",give:"你給出：接受較低的模型能力",note:"同家族價差可達 5–51×,換檔省很大。但:①要先確認這任務真的吃得下較弱模型(呼應我 model-ladder:依複雜度換檔,不是一律用最貴);②小心標價陷阱——新 tokenizer 可能讓同樣文字多 35% token,每 token 單價沒漲但你實付漲了。標價≠有效成本,要自己量。"},
    {n:"LLM Routing / 模型配製（省 10–60×）",col:"#A78BFA",give:"你給出：系統化找組合的工程力",note:"把對的模型放對位置可省 10–60×(見卡175 AgentOpt:弱模型當 Planner 配強 Solver)。但 trade 是:①要花力氣做 eval 找組合、別信直覺(連 GPT 推薦在 HotpotQA 只有 34%);②Multi-agent 配不好反而 +15× 成本爆炸。省錢不是免費,是用『嚴謹 eval』換來的。"},
    {n:"Self-hosting（Ollama/vLLM）",col:"#FF8A80",give:"你給出：自付 L1–L3 算力與維運",note:"自架模型你得自己付推論算力、自己維運——不是免費。但它換到兩樣別處買不到的:①成本可預測(不隨 API 單價起伏);②關鍵的——IP 留本機,敏感/機密資料不出機器。對我這種『真題/機密只本機』的原則,這條的價值不只省錢,是資料主權。成本決策與治理是同一張表。"}
  ];
  var chips=document.getElementById("tk180-chips"), panel=document.getElementById("tk180-panel"); var cur=0;
  function render(){
    var t=T[cur];
    panel.innerHTML=
      '<div style="font-size:15px;font-weight:700;color:'+t.col+'">'+t.n+'</div>'+
      '<div style="margin:8px 0;font-size:13px;font-weight:700;color:#E8ECF7">'+t.give+'</div>'+
      '<div style="font-size:13px;line-height:1.65;color:#C8D0E8">'+t.note+'</div>';
  }
  T.forEach(function(t,i){
    var b=document.createElement("button"); b.type="button"; b.textContent=t.n;
    b.style.cssText="padding:7px 11px;border:2px solid #2A3357;border-radius:16px;background:#141A33;color:#F5F7FC;font-weight:700;cursor:pointer;font-size:11px;font-family:Helvetica,Arial,sans-serif";
    b.onclick=function(){ cur=i; Array.prototype.forEach.call(chips.children,function(x,j){ x.style.background=(j===i)?T[j].col:"#141A33"; x.style.color=(j===i)?"#0F1535":"#F5F7FC"; }); render(); };
    chips.appendChild(b);
  });
  chips.children[0].style.background=T[0].col; chips.children[0].style.color="#0F1535"; render();
})();
</script>
<figcaption>↑ 點不同機制：cache 換 prefix 穩定＋要算 break-even；batch 換延遲；換便宜模型換能力（＋小心 tokenizer 標價陷阱）；routing 換你的 eval 工程力；self-hosting 換自付算力，但 IP 留本機。沒有一個是免費的。<span class="en">Click a mechanism: cache trades prefix stability + needs break-even math; batch trades latency; cheaper model trades capability (+ watch the tokenizer sticker trap); routing trades your eval effort; self-hosting trades paying for compute, but keeps IP on-box. None is free.</span></figcaption>
</figure>

## 為什麼重要 · Why it matters

**第一：成本是分層的，你的主場在 L4——這決定你該往哪使力。** L1 訓練算力（$10M–$1B+）、L2 推論細節多半你看不見也動不了；真正能動的是 L4 應用層（壓生成量、管脈絡重用、選架構）和 L3 的契約選擇。<code>[[171-genai-app-engineering-four-mindsets]]</code> 把 token 經濟放進工程思維，正是因為它不是「叫模型講短」這種表面功夫，而是跨層的系統設計。搞錯層，你會在動不了的地方瞎忙。

**第二：天下沒有免費的 cache——每個省錢機制都是一個 trade，要誠實算帳。** 這是我一貫的誠實紀律：別被「省 90%」「省 50%」的字面騙。prompt cache 要算 break-even（讀不夠次數反而更貴）、會被改動 schema 整組失效；換便宜模型要防 tokenizer 標價陷阱（**標價≠有效成本**，同文多 35% token 時每 token 單價沒漲、你實付卻漲了）。這跟交付紀律同源：數字要獨立驗（<code>[[84-choose-model]]</code> 選模型也是——不是越貴越好，是對任務的匹配度）。

**第三：成本決策和我的 model-ladder SOP、IP 本機原則，是同一張表。** 我的模型階梯本來就是「本地為主、依複雜度換檔、便宜墊底」——這其實就是在 L3 能力軸＋L4 路由上做 trade：簡單任務用 Haiku/本地小模型，難題才升 Opus（<code>[[175-agentopt-model-routing]]</code>）。而 self-hosting 這條更關鍵：它不只是省錢選項，是**資料主權**選項——敏感／機密資料走本地，IP 不出機器。對我「真題／機密只本機」的紅線來說，成本與治理從來不是兩件事，是同一個決策。

::: en
**First: cost is layered, and your stage is L4 — this tells you where to push.** L1 training compute ($10M–$1B+) and most of L2 are invisible and immovable to you; what you can actually move is L4 (compress generation, reuse context, pick architecture) and L3's contract choices. Card 171 puts token economy in the engineering mindset precisely because it isn't the surface trick of "be brief" but cross-layer system design. Pick the wrong layer and you toil where nothing moves. **Second: no free cache — every saving is a trade, so do honest math.** My standing honesty discipline: don't be fooled by "−90%" or "−50%" at face value. Prompt cache needs break-even math (too few reads and it's more expensive) and gets invalidated by a schema change; a cheaper model risks the tokenizer sticker trap (**sticker ≠ effective cost** — at 35% more tokens for the same text, the per-token price is flat but you pay more). Same root as delivery discipline: verify the numbers independently (card 84: choosing a model is about task-fit, not "pricier is better"). **Third: cost decisions, my model-ladder SOP, and the IP-on-box principle are the same table.** My model ladder is "local-first, shift tier by complexity, cheap at the floor" — that *is* a trade on L3's capability axis + L4 routing: simple tasks on Haiku/a local small model, hard ones escalate to Opus (card 175). And self-hosting is the sharper point: not just a cost option but a *data-sovereignty* option — sensitive/confidential data stays local, IP never leaves the box. For my "exam/confidential data local-only" red line, cost and governance were never two things; they're one decision.
:::

## 練習題 · Practice

<figure class="lesson-hero" style="margin:10px 0">
<div id="qz180" style="background:#0F1535;border-radius:16px;padding:16px;color:#F5F7FC;font-family:Helvetica,Arial,sans-serif">
<div style="font-size:15px;font-weight:700;margin-bottom:6px">▶ 練習：「開 prompt cache 省 90%」什麼時候反而讓你更貴？</div>
<div id="qz180-q" style="font-size:13px;color:#C8D0E8;margin-bottom:10px;line-height:1.6"></div>
<div id="qz180-opts" style="display:flex;flex-direction:column;gap:6px"></div>
<div id="qz180-exp" style="font-size:13px;margin-top:10px;min-height:20px;line-height:1.6"></div>
</div>
<script>
(function(){
  var Q="情境：你聽說 prompt cache『讀取省 90%』,就把一個很長的 system prompt 開了 1 小時 cache。但你的場景是:每個使用者只來一次、問一個問題就走,而且你還會依使用者動態改 system prompt 裡的一段設定。結果帳單反而變高。最準確的診斷是？";
  var OPT=[
    "兩個坑都踩了:①cache 寫入要 1.25–2× 成本,你每次只讀 1 次卻付了寫入——沒過 break-even(1 小時 cache 要讀≥2 次才回本),等於淨虧;②你動態改 system prompt 會讓整組 cache 失效(tool/system 定義在 cache 最前端),根本沒命中。省錢機制是 trade,不算 break-even＋不保持 prefix 穩定就會反噬",
    "cache 永遠省錢，變貴一定是 provider 帳單算錯了",
    "只要把 cache 從 1 小時改成 5 分鐘就一定省，跟讀取次數和 prefix 穩定度無關",
    "改用最貴的 Opus 就會自動省 token，因為它比較聰明"
  ]; var ANS=0;
  var EXP="【正解】A。這題就是『天下沒有免費的 cache』的實戰。prompt cache 的 −90% 是『讀取』價,但『寫入』要 1.25×(5分)~2×(1小時);所以有個 break-even:Anthropic 5 分鐘 cache 讀 1 次就划算,1 小時 cache 要讀≥2 次才回本。你的使用者每人只來一次(只讀 1 次)卻開 1 小時 cache→付了貴寫入、沒讀夠次數攤提→淨虧。更慘的是你還動態改 system prompt——system/tool 定義在 cache hierarchy 最前端,一改整組 cache invalidate,等於寫了 cache 卻從沒命中。修法:①先算 break-even(讀取次數夠不夠攤提寫入),不夠就別開 cache 或縮短 TTL;②把會變動的部分移出被 cache 的 prefix,保持 prefix 穩定。B 把『省錢機制是 trade』當成『永遠省』,正是本卡要破的誤解。C 錯在以為縮 TTL 萬靈——重點是讀取次數與 prefix 穩定,不是 TTL 長短本身。D 完全相反:換最貴模型不會省 token,還可能因新 tokenizer 同文多 35% token 讓 effective cost 更高(標價≠有效成本)。口訣:每個『省 X%』都先問『我拿什麼換、break-even 在哪』。";
  var qEl=document.getElementById("qz180-q"), oEl=document.getElementById("qz180-opts"), eEl=document.getElementById("qz180-exp");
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
<figcaption>↑ 點一個選項即時對錯＋解析。口訣：每個「省 X%」都先問「我拿什麼換、break-even 在哪」；cache 要讀夠次數＋保持 prefix 穩定，否則省 90% 會變淨虧。<span class="en">Click for feedback; the maxim: for every "save X%", first ask "what am I trading, and where's the break-even"; a cache needs enough reads + a stable prefix, or "−90%" turns into a net loss.</span></figcaption>
</figure>

## 一句話帶走 · One line to take away

**省 token 不是「叫模型講短一點」或「開個 cache 就好」。成本住在 6 層（L0 訓練資料→L1/L2 算力→L3 API 定價→L4 應用→L5 產品），工程師 90% 的優化空間在 L4（壓生成／管脈絡／選架構）＋L3 的契約選擇，每層 trade 邏輯都不同。核心心法：天下沒有免費的 cache——每個省錢機制都在拿東西換（延遲／prefix 穩定／能力／eval 工程力），而且標價≠有效成本（tokenizer 換代同文可能多 35% token），要自己算 break-even、獨立驗。這跟我的 model-ladder SOP（本地為主、依複雜度換檔、便宜墊底）和誠實紀律同源；而 self-hosting 更把成本與 IP 主權綁成同一個決策——敏感資料走本地，省錢與治理從來是同一張表。**

::: en
**Cutting tokens isn't "tell the model to be brief" or "just turn on a cache." Cost lives in 6 layers (L0 training data → L1/L2 compute → L3 API pricing → L4 application → L5 product); 90% of an engineer's room is at L4 (compress generation / manage context / pick architecture) + L3's contract choices, and each layer's trade logic differs. The core idea: no free cache — every saving trades something away (latency / prefix stability / capability / eval effort), and sticker price ≠ effective cost (a tokenizer change can mean 35% more tokens for the same text), so compute break-even and verify independently. Same root as my model-ladder SOP (local-first, shift tier by complexity, cheap at the floor) and honesty discipline; and self-hosting binds cost and IP sovereignty into one decision — sensitive data stays local, so saving money and governance were always the same table.**
:::
