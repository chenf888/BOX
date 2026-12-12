// js/layers-el.js — row 0: the Element layer (∈).
// Base currency: Elements (the root, player.points, produced by mod.js getPointGen).
// Prestige: Elements → Sets (player.el.points), gain = (elements/10)^0.5 × zones.

// Every element-layer upgrade is paid in Elements; the cost is halved per owned cost-zone ×0.5.

// Row-0 upgrades are paid in the ROOT currency (Elements), not the layer's own currency
// (Sets): the engine default is player[layer].points. The author's first-boost-within-10-seconds
// rule (12 §1) requires el upgrades to flow from the very first second (Stage 6.5 finding #1).
const elUpgradePay = {
	currencyInternalName: "points",
	currencyDisplayName() { return L("元素", "Elements") },
}
function elUpCost() {
	return new Decimal(TUNING.costs.el[this.id]).times(tmp.el.costMult)
}

addLayer("el", {
	name: "Element",
	symbol: "∈",
	position: 0,
	row: 0,
	color: "#4FA3E0",
	resource: "Sets",
	baseResource: "Elements",
	baseAmount() { return player.points },
	requires: new Decimal(TUNING.requires.el),
	type: "normal",
	exponent: TUNING.exponents.el,

	// Softcap: the el reset-gain safety valve (inert until the endgame era; P12 defense).
	softcap() { return TUNING.elSoftcapStart },
	softcapPower() { return TUNING.elSoftcapPower },

	// ---- multiplier zones (P66 single source: one table, math + display read it) ----
	// Set-gain zones: ×n multipliers on the el prestige gain (Sets per press).
	zoneList() {
		const z = []
		const add = function(n, v) { z.push({ n: n, v: v }) }
		if (hasUpgrade("el", 14)) add(L("配对函数", "Pairing function"), new Decimal(2))
		if (hasUpgrade("el", 21)) add(L("佐恩引理", "Zorn's lemma"), new Decimal(2))
		if (hasUpgrade("el", 22)) add(L("选择公理", "Axiom of choice"), new Decimal(3))
		if (hasMilestone("el", 2)) add(L("序对 (x,y)", "Order pair (x,y)"), new Decimal(2))
		if (hasMilestone("el", 3)) add(L("冯·诺依曼自然数", "Von Neumann naturals"), new Decimal(3))
		const g = globalZones()
		for (let i = 0; i < g.length; i++) z.push(g[i])
		return z
	},
	gainMult() { return zoneProduct(this.zoneList()) },
	// Upgrade-cost zones (÷ form): ×0.5 per owned cost multiplier.
	costList() {
		const z = []
		if (hasUpgrade("el", 24)) z.push({ n: L("紧致性定理", "Compactness theorem"), v: new Decimal(0.5) })
		if (hasUpgrade("set", 24)) z.push({ n: L("基数运算（集合层）", "Cardinal arithmetic (set layer)"), v: new Decimal(0.5) })
		return z
	},
	costMult() { return zoneProduct(this.costList()) },

	startData() { return {
		unlocked: true,
		points: new Decimal(0),
		best: new Decimal(0),
		total: new Decimal(0),
	}},

	doReset(resettingLayer) {
		if (layers[resettingLayer].row > this.row)
			layerDataReset(this.layer, ["unlocked", "best", "total", "upgrades", "milestones"])
	},

	tooltip() { return L("元素：再生以获取集合点。", "Elements: prestige to earn Sets.") },

	hotkeys: [
		{key: "p",
		 description() { return L("p：再生元素以获取集合", "p: reset Elements for Sets") },
		 onPress() { if (canReset(this.layer)) doReset(this.layer) },
		},
	],

	// ---- upgrades: all effects are ×n multipliers on named zones (interview contract) ----
	upgrades: {
		11: {
			...elUpgradePay,
			title() { return L("戴德金分割", "Dedekind cuts") },
			description() { return L("元素产量 ×2。", "Element production ×2.") },
			cost: elUpCost,
			effect() { return new Decimal(2) },
			effectDisplay() { return L("元素产量", "Element production") + " ×" + format(this.effect()) },
		},
		12: {
			...elUpgradePay,
			title() { return L("希尔伯特旅馆", "Hilbert's hotel") },
			description() { return L("元素产量 ×2。", "Element production ×2.") },
			cost: elUpCost,
			unlocked() { return hasUpgrade("el", 11) },
			effect() { return new Decimal(2) },
			effectDisplay() { return L("元素产量", "Element production") + " ×" + format(this.effect()) },
		},
		13: {
			...elUpgradePay,
			title() { return L("多出一间房", "One more room") },
			description() { return L("元素产量 ×2。", "Element production ×2.") },
			cost: elUpCost,
			unlocked() { return hasUpgrade("el", 12) },
			effect() { return new Decimal(2) },
			effectDisplay() { return L("元素产量", "Element production") + " ×" + format(this.effect()) },
		},
		14: {
			...elUpgradePay,
			title() { return L("配对函数", "Pairing function") },
			description() { return L("集合收益 ×2。", "Set gain ×2.") },
			cost: elUpCost,
			unlocked() { return hasUpgrade("el", 13) },
			effect() { return new Decimal(2) },
			effectDisplay() { return L("集合收益", "Set gain") + " ×" + format(this.effect()) },
		},
		15: {
			...elUpgradePay,
			title() { return L("良序定理", "Well-ordering theorem") },
			description() { return L("元素产量 ×3。", "Element production ×3.") },
			cost: elUpCost,
			unlocked() { return hasUpgrade("el", 14) },
			effect() { return new Decimal(3) },
			effectDisplay() { return L("元素产量", "Element production") + " ×" + format(this.effect()) },
		},
		21: {
			...elUpgradePay,
			title() { return L("佐恩引理", "Zorn's lemma") },
			description() { return L("集合收益 ×2。", "Set gain ×2.") },
			cost: elUpCost,
			unlocked() { return hasUpgrade("el", 15) },
			effect() { return new Decimal(2) },
			effectDisplay() { return L("集合收益", "Set gain") + " ×" + format(this.effect()) },
		},
		22: {
			...elUpgradePay,
			title() { return L("选择公理", "Axiom of choice") },
			description() { return L("集合收益 ×3。", "Set gain ×3.") },
			cost: elUpCost,
			unlocked() { return hasUpgrade("el", 21) },
			effect() { return new Decimal(3) },
			effectDisplay() { return L("集合收益", "Set gain") + " ×" + format(this.effect()) },
		},
		23: {
			...elUpgradePay,
			title() { return L("超限归纳", "Transfinite induction") },
			description() { return L("元素产量 ×3。", "Element production ×3.") },
			cost: elUpCost,
			unlocked() { return hasUpgrade("el", 22) },
			effect() { return new Decimal(3) },
			effectDisplay() { return L("元素产量", "Element production") + " ×" + format(this.effect()) },
		},
		24: {
			...elUpgradePay,
			title() { return L("紧致性定理", "Compactness theorem") },
			description() { return L("本层升级成本 ×0.5。", "This layer's upgrade costs ×0.5.") },
			cost: elUpCost,
			unlocked() { return hasUpgrade("el", 23) },
			effect() { return new Decimal(0.5) },
			effectDisplay() { return L("升级成本", "Upgrade cost") + " ×" + format(this.effect()) },
		},
		25: {
			...elUpgradePay,
			title() { return L("洛文海姆-斯科勒姆", "Löwenheim–Skolem") },
			description() { return L("集合层升级成本 ×0.5。", "Set-layer upgrade costs ×0.5.") },
			cost: elUpCost,
			unlocked() { return hasUpgrade("el", 24) },
			effect() { return new Decimal(0.5) },
			effectDisplay() { return L("集合层升级成本", "Set-layer upgrade cost") + " ×" + format(this.effect()) },
		},
	},

	// ---- milestones: all rewards are ×n multipliers, scored on banked (best) Sets ----
	milestones: {
		0: {
			name() { return L("第一个集合 {∅}", "First set {∅}") },
			requirementDescription() { return L("单次再生至少 100 个集合", "Bank 100 sets in one reset") },
			effectDescription() { return L("元素产量 ×2。", "Element production ×2.") },
			done() { return player.el.best.gte(TUNING.msThresholds.el[0]) },
		},
		1: {
			name() { return L("对集 {x,y}", "Pair set {x,y}") },
			requirementDescription() { return L("单次再生至少 10,000 个集合", "Bank 10,000 sets in one reset") },
			effectDescription() { return L("元素产量 ×3。", "Element production ×3.") },
			unlocked() { return hasMilestone("el", 0) },
			done() { return player.el.best.gte(TUNING.msThresholds.el[1]) },
		},
		2: {
			name() { return L("序对 (x,y)", "Order pair (x,y)") },
			requirementDescription() { return L("单次再生至少 100,000 个集合", "Bank 100,000 sets in one reset") },
			effectDescription() { return L("集合收益 ×2。", "Set gain ×2.") },
			unlocked() { return hasMilestone("el", 1) },
			done() { return player.el.best.gte(TUNING.msThresholds.el[2]) },
		},
		3: {
			name() { return L("冯·诺依曼自然数", "Von Neumann naturals") },
			requirementDescription() { return L("单次再生至少 1,000,000 个集合", "Bank 1,000,000 sets in one reset") },
			effectDescription() { return L("集合收益 ×3。", "Set gain ×3.") },
			unlocked() { return hasMilestone("el", 2) },
			done() { return player.el.best.gte(TUNING.msThresholds.el[3]) },
		},
	},

	// ---- layout: action above the fold, context text, then the three content groups ----
	tabFormat: [
		"main-display",
		"prestige-button",
		["display-text", function() {
			if (tmp.el.resetGain.gte(TUNING.elSoftcapStart.div(2)))
				return L("软帽：集合收益在 " + format(TUNING.elSoftcapStart) + " 处开始衰减。",
				         "Softcap: set gain starts to fade at " + format(TUNING.elSoftcapStart) + ".")
			let n = format(TUNING.requires.set)
			return L("下一层：集合层在 " + n + " 个集合时解锁。", "Next layer: the set layer unlocks at " + n + " sets.")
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
						let s = L("集合收益乘区（每次再生）：<br>", "Set-gain zones (per prestige):<br>")
						s += zoneLines(layers.el.zoneList())
						s += L("升级成本区：<br>", "Upgrade-cost zones:<br>")
						s += zoneLines(layers.el.costList())
						s += L("全局悖论乘区（作用于全树）：<br>", "Global paradox zones (whole tree):<br>")
						s += zoneLines(globalZones())
						return s
					}],
				],
			},
		},
	},
})
