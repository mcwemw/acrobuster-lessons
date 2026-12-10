#!/usr/bin/env python3
# 柱四 · 後序求值 (postfix evaluation) — Python 完整 AC
# list 當堆疊;sys.stdin.read().split() 一次吃掉所有空白;int 任意精度。
# 關鍵:整數除法要「手動對齊成向 0 截斷」才與 C/C++ 同一 AC——
#   Python a//b 向 −∞ 取整 (-7//2=-4),與 C/C++ 的 -7/2=-3 不同;
#   int(a/b) 在值超過 2**53 時會 float 失準。
#   正解 = abs 整除再補號(精確、無浮點)。
# 用法: echo "3 5 2 * + 8 4 / -" | python3 postfix_eval.py   →  11
import sys


def main() -> None:
    st = []
    for t in sys.stdin.read().split():          # .split() 一次吃掉所有空白
        if len(t) == 1 and t in "+-*/%":
            b = st.pop()
            a = st.pop()
            if t == '+':
                st.append(a + b)
            elif t == '-':
                st.append(a - b)
            elif t == '*':
                st.append(a * b)
            else:
                q = abs(a) // abs(b)            # 向 0 截斷(先取絕對值整除)
                if (a < 0) != (b < 0):          # 異號補負號
                    q = -q
                if t == '/':
                    st.append(q)
                else:                           # '%':r = a - (a 向0整除 b) * b
                    st.append(a - q * b)
        else:
            st.append(int(t))
    print(st[-1])


if __name__ == "__main__":
    main()
