# 柱一 · 整數幾何:點在圓內 (point in circle, r=100) — Python 完整 AC
# 比平方不開根;int 任意精度,連溢位考量都免。
import sys
d = list(map(int, sys.stdin.read().split()))
res = ["inside" if d[i] ** 2 + d[i + 1] ** 2 <= 10000 else "outside"
       for i in range(0, len(d), 2)]
sys.stdout.write("\n".join(res) + ("\n" if res else ""))
