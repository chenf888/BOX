# The Riemann Theorems Tree

**The Riemann Theorems Tree** is an idle incremental game built on [The Modding Tree](https://github.com/Acamaeda/The-Modding-Tree) v2.7, in which you turn raw mathematical insight into partial sums, learn to control positive and negative terms, build rearrangement machinery, study simply connected domains and holomorphic functions, construct normalized conformal maps, and finally assemble both proofs in a personal Riemann Atlas.

> **AI-assisted development note:** this mod was designed and implemented with AI assistance (spec-driven, with a static checker, load-time smoke harness, and a pacing simulator). The engine is TMT v2.7 with a few small, documented patches (boot loader, bilingual chrome labels, end-screen popup timer); see the attribution section below.

## Play

Open `index.html` in a browser — no build step. A local static server is optional
(`npx http-server .`, `python -m http.server`); after edits prefer the no-store server
(`node tools/serve.js`) so the browser never serves stale mod files.

The game is mostly AFK: passive generation is the core loop. You press prestige
buttons by hand when a layer is ready (there is no auto-prestige), buy upgrades and
consumable buyables to speed things up, and let the two proof branches run while you
step away. Offline progress accrues, capped at one hour.

- **Hotkeys** reset their layer from any tab: `p`, `1`–`4`, `q`, `w`, `e`, `r`, `s`, `m`, `a` (also listed on the info tab).
- **Ctrl- or Shift-click a buyable** to buy the maximum number of levels at once.
- Amounts are always written out in full (`1,000,000,000`), never in scientific notation.

Bilingual UI (Chinese / English) with English as the default; toggle it in the settings panel.

## Save

Autosaves to `localStorage` under the save key `the-riemann-theorems-tree-68s847`
(derived from `modInfo.id`). **Never change the id** — changing it erases every save.

## Content totals

| Main layers | Upgrades | Milestones | Buyables | Achievements | Challenges |
|---|---|---|---|---|---|
| 12 | 140 | 73 | 16 | 20 | 0 |

## Where things live

| Path | Role |
|---|---|
| `js/mod.js` | economy root: `getPointGen`, `isEndgame`, `displayThings`, `winText` |
| `js/layers/` | one file per main layer, each appended to `modInfo.modFiles` |
| `js/side_layers.js` | the achievements side layer (`a`, 20 achievements) |
| `js/helpers.js` | shared math: `geometricBuyMax`, reset sets, multipliers, display helpers, full-digit number display |
| `js/tuning.js` | every pacing constant — the game and `tools/simulate.js` read one object |
| `css/riemann-theme.css` | Riemann-themed palette and the `.reset` contrast rule |
| `tools/` | `smoke.js` (load-time harness), `simulate.js` (pacing), `contracts.test.js`, `serve.js` |

## Test status

- **Static checker:** 113 PASS, 14 WARN, 0 FAIL (all 14 WARNs are pre-accepted and documented in the design brief §9.1).
- **Load-time smoke:** 0 FAIL, 0 WARN (16 mod files, 13 layers loaded).
- **Contracts (`node tools/contracts.test.js`):** 24/24 — pacing maps, reset sets, multiplier wiring, buy-max arithmetic, the full-digit formatter (11 exact cases plus a 550-value digit sweep), and generated-layer guarantees (no double purchase, buy-max route, hotkey descriptions, no code-style text).
- **Pacing simulator:** greedy floor 26.25 h at dt = 1 (dt spread 26.8 / 26.25 / 33.8 h) on the tiered `requires` ladder (G450 + row-1 ×0.5 + endgame target 1e10); with no auto-prestige, a realistic AFK playthrough projects to roughly **1–3 days**, with each proof era unfolding over hours (row-1 ~2 h, row-2 ~2 h, row-3 ~5 h, final atlas era ~21 h).
- **Browser verification:** all lifecycle gates pass — boot (0 errors, canvas), endgame, localization, branch-aware reset isolation, offline cap, hard reset, language toggle, export/import — plus a post-delivery UI pass (layer subtab rows and prestige buttons) and a whole-game bug hunt on 2026-12-12 (design brief §13: full-digit display above 9e15, duplicate auto-upgrade purchases, a reachable Buy Max, multiplier readouts, the hotkey list, the end screen, bilingual engine chrome).

## Manual handoff checklist

1. `node tools/serve.js`, open `index.html`, console clean.
2. First prestige within minutes; hotkeys work (info tab lists them).
3. Upgrade and buyable effects visibly change numbers; Ctrl-click a buyable buys max.
4. Branch reset isolation matches the design (a branch reset must not wipe the other branch).
5. Save/reload, export/import, hard reset, offline cap, language toggle, and endgame all work.
6. NaN or blank page → consult the TMT-Skill `07` crash table and re-run static/smoke.

---

## The Modding Tree (engine)

# The-Modding-Tree

An incremental game engine based on The Prestige Tree. It still requires programming knowledge, but it's mostly pretty easy things and copy/pasting.

[Look here for a tutorial on getting started with modding with TMT](docs/tutorials/getting-started.md)

You can look in the [documentation](docs/!general-info.md) for more information on how it all works, or look at the code in [layers.js](js/layers.js) to see what it all looks like.
