// 柱三 · 字串:每行反轉單字序 (reverse words per line) — C++ 完整 AC
// getline 讀行、stringstream 切 token;空行保留。
#include <iostream>
#include <sstream>
#include <vector>
#include <string>
using namespace std;
int main() {
    string line;
    while (getline(cin, line)) {
        vector<string> t;
        stringstream ss(line);
        string w;
        while (ss >> w) t.push_back(w);
        for (int i = (int)t.size() - 1; i >= 0; i--) {
            cout << t[i];
            if (i) cout << ' ';
        }
        cout << '\n';
    }
    return 0;
}
