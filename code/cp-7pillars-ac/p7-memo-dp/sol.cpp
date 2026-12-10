// 柱七 · 記憶化 DP:雙參數遞迴 A(m,n) — C++ 完整 AC
#include <iostream>
#include <algorithm>
using namespace std;
static long long memo[250][250];
static bool have[250][250];
long long A(int m, int n) {
    if (m == 0 || n == 0) return (long long)m + n;
    if (have[m][n]) return memo[m][n];
    long long p = A(m / 2, n / 2), q = A(m / 4, n / 2);
    int a1 = (int)min<long long>(p, n - 1);
    int a2 = (int)min<long long>(m - 1, q);
    have[m][n] = true;
    return memo[m][n] = A(m - 1, a1) + A(a2, n / 2);
}
int main() {
    int m, n;
    if (cin >> m >> n) cout << A(m, n) << "\n";
    return 0;
}
