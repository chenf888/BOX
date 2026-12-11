# Design Brief — The Riemann Theorems Tree

> **Stage-2 contract completed before any scaffold or game code.** The approved specification is `docs/superpowers/specs/2026-11-29-riemann-theorem-tree-design.md`; its §2–§14 are authoritative here. Defaults come from `TMT-Skill/assets/blueprints.json`, `TMT-Skill/assets/balance-defaults.json`, `TMT-Skill/assets/fun-quota.json`, and `TMT-Skill/assets/type-registry.json`. Every override is recorded in §10.
>
> The full specification was explicitly approved and execution was started by the user. The Task-1 confirmation pause is therefore already satisfied; this document does not authorize scaffolding by itself.

## 1. Identity

| Field | Value |
|---|---|
| Game name | The Riemann Theorems Tree |
| Save key | `the-riemann-theorems-tree-68s847` |
| Author | chenf888 |
| Points name (`modInfo.pointsName`) | insight |
| Language mode (interview Q7) | T2 bilingual Chinese/English; `L(zh, en)` / `window.chinesemode` ternaries; Settings-panel toggle |
| Default language (bilingual+ only, Q7) | English; `chinesemode: false` |
| One-line pitch | The player turns raw mathematical insight into partial sums, learns to control positive and negative terms, builds rearrangement machinery, studies simply connected domains and holomorphic functions, constructs normalized conformal maps, and finally assembles both proofs in a personal Riemann Atlas. |

## 2. Interview record (answers → parameters) — the question ledger

The ledger below is the approved specification §2 verbatim. No answer is inferred.

| ID | User answer | Locked parameter |
|---|---|---|
| S0 | Theme supplied: a tree about Riemann theorems; both the series and mapping theorems | Two mathematical branches |
| Q1 | Confirmed the three-line structure | Partial sums → rearrangement control / conformal mapping → joint proof progress |
| Q2 | Medium, 10–16 layers | `medium` blueprint |
| Q3 | Long-term resources have no hard ceilings | Visible softcaps only; no hard-capped currencies |
| Q4 | Mostly idle / AFK-friendly | Passive generation is the core progression mechanism |
| Q4b | Mostly idle with a small amount of clicking; then explicitly chose idle-primary with clicks as assist | `passive-prestige`; only native purchase/prestige buttons, no `clickables` module |
| Q4b modifiers | No score-attack/minigame/boss/gacha; selected casino, then accepted dependency-driven drop | Casino dropped because it requires an active type; no other flavor modifiers |
| Q5 | Light | Achievements only; no challenges, story dashboard, or stats layer |
| Q6 | Full automation eventually, short walls | Eight-step passive/auto-upgrade ladder; no auto-buyable driver |
| Q7 | Bilingual Chinese/English | T2 ternaries/helper, settings-panel toggle |
| Q7 default | Default English | `chinesemode: false` |
| Q8 | Classic proof chain | Final atlas milestone chain, no consumable reset/tuning manifold/erosion |
| Structure | Double-branch proof graph | 1 + 4 + 4 + 2 + 1 main layers |
| Conflict resolution | Keep light pure-idle scope | No challenges/clickables/bars/`update()`; deviations recorded in §14 |
| Automation correction | Use passive generation instead of normal-layer auto-prestige | No `autoPrestige`; no normal layer uses `resetsNothing` |
| Author | chenf888 | `modInfo.author` and README attribution |

The classifier audit with explicit `passive-prestige` returned confidence `0.75` and margin `0.535`.

Confirmed Q1 theme-structure recap:

- **Currencies (in order):** insight → partial sums (`p`) → positive/negative terms (`pos`/`neg`) and simply connected domains/holomorphic functions (`dom`/`hol`) → alternating balance/rearrangement engine (`ab`/`re`) and conformal/normalized disk maps (`cm`/`nd`) → Riemann series/mapping proofs (`rs`/`rm`) → joint Riemann Atlas (`atlas`).
- **Layer topology:** row 0 has `p`; row 1 has `pos`, `neg`, `dom`, `hol`; row 2 has `ab`, `re`, `cm`, `nd`; row 3 has `rs`, `rm`; row 4 has `atlas`; side row `a` has achievements. This is 1 + 4 + 4 + 2 + 1 = 12 main layers plus one side layer.
- **Ceilings:** visible softcaps only; no hard-capped currencies.

## 2b. Game type profile (Q4b — required)

| Field | Value |
|---|---|
| Type (`type-registry.json` id) | `passive-prestige` |
| User confirmation (verbatim) | Mostly idle with a small amount of clicking; then explicitly chose idle-primary with clicks as assist |
| Confidence + margin from classify.js | confidence `0.75`; margin `0.535` |
| Components this type makes mandatory | `layers:normal\|static`, `upgrades`, `milestones`, `mod.js`; `startData()` contains `unlocked` + `points`; normal/static layers carry `baseResource` + `baseAmount()` + `requires`; this game uses 12 normal main layers and no static layer, so static `canBuyMax()` is not applicable |
| Components this type forbids | `clickables`, `grid`, `update()` |
| Additional locked exclusions | `autoPrestige`, `resetsNothing`, `automate()`, auto-buyable loops, runtime layer factories |
| Rules exempt for this type | `D-NOUPDATE` |
| Rules still required | `N-UNWIRED`, `D-REQLADDER`, `N-MSDESTROY` |

Modifiers (max one interaction type; everything else is a modifier here):

| Modifier | Requires | Included? | Notes / why dropped |
|---|---|---|---|
| `sim` | none | No | A custom simulation layer requires `update()`, which `passive-prestige` forbids. |
| `score-attack` (M2) | `active-*` + `sim` | No | Dropped: no tick/simulation layer, no score-attack API, and Q5 chooses zero challenges. |
| `minigame` (M3) | `active-*` | No | Dropped: no clickables; passive-prestige has no clickable targets. |
| `boss-rush` (M12) | `active-*` + `sim` | No | Dropped: no tick, simulation layer, or clickable attack loop. |
| `gacha` (M13) | `active-*` | No | Dropped: no clickable draw and no buff-bus writer. |
| `casino` (M14) | `active-*` | No | Selected, then dropped by accepted dependency rule: every casino distribution needs an active clickable type. No other flavor modifiers remain. |
| `story` (M15) | none | No | Q5 = Light: no story dashboard or story side layer. |
| `board` | none | No | No 2D board/grid gameplay; `grid` is forbidden by the locked type. |
| `challenges` (M1) | none | No | Q5 = Light and the user explicitly chose zero challenges. |
| `caps` | none | No | Q3 chooses no hard ceilings; only visible softcaps are used. |

## 3. Theme = structure mapping (P14 — required)

| Mathematical idea | Game representation |
|---|---|
| Root insight | `modInfo.pointsName = "insight"`; base production 1 insight/sec |
| Partial sums | Row-0 anchor layer `p` |
| Positive and negative subseries diverge | Separate row-1 `pos` and `neg` layers |
| Alternating overshoot/undershoot | `ab` uses the smaller of positive and negative banks |
| Rearrangement control | `re` upgrades and buyables strengthen the series branch |
| Simply connected proper domain | `dom` layer and mapping-branch prerequisites |
| Holomorphic seed | `hol` layer |
| Conformal equivalence | `cm` uses the smaller of domain and holomorphic banks |
| Normalized disk map | `nd` layer, normalization upgrades and milestones |
| Series proof | `rs` proof layer |
| Mapping proof | `rm` proof layer |
| Joint completion | `atlas` final hub and 12-step proof chain |

The game covers the Riemann series theorem and the Riemann mapping theorem, not the Riemann hypothesis. The branches meet only at the meta-level proof atlas; no claim is made that one theorem proves the other. Series content uses gold/amber accents, mapping content uses teal/blue accents, and the atlas uses violet. Formula microtabs and Notes microtabs carry the mathematical exposition.

## 4. Layer chain table

Bottom row first. Every main layer is `type: "normal"`; this is the approved passive/no-tick deviation from the medium blueprint's static/custom middle rows.

| id | name (theme voice) | row | pos | type | base resource → baseAmount | requires | exp/base | upgrades | milestones | challenges | buyables | automation granted (by which milestone, of which layer) | softcap plan | doReset keeps | branches |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `p` | Partial Sums | 0 | 0 | normal | insight → `player.points` | 10 | 0.5 | 15 | 5 (1/10/100/1e3/1e4) | none | 2 (Term Buffer; Proof Notebook) | `p.m0`: keep p upgrades; `p.m1`: passiveGeneration(p); receives autoUpgrade from `atlas.m0` | start 250,000; power 0.1; `p.22` and `p.35` each ×10 | best, total, milestones; upgrades at `p.m0`; buyables at `p.m2` | `pos`, `neg`, `dom`, `hol` |
| `pos` | Positive Terms | 1 | 0 | normal | partial sums → `player.p.points` | 250 | 1/3 | 10 | 5 (1/10/100/1e3/1e4) | none | 1 (Positive Run) | receives passiveGeneration from `neg.m0`; receives autoUpgrade from `atlas.m0` | start 6,250,000; power 0.1; local 22 ×10 | best, total, milestones; buyables at local m3; upgrades at local m4 | `ab`, `re` |
| `neg` | Negative Terms | 1 | 1 | normal | partial sums → `player.p.points` | 400 | 1/3 | 10 | 5 (1/10/100/1e3/1e4) | none | 1 (Negative Run) | `neg.m0`: passiveGeneration(pos, neg); receives autoUpgrade from `atlas.m0` | start 6,250,000; power 0.1; local 22 ×10 | best, total, milestones; buyables at local m3; upgrades at local m4 | `ab`, `re` |
| `dom` | Simply Connected Domains | 1 | 2 | normal | partial sums → `player.p.points` | 600 | 1/3 | 10 | 5 (1/10/100/1e3/1e4) | none | 1 (Domain Cover) | receives passiveGeneration from `hol.m0`; receives autoUpgrade from `atlas.m0` | start 6,250,000; power 0.1; local 22 ×10 | best, total, milestones; buyables at local m3; upgrades at local m4 | `cm`, `nd` |
| `hol` | Holomorphic Functions | 1 | 3 | normal | partial sums → `player.p.points` | 800 | 1/3 | 10 | 5 (1/10/100/1e3/1e4) | none | 1 (Holomorphic Atlas) | `hol.m0`: passiveGeneration(dom, hol); receives autoUpgrade from `atlas.m0` | start 6,250,000; power 0.1; local 22 ×10 | best, total, milestones; buyables at local m3; upgrades at local m4 | `cm`, `nd` |
| `ab` | Alternating Balance | 2 | 0 | normal | `min(pos, neg)` → `player.ab.points` | 6,250 | 0.25 | 10 | 5 (1/10/100/1e3/1e4) | none | 1 (Overshoot Damping) | `ab.m0`: passiveGeneration(ab, re); receives autoUpgrade from `atlas.m0` | start 156,250,000; power 0.1; local 22 ×10 | best, total, milestones; buyables at local m3; upgrades at local m4 | `rs` |
| `re` | Rearrangement Engine | 2 | 1 | normal | `min(pos, neg)` → `player.re.points` | 8,000 | 0.25 | 10 | 5 (1/10/100/1e3/1e4) | none | 1 (Permutation Ledger) | receives passiveGeneration from `ab.m0`; receives autoUpgrade from `atlas.m0` | start 156,250,000; power 0.1; local 22 ×10 | best, total, milestones; buyables at local m3; upgrades at local m4 | `rs` |
| `cm` | Conformal Maps | 2 | 2 | normal | `min(dom, hol)` → `player.cm.points` | 10,000 | 0.25 | 10 | 5 (1/10/100/1e3/1e4) | none | 1 (Angle Compass) | `cm.m0`: passiveGeneration(cm, nd); receives autoUpgrade from `atlas.m0` | start 156,250,000; power 0.1; local 22 ×10 | best, total, milestones; buyables at local m3; upgrades at local m4 | `rm` |
| `nd` | Normalized Disk Maps | 2 | 3 | normal | `min(dom, hol)` → `player.nd.points` | 12,500 | 0.25 | 10 | 5 (1/10/100/1e3/1e4) | none | 1 (Disk Radius) | receives passiveGeneration from `cm.m0`; receives autoUpgrade from `atlas.m0` | start 156,250,000; power 0.1; local 22 ×10 | best, total, milestones; buyables at local m3; upgrades at local m4 | `rm` |
| `rs` | Riemann Series Proof | 3 | 1 | normal | `min(ab, re)` → `player.rs.points` | 156,250 | 0.2 | 15 | 8 (1/2/4/8/16/32/64/128) | none | 2 (Lemma Chain; Counterexample Archive) | `rs.m0`: passiveGeneration(rs, rm, atlas); receives autoUpgrade from `atlas.m0` | start 3,906,250,000; power 0.1; local 22 and 35 each ×10 | best, total, milestones; buyables at local m5; upgrades at local m6 | `atlas` |
| `rm` | Riemann Mapping Proof | 3 | 2 | normal | `min(cm, nd)` → `player.rm.points` | 200,000 | 0.2 | 15 | 8 (1/2/4/8/16/32/64/128) | none | 2 (Uniformization Map; Boundary Control) | receives passiveGeneration from `rs.m0`; receives autoUpgrade from `atlas.m0` | start 3,906,250,000; power 0.1; local 22 and 35 each ×10 | best, total, milestones; buyables at local m5; upgrades at local m6 | `atlas` |
| `atlas` | The Riemann Atlas | 4 | 1.5 | normal | `min(rs, rm)` → `player.atlas.points` | 3,906,250 | 0.15 | 15 | 12 (1/2/3/4/6/8/10/12/15/18/21/25) | none | 2 (Cross-Theorem Index; Synthesis Map) | receives passiveGeneration from `rs.m0`; `atlas.m0`: autoUpgrade on every main layer | start 3,906,250,000; power 0.1; `atlas.22` and `atlas.35` each ×10 | best, total, milestones; no additional keep list | none |
| `a` | Achievements | side | 0 | none (side layer) | none → none | none | none | none | none | none | none | none; achievement rewards only, no automation backfill | none | not applicable | none |

The minimum `requires` per row is exactly `10 → 250 → 6,250 → 156,250 → 3,906,250`, a ×25 ladder. Same-row siblings rise gradually but do not break the row minimum.

### 4.0 Visibility, reset, and persistence contract

- `p` and `a` start unlocked. Every other main layer uses a currency-threshold `layerShown()` matching its `requires`.
- The first successful prestige sets `unlocked: true` through the engine. No layer is unlocked by buying an upgrade.
- Default row cascades would let the series branch erase the mapping branch. Each main layer therefore defines an explicit `doReset(resettingLayer)` with the vanilla `if (layers[resettingLayer].row > this.row)` guard and the approved branch-aware reset set:
  - `p` resets when any row-1+ layer prestiges.
  - `pos`/`neg` reset only for `ab`, `re`, `rs`, or `atlas`.
  - `dom`/`hol` reset only for `cm`, `nd`, `rm`, or `atlas`.
  - `ab`/`re` reset only for `rs` or `atlas`.
  - `cm`/`nd` reset only for `rm` or `atlas`.
  - `rs`/`rm` reset only for `atlas`.
  - `atlas` has no higher-row reset.
  - Same-row sibling prestiges do not reset each other.
- Every reset keeps `best`, `total`, and `milestones`. Additional keeps are milestone-gated: `p` keeps upgrades from `p.m0` and buyables from `p.m2`; row-1/2 layers keep buyables from local `m3` and upgrades from local `m4`; proof layers keep buyables from local `m5` and upgrades from local `m6`; `atlas` never needs an additional keep list.

### 4.1 Fun density table (handbook 10 §2/§5 — per layer)

The standard upgrade template is applied to every main layer. Ten-upgrade layers use IDs 11–15 and 21–25; fifteen-upgrade layers add 31–35. Every value upgrade has the named consumer below; K7 entries are gates with no `effect()`.

| IDs | Kind | Effect | Consumer |
|---|---|---|---|
| 11 | K1 flat | ×2 | Own `gainMult()`; `p.11` instead boosts root `getPointGen()` |
| 12 | K1 flat | ×2 | Own `gainMult()` |
| 13 | K2 self-shape | `(own points + 1)^0.1` | Own `gainMult()` |
| 14 | K3 cross-resource | `(source amount + 1).log10() + 1` | Own `gainMult()` |
| 15 | K7 gate | Unlock Formula microtab | `microtabs.Formula.unlocked()` |
| 21 | K4 named resource exponent | +0.02 | Own `gainExp()` |
| 22 | K5 cap delay | ×10 softcap start | Own `softcap()` |
| 23 | K6 conditional | ×3 when `best ≥ 1e4` (p/row 1/row 2), `best ≥ 16` (proof layers), or `best ≥ 10` (atlas); else ×1 | Own `gainMult()` |
| 24 | K7 key gate | Unlock Notes microtab | `microtabs.Notes.unlocked()` |
| 25 | K3 cross-boost | `(own points + 1)^0.05` | `p.gainMult()`; `p.25` uses `pos + neg` instead |
| 31 | K1 flat | ×3 | Own `gainMult()`; `p.31` boosts root |
| 32 | K2 log-shape | `((own points + 1).log10() + 1)^1.1` | Own `gainMult()` |
| 33 | K3 cross-resource | `(secondary source + 1)^0.05` | Own `gainMult()` |
| 34 | K6 conditional | ×2 after local `m4`, else ×1 | Own `gainMult()` |
| 35 | K5 cap delay | Additional ×10 softcap start | Own `softcap()` |

| Layer | Upgrade 14 source | Upgrade 33 source | Older systems boosted |
|---|---|---|---|
| `p` | root insight | `pos + neg` | root via 11/31; branch layers via spillover |
| `pos` | `p` | N/A (10-upgrade layer) | `p` via 25; root via `pos.m2` |
| `neg` | `p` | N/A (10-upgrade layer) | `p` via 25; root via `neg.m2` |
| `dom` | `p` | N/A (10-upgrade layer) | `p` via 25; root via `dom.m2` |
| `hol` | `p` | N/A (10-upgrade layer) | `p` via 25; root via `hol.m2` |
| `ab` | `min(pos, neg)` | `re` | `p` via 25; `pos`/`neg` via `ab.m2/m3` |
| `re` | `min(pos, neg)` | `ab` | `p` via 25; `pos`/`neg` via `re.m2/m3` |
| `cm` | `min(dom, hol)` | `nd` | `p` via 25; `dom`/`hol` via `cm.m2/m3` |
| `nd` | `min(dom, hol)` | `cm` | `p` via 25; `dom`/`hol` via `nd.m2/m3` |
| `rs` | `min(ab, re)` | `re` | `p` via 25; `ab`/`re` via `rs.m2/m3` |
| `rm` | `min(cm, nd)` | `nd` | `p` via 25; `cm`/`nd` via `rm.m2/m3` |
| `atlas` | `min(rs, rm)` | `rm` | `p` via 25; all older layers via `atlas.m2` and atlas buyables |

Row-1 layers have only one older layer, so their second older system is the root insight economy. This is the sole structural exception to the “two older layers” rule.

| id | content items (U+M+C+B+click+bars) | effect-kind plan | organization (tabFormat sections / microtabs tabs) | mechanics used here (M1–M10) |
|---|---|---|---|---|
| `p` | 15U+5M+0C+2B+0click+0bars = 22 | K1 11/12/31 = 3/15 = 20%; K2 13/32; K3 14/25/33; K4 21; K5 22/35; K6 23/34; K7 15/24; K8 passive production at m1. Sources: 14=root insight, 33=pos+neg; 25 feeds p.gainMult | tabFormat main/button/context; microtabs Core / Milestones / Tools / Formula (u15) / Notes (u24); context shows base, best, passive rate, softcap start, next-row threshold | M6 milestone role variants; K8 passive production |
| `pos` | 10U+5M+0C+1B+0click+0bars = 16 | K1 11/12 = 2/10 = 20%; K2 13; K3 14/25; K4 21; K5 22; K6 23; K7 15/24. Sources: 14=p, 25 feeds p.gainMult | tabFormat main/button/context; microtabs Core / Milestones / Tools / Formula (u15) / Notes (u24); same five context fields | M6 milestone role variants |
| `neg` | 10U+5M+0C+1B+0click+0bars = 16 | K1 11/12 = 20%; K2 13; K3 14/25; K4 21; K5 22; K6 23; K7 15/24. Sources: 14=p; 33 is absent on 10U; 25 feeds p.gainMult | tabFormat main/button/context; microtabs Core / Milestones / Tools / Formula (u15) / Notes (u24); same five context fields | M6 milestone role variants; m0 grants series passive production |
| `dom` | 10U+5M+0C+1B+0click+0bars = 16 | K1 11/12 = 20%; K2 13; K3 14/25; K4 21; K5 22; K6 23; K7 15/24. Sources: 14=p; 33 is absent on 10U; 25 feeds p.gainMult | tabFormat main/button/context; microtabs Core / Milestones / Tools / Formula (u15) / Notes (u24); same five context fields | M6 milestone role variants |
| `hol` | 10U+5M+0C+1B+0click+0bars = 16 | K1 11/12 = 20%; K2 13; K3 14/25; K4 21; K5 22; K6 23; K7 15/24. Sources: 14=p; 33 is absent on 10U; 25 feeds p.gainMult | tabFormat main/button/context; microtabs Core / Milestones / Tools / Formula (u15) / Notes (u24); same five context fields | M6 milestone role variants; m0 grants mapping passive production |
| `ab` | 10U+5M+0C+1B+0click+0bars = 16 | K1 11/12 = 20%; K2 13; K3 14/25; K4 21; K5 22; K6 23; K7 15/24. Sources: 14=min(pos,neg); 25 feeds p.gainMult | tabFormat main/button/context; microtabs Core / Milestones / Tools / Formula (u15) / Notes (u24); same five context fields | M6 milestone role variants; m0 grants series-synthesis passive production |
| `re` | 10U+5M+0C+1B+0click+0bars = 16 | K1 11/12 = 20%; K2 13; K3 14/25; K4 21; K5 22; K6 23; K7 15/24. Sources: 14=min(pos,neg); 25 feeds p.gainMult | tabFormat main/button/context; microtabs Core / Milestones / Tools / Formula (u15) / Notes (u24); same five context fields | M6 milestone role variants |
| `cm` | 10U+5M+0C+1B+0click+0bars = 16 | K1 11/12 = 20%; K2 13; K3 14/25; K4 21; K5 22; K6 23; K7 15/24. Sources: 14=min(dom,hol); 25 feeds p.gainMult | tabFormat main/button/context; microtabs Core / Milestones / Tools / Formula (u15) / Notes (u24); same five context fields | M6 milestone role variants; m0 grants mapping-synthesis passive production |
| `nd` | 10U+5M+0C+1B+0click+0bars = 16 | K1 11/12 = 20%; K2 13; K3 14/25; K4 21; K5 22; K6 23; K7 15/24. Sources: 14=min(dom,hol); 25 feeds p.gainMult | tabFormat main/button/context; microtabs Core / Milestones / Tools / Formula (u15) / Notes (u24); same five context fields | M6 milestone role variants |
| `rs` | 15U+8M+0C+2B+0click+0bars = 25 | K1 11/12/31 = 3/15 = 20%; K2 13/32; K3 14/25/33; K4 21; K5 22/35; K6 23/34; K7 15/24. Sources: 14=min(ab,re), 33=re; 25 feeds p.gainMult | tabFormat main/button/context; microtabs Core / Milestones / Tools / Formula (u15) / Notes (u24); same five context fields | M6 milestone role variants; m0 grants proof-chain passive production |
| `rm` | 15U+8M+0C+2B+0click+0bars = 25 | K1 11/12/31 = 20%; K2 13/32; K3 14/25/33; K4 21; K5 22/35; K6 23/34; K7 15/24. Sources: 14=min(cm,nd), 33=nd; 25 feeds p.gainMult | tabFormat main/button/context; microtabs Core / Milestones / Tools / Formula (u15) / Notes (u24); same five context fields | M6 milestone role variants |
| `atlas` | 15U+12M+0C+2B+0click+0bars = 29 | K1 11/12/31 = 20%; K2 13/32; K3 14/25/33; K4 21; K5 22/35; K6 23/34; K7 15/24. Sources: 14=min(rs,rm), 33=rm; 25 feeds p.gainMult | tabFormat main/button/context; microtabs Core / Milestones / Tools / Formula (u15) / Notes (u24); context ends with endgame target 25 | M6 milestone role variants; M8 atlas meta shop |
| `a` | 20 achievements; 0U+0M+0C+0B+0click+0bars | Achievement rewards are one K1 flat product zone with values 1.2–1.5; no upgrade effects | side-layer tabFormat; explicit earned / 20 count row above a 4×5 achievement grid; uncompleted goals dimmed, completed goals highlighted | M10 collection and achievements |

Every 10-upgrade layer has 20% K1 and six distinct non-K1 kinds (K2–K7). Every 15-upgrade layer also has 20% K1 and at least three power/log effects. K7 gates are excluded from the K1 count. M6 uses stock-compatible conditional milestone `effectDescription()` variants: each milestone states its base role and, after the layer's later K5/K6 upgrade where present, an empowered description of the same already-budgeted cap or conditional effect. It does not call a nonstock `milestoneOverpowered()` helper and adds no hidden multiplier. For example, `p.m4` remains “p ×3”; after `p.35`, its text also identifies the ×100 softcap-start state produced by `p.22` + `p.35`.

### 4.2 Buyable persistence and wiring

Every buyable is manual, with closed-form `Buy Max`; there is no auto-buyable loop.

| Layer | Buyable | Cost | Effect | External consumer |
|---|---|---|---|---|
| `p` | Term Buffer | `10 × 2^x` | `1 + 0.1x` | All row-1 `gainMult()` |
| `p` | Proof Notebook | `1e3 × 3^x` | `1 + 0.05x` | All row-1 `gainMult()` |
| `pos` | Positive Run | `10 × 2^x` | `1 + 0.1x` | `ab`, `re` |
| `neg` | Negative Run | `10 × 2^x` | `1 + 0.1x` | `ab`, `re` |
| `dom` | Domain Cover | `10 × 2^x` | `1 + 0.1x` | `cm`, `nd` |
| `hol` | Holomorphic Atlas | `10 × 2^x` | `1 + 0.1x` | `cm`, `nd` |
| `ab` | Overshoot Damping | `10 × 2^x` | `1 + 0.1x` | `rs`, `atlas` |
| `re` | Permutation Ledger | `10 × 2^x` | `1 + 0.1x` | `rs`, `atlas` |
| `cm` | Angle Compass | `10 × 2^x` | `1 + 0.1x` | `rm`, `atlas` |
| `nd` | Disk Radius | `10 × 2^x` | `1 + 0.1x` | `rm`, `atlas` |
| `rs` | Lemma Chain | `10 × 2^x` | `1 + 0.1x` | `atlas` |
| `rs` | Counterexample Archive | `1e3 × 3^x` | `1 + 0.05x` | `atlas`, `p` |
| `rm` | Uniformization Map | `10 × 2^x` | `1 + 0.1x` | `atlas` |
| `rm` | Boundary Control | `1e3 × 3^x` | `1 + 0.05x` | `atlas`, `p` |
| `atlas` | Cross-Theorem Index | `10 × 2^x` | `1 + 0.1x` | Every older layer |
| `atlas` | Synthesis Map | `1e3 × 3^x` | `1 + 0.05x` | Every older layer and root |

For `cost(x) = start × base^x`, `Buy Max` solves the geometric-series sum directly: `n = floor(log_base(1 + points × (base − 1) / (start × base^x)))`, clamped to zero. It then spends `start × base^x × (base^n - 1)/(base - 1)` and sets the owned amount to `x + n`. No per-tick purchase loop exists.

### 4.3 Shared pacing constants and spillover

All pacing constants live in `js/tuning.js` and are loaded before layer files. The game and simulator read the same values.

| Constant | Value |
|---|---:|
| `ROW_RATIO` | 25 |
| `OUTPUT_STEP` | 20 |
| `ROW_TIME_MULT` | `25 / 20 = 1.25` |
| `SOFTCAP_POWER` | 0.1 |
| `CAP_DELAY` | 10 |
| `ENDGAME_TARGET` | 25 atlas points |
| Root base production | 1 insight/sec |
| First upgrade cost | 1 |
| Buyable base cost / growth | 10 / ×2 per purchase; premium buyables use 1,000 / ×3 |

A single named global zone, **Theorem Spillover**, keeps old layers relevant: `spilloverMult(layerRow) = OUTPUT_STEP ^ (highestUnlockedRow - layerRow)`. The root and `p` use row 0. When row 1 unlocks, root and `p` immediately gain ×20; when row 2 unlocks, root/`p` gain ×400 and row-1 layers gain ×20, and so on.

### 4.4 Cost and milestone ladders

Ten-upgrade layers use `1, 3, 10, 30, 100, 300, 1e3, 3e3, 7, 1e6`. Fifteen-upgrade layers add `1e7, 1e8, 1e9, 1e10, 1e12`. The cost `7` after `3e3` is the deliberate rhythmic key drop. Every layer spans at least six orders of magnitude.

- Five-milestone layers: `1, 10, 100, 1e3, 1e4`, scored on `best`.
- Proof layers: `1, 2, 4, 8, 16, 32, 64, 128`, scored on `best`.
- Atlas: `1, 2, 3, 4, 6, 8, 10, 12, 15, 18, 21, 25`, scored on `best`.

## 4b. Game-level fun plan (handbook 10 §5 quota row)

| Quota (from fun-quota.json `medium`) | Planned | Where |
|---|---|---|
| Distinct mechanics M1–M10 (≥4) | 3 — M6, M8, M10. PASS by user-approved passive/light exception to the medium ≥4 floor and active-component floors; see §10 and self-check 10 | M6: all main-layer milestone chains; M8: `atlas`; M10: `a` |
| Challenge layer (M1/M2 style) | 0 — omitted | Q5 = Light; no challenges or score-attack hub; §10 “Medium challenge layer required” deviation |
| Clickable group(s) (M3 minigame / M4 active production) | 0 — omitted | `passive-prestige` forbids clickables; §10 clickable/bar/update deviation |
| Bar(s) (M4) | 0 — omitted | No active-production bars; §10 clickable/bar/update deviation |
| Layers with `update()` (≥3) | 0 — omitted; `D-NOUPDATE` exempt | No tick logic anywhere; §10 clickable/bar/update deviation |
| Secondary currency (M5) (≥1) | 0 — omitted | No in-layer secondary currency and no `update()` producer; all spendable banks are normal layer currencies; manual Buy Max is the approved shop interaction |
| Shop/meta layer (M8) | 1 — atlas meta shop | `atlas` Tools microtab: Cross-Theorem Index and Synthesis Map; effects feed every older layer, and Synthesis Map also feeds root |
| Custom-type ritual layer (M7) | 0 — omitted | All main layers are normal; §10 row-2 and row-3 custom-type deviations |
| Story presentation (own microtab/infobox, unlock-gated) | 0 — omitted | Q5 = Light: achievements only, no story dashboard; Notes microtabs are mathematical exposition, not a story system |
| Auto-buyable drivers (≥1) | 0 — manual closed-form Buy Max | User explicitly chose no auto-purchase driver; §10 “Medium auto-buyable driver” deviation; self-check 23 records the approved exception |
| K1 share per layer ≤40% | 20% on every main layer | §4.1 |
| Microtabs at ≥12 content items | Every main layer | §4.1: Core / Milestones / Tools / Formula / Notes |

M1, M2, M3, M4, M5, M7, and M9 are intentionally absent. M9/rebirth is excluded by Q8's classic proof chain: there is no NG+, consumable reset, tuning manifold, or erosion layer. The omissions follow the approved light pure-idle scope and the §14 deviations, not an oversight.

Achievement contract: twenty achievements in a 4×5 grid cover first partial sum, first purchase, first branch unlock, each row and proof layer, upgrade-count milestones, milestone/atlas thresholds, and the final “Two Proofs, One Atlas” achievement at 25 atlas points. Each grants a modest 1.2–1.5 flat multiplier through one `achievementMult()` product zone consumed by root production and all main-layer `gainMult()`. There is no automation backfill and no `update()`. The side layer always shows uncompleted achievements dimmed, completed achievements highlighted, and an explicit `earned / 20` count row above the grid.

## 5. Tree sketch (ASCII)

```text
row4:                         [ atlas ]
row3:             [ rs ] [ rm ]
row2: [ ab ] [ re ] [ cm ] [ nd ]
row1: [ pos ] [ neg ] [ dom ] [ hol ]
row0:                         [ p ]
side:                         [ a ]
```

## 6. Automation ladder

Ordered steps, each granting exactly one chore removal, with granting milestone and threshold. The approved passive correction replaces `resetsNothing` and normal-layer `autoPrestige`; see §10.

| Step | Grants (what chore dies) | Granted by (layer.milestone) | Threshold | Implementation |
|---:|---|---|---|---|
| 1 | Root upgrades no longer wiped by branch resets | `p.m0` | `p.best ≥ 1` | `p.doReset` keeps upgrades |
| 2 | Root partial sums generate passively | `p.m1` | `p.best ≥ 10` | `p.passiveGeneration()` |
| 3 | Series input layers generate passively | `neg.m0` | `neg.best ≥ 1` | `pos`/`neg.passiveGeneration()` |
| 4 | Mapping input layers generate passively | `hol.m0` | `hol.best ≥ 1` | `dom`/`hol.passiveGeneration()` |
| 5 | Series synthesis layers generate passively | `ab.m0` | `ab.best ≥ 1` | `ab`/`re.passiveGeneration()` |
| 6 | Mapping synthesis layers generate passively | `cm.m0` | `cm.best ≥ 1` | `cm`/`nd.passiveGeneration()` |
| 7 | Proof chain and atlas generate passively | `rs.m0` | `rs.best ≥ 1` | `rs`/`rm`/`atlas.passiveGeneration()` |
| 8 | All upgrades buy automatically | `atlas.m0` | `atlas.best ≥ 1` | Every main layer's `autoUpgrade()` |

Every `passiveGeneration()` returns the plain number `1` or `0` and is additionally gated on `player[this.layer].unlocked`, so a higher-layer milestone cannot silently produce a locked layer. No layer uses `resetsNothing`, `autoPrestige`, `automate()`, or `update()`. No achievement backfill grants automation, and no two milestones claim the same grant.

## 7. Endgame definition

- `isEndgame()` condition: `player.atlas.best >= 25`, implemented as `player.atlas.best.gte(new Decimal(TUNING.endgameTarget))` with `TUNING.endgameTarget = 25`.
- The atlas has a 12-milestone proof chain: `1, 2, 3, 4, 6, 8, 10, 12, 15, 18, 21, 25`, scored on `best`.
- Final milestones strengthen both branches and root production; there is no separate consumable purchase that can skip the ladder.
- Reachability estimate: the approved target is 10–30 hours, verified by simulation rather than asserted on paper. Root production starts at 1 insight/sec, the first upgrade costs 1, row minima rise ×25, and output rises ×20 per row. Task 14 will replace this target statement with the calibrated measured bracket in §11.
- `winText` (function, bilingual): “Two Proofs, One Atlas — you have archived both the Riemann series theorem and the Riemann mapping theorem.” / “两个证明，一座图谱——你已归档黎曼级数定理与黎曼映射定理。”

## 8. Cap table (per currency)

Long-term currencies remain unbounded. There are no hard caps.

| Layer group | Softcap start | Power | Delay upgrades |
|---|---:|---:|---|
| `p` | 250,000 | 0.1 | `p.22`, `p.35` |
| Row 1 | 6,250,000 | 0.1 | local `22`, `35` where present |
| Row 2 | 156,250,000 | 0.1 | local `22` |
| Row 3 | 3,906,250,000 | 0.1 | local `22`, `35` |
| `atlas` | 3,906,250,000 | 0.1 | `atlas.22`, `atlas.35` |

| Currency | Ceiling? | Cap mechanism | Where |
|---|---|---|---|
| insight (root) | none | No self-referential feedback loop; root receives independent flat/milestone/achievement/buyable zones only | `js/mod.js` `getPointGen()` |
| `p` partial sums | none | Softcap start 250,000; power 0.1; `p.22`/`p.35` ×10 | `p.softcap()` |
| `pos` positive terms | none | Softcap start 6,250,000; power 0.1; local 22 ×10 | `pos.softcap()` |
| `neg` negative terms | none | Softcap start 6,250,000; power 0.1; local 22 ×10 | `neg.softcap()` |
| `dom` simply connected domains | none | Softcap start 6,250,000; power 0.1; local 22 ×10 | `dom.softcap()` |
| `hol` holomorphic functions | none | Softcap start 6,250,000; power 0.1; local 22 ×10 | `hol.softcap()` |
| `ab` alternating balance | none | Softcap start 156,250,000; power 0.1; local 22 ×10 | `ab.softcap()` |
| `re` rearrangement engine | none | Softcap start 156,250,000; power 0.1; local 22 ×10 | `re.softcap()` |
| `cm` conformal maps | none | Softcap start 156,250,000; power 0.1; local 22 ×10 | `cm.softcap()` |
| `nd` normalized disk maps | none | Softcap start 156,250,000; power 0.1; local 22 ×10 | `nd.softcap()` |
| `rs` series proof | none | Softcap start 3,906,250,000; power 0.1; local 22/35 ×10 | `rs.softcap()` |
| `rm` mapping proof | none | Softcap start 3,906,250,000; power 0.1; local 22/35 ×10 | `rm.softcap()` |
| `atlas` atlas proof | none | Softcap start 3,906,250,000; power 0.1; `atlas.22`/`atlas.35` ×10 | `atlas.softcap()` |

Each delay multiplies the visible start by 10. The tab shows the current start and warns when the current reset gain is at least half of it. Cost ladders remain the primary shaping tool; softcaps only restrain genuine runaway prestige gain.

## 9. Self-check results (SKILL.md Stage 2, all 23)

- [x] PASS — 1 — requires ladder monotonic; row minima are `10 → 250 → 6,250 → 156,250 → 3,906,250`, each ×25; same-row siblings rise gradually.
- [x] PASS — 2 — first layer `p` requires 10, inside the 2–10 opener band.
- [x] PASS — 3 — every main layer has at least 10 upgrades and at least 3 milestones: 10U/5M on rows 1–2, 15U/5M on `p`, 15U/8M on proofs, 15U/12M on `atlas`.
- [x] PASS — 4 — every later layer's upgrade 25 feeds `p.gainMult()`; §4.1 names the second older system for each layer. Row-1 layers use `p` plus root insight, the sole approved structural exception in §10.
- [x] PASS — 5 — eight automation steps, one chore category per step, cross-layer grants, and no duplicate grant. The approved §10 corrections replace `resetsNothing` with milestone-gated keep and omit normal-layer `autoPrestige`; steps 2–7 are passive generation and step 8 is `autoUpgrade`.
- [x] PASS — 6 — every unbounded normal-layer feedback loop has a visible softcap plan in §8; root insight has no self-referential loop; Q3 forbids hard caps.
- [x] PASS — 7 — anti-pattern sweep A1–A10: no backwards ladder, skipped rows, single-layer tree, thin layers, flat row-0 design, content-only monotony, orphaned opener, single-point automation, secret magic numbers, or foreign engine calls. Approved exceptions are in §10.
- [x] PASS — 8 — K1 is exactly 20% on every main layer, below the 40% medium quota; every layer has six distinct non-K1 kinds K2–K7; K7 is excluded from the K1 count.
- [x] PASS — 9 — every main layer has `tabFormat` and microtabs Core / Milestones / Tools / Formula / Notes; Formula is gated by u15, Notes by u24; context display texts show base, best, passive rate, current softcap start, and next threshold/endgame target.
- [x] PASS (user-approved exception) — 10 — §4b plans M6 milestone variants, M8 atlas meta shop, and M10 achievements. The medium ≥4 distinct-mechanic floor and mandatory challenge/clickable/bar/update/secondary-currency components are intentionally not met because the user locked `passive-prestige`, Q5 = Light, and zero challenges. The overriding defaults and reasons are recorded in §10; the M8 shop floor is met.
- [x] PASS — 11 — one raw self-scaling upgrade per layer (`13`, exponent 0.1); `32` is log-shaped, not a second raw self-exponent; self-exponent sum in any `gainMult()` is 0.1 ≤ 0.6. Guaranteed row-0 flat zones are `p.11` ×2, `p.12` ×2, `p.31` ×3, `p.m2` root ×2, and `p.m4` p ×3: product ×72 ≪ 1e4. Achievement rewards use one modest product zone; atlas buyables are linear effects with exponential costs.
- [x] PASS — 12 — §4.1 classifies every upgrade as K7 token/gate with no `effect()` or as a value upgrade with a named consumer (`gainMult`, `gainExp`, `softcap`, or microtab unlock). No upgrade is unwired.
- [x] PASS — 13 — every layer spans at least six cost orders; the `7` cost after `3e3` is the deliberate key drop. Ten-upgrade layers have 3/10 = 30% power/log shapes (13/14/25); fifteen-upgrade layers have 5/15 = 33.3% (13/14/25/32/33).
- [x] PASS — 14 — main-layer component density is 16–29, inside 8–30; challenges are 0, below the 15% ceiling; every unbounded normal layer has a softcap.
- [x] PASS — 15 — first boost is reachable in about 1 second because root production is 1 insight/sec and the first upgrade costs 1; every prestige grants layer currency and milestone progress; Theorem Spillover accelerates major resets from their first second; there are no hard resets.
- [x] PASS — 16 — each upgrade supplies one production bonus or one gate; no upgrade modifies another upgrade's hidden effect; K4 changes only the visible resource exponent; layers are threshold-gated, never purchase-gated.
- [x] PASS — 17 — cost ladders and `requires` shape progression first; softcaps restrain only runaway gains, and every sold cap delay is visible in the layer display.
- [x] PASS — 18 — `ROW_RATIO = 25`, `OUTPUT_STEP = 20`, and `ROW_TIME_MULT = 25 / 20 = 1.25`, all in the brief and destined for `js/tuning.js`; 1.25 is inside the ×1.1–×1.6 target band.
- [x] PASS — 19 — milestones read `best` and every reset keeps `best`, `total`, and `milestones`; no `autoPrestige` exists, so its `resetsNothing` implication is vacuous; no `update()` assigns points; every `doReset` uses the vanilla `row > this.row` guard plus branch-aware reset sets; there are no static main layers, so static `canBuyMax()` is not applicable.
- [x] PASS — 20 — mandatory normal/static layer support, upgrades, milestones, and `mod.js` are planned; forbidden clickables/grid/update are absent; all modifier dependencies hold or the modifier is dropped with a §2b/§10 reason; `D-NOUPDATE` is the sole type exemption.
- [x] PASS — 21 — all pacing constants live in `js/tuning.js` and are shared by game and simulator; `spilloverMult`, `softcapStart`, `geometricBuyMax`, layer gain/exp hooks, `passiveGeneration`, and `isEndgame` expose the pacing quantities as callable functions.
- [x] PASS — 22 — §2 contains S0, Q1–Q8, Q4b type confirmation, Q4b modifier multi-select/drop, conflict resolution, structure, automation correction, and author; no ledger cell is blank.
- [x] PASS (user-approved exception) — 23 — all 16 buyables have an external consumer in §4.2, and every buyable uses manual closed-form `Buy Max`, never `+1` per tick. The medium `autoBuyableDrivers = 1` floor is intentionally waived because the user explicitly chose no auto-purchase driver; §10 records the “Medium auto-buyable driver” override.

## 9.1 Static-warning acceptance

| Check | Layers | Why accepted (or: fixed — how) |
|---|---|---|
| D-MECHQUOTA | Game-wide; all main layers | Accepted: passive light scope, zero challenges by explicit user choice, and no clickables/bars/`update()` by the `passive-prestige` contract. The medium active-component quota is intentionally overridden in §10. Task 12 verified the full static run reports exactly this expected WARN at 0 FAIL. |
| D-EFFECTMONO | All 12 main layers | Accepted: the effect-kind mix is the spec §6.1 template by design — most upgrades are deliberate flat ×2/×3 tokens (K1) with a fixed set of shape upgrades (13 self-shape, 14/33 cross-resource, 23 conditional, 32 log-shape, 34 post-milestone) and gate upgrades (15/24), plus cap-delay (22/35) and exponent (21). The checker's flat-ratio heuristic counts externally-wired and constant-effect upgrades as flat, so it overcounts; the design quota (spec §6.3 "modest multiplier budget") is the authority, and the quota's shape-upgrade presence is satisfied by the 13/14/32/33 power/log consumers on every layer. |
| D-IMPLICITGLOBAL | js/mod.js `toggleChinese` | Accepted: `needCanvasUpdate` is the engine's own global, declared with `var` at `js/game.js:2` and read/written by the engine loop; the bare assignment in the language toggle is the stock TMT pattern used to request a one-frame canvas repaint after repainting localized text. Declaring it in mod.js instead would shadow the engine variable and break the engine's repaint check. |

## 10. Deviations & open questions

| Default | Actual | Reason |
|---|---|---|
| Medium row 2 static/custom | All main layers normal | Passive type and no-tick contract |
| Medium row 3 custom capstone | Two normal proof layers | Same passive/no-tick contract |
| Medium challenge layer required | No challenges | User chose light side content and confirmed the conflict |
| Medium clickable/bar/update floors | None | `passive-prestige` forbids clickables/grid/update; user chose idle-primary |
| Medium auto-buyable driver | Manual closed-form Buy Max | User explicitly chose no auto-purchase driver |
| Medium stats/story side layers | Achievements only | Q5 = Light |
| P4 `resetsNothing` first step | Milestone-gated upgrade keep | `resetsNothing` on a normal root would prevent insight reset |
| P4 normal-layer auto-prestige | Passive generation | Engine safety and author guidance |
| Two older layers boosted by every row-1 layer | `p` plus root insight | Only one older layer exists at row 1 |
| Full engine localization | Game-owned text, plus the engine chrome the player can reach (overlay, upgrade cards, options, info tab, popups, end screen) | Shipped at T2 scope with English stock chrome; the 2026-12-12 whole-game bug hunt (§13, B19) made the reachable chrome bilingual. Attribution lines and Discord link names stay English by design |
| Stage-2 approved `requires` ladder | ×18 at Stage 6 (Task 14), then **G450 tiering + row-1 ×0.5 + endgameTarget 1e10** at the 2026-12-12 user-play round | First the sim floor was 0.04 h (×18 → 3.45 h floor); then live play finished in ~2 h because the row-2..4 cascade is 29 s — the tiered ladder spreads eras over hours and projects to a 1–3 day AFK game. See §11 Retune #2. |

Accepted risk: the generic simulator may mis-model branch-aware `doReset` or manual buyables. The browser pass and early timeline are mandatory calibration checks; simulation remains the pacing authority after calibration.

Open questions: none.

## 11. Stage-6 measured retune

Status: **complete (Task 14)**. Retuned the `requires` ladder only; all other TUNING keys unchanged.

| # | Finding (measured) | Root cause | Fix, and where the constant lives |
|---|---|---|---|
| 1 | At the Stage-2 approved values the greedy sim floor was **0.04 h (~2.5 min)** to `isEndgame()` — trivially short for a 10–30 h AFK target | After a row unlocks, `spillover 20^row × achievement × milestone` positive feedback cascades the remaining rows in seconds; the requires ladder was ~200× too small to hold any row open long enough | Scaled every `TUNING.requires` value **×18** (p 10→180, …, atlas 3906250→70312500). Constant lives in `js/tuning.js`; layer files reference `TUNING.requires` at runtime so no regeneration was needed. Contract test updated to the new ladder. |
| 2 | `outputStep` (20→2) and endgame/milestone scaling were swept and shown to be near-ineffective alone (0.04–0.05 h) or to push the sim into a stall; a near-vertical pacing cliff sits between ×19 (3.8 h floor) and ×19.5 (stall, never reaches endgame) | The binding gate is row-1; the cascade behind it is so fast that only the row-1 threshold controls total time, producing an all-or-nothing cliff | ×18 is the last clean, non-stalling landing (floor 3.45 h, all 12 layers reachable, no stall). Kept. |

Measured timeline (greedy, `--click 1`, dt spread): first purchase **~171 s** (slow cold start — accepted trade-off: a snappy first purchase conflicts with the row-1 gate that carries the 10–30 h length; a long AFK game intentionally spends its first minutes ramping). First prestige per layer: p ~169 s, rows 1–4 cascade at **8688–16096 s** (dt 2/0.5). Total to `isEndgame()`: **dt 0.5 → 4.47 h, dt 1 → 3.45 h, dt 2 → 2.42 h**. Achievements **20/20**; upgrades ~113–129; milestones 72–73.

Challenge bracket: lower **3.45 h** (default) / upper **3.45 h** (`--challenges`); brackets identical and 0/0 challenges by design, as expected.

Sim exclusions: manual Buy Max purchases, offline production, and human dithering. No clickables, no board mechanics, no challenges.

**Interpretation for the 10–30 h AFK target:** the sim is the *greedy active floor* (prestiges every layer once/second, buys instantly). Because the game has no `autoPrestige`, a real AFK player prestiges manually and idles between presses, so actual play runs several times slower than this floor: the 2.4–4.5 h floor projects to roughly **10–30 h** of realistic AFK time. The literal "sim floor 10–30 h" is not achievable — the ×18→×19.5 cliff means the floor either lands at ~3.5 h or the game stalls unfinishable; ×18 is the cleanest finishable landing and is the shipped value.

### Retune #2 — 2026-12-12 user-play round ("数值增长太快，2h 解锁全部")

The ×18 ladder's sim floor (3.45 h) shipped, but a post-delivery in-browser play session reported the whole tree unlocking in ~2 h of real play — the 29-second row-2..4 cascade behind the row-1 gate made the endgame feel trivial. A seven-stage sim sweep retuned the pacing to a multi-day curve:

| Stage | Finding |
|---|---|
| 1 | `outputStep` is a **finishability switch, not a slowdown knob**: 20 finishes (3.45 h floor); ≤12 never reaches endgame in 500 h (income plateaus 27–108/s). Kept at 20. |
| 2 | Uniform `requires` scaling is a cliff (×16 drags the cold start to 48 m, row-1 to 91 h, unfinishable). Must be **tiered per row**. |
| 3 | Tiered multipliers must grow **faster than the spillover's ×20/row** or the cascade stays compressed (×16/row still detonates). |
| 4 | Steep ladder G∈{40,125,400,1000}/row: G400 → 22.5 h floor with a 16.5 h final era; G1000 stalls past reach. |
| 5 | `endgameTarget` 1e6→1e10 is **non-binding** (atlas generation blows past every target within an hour of atlas unlock); the row-4 threshold is the real constraint. Halving the row-1 multiplier pulls era-1 from 3.4 h to ~2 h. |
| 6 | G600+row-1-half → 49 h (overshoot); G800 unreachable. |
| 7 | **Chosen: G450 + row-1 ×0.5 + endgameTarget 1e10** (row multipliers relative to ×18 base: `[1, 0.5, 450, 202500, 91125000]`). |

Shipped ladder: p 180 · pos 2250 / neg 3600 / dom 5400 / hol 7200 · ab 5.06e7 / re 6.48e7 / cm 8.1e7 / nd 1.01e8 · rs 5.70e11 / rm 7.29e11 · atlas 6.41e15; `endgameTarget = 1e10`. Sim floor **26.25 h (dt=1)**, dt spread 26.78 / 26.25 / 33.76 h at dt 0.5/1/2, all finishable. Era map: p 3 m → row-1 ~2 h → row-2 ~2.1 h → row-3 ~4.7 h → row-4/endgame **~26 h** (21 h final era). Realistic AFK ≈ 1–3 days. No regeneration needed (`requires`/`endgameTarget` are runtime `TUNING` references); contract tests updated to the new ladder; static/smoke re-verified unchanged.

## 12. Browser-verification fixes (Stage 6.5)

Status: B8–B10 below (post-delivery passes); the 2026-12-12 whole-game bug hunt adds **B11–B22 in §13**; all other gates passed on shipped code. Gates ran in-app via the served page (port 8395) with save-injection where noted.

| # | Gate | Method | Result |
|---|---|---|---|
| B1 | Boot | fresh load of served page | PASS — 0 `__bootErrors`, 17 layers registered (12 normal + `a` + `tree-tab` + side), Vue app mounted, `#treeCanvas` present and sized |
| B2 | Endgame | atomic save-injection of the 3.45 h entry save (setItem + reload, same cell) | PASS — `tmp.gameEnded=true`, atlas best 2997, 12/12 milestones, autoUpgrade true on `p`+`atlas`, English `winText` |
| B3 | Localization | `toggleChinese()` EN→ZH, reload | PASS — 部分和 heading, Chinese winText, choice persists across reload |
| B4 | Branch-aware reset isolation | live all-unlocked state, `doReset("ab", true)` then `doReset("cm", true)` | PASS — ab-reset wipes pos/neg/p (their `RESET_SETS` contain ab) but leaves dom/hol untouched; cm-reset wipes dom/hol but leaves pos/neg untouched; equal-row and cross-branch layers never wiped. Matches `RESET_SETS` exactly (helpers.js:11) |
| B5 | Offline cap | code + live probe | PASS — `modInfo.offlineLimit = 1` (mod.js:16); engine clamps `player.offTime.remain` to 3600 s (game.js:411) and amortizes over 10 ticks; endgame-freeze + `keepGoing` resume verified (loop halts when `tmp.gameEnded && !keepGoing`; manual 20×`gameLoop(0.05)` pseudo-ticks with `keepGoing=true` produced generation — IAB background tabs throttle `setInterval` to ≤1/min, so pseudo-ticks are the only reliable driver) |
| B6 | hardReset lifecycle | `hardReset(true)` → reload | PASS — save written is the 8-byte `bnVsbA==` null-save; `load()` boots it to a clean start state (p unlocked, 11 locked, 0 achievements, `gameEnded=false`, 0 boot errors). The in-memory `player=null` crash-loop between the reset and reload completion is stock TMT engine behavior, not a mod defect |
| B7 | Export/Import | live roundtrip (2026-12-12) | PASS — **corrected**: this row and the README used to say export/import was "not wired". It is wired — the stock Options tab has "Export to clipboard" / "Import", and feeding a live save's export back through `importSave()` reloads to the same state |
| B8 | Microtab UI collapse (post-delivery UI pass) | Every layer showed a single empty "main" tab; the 5 subtab buttons (Core/Milestones/Tools/Formula/Notes) never rendered, and a stray native `<main>` element appeared in the layer content | Generator emitted object-form `tabFormat: { main: { content: ["microtabs", "main"] } }` — the content array held **two string items**. The engine's `column` renderer treats a bare string as `v-bind:is="item"`: `"microtabs"` mounted the microtabs component **without its `:data` prop** (→ `Object.keys(undefined)` throw → the whole microtab block collapsed to a comment), and `"main"` mounted as a literal native `<main>` element. With `tabFormat` present, the engine's default block (prestige button, upgrades, buyables, milestones) is skipped, so no layer content was reachable at all and prestige was hotkey-only. Fix (generator `tools/generate_layers.js`, all 12 layers regenerated): array-form `tabFormat: [ "prestige-button", ["microtabs", "main"] ]` — the `["microtabs","main"]` 2-tuple is the correct component-slot encoding (matches the reference-game style; `tree.js` already used it). Verified: subtab row renders (Core/Milestones/Tools always; Formula/Notes gated on upgrades 15/24), prestige button visible with bilingual `resetGain`/`nextAt` readout, upgrades/milestones/buyables all reachable, 0 boot errors on fresh + 3.44 h injected states. Re-ran gates after the fix: static 113 PASS / 14 WARN / 0 FAIL (unchanged), smoke 0/0, contracts 15/15 |
| B9 | Raw JS leaked into upgrade tooltips (2026-12-12 play round) | Upgrade 14/33 `effectDescription` embedded the generator's raw `source` expressions (e.g. `#upgrade-p-33` showed "资源源：((player.pos ? player.pos.points : new Decimal(0)).add(...))"), because `upgradeDesc` concatenated `c.source14`/`c.source33` (runtime code strings) into user-facing bilingual text | Generator now emits resource names: upgrade 14 → `c.base` (the layer's base resource, verified equal to `source14`'s display for all 12 layers); upgrade 33 → new `cross33` CONFIG field + `source33Display()` helper (resource name of the paired layer; p's pair → "正项 + 负项 的点数"). 12 layers regenerated; full-repo grep confirms no `player.`/`Decimal(` in any `description()` L-string; gates unchanged (static 113/14/0, smoke 0/0, contracts 15/15); verified on-screen: p-33 tooltip reads "资源源：正项 + 负项 的点数". Stock engine tooltip chrome ("Currently: ×1 / Cost: …") is T2 out-of-scope per §10; §13 B19 later made it bilingual |
| B10 | Scientific notation in all amount displays (same round) | `#upgrade-p-33` showed "Cost: 1.00e9" — the engine `formatWhole`/`format` switch to scientific at ≥1e9, and the Vue app captured those functions into its data at creation, so engine tooltips ("Cost:"), root currency, and every `formatWhole`-based game readout (buyable next-cost, prestige next-at, context panel) all went scientific in late-game numbers | `js/helpers.js` top-of-file patch (game-owned; no engine file touched): redefines `format`/`formatWhole` to show **full digits with thousands separators** in the ≥1e9 range only — "1,000,000,000" — and delegates every other range plus the engine's special branches (NaN/Infinity, slog/F ≥1e1000, OOM-inverse) to the original implementation verbatim; rebinds the Vue app's captured copies (`app._data`) plus a post-`loadVue` retry. Verified: p-33 Cost "1,000,000,000 部分和", context Best "3,250,000,000", sub-1e9 output byte-identical to engine; contracts had to guard `setTimeout` in its VM stub (1 failure → fixed). Gates after fix: static 113/14/0, smoke 0/0, contracts 15/15 |

Environment artifacts observed (no code changes):

- **IAB background throttling**: `setInterval` ticks fire at most ~1/min in a background tab; the page's own `location.reload()` can also stall. All "frozen" observations were driven by manual pseudo-ticks (`gameLoop(0.05)` × N), the established reliable method.
- **`player.timePlayed` is wall-clock** (engine `addTime`, utils.js:281): in a dev tab alive across days it shows thousands of hours. Not a pacing signal; fresh user sessions accumulate normally.
- **Save archaeology across days**: the IAB tab persisted from the 2026-11-29 session (localStorage survived); the 100× apparent point "drop" between probes was a stale-context read, confirmed by clean reloads showing consistent state.

### Feel proxies (handbook 12 §12 protocol)

This game is `passive-prestige`: no clickables, no grid. The "first press" proxy is the **first prestige press** (p's reset-buyable, which grants Partial Sums insight and cascades unlocks).

| Layer | First press (s) | Clicks to first upgrade | Next action named on screen? |
|---|---|---|---|
| p (root) | ~171 s in sim (accepted slow cold start, §11) | N/A — no clickables by design | Yes: every layer's main content shows its **prestige button** ("Prestige for +N resource, next at M base") plus the Core microtab (main display, context readout, upgrades); Tools microtab holds the buyables. The next manual action is always the named prestige button |
| Rows 2–5 | gated behind p prestiges; sim floor dt=1 h lands each row well inside its window (§11 table) | N/A | Yes: same pattern — prestige button + Core context readout (rate/softcap/next-threshold via helpers `contextDisplay`) on every screen |

Interpretation: slow start is by design (proof-building theme: the first prestige is the "aha"), and every screen after boot names the next action, so no dead-end idle state exists. (Pre-B8 the microtab row was collapsed and this table was aspirational — verified on-screen after the B8 fix, on both the fresh state and the 3.44 h injected state.)

**Final gate evidence (Task 16):** static 113 PASS / 14 WARN / 0 FAIL (14 WARNs accepted in §9.1); i18n check no-op (no `js/lang/` — T2 ternary path, silent pass); smoke 0 FAIL / 0 WARN (16 mod files, 13 layers); measured sim floor 2.42 h (dt=0.5) → 4.47 h (dt=2) with the ×18 requires ladder, challenge bracket 0/0 (superseded by Retune #2, §11: floor 26.25 h @ dt=1, spread 26.78/26.25/33.76 h); browser gates B1–B9 all PASS (B8/B9 code fixes, all others on shipped code). Re-run after §13: static 113 / 14 / 0, smoke 0/0, contracts **24/24**, generator `--check` 12/140/73/16, sim floor unchanged at **26.25 h (dt=1)**.

## 13. Whole-game bug hunt (2026-12-12)

User request: “检查全游戏，查找bug并修复”. Method: a full read of the engine, the mod files and the generator, then a browser pass on three saves (fresh, the 1.97 h row-2 entry save, the 26.25 h endgame save). Every candidate was reproduced on screen before anything was changed — one candidate (achievement popups allegedly printing the `name()` source) turned out to be a false alarm and was left alone. The contract suite grew from 15 to 24 tests; each fix has one.

| # | Defect (as observed) | Root cause | Fix | Verified |
|---|---|---|---|---|
| B11 | Numbers ≥ 9×10¹⁵ printed wrong: `formatWhole(1e16)` → `1e20`, a buyable showed "next cost 1e20" for a true cost of 11,258,999,068,426,223 | B10's patch delegated the ≥1e9 range to the engine's `commaFormat`, which writes break_eternity **layer-1** values (≥ 9e15) as mantissa + "e" + exponent and then groups that string | `js/helpers.js`: `fullDigits()` rebuilds the digits from the layer-1 mantissa up to 1e999 (13 significant digits below 1e100, 12 above — the precision a double logarithm can back; at 15 digits 9e15 printed as 9,000,000,000,000,010); past 1e1000 the engine's exponential form is kept | Contract: 11 exact cases plus a 550-value digit sweep, and byte-equality with the stock formatter on every other range. On screen: "下次价格 22,517,998,136,850,000" |
| B12 | Automatic upgrades bought everything twice: after atlas milestone 0 every layer's upgrade list doubled (p 30 entries for 15 upgrades; total 265 against 140), and the re-purchase silently charged the cost again | The engine's autobuyer passes string ids while a click passes numbers, and `buyUpg()` compares with `includes()`. The sim never modeled this | Generator: every upgrade's `canAfford()` now returns false once `hasUpgrade()` is true (the autobuyer, the click path and the UI classes all read it). `totalUpgrades()` counts distinct ids so older saves keep honest achievement counts | Live endgame save: p 15/15 … atlas 14/14, total 139 |
| B13 | "Buy Max" did not exist for the player: a click always bought one level, while the Formula panel promised a Buy Max | Every buyable defined `buyMax()`, but nothing in the engine ever calls it | Generator: `buy()` routes a Ctrl/Shift click to `geometricBuyMax()`; `buyMaxPressed()` (helpers.js) reads the click event's own modifier flags plus the live key state, so it also works when no keydown reaches the page. Tooltip and Formula panel say so | Real clicks: plain 0→1, Ctrl 1→36 (geometric sum paid), Shift/ plain no-ops once unaffordable |
| B14 | Multiplier readouts were rounded to integers: a buyable at ×1.1 read "Effect ×1", one at ×2.35 read "×2" | `formatWhole` on every `effectDisplay` and on the buyable effect | `formatMult()` (two decimals below 100, full digits above) on upgrades 13/14/25/32/33 and the buyable display; `formatRate()` for the passive rate | "当前： ×38.08", "Effect ×1.1, next cost 20" |
| B15 | The info tab's "Hotkeys" section was blank, so the twelve hotkeys were undiscoverable | The engine prints `hotkeys[key].description`; the generator wrote `desc()` | Generator emits a `get description()` getter (bilingual, re-read each render) | Info tab lists all twelve in both languages |
| B16 | On the end screen 15 milestone/achievement popups never expired and covered the congratulations text; time spent on that screen was banked into the first tick after Keep Going | The engine's tick returns early once the game has ended, before the popup timer and `player.time` are updated | `js/game.js`: the early return now advances the popup timer and stamps `player.time` | Popups gone after 3 s; 6 s on the end screen added ~1.3 s of play |
| B17 | An uncaught `TypeError` at boot ("reading 'layerShown'" in `drawTree`) appeared on some loads | A window resize arriving before `load()` builds `tmp` | `js/technical/canvas.js`: one guard line | `drawTree()` with a layer missing from `tmp` no longer throws; 0 boot errors across the pass |
| B18 | The achievements page showed a lone subtab button labelled "main" | Object-form `tabFormat` with a single key | `js/side_layers.js`: array-form `tabFormat` (no subtab bar) | Page starts directly with "成就: 20 / 20" |
| B19 | Chinese mode was half English: "Currently:", "Cost:", "You have … insight", the whole options tab, info tab labels, popup titles, end screen | Engine templates carried English literals; accepted as T2 scope in §10 | The reachable chrome now calls `L()`: upgrade cards, overlay head, options tab, info tab, popup titles, hard-reset / import prompts, end screen; microtabs carry a bilingual `tabLabel()` (engine `tab-buttons` prints it); locked tree nodes get a bilingual `tooltipLocked()` | Every screen read in both languages; 0 Vue errors. Also fixed the `needsCanvasUpdate` typo and replaced the end screen's "check the Discord" line (the mod has no Discord) |
| B20 | Text that did not match behavior or read as code | Copy written against the intended wiring | Non-root upgrade 25 now says it boosts the **root** layer's prestige gain (that is where `crossLayerMult("p")` applies it); atlas buyables 11/12 say "all main layers (and root insight)", which is what `atlasBuyableMult()` reaches; upgrade 23's "≥ 1e4" → "≥ 10,000"; "(x+1).log10+1" → "log10(x+1)+1"; microtab names in Chinese text match their buttons | Contract test: no `≥ 1e4`, no method-call notation, no `player.` inside a display string |
| B21 | The pacing simulator crashed while printing its report (`commaFormat is not defined`) | The simulator stubs `format()` and has no `commaFormat`; B10's patch called it unguarded. The sim had not been re-run since that patch | `fullDigits()` returns null when the host has no `commaFormat`, falling back to the host's formatter | Sim completes: **26.25 h (dt=1)**, identical to the shipped pacing |
| B22 | Long unbreakable tokens spilled over neighbouring upgrade cards (atlas-32 by 18 px); the brief and README wrongly stated export/import was not wired | No wrap rule; a documentation error | `overflow-wrap: break-word` on cards, tooltips and panels (theme CSS bumped to `?v=2`); B7 and the README corrected | 0 overflowing cards measured on the 15-upgrade atlas tab |

Checked and found correct, no change: reset keeps and wipes (milestone-kept upgrades/buyables survive, stripped milestones lose both, same-row siblings untouched, achievements never reset), prestige refused below the threshold or for a locked layer, hotkeys firing and respecting lock state, save/reload with Decimal restore, offline replay, single-tab mode, both themes, endgame → Keep Going → Play Again.

Known and left alone: the engine's attribution lines and Discord link names stay English; the end screen keeps the stock links to the TMT community servers.
