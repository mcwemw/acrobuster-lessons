# 競賽解題 7 支柱 — C / C++ / Python 三語言完整 AC 備存(供參考查驗)

對應講義卡 **114 競賽解題 7 支柱** 的「選語言 · C / C++ / Python:同樣能 AC,語法結構差在哪」。
每柱存**完整、可編譯、已驗證**的三語言原始碼;「同樣能 AC」前提下,比的是語法結構差異。

> 卡:https://mcwemw.github.io/acrobuster-lessons/lessons/114-competitive-programming-7-pillars.html

## 結構
```
pN-主題/
  sol.c  sol.cpp  sol.py      # 三語言完整 AC
  tK.in  tK.out               # 測例:輸入 + 預期輸出
verify_all.sh                 # 編譯+跑三語言+比對彼此與預期
```

| 柱 | 資料夾 | 題型 | 語法結構看點 |
|---|---|---|---|
| 一 | `p1-geometry` | 點在圓內(比平方不開根) | 型別:long long 防溢位 / Python int 任意精度 |
| 二 | `p2-gcd` | gcd 歐幾里得 | 最精簡,三語言幾乎同構 |
| 三 | `p3-reverse-words` | 每行反轉單字序 | I/O:fgets+strtok vs getline+stringstream vs `for line`+split |
| 四 | `p4-postfix` | 後序求值 | 堆疊容器 + **整數除法語意**(見下) |
| 五 | `p5-sudoku` | 數獨合法性(bitmask) | 位元集合三語言同手法;輸出規格是隱藏難度 |
| 六 | `p6-bignum` | 進位轉換 B1→B2 | 大數:C/C++ 數字陣列+進位,Python int 任意精度(此處刻意保留框架對照) |
| 七 | `p7-memo-dp` | 雙參數遞迴記憶化 | 記憶表:陣列 vs `unordered_map` vs dict |

## 🔴「同樣能 AC」最陰的坑:整數除法語意(柱四)
- **C / C++**:`/` 向 **0** 截斷(`-7/2=-3`)、`%` 與被除數同號(`-7%2=-1`)。
- **Python**:`//` 向 **−∞** 取整(`-7//2=-4`)→ 負數測資直接用 `//` 會 **WA**。
- **對齊(本備存採用,精確無浮點)**:`q=abs(a)//abs(b)`,異號 `q=-q`;`%` 用 `a-q*b`。
  ⚠️ 不要 `int(a/b)`:值 > `2**53` 會 float 失準。
- 柱七的 `//` 因參數恆 ≥0,與 C/C++ `/` 一致,無此問題。

## 查驗
```
./verify_all.sh          # 需 cc / c++ / python3
```
對每個 `t*.in` 跑三語言,檢查 ① 三語言輸出彼此一致 ② 且等於 `t*.out`。
(macOS 沙箱下 `cc` 可能印 xcrun cache 報錯,無害,編譯仍成功。)

### 驗證結果(2026-12-10,本機 5A10 實跑)
```
14 個測例,三語言全部一致且符合預期 ✓
```
重點測例:
- `p4` 負數除法 `7 -2 %` → 1(三語言一致,證明除法語意已對齊)
- `p6` `2 12 10` → Input Error(digit 2 ≥ base 2)、`10 0 2` → 0(去前導零)
- `p7` `249 249` → 470138061(對上卡內 anchor 值)
- `p5` 含重複的格 → `row1 #5 / column3 #5 / block1 #5`(三類單位掃描序)

## 說明
- 題目敘述為通用競賽題型(非特定平台真題),程式與 I/O 契約為作者原創。
- 柱五/柱六的輸出契約(unit 掃描序、`Input Error`、`valid` 哨符)由本備存定義,三語言一致遵守;換到特定線上判題時依該題規格微調即可。
