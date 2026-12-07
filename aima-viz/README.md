# aima-viz — vendored AIMA visualizations

Interactive AIMA visualizations vendored (built static) into this site so the
lesson embeds stay permanent and don't depend on an external host.

- **Source:** [jsurrea/aima-visualizations](https://github.com/jsurrea/aima-visualizations) — MIT License (© 2026 Sebastian Urrea). Full license: `LICENSE-jsurrea`.
- **Vendored from commit:** `0613b30` (2026-12-07).
- **chapter-03/** — "Solving Problems by Searching" (§3.1–3.6). Built from `chapter-03-search/` with:
  ```
  npm install
  npx vite build --base=/acrobuster-lessons/aima-viz/chapter-03/
  ```
  The `--base` must match the GitHub Pages path so the absolute asset URLs resolve.
- Embedded by `cards/94-aima-ch03-search.md` via an `<iframe>` pointing at `/acrobuster-lessons/aima-viz/chapter-03/`.

This is third-party open-source content, **not** this site author's original work; it is
included under the MIT license with attribution retained.
