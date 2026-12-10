/* 柱三 · 字串:每行反轉單字序 (reverse words per line) — C 完整 AC
 * 兩層解析:fgets 讀行(語意邊界),strtok 切 token(吃多重空白);
 * 數字保持字串不轉型,純反序輸出。空行輸出空行(保留行結構)。 */
#include <stdio.h>
#include <string.h>
int main(void) {
    static char line[100000];
    while (fgets(line, sizeof line, stdin)) {
        static char *w[20000];
        int n = 0;
        char *p = strtok(line, " \t\r\n");
        while (p) { w[n++] = p; p = strtok(NULL, " \t\r\n"); }
        for (int i = n - 1; i >= 0; i--) {
            fputs(w[i], stdout);
            if (i) fputc(' ', stdout);
        }
        fputc('\n', stdout);
    }
    return 0;
}
