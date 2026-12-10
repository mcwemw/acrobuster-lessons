/* 柱六 · 大數:進位轉換 B1→B2 (base conversion) — C 完整 AC
 * 輸入: B1 X B2。X 的值可能超過 64-bit → 全程用數字陣列,不碰原生整數型別。
 * 驗證: base∈[2,16]、字元 0-9/A-F 大寫、字元值 < B1;任一不符 → "Input Error"。
 * 輸出: B2 進位(大寫 A-F),去前導零;值為 0 輸出單一 "0"。 */
#include <stdio.h>
#include <string.h>
static int dv(char c) {
    if (c >= '0' && c <= '9') return c - '0';
    if (c >= 'A' && c <= 'F') return c - 'A' + 10;
    return -1;
}
int main(void) {
    int B1, B2; char X[300];
    if (scanf("%d %299s %d", &B1, X, &B2) != 3) return 0;
    int ok = (B1 >= 2 && B1 <= 16 && B2 >= 2 && B2 <= 16);
    int L = (int)strlen(X);
    for (int i = 0; ok && i < L; i++) {
        int d = dv(X[i]);
        if (d < 0 || d >= B1) ok = 0;
    }
    if (!ok) { printf("Input Error\n"); return 0; }
    static int n[4096]; int len = 1; n[0] = 0;
    for (int i = 0; i < L; i++) {
        long long cy = dv(X[i]);
        for (int j = 0; j < len; j++) {
            long long t = (long long)n[j] * B1 + cy;
            n[j] = (int)(t % B2); cy = t / B2;
        }
        while (cy) { n[len++] = (int)(cy % B2); cy /= B2; }
    }
    while (len > 1 && n[len - 1] == 0) len--;
    for (int i = len - 1; i >= 0; i--) {
        int d = n[i];
        putchar(d < 10 ? ('0' + d) : ('A' + d - 10));
    }
    putchar('\n');
    return 0;
}
