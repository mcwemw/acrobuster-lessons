# 柱二 · 數論:gcd (歐幾里得) — Python 完整 AC
import sys
a, b = map(int, sys.stdin.read().split())
while b:
    a, b = b, a % b
print(abs(a))
