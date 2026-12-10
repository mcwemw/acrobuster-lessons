# 柱七 · 記憶化 DP:雙參數遞迴 A(m,n) — Python 完整 AC
# 字典當記憶表,每狀態算一次;參數 ≥0 → // 與 C/C++ 的 / 一致(無負數除法問題)。
import sys
sys.setrecursionlimit(1 << 20)
memo = {}
def A(m, n):
    if m == 0 or n == 0:
        return m + n
    if (m, n) in memo:
        return memo[(m, n)]
    p = A(m // 2, n // 2)
    q = A(m // 4, n // 2)
    a1 = min(p, n - 1)
    a2 = min(m - 1, q)
    memo[(m, n)] = A(m - 1, a1) + A(a2, n // 2)
    return memo[(m, n)]
m, n = map(int, sys.stdin.read().split())
print(A(m, n))
