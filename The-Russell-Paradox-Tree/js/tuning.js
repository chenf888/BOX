// js/tuning.js — the single home for The Russell Paradox Tree's pacing constants.
// Read by the game (layer files, mod.js) AND by tools/simulate.js.
// Every tunable number of the economy lives here: requires ladder, exponents, the
// endgame target, the root softcap, upgrade costs and milestone thresholds.
// The ×n multiplier VALUES are content and live next to their components in the
// layer files (one multiplier table per layer, 09 P66); the zones they fill are
// built by zoneProduct()/zoneLines() below and by globalZones() for the paradox chain.
//
// Row pacing (brief §9 check 18): requires step ROW_RATIO = ×10 per row
// (10 → 100 → 1000 → 10000 → 100000, monotone, inside the ×10–×100 band).
// OUTPUT_STEP ≈ ×16–×40 per era (the bought-up ×n product of that era's zones)
// → per-row time ≈ ×0.25–×0.6, i.e. deeper eras run slightly faster; the Stage-6
// simulator owns the final numbers (brief §11).
var TUNING = {
	baseGain: new Decimal(1), // elements per second at the start of the game
	requires: { el: 10, set: 250, pset: 6250, cls: 156250, typ: 2500000 }, // ×25→×16 chain: era-3→4 wall thinned (sim R5: 3.9e6 classes sat behind the over-prestige bias; ×16 stays inside the D-REQLADDER band)
	exponents: { el: 0.5, set: 1 / 3, pset: 0.25, cls: 0.25, typ: 0.25 }, // P3 decay
	endgameTarget: new Decimal("3e4"), // sim R4: 1e5 Type Levels sat behind the ×50 era-3 wall (27 h); 3e4 keeps the endgame grind ~15–30 min // Type Levels banked on the typ layer → win screen
	elSoftcapStart: new Decimal("1e9"), // el reset-gain safety valve (inert until the endgame era)
	elSoftcapPower: 0.25,
	// Upgrade costs, per layer, in that layer's own currency (upgrade 21 is the deliberate
	// cheap "key" drop — a rhythm breath, handbook 12 rule 10 / c0v1d idiom).
	// Ladder spans 1 → 1.5e7 ≈ 7 orders of magnitude (brief §9 check 13).
	costs: {
		el:   { 11: 1, 12: 12, 13: 90, 14: 700, 15: 5e3, 21: 15, 22: 4e4, 23: 5e5, 24: 1e6, 25: 5e6 }, // in Elements (root, via currencyInternalName); top costs inside the era-1/2 bank
		set:  { 11: 1, 12: 12, 13: 90, 14: 700, 15: 5e3, 21: 15, 22: 2e4, 23: 5e4, 24: 8e4, 25: 1e5 },
		pset: { 11: 1, 12: 12, 13: 90, 14: 700, 15: 5e3, 21: 15, 22: 4e4, 23: 3e5, 24: 8e5, 25: 1e6 },
		cls:  { 11: 1, 12: 12, 13: 90, 14: 700, 15: 5e3, 21: 15, 22: 2e4, 23: 5e4, 24: 1e5, 25: 2e5 }, // in Types (own currency); top costs reachable inside the era-3 bank (~1e5-1e6)
		typ:  { 11: 1, 12: 12, 13: 90, 14: 700, 15: 500, 21: 15, 22: 2e3, 23: 5e3, 24: 1e4, 25: 2e4 }, // in Type Levels (layer own currency); the u15 500 cost opens the key chain before the endgame grind
	},
	// Milestone thresholds, in the layer's own banked currency (best).
	msThresholds: {
		el:   { 0: 100, 1: 1e4, 2: 1e5, 3: 1e6 },
		set:  { 0: 100, 1: 1e4, 2: 1e5, 3: 1e6 },
		pset: { 0: 100, 1: 1e4, 2: 1e5, 3: 1e6 },
		cls:  { 0: 1e4, 1: 1e5, 2: 1e6 },
		typ:  { 0: 100, 1: 1e3, 2: 3e3, 3: 1e4, 4: 2e4 },
	},
}

// ---- single-source multiplier zones (09 P66) ---------------------------------
// zoneProduct: the math side — the product of every active ×n zone.
function zoneProduct(zones) {
	let m = new Decimal(1)
	for (const z of zones) m = m.times(z.v)
	return m
}

// zoneLines: the display side — the same table rendered for the Formula tab.
// Gain zones (v > 1) print ×n; cost zones (v < 1) print ÷(1/v).
// Neutral rows are not shown, so a zone never "lies" about its current value.
function zoneLines(zones) {
	let out = ""
	for (const z of zones) {
		if (z.v === undefined || z.v.eq(1)) continue
		const gain = z.v.gt(1)
		out += "<span style='" + (gain ? "" : "opacity:0.55;") + "font-size:0.92em'>"
			+ (gain ? "×" + format(z.v) : "÷" + format(new Decimal(1).div(z.v)))
			+ " — " + z.n + "</span><br>"
	}
	if (!out) out = L("（当前没有激活的乘区）", "(no active zones)")
	return out
}

// The paradox chain: the typ layer's global ×n upgrades and its final three milestones
// multiply EVERY production and prestige-gain zone of the whole tree. One table,
// consumed by mod.js getPointGen() and by every layer's zoneList().
function globalZones() {
	const z = []
	if (hasUpgrade("typ", 13)) z.push({ n: L("类型提升", "Type lifting"), v: new Decimal(2) })
	if (hasUpgrade("typ", 15)) z.push({ n: L("类型塔", "Type towers"), v: new Decimal(2) })
	if (hasUpgrade("typ", 24)) z.push({ n: L("塔斯基的类型论", "Tarski's type theory"), v: new Decimal(3) })
	if (hasMilestone("typ", 2)) z.push({ n: L("康托尔对角线", "Cantor's diagonal"), v: new Decimal(2) })
	if (hasMilestone("typ", 3)) z.push({ n: L("罗素的 R", "Russell's R"), v: new Decimal(3) })
	if (hasMilestone("typ", 4)) z.push({ n: L("类型论层级：R ∉ R", "The type hierarchy: R ∉ R"), v: new Decimal(4) })
	return z
}

// The template chrome labels the root currency 洞见 (zh) / modInfo.pointsName (en). The later
// declaration in this modFile shadows utils.js's (Stage 6.5 finding #2: zh mode printed 洞见
// for Elements). Keep both branches in the game's own voice.
function pointsNameLabel() { return L("元素", modInfo.pointsName); }
