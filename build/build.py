#!/usr/bin/env python3
"""ACROBUSTER lessons — Markdown(+frontmatter) → 靜態站生成器（輕量自建, A）。

單一資料源 = cards/*.md（Obsidian 相容:YAML frontmatter + [[wikilinks]] + md 內文）。
一張卡一個 .md → 生成 lessons/<id>-<slug>.html + content/lessons.js 索引。
零外部框架、純 stdlib,輸出對齊現行手寫卡模板,方便漸進遷移。

用法: build.py [cards_dir] [out_dir]   預設 cards/ → out/
"""
import json, os, re, sys, html

ROOT = os.path.dirname(os.path.abspath(__file__))

# 三個固定 section 的英文副標(與現行模板一致);heading 以 " · " 分中英
# —— 作者在 md 寫「## 是什麼 · What it is」即可,生成器自動包 <span class="en">。

CARD_TMPL = """<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title_short} — ACROBUSTER 研究講義站</title>
<link rel="stylesheet" href="../assets/style.css">
<script>
window.MathJax={{tex:{{inlineMath:[['\\\\(','\\\\)']],displayMath:[['\\\\[','\\\\]']]}},options:{{skipHtmlTags:['script','noscript','style','textarea','pre','code','annotation','annotation-xml'],ignoreHtmlClass:'no-mathjax'}}}};
</script>
<script defer id="MathJax-script" src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-chtml.js"></script>
</head>
<body>
<header class="site">
  <div class="wrap"><h1><span class="ac">AC</span><span class="ro">ROBUST</span>er 研究講義站 · Research Lessons</h1></div>
</header>
<main>
  <a class="back" href="../index.html">← 回講義列表 Back to lessons</a>
  <article>
    <h1>{title}<span class="en">{title_en}</span></h1>
    <p class="summary">{summary}</p>
    <p class="summary en">{summary_en}</p>

{sections}  </article>
</main>
<button id="totop" type="button" aria-label="回到頂端 Back to top" title="回到頂端 Back to top">↑</button>
<footer class="site">
  ACROBUSTER · 内容為作者原創 Original content · 言而有據 Grounded
  <div class="counter" style="margin-top:8px;font-size:.82em;opacity:.7">
    <span id="busuanzi_container_site_pv">本站總瀏覽 Site views <span id="busuanzi_value_site_pv">…</span></span>
    　·
    <span id="busuanzi_container_site_uv">本站訪客 Site visitors <span id="busuanzi_value_site_uv">…</span></span>
    　·
    <span id="busuanzi_container_page_pv">本頁瀏覽 Page views <span id="busuanzi_value_page_pv">…</span></span>
    　·
    <span>本頁造訪 Page visits <span id="gc_page_visits">—</span></span>
  </div>
  <div style="margin-top:4px;font-size:.72em;opacity:.55">
    前三項=不蒜子;第四項=GoatCounter 累計造訪(8h session 去重、非永久辨識自然人數,與前三項口徑不同;本頁至少計入你這次造訪)<span id="gc_updated"></span>
  </div>
</footer>
<script defer src="//busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js"></script>
<script>window.goatcounter={{path:function(){{return location.pathname;}}}};</script>
<script data-goatcounter="https://mcwemw.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
<style>
#totop{{position:fixed;right:18px;bottom:18px;z-index:50;display:none;width:44px;height:44px;border-radius:50%;border:0;cursor:pointer;background:#182046;color:#fff;font-size:1.2em;box-shadow:0 2px 10px rgba(24,32,70,.3)}}
#totop:hover{{background:#34C759}}
#totop.show{{display:block}}
</style>
<script>
(function(){{var t=document.getElementById('totop');window.addEventListener('scroll',function(){{t.classList.toggle('show',window.scrollY>window.innerHeight);}});t.addEventListener('click',function(){{window.scrollTo({{top:0,behavior:'smooth'}});}});}})();
(function(){{
  fetch('../stats.json?'+Date.now())
    .then(function(r){{ if(!r.ok) throw 0; return r.json(); }})
    .then(function(d){{
      if(!d.generated_at || !d.pages) throw 0;
      var el=document.getElementById('gc_page_visits');
      if(el){{ var n=d.pages[location.pathname]; el.textContent=(typeof n==='number'&&n>0?n:1); }}  // 本頁至少計入本次造訪
      var u=document.getElementById('gc_updated');
      if(u&&d.generated_at) u.textContent=' · 更新 '+d.generated_at.slice(0,16).replace('T',' ')+' UTC';
    }})
    .catch(function(){{ var el=document.getElementById('gc_page_visits'); if(el) el.textContent='—'; }});
}})();
</script>
</body>
</html>
"""


# ---------- frontmatter（扁平 YAML,stdlib 手解,免依賴）----------
def parse_frontmatter(text):
    assert text.startswith("---"), "缺 frontmatter"
    _, fm, body = text.split("---", 2)
    meta = {}
    for line in fm.strip().splitlines():
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        k, v = line.split(":", 1)
        k, v = k.strip(), v.strip()
        if v.startswith("[") and v.endswith("]"):          # links: [a, b]
            inner = v[1:-1].strip()
            meta[k] = [x.strip().strip('"\'') for x in inner.split(",") if x.strip()]
        elif len(v) >= 2 and v[0] == '"' and v[-1] == '"':  # 雙引號:還原跳脫
            meta[k] = v[1:-1].replace('\\"', '"').replace("\\\\", "\\")
        elif len(v) >= 2 and v[0] == "'" and v[-1] == "'":
            meta[k] = v[1:-1]
        else:
            meta[k] = v                                     # 裸值
    return meta, body.strip("\n")


# ---------- 行內 md → html ----------
def wikilink(s):
    # [[slug|文字]] / [[slug]] → 同目錄相對連結(卡頁之間)。
    # 抽成獨立函式,讓 raw HTML 穿透區塊(如 <p>…</p>)內的 wikilink 也能轉連結。
    def link(m):
        tgt = m.group(1).strip()
        txt = (m.group(2) or tgt).strip()
        return f'<a href="{tgt}.html">{txt}</a>'
    return re.sub(r"\[\[([^\]|]+)(?:\|([^\]]+))?\]\]", link, s)


def inline(s):
    s = wikilink(s)
    # 保護反斜線跳脫的 markdown 標記(\*  \_  \`),避免星號/底線被強調正則吃掉。
    # 只處理這三個;不碰 \( \[ \\ → 不傷 MathJax(\(\) \[\])。最後還原為字面字元。
    s = re.sub(r"\\([*_`])", lambda m: "\x00%d\x00" % ord(m.group(1)), s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)   # 先粗體
    s = re.sub(r"(?<!\*)\*(?!\*)(.+?)(?<!\*)\*(?!\*)", r"<em>\1</em>", s)  # 再斜體
    s = re.sub(r"\x00(\d+)\x00", lambda m: chr(int(m.group(1))), s)  # 還原跳脫字元
    return s   # 其餘(<span>/<br>/<code> 等行內 HTML)原樣穿透


# ---------- GFM 表格 → html ----------
def split_cells(line):
    """以 | 切欄,但保護 [[slug|文字]] 內的 |(暫代後還原)。"""
    s = line.strip().strip("|")
    s = re.sub(r"\[\[([^\]]*?)\]\]",
               lambda m: "[[" + m.group(1).replace("|", "\x00") + "]]", s)
    return [c.replace("\x00", "|") for c in s.split("|")]


def render_table(lines):
    headers = [h.strip() for h in split_cells(lines[0])]
    # 純文字版表頭(供 RWD 堆疊版 td 的 data-label 用):去 inline 標記與標籤
    def plain(s):
        s = re.sub(r"<[^>]+>", "", inline(s))
        return s.replace('"', "&quot;").strip()
    labels = [plain(h) for h in headers]

    def row(cells, tag):
        if tag == "th":
            return "<tr>" + "".join(f"<th>{inline(c.strip())}</th>" for c in cells) + "</tr>"
        tds = []
        for i, c in enumerate(cells):
            lab = f' data-label="{labels[i]}"' if i < len(labels) else ""
            tds.append(f"<td{lab}>{inline(c.strip())}</td>")
        return "<tr>" + "".join(tds) + "</tr>"

    out = ["<table>", "<thead>", row(headers, "th"), "</thead>", "<tbody>"]
    for l in lines[2:]:
        out.append(row(split_cells(l), "td"))
    out += ["</tbody>", "</table>"]
    return "\n".join("          " + x for x in out)


# ---------- body → sections ----------
def render_body(body):
    # 以 "## " 切 section
    secs = re.split(r"(?m)^## ", body)
    html_secs = []
    for sec in secs:
        sec = sec.strip("\n")
        if not sec:
            continue
        head, *rest = sec.split("\n", 1)
        rest = rest[0] if rest else ""
        if " · " in head:
            zh, en = head.split(" · ", 1)
            h2 = f'{zh.strip()} <span class="en">· {en.strip()}</span>'
        else:
            h2 = head.strip()
        blocks = render_blocks(rest)
        html_secs.append(
            '    <section class="card">\n'
            f'      <h2>{h2}</h2>\n' + blocks + '    </section>\n'
        )
    return "\n".join(html_secs)


def render_blocks(text):
    lines = text.split("\n")
    out, i = [], 0
    while i < len(lines):
        line = lines[i]
        if not line.strip():
            i += 1; continue
        # 子標題 ### / #### / … → <h3>…<h6>（與 h2 一致支援 " · " 中英拆分）
        hm = re.match(r"^(#{3,6})\s+(.*\S)\s*$", line.strip())
        if hm:
            lvl = len(hm.group(1)); htxt = hm.group(2).strip()
            if " · " in htxt:
                zh, en = htxt.split(" · ", 1)
                htxt = f'{inline(zh.strip())} <span class="en">· {inline(en.strip())}</span>'
            else:
                htxt = inline(htxt)
            out.append(f'      <h{lvl}>{htxt}</h{lvl}>')
            i += 1; continue
        # fenced div: ::: en / ::: src
        m = re.match(r"^::: (\w+)\s*$", line.strip())
        if m:
            kind = m.group(1); buf = []; i += 1
            while i < len(lines) and lines[i].strip() != ":::":
                buf.append(lines[i]); i += 1
            i += 1  # 跳過結尾 :::
            content = inline("\n".join(buf).strip())
            if kind == "en":
                out.append(f'      <p class="en">{content}</p>')
            elif kind == "src":
                out.append(f'      <div class="src">{content}</div>')
            else:
                out.append(f'      <div class="{kind}">{content}</div>')
            continue
        # 表格
        if line.strip().startswith("|") and i + 1 < len(lines) and re.match(r"^\s*\|[-\s|:]+\|\s*$", lines[i+1]):
            tb = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                tb.append(lines[i]); i += 1
            out.append(render_table(tb)); continue
        # 原始 HTML 區塊穿透(以 < 開頭,如擷取保留的 <table>/<pre>/<p>…):
        # 收到對應收尾標籤為止(允許區塊內空行,如含空行的 <pre> 程式碼)
        if line.lstrip().startswith("<"):
            tagm = re.match(r"\s*<(\w+)", line)
            tag = tagm.group(1).lower() if tagm else ""
            closer = f"</{tagm.group(1)}>" if tagm else None
            # 程式碼區塊保留 [[ ]] 原文,其餘 raw HTML 區塊內的 wikilink 轉連結
            wl = (lambda s: s) if tag in ("pre", "code") else wikilink
            if closer and closer in line:          # 單行自閉
                out.append(wl(line)); i += 1; continue
            buf = [line]; i += 1
            while i < len(lines) and (closer is None or closer not in lines[i]):
                buf.append(lines[i]); i += 1
            if i < len(lines):
                buf.append(lines[i]); i += 1        # 收尾行
            # <details> 摺疊區塊:內文行跑 inline()(粗體/斜體/wikilink),
            # HTML 標籤行(<details>/<summary>/</details>)與空行原樣保留。
            # 修正:原本整塊只穿透 wikilink,導致 **粗體** 字面輸出。
            if tag == "details":
                out.append("\n".join(
                    b if (not b.strip() or b.lstrip().startswith("<")) else inline(b)
                    for b in buf
                )); continue
            out.append(wl("\n".join(buf))); continue
        # markdown 無序清單(連續 - / * 開頭)→ <ul><li>
        if re.match(r"^[-*]\s+", line.strip()):
            items = []
            while i < len(lines) and re.match(r"^[-*]\s+", lines[i].strip()):
                items.append(re.sub(r"^[-*]\s+", "", lines[i].strip())); i += 1
            out.append("      <ul>\n" +
                       "\n".join(f"        <li>{inline(x)}</li>" for x in items) +
                       "\n      </ul>")
            continue
        # 引用(連續 > 開頭)→ <blockquote>,多行以 <br> 接
        if line.strip().startswith(">"):
            q = []
            while i < len(lines) and lines[i].strip().startswith(">"):
                q.append(re.sub(r"^>\s?", "", lines[i].strip())); i += 1
            out.append(f'      <blockquote>{"<br>".join(inline(x) for x in q)}</blockquote>')
            continue
        # fenced code block: ```lang ... ```
        if line.strip().startswith("```"):
            lang = line.strip()[3:].strip()
            buf = []; i += 1
            while i < len(lines) and not lines[i].strip().startswith("```"):
                buf.append(lines[i]); i += 1
            i += 1  # skip closing ```
            code = html.escape("\n".join(buf))
            cls = f' class="language-{lang}"' if lang else ""
            out.append(f'      <pre><code{cls}>{code}</code></pre>')
            continue
        # 一般段落(連續非空行到空行為止)
        buf = []
        while i < len(lines) and lines[i].strip() and not lines[i].strip().startswith((":::", "|", "-", "*", ">", "<", "`")):
            buf.append(lines[i]); i += 1
        if not buf:   # 單一特殊字元開頭但未被上面接到,保險:原樣一行
            buf = [lines[i]]; i += 1
        out.append(f'      <p>{inline(chr(10).join(buf))}</p>')
    return "\n".join(out) + "\n"


def build_card(md_path):
    meta, body = parse_frontmatter(open(md_path, encoding="utf-8").read())
    page = CARD_TMPL.format(
        title_short=meta.get("title_short", meta["title"]),
        title=inline(meta["title"]),
        title_en=inline(meta.get("title_en", "")),
        summary=inline(meta.get("summary", "")),
        summary_en=inline(meta.get("summary_en", "")),
        sections=render_body(body),
    )
    return meta, page


def main(argv):
    cards_dir = argv[0] if argv else os.path.join(ROOT, "cards")
    out_dir = argv[1] if len(argv) > 1 else os.path.join(ROOT, "out")
    les_dir = os.path.join(out_dir, "lessons")
    os.makedirs(les_dir, exist_ok=True)
    index = []
    def _idkey(fn):
        # 依卡片開頭的數字 id 排序(數字序,非字典序)→ 100+ 的卡才會排在 10 之後、接在末尾
        head = fn.split("-", 1)[0]
        return (int(head) if head.isdigit() else 10**9, fn)
    for fn in sorted(os.listdir(cards_dir), key=_idkey):
        if not fn.endswith(".md"):
            continue
        meta, page = build_card(os.path.join(cards_dir, fn))
        out = os.path.join(les_dir, f'{meta["id"]}-{meta["slug"]}.html')
        open(out, "w", encoding="utf-8").write(page)
        index.append({k: meta.get(k, "") for k in
                      ("id", "slug", "title", "title_en", "summary", "summary_en", "tag")})
        print("built", os.path.relpath(out, ROOT))
    # content/lessons.js 索引
    os.makedirs(os.path.join(out_dir, "content"), exist_ok=True)
    js = ("// 由 build.py 從 cards/*.md 生成,勿手改。\nconst LESSONS = " +
          json.dumps(index, ensure_ascii=False, indent=2) + ";\n")
    open(os.path.join(out_dir, "content", "lessons.js"), "w", encoding="utf-8").write(js)
    print("built content/lessons.js  (%d cards)" % len(index))
    # content/lesson-count.txt:權威篇數(=卡片數),供 stats workflow 自動帶出 GC_EXPECT_COUNT,
    # 免得增刪課程時忘了手改 .github/workflows/stats.yml。生成檔,勿手改。
    cnt_path = os.path.join(out_dir, "content", "lesson-count.txt")
    open(cnt_path, "w", encoding="utf-8").write("%d\n" % len(index))
    print("built content/lesson-count.txt  (%d)" % len(index))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
