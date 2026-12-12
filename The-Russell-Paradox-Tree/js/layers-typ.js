// js/layers-typ.js — row 4: the Type layer (τ). Russell's 1908 cure:
// "not every coherent expression forms a set; each type may only contain elements of lower types."
// Base currency: Types (player.cls.points). Prestige: Types → Type Levels (player.typ.points),
// gain = (types/2.5e6)^0.25 × zones. Bank 30,000 Type Levels (TUNING.endgameTarget) to win.

function typUpCost() {
	return new Decimal(TUNING.costs.typ[this.id]).times(tmp.typ.costMult)
}

addLayer("typ", {
	name: "Type",
	symbol: "τ",
	position: 0,
	row: 4,
	color: "#E05B5B",
	resource: "Type Levels",
	baseResource: "Types",
	baseAmount() { return player.cls.points },
	requires: new Decimal(TUNING.requires.typ),
	type: "normal",
	exponent: TUNING.exponents.typ,

	// ---- multiplier zones (P66 single source) ----
	// Type-Level-gain zones: ×n multipliers on the typ prestige gain.
	zoneList() {
		const z = []
		const add = function(n, v) { z.push({ n: n, v: v }) }
		if (hasUpgrade("typ", 11)) add(L("简单类型论", "Simple type theory"), new Decimal(2))
		if (hasUpgrade("typ", 14)) add(L("依赖类型", "Dependent types"), new Decimal(3))
		if (hasUpgrade("typ", 21)) add(L("宇宙多态", "Universe polymorphism"), new Decimal(3))
		if (hasMilestone("typ", 0)) add(L("第一个类型 τ₀", "First type τ₀"), new Decimal(2))
		const g = globalZones()
		for (let i = 0; i < g.length; i++) z.push(g[i])
		return z
	},
	gainMult() { return zoneProduct(this.zoneList()) },
	costList() {
		const z = []
		if (hasUpgrade("typ", 22)) z.push({ n: L("累积宇宙", "Cumulative universes"), v: new Decimal(0.5) })
		return z
	},
	costMult() { return zoneProduct(this.costList()) },

	startData() { return {
		unlocked: false,
		points: new Decimal(0),
		best: new Decimal(0),
		total: new Decimal(0),
	}},

	doReset(resettingLayer) {
		// The type layer is the top row: nothing resets it. The guard is kept for the
		// N-MSDESTROY contract (milestones score on best/total, so both are kept in every doReset).
		if (layers[resettingLayer].row > this.row)
			layerDataReset(this.layer, ["unlocked", "best", "total", "upgrades", "milestones"])
	},

	tooltipLocked() { let n = format(TUNING.requires.typ); return L("在 " + n + " 个型时解锁。当前：" + formatWhole(player.cls.points), "Unlocks at " + n + " types. You have " + formatWhole(player.cls.points)) },
	tooltip() { return L("型：解决罗素悖论的一层。再生以获取型层数，攒到 30,000 即通关。", "Type: the layer that resolves Russell's paradox. Prestige for Type Levels — bank 30,000 to win.") },

	hotkeys: [
		{key: "t",
		 description() { return L("t：再生型以获取型层数", "t: reset Types for Type Levels") },
		 onPress() { if (canReset(this.layer)) doReset(this.layer) },
		},
	],

	// ---- upgrades: all effects are ×n multipliers (global zones live in globalZones, tuning.js) ----
	upgrades: {
		11: {
			title() { return L("简单类型论", "Simple type theory") },
			description() { return L("型层数收益 ×2。", "Type Level gain ×2.") },
			cost: typUpCost,
			effect() { return new Decimal(2) },
			effectDisplay() { return L("型层数收益", "Type Level gain") + " ×" + format(this.effect()) },
		},
		12: {
			title() { return L("类型擦除", "Type erasure") },
			description() { return L("型收益 ×3。", "Type gain ×3.") },
			cost: typUpCost,
			unlocked() { return hasUpgrade("typ", 11) },
			effect() { return new Decimal(3) },
			effectDisplay() { return L("型收益", "Type gain") + " ×" + format(this.effect()) },
		},
		13: {
			title() { return L("类型提升", "Type lifting") },
			description() { return L("全局：所有产量与所有再生收益 ×2。", "Global: all production and all prestige gains ×2.") },
			cost: typUpCost,
			unlocked() { return hasUpgrade("typ", 12) },
			effect() { return new Decimal(2) },
			effectDisplay() { return L("全局乘数", "Global multiplier") + " ×" + format(this.effect()) },
		},
		14: {
			title() { return L("依赖类型", "Dependent types") },
			description() { return L("型层数收益 ×3。", "Type Level gain ×3.") },
			cost: typUpCost,
			unlocked() { return hasUpgrade("typ", 13) },
			effect() { return new Decimal(3) },
			effectDisplay() { return L("型层数收益", "Type Level gain") + " ×" + format(this.effect()) },
		},
		15: {
			title() { return L("类型塔", "Type towers") },
			description() { return L("全局：所有产量与所有再生收益 ×2。", "Global: all production and all prestige gains ×2.") },
			cost: typUpCost,
			unlocked() { return hasUpgrade("typ", 14) },
			effect() { return new Decimal(2) },
			effectDisplay() { return L("全局乘数", "Global multiplier") + " ×" + format(this.effect()) },
		},
		21: {
			title() { return L("宇宙多态", "Universe polymorphism") },
			description() { return L("型层数收益 ×3。", "Type Level gain ×3.") },
			cost: typUpCost,
			unlocked() { return hasUpgrade("typ", 15) },
			effect() { return new Decimal(3) },
			effectDisplay() { return L("型层数收益", "Type Level gain") + " ×" + format(this.effect()) },
		},
		22: {
			title() { return L("累积宇宙", "Cumulative universes") },
			description() { return L("本层升级成本 ×0.5。", "This layer's upgrade costs ×0.5.") },
			cost: typUpCost,
			unlocked() { return hasUpgrade("typ", 21) },
			effect() { return new Decimal(0.5) },
			effectDisplay() { return L("升级成本", "Upgrade cost") + " ×" + format(this.effect()) },
		},
		23: {
			title() { return L("集合论语义", "Set-theoretic semantics") },
			description() { return L("类层升级成本 ×0.5。", "Class-layer upgrade costs ×0.5.") },
			cost: typUpCost,
			unlocked() { return hasUpgrade("typ", 22) },
			effect() { return new Decimal(0.5) },
			effectDisplay() { return L("类层升级成本", "Class-layer upgrade cost") + " ×" + format(this.effect()) },
		},
		24: {
			title() { return L("类型论塔斯基", "Type-theoretic Tarski") },
			description() { return L("全局：所有产量与所有再生收益 ×3。", "Global: all production and all prestige gains ×3.") },
			cost: typUpCost,
			unlocked() { return hasUpgrade("typ", 23) },
			effect() { return new Decimal(3) },
			effectDisplay() { return L("全局乘数", "Global multiplier") + " ×" + format(this.effect()) },
		},
		25: {
			title() { return L("非归谬性", "Impredicativity") },
			description() { return L("幂集层升级成本 ×0.5。", "Powerset-layer upgrade costs ×0.5.") },
			cost: typUpCost,
			unlocked() { return hasUpgrade("typ", 24) },
			effect() { return new Decimal(0.5) },
			effectDisplay() { return L("幂集层升级成本", "Powerset-layer upgrade cost") + " ×" + format(this.effect()) },
		},
	},

	// ---- the paradox chain: the last five milestones resolve Russell's paradox ----
	milestones: {
		0: {
			name() { return L("第一个类型 τ₀", "First type τ₀") },
			requirementDescription() { return L("单次再生至少 100 个型层数", "Bank 100 Type Levels in one reset") },
			effectDescription() { return L("型层数收益 ×2。", "Type Level gain ×2.") },
			done() { return player.typ.best.gte(TUNING.msThresholds.typ[0]) },
		},
		1: {
			name() { return L("类型层级 τₙ₊₁ ⊇ 𝒫(τₙ)", "Type hierarchy τₙ₊₁ ⊇ 𝒫(τₙ)") },
			requirementDescription() { return L("单次再生至少 1,000 个型层数", "Bank 1,000 Type Levels in one reset") },
			effectDescription() { return L("型收益 ×3。", "Type gain ×3.") },
			unlocked() { return hasMilestone("typ", 0) },
			done() { return player.typ.best.gte(TUNING.msThresholds.typ[1]) },
		},
		2: {
			name() { return L("康托尔对角线", "Cantor's diagonal") },
			requirementDescription() { return L("单次再生至少 3,000 个型层数", "Bank 3,000 Type Levels in one reset") },
			effectDescription() { return L("全局：所有产量与所有再生收益 ×2。", "Global: all production and all prestige gains ×2.") },
			unlocked() { return hasMilestone("typ", 1) },
			done() { return player.typ.best.gte(TUNING.msThresholds.typ[2]) },
		},
		3: {
			name() { return L("罗素：R = {x : x ∉ x}", "Russell: R = {x : x ∉ x}") },
			requirementDescription() { return L("单次再生至少 10,000 个型层数", "Bank 10,000 Type Levels in one reset") },
			effectDescription() { return L("全局：所有产量与所有再生收益 ×3。", "Global: all production and all prestige gains ×3.") },
			unlocked() { return hasMilestone("typ", 2) },
			done() { return player.typ.best.gte(TUNING.msThresholds.typ[3]) },
		},
		4: {
			name() { return L("类型论层级：R ∉ R", "The type hierarchy: R ∉ R") },
			requirementDescription() { return L("单次再生至少 20,000 个型层数", "Bank 20,000 Type Levels in one reset") },
			effectDescription() { return L("全局：所有产量与所有再生收益 ×4。悖论已解。", "Global: all production and all prestige gains ×4. The paradox is resolved.") },
			unlocked() { return hasMilestone("typ", 3) },
			done() { return player.typ.best.gte(TUNING.msThresholds.typ[4]) },
		},
	},

	tabFormat: [
		"main-display",
		"prestige-button",
		["display-text", function() {
			let n = formatWhole(player.typ.points)
			let t = format(TUNING.endgameTarget)
			return L("终局：型层数 " + n + " / " + t + "。", "Endgame: Type Levels " + n + " / " + t + ".")
		}],
		["microtabs", "stuff"],
	],
	microtabs: {
		stuff: {
			"Upgrades": {
				tabLabel() { return L("升级", "Upgrades") },
				content: ["upgrades"],
			},
			"Milestones": {
				tabLabel() { return L("悖论链", "Paradox chain") },
				content: ["milestones"],
			},
			"Zones": {
				tabLabel() { return L("乘区", "Zones") },
				content: [
					["display-text", function() {
						let s = L("型层数收益乘区（每次再生）：<br>", "Type Level-gain zones (per prestige):<br>")
						s += zoneLines(layers.typ.zoneList())
						s += L("升级成本区：<br>", "Upgrade-cost zones:<br>")
						s += zoneLines(layers.typ.costList())
						s += L("全局悖论乘区（作用于全树）：<br>", "Global paradox zones (whole tree):<br>")
						s += zoneLines(globalZones())
						return s
					}],
				],
			},
		},
	},
})
