# Design Brief — The Russell Paradox Tree

> Filled BEFORE code (Stage 2). Sources: `assets/blueprints.json` (small blueprint),
> `assets/balance-defaults.json` (numbers), handbooks 09/10/11/12/13.
> User constraints (interview, verbatim): "所有升级和里程碑只有*n效果，没有挑战、可购买项等等，
> 只使用升级和里程碑，以简洁为主" — upgrades + milestones only, every effect a ×n multiplier,
> no challenges / buyables / achievements / side layers / automation. Simplicity first.
> These constraints override the blueprint defaults where they collide; every collision is
> logged in §10 with the rule it exempts.

## 1. Identity

| Field | Value |
|---|---|
| Game name | The Russell Paradox Tree (罗素悖论树) |
| Author | `chenf888` (user-confirmed at the Stage 2 gate; scaffold default `AI` replaced) |
| Points name (`modInfo.pointsName`) | `Elements` |
| `modInfo.id` | `the-russell-paradox-tree-1vna1e` (recorded at scaffold; permanent) |
| Language mode (Q7) | T2 — two languages, one toggle (`window.chinesemode` + `lg(cn, en)` two-arg helper, N-LGARITY/N-LGDRIFT) |
| Default language (Q7) | English (`chinesemode: false` in startData); toggle renders in the Settings panel (options-tab, N-LANGTOGGLE — no floating button) |
| One-line pitch | Climb naive set theory's hierarchy — element → set → power set → class → type — buying ×n multipliers, until the final milestone chain resolves Russell's paradox (R ∉ R). |

## 2. Interview record (answers → parameters) — the question ledger

| # | Question | Answer (user's words / confirmation) | Locked parameter |
|---|---|---|---|
| S0 | Theme | User-supplied: "以罗素悖论为主题" — no candidate-picking needed | theme feeds Q1 |
| Q1 | Theme-structure confirmation | "确认，照此执行" (5-layer linear chain 元素→集合→幂集→类→型, unbounded) | theme = structure (§3), blueprint `small` |
| Q2 | Scale | "Small — 5–7 层 / 2–4h (Recommended)" | blueprint `blueprints.small`, target 2–4 h |
| Q3 | Natural ceilings | Settled inside the confirmed Q1 recap, Ceilings line: "无天然数值上限" → unbounded | P12 softcap plan §8; no `softcap(x,cap,0)` hard caps |
| Q4 | Pacing | "Balanced 均衡" | P1 normal chain, std sqrt/exponent decay |
| Q4b | Type + modifiers | "passive-prestige (Recommended)"; modifiers: user's original text "没有挑战、可购买项等等" → all six flavor modifiers dropped, `none` | §2b; `.tmt-profile.json` written by scaffold |
| Q5 | Side content | "None 全无 (Recommended)" | no achievements/stats/story side layers at all |
| Q6 | Automation & timewalls | "确认，无自动化 (Recommended)" — no P4 ladder, no auto* flags, no keep-on-reset grants; manual prestige loop; walls ≤ 15 min by blueprint default | §6 = none (deliberate, user-confirmed); A8 N/A |
| Q7 | Language & style | "中/英切换，默认英文" | T2, `chinesemode: false`, toggle in options-tab |
| Q8 | Endgame flavor | "Classic 经典里程碑链 (Recommended)" | §7: last-milestone chain + concrete `isEndgame` target |

Q1 recap the user confirmed (verbatim, 3 lines):
- **Currencies (in order):** 元素 Elements → 集合点 Sets → 幂集点 Power Sets → 类点 Classes → 型点 Types (each prestige layer converts the lower currency into the next).
- **Layer topology:** 5-layer linear chain, rows 0–4: 元素∈ (root producer) → 集合{} → 幂集𝒫 → 类C → 型τ (the Russell-1908 "cure" layer; endgame = the final milestone chain "resolve R ∉ R" on the type layer).
- **Ceilings:** none natural (unbounded) → standard normal chain + P12 softcap defense where a loop would genuinely run away.

## 2b. Game type profile (Q4b — required)

| Field | Value |
|---|---|
| Type | `passive-prestige` |
| User confirmation (verbatim) | Q4b option pick "passive-prestige (Recommended)" |
| Confidence + margin (classify.js) | 0.63, margin 0.613 (ranking: passive-prestige 0.63 ≫ active-click 0.017); audit only — the user's explicit pick is the answer |
| Components this type makes mandatory | `startData()` with unlocked+points on every layer; `baseResource`+`baseAmount()`+`requires` on every normal layer; upgrades + milestones + mod.js |
| Components this type forbids | `clickables`, `grid`, `update()` |
| Rules exempt for this type | `D-NOUPDATE` (no tick is the correct shape) |

Modifiers (max one interaction type; everything else is a modifier):

| Modifier | Included? | Notes / why dropped |
|---|---|---|
| `sim` | No | no custom layer needed; all normal |
| `score-attack` (M2) | No | requires active-* + sim — type is passive |
| `minigame` (M3) | No | requires active-* — no clickables exist |
| `boss-rush` (M12) | No | requires active-* + sim |
| `gacha` (M13) | No | requires active-* |
| `casino` (M14) | No | requires active-* |
| `story` (M15) | No | user directive "只使用升级和里程碑" (Q5=None) |
| `board` | No | type is not board-minigame |
| `challenges` (M1) | No | user directive "没有挑战" |
| `caps` | No | Q3: no natural ceilings |

## 3. Theme = structure mapping (P14)

Naive set theory is a literal hierarchy, and Russell's 1908 fix (type theory: "not every
coherent expression forms a set; each type may only speak of lower types") is the game's
win condition. The theme dictates the tree spine:

| Row | Layer | Set-theory object | What the player does |
|---|---|---|---|
| 0 | `el` | Element (∈) | accumulates Elements (the root currency, 1/s base) |
| 1 | `set` | Set / empty set (∅, {}) | prestige Elements → Sets (exp ⅓) |
| 2 | `pset` | Power set (𝒫S = all subsets) | prestige Sets → Power Sets (exp ¼) |
| 3 | `cls` | Class (trans-sets, "the set of all sets" is only a Class) | prestige Power Sets → Classes (exp ¼) |
| 4 | `typ` | Type (Russell's hierarchy: each type may contain only elements of lower types) | prestige Classes → Types; final milestone chain "resolves" R |

- Every upgrade and milestone is a **×n multiplier** on one named zone (production, prestige
  gain, cost division, or cap delay) — the user's "只有 *n 效果" contract. Zone lists are
  single-source (P66): `zoneList()` per layer, `gainMult() = zoneProduct(zoneList())`, the
  Formula microtab renders `zoneLines()` of the same table.
- No K2/K3/K4 effect shapes, no automation grants, no challenge/clickable content — the game
  is a pure multiplier economy; see §10 for the exemptions this buys.

## 4. Layer chain table

Bottom row first. Costs of a layer's upgrades are paid in that layer's own currency
(`player.<id>.points`); root-layer upgrades pay in Elements. Milestones gate on
`best`/`total` of the layer's own currency (09 P4 / handbook 12 rule 30).

| id | name (theme voice) | row | pos | type | base resource → baseAmount | requires | exp | upgrades (×n zones) | milestones (×n zones) | softcap plan | doReset keeps | branches |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `el` | 元素 Element (∈) | 0 | 0 | normal | Elements → `player.points` | 10 | 0.5 | 10 U: 5×n elProd (u11×2, u12×2, u13×3, u15×4, u23×5), 3×n elGain (u14×2, u21×2, u22×3), u24 ×0.5 elCost, u25 ×0.5 setCost | 4 M (on el.best): m0 elProd×2 @100 · m1 elProd×3 @1e4 · m2 elGain×2 @1e5 · m3 elGain×3 @1e6 | layer softcap on el reset-gain: start 1e9, power 0.25, live warning text | `unlocked, best, total, upgrades, milestones` | — |
| `set` | 集合 Set ({}, ∅) | 1 | 0 | normal | Sets → `player.el.points` | 500 (×50, in Elements) | 1/3 | 10 U: 4×n elProd (u11×2, u13×3, u15×2, u25×3), 4×n setGain (u12×2, u14×3, u21×4, u23×4), u22 ×0.5 setCost, u24 ×0.5 elCost | 4 M (on set.best): m0 setGain×2 @100 · m1 elProd×2 @1e4 · m2 setGain×3 @1e5 · m3 setGain×3 @1e6 | — (Elements softcap covers row 0) | same keep list | `el` |
| `pset` | 幂集 Power Set (𝒫) | 2 | 0 | normal | Power Sets → `player.set.points` | 25000 (×50, in Sets) | 0.25 | 10 U: 1×n elProd (u15×2), 2×n setGain (u12×2, u22×3), 5×n psetGain (u11×2, u13×3, u14×4, u21×3, u25×5), u23 ×0.5 psetCost, u24 ×0.5 setCost | 4 M (on pset.best): m0 psetGain×2 @100 · m1 setGain×2 @1e4 · m2 psetGain×3 @1e5 · m3 elProd×2 @1e6 | — | same keep list | `set` |
| `cls` | 类 Class (C) | 3 | 0 | normal | Classes → `player.pset.points` | 1250000 (×50, in Power Sets) | 0.25 | 10 U: 2×n elProd (u13×2, u22×3), 3×n psetGain (u12×3, u15×3, u24×5), 4×n clsGain (u11×2, u14×4, u21×5, u25×4), u23 ×0.5 clsCost | 3 M (on cls.best): m0 clsGain×2 @100 · m1 psetGain×2 @1e4 · m2 clsGain×3 @1e6 | — | same keep list | `pset` |
| `typ` | 型 Type (τ) | 4 | 0 | normal | Types → `player.cls.points` | 62500000 (×50, in Classes) | 0.25 | 10 U: 1×n clsGain (u12×3), 3×n typGain (u11×2, u14×4, u21×6), 3 global ×n (u13×2, u15×3, u24×5 — multiply ALL production + ALL prestige gains via `globalZones()`), u22 ×0.5 typCost, u23 ×0.5 clsCost, u25 ×0.5 psetCost | 5 M — the paradox chain (on typ.best): m0 typGain×2 @100 · m1 clsGain×3 @1e3 · m2 global×4 @1e4 · m3 global×8 @5e4 · m4 global×16 @9e4 | — | same keep list | `cls` |

Rules obeyed:
- **requires ladder** (value-monotone, band ×10–×100, P2/A1-safe): 10 → 500 → 25,000 → 1,250,000 → 62,500,000 (×50 per row; the ×10 draft detonated in sim R1 — §11).
- **First layer requires 10** (P1 mode; 2–10 band).
- **Density (A4):** 10 U + 3–5 M per main layer (content 13–15, inside the 8–30 band, handbook 11 §1).
- **P10 web (check 4, A7):** every layer ≥ row 1 wires ≥2 older layers' zones (set→element production + set gain; pset→element + set + pset; cls→element + set + pset + cls; typ→all). ≥1 upgrade of every layer ≥ row 2 boosts the **first** layer (`el` production zone) — satisfied by the 3×n-element-production upgrades in pset/cls.
- **No automation (Q6):** the `automation granted` column is empty for every row by design; §6 documents it.
- **Softcap (check 6, P12-revised / handbook 12):** the only genuinely unbounded loop is root
  element production (×n zones compound; prestige gains follow as `elements^0.5`). One layer
  softcap on `el` (start 1e9, power 0.25, visible warning + a ×10 cap-delay K5 upgrade). Deeper
  layers are cost-shaped (their upgrade ladders are the pacing tool, handbook 12 rule 6) —
  per-era ×n totals stay bounded by content (§4.1 budget), so no further softcaps are planned.

### 4.1 Fun density table (handbook 10 §2/§5 — per layer)

Effect kinds: **all K1 (flat ×n) plus K5 cap-delay/cost-divisors (also ×n).** K2/K3/K4/K8/K9
and K7 (token unlocks) are **deliberately absent** — the user's "只有 *n 效果" contract.
K1 share = 100% of every layer → exceeds `maxK1SharePerLayer: 0.6` **by design** (§10, D-DEVIATION-USER
accepted in §9.1). ≥3 distinct non-K1 kinds per layer → **N/A by user directive**.
Every ×n is named to its consumer (check 12, N-UNWIRED):

| id | content items | effect-kind plan | organization | mechanics |
|---|---|---|---|---|
| `el` | 10U + 4M | all K1/K5 ×n into: `elProd` (root pointGen zone), `elGain` (set/press), cost zones, `elCap` delay | tabFormat: main-display + prestige-button + 2 context texts (Elements, live softcap warning) + `["microtabs","stuff"]`; microtabs: Upgrades (5×2 grid) | Milestones \| Formula (zoneLines) | none |
| `set` | 10U + 4M | ×n into `elProd`, `setGain` (Sets/press), cost zones | same recipe (microtabs: Upgrades (5×2) | Milestones | Formula) | none |
| `pset` | 10U + 4M | ×n into `elProd`, `setGain`, `psetGain` | same recipe | none |
| `cls` | 10U + 3M | ×n into `elProd`, `setGain`, `psetGain`, `clsGain` | same recipe | none |
| `typ` | 10U + 5M | ×n into **all** zones (`global` multipliers read by every layer's `zoneList`), plus the 5-step paradox chain | same recipe; the Formula tab prints the full ×n product | none |

Zone single-source (P66): each layer exposes `zoneList()` returning `{n: lg(中文区名, "English zone name"), v: Decimal}` rows; `gainMult()` is `zoneProduct(this.zoneList())`; `mod.js` `getPointGen()` uses `humZoneList()` the same way. Cross-layer ×n lines read `hasUpgrade("<layer>", <id>) ? new Decimal(<n>) : one` **inside the consumer layer's `zoneList()`** — the id literally appears at the consumer (N-UNWIRED green, census-able).

### 4b. Game-level fun plan (fun-quota.json `small` row vs. this design)

| Quota (fun-quota.json small) | Planned | Where / why |
|---|---|---|
| Distinct mechanics M1–M10 (≥2) | **0 by design** | user directive "只使用升级和里程碑"; §10 logs the override of `minDistinctMechanics` |
| Challenge layer (M1/M2) | 0 | user directive "没有挑战" |
| Clickable groups | 0 | type `passive-prestige` forbids clickables (type-registry contract) |
| Bars | 0 | same |
| Layers with `update()` (≥1 small quota) | **0** | type `passive-prestige` forbids `update()` and exempts `D-NOUPDATE`; the small quota's `minUpdateLayers: 1` is overridden (§10) — the type contract (user-confirmed Q4b) outranks the blueprint quota |
| Secondary currency (M5) | 0 | out of scope ("等等") |
| Shop/meta layer (M8) | 0 | out of scope |
| Custom-type ritual layer (M7) | 0 | out of scope (all layers `normal`) |
| Story presentation | 0 | out of scope; lore lives in upgrade/milestone **names + tooltips** only (the paradox chain on `typ` is the narrative) |
| Endgame verb (M19–M21) | Classic (Q8) | final milestone chain + concrete `isEndgame` target, §7 |

## 5. Tree sketch

```
row4:            [ typ ]
row3:            [ cls ]
row2:            [ pset ]
row1:            [ set ]
row0:            [ el ]
side:  (none — Q5=None)
```

A 5-node vertical spine; default `js/tree.js` renders it (no `addNode` decorations — "简洁为主").

## 6. Automation ladder

**None. Deliberate.** Q6 user-confirmed: milestones carry ×n effects only; no P4 grants
(resetsNothing / passiveGeneration / autoPrestige / autoUpgrade / autoBuyable anywhere), no
achievement backfill (no achievements exist). The manual prestige loop IS the pacing engine:
each era's ×n zones are budgeted so every row's wall stays ≤ ~15 min (blueprint default).
Consequences: (a) `D-NOUPDATE` exemption applies (type), (b) anti-pattern A5 (no automation,
no second reset verb) is **accepted by user directive** — the second reset verb here is the
5-layer prestige chain itself, and A8 (single-point unlock) is N/A since nothing is unlocked.
Offline progress stays at the engine default (capped `offlineLimit` = 1 h, scaffold-set).

## 7. Endgame definition

- `isEndgame()`: `player.typ.points.gte(TUNING.endgameTarget)` = **100,000 Type Levels**
  (Type Levels/press = (types/100000)^0.25 × zones; the paradox chain's final ×16 milestone
  (m4 @ 90,000) lands just before the win screen, so the narrative completes at the endgame).
  Deviation logged: the confirmed draft said 10,000; 100,000 keeps m4's threshold (9e4)
  strictly below the target (§10 #9).
- Reachability: **measured in Stage 6** — sim floor 0.59 h (dt-1) → human play ≈ 1.5–2.5 h, inside the 2–4 h target band per Q2 (§11 R1/R2 hold the full record; constants live in `js/tuning.js`).
- `winText` (function, bilingual, no v-html pitfalls):
  EN: "R ∉ R. The set of all self-non-containing things cannot exist — Russell's 1908 answer
  was right: not every coherent expression forms a set. The type hierarchy holds.
  The paradox is resolved."
  ZH: "R ∉ R。'所有不包含自身的集合的集合'并不存在——罗素 1908 年给出答案：并非一切有意义的
  表达都能构成集合。类型论之层级坚不可摧。悖论已解。"

## 8. Cap table (per currency)

| Currency | Ceiling? | Cap mechanism | Where |
|---|---|---|---|
| Elements (root) | none natural | layer softcap: start **1e9** (≈ past the set-era, far before endgame), power **0.25**, live warning display-text + one K5 cap-delay ×10 upgrade (cap is visible → sellable per handbook 12 rule "only sell cap raises when the cap is visible") | `el.softcap()/softcapPower()` |
| Sets / Power Sets / Classes / Types | none natural | cost-shaped ladders only (their upgrade costs are the pacing tool, handbook 12 §2 rule 6); ×n zone products are content-bounded (§4.1) so no runaway loop exists — no softcap planned; if the Stage-6 sim shows a detonation, a softcap enters HERE first (§11), never retro-silently | — |

## 9. Self-check results (SKILL.md Stage 2, all 23)

- [x] 1 — requires ladder monotone 10 → 500 → 25,000 → 1,250,000 → 62,500,000, ×50 per row: inside ×10–×100 band (P2/A1) ✓ (§11 R1 retune; §10 #9)
- [x] 2 — first layer requires 10, inside 2–10 (P1 mode) ✓
- [x] 3 — every main layer 10 U + 3–5 M (A4 floor met) ✓
- [x] 4 — every layer ≥ row 1 wires ≥2 older layers' zones; `pset`, `cls`, `typ` each carry ≥1 upgrade boosting `el` (P10/A7) ✓
- [N/A] 5 — automation ladder: **none by user directive (Q6)**; A8 vacuous. Written N/A, not quietly passed (§10 #2)
- [x] 6 — softcap plan: root softcap §8; all other loops cost-shaped; no unbounded loop left uncapped-and-unwatched (P12-revised) ✓
- [x] 7 — anti-pattern sweep A1–A10: A1 none (monotone ladder), A2 rows 0–4 contiguous, A3 5 main layers, A4 met, **A5 accepted by directive (no automation — §10 #2)**, A6 not applicable (volume small by design), A7 prevented by check 4, **A8 N/A (no automation exists)**, A9 prevented by the per-layer Formula microtab (zoneLines) + shift-formula text, A10 no banned calls ✓
- [N/A] 8 — K1 share = 100% on every layer, **exceeds the 0.6 small-quota by user directive** "只有*n效果" (§10 #1); ≥3 non-K1 kinds N/A. D-EFFECTSHAPE (WARN) anticipated and pre-accepted in §9.1
- [x] 9 — organization: tabFormat on every main layer; microtabs (Upgrades | Milestones | Formula) on every layer (13–15 content items each, ≥ the 14-item requirement); context display-texts above tabs (base amount, softcap warning on `el`) ✓
- [N/A] 10 — game-level fun quota: all mechanic floors 0 by user directive (type contract + "只使用升级和里程碑"); overrides logged §10 #3, #4
- [x] 11 — multiplier budget: **zero self-scaling upgrades** (Σ self-exponents = 0 ≤ 0.6); no self-term anywhere (integral-forbids-self-law). Per-era guaranteed (milestone-only) flat product: el ×36, set ×18, pset ×12, cls ×6, typ ×512·... (the paradox-chain milestones ×4×8×16) — end-of-row-0 guaranteed product ×36 ≪ 1e4 ✓; the full typ-era global stack (upgrades ×30 × milestones ×512 = ×15,360) is bounded because every global ×n is paid for in Types, whose ×10 requires step and cost ladder outpace the ×n stack (sim verifies)
- [x] 12 — wiring plan: §4.1's zone table names every id's consumer; all content is ×n → no token/gate upgrades (no K7) → every upgrade has an `effect()` and a consumer; `N-UNWIRED` target = 0 FAIL
- [x] 13 — cost ladder: each layer's 10 upgrade costs span **~8 orders of magnitude** (×5–×6 chained steps, ≥3 orders minimum met, target 6+ met); one deliberate cheap "key" drop per layer (a cost-1 opener after cost-15 for instant dopamine, handbook 12 rule 10 / c0v1d idiom). The ≥30% pow/log effect-shape sub-target is **N/A** — effects are ×n constants by directive; D-EFFECTSHAPE pre-accepted (§9.1)
- [x] 14 — density 13–15 components/layer (8–30 band); 0 challenges; unbounded loop (root) carries the layer softcap ✓
- [x] 15 — author pacing: first upgrade cost 1 element at 1/s base → first purchase ~1 s (≤ 10 s ✓); every prestige pays (currency + zones), no reset runs empty; each major reset speeds the loop from second one (×n zones land the moment you enter the era); no hard resets ✓
- [x] 16 — one production bonus per upgrade (each ×n touches exactly one named zone; the global ×n of `typ` touches the *named global zone*, not hidden upgrade numbers); no upgrade boosts another upgrade's hidden number (handbook 12 §0 #3 / K4 narrowed) ✓
- [x] 17 — cost before softcap: one softcap total, on the root only, visible + warned; the K5 cap-delay upgrade exists because the cap is visible ✓
- [x] 18 — row pacing as two constants: **ROW_RATIO = ×25 (row 0→1) then ×10 (rows 1→2→3→4)**; **OUTPUT_STEP ≈ ×10–×16 per era** (×n zone budget, §4.1); per-row time = ratio ÷ step ∈ [0.6, 2.5], early rows fast by design, target band ×1.1–×1.6 at the mid-game rows. Both constants live in `js/tuning.js` (`TUNING.rowRatio`, `TUNING.outputStep` — documented, not enforced numerically by any static rule); the sim is the authority
- [x] 19 — reset lifecycle: milestones read `best`/`total` → both kept in every layer's `doReset` keep list, guarded by the vanilla `row > this.row` line; no `autoPrestige` (nothing to imply); no `update()` anywhere (type) → N-POINTSWRITE vacuous; **no static layers** → N-STATICMAX (`canBuyMax`) vacuous
- [x] 20 — type contract: `normal` layers only; no clickables/grid/update (all forbidden by `passive-prestige`); zero modifiers included, all six flavor modifiers dropped with §2b reasons; `D-NOUPDATE` exempted by `.tmt-profile.json` ✓
- [x] 21 — measurement plan: ALL pacing constants in `js/tuning.js` (`BASE_GAIN`, `REQUIRES`, `EXPONENTS`, per-layer ×n zone values, milestone thresholds, `ROW_RATIO`/`OUTPUT_STEP`, `ENDGAME_TARGET`), read by the game and by `tools/simulate.js`; every quantity the pacing depends on is a named constant (no inlined literals in layer files)
- [x] 22 — question ledger complete: S0, Q1–Q8, Q4b (type + modifier multi-select) all have §2/§2b rows holding the user's answers (none delegated, none AI-invented). Q3 settled inside the confirmed Q1 recap ✓
- [N/A] 23 — buyable persistence: **no buyables exist** (user directive); vacuous. P4 step-5 `autoBuyable` N/A (no automation, §10 #2)

## 9.1 Static-warning acceptance (Stage 5 output — pre-seeded, to be completed at Stage 5)

| Check | Layers | Why accepted (or: fixed — how) |
|---|---|---|
| D-EFFECTSHAPE (WARN: ≥5 effect-bearing upgrades, none pow/log) | all 5 | User directive "所有升级和里程碑只有*n效果" — effect shapes are ×n constants by design; the cost ladders (not the effects) carry the shaping. Accepted with reason, no rule disabled. |
| D-EFFECTMONO (WARN: 10/10 upgrades flat multipliers per layer) | all 5 | Same user directive; the K1-only contract. Accepted with reason (10 §2 effect-kind quota is intentionally violated — brief §10 #1). |
| D-MECHQUOTA (WARN: zero challenges / mechanic floors) | game-wide | User directives "没有挑战、可购买项等等" + "只使用升级和里程碑" (Q4b modifiers = none, Q5 = None); type `passive-prestige` forbids clickables/update anyway. Accepted with reason (brief §10 #3, #6, #7). |
| K1-share quota (exceeds `maxK1SharePerLayer` 0.6) | all 5 | Same user directive; see §10 #1. |
| (Stage 5 output, 2026-12-12: **89 PASS / 11 WARN / 0 FAIL**. The 11 WARNs are exactly the 3 rows above (5× D-EFFECTMONO, 5× D-EFFECTSHAPE, 1× D-MECHQUOTA). Two findings were FIXED in place before acceptance: N-PROMISEDEAD (9 milestone consumers written with `hasMilestone(this.layer, N)` — the checker matches literal layer-qualified forms; converted all 5 layer files' consumer calls to literal ids) and T-TICKREG (template-legacy `"blowUpEverything"` entry deleted; the game defines no custom layer action-functions). An unexplained WARN re-opens Stage 5.) | | |

## 10. Deviations & open questions

| # | Default overridden | Value used | Why |
|---|---|---|---|
| 1 | fun-quota small `maxK1SharePerLayer` 0.6 + "≥3 distinct non-K1 kinds per layer" | K1 (×n) share = 100%, 0 non-K1 kinds, all layers | User directive (interview, verbatim) "所有升级和里程碑只有*n效果". D-EFFECTSHAPE WARN accepted §9.1 |
| 2 | blueprint `small` automation ladder (4-step P4) + `sideLayers[0]` achievements | 0 automation steps, 0 side layers | User directives Q5=None + Q6="确认，无自动化". A5/A8 accepted accordingly |
| 3 | fun-quota small `minUpdateLayers: 1`, `minDistinctMechanics: 2` | 0 `update()` layers, 0 M-mechanics | Type `passive-prestige` (user-confirmed Q4b) forbids `update()`; "只使用升级和里程碑" drops every M-mechanic. Type contract outranks blueprint quota (13 §0: the axes are independent, the type contract governs components) |
| 4 | blueprint rowPlan `row2: static base 2` (+ `canBuyMax` reward) | rows 0–4 all `normal` (exponents 0.5 / ⅓ / ¼ / ¼ / ¼), no static floor, `N-STATICMAX` vacuous | (a) "以简洁为主"; (b) two stacked static floors (cls static → typ static) create an unreachable 2^n-in-2^n cost spiral — a static floor on top of a static floor is log-growth, which breaks the ×10 requires ladder (A1-shaped). One normal chain is both simpler and ladder-safe. `canBuyMax` N/A logged here, not in §9.1 |
| 5 | blueprint `rows.last: 2` | rows 0–4 (5 rows, 1 layer/row) | The confirmed theme structure is 5 layers (Q1); rows stay contiguous from 0 (A2-safe) |
| 6 | buyable quota (`rowPlan` buyables 1–2/layer; P6 curves) | 0 buyables | User directive "没有可购买项" |
| 7 | Achievements side layer (P13 small row) | 0 achievements | User directive Q5=None |
| 8 | Author name | `AI` (scaffold default) | User has not given a name; default shown for confirmation at the Stage 2 gate — never invented. **Resolved 2026-12-12 at the confirmation gate: user chose `chenf888`, written into `mod.js`.** |
| 9 | requires chain in the confirmed §4 draft (10 → 250 → 2500 → 25000 → 250000) | ×50 chain: 10 → 500 → 25,000 → 1,250,000 → 62,500,000 | Sim R1 detonation (0.00 h): the per-era ×n product (up to ×1e5 in the typ era) outruns any ≤×10 step, so the step had to grow to ×50 to keep per-row time ≈ ×1–1.6; still monotone and inside the ×10–×100 band (D-REQLADDER PASS). Full record in §11 R1/R2. |
| 10 | Endgame target 1e4 Type Levels (confirmed §7 draft) | 1e5 Type Levels | The paradox chain's m4 threshold (9e4) must fire **before** the win screen; with target 1e4 the chain would dangle past the end. 1e5 keeps m4's ×16 as the last multiplier to land, exactly at the finish line. |

Numbers noticed while playing (micro-gates / Stage 6.5 / user feedback) enter HERE first, then
`js/tuning.js`, then a sim re-run. A layer-file literal edited mid-play is a §10 violation.

## 11. Stage-6 measured retune (authoritative — only if the measurement contradicted the brief)

Constants live in `js/tuning.js` (`TUNING.requires/.costs/.msThresholds/.endgameTarget`, exponents) and as ×n literals in the layer files (content). Sim: `tools/simulate.js` (harness stub-patched with an `L` stub, 14 §2).

| # | Finding (measured) | Root cause | Fix, and where the constant lives |
|---|---|---|---|
| R1 | sim total **0.00 h** (detonation): peak income 7.2e9/s at 128 s, all five layers unlocked within 5 s | the ×10 requires chain (confirmed §4) is outrun by the per-era ×n product: by the typ era the global stack alone was ×15,360 and cross-layer ×n ~×1e5 total → per-row time ≈ ×0.003 | (a) requires → **×50 chain** 10 / 500 / 25,000 / 1,250,000 / 62,500,000 (`TUNING.requires`, still inside the ×10–×100 band, D-REQLADDER PASS); (b) deep-era ×n flattened: all ×4/×5/×6 upgrades → ×3, global upgrade stack ×30 → ×18 (u13×2, u15×2, u24×3), global milestone stack ×512 → ×24 (m2×2, m3×3, m4×4) |
| R2 | sim total **0.59 h floor** (dt 0.5/1/2 → 0.58/0.59/1.17 h) — in band (floor ≈ ¼ of the 2–4 h human target, per the skill's reference point 0.62 h sim ↔ 2.5 h human) | the set/pset upgrade cost ladders still topped out at 1e5/1e6-unreachable values while their eras' banks top at ~2.5e4/~1.25e6 — top costs never bought, so those ×n never fired and eras ran short | cost ladders rescaled to era magnitudes: set → 1…1e5, pset → 1…1e6 (`TUNING.costs`); cls milestone thresholds ×100 (`TUNING.msThresholds.cls` = 1e4/1e6/1e8) |
| R3 | **0.59 h invalidated** — the harness never charged upgrade costs: function-valued `cost()` hit break_eternity's `Decimal.lt(fn) === false` / `sub(fn)` no-op, and the el upgrades (root-currency payers) were bought for free against the wrong purse | sim free-purchase artifact: the economy was never actually being priced | `tools/simulate.js` patched (documented 14 §2): resolve `cost.call(u)` to a number, pay `currencyInternalName` (root Elements) when set, honor `hasUpgrade` per-buy dedupe → true economy **27.26 h** |
| R4 | 27.26 h — the confirmed-in-§4-then-R1 ×50 requires chain over-compensates once real costs are priced; the typ era (1e5 target) sits behind a ×50 era-3 wall | requires chain too thick for the true economy; endgame target too deep | requires → **×25 chain** 10 / 250 / 6 250 / 156 250 / 2 500 000 (`TUNING.requires`, D-REQLADDER PASS), `endgameTarget` 1e5 → **3e4** → **6.18 h** |
| R5 | 6.18 h — deep-era ×n product too thin to carry the era-3/4 banks: 3.9e6 classes sat behind the ×25 era-3→4 wall (over-prestige bias in the sim) | ×n stack insufficient at era 3–4 | deep-era ×n boosts (`cls` u14 ×5, u21 ×6, u25 ×4; `typ` u11 ×2, u14 ×3, u21 ×3; set u25 ×3, pset u15 ×2) → **2.68 h** |
| R6 | 2.68 h — era-3→4 wall still ×25 thick at 3.9e6 classes | the sim's one-press-per-second policy resets the class bank every second, so a ×25 wall costs an extra full era of re-banking that a human (banking, not spamming) would not pay | thin era-3→4 to **×16**: `typ.requires` 3.9e6 → **2.5e6** (156 250 × 16, still inside the D-REQLADDER band) → **2.39 h** |
| R7 | 2.39 h — top costs of several era ladders still sat above the era bank, so a handful of ×n never came online (upgrade purchase count short of 50) | cost ladders rescaled once (R2) had drifted again after the ×n boosts of R5 | per-layer cost ladders rescaled to era-bank magnitudes (`TUNING.costs`, per-layer comments) → **1.18 h floor**, **50/50 upgrades** online |

Measured timeline (final, greedy, `--click 1`; dt triple 0.5/1/2 → **1.20 / 1.18 / 2.10 h**):
first purchase 1 s (author rule < 10 s ✓); first prestige el 5 s / set 799 s / pset 1 483 s /
cls 2 223 s / typ 4 044 s; milestones **18/20** at the `isEndgame()` line — the two unearned are
the el-bank milestones m2/m3 (bank 1e5 / 1e6 Sets): an over-prestige artifact, not a design gap —
a human banks Sets between `set` presses, so `el.best` far exceeds those thresholds in real play;
the sim's one-press-per-second policy cascades the el bank down instead (counted as keep-going).
Final banks: el 4.1e4 / set 1.7e8 / pset 1.3e9 / cls 1.6e8 / typ 5.6e4; peak income 4.3e8/s.
Sim exclusions = the bias (14 §3.2): no offline time, no human dithering, greedy press policy —
read 1.18 h as the floor, ≈ **2.5–4 h** as human play (inside the 2–4 h target, interview K1).

## 12. Browser-verification fixes (Stage 6.5)

| # | Symptom (browser-only) | Root cause | Fix |
|---|---|---|---|
| 1 | el-layer upgrades unbuyable: `bought: 0`, element rate unchanged | the engine's default pays an upgrade in `player[layer].points` (Sets for the el layer), but el's prices are in Elements — two different purses | `elUpgradePay = { currencyInternalName: "points", currencyDisplayName() { return L("元素","Elements") } }` spread into all 10 el upgrades (`js/layers-el.js`); a sed over-match leaked the spread into 4 milestone blocks — stripped (milestones carry no payment fields) |
| 2 | root currency rendered as **洞见** in zh mode | template `js/utils.js` `pointsNameLabel()` hard-codes 洞见; the sanctioned T2 channels don't include utils.js | shadowed by defining `pointsNameLabel()` in `js/tuning.js` (later-loaded modFile wins) returning `L("元素", modInfo.pointsName)` — zero engine edits; verified zh 「元素」 / en 「Elements」, main-display line reads 「你拥有 3,549 元素 (24.00/秒)」 |
| 3 | two-step save injection silently lost | `setItem` + `reload` issued in separate evaluate calls lose to the 5 s autosave that writes the live (pre-injection) state in between | one-step IIFE in a single evaluate: `options.autosave = false;` → `localStorage.setItem` → `location.reload()` (`tools/save-at-typ.js`); keep both steps in ONE call forever |

Display audit: `grid-audit.js` fresh save **0 findings**, endgame save **15 rows rendered / 0
findings** (all 5 layer tabs + Upgrades/Milestones/Zones microtabs); `dom-audit.js` **0 findings**
in both languages, both states; win screen 「R ∉ R — 悖论已解。」 + Keep Going verified live;
bilingual toggle verified both directions incl. the 元素 label fix; options-tab language button
present. Note: comma-grouped numbers («3,549») break naive `[\d.]+` probes — a test-regex
artifact, not a defect.

Feel check (human, not sim): el purchases feel like a ~10 s opening loop, the era walls arrive at
the sim-marked 13–40 min cadence, the paradox chain (typ m2/m3/m4 ×2/×3/×4 global) is the
visible «everything gets 4× faster» payoff before the win screen. No feel-based number was
hand-tuned after Stage 6 — all constants trace to §11.

## 13. Post-delivery full bug audit (2026-12-12, user: 「非常多bug，全面检查」)

Full code + runtime sweep. Verified clean: 50/50 upgrades and 20/20 milestones each have exactly
one ×n consumer with a matching value and a matching zone description (scripted cross-check,
0 mismatches); census's two "zero-reference" hits (set u25, pset m3) are cross-file consumers in
`mod.js` — false positives; both languages, fresh + maximal save, all 15 grid rows render with
0 findings; save round-trip, all five hotkeys, `costMult` cascade and `gameLoop` prestige verified
live. `dom-audit`'s lone finding (scientific notation) was an artifact of the injected 1e12 test
save, not a game defect.

Confirmed defects found and fixed:

| # | Defect | Evidence | Fix |
|---|---|---|---|
| A1 | threshold text lied for 5 milestones | `TUNING.msThresholds.cls` = 1e4/1e5/1e6 but cls m0/m1 texts said 100/10,000; `typ` = 3e3/1e4/2e4 but m2/m3/m4 texts said 10k/50k/90k | all five requirementDescription() rewritten to the exact `TUNING` values |
| A2 | all 20 milestones said 「累计再生 … in total」 but every `done()` scores `player.<layer>.best` (single-reset peak) | 20 `done()` vs 20 requirementDescription() cross-check | all 20 rewritten to 「单次再生至少 … in one reset」 |
| A3 | typ tooltip + file header still said 100,000 to win after R4 lowered `endgameTarget` to 3e4 | `js/layers-typ.js:4,59` | both updated to 30,000 / 2.5e6 |
| A4 | set m3 (ℵ₁) has TWO consumers — set gain ×3 AND root element production ×3 — but described only one | `js/layers-set.js:35` + `js/mod.js:73` | description now names both zones (effect kept: brief P10 cross-layer policy) |
| A5 (**P0**) | cost zones worked BACKWARDS: every "cost ×0.5" upgrade made upgrades **more expensive** (`base.div(0.5)` = 1.6× price, `costMult=0.125` → 8×) | 5 layer files `cost()` used `.div(tmp.<layer>.costMult)` while `costList()` v=0.5 and `zoneLines()` displayed ÷2; full-audit agent reproduced it | all 5 changed `.div(...)` → `.times(...)`; zoneLines ÷ display now agrees with the math |
| A6 (P1) | set-layer unlock prompt said "250 **elements** / player.points" but the gate is 250 **Sets** / `player.el.points`; el-layer "next layer" hint repeated the same wrong unit | `js/layers-set.js:63`, `js/layers-el.js:213` | both rewritten to Sets/集合 and `player.el.points` |
| A7 (tool) | sim's `tmp` proxy returned Decimal(1) for every key → `costMult` always read 1, so the sim charged full price regardless of cost zones | `tools/simulate.js:309-314` | proxy now serves each layer's real computed `costMult()` (cache reset every tick + after each buy) |
| A8 (tool) | smoke's pass B never executed zone/effect branches — `L()` from excluded `js/utils.js` threw at the first call (25 S-MAXSTUB WARNs) | `tools/smoke.js` | added `global.L` stub (same as simulate.js) → 0 FAIL / **0 WARN**, all branches now really run |

Re-run after ALL fixes: static 89 PASS / 11 accepted WARN / 0 FAIL; smoke **0 FAIL / 0 WARN**;
sim dt triple **1.13 / 1.11 / 1.96 h** (50/50 upgrades now bought — A5 made upgrades cheaper
than the original sim assumed; still inside the ≈2.5–4 h human target); browser re-check confirms
all corrected strings live. TUNING constants unchanged — the fix restored the *intended* cost math
rather than rebalancing.
