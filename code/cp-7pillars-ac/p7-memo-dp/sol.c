/* 柱七 · 記憶化 DP:雙參數遞迴 A(m,n) — C 完整 AC
 * 參數空間 (m,n)∈[0,249]² 有界 → 每狀態只算一次、存表。
 * A(0,n)=n, A(m,0)=m;否則 A(m-1,min(p,n-1)) + A(min(m-1,q), n/2),
 * 其中 p=A(m/2,n/2), q=A(m/4,n/2)。 */
#include <stdio.h>
static long long memo[250][250];
static char have[250][250];
long long A(int m, int n) {
    if (m == 0 || n == 0) return (long long)m + n;
    if (have[m][n]) return memo[m][n];
    long long p = A(m / 2, n / 2), q = A(m / 4, n / 2);
    int a1 = (p < (long long)(n - 1)) ? (int)p : n - 1;
    int a2 = ((long long)(m - 1) < q) ? m - 1 : (int)q;
    have[m][n] = 1;
    return memo[m][n] = A(m - 1, a1) + A(a2, n / 2);
}
int main(void) {
    int m, n;
    if (scanf("%d %d", &m, &n) == 2) printf("%lld\n", A(m, n));
    return 0;
}
