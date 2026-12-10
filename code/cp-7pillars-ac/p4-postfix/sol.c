/* 柱四 · 後序求值 (postfix evaluation) — C 完整 AC
 * 讀空白分隔的 token;運算元 push 進裸陣列堆疊,運算子 pop 兩個算完再 push。
 * 整數除法 / 取餘:C 原生向 0 截斷 (-7/2=-3, -7%2=-1)。
 * 編譯: cc -O2 postfix_eval.c -o postfix_c
 * 用法: echo "3 5 2 * + 8 4 / -" | ./postfix_c   →  11
 */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    char t[64];
    long long st[1000];
    int top = 0;
    while (scanf("%63s", t) == 1) {
        if (t[1] == 0 && strchr("+-*/%", t[0])) {   /* 單字元運算子 */
            long long b = st[--top];                /* 右運算元先彈 */
            long long a = st[--top];                /* 左運算元後彈 */
            long long r = 0;
            switch (t[0]) {
                case '+': r = a + b; break;
                case '-': r = a - b; break;
                case '*': r = a * b; break;
                case '/': r = a / b; break;         /* 向 0 截斷 */
                case '%': r = a % b; break;
            }
            st[top++] = r;
        } else {
            st[top++] = atoll(t);
        }
    }
    printf("%lld\n", st[top - 1]);
    return 0;
}
