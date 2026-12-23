import json, os, sys, time, glob, urllib.request, urllib.parse, urllib.error

SITE  = os.environ["GC_SITE"].rstrip("/")
TOKEN = os.environ["GC_TOKEN"]
START = os.environ.get("GC_START", "2026-12-23T00:00:00Z")   # beacon 上線日
BASE  = os.environ.get("GC_BASE", "/acrobuster-lessons")      # Pages 專案子路徑
COUNT_FILE = os.environ.get("GC_COUNT_FILE", "content/lesson-count.txt")  # build.py 自動帶出的權威篇數
OUT   = "stats.json"


def expected_count():
    """期望篇數:優先讀環境變數 GC_EXPECT_COUNT(選用手動覆蓋),
    否則讀 build.py 生成的 content/lesson-count.txt。兩者皆無→拋例外(fail-closed)。"""
    env = os.environ.get("GC_EXPECT_COUNT", "").strip()
    if env:
        return int(env)
    with open(COUNT_FILE, encoding="utf-8") as f:
        return int(f.read().strip())


def api(params):
    url = SITE + "/api/v0/stats/hits?" + urllib.parse.urlencode(params, doseq=True)
    req = urllib.request.Request(url, headers={
        "Authorization": "Bearer " + TOKEN, "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:                 # 印出 GoatCounter 回應內文(不含 token)便於定位
        body = e.read(1000).decode("utf-8", "replace").strip()
        raise RuntimeError("HTTP %s from stats/hits :: %s" % (e.code, body)) from None


def fetch_all():                                  # fail-closed:任何不完整/重複一律拋例外
    pages, exclude, guard = {}, [], 0
    while True:
        guard += 1
        if guard > 50:
            raise RuntimeError("pagination guard tripped (>5000 paths)")
        p = {"start": START, "limit": 100}
        if exclude:
            p["exclude_paths"] = exclude
        d = api(p)
        hits, more = d.get("hits"), d.get("more")
        if not isinstance(hits, list):
            raise ValueError("hits is not a list")
        if not isinstance(more, bool):
            raise ValueError("more is not a bool")
        new_ids = 0
        for h in hits:
            if not isinstance(h, dict):
                raise ValueError("hit is not an object")
            path, pid, cnt = h.get("path"), h.get("path_id"), h.get("count")
            if not isinstance(path, str) or not path:
                raise ValueError("hit missing/invalid path")
            if not isinstance(pid, int) or isinstance(pid, bool):
                raise ValueError("hit missing/invalid path_id for %r" % path)
            if not isinstance(cnt, int) or isinstance(cnt, bool) or cnt < 0:
                raise ValueError("hit count not non-negative int for %r" % path)
            if pid in exclude:
                raise ValueError("duplicate path_id: %r" % pid)
            if path in pages:
                raise ValueError("duplicate path: %r" % path)
            pages[path] = cnt
            exclude.append(pid)
            new_ids += 1
        if more and new_ids == 0:
            raise ValueError("more=true but no valid path_id to paginate")
        if not more:
            break
        time.sleep(0.3)                           # rate limit 4 req/s
    return pages


def expected_paths():                             # 排除 _ 開頭的模板/部分檔(如 _TEMPLATE.html)
    files = [fp for fp in sorted(glob.glob("lessons/*.html"))
             if not os.path.basename(fp).startswith("_")]
    return [BASE + "/" + fp for fp in files]


def main():
    exp = expected_paths()
    want = expected_count()                        # 權威篇數(來自 lesson-count.txt 或 env 覆蓋)
    if len(exp) != want:                           # 精確斷言:少抓/多抓任一篇都中止
        sys.stderr.write("lessons/*.html=%d != expected=%d (content/lesson-count.txt), aborting\n" % (len(exp), want))
        return 1
    try:
        fetched = fetch_all()                      # 完整分頁成功才往下
    except Exception as e:
        sys.stderr.write("fetch_stats failed, keeping previous stats.json: %s\n" % e)  # 不印 token
        return 1                                   # 失敗→不覆寫舊檔
    pages = {p: fetched.get(p, 0) for p in exp}    # 只在完整成功後補 0
    out = {"generated_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
           "start": START, "pages": pages}
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=0, sort_keys=True)
    print("wrote %d paths (%d with hits)" % (len(pages), sum(1 for v in pages.values() if v)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
