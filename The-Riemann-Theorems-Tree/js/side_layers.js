// Hand-written side layer: the achievements layer "a" (M10 collection).
// Not produced by tools/generate_layers.js, which covers the twelve main layers only.
// Registered by js/mod.js through its modFiles entry "side_layers.js".
//
// Layer "a" is a static side tab (type none): it holds the game's twenty achievements in a
// 4x5 grid, shows an explicit "earned / 20" count row above the grid, and feeds the flat
// achievement multiplier product consumed by root insight production and every main-layer
// prestige gain (helpers.js achievementMult over TUNING.achievementIds).
//
// Achievements are granted by the engine's standard achievement system (updateAchievements):
// each entry's done() reads the player's state, and on a true result the id is pushed into
// player.a.achievements. There is no per-tick update loop, no clickables, and no backfill.
// Uncompleted goals render dimmed and completed goals highlighted by the stock
// <achievements> grid, which is laid out rows = 4, cols = 5 for ids 11..45.

addLayer("a", {
    type: "none",
    row: "side",
    position: 0,
    unlocked: true,
    startData() { return { unlocked: true, points: new Decimal(0) }; },
    symbol: "★",
    color: "#d4af37",
    name() {
        return L("成就", "Achievements");
    },
    resource() {
        return L("成就", "Achievements");
    },
    // Array form: a single-panel page needs no subtab bar (the object form rendered a lone
    // button labelled "main").
    tabFormat: [
        ["display-text", function() {
            return `${L("成就", "Achievements")}: ${player.a.achievements.length} / 20`;
        }],
        "achievements"
    ],
    achievements: {
        11: {
            name() { return L("第一道部分和", "First Partial Sum"); },
            tooltip() { return L("让部分和的最佳值达到 1。洞见产出与全部声望增益 ×1.2。", "Reach 1 in the best partial sum. Insight production and all prestige gains ×1.2."); },
            done() { return player.p ? player.p.best.gte(1) : false; },
            effect() { return new Decimal(1.2); },
        },
        12: {
            name() { return L("首次精进", "First Refinement"); },
            tooltip() { return L("购买部分和层的第一项精进。洞见产出与全部声望增益 ×1.2。", "Buy your first refinement in the Partial Sums layer. Insight production and all prestige gains ×1.2."); },
            done() { return player.p ? player.p.upgrades.length >= 1 : false; },
            effect() { return new Decimal(1.2); },
        },
        13: {
            name() { return L("部分和之十", "Ten Partial Sums"); },
            tooltip() { return L("让部分和的最佳值达到 10。洞见产出与全部声望增益 ×1.25。", "Reach 10 in the best partial sum. Insight production and all prestige gains ×1.25."); },
            done() { return player.p ? player.p.best.gte(10) : false; },
            effect() { return new Decimal(1.25); },
        },
        14: {
            name() { return L("正项之枝", "Branch of Positive Terms"); },
            tooltip() { return L("解锁正项层。洞见产出与全部声望增益 ×1.25。", "Unlock the Positive Terms layer. Insight production and all prestige gains ×1.25."); },
            done() { return player.pos ? player.pos.unlocked : false; },
            effect() { return new Decimal(1.25); },
        },
        15: {
            name() { return L("负项之枝", "Branch of Negative Terms"); },
            tooltip() { return L("解锁负项层。洞见产出与全部声望增益 ×1.25。", "Unlock the Negative Terms layer. Insight production and all prestige gains ×1.25."); },
            done() { return player.neg ? player.neg.unlocked : false; },
            effect() { return new Decimal(1.25); },
        },
        21: {
            name() { return L("单连通之域", "Simply Connected Domain"); },
            tooltip() { return L("解锁单连通域层。洞见产出与全部声望增益 ×1.25。", "Unlock the Simply Connected Domains layer. Insight production and all prestige gains ×1.25."); },
            done() { return player.dom ? player.dom.unlocked : false; },
            effect() { return new Decimal(1.25); },
        },
        22: {
            name() { return L("全纯之境", "Holomorphic Realm"); },
            tooltip() { return L("解锁全纯函数层。洞见产出与全部声望增益 ×1.25。", "Unlock the Holomorphic Functions layer. Insight production and all prestige gains ×1.25."); },
            done() { return player.hol ? player.hol.unlocked : false; },
            effect() { return new Decimal(1.25); },
        },
        23: {
            name() { return L("交替之衡", "Alternating Balance"); },
            tooltip() { return L("解锁交替平衡层。洞见产出与全部声望增益 ×1.3。", "Unlock the Alternating Balance layer. Insight production and all prestige gains ×1.3."); },
            done() { return player.ab ? player.ab.unlocked : false; },
            effect() { return new Decimal(1.3); },
        },
        24: {
            name() { return L("重排之律", "Rearrangement Law"); },
            tooltip() { return L("解锁重排引擎层。洞见产出与全部声望增益 ×1.3。", "Unlock the Rearrangement Engine layer. Insight production and all prestige gains ×1.3."); },
            done() { return player.re ? player.re.unlocked : false; },
            effect() { return new Decimal(1.3); },
        },
        25: {
            name() { return L("保角之镜", "Conformal Mirror"); },
            tooltip() { return L("解锁保角映射层。洞见产出与全部声望增益 ×1.3。", "Unlock the Conformal Maps layer. Insight production and all prestige gains ×1.3."); },
            done() { return player.cm ? player.cm.unlocked : false; },
            effect() { return new Decimal(1.3); },
        },
        31: {
            name() { return L("归一之盘", "Normalized Disk"); },
            tooltip() { return L("解锁归一化圆盘映射层。洞见产出与全部声望增益 ×1.3。", "Unlock the Normalized Disk Maps layer. Insight production and all prestige gains ×1.3."); },
            done() { return player.nd ? player.nd.unlocked : false; },
            effect() { return new Decimal(1.3); },
        },
        32: {
            name() { return L("级数之证", "The Series Proof"); },
            tooltip() { return L("解锁黎曼级数证明层。洞见产出与全部声望增益 ×1.35。", "Unlock the Riemann Series Proof layer. Insight production and all prestige gains ×1.35."); },
            done() { return player.rs ? player.rs.unlocked : false; },
            effect() { return new Decimal(1.35); },
        },
        33: {
            name() { return L("映射之证", "The Mapping Proof"); },
            tooltip() { return L("解锁黎曼映射证明层。洞见产出与全部声望增益 ×1.35。", "Unlock the Riemann Mapping Proof layer. Insight production and all prestige gains ×1.35."); },
            done() { return player.rm ? player.rm.unlocked : false; },
            effect() { return new Decimal(1.35); },
        },
        34: {
            name() { return L("图谱初开", "The Atlas Opens"); },
            tooltip() { return L("解锁黎曼图谱。洞见产出与全部声望增益 ×1.4。", "Unlock the Riemann Atlas. Insight production and all prestige gains ×1.4."); },
            done() { return player.atlas ? player.atlas.unlocked : false; },
            effect() { return new Decimal(1.4); },
        },
        35: {
            name() { return L("精进廿五", "Twenty-Five Refinements"); },
            tooltip() { return L("全部主层的精进总数达到 25。洞见产出与全部声望增益 ×1.4。", "Hold 25 total refinements across the main layers. Insight production and all prestige gains ×1.4."); },
            done() { return totalUpgrades() >= 25; },
            effect() { return new Decimal(1.4); },
        },
        41: {
            name() { return L("精进五十", "Fifty Refinements"); },
            tooltip() { return L("全部主层的精进总数达到 50。洞见产出与全部声望增益 ×1.45。", "Hold 50 total refinements across the main layers. Insight production and all prestige gains ×1.45."); },
            done() { return totalUpgrades() >= 50; },
            effect() { return new Decimal(1.45); },
        },
        42: {
            name() { return L("精进百项", "A Hundred Refinements"); },
            tooltip() { return L("全部主层的精进总数达到 100。洞见产出与全部声望增益 ×1.5。", "Hold 100 total refinements across the main layers. Insight production and all prestige gains ×1.5."); },
            done() { return totalUpgrades() >= 100; },
            effect() { return new Decimal(1.5); },
        },
        43: {
            name() { return L("图谱之十", "Atlas at Ten"); },
            tooltip() { return L("让黎曼图谱的最佳点数达到 10。洞见产出与全部声望增益 ×1.5。", "Reach 10 in the best Riemann Atlas points. Insight production and all prestige gains ×1.5."); },
            done() { return player.atlas ? player.atlas.best.gte(10) : false; },
            effect() { return new Decimal(1.5); },
        },
        44: {
            name() { return L("图谱之十八", "Atlas at Eighteen"); },
            tooltip() { return L("让黎曼图谱的最佳点数达到 18。洞见产出与全部声望增益 ×1.5。", "Reach 18 in the best Riemann Atlas points. Insight production and all prestige gains ×1.5."); },
            done() { return player.atlas ? player.atlas.best.gte(18) : false; },
            effect() { return new Decimal(1.5); },
        },
        45: {
            name() { return L("两证一图谱", "Two Proofs, One Atlas"); },
            tooltip() { return L("让黎曼图谱的最佳点数达到 25，把级数定理与映射定理同时归档。洞见产出与全部声望增益 ×1.5。", "Reach 25 in the best Riemann Atlas points, archiving both the Riemann series theorem and the Riemann mapping theorem. Insight production and all prestige gains ×1.5."); },
            done() { return player.atlas ? player.atlas.best.gte(25) : false; },
            effect() { return new Decimal(1.5); },
        },
    },
});
