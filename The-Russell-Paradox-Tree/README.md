# The Russell Paradox Tree

<!-- Game-first README. scaffold.js wrote this skeleton; Stage 3 fills the placeholders
     and Stage 6 re-checks the counted totals against the frozen build. The engine README
     is kept verbatim below for attribution. -->

**The Russell Paradox Tree** is an incremental game built on [The Modding Tree](https://github.com/Acamaeda/The-Modding-Tree) v2.7.

**Play:** open `index.html` in a browser — no build step. A local static server is optional
(`npx http-server .`, `python -m http.server`); after edits prefer the no-store server
(`node tools/serve.js`, copied with the harness) so the browser never serves stale mod files.

**Saving:** autosaves to localStorage under the save key derived from `modInfo.id = "the-russell-paradox-tree-1vna1e"`.
Never change the id — changing it erases every save.

**One-line design:** Climb naive set theory's hierarchy — element → set → power set → class →
type — buying ×n multipliers, until the final milestone chain resolves Russell's paradox (R ∉ R).
Every one of the 50 upgrades and 20 milestones is a ×n multiplier on a named zone (production,
prestige gain, or cost); there are deliberately no challenges, buyables, or achievements.
Bilingual (default English; the language toggle lives in the Settings panel), ~2.5–4 h to win.

**Content totals** (counted from the frozen build; cross-checked against the Stage-6 simulator
report, which buys 50/50 upgrades and earns 18/20 milestones at the endgame line):

| Layers | Upgrades | Milestones | Challenges | Buyables | Achievements |
|---|---|---|---|---|---|
| 5 | 50 | 20 | 0 | 0 | 0 |

**Where things live:**

| Path | Role |
|---|---|
| `js/mod.js` | economy root: getPointGen, isEndgame, displayThings, winText |
| `js/layers-el.js` … `js/layers-typ.js` | one file per layer (el / set / pset / cls / typ, rows 0–4), each in `modInfo.modFiles` |
| `js/tree.js` | tree-node layout (the 5 rows) |
| `js/tuning.js` | every pacing constant — the game and tools/simulate.js read one object; also the ×n zone math (`zoneProduct`/`zoneLines`/`globalZones`) |
| `js/technical/systemComponents.js` | engine component templates + the Settings-panel language toggle row (sanctioned T2 channel) |
| `tools/` | `smoke.js` (load-time, pass A fresh + pass B maximal save) · `simulate.js` (pacing measurement — the sole pacing authority) · `dom-audit.js` / `grid-audit.js` (rendering audits) · `save-at-typ.js` (one-step endgame save injection) · `serve.js` (no-store dev server) |
| `design-brief.md` | the design contract this build implements (§11 sim retune ledger, §12 browser fixes, §13 full-bug-audit findings) |

## The Modding Tree (engine)

# The-Modding-Tree

An incremental game engine based on The Prestige Tree. It still requires programming knowledge, but it's mostly pretty easy things and copy/pasting.

[Look here for a tutorial on getting started with modding with TMT](docs/tutorials/getting-started.md)

You can look in the [documentation](docs/!general-info.md) for more information on how it all works, or look at the code in [layers.js](js/layers.js) to see what it all looks like.
