# 柱五 · 網格 bitmask:數獨合法性檢查 — Python 完整 AC
# 用整數 bit 當集合(與 C/C++ 同結構);掃描序 row→column→block,回報最早第二次出現;
# 無重複印 valid。Python set() 也行,這裡刻意用 bitmask 對照三語言同一手法。
import sys
d = list(map(int, sys.stdin.read().split()))
g = [d[r * 9:r * 9 + 9] for r in range(9)]
out = []
for r in range(9):
    s = 0
    for c in range(9):
        v = g[r][c]
        if v:
            if s & (1 << v):
                out.append(f"row{r+1} #{v}"); break
            s |= 1 << v
for c in range(9):
    s = 0
    for r in range(9):
        v = g[r][c]
        if v:
            if s & (1 << v):
                out.append(f"column{c+1} #{v}"); break
            s |= 1 << v
for b in range(9):
    s = 0
    for i in range(9):
        r = b // 3 * 3 + i // 3
        c = b % 3 * 3 + i % 3
        v = g[r][c]
        if v:
            if s & (1 << v):
                out.append(f"block{b+1} #{v}"); break
            s |= 1 << v
print("\n".join(out) if out else "valid")
