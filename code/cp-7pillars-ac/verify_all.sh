#!/usr/bin/env bash
# 七柱 × C/C++/Python 三語言 AC 查驗。
# 每個 pN-* 資料夾:編譯 sol.c / sol.cpp,對每個 t*.in 跑三語言,
# 檢查 ① 三語言輸出彼此一致 ② 且等於 t*.out 預期。
# 用法: ./verify_all.sh      (需 cc / c++ / python3)
# exit 0 = 全過;1 = 有不符。
set -u
cd "$(dirname "$0")"
PY="${PYTHON:-python3}"
fail=0; pass=0

for dir in p1-* p2-* p3-* p4-* p5-* p6-* p7-*; do
    [ -d "$dir" ] || continue
    cc  -O2             "$dir/sol.c"   -o "$dir/.binc"   2>/dev/null
    c++ -O2 -std=c++17  "$dir/sol.cpp" -o "$dir/.bincpp" 2>/dev/null
    for in in "$dir"/t*.in; do
        [ -e "$in" ] || continue
        exp="${in%.in}.out"
        oc=$(./"$dir/.binc"   < "$in")
        op=$(./"$dir/.bincpp" < "$in")
        oy=$($PY "$dir/sol.py" < "$in")
        ex=$(cat "$exp")
        name="$dir/$(basename "$in")"
        if [ "$oc" = "$ex" ] && [ "$op" = "$ex" ] && [ "$oy" = "$ex" ]; then
            printf "OK    %-34s C=C++=Py=expected\n" "$name"; pass=$((pass+1))
        else
            printf "FAIL  %-34s\n" "$name"
            printf "        expect: %s\n" "$(echo "$ex" | tr '\n' '|')"
            printf "        C     : %s\n" "$(echo "$oc" | tr '\n' '|')"
            printf "        C++   : %s\n" "$(echo "$op" | tr '\n' '|')"
            printf "        Py    : %s\n" "$(echo "$oy" | tr '\n' '|')"
            fail=1
        fi
    done
    rm -f "$dir/.binc" "$dir/.bincpp"
done

echo
if [ "$fail" -eq 0 ]; then
    echo "RESULT: $pass 個測例,三語言全部一致且符合預期 ✓"
else
    echo "RESULT: 有不符 ✗"
fi
exit $fail
