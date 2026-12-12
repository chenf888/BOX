// js/layers-set.js — row 1: the Set layer ({}, ∅).
// Base currency: Sets (player.el.points). Prestige: Sets → Powersets (player.set.points),
// gain = (sets/100)^(1/3) × zones.

function setUpCost() {
	return new Decimal(TUNING.costs.set[this.id]).times(tmp.set.costMult)
}

addLayer("set", {
	name: "Set",
	symbol: "{}",
	position: 0,
	row: 1,
	color: "#57D6A3",
	resource: "Powersets",
	baseResource: "Sets",
	baseAmount() { return player.el.points },
	requires: new Decimal(TUNING.requires.set),
	type: "normal",
	exponent: TUNING.exponents.set,

	// ---- multiplier zones (P66 single source) ----
	// Powerset-gain zones: ×n multipliers on the set prestige gain (Powersets per press).
	zoneList() {
		const z = []
		const add = function(n, v) { z.push({ n: n, v: v }) }
		if (hasUpgrade("set", 12)) add(L("并集 ⋃", "Union ⋃"), new Decimal(2))
		if (hasUpgrade("set", 14)) add(L("幂集 𝒫", "Power set 𝒫"), new Decimal(3))
		if (hasUpgrade("set", 21)) add(L("斐波那契集", "Fibonacci sets"), new Decimal(3))
		if (hasUpgrade("set", 23)) add(L("序数 ω", "Ordinals ω"), new Decimal(3))
		if (hasUpgrade("pset", 12)) add(L("康托尔定理（幂集层）", "Cantor's theorem (pset layer)"), new Decimal(2))
		if (hasUpgrade("pset", 22)) add(L("奎因-高曼（幂集层）", "Quine–Gordon (pset layer)"), new Decimal(3))
		if (hasMilestone("set", 0)) add(L("戴德金有限", "Dedekind-finite"), new Decimal(2))
		if (hasMilestone("set", 2)) add(L("ℵ₀", "ℵ₀"), new Decimal(3))
		if (hasMilestone("set", 3)) add(L("ℵ₁", "ℵ₁"), new Decimal(3))
		if (hasMilestone("pset", 1)) add(L("幂集代数（幂集层）", "Powerset algebra (pset layer)"), new Decimal(2))
		const g = globalZones()
		for (let i = 0; i < g.length; i++) z.push(g[i])
		return z
	},
	gainMult() { return zoneProduct(this.zoneList()) },
	costList() {
		const z = []
		if (hasUpgrade("set", 22)) z.push({ n: L("集合论秩", "Set-theoretic rank"), v: new Decimal(0.5) })
		if (hasUpgrade("el", 25)) z.push({ n: L("洛文海姆-斯科勒姆（元素层）", "Löwenheim–Skolem (el layer)"), v: new Decimal(0.5) })
		if (hasUpgrade("pset", 24)) z.push({ n: L("罗素-怀特海德（幂集层）", "Russell–Whitehead (pset layer)"), v: new Decimal(0.5) })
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

	tooltipLocked() { let n = format(TUNING.requires.set); return L("在 " + n + " 个集合时解锁。当前：" + formatWhole(player.el.points), "Unlocks at " + n + " sets. You have " + formatWhole(player.el.points)) },

	hotkeys: [
		{key: "s",
		 description() { return L("s：再生集合以获取幂集", "s: reset Sets for Powersets") },
		 onPress() { if (canReset(this.layer)) doReset(this.layer) },
		},
	],

	// ---- upgrades: all effects are ×n multipliers on named zones ----
	upgrades: {
		11: {
			title() { return L("空集 ∅", "Empty set ∅") },
			description() { return L("元素产量 ×2。", "Element production ×2.") },
			cost: setUpCost,
			effect() { return new Decimal(2) },
			effectDisplay() { return L("元素产量", "Element production") + " ×" + format(this.effect()) },
		},
		12: {
			title() { return L("并集 ⋃", "Union ⋃") },
			description() { return L("幂集收益 ×2。", "Powerset gain ×2.") },
			cost: setUpCost,
			unlocked() { return hasUpgrade("set", 11) },
			effect() { return new Decimal(2) },
			effectDisplay() { return L("幂集收益", "Powerset gain") + " ×" + format(this.effect()) },
		},
		13: {
			title() { return L("交集 ⋂", "Intersection ⋂") },
			description() { return L("元素产量 ×2。", "Element production ×2.") },
			cost: setUpCost,
			unlocked() { return hasUpgrade("set", 12) },
			effect() { return new Decimal(2) },
			effectDisplay() { return L("元素产量", "Element production") + " ×" + format(this.effect()) },
		},
		14: {
			title() { return L("幂集 𝒫", "Power set 𝒫") },
			description() { return L("幂集收益 ×3。", "Powerset gain ×3.") },
			cost: setUpCost,
			unlocked() { return hasUpgrade("set", 13) },
			effect() { return new Decimal(3) },
			effectDisplay() { return L("幂集收益", "Powerset gain") + " ×" + format(this.effect()) },
		},
		15: {
			title() { return L("笛卡尔积", "Cartesian product") },
			description() { return L("元素产量 ×2。", "Element production ×2.") },
			cost: setUpCost,
			unlocked() { return hasUpgrade("set", 14) },
			effect() { return new Decimal(2) },
			effectDisplay() { return L("元素产量", "Element production") + " ×" + format(this.effect()) },
		},
		21: {
			title() { return L("斐波那契集", "Fibonacci sets") },
			description() { return L("幂集收益 ×3。", "Powerset gain ×3.") },
			cost: setUpCost,
			unlocked() { return hasUpgrade("set", 15) },
			effect() { return new Decimal(3) },
			effectDisplay() { return L("幂集收益", "Powerset gain") + " ×" + format(this.effect()) },
		},
		22: {
			title() { return L("集合论秩", "Set-theoretic rank") },
			description() { return L("本层升级成本 ×0.5。", "This layer's upgrade costs ×0.5.") },
			cost: setUpCost,
			unlocked() { return hasUpgrade("set", 21) },
			effect() { return new Decimal(0.5) },
			effectDisplay() { return L("升级成本", "Upgrade cost") + " ×" + format(this.effect()) },
		},
		23: {
			title() { return L("序数 ω", "Ordinals ω") },
			description() { return L("幂集收益 ×3。", "Powerset gain ×3.") },
			cost: setUpCost,
			unlocked() { return hasUpgrade("set", 22) },
			effect() { return new Decimal(3) },
			effectDisplay() { return L("幂集收益", "Powerset gain") + " ×" + format(this.effect()) },
		},
		24: {
			title() { return L("基数运算", "Cardinal arithmetic") },
			description() { return L("元素层升级成本 ×0.5。", "Element-layer upgrade costs ×0.5.") },
			cost: setUpCost,
			unlocked() { return hasUpgrade("set", 23) },
			effect() { return new Decimal(0.5) },
			effectDisplay() { return L("元素层升级成本", "Element-layer upgrade cost") + " ×" + format(this.effect()) },
		},
		25: {
			title() { return L("布拉里-福尔蒂悖论", "Burali-Forti paradox") },
			description() { return L("元素产量 ×3。", "Element production ×3.") },
			cost: setUpCost,
			unlocked() { return hasUpgrade("set", 24) },
			effect() { return new Decimal(3) },
			effectDisplay() { return L("元素产量", "Element production") + " ×" + format(this.effect()) },
		},
	},

	milestones: {
		0: {
			name() { return L("戴德金有限", "Dedekind-finite") },
			requirementDescription() { return L("单次再生至少 100 个幂集", "Bank 100 powersets in one reset") },
			effectDescription() { return L("幂集收益 ×2。", "Powerset gain ×2.") },
			done() { return player.set.best.gte(TUNING.msThresholds.set[0]) },
		},
		1: {
			name() { return L("康托尔跳跃", "Cantor's jump") },
			requirementDescription() { return L("单次再生至少 10,000 个幂集", "Bank 10,000 powersets in one reset") },
			effectDescription() { return L("元素产量 ×2。", "Element production ×2.") },
			unlocked() { return hasMilestone("set", 0) },
			done() { return player.set.best.gte(TUNING.msThresholds.set[1]) },
		},
		2: {
			name() { return L("ℵ₀", "ℵ₀") },
			requirementDescription() { return L("单次再生至少 100,000 个幂集", "Bank 100,000 powersets in one reset") },
			effectDescription() { return L("幂集收益 ×3。", "Powerset gain ×3.") },
			unlocked() { return hasMilestone("set", 1) },
			done() { return player.set.best.gte(TUNING.msThresholds.set[2]) },
		},
		3: {
			name() { return L("ℵ₁", "ℵ₁") },
			requirementDescription() { return L("单次再生至少 1,000,000 个幂集", "Bank 1,000,000 powersets in one reset") },
			effectDescription() { return L("幂集收益 ×3，元素产量 ×3。", "Powerset gain ×3, element production ×3.") },
			unlocked() { return hasMilestone("set", 2) },
			done() { return player.set.best.gte(TUNING.msThresholds.set[3]) },
		},
	},

	tabFormat: [
		"main-display",
		"prestige-button",
		["display-text", function() {
			let n = format(TUNING.requires.pset)
			return L("下一层：幂集层在 " + n + " 个幂集时解锁。", "Next layer: the powerset layer unlocks at " + n + " powersets.")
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
						let s = L("幂集收益乘区（每次再生）：<br>", "Powerset-gain zones (per prestige):<br>")
						s += zoneLines(layers.set.zoneList())
						s += L("升级成本区：<br>", "Upgrade-cost zones:<br>")
						s += zoneLines(layers.set.costList())
						s += L("全局悖论乘区（作用于全树）：<br>", "Global paradox zones (whole tree):<br>")
						s += zoneLines(globalZones())
						return s
					}],
				],
			},
		},
	},
})
