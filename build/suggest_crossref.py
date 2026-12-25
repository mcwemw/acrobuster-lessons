#!/usr/bin/env python3
"""引經據典 candidate suggester (READ-ONLY, machine-in-the-loop P1).

為一篇筆記/卡片,從全語料(cards/*.md + notes_md/*.md)找**候選**交叉引用。
只印候選,**絕不改任何 .md、不改 notes.html、不 commit/push/publish**。
人(Emma)核可後才把 [[slug]] 寫進 md(另一步,非此腳本)。

設計依 deliverables/acrobuster-crossref-design.md,滿足 Design Review CONDITIONAL PASS 三修正:
  1. embedding cache 記 **模型身分**(name+digest+dim)→ 模型變更自動整批失效。
  2. BM25 **實接** corpus_db.py 的 FTS5(不維護第二套近似);與 bge-m3 cosine 做 RRF。
  3. R1–R5 為**確定性可測閘門**;候選不足回 NO SUGGESTION,不補足。

寫入副作用(皆為衍生索引,非來源、非發佈;建議 gitignore):
  - build/.crossref_vecs.json  (embedding 快取)
  - build/corpus.db            (corpus_db 的 FTS5 索引)

用法:
  python build/suggest_crossref.py suggest <slug> [-n 5] [--tau 0.55]
  python build/suggest_crossref.py embed        # 僅(重)建 embedding 快取
  slug:筆記=檔名去日期前綴(ragas);卡片=frontmatter slug(ai-loop-discipline)。
"""
import os, re, sys, json, math, glob, hashlib, sqlite3, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import corpus_db  # collect/plain/build/DB — 同源 FTS5

ROOT = os.path.dirname(HERE)
CACHE = os.path.join(HERE, ".crossref_vecs.json")
OLLAMA = os.environ.get("OLLAMA_HOST", "http://localhost:11434")
MODEL = os.environ.get("CROSSREF_EMBED_MODEL", "bge-m3:latest")
CACHE_VERSION = 2
TAU_COS = 0.55          # R1 下限
TOPK_FUSE = 25          # R2:RRF 融合後納入 gate 的上限
RRF_C = 60

NOTE_DATE = re.compile(r"^\d{4}-\d{2}-\d{2}[_-]")


# ---------- model identity (cache invalidation 用) ----------
def model_identity():
    """從 ollama 取 {name,digest,modified_at};失敗 fail-loud(不靜默沿用舊 cache)。"""
    req = urllib.request.Request(OLLAMA + "/api/tags")
    with urllib.request.urlopen(req, timeout=30) as r:
        data = json.load(r)
    for m in data.get("models", []):
        if m["name"] == MODEL:
            return {"name": m["name"], "digest": m.get("digest", ""),
                    "modified_at": m.get("modified_at", "")}
    raise RuntimeError(f"ollama 無模型 {MODEL}(先 `ollama pull {MODEL}`)。")


def embed(text):
    req = urllib.request.Request(
        OLLAMA + "/api/embeddings",
        data=json.dumps({"model": MODEL, "prompt": text}).encode(),
        headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=180) as r:
        return json.load(r)["embedding"]


# ---------- doc model (raw md:連結抽取要原文,不能用 corpus_db 的 plain) ----------
def parse_fm(text):
    meta, body = {}, text
    m = re.match(r"^---\n(.*?)\n---\n(.*)$", text, re.S)
    if m:
        body = m.group(2)
        for line in m.group(1).splitlines():
            mm = re.match(r"^([A-Za-z_]+):\s*(.*)$", line)
            if mm:
                meta[mm.group(1)] = mm.group(2).strip().strip('"\'')
    return meta, body


def norm_link(tok):
    """[[06-ai-loop-discipline|..]] / [[ragas|..]] → 正規化成 emit slug 以供排除比對。"""
    tok = tok.split("|")[0].strip()
    return re.sub(r"^\d+-", "", tok)          # 去 card 連結的 NN- 前綴


def emit_slug(fn_stem, typ):
    return NOTE_DATE.sub("", fn_stem) if typ == "note" else fn_stem


def concept_tokens(text):
    """確定性『概念詞』集合:長度≥2 的英數詞 + 連續 CJK 2-gram。供 R3 最低相關性檢查。"""
    toks = set(w.lower() for w in re.findall(r"[A-Za-z0-9][A-Za-z0-9\-]{1,}", text))
    cjk = re.findall(r"[一-鿿]{2,}", text)
    for run in cjk:
        for i in range(len(run) - 1):
            toks.add(run[i:i + 2])            # 2-gram,擋「相似但無共詞」
    return toks


def load_docs(root=None):
    root = root or ROOT
    docs = {}
    specs = [("card", os.path.join(root, "cards", "*.md")),
             ("note", os.path.join(root, "notes_md", "*.md"))]
    for typ, pat in specs:
        for path in sorted(glob.glob(pat)):
            raw = open(path, encoding="utf-8").read()
            meta, body = parse_fm(raw)
            stem = os.path.basename(path)[:-3]
            es = emit_slug(stem, typ)
            if es in docs:
                raise ValueError(f"emit-slug 碰撞 '{es}':{docs[es]['path']} vs {path}"
                                 "(改檔名/slug;fail-loud 不自動改)。")
            slug_fm = meta.get("slug", stem) if typ == "card" else es
            links = {norm_link(t) for t in re.findall(r"\[\[([^\]]+)\]\]", body)}
            text = " ".join(filter(None, [
                meta.get("title", ""), meta.get("title_en", ""),
                meta.get("summary", ""), meta.get("summary_en", ""),
                corpus_db.plain(body)]))
            text = re.sub(r"\s+", " ", text).strip()[:1600]
            short = " ".join(filter(None, [meta.get("title", ""), meta.get("title_en", ""),
                                           meta.get("summary", ""), meta.get("source", "")]))
            docs[es] = {
                "type": typ, "emit": es, "slug_fm": slug_fm,
                "title": re.sub(r"\s+", " ", meta.get("title", es)).strip(),
                "tag": meta.get("tag", "未分類"),
                "links": links, "text": text,
                "concepts": concept_tokens(short or text),
                "path": path, "mtime": os.path.getmtime(path),
                "hash": hashlib.sha1(text.encode()).hexdigest(),
            }
    return docs


# ---------- embedding cache(含模型身分;模型變更→整批失效) ----------
def load_cache():
    if os.path.exists(CACHE):
        try:
            return json.load(open(CACHE))
        except Exception:
            pass
    return {"_meta": {}, "docs": {}}


def cache_is_valid(meta, ident, dim=None):
    """確定性 invalidation 判斷(可單測)。"""
    return bool(meta) and meta.get("cache_version") == CACHE_VERSION \
        and meta.get("model") == ident.get("name") \
        and meta.get("digest") == ident.get("digest") \
        and (dim is None or meta.get("dim") == dim)


def build_cache(docs, embed_fn=embed, ident=None):
    ident = ident or model_identity()
    cache = load_cache()
    valid = cache_is_valid(cache.get("_meta", {}), ident)
    old = cache.get("docs", {}) if valid else {}
    if not valid and cache.get("_meta"):
        print(f"⟳ cache invalidated(模型/版本變更:{cache['_meta'].get('model')}@{cache['_meta'].get('digest','')[:12]}"
              f" → {ident['name']}@{ident.get('digest','')[:12]})→ 整批重嵌")
    out, n_new, dim = {}, 0, None
    for es, d in docs.items():
        prev = old.get(es)
        if prev and prev.get("hash") == d["hash"] and prev.get("vec"):
            out[es] = prev
        else:
            out[es] = {"hash": d["hash"], "mtime": d["mtime"], "vec": embed_fn(d["text"])}
            n_new += 1
        dim = len(out[es]["vec"])
    blob = {"_meta": {"cache_version": CACHE_VERSION, "model": ident["name"],
                      "digest": ident.get("digest", ""), "modified_at": ident.get("modified_at", ""),
                      "dim": dim, "options": {"endpoint": "/api/embeddings", "prompt_only": True}},
            "docs": out}
    json.dump(blob, open(CACHE, "w"))
    print(f"embedded {len(out)} docs ({n_new} new/changed, dim={dim}) "
          f"model={ident['name']}@{ident.get('digest','')[:12]} → {os.path.basename(CACHE)}")
    return blob


# ---------- similarity + BM25(FTS5 實接)+ RRF ----------
def cos(a, b):
    s = sum(x * y for x, y in zip(a, b))
    na = math.sqrt(sum(x * x for x in a)); nb = math.sqrt(sum(y * y for y in b))
    return s / (na * nb) if na and nb else 0.0


def fts_terms(text, cap=30):
    toks, seen = [], set()
    for w in re.findall(r"[A-Za-z0-9一-鿿]{2,}", text):
        wl = w.lower()
        if wl not in seen:
            seen.add(wl); toks.append(w)
        if len(toks) >= cap:
            break
    return toks


def bm25_ranked(terms, exclude_corpus_slugs):
    """實接 corpus_db FTS5;回 [(corpus_slug, score)] 依 BM25(title-weighted, lower=better)。"""
    if not os.path.exists(corpus_db.DB):
        corpus_db.build()
    con = sqlite3.connect(corpus_db.DB)
    q = " OR ".join(f'"{t}"' for t in terms)
    if not q:
        con.close(); return []
    try:
        rows = con.execute(
            "SELECT f.slug, bm25(fts,0.0,2.0,10.0,5.0,1.0) AS score "
            "FROM fts f WHERE fts MATCH ? ORDER BY score LIMIT 200", [q]).fetchall()
    except sqlite3.OperationalError:
        con.close(); return []
    con.close()
    return [(s, sc) for s, sc in rows if s not in exclude_corpus_slugs]


def rrf_fuse(cos_rank, bm_rank, C=RRF_C):
    """Reciprocal Rank Fusion。以 emit-slug 為鍵累加 → 跨路自動去重。"""
    fused = {}
    for r, (s, _) in enumerate(cos_rank):
        fused[s] = fused.get(s, 0.0) + 1.0 / (C + r)
    for r, (s, _) in enumerate(bm_rank):
        fused[s] = fused.get(s, 0.0) + 1.0 / (C + r)
    return fused


# ---------- R1–R5 gates(確定性,可單測)----------
def shared_concept(a, b):
    """R3 最低相關性:共享 tag 或共享概念詞。注意:這不是『語意關聯已證明』,只是下限。"""
    if a["tag"] == b["tag"]:
        return True
    return len(a["concepts"] & b["concepts"]) > 0


def gate(target, cand, cos_val, rank, tau=TAU_COS, topk=TOPK_FUSE):
    """回 (accept: bool, reason: str)。"""
    if cos_val < tau:
        return False, f"R1 cos {cos_val:.3f}<{tau}"
    if rank >= topk:
        return False, f"R2 rank {rank}>=topK {topk}"
    if not shared_concept(target, cand):
        return False, "R3 無共享 tag/概念詞"
    return True, "pass"


# ---------- suggest ----------
def suggest(slug, k=5, tau=TAU_COS, docs=None, cache=None, embed_fn=embed, ident=None):
    docs = docs if docs is not None else load_docs()
    if slug not in docs:
        raise KeyError(f"找不到 slug '{slug}'(筆記去日期前綴;卡片用 frontmatter slug)。")
    cache = cache if cache is not None else build_cache(docs, embed_fn=embed_fn, ident=ident)
    vecs = cache["docs"]
    tgt = docs[slug]; tv = vecs[slug]["vec"]
    # 排除:自己 + 已連(R:人工連結保護)——在排名前先移除
    pool = {es: d for es, d in docs.items()
            if es != slug and es not in tgt["links"]}
    cos_rank = sorted(((es, cos(tv, vecs[es]["vec"])) for es in pool),
                      key=lambda x: -x[1])
    cosd = dict(cos_rank)
    excl_corpus = {docs[slug]["path"]}  # placeholder; bm25 excludes by corpus slug below
    # corpus slug = 檔名 stem(note 帶日期);建反查
    corpus_of = {es: os.path.basename(d["path"])[:-3] for es, d in docs.items()}
    emit_of = {v: kk for kk, v in corpus_of.items()}
    exclude_cs = {corpus_of[slug]} | {corpus_of[es] for es in tgt["links"] if es in corpus_of}
    bm = bm25_ranked(fts_terms(tgt["text"]), exclude_cs)
    bm_rank = [(emit_of[cs], sc) for cs, sc in bm if cs in emit_of and emit_of[cs] in pool]
    fused = rrf_fuse(cos_rank, bm_rank)
    # 分型後各自排名(Card/Note 各一套 top-N);R2 的 rank = 型內排名,
    # 避免 notes 把 lessons 擠出全域 top-K(notes↔notes 相似度天然高於 notes↔cards)。
    by_type = {"card": [], "note": []}
    for es, fscore in sorted(fused.items(), key=lambda x: -x[1]):
        by_type[docs[es]["type"]].append((es, fscore))
    buckets = {"card": [], "note": []}
    audit = []
    for typ, lst in by_type.items():
        for rank, (es, fscore) in enumerate(lst):
            cand = docs[es]; cv = cosd.get(es, 0.0)
            ok, reason = gate(tgt, cand, cv, rank, tau)
            audit.append({"emit": es, "type": typ, "cos": round(cv, 3),
                          "rrf": round(fscore, 5), "rank_in_type": rank,
                          "accept": ok, "reason": reason})
            if ok and len(buckets[typ]) < k:
                buckets[typ].append((es, cv, fscore))
    return {"target": {"emit": slug, "type": tgt["type"], "title": tgt["title"],
                       "already_linked": sorted(tgt["links"])},
            "cards": buckets["card"], "notes": buckets["note"], "audit": audit}


def _fmt(res, docs):
    t = res["target"]
    out = [f"\n候選交叉引用 for [{t['type']}] {t['emit']} — 《{t['title']}》",
           f"(已連 {len(t['already_linked'])} 個已排除;cos=bge-m3 餘弦;R1τ+R2topK+R3共詞 閘門;只印不寫)"]
    for label, bucket in (("LESSONS (cards)", res["cards"]), ("NOTES", res["notes"])):
        out.append(f"\n── {label} ──")
        if not bucket:
            out.append("  NO SUGGESTION(無通過閘門的候選,不補足)")
            continue
        for es, cv, fs in bucket:
            d = docs[es]
            out.append(f"  cos {cv:.3f}  rrf {fs:.4f}  {es:34} {d['title'][:30]}")
    paste = [f"[[{es}|{docs[es]['title'][:16]}]]"
             for es, _, _ in (res["cards"] + res["notes"])][:4]
    if paste:
        out.append("\n人工挑選後貼回 md see_also(label=目標頁 title,R4 不生成描述):")
        out.append('  see_also: "' + " · ".join(paste) + '"')
    out.append("\n⚠️ 候選=語意相近 + 最低共詞,**不等於**引經關係已證明。採用前人工判斷(faithfulness 閘門=Emma)。")
    return "\n".join(out)


def main(argv):
    if not argv or argv[0] in ("-h", "--help"):
        print(__doc__); return 0
    cmd = argv[0]
    if cmd == "embed":
        build_cache(load_docs()); return 0
    if cmd == "suggest":
        if len(argv) < 2:
            sys.exit("用法: suggest <slug> [-n K] [--tau 0.55]")
        k, tau, rest = 5, TAU_COS, argv[1:]
        pos = [a for i, a in enumerate(rest)
               if rest[i-1] not in ("-n", "--tau") and a not in ("-n", "--tau")]
        if "-n" in rest:
            k = int(rest[rest.index("-n") + 1])
        if "--tau" in rest:
            tau = float(rest[rest.index("--tau") + 1])
        docs = load_docs()
        res = suggest(pos[0], k=k, tau=tau, docs=docs)
        print(_fmt(res, docs))
        return 0
    sys.exit(f"未知指令 {cmd}(suggest|embed)")


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
