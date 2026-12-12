// js/layers-pset.js — row 2: the Powerset layer (𝒫).
// Base currency: Powersets (player.set.points). Prestige: Powersets → Classes (player.pset.points),
// gain = (powersets/1000)^0.25 × zones.

function psetUpCost() {
	return new Decimal(TUNING.costs.pset[this.id]).times(tmp.pset.costMult)
}

addLayer("pset", {
	name: "Powerset",
	symbol: "𝒫",
	position: 0,
	row: 2,
	color: "#E8C34A",
	resource: "Classes",
	baseResource: "Powersets",
	baseAmount() { return player.set.points },
	requires: new Decimal(TUNING.requires.pset),
	type: "normal",
	exponent: TUNING.exponents.pset,

	// ---- multiplier zones (P66 single source) ----
	// Class-gain zones: ×n multipliers on the pset prestige gain (Classes per press).
	zoneList() {
		const z = []
		const add = function(n, v) { z.push({ n: n, v: v }) }
		if (hasUpgrade("pset", 11)) add(L("子集的子集", "Subsets of subsets"), new Decimal(2))
		if (hasUpgrade("pset", 13)) add(L("对角论证", "Diagonal argument"), new Decimal(3))
		if (hasUpgrade("pset", 14)) add(L("连续统假设", "Continuum hypothesis"), new Decimal(4))
		if (hasUpgrade("pset", 21)) add(L("罗素的类", "Russell's class"), new Decimal(3))
		if (hasUpgrade("pset", 25)) add(L("策梅洛的 U", "Zermelo's U"), new Decimal(3))
		if (hasUpgrade("cls", 12)) add(L("冯·诺依曼序数（类层）", "von Neumann ordinals (cls layer)"), new Decimal(3))
		if (hasUpgrade("cls", 15)) add(L("埃尔德什基数（类层）", "Erdős cardinal (cls layer)"), new Decimal(3))
		if (hasUpgrade("cls", 24)) add(L("超紧基数（类层）", "Supercompact (cls layer)"), new Decimal(2))
		if (hasMilestone("pset", 0)) add(L("自然数的幂集 𝒫(ℕ)", "Powerset of the naturals 𝒫(ℕ)"), new Decimal(2))
		if (hasMilestone("pset", 2)) add(L("布尔代数", "Boolean algebra"), new Decimal(3))
		if (hasMilestone("cls", 1)) add(L("冯·诺依曼层级 Vα（类层）", "von Neumann hierarchy Vα (cls layer)"), new Decimal(2))
		const g = globalZones()
		for (let i = 0; i < g.length; i++) z.push(g[i])
		return z
	},
	gainMult() { return zoneProduct(this.zoneList()) },
	costList() {
		const z = []
		if (hasUpgrade("pset", 23)) z.push({ n: L("类型化集合论", "Typed set theory"), v: new Decimal(0.5) })
		if (hasUpgrade("typ", 25)) z.push({ n: L("非归谬性（型层）", "Impredicativity (typ layer)"), v: new Decimal(0.5) })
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

	tooltipLocked() { let n = format(TUNING.requires.pset); return L("在 " + n + " 个幂集时解锁。当前：" + formatWhole(player.set.points), "Unlocks at " + n + " powersets. You have " + formatWhole(player.set.points)) },

	hotkeys: [
		{key: "x",
		 description() { return L("x：再生幂集以获取类", "x: reset Powersets for Classes") },
		 onPress() { if (canReset(this.layer)) doReset(this.layer) },
		},
	],

	// ---- upgrades: all effects are ×n multipliers on named zones ----
	upgrades: {
		11: {
			title() { return L("子集的子集", "Subsets of subsets") },
			description() { return L("类收益 ×2。", "Class gain ×2.") },
			cost: psetUpCost,
			effect() { return new Decimal(2) },
			effectDisplay() { return L("类收益", "Class gain") + " ×" + format(this.effect()) },
		},
		12: {
			title() { return L("康托尔定理", "Cantor's theorem") },
			description() { return L("幂集收益 ×2。", "Powerset gain ×2.") },
			cost: psetUpCost,
			unlocked() { return hasUpgrade("pset", 11) },
			effect() { return new Decimal(2) },
			effectDisplay() { return L("幂集收益", "Powerset gain") + " ×" + format(this.effect()) },
		},
		13: {
			title() { return L("对角论证", "Diagonal argument") },
			description() { return L("类收益 ×3。", "Class gain ×3.") },
			cost: psetUpCost,
			unlocked() { return hasUpgrade("pset", 12) },
			effect() { return new Decimal(3) },
			effectDisplay() { return L("类收益", "Class gain") + " ×" + format(this.effect()) },
		},
		14: {
			title() { return L("连续统假设", "Continuum hypothesis") },
			description() { return L("类收益 ×4。", "Class gain ×4.") },
			cost: psetUpCost,
			unlocked() { return hasUpgrade("pset", 13) },
			effect() { return new Decimal(4) },
			effectDisplay() { return L("类收益", "Class gain") + " ×" + format(this.effect()) },
		},
		15: {
			title() { return L("无穷公理", "Axiom of infinity") },
			description() { return L("元素产量 ×2。", "Element production ×2.") },
			cost: psetUpCost,
			unlocked() { return hasUpgrade("pset", 14) },
			effect() { return new Decimal(2) },
			effectDisplay() { return L("元素产量", "Element production") + " ×" + format(this.effect()) },
		},
		21: {
			title() { return L("罗素的类", "Russell's class") },
			description() { return L("类收益 ×3。", "Class gain ×3.") },
			cost: psetUpCost,
			unlocked() { return hasUpgrade("pset", 15) },
			effect() { return new Decimal(3) },
			effectDisplay() { return L("类收益", "Class gain") + " ×" + format(this.effect()) },
		},
		22: {
			title() { return L("奎因-高曼", "Quine–Gordon") },
			description() { return L("幂集收益 ×3。", "Powerset gain ×3.") },
			cost: psetUpCost,
			unlocked() { return hasUpgrade("pset", 21) },
			effect() { return new Decimal(3) },
			effectDisplay() { return L("幂集收益", "Powerset gain") + " ×" + format(this.effect()) },
		},
		23: {
			title() { return L("类型化集合论", "Typed set theory") },
			description() { return L("本层升级成本 ×0.5。", "This layer's upgrade costs ×0.5.") },
			cost: psetUpCost,
			unlocked() { return hasUpgrade("pset", 22) },
			effect() { return new Decimal(0.5) },
			effectDisplay() { return L("升级成本", "Upgrade cost") + " ×" + format(this.effect()) },
		},
		24: {
			title() { return L("罗素-怀特海德", "Russell–Whitehead") },
			description() { return L("集合层升级成本 ×0.5。", "Set-layer upgrade costs ×0.5.") },
			cost: psetUpCost,
			unlocked() { return hasUpgrade("pset", 23) },
			effect() { return new Decimal(0.5) },
			effectDisplay() { return L("集合层升级成本", "Set-layer upgrade cost") + " ×" + format(this.effect()) },
		},
		25: {
			title() { return L("策梅洛的 U", "Zermelo's U") },
			description() { return L("类收益 ×3。", "Class gain ×3.") },
			cost: psetUpCost,
			unlocked() { return hasUpgrade("pset", 24) },
			effect() { return new Decimal(3) },
			effectDisplay() { return L("类收益", "Class gain") + " ×" + format(this.effect()) },
		},
	},

	milestones: {
		0: {
			name() { return L("自然数的幂集 𝒫(ℕ)", "Powerset of the naturals 𝒫(ℕ)") },
			requirementDescription() { return L("单次再生至少 100 个类", "Bank 100 classes in one reset") },
			effectDescription() { return L("类收益 ×2。", "Class gain ×2.") },
			done() { return player.pset.best.gte(TUNING.msThresholds.pset[0]) },
		},
		1: {
			name() { return L("幂集代数", "Powerset algebra") },
			requirementDescription() { return L("单次再生至少 10,000 个类", "Bank 10,000 classes in one reset") },
			effectDescription() { return L("幂集收益 ×2。", "Powerset gain ×2.") },
			unlocked() { return hasMilestone("pset", 0) },
			done() { return player.pset.best.gte(TUNING.msThresholds.pset[1]) },
		},
		2: {
			name() { return L("布尔代数", "Boolean algebra") },
			requirementDescription() { return L("单次再生至少 100,000 个类", "Bank 100,000 classes in one reset") },
			effectDescription() { return L("类收益 ×3。", "Class gain ×3.") },
			unlocked() { return hasMilestone("pset", 1) },
			done() { return player.pset.best.gte(TUNING.msThresholds.pset[2]) },
		},
		3: {
			name() { return L("子集格", "Lattice of subsets") },
			requirementDescription() { return L("单次再生至少 1,000,000 个类", "Bank 1,000,000 classes in one reset") },
			effectDescription() { return L("元素产量 ×2。", "Element production ×2.") },
			unlocked() { return hasMilestone("pset", 2) },
			done() { return player.pset.best.gte(TUNING.msThresholds.pset[3]) },
		},
	},

	tabFormat: [
		"main-display",
		"prestige-button",
		["display-text", function() {
			let n = format(TUNING.requires.cls)
			return L("下一层：类层在 " + n + " 个类时解锁。", "Next layer: the class layer unlocks at " + n + " classes.")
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
						let s = L("类收益乘区（每次再生）：<br>", "Class-gain zones (per prestige):<br>")
						s += zoneLines(layers.pset.zoneList())
						s += L("升级成本区：<br>", "Upgrade-cost zones:<br>")
						s += zoneLines(layers.pset.costList())
						s += L("全局悖论乘区（作用于全树）：<br>", "Global paradox zones (whole tree):<br>")
						s += zoneLines(globalZones())
						return s
					}],
				],
			},
		},
	},
})
