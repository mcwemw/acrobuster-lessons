// 柱一 · 整數幾何:點在圓內 (point in circle, r=100) — C++ 完整 AC
// 比平方不開根:x²+y² ≤ 10000 → inside。cin 迴圈讀座標對。
#include <iostream>
using namespace std;
int main() {
    long long x, y;
    while (cin >> x >> y)
        cout << (x * x + y * y <= 10000LL ? "inside" : "outside") << "\n";
    return 0;
}
