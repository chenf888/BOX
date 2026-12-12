// js/layers-cls.js — row 3: the Class layer (C).
// "The set of all sets" is only a Class. Base currency: Classes (player.pset.points).
// Prestige: Classes → Types (player.cls.points), gain = (classes/10000)^0.25 × zones.

function clsUpCost() {
	return new Decimal(TUNING.costs.cls[this.id]).times(tmp.cls.costMult)
}

addLayer("cls", {
	name: "Class",
	symbol: "C",
	position: 0,
	row: 3,
	color: "#C86FD6",
	resource: "Types",
	baseResource: "Classes",
	baseAmount() { return player.pset.points },
	requires: new Decimal(TUNING.requires.cls),
	type: "normal",
	exponent: TUNING.exponents.cls,

	// ---- multiplier zones (P66 single source) ----
	// Type-gain zones: ×n multipliers on the cls prestige gain (Types per press).
	zoneList() {
		const z = []
		const add = function(n, v) { z.push({ n: n, v: v }) }
		if (hasUpgrade("cls", 11)) add(L("真类", "Proper classes"), new Decimal(2))
		if (hasUpgrade("cls", 14)) add(L("基数不变量", "Cardinal invariants"), new Decimal(5))
		if (hasUpgrade("cls", 21)) add(L("大基数", "Large cardinals"), new Decimal(6))
		if (hasUpgrade("cls", 25)) add(L("马洛基数", "Mahlo cardinals"), new Decimal(4))
		if (hasUpgrade("typ", 12)) add(L("类型擦除（型层）", "Type erasure (typ layer)"), new Decimal(3))
		if (hasMilestone("cls", 0)) add(L("类抽象", "Class abstraction"), new Decimal(2))
		if (hasMilestone("cls", 2)) add(L("集合论宇宙", "Set-theoretic universe"), new Decimal(3))
		if (hasMilestone("typ", 1)) add(L("类型层级 τₙ₊₁ ⊇ 𝒫(τₙ)（型层）", "Type hierarchy τₙ₊₁ ⊇ 𝒫(τₙ) (typ layer)"), new Decimal(3))
		const g = globalZones()
		for (let i = 0; i < g.length; i++) z.push(g[i])
		return z
	},
	gainMult() { return zoneProduct(this.zoneList()) },
	costList() {
		const z = []
		if (hasUpgrade("cls", 23)) z.push({ n: L("不可达宇宙", "Inaccessible world"), v: new Decimal(0.5) })
		if (hasUpgrade("typ", 23)) z.push({ n: L("集合论语义（型层）", "Set-theoretic semantics (typ layer)"), v: new Decimal(0.5) })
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
		if (layers[resettingLayer].row > this.row)
			layerDataReset(this.layer, ["unlocked", "best", "total", "upgrades", "milestones"])
	},

	tooltipLocked() { let n = format(TUNING.requires.cls); return L("在 " + n + " 个类时解锁。当前：" + formatWhole(player.pset.points), "Unlocks at " + n + " classes. You have " + formatWhole(player.pset.points)) },

	hotkeys: [
		{key: "c",
		 description() { return L("c：再生类以获取型", "c: reset Classes for Types") },
		 onPress() { if (canReset(this.layer)) doReset(this.layer) },
		},
	],

	// ---- upgrades: all effects are ×n multipliers on named zones ----
	upgrades: {
		11: {
			title() { return L("真类", "Proper classes") },
			description() { return L("型收益 ×2。", "Type gain ×2.") },
			cost: clsUpCost,
			effect() { return new Decimal(2) },
			effectDisplay() { return L("型收益", "Type gain") + " ×" + format(this.effect()) },
		},
		12: {
			title() { return L("冯·诺依曼序数", "von Neumann ordinals") },
			description() { return L("类收益 ×3。", "Class gain ×3.") },
			cost: clsUpCost,
			unlocked() { return hasUpgrade("cls", 11) },
			effect() { return new Decimal(3) },
			effectDisplay() { return L("类收益", "Class gain") + " ×" + format(this.effect()) },
		},
		13: {
			title() { return L("格罗滕迪克宇宙", "Grothendieck universe") },
			description() { return L("元素产量 ×2。", "Element production ×2.") },
			cost: clsUpCost,
			unlocked() { return hasUpgrade("cls", 12) },
			effect() { return new Decimal(2) },
			effectDisplay() { return L("元素产量", "Element production") + " ×" + format(this.effect()) },
		},
		14: {
			title() { return L("基数不变量", "Cardinal invariants") },
			description() { return L("型收益 ×5。", "Type gain ×5.") },
			cost: clsUpCost,
			unlocked() { return hasUpgrade("cls", 13) },
			effect() { return new Decimal(5) },
			effectDisplay() { return L("型收益", "Type gain") + " ×" + format(this.effect()) },
		},
		15: {
			title() { return L("埃尔德什基数", "Erdős cardinal") },
			description() { return L("类收益 ×3。", "Class gain ×3.") },
			cost: clsUpCost,
			unlocked() { return hasUpgrade("cls", 14) },
			effect() { return new Decimal(3) },
			effectDisplay() { return L("类收益", "Class gain") + " ×" + format(this.effect()) },
		},
		21: {
			title() { return L("大基数", "Large cardinals") },
			description() { return L("型收益 ×6。", "Type gain ×6.") },
			cost: clsUpCost,
			unlocked() { return hasUpgrade("cls", 15) },
			effect() { return new Decimal(6) },
			effectDisplay() { return L("型收益", "Type gain") + " ×" + format(this.effect()) },
		},
		22: {
			title() { return L("可测基数", "Measurable cardinal") },
			description() { return L("元素产量 ×3。", "Element production ×3.") },
			cost: clsUpCost,
			unlocked() { return hasUpgrade("cls", 21) },
			effect() { return new Decimal(3) },
			effectDisplay() { return L("元素产量", "Element production") + " ×" + format(this.effect()) },
		},
		23: {
			title() { return L("不可达宇宙", "Inaccessible world") },
			description() { return L("本层升级成本 ×0.5。", "This layer's upgrade costs ×0.5.") },
			cost: clsUpCost,
			unlocked() { return hasUpgrade("cls", 22) },
			effect() { return new Decimal(0.5) },
			effectDisplay() { return L("升级成本", "Upgrade cost") + " ×" + format(this.effect()) },
		},
		24: {
			title() { return L("超紧基数", "Supercompact") },
			description() { return L("类收益 ×2。", "Class gain ×2.") },
			cost: clsUpCost,
			unlocked() { return hasUpgrade("cls", 23) },
			effect() { return new Decimal(2) },
			effectDisplay() { return L("类收益", "Class gain") + " ×" + format(this.effect()) },
		},
		25: {
			title() { return L("马洛基数", "Mahlo cardinals") },
			description() { return L("型收益 ×4。", "Type gain ×4.") },
			cost: clsUpCost,
			unlocked() { return hasUpgrade("cls", 24) },
			effect() { return new Decimal(4) },
			effectDisplay() { return L("型收益", "Type gain") + " ×" + format(this.effect()) },
		},
	},

	milestones: {
		0: {
			name() { return L("类抽象", "Class abstraction") },
			requirementDescription() { return L("单次再生至少 10,000 个型", "Bank 10,000 types in one reset") },
			effectDescription() { return L("型收益 ×2。", "Type gain ×2.") },
			done() { return player.cls.best.gte(TUNING.msThresholds.cls[0]) },
		},
		1: {
			name() { return L("冯·诺依曼层级 Vα", "von Neumann hierarchy Vα") },
			requirementDescription() { return L("单次再生至少 100,000 个型", "Bank 100,000 types in one reset") },
			effectDescription() { return L("类收益 ×2。", "Class gain ×2.") },
			unlocked() { return hasMilestone("cls", 0) },
			done() { return player.cls.best.gte(TUNING.msThresholds.cls[1]) },
		},
		2: {
			name() { return L("集合论宇宙", "Set-theoretic universe") },
			requirementDescription() { return L("单次再生至少 1,000,000 个型", "Bank 1,000,000 types in one reset") },
			effectDescription() { return L("型收益 ×3。", "Type gain ×3.") },
			unlocked() { return hasMilestone("cls", 1) },
			done() { return player.cls.best.gte(TUNING.msThresholds.cls[2]) },
		},
	},

	tabFormat: [
		"main-display",
		"prestige-button",
		["display-text", function() {
			let n = format(TUNING.requires.typ)
			return L("下一层：型层在 " + n + " 个型时解锁。", "Next layer: the type layer unlocks at " + n + " types.")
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
				tabLabel() { return L("里程碑", "Milestones") },
				content: ["milestones"],
			},
			"Zones": {
				tabLabel() { return L("乘区", "Zones") },
				content: [
					["display-text", function() {
						let s = L("型收益乘区（每次再生）：<br>", "Type-gain zones (per prestige):<br>")
						s += zoneLines(layers.cls.zoneList())
						s += L("升级成本区：<br>", "Upgrade-cost zones:<br>")
						s += zoneLines(layers.cls.costList())
						s += L("全局悖论乘区（作用于全树）：<br>", "Global paradox zones (whole tree):<br>")
						s += zoneLines(globalZones())
						return s
					}],
				],
			},
		},
	},
})
