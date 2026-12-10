/* 柱五 · 網格 bitmask:數獨合法性檢查 — C 完整 AC
 * 輸入: 9×9 數字(0=空),空白/換行分隔共 81 個。
 * 用一個 int 的 9 個 bit 當「已見數字集合」:seen&(1<<v) 查、seen|=1<<v 加,O(1)。
 * 掃描序 row1-9 → column1-9 → block1-9;每單位回報「掃描時最早第二次出現」的數,
 *   格式 "row1 #5"(名+編號 1-9,# 與值間一空白)。全部無重複 → 印 "valid"。 */
#include <stdio.h>
int g[9][9];
int main(void) {
    for (int r = 0; r < 9; r++)
        for (int c = 0; c < 9; c++)
            if (scanf("%d", &g[r][c]) != 1) return 0;
    int any = 0;
    for (int r = 0; r < 9; r++) {
        int s = 0;
        for (int c = 0; c < 9; c++) {
            int v = g[r][c];
            if (v) { if (s & (1 << v)) { printf("row%d #%d\n", r + 1, v); any = 1; break; } s |= 1 << v; }
        }
    }
    for (int c = 0; c < 9; c++) {
        int s = 0;
        for (int r = 0; r < 9; r++) {
            int v = g[r][c];
            if (v) { if (s & (1 << v)) { printf("column%d #%d\n", c + 1, v); any = 1; break; } s |= 1 << v; }
        }
    }
    for (int b = 0; b < 9; b++) {
        int s = 0;
        for (int i = 0; i < 9; i++) {
            int r = b / 3 * 3 + i / 3, c = b % 3 * 3 + i % 3;
            int v = g[r][c];
            if (v) { if (s & (1 << v)) { printf("block%d #%d\n", b + 1, v); any = 1; break; } s |= 1 << v; }
        }
    }
    if (!any) printf("valid\n");
    return 0;
}
