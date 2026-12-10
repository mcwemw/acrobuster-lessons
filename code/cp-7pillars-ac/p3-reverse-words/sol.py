# 柱三 · 字串:每行反轉單字序 (reverse words per line) — Python 完整 AC
# split() 吃多重空白、[::-1] 切片反序;逐行處理,空行保留。
import sys
out = []
for line in sys.stdin:
    out.append(' '.join(line.split()[::-1]))
sys.stdout.write('\n'.join(out) + ('\n' if out else ''))
