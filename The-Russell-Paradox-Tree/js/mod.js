let modInfo = {
	name: "The Russell Paradox Tree",
    id: "the-russell-paradox-tree-1vna1e",  // savefile key — set once, NEVER change (changing it erases all saves)
	author: "chenf888",
	pointsName: "Elements",
	modFiles: ["tuning.js", "layers-el.js", "layers-set.js", "layers-pset.js", "layers-cls.js", "layers-typ.js", "tree.js"],

	discordName: "",
	discordLink: "",
	initialStartPoints: new Decimal(10), // Used for hard resets and new players
	offlineLimit: 1,  // In hours
}

// Set your version in num and name
let VERSION = {
	num: "0.1",
	name: "Initial build",
}

let changelog = `<h1>Changelog:</h1><br>
	<h3>v0.1</h3><br>
		- Initial release of The Russell Paradox Tree.<br>
		- 5-layer multiplier chain: Elements → Sets → Powersets → Classes → Type Levels.<br>
		- 50 upgrades + 20 milestones, every effect a ×n multiplier.<br>
		- The paradox chain on the type layer resolves R ∉ R and ends the game.`

// Bilingual endgame text. Must be a function: mod.js runs before the layers load
// (07 F3), so no top-level interpolation — L() runs at render time only.
let winText = function() {
	return L(
		"R ∉ R。'所有不包含自身的集合的集合'并不存在——罗素 1908 年给出答案：并非一切有意义的表达都能构成集合。类型论之层级坚不可摧。悖论已解。",
		"R ∉ R. The set of all self-non-containing things cannot exist — Russell's 1908 answer was right: not every coherent expression forms a set. The type hierarchy holds. The paradox is resolved."
	)
}

// If you add new functions anywhere inside of a layer, and those functions have an effect when called, add them here.
// This game defines no custom action-functions inside layers (no update()/automate() — passive-prestige type).
var doNotCallTheseFunctionsEveryTick = []

function getStartPoints(){
    return new Decimal(modInfo.initialStartPoints)
}

// Determines if it should show points/sec
function canGenPoints(){
	return true
}

// The element-production zone table (P66 single source): every ×n that multiplies
// elements/sec — the el layer's own production upgrades, the cross-layer P10 web
// (later layers reaching back into row 0), milestone ×n, and the global paradox zones.
function humZoneList() {
	const z = []
	const add = function(n, v) { z.push({ n: n, v: v }) }
	// el's own production upgrades (row 0 era)
	if (hasUpgrade("el", 11)) add(L("戴德金分割", "Dedekind cuts"), new Decimal(2))
	if (hasUpgrade("el", 12)) add(L("希尔伯特旅馆", "Hilbert's hotel"), new Decimal(2))
	if (hasUpgrade("el", 13)) add(L("多出一间房", "One more room"), new Decimal(2))
	if (hasUpgrade("el", 15)) add(L("良序定理", "Well-ordering theorem"), new Decimal(3))
	if (hasUpgrade("el", 23)) add(L("超限归纳", "Transfinite induction"), new Decimal(3))
	// cross-layer ×n into element production (P10: every new layer reaches back)
	if (hasUpgrade("set", 11)) add(L("空集 ∅", "Empty set ∅"), new Decimal(2))
	if (hasUpgrade("set", 13)) add(L("交集 ⋂", "Intersection ⋂"), new Decimal(2))
	if (hasUpgrade("set", 15)) add(L("笛卡尔积", "Cartesian product"), new Decimal(2))
	if (hasUpgrade("set", 25)) add(L("布拉里-福尔蒂悖论", "Burali-Forti paradox"), new Decimal(3))
	if (hasUpgrade("pset", 15)) add(L("无穷公理", "Axiom of infinity"), new Decimal(2))
	if (hasUpgrade("cls", 13)) add(L("格罗滕迪克宇宙", "Grothendieck universe"), new Decimal(2))
	if (hasUpgrade("cls", 22)) add(L("可测基数", "Measurable cardinal"), new Decimal(3))
	// milestone ×n on element production
	if (hasMilestone("el", 0)) add(L("第一个集合 {∅}", "First set {∅}"), new Decimal(2))
	if (hasMilestone("el", 1)) add(L("对集 {x,y}", "Pair set {x,y}"), new Decimal(3))
	if (hasMilestone("set", 1)) add(L("康托尔跳跃", "Cantor's jump"), new Decimal(2))
	if (hasMilestone("set", 3)) add(L("ℵ₁", "ℵ₁"), new Decimal(3))
	if (hasMilestone("pset", 3)) add(L("子集格", "Lattice of subsets"), new Decimal(2))
	// the global paradox zones (typ layer — multiply everything)
	const g = globalZones()
	for (let i = 0; i < g.length; i++) z.push(g[i])
	return z
}

// Calculate points/sec!
function getPointGen() {
	if(!canGenPoints())
		return new Decimal(0)
	return TUNING.baseGain.times(zoneProduct(humZoneList()))
}

// You can add non-layer related variables that should to into "player" and be saved here, along with default values
function addedPlayerData() { return {
	chinesemode: false, // T2 language toggle, default English (interview Q7)
}}

// Display extra things at the top of the page
var displayThings = [
	function() {
		if (hasMilestone("typ", 4))
			return L("R ∉ R — 悖论已解。", "R ∉ R — the paradox is resolved.")
	},
]

// Determines when the game "ends"
function isEndgame() {
	return player.typ.points.gte(TUNING.endgameTarget)
}

// T2 language switch — rendered in the Settings panel (js/technical/systemComponents.js options-tab).
function toggleChinese() {
	player.chinesemode = !player.chinesemode
	updateTempData()
}



// Less important things beyond this point!

// Style for the background, can be a function
var backgroundStyle = {

}

// You can change this if you have things that can be messed up by long tick lengths
function maxTickLength() {
	return(3600) // Default is 1 hour which is just arbitrarily large
}

// Use this if you need to undo inflation from an older version. If the version is older than the version that fixed the issue,
// you can cap their current resources with this.
function fixOldSave(oldVersion){
}
