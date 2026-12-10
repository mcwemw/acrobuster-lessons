---
id: "114"
slug: competitive-programming-7-pillars
tag: 演算法/競賽
title: "競賽解題 7 支柱：從 7 道題升級到 7 類演算法——整數幾何 · 數論 · 字串 · 堆疊 · 網格 bitmask · 大數 · 記憶化 DP(每柱附經典範例走查)"
title_en: "7 Pillars of Competitive Problem-Solving: From 7 Problems to 7 Algorithm Families — Integer Geometry, Number Theory, Strings, Stacks, Grid Bitmask, Big Integers, Memoized DP (with worked classic examples)"
title_short: 競賽解題 7 支柱
summary: 以一組入門競賽 7 題為引,把每題背後的「一類演算法」講到懂。七支柱:①整數幾何(點在圓內→比平方不比根號,經典=最近點對);②數論(gcd/歐幾里得→切最大正方形,經典=鋪磚·擴展歐幾里得);③字串(逐行反轉→兩層解析·反兩次復位,經典=Reverse Words);④堆疊(後序求值,經典=Shunting-yard 中序轉後序全管線);⑤網格 bitmask(數獨合法性→集合壓成整數,經典=N 皇后);⑥大數(進位轉換→數字陣列+逐位進位,經典=大數乘法);⑦記憶化 DP(雙參數遞迴→重疊子問題,經典=費氏數列·編輯距離,附 Ackermann 差異澄清)。每柱都用具體數字走一遍經典範例,並收束成 8 條可遷移的策略思考技巧。目標:從「會這題」升級到「會這一類」。
summary_en: "Using an entry-level contest set of 7 problems as the hook, this card explains the *family* of algorithms behind each problem until it clicks. Seven pillars: (1) integer geometry (point-in-circle → compare squared distance, never sqrt; classic = closest pair); (2) number theory (gcd/Euclid → cut the largest square; classic = tiling, extended Euclid); (3) strings (per-line reversal → two-level parsing, reverse-twice-to-restore; classic = Reverse Words); (4) stacks (postfix evaluation; classic = the Shunting-yard infix→postfix pipeline); (5) grid bitmask (Sudoku validity → a set packed into an int; classic = N-Queens); (6) big integers (base conversion → digit array + carry; classic = multiply strings); (7) memoized DP (two-parameter recursion → overlapping subproblems; classic = Fibonacci / edit distance, with an Ackermann caveat). Each pillar walks a concrete classic example, closing with 8 transferable strategy techniques. Goal: upgrade from solving *this* problem to mastering *this class*."
links: []
---
## 是什麼 · What it is

<figure class="lesson-hero">
<img src="../assets/114-competitive-programming-7-pillars.png?v=1" alt="ACROBUSTER 競賽解題 7 支柱圖卡:①幾何 P1 點在圓內比平方不比根號(經典最近點對)②數論 P2 gcd 歐幾里得切最大正方形(鋪磚)③字串 P3 兩層解析反兩次復位(Reverse Words)④堆疊 P4 後序求值 Shunting-yard⑤網格 P5 bitmask 當集合(數獨·N 皇后)⑥大數 P6 數字陣列加進位(大數乘法)⑦DP P7 重疊子問題記憶化(費氏·編輯距離)。" />
<figcaption>一組入門競賽 7 題,剛好掃過競賽基本功的 7 根支柱;每柱配一個招牌經典範例走一遍,從「會這題」升級到「會這一類」。<span class="en">An entry-level 7-problem set sweeps the 7 pillars of competitive basics; each pillar walks one canonical classic example, upgrading you from "solved this one" to "mastered this class."</span></figcaption>
</figure>

**核心論點**:競賽題幾乎都是「經典演算法 + 一層情境包裝」。把包裝剝掉、認出底層那一類,再接到它的**正典題**(LeetCode / CLRS),就能一題變一類。下面七柱,每柱 = 一道入門題型 → 它的核心紀律 → 常見陷阱 → 複雜度 → **一個經典範例用具體數字走一遍**。

---

## 動手玩 · Live Interactive

七柱各配一個可操作的小 demo:圈裡點點看平方比較、拉 gcd 看切正方形、單步跑後序堆疊、檢查 bitmask 重複、看大數逐位進位、拉 n 比記憶化省幾倍呼叫。原創、單檔、免安裝。

<figure class="lesson-hero">
<iframe src="../cp-viz/7-pillars/" title="競賽解題 7 支柱互動視覺化" style="width:100%;height:640px;border:2px solid #182046;border-radius:14px;background:#0A0A0F" loading="lazy"></iframe>
<figcaption>七柱互動視覺化:點分頁切換,每柱一個可操作 demo。<span class="en">Seven-pillar interactive visualization: switch tabs, each pillar is a hands-on demo.</span></figcaption>
</figure>

---

## 柱一 · 整數幾何:比平方,不比根號

**題型**:給座標,判斷點是否落在以原點為心、半徑 r 的圓內(含圓周)。

**核心紀律**:比較距離時用 `x²+y² ≤ r²`,**絕不開根號**。開根號會引入浮點誤差、又更慢;整數座標下平方比較是精確且快的。

**AC 解**:
```cpp
#include <cstdio>
int main(){ long long x,y;
    while(scanf("%lld %lld",&x,&y)==2)
        puts(x*x+y*y<=10000LL ? "inside":"outside");   // r=100 → r²=10000
}
```
**陷阱**:① `x≤1e9 → x²≤1e18`、和 `≤2e18`,爆 `int`(2.1e9),但在 `long long`(9.2e18)內 → **必用 64-bit**。② 直徑 200 → 半徑 100 → `r²=10000`(別把直徑當半徑)。③「圓周上算」用 `≤`。
**複雜度**:每點 O(1)。

### 經典範例走查:最近點對(Closest Pair,CLRS §33.4)
**題**:平面 n 點,找最近的一對。**它與本柱共用同一紀律:全程比 `d²=dx²+dy²`,不開根。**
- **暴力 O(n²)**:兩兩比 `d²` 取最小。
- **分治 O(n log n)**:按 x 排序→中線切兩半→遞迴求各半最近距 `d`→只檢查中線 ±d 窄帶內的點,且窄帶內**每點只需比後面 7 個**(幾何可證 d×2d 區域塞不下 >8 點)。
- **走一遍**:點 `(0,0),(3,4),(1,1)` → `d²`:(0,0)-(1,1)=**2**、(0,0)-(3,4)=25、(1,1)-(3,4)=13 → 最近 `(0,0)-(1,1)`,**從頭到尾沒碰 sqrt**。

> **帶走**:整數幾何一律「比平方 / 用叉積」避免浮點——從點在圓內,一路通到最近點對、凸包、碰撞偵測。

---

## 柱二 · 數論:gcd 就是「反覆切掉最大正方形」

**題型**:用邊長為正整數的正方形磚,不裁切、不重疊、不留縫鋪滿 a×b 的地,求最大磚邊長。

**核心構想**:**問題化約**。能同時整除 a 與 b 的最大正整數 = `gcd(a,b)`。

**AC 解**:
```cpp
#include <cstdio>
long long gcd(long long a,long long b){ while(b){ long long t=a%b; a=b; b=t; } return a; }
int main(){ long long a,b; scanf("%lld %lld",&a,&b); printf("%lld\n",gcd(a,b)); }
```
**複雜度**:歐幾里得 `O(log min(a,b))`。

### 經典範例走查:歐幾里得的「切正方形」幾何意義
`gcd(48,18)` 兩種看法並列——**它們是同一件事**:
- **輾轉相除**:48 = 2×**18** + 12 → 18 = 1×**12** + 6 → 12 = 2×**6** + 0 → gcd = **6**。
- **幾何(鋪磚本尊)**:48×18 的地,不斷切掉最大正方形:切 2 個 18×18 → 剩 12×18;切 1 個 12×12 → 剩 12×6;切 2 個 6×6 → 剩 0。能整齊鋪滿全塊的最大正方形邊長 = **6**。

**延伸經典——擴展歐幾里得**:不只求 gcd,還求 `48x+18y=6` 的整數解 → 回代得 `x=-1, y=3`(48×(-1)+18×3 = 6)。這是**模逆元、解線性同餘**的基礎。

> **帶走**:gcd 不是公式背誦,是「反覆用小量去量大量」;鋪磚、化簡分數、模逆元全同源。

---

## 柱三 · 字串:兩層解析 + 反兩次復位

**題型**:每行是一串整數,把每行的數字順序反轉後各自輸出(不同行不可合併;可能有多重空白、行首尾空白)。

**核心構想**:**兩層解析**——行是語意邊界(`getline` 讀行),行內用 `stringstream >>` 切 token(自動吃多重空白、忽略行首尾)。**數字保持字串、不轉 int**,純反序,避開大數與格式。

**AC 解**:
```cpp
#include <iostream>
#include <sstream>
#include <vector>
#include <string>
using namespace std;
int main(){ string line;
    while(getline(cin,line)){
        vector<string> t; stringstream ss(line); string w;
        while(ss>>w) t.push_back(w);
        if(t.empty()) continue;
        for(int i=(int)t.size()-1;i>=0;i--){ if(i<(int)t.size()-1) cout<<' '; cout<<t[i]; }
        cout<<'\n';
    }
}
```
**複雜度**:O(總字元數)。

### 經典範例走查:Reverse Words in a String(LeetCode 151)
**題**:`"  the sky  is blue  "` → `"blue is sky the"`(反轉單字序、去多餘空白)。
- **tokenize 法**(同本柱):切出 `[the, sky, is, blue]` → 反序輸出。
- **原地 O(1) 空間經典技巧**:① 先反轉**整個字串**;② 再把**每個單字各自反轉**回來。兩次反轉復位,不用額外陣列。
- **走一遍(技巧2)**:`"ab cd"` → 整串反轉 `"dc ba"` → 各單字反轉 → `"cd ab"`。✓

> **帶走**:反轉三兄弟——整串反轉、單字序反轉、鏈結反轉;「反兩次復位」也是陣列旋轉 `rotate` 的省空間招。

---

## 柱四 · 堆疊:後序求值

**題型**:求一個後序運算式(postfix,運算子寫在兩運算元之後)的值,運算子含 `+ - * / %`。

**核心構想**:後序的美——**不需括號、不需優先序**,一次線性掃描。運算元 push;運算子 pop 兩個 → 算 → push。

**AC 解**:
```cpp
#include <cstdio>
#include <iostream>
#include <string>
#include <vector>
using namespace std;
int main(){ string t; vector<long long> st;
    while(cin>>t){
        if(t.size()==1 && string("+-*/%").find(t[0])!=string::npos){
            long long b=st.back(); st.pop_back();      // b 是右運算元(先彈)
            long long a=st.back(); st.pop_back();      // a 是左運算元(後彈)
            long long r=0;
            switch(t[0]){ case '+':r=a+b;break; case '-':r=a-b;break; case '*':r=a*b;break;
                          case '/':r=a/b;break; case '%':r=a%b;break; }
            st.push_back(r);
        } else st.push_back(stoll(t));
    }
    printf("%lld\n", st.back());
}
```
**陷阱**:① **運算元順序**:`a op b`,b 先彈——`-`/`/`/`%` 順序錯就 WA。② C++ 的 `/ %` 本就「向 0 取整、`a%b=a-(a/b)*b`」,符合多數題目要求。③ 中間值大 → `long long`。
**複雜度**:O(token 數)。

### 經典範例走查:Shunting-yard(中序→後序)+ 求值全管線
**題**:把人類寫的 `3 + 5 * 2 - 8 / 4` 算出來。
- **步驟1 Shunting-yard(Dijkstra)**:用運算子堆疊依優先序(`* /` > `+ -`)把中序轉後序:`3 + 5 * 2 - 8 / 4` → `3 5 2 * + 8 4 / -`。
- **步驟2 後序求值(本柱那段)**:遇 `*`:5×2=10 → `[3,10]`;遇 `+`:3+10=13;遇 `/`:8÷4=2;遇 `-`:13−2=**11**。

> **帶走**:後序好算,是因為 Shunting-yard 已把**優先序與括號**消化掉;stack 撐起「括號匹配 → 運算式求值 → 單調堆疊」整條脈絡(LeetCode 20 → 150 → 84)。

---

## 柱五 · 網格 bitmask:把集合壓成一個整數

**題型**:9×9 數字看板(0=空),依數獨規則檢查每列/行/宮是否有重複填入的數字。

**核心構想**:用一個 `int` 的 9 個 bit 當「已見數字集合」:`seen & (1<<v)` 查存在、`seen |= 1<<v` 加入,O(1)。宮索引 `(r/3)*3+(c/3)` 把 3×3 區塊壓成 0–8。

**AC 解(節錄,列/行/宮各掃一次,找最早重複)**:
```cpp
for(int r=0;r<9;r++){ int s=0;
    for(int c=0;c<9;c++){ int v=g[r][c];
        if(v){ if(s&(1<<v)){ out.push_back("row"+to_string(r+1)+" #"+to_string(v)); break; } s|=1<<v; } } }
// column、block 同法;block 的 (br,bc)=((bk/3)*3,(bk%3)*3)
```
**陷阱(此題難在輸出規格,不在演算法)**:① 輸出序 row→column→block,各 1–9。② 每單位只輸出**掃描時最早第二次出現**的數(非最小值)。③ 格式精確:`row1 #1`(名+號無空白、號與 `#` 間一空白)。④ 0 跳過、不求解。
**複雜度**:O(81) 常數。

### 經典範例走查:N 皇后的 bitmask 解法
**題**:n×n 棋盤放 n 個皇后互不攻擊。
- **核心**:逐列放,用**三個遮罩**記被攻擊的行:`col`(同行)、`diag`(↘)、`anti`(↙)。某列可放位置 = `~(col|diag|anti)`;往下一列時 `diag<<1`、`anti>>1`(對角線平移一格)。
- **走一遍(4 皇后)**:第0列放第1格 → 下移:col 記第1行、diag/anti 各平移 → 第1列只剩第3格可放 → …回溯試出 2 組解。**用位元運算 O(1) 查「這格能不能放」**,比開陣列快數倍。

> **帶走**:`bitmask` = 把一個集合塞進一個整數;`&` 查、`|` 加、`<<`/`>>` 平移。從數獨驗證,到 N 皇后,到**狀態壓縮 DP / TSP**(bitmask 記「走過哪些城市」)全靠它。

---

## 柱六 · 大數:數字陣列 + 逐位進位

**題型**:把 B1 進位的字串 X 轉成 B2 進位;**X 的值可能超過 64-bit**,且須驗證進位制範圍與字元合法性。

**核心構想**:結果存成「B2 進位的 little-endian 數字向量」,逐位做 `num = num×B1 + digit`。**不經過任何原生整數型別**——大數本質就是「一串某基底的數字 + 進位」。

**AC 解(核心轉換,驗證略)**:
```cpp
vector<int> n(1,0);
for(char c:X){ long long cy=dv(c);                       // dv: '0'-'9'/'A'-'F' → 0..15
    for(size_t i=0;i<n.size();i++){ long long t=(long long)n[i]*B1+cy; n[i]=t%B2; cy=t/B2; }
    while(cy){ n.push_back(cy%B2); cy/=B2; } }
while(n.size()>1&&n.back()==0) n.pop_back();              // 去前導零
// 反序輸出,10..15 印 A..F;全零印 "0"
```
**陷阱**:① **大數**:不能 `stoll` 存(溢位)。② **三關驗證**:base∈[2,16]、字元是 `0-9/A-F` 大寫、字元值 `<B1`;小寫/負號/小數點/值≥base 全 → `Input Error`。③ 前導零輸入可帶、輸出要去;**值為 0 輸出單一 `0`**。
**複雜度**:≈O(L²),L≤256。

### 經典範例走查:大數乘法(Multiply Strings,LeetCode 43)
**題**:`"123" × "456"`,長到任何原生整數都裝不下。
- **小學直式法**:`num[i+j]` 累加 `a[i]×b[j]`,最後統一處理進位。
- **走一遍**:123×6=738、123×50=6150、123×400=49200 → 相加 = **56088**。程式裡 = 一個長度 `len(a)+len(b)` 的陣列逐位乘加,再掃一遍把 ≥base 的往上進位。

> **帶走**:原生型別裝不下時,就**自己當一串數字來算**;大數加法(LC415)、大數冪、進位轉換,全是「數字陣列 + carry」這個框架的變奏。

---

## 柱七 · 記憶化 DP:重疊子問題就建表

**題型**:給一個雙參數遞迴 `A(m,n)`(直接展開會重複計算大量相同子問題而逾時),在時限內求值。

**核心構想**:參數空間有界(本題 `(m,n)∈[0,249]²` = 62500 個狀態),每個狀態**只算一次、存表、再要就讀** → 從指數爆炸降到 O(狀態數)。

**AC 解(骨架)**:
```cpp
long long memo[250][250]; bool have[250][250];
long long A(int m,int n){
    if(m==0||n==0) return (long long)m+n;
    if(have[m][n]) return memo[m][n];                    // 讀表
    long long p=A(m/2,n/2), q=A(m/4,n/2);
    int a1=min<long long>(p,n-1), a2=min<long long>(m-1,q);
    have[m][n]=true; return memo[m][n]=A(m-1,a1)+A(a2,n/2);   // 存表
}
```
**陷阱**:① 不 memo → 每呼叫展成多個子呼叫,指數爆炸 TLE。② **值不會爆**:實測此題最大 `A(249,249)=470138061 < 5e8`(`min()` 一直把參數壓小),`long long` 綽綽。③ `min()` 保證索引落在 [0,249]。
**複雜度**:O(狀態數 × O(1)) = O(m·n)。

### 經典範例走查:費氏數列的記憶化(＋ Ackermann 差異澄清)
**題**:`fib(n)=fib(n-1)+fib(n-2)`——「重疊子問題 → 記憶化」最乾淨的原型。
- **為什麼要 memo**:純遞迴算 `fib(5)` 會重複算 `fib(3)` 兩次、`fib(2)` 三次… 呼叫數 ≈ **O(φⁿ) 指數爆炸**;加表「算過就存」→ 每個 `fib(k)` 只算一次 → **O(n)**。這跟本柱「62500 狀態各算一次」同理。
- **⚠️ 澄清**:本柱的 `A(m,n)` 外型像 **Ackermann 函數**(雙參數遞迴),但 Ackermann 的經典教訓是「深到爆炸、**沒有**重疊子問題,memo 幫不上」;真正該類比的是**費氏 / 編輯距離這類「有重疊子問題」的**——因為 `A(m/2,n/2)`、`A(m/4,n/2)` 會大量重複、狀態又有界,memo 才有效。別被外型騙去類比 Ackermann。

> **帶走**:見「重疊子問題 + 會 TLE」→ 開記憶表;先數**狀態數**確認可行(有界才 memo 得動)。延伸:編輯距離(LC72)、硬幣找零(322)、LCS——都是「填一張表、每格算一次」的 DP 正典(CLRS Ch15)。

---

## 選語言 · C / C++ / Python:同樣能 AC,語法結構差在哪

**前提講死**:這裡比的是「**三者都拿得到 AC**」時,同一個演算法在三種語言的**語法結構差異**——不是比誰快(緊迴圈 / 深遞迴下 Python 可能 TLE,那就不在這前提,見柱四/柱七量級)。只要都能 AC,換語言不是換關鍵字,是換五個軸的重心:**型別、容器、I/O、區塊、整數語意**。

| 語法結構軸 | C | C++ | Python |
|---|---|---|---|
| **型別系統** | 靜態顯式,手動選 `int / long long`;**溢位自己防**(柱一/柱六量級陷阱) | 同 C,多了 `template` 泛型、`auto` 推導 | 動態;`int` **任意精度**,不會溢位 |
| **容器 / 結構** | 裸陣列 + 指標,堆疊 / map 得自刻 | STL 現成:`vector / stack / map / set / priority_queue`(柱三~五全靠它) | 內建 `list / dict / set / tuple` + 切片,語法糖最多 |
| **I/O 慣用** | `scanf / printf` 格式字串 | `cin / cout` + `stringstream` 切 token(柱三兩層解析) | `input() / sys.stdin` + `.split()`,一行吃多重空白 |
| **區塊劃分** | 大括號 `{}` + 分號,型別前置宣告;**編譯** | 同 C 語法,編譯 | **縮排**定義區塊、無分號、變數免宣告;**直譯** |
| **整數除法 / 取餘** | 向 **0** 截斷(`-7/2 = -3`、`-7%2 = -1`) | 同 C,向 0 截斷 | `//` 向 **−∞** 取整(`-7//2 = -4`)、`%` 與除數同號——**負數時與 C/C++ 不一致,要 AC 得自己對齊** |

### 同一題,三份 AC 並排:柱四後序求值
同一個「push 運算元、遇運算子 pop 兩個算完再 push」的演算法,看三種語法骨架:

```c
/* C:裸陣列當堆疊,scanf 讀 token,型別全手宣告 */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
int main(){ char t[64]; long long st[1000]; int top=0;
    while(scanf("%63s",t)==1){
        if(t[1]==0 && strchr("+-*/%",t[0])){
            long long b=st[--top], a=st[--top], r=0;
            switch(t[0]){case '+':r=a+b;break; case '-':r=a-b;break; case '*':r=a*b;break;
                         case '/':r=a/b;break; case '%':r=a%b;break;}   /* 向 0 截斷 */
            st[top++]=r;
        } else st[top++]=atoll(t);
    }
    printf("%lld\n", st[top-1]);
}
```
```cpp
// C++:STL vector 當堆疊,cin>>t 自動切 token,stoll 轉型
#include <iostream>
#include <vector>
#include <string>
using namespace std;
int main(){ string t; vector<long long> st;
    while(cin>>t){
        if(t.size()==1 && string("+-*/%").find(t[0])!=string::npos){
            long long b=st.back(); st.pop_back();
            long long a=st.back(); st.pop_back();
            long long r=0;
            switch(t[0]){case '+':r=a+b;break; case '-':r=a-b;break; case '*':r=a*b;break;
                         case '/':r=a/b;break; case '%':r=a%b;break;}   // 同向 0 截斷
            st.push_back(r);
        } else st.push_back(stoll(t));
    }
    printf("%lld\n", st.back());
}
```
```python
# Python:list 當堆疊、縮排分區塊、int 任意精度;但除法要手動對齊成「向 0 截斷」才與 C/C++ 同 AC
import sys
st = []
for t in sys.stdin.read().split():          # .split() 一次吃掉所有空白
    if len(t) == 1 and t in "+-*/%":
        b = st.pop(); a = st.pop()
        q = abs(a) // abs(b)                  # ← 關鍵:向 0 截斷才與 C/C++ 同
        if (a < 0) != (b < 0): q = -q         #    別直接 a//b(它向 −∞);int(a/b) 大值會 float 失準
        st.append({'+':a+b, '-':a-b, '*':a*b, '/':q, '%':a-q*b}[t])
    else:
        st.append(int(t))
print(st[-1])
```

**三份都 AC,差異全在語法結構**:① 堆疊——C 手開陣列+自記 `top`、C++ 現成 `vector.push_back/pop_back`、Python 現成 `list.append/pop`;② 型別——C/C++ 每個變數前置宣告 `long long`,Python 完全不宣告但要小心除法;③ 區塊——C/C++ 靠 `{}`+`;`,Python 靠縮排;④ **最陰的坑**:`-7/2` 在 C/C++ 是 `-3`(向 0)、Python `-7//2` 是 `-4`(向 −∞)→ 負數測資會讓「直接用 `//`」的 Python 版 WA;要對齊得 **`abs` 整除再補號**(別用 `int(a/b)`,大到超過 2⁵³ 會 float 失準)。這是「同樣能 AC」前提下最常被忽略的語意差。

**另一面——Python 一行吃掉整柱**:同樣能 AC,有些柱 Python 一行搞定(任意精度免寫大數、切片免寫反轉迴圈):

```python
print(int("123") * int("456"))      # 柱六大數:int 任意精度,免「數字陣列+進位」
print(*input().split()[::-1])       # 柱三反轉單字:split 吃空白、[::-1] 切片反序
```

容器 + 切片 + 任意精度,是 Python 把某些柱縮到一行的結構性原因。

> **帶走**:同樣能 AC 時,C / C++ / Python 差在五軸——**型別宣告、容器現成度、I/O 慣用、區塊劃分、整數除法語意**。Python 用任意精度+切片換簡潔(柱三/柱六一行);C/C++ 用顯式型別+編譯換控制與速度。**最容易 WA 的不是演算法,是 `//` 向 −∞ vs `/` 向 0 這種跨語言語意差——移植解法先對齊整數除法。**<span class="en">When all three can AC, C / C++ / Python differ on five axes — type declaration, built-in containers, I/O idiom, block delimitation, and integer-division semantics. Python trades brevity via arbitrary precision and slicing; C/C++ trade explicit types and compilation for control and speed. The sharpest trap porting a solution isn't the algorithm — it's `//` (floor, toward −∞) vs `/` (truncate, toward 0): align integer division first.</span>

📦 **完整可查驗備存**:七柱每柱都附 C / C++ / Python 三語言完整 AC 程式 + 測資,一支 `verify_all.sh` 查「三語言輸出彼此相同、且等於預期」(14 測例全過)。→ <a href="https://github.com/mcwemw/acrobuster-lessons/tree/main/code/cp-7pillars-ac" target="_blank" rel="noopener">`code/cp-7pillars-ac/`</a><span class="en">Full verifiable archive: every pillar ships complete AC programs in C / C++ / Python plus test data; one `verify_all.sh` checks that all three languages agree and match the expected output (14/14 cases pass).</span>

---

## 為什麼重要 · 策略思考技巧(8 條)

把七柱收束成可遷移的方法論:

1. **先估量級、再定型別**(柱一/四/七)——動手前心算 max 值,選 `int / long long / 大數`。**省掉最多 WA 的一步**。
2. **問題化約**(柱二 gcd、柱四 postfix)——看穿情境、認出經典結構,是競賽的真本事。
3. **整數問題不碰浮點**(柱一)——用平方比較 / 叉積,永不引入 `sqrt / double` 誤差。
4. **狀態數有界 → 記憶化**(柱七)——見「重複子問題 / 會 TLE」就想 DP,先數狀態空間確認可行。
5. **I/O 規格 = 隱藏難度**(柱三/五/六)——演算法常只有 10 行,但 token 邊界、輸出格式、驗證規則才是失分點;讀題把「輸出說明」當演算法的一部分。
6. **防禦性輸入**(柱六)——不信任輸入,先驗合法性再計算。
7. **用對資料結構換 O(1)**(柱五 bitmask、柱四 stack)——集合→bitmask、LIFO→stack。
8. **能不轉型就不轉**(柱三保持字串)——縮小出錯面。

## 一句話帶走 · Takeaway

競賽題 = 經典演算法 + 一層情境包裝。七柱——**整數幾何(比平方)、數論(歐幾里得)、字串(兩層解析)、堆疊(後序/單調)、網格 bitmask(集合壓整數)、大數(數字陣列+進位)、記憶化 DP(重疊子問題)**——每柱都有它的正典題(最近點對 / 擴展歐幾里得 / Reverse Words / Shunting-yard / N 皇后 / 大數乘法 / 費氏·編輯距離)。把每道題當入口、往上接 LeetCode/CLRS 經典,就從「會這題」升級到「會這一類」。而貫穿全部的元紀律只有一句:**先估量級定型別、認出底層那一類、用對資料結構、把 I/O 規格當演算法的一部分。**

::: en
Competitive problems are classic algorithms wrapped in a scenario. Seven pillars — integer geometry (compare squares), number theory (Euclid), strings (two-level parsing), stacks (postfix/monotonic), grid bitmask (a set packed into an int), big integers (digit array + carry), memoized DP (overlapping subproblems) — each has its canonical problem (closest pair / extended Euclid / reverse words / shunting-yard / N-Queens / multiply strings / Fibonacci & edit distance). Treat each contest problem as an entry point and wire it up to the LeetCode/CLRS canon, and you upgrade from "solved this one" to "mastered this class." The meta-discipline running through all of it: size the magnitude to pick the type, recognize the underlying family, use the right data structure, and treat the I/O spec as part of the algorithm.
:::
