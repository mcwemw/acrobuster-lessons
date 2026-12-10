/* 柱一 · 整數幾何:點在圓內 (point in circle, r=100) — C 完整 AC
 * 比平方不開根:x²+y² ≤ r²=10000 → inside,否則 outside。long long 防溢位。 */
#include <stdio.h>
int main(void) {
    long long x, y;
    while (scanf("%lld %lld", &x, &y) == 2)
        puts(x * x + y * y <= 10000LL ? "inside" : "outside");
    return 0;
}
