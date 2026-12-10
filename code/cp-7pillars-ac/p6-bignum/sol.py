# 柱六 · 大數:進位轉換 B1→B2 (base conversion) — Python 完整 AC
# int 任意精度,原則上可 int(X,B1) 一行;但這裡刻意保留「數字陣列 + 逐位進位」
# 的通用框架,與 C/C++ 結構對照(語言差異只在:免手選型別、免擔心溢位)。
import sys
DIG = "0123456789ABCDEF"
def dv(c):
    i = DIG.find(c)       # 只接受大寫 0-9/A-F;小寫/其他 → -1
    return i
def main():
    B1, X, B2 = sys.stdin.read().split()
    B1, B2 = int(B1), int(B2)
    ok = 2 <= B1 <= 16 and 2 <= B2 <= 16 and all(0 <= dv(c) < B1 for c in X)
    if not ok:
        print("Input Error"); return
    n = [0]
    for c in X:
        cy = dv(c)
        for j in range(len(n)):
            t = n[j] * B1 + cy
            n[j] = t % B2; cy = t // B2
        while cy:
            n.append(cy % B2); cy //= B2
    while len(n) > 1 and n[-1] == 0:
        n.pop()
    print(''.join(DIG[d] for d in reversed(n)))
if __name__ == "__main__":
    main()
