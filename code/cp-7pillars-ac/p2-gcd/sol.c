/* 柱二 · 數論:gcd (歐幾里得) — C 完整 AC
 * 鋪磚最大正方形邊長 = gcd(a,b)。輾轉相除 O(log min)。 */
#include <stdio.h>
long long gcd(long long a, long long b) {
    while (b) { long long t = a % b; a = b; b = t; }
    return a < 0 ? -a : a;
}
int main(void) {
    long long a, b;
    if (scanf("%lld %lld", &a, &b) == 2) printf("%lld\n", gcd(a, b));
    return 0;
}
