# aima-viz — vendored AIMA visualizations

Interactive AIMA visualizations vendored (built static) into this site so the
lesson embeds stay permanent and don't depend on an external host.

- **Source:** [jsurrea/aima-visualizations](https://github.com/jsurrea/aima-visualizations) — MIT License (© 2026 Sebastian Urrea). Full license: `LICENSE-jsurrea`.
- **Vendored from commit:** `0613b30` (2026-12-07).
- **chapter-01/** — "Introduction" (§1.1–1.5: four approaches, foundations, AI timeline, agent loop, state of the art, risks & value alignment). Built from `chapter-01-introduction/` with:
  ```
  npm install
  npx vite build --base=/acrobuster-lessons/aima-viz/chapter-01/
  ```
  Embedded by `cards/56-aima-ch01-rational-agent.md`.
- **chapter-02/** — "Intelligent Agents" (§2.2–2.4: rationality & performance measures, PEAS builder, environment properties, agent-type explorer, simple-reflex vs model-based vacuum world). Built from `chapter-02-agents/` with `npx vite build --base=/acrobuster-lessons/aima-viz/chapter-02/`. Embedded by `cards/57-aima-ch02-intelligent-agents.md`.
- **chapter-04/** — "Search in Complex Environments" (§4.1–4.5: hill climbing, simulated annealing, genetic algorithm, local beam, gradient descent, AND-OR search, sensorless belief states, online DFS, LRTA*). Built from `chapter-04-search-complex/` with `npx vite build --base=/acrobuster-lessons/aima-viz/chapter-04/`. Embedded by `cards/95-aima-ch04-complex-search.md`.
- **chapter-03/** — "Solving Problems by Searching" (§3.1–3.6). Built from `chapter-03-search/` with:
  ```
  npm install
  npx vite build --base=/acrobuster-lessons/aima-viz/chapter-03/
  ```
  The `--base` must match the GitHub Pages path so the absolute asset URLs resolve.
  Embedded by `cards/94-aima-ch03-search.md`.

This is third-party open-source content, **not** this site author's original work; it is
included under the MIT license with attribution retained.
