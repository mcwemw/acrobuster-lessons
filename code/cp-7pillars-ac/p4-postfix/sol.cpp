// 柱四 · 後序求值 (postfix evaluation) — C++ 完整 AC
// STL vector 當堆疊;cin >> t 自動以空白切 token;stoll 轉型。
// 整數除法 / 取餘:同 C,向 0 截斷 (-7/2=-3, -7%2=-1)。
// 編譯: c++ -O2 -std=c++17 postfix_eval.cpp -o postfix_cpp
// 用法: echo "3 5 2 * + 8 4 / -" | ./postfix_cpp   →  11
#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main() {
    string t;
    vector<long long> st;
    while (cin >> t) {
        if (t.size() == 1 && string("+-*/%").find(t[0]) != string::npos) {
            long long b = st.back(); st.pop_back();   // 右運算元先彈
            long long a = st.back(); st.pop_back();   // 左運算元後彈
            long long r = 0;
            switch (t[0]) {
                case '+': r = a + b; break;
                case '-': r = a - b; break;
                case '*': r = a * b; break;
                case '/': r = a / b; break;           // 向 0 截斷
                case '%': r = a % b; break;
            }
            st.push_back(r);
        } else {
            st.push_back(stoll(t));
        }
    }
    printf("%lld\n", st.back());
    return 0;
}
