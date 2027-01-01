/* aima-viz/i18n.js — runtime 中/EN overlay for the vendored jsurrea AIMA visualizations.
 * Not part of the upstream MIT app; added by acrobuster-lessons to present the
 * English interactive animations bilingually without forking the React source.
 *
 * Each vendored chapter page sets `window.AIMA_I18N = { "<normalized english>": "中文", ... }`
 * (see chapter-XX/i18n-dict.js), then loads this script. We walk the rendered text
 * nodes and swap English→中文 (or restore) on toggle, re-applying on React re-renders
 * via a MutationObserver. We only ever edit an existing text node's value in place
 * (never add/remove nodes), which is safe against React's reconciliation.
 */
(function () {
  "use strict";
  var DICT = window.AIMA_I18N || {};
  var KEY = "aima-viz-lang";
  var lang = localStorage.getItem(KEY) || "zh"; // default: 中文
  var orig = new WeakMap(); // textNode -> original english string
  var applying = false; // ignore our own mutations

  // long keys (for substring replacement inside concatenated prose nodes),
  // sorted longest-first so the greediest match wins.
  var LONG_KEYS = Object.keys(DICT)
    .filter(function (k) { return k.length >= 15; })
    .sort(function (a, b) { return b.length - a.length; });

  function norm(s) {
    // decode common entities + collapse whitespace so DOM text matches source JSX
    return (s || "")
      .replace(/ /g, " ")
      .replace(/&amp;/g, "&")
      .replace(/\s+/g, " ")
      .trim();
  }

  function translateNode(node) {
    var cur = node.nodeValue;
    if (cur == null) return;
    var en = orig.has(node) ? orig.get(node) : cur;
    if (lang === "en") {
      if (orig.has(node) && node.nodeValue !== en) node.nodeValue = en;
      return;
    }
    // lang === zh
    var key = norm(en);
    if (!key) return;
    var out = DICT[key]; // 1) whole-node exact match
    if (out == null && key.length >= 15) {
      // 2) substring replacement for concatenated prose (long keys only)
      var tmp = key, changed = false;
      for (var i = 0; i < LONG_KEYS.length; i++) {
        var lk = LONG_KEYS[i];
        if (tmp.indexOf(lk) !== -1) {
          tmp = tmp.split(lk).join(DICT[lk]);
          changed = true;
        }
      }
      if (changed) out = tmp;
    }
    if (out != null && node.nodeValue !== out) {
      if (!orig.has(node)) orig.set(node, en);
      node.nodeValue = out;
    }
  }

  function walk(root) {
    if (!root) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n;
    var batch = [];
    while ((n = w.nextNode())) {
      // skip our own UI + script/style text
      var p = n.parentNode;
      if (!p) continue;
      var tag = p.nodeName;
      if (tag === "SCRIPT" || tag === "STYLE") continue;
      if (p.closest && p.closest("#aima-lang-toggle")) continue;
      batch.push(n);
    }
    batch.forEach(translateNode);
  }

  var pending = null;
  function schedule() {
    if (pending) return;
    pending = requestAnimationFrame(function () {
      pending = null;
      applying = true;
      try { walk(document.getElementById("root") || document.body); }
      finally { applying = false; }
    });
  }

  function observe() {
    var target = document.getElementById("root") || document.body;
    var mo = new MutationObserver(function (muts) {
      if (applying) return;
      for (var i = 0; i < muts.length; i++) {
        if (muts[i].addedNodes.length || muts[i].type === "characterData") {
          schedule();
          return;
        }
      }
    });
    mo.observe(target, { childList: true, characterData: true, subtree: true });
  }

  function makeToggle() {
    var btn = document.createElement("button");
    btn.id = "aima-lang-toggle";
    function label() { return lang === "zh" ? "EN" : "中"; }
    function title() { return lang === "zh" ? "Switch to English" : "切換中文"; }
    btn.textContent = label();
    btn.title = title();
    btn.setAttribute("aria-label", "Toggle language 中/EN");
    btn.style.cssText =
      "position:fixed;top:12px;right:12px;z-index:99999;" +
      "font:700 15px/1 'Inter',system-ui,sans-serif;" +
      "padding:9px 14px;border-radius:999px;border:2px solid #182046;" +
      "background:#34C759;color:#182046;cursor:pointer;" +
      "box-shadow:0 2px 8px rgba(0,0,0,.35);";
    btn.addEventListener("click", function () {
      lang = lang === "zh" ? "en" : "zh";
      localStorage.setItem(KEY, lang);
      btn.textContent = label();
      btn.title = title();
      schedule();
    });
    document.body.appendChild(btn);
  }

  // Vendored KaTeX display formulas (and the joint-distribution table) have a
  // fixed intrinsic width and, on narrow/phone viewports, overflow their card and
  // push the whole page wider than the screen (horizontal "跑版"). KaTeX never
  // line-wraps math, so the fix is to let each formula / table scroll inside its
  // own box instead of stretching the layout. Injected here so every chapter gets
  // it without touching the upstream React bundle.
  function injectResponsiveCss() {
    if (document.getElementById("aima-viz-responsive-css")) return;
    var css =
      ".katex-display{overflow-x:auto;overflow-y:hidden;max-width:100%}" +
      ".katex-display>.katex{white-space:nowrap}" +
      "#root table{display:block;overflow-x:auto;max-width:100%}";
    var s = document.createElement("style");
    s.id = "aima-viz-responsive-css";
    s.textContent = css;
    document.head.appendChild(s);
  }

  function boot() {
    injectResponsiveCss();
    makeToggle();
    observe();
    // initial pass (React may still be mounting; schedule a few retries)
    schedule();
    var tries = 0;
    var iv = setInterval(function () {
      schedule();
      if (++tries >= 12) clearInterval(iv); // ~ up to a few seconds
    }, 250);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
