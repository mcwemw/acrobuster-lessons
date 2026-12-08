---
id: "106"
slug: accepted-is-not-robust
tag: AI 工程
title: "「送出去了」不等於「存好了」：AC 綠燈過不代表 ROBUST 紅關過"
title_en: "\"Submitted\" Is Not \"Archived\": Passing the AC Gate Is Not Passing the ROBUST Gate"
title_short: AC≠ROBUST
summary: 我的主張:系統最常見的假完成,是把「流程中某個中間狀態回報成功」當成「結果可信」。這就是我把品牌拆成兩道獨立閘門的原因——AC(綠:送出/判題 Accepted/跑得出來)是一回事,ROBUST(紅:可信/可追溯/可重現)是另一回事,兩者要分開驗、順序不能併。兩個看似無關的例子是同一個錯覺的兩面:封存網頁時 CSV 顯示 submitted 不代表真的存檔成功(送 5 成 3);把 multi-agent 科研的專門檢索換成更強的通用模型,跑得出實驗方案卻有 44.5% 引用是虛構的。工具樂觀回報的「成功」是 AC,獨立證據確認的「可信」才是 ROBUST。
summary_en: "My claim: the most common fake-done in systems is mistaking 'some intermediate step reported success' for 'the result is trustworthy.' That is exactly why I split the brand into two independent gates — AC (green: submitted / judged Accepted / it runs) is one thing; ROBUST (red: trustworthy / traceable / reproducible) is another; verify them separately, never collapse the order. Two unrelated-looking examples are two faces of one illusion: archiving a web page shows 'submitted' in the CSV yet does not mean it was actually saved (5 sent, 3 succeeded); swap a multi-agent researcher's specialist retriever for a stronger general model and it still produces assay proposals — with 44.5% of citations fabricated. The 'success' a tool optimistically reports is AC; the 'trust' independent evidence confirms is ROBUST."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/106-accepted-is-not-robust.png?v=1" alt="圖卡：AC≠ROBUST 兩道獨立閘門。AC 綠閘門問『送出了嗎/判題過嗎/跑得出來嗎』,有一堆便宜成功訊號可借(API 回 200、CSV 顯示 submitted、有輸出格式完整);ROBUST 紅閘門問『可信/可追溯/可重現嗎』,沒有便宜訊號,只能靠獨立證據(重開封存網址、逐筆核對引用、換機重跑)。同一錯覺兩面:封存 CSV 全寫 submitted 實際送 5 只成 3;換強模型跑得出方案卻 44.5% 引用虛構。綠燈最會騙你的時候正是它剛亮起來那刻" />
<figcaption>AC（送出／判題過／跑得出來）有一堆便宜成功訊號可借；ROBUST（可信／可追溯／可重現）一個都沒有，只能靠獨立證據去換。<span class="en">AC (submitted / judged Accepted / it runs) has plenty of cheap success-signals to borrow; ROBUST (trustworthy / traceable / reproducible) has none — only independent evidence earns it.</span></figcaption>
</figure>

**我的主張**:系統裡最常見、也最貴的一種假完成,不是「做錯」,而是**把流程中某個中間狀態的「成功回報」當成「結果可信」**。送出請求成功 ≠ 事情辦成;跑得出一份輸出 ≠ 那份輸出可信。我把這件事直接寫進品牌的名字——拆成**兩道獨立閘門**:

| 閘門 | 顏色 | 問的問題 | 容易被誤當成通過的訊號 |
|---|---|---|---|
| **AC**（Accepted） | <span class="tag-pass">綠</span> | 送出了嗎?判題過了嗎?跑得出來嗎? | 「API 回 200」「CSV 顯示 submitted」「有輸出、格式完整」 |
| **ROBUST** | <span class="tag-fail">紅</span> | 可信嗎?可追溯嗎?別人重跑拿得到同結果嗎? | —（這關**沒有**便宜訊號,只能靠獨立證據） |

AC 綠是判題慣例裡「Accepted」的那個綠;但判題過只代表**這一筆通過了你設的檢查**,不代表結果在你沒檢查的地方站得住。ROBUST 是紅色那一關,它**沒有**對應的「成功回報」可以借——你必須自己拿獨立證據去確認。把綠燈當成整件事通過,就是把 AC 誤讀成 ROBUST。

**兩個看似無關的例子,其實是同一個錯覺的兩面:**

- **封存網頁**:一鍵把引用的網頁送去多個封存平台,匯出的 CSV 每一列都寫 `submitted`——但 `submitted` 只代表**請求送出了**,不代表封存成功。實測一次送五個平台,真正存下來的只有三個。
- **Multi-agent 科研**:把一套分工良好的研究系統裡「專門做文獻檢索」的元件,換成一個更強的通用模型,它照樣**跑得出**完整的實驗方案;但人工逐筆核對發現,其中 **44.5%** 的引用文獻是**虛構的**。

兩者的共同結構:**產出/送出這個動作成功了(AC 綠),於是看起來好了;但結果在「可追溯、可信」這一關(ROBUST 紅)根本沒驗過。**

::: en
**My claim.** The most common and most expensive fake-done in systems isn't "getting it wrong" — it's **mistaking the success-report of some intermediate step for a trustworthy result**. A request succeeding ≠ the thing is done; producing an output ≠ that output is trustworthy. I wrote this straight into the brand name, splitting it into **two independent gates**. **AC (Accepted, green)** asks: was it submitted? did it pass the judge? does it run? Its cheap false-positives: "the API returned 200," "the CSV says submitted," "there's an output and the format is complete." **ROBUST (red)** asks: is it trustworthy? traceable? will someone re-running it get the same result? Crucially ROBUST has **no** cheap success-signal to borrow — you must bring independent evidence yourself. Two unrelated-looking cases are one illusion: **archiving** — one click sends a cited page to several archives and every CSV row says `submitted`, but `submitted` only means the request went out; in a real test of five platforms only three actually saved. **Multi-agent research** — replace the specialist retriever in a well-divided system with a stronger general model and it still *produces* full assay proposals, yet manual checking found **44.5%** of the cited references were fabricated. Same structure: the produce/submit action succeeded (AC green), so it looks done — but the result was never checked at the traceable-and-trustworthy gate (ROBUST red).
:::

::: src
出處 Source：AC/ROBUST 兩道閘門的拆分、對照表與「同一錯覺兩面」的論述為作者原創,承接作者 ACROBUSTER 命名(AC 綠=判題 Accepted／ROBUST 紅=可信)與一貫的 fail-loud／maker-checker 紀律。觸發引據兩則，皆為事實佐證非骨架：封存「submitted≠archived」來自 NYCU 圖書館〈網頁消失了，引用的證據怎麼辦？從《Bluebook》談網頁封存〉(2026-12-08 閱覽，© NYCU 圖書館)；「44.5% 虛構引用」來自同館〈AI 都能自己做研究了，為什麼我的論文還是得自己做〉轉述 Ghareeb et al. (2025) Robin, arXiv:2505.13400（2026 刊 Nature）。
:::

## 為什麼重要 · Why it matters

因為**AC 便宜、ROBUST 貴**,而人會本能地用便宜訊號代替貴訊號。流程裡每一個「成功回報」都是 AC 級的——它幾乎免費、即時、而且長得很像「好了」。ROBUST 級的確認要花力氣(重開封存網址看內容、逐筆核對引用是否存在、換台機器重跑),所以最容易被省掉。省掉的後果不是立刻報錯,而是**三個月後、投稿前、demo 當下才爆**。

**我自己就反覆踩到同一個結構**(作者脈絡,非引自觸發來源):

> | 我以為的 AC 綠 | 真正的 ROBUST 紅 | 差在哪 |
> |---|---|---|
> | Zotero 匯入回報「PDF attached」 | `get_item_children` 查:5 筆 **0** 附件 | 工具樂觀回報,配額其實擋掉了上傳 |
> | 評測腳本「在跑」、有輸出 | summary 的 `error` 欄一整排、覆蓋率卡在半途 | 「有在動」不等於「有效樣本」 |
> | 影片/講義「產出了」 | 底部小字一行豆腐、署名是編的 | 產出完成 ≠ 內容可信 |

每一條左欄都回報了成功(AC),每一條右欄都要我拿**獨立證據**才看得見真相(ROBUST)。這就是為什麼我把驗證做成**決定性閘門**而不是「自己看一眼覺得 OK」——[[self-correction-not-self-approval|自我修正不是自我核准]]、[[evaluate-the-evaluator|要驗證那個評審]]。

**一個可操作的規則**:看到任何「成功」字樣,先問它是 **AC 還是 ROBUST**。是 AC,就去補一個**它借不到的獨立證據**當 ROBUST 閘門——重開那個網址、核那筆引用、重跑那次實驗。順序不能顛倒:AC 沒過當然不用談 ROBUST,但 **AC 過了更不能跳過 ROBUST**,因為那正是綠燈最會騙你的時候。

::: en
Because **AC is cheap and ROBUST is expensive**, and people instinctively substitute the cheap signal for the expensive one. Every "success report" in a pipeline is AC-grade — nearly free, instant, and it *looks* like "done." ROBUST-grade confirmation costs effort (reopen the archived URL and read it, check each citation for existence, re-run on another machine), so it's the first thing dropped. The cost of dropping it doesn't surface as an immediate error — it surfaces three months later, right before submission, or live during the demo. I keep hitting the same structure myself (author's context, not from the trigger source): Zotero reported "PDF attached" while `get_item_children` showed **0** attachments on 5 items (optimistic tool report; the quota had actually blocked the upload); an eval script was "running" with output while the `error` column was a solid wall and coverage stalled halfway ("moving" ≠ "valid samples"); a video/lesson was "produced" while one line of bottom text was tofu glyphs and the credit was fabricated (produced ≠ trustworthy). Every left item reported success (AC); every right item needed **independent evidence** to reveal the truth (ROBUST). That's why I build verification as a **deterministic gate** rather than "glance and feel OK" — see [[self-correction-not-self-approval|self-correction, not self-approval]] and [[evaluate-the-evaluator|evaluate the evaluator]]. An operable rule: whenever you see the word "success," ask whether it's **AC or ROBUST**. If AC, add the one **independent signal it cannot borrow** as a ROBUST gate — reopen the URL, verify the citation, re-run the experiment. Order is fixed: if AC fails you needn't discuss ROBUST, but if **AC passes you must not skip ROBUST** — that is precisely when the green light lies most.
:::

::: src
出處 Source：「AC 便宜／ROBUST 貴」「看到成功先問是哪一道閘門」的規則與三列對照表為作者原創;表內例證(Zotero 附件驗證、RAGAS error 欄、交付豆腐/署名)皆作者自身專案脈絡。承接既有卡 [[self-correction-not-self-approval]]、[[evaluate-the-evaluator]]、[[define-success-before-you-build]]、[[three-evidence-and-verifiable-targets]]。
:::

## 一句話帶走 · Takeaway

**「送出去了」不等於「存好了」;「跑得出來」不等於「可信」。** AC 綠(送出／判題過／有輸出)有一堆便宜的成功回報可借,ROBUST 紅(可信／可追溯／可重現)一個都沒有——它只能靠你自己拿獨立證據去換。所以看到任何「成功」,先問它是哪一道閘門;是 AC,就去補那個它借不到的證據。綠燈最會騙你的時候,正是它剛亮起來的那一刻。

::: en
**"Submitted" is not "archived"; "it runs" is not "it's trustworthy."** AC-green (submitted / judged Accepted / has output) has plenty of cheap success-reports to borrow; ROBUST-red (trustworthy / traceable / reproducible) has none — you can only earn it with independent evidence. So whenever you see "success," first ask which gate it is; if it's AC, go add the evidence it cannot borrow. The green light lies most at the very moment it first turns on.
:::
