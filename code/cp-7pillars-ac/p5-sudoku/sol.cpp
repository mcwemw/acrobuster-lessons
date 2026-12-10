// 柱五 · 網格 bitmask:數獨合法性檢查 — C++ 完整 AC
// bit 集合查重;掃描序 row→column→block,回報最早第二次出現;無重複印 valid。
#include <iostream>
using namespace std;
int g[9][9];
int main() {
    for (int r = 0; r < 9; r++)
        for (int c = 0; c < 9; c++)
            if (!(cin >> g[r][c])) return 0;
    bool any = false;
    for (int r = 0; r < 9; r++) {
        int s = 0;
        for (int c = 0; c < 9; c++) {
            int v = g[r][c];
            if (v) { if (s & (1 << v)) { cout << "row" << r + 1 << " #" << v << "\n"; any = true; break; } s |= 1 << v; }
        }
    }
    for (int c = 0; c < 9; c++) {
        int s = 0;
        for (int r = 0; r < 9; r++) {
            int v = g[r][c];
            if (v) { if (s & (1 << v)) { cout << "column" << c + 1 << " #" << v << "\n"; any = true; break; } s |= 1 << v; }
        }
    }
    for (int b = 0; b < 9; b++) {
        int s = 0;
        for (int i = 0; i < 9; i++) {
            int r = b / 3 * 3 + i / 3, c = b % 3 * 3 + i % 3;
            int v = g[r][c];
            if (v) { if (s & (1 << v)) { cout << "block" << b + 1 << " #" << v << "\n"; any = true; break; } s |= 1 << v; }
        }
    }
    if (!any) cout << "valid\n";
    return 0;
}
