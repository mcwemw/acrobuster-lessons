"""Hermetic pytest for suggest_crossref (P1 gate logic + cache + RRF).

No ollama / no corpus.db dependency: stub embed + monkeypatched bm25_ranked.
Covers Design-Review-required cases: R1 threshold boundary, R2 top-K, R3 no
shared concept, R4 title mapping, R5 NO SUGGESTION, RRF duplicate-slug dedup,
human-link protection, model-version cache invalidation.
"""
import os, sys, importlib
HERE = os.path.dirname(os.path.abspath(__file__))
BUILD = os.path.dirname(HERE)
sys.path.insert(0, BUILD)
import suggest_crossref as sc

VEC = {"ALPHA": [1.0, 0.0, 0.0], "NEAR": [0.8, 0.6, 0.0], "FAR": [0.0, 1.0, 0.0]}


def stub_embed(text):
    for k, v in VEC.items():
        if k in text:
            return list(v)
    return [0.0, 0.0, 1.0]


def _write(root, rel, fm, body="內文 content"):
    p = os.path.join(root, rel)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, "w", encoding="utf-8").write("---\n" + fm + "\n---\n" + body + "\n")


def make_corpus(tmp):
    # target note; a near card (same tag); a near note (same tag); an off-topic card
    _write(tmp, "notes_md/2026-01-01_target.md",
           'date: 2026-01-01\ntag: RAG\ntitle: ALPHA target faithfulness\nsource: X')
    _write(tmp, "cards/01-lesson-one.md",
           'id: "01"\nslug: lesson-one\ntag: RAG\ntitle: ALPHA lesson one\nsummary: faithfulness')
    _write(tmp, "notes_md/2026-01-02_note-two.md",
           'date: 2026-01-02\ntag: RAG\ntitle: ALPHA note two\nsource: X')
    _write(tmp, "cards/02-off-topic.md",
           'id: "02"\nslug: off-topic\ntag: 軟體工程\ntitle: NEAR zeta eta theta\nsummary: zeta')
    docs = sc.load_docs(root=tmp)
    cache = {"_meta": {}, "docs": {es: {"vec": stub_embed(d["text"]), "hash": d["hash"]}
                                   for es, d in docs.items()}}
    return docs, cache


# ---- pure gate logic ----
def _doc(tag, concepts):
    return {"tag": tag, "concepts": set(concepts)}


def test_r1_threshold_boundary():
    t = _doc("RAG", {"x"}); c = _doc("RAG", {"x"})
    assert sc.gate(t, c, 0.55, 0, tau=0.55)[0] is True      # == τ passes (cos<τ rejects)
    ok, why = sc.gate(t, c, 0.5499, 0, tau=0.55)
    assert ok is False and why.startswith("R1")


def test_r2_topk():
    t = _doc("RAG", {"x"}); c = _doc("RAG", {"x"})
    assert sc.gate(t, c, 0.9, sc.TOPK_FUSE - 1, topk=sc.TOPK_FUSE)[0] is True
    ok, why = sc.gate(t, c, 0.9, sc.TOPK_FUSE, topk=sc.TOPK_FUSE)
    assert ok is False and why.startswith("R2")


def test_r3_no_shared_concept():
    t = _doc("RAG", {"alpha"}); c = _doc("軟體工程", {"zeta"})
    ok, why = sc.gate(t, c, 0.9, 0)
    assert ok is False and why.startswith("R3")
    # shared tag rescues R3
    assert sc.gate(_doc("RAG", {"a"}), _doc("RAG", {"b"}), 0.9, 0)[0] is True
    # shared concept word rescues R3
    assert sc.shared_concept(_doc("RAG", {"faith"}), _doc("其他", {"faith"})) is True


def test_rrf_duplicate_slug_dedup():
    cos_rank = [("a", 0.9), ("b", 0.8)]
    bm_rank = [("a", 1.0), ("c", 2.0)]          # 'a' in both paths
    fused = sc.rrf_fuse(cos_rank, bm_rank, C=60)
    assert set(fused) == {"a", "b", "c"}          # single key per slug
    assert fused["a"] == 1.0 / 60 + 1.0 / 60      # merged, not duplicated
    assert fused["b"] == 1.0 / 61 and fused["c"] == 1.0 / 61  # single-path hits kept


# ---- cache model identity ----
def test_cache_invalidation_on_model_change():
    idA = {"name": "bge-m3:latest", "digest": "AAAA"}
    metaA = {"cache_version": sc.CACHE_VERSION, "model": "bge-m3:latest", "digest": "AAAA", "dim": 3}
    assert sc.cache_is_valid(metaA, idA, dim=3) is True
    assert sc.cache_is_valid(metaA, {"name": "bge-m3:latest", "digest": "BBBB"}) is False  # digest change
    assert sc.cache_is_valid(metaA, {"name": "other", "digest": "AAAA"}) is False          # model change
    assert sc.cache_is_valid({**metaA, "cache_version": 1}, idA) is False                   # schema bump
    assert sc.cache_is_valid({}, idA) is False


# ---- end-to-end suggest (stub embed, bm25 monkeypatched off) ----
def test_suggest_split_and_human_link_protection(tmp_path, monkeypatch):
    monkeypatch.setattr(sc, "bm25_ranked", lambda terms, excl: [])
    docs, cache = make_corpus(str(tmp_path))
    docs["target"]["links"].add("note-two")                 # author already linked note-two
    res = sc.suggest("target", k=5, docs=docs, cache=cache)
    card_slugs = [es for es, _, _ in res["cards"]]
    note_slugs = [es for es, _, _ in res["notes"]]
    assert "01-lesson-one" in card_slugs                     # near card surfaces (emit=NN-slug)
    assert "02-off-topic" not in card_slugs                  # R3 rejects off-topic card
    assert "note-two" not in note_slugs                      # human-link protection: excluded
    assert res["notes"] == []                                # only near note was linked → empty


def test_r4_title_mapping(tmp_path, monkeypatch):
    monkeypatch.setattr(sc, "bm25_ranked", lambda terms, excl: [])
    docs, cache = make_corpus(str(tmp_path))
    res = sc.suggest("target", k=5, docs=docs, cache=cache)
    out = sc._fmt(res, docs)
    # label must be the TARGET PAGE's own title, never a generated description
    assert "[[01-lesson-one|" in out
    assert docs["01-lesson-one"]["title"][:16] in out


def test_r5_no_suggestion(tmp_path, monkeypatch):
    monkeypatch.setattr(sc, "bm25_ranked", lambda terms, excl: [])
    docs, cache = make_corpus(str(tmp_path))
    # link away every near candidate → nothing passes → NO SUGGESTION, no backfill
    docs["target"]["links"].update({"01-lesson-one", "note-two"})
    res = sc.suggest("target", k=5, docs=docs, cache=cache)
    assert res["cards"] == [] and res["notes"] == []
    assert "NO SUGGESTION" in sc._fmt(res, docs)
