// 柱六 · 大數:進位轉換 B1→B2 (base conversion) — C++ 完整 AC
// 數字陣列 + 逐位 num = num*B1 + digit;不碰原生整數型別存 X 的值。
#include <iostream>
#include <vector>
#include <string>
using namespace std;
int dv(char c) {
    if (c >= '0' && c <= '9') return c - '0';
    if (c >= 'A' && c <= 'F') return c - 'A' + 10;
    return -1;
}
int main() {
    int B1, B2; string X;
    if (!(cin >> B1 >> X >> B2)) return 0;
    bool ok = (B1 >= 2 && B1 <= 16 && B2 >= 2 && B2 <= 16);
    for (size_t i = 0; ok && i < X.size(); i++) {
        int d = dv(X[i]);
        if (d < 0 || d >= B1) ok = false;
    }
    if (!ok) { cout << "Input Error\n"; return 0; }
    vector<int> n(1, 0);
    for (char c : X) {
        long long cy = dv(c);
        for (size_t j = 0; j < n.size(); j++) {
            long long t = (long long)n[j] * B1 + cy;
            n[j] = (int)(t % B2); cy = t / B2;
        }
        while (cy) { n.push_back((int)(cy % B2)); cy /= B2; }
    }
    while (n.size() > 1 && n.back() == 0) n.pop_back();
    string out;
    for (int i = (int)n.size() - 1; i >= 0; i--) {
        int d = n[i];
        out += (d < 10 ? char('0' + d) : char('A' + d - 10));
    }
    cout << out << "\n";
    return 0;
}
