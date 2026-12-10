// 柱二 · 數論:gcd (歐幾里得) — C++ 完整 AC
#include <iostream>
using namespace std;
long long gcd(long long a, long long b) {
    while (b) { long long t = a % b; a = b; b = t; }
    return a < 0 ? -a : a;
}
int main() {
    long long a, b;
    if (cin >> a >> b) cout << gcd(a, b) << "\n";
    return 0;
}
