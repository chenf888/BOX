// tools/generate_layers.js — generator for The Riemann Theorems Tree main layers.
// Plan: docs/superpowers/plans/2026-11-29-riemann-theorem-tree.md (Task 5).
//
// Usage:
//   node tools/generate_layers.js --check        print a JSON summary, write nothing
//   node tools/generate_layers.js --only <id>    write js/layers/<id>.js
//   node tools/generate_layers.js --all          write all twelve layer files
//
// The emitted layer files are self-contained addLayer("<id>", {...}) calls using
// inline object literals. No file is hand-edited after generation.

"use strict";
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");

function loadTuning() {
    const ctx = {};
    vm.runInNewContext(fs.readFileSync(path.join(root, "js", "tuning.js"), "utf8"), ctx);
    return ctx.TUNING;
}

const TUNING = loadTuning();

// ---------------------------------------------------------------------------
// Configuration: exact approved layer list (plan Task 5 CONFIG block).
// ---------------------------------------------------------------------------

const CONFIG = [
    { id:"p", zh:"部分和", en:"Partial Sums", row:0, pos:0, symbol:"Σ", color:"#d9a441",
      resource:["部分和","Partial Sums"], base:["洞见","Insight"], baseExpr:"player.points",
      branches:["pos","neg","dom","hol"], upgrades:15, milestones:5,
      source14:"player.points", cross33:"pair",
 source33:"((player.pos ? player.pos.points : new Decimal(0)).add(player.neg ? player.neg.points : new Decimal(0)))",
      keepBuy:2, keepUpg:0, passive:'ms("p",1)', hotkey:"p" },
    { id:"pos", zh:"正项", en:"Positive Terms", row:1, pos:0, symbol:"+", color:"#e0b04b",
      resource:["正项","Positive Terms"], base:["部分和","Partial Sums"], baseExpr:"player.p.points",
      branches:["ab","re"], upgrades:10, milestones:5,
      source14:"player.p.points", cross33:"neg",
 source33:"player.neg.points",
      keepBuy:3, keepUpg:4, passive:'ms("neg",0)', hotkey:"1" },
    { id:"neg", zh:"负项", en:"Negative Terms", row:1, pos:1, symbol:"−", color:"#b87333",
      resource:["负项","Negative Terms"], base:["部分和","Partial Sums"], baseExpr:"player.p.points",
      branches:["ab","re"], upgrades:10, milestones:5,
      source14:"player.p.points", cross33:"pos",
 source33:"player.pos.points",
      keepBuy:3, keepUpg:4, passive:'ms("neg",0)', hotkey:"2" },
    { id:"dom", zh:"单连通域", en:"Simply Connected Domains", row:1, pos:2, symbol:"Ω", color:"#4fb3bf",
      resource:["单连通域","Simply Connected Domains"], base:["部分和","Partial Sums"], baseExpr:"player.p.points",
      branches:["cm","nd"], upgrades:10, milestones:5,
      source14:"player.p.points", cross33:"hol",
 source33:"player.hol.points",
      keepBuy:3, keepUpg:4, passive:'ms("hol",0)', hotkey:"3" },
    { id:"hol", zh:"全纯函数", en:"Holomorphic Functions", row:1, pos:3, symbol:"ƒ", color:"#2e8b9a",
      resource:["全纯函数","Holomorphic Functions"], base:["部分和","Partial Sums"], baseExpr:"player.p.points",
      branches:["cm","nd"], upgrades:10, milestones:5,
      source14:"player.p.points", cross33:"dom",
 source33:"player.dom.points",
      keepBuy:3, keepUpg:4, passive:'ms("hol",0)', hotkey:"4" },
    { id:"ab", zh:"交替平衡", en:"Alternating Balance", row:2, pos:0, symbol:"±", color:"#d9a441",
      resource:["交替平衡","Alternating Balance"], base:["平衡项","Balanced Terms"], baseExpr:"player.pos.points.min(player.neg.points)",
      branches:["rs"], upgrades:10, milestones:5,
      source14:"player.pos.points.min(player.neg.points)", cross33:"re",
 source33:"player.re.points",
      keepBuy:3, keepUpg:4, passive:'ms("ab",0)', hotkey:"q" },
    { id:"re", zh:"重排引擎", en:"Rearrangement Engine", row:2, pos:1, symbol:"R", color:"#c97b63",
      resource:["重排引擎","Rearrangement Engine"], base:["平衡项","Balanced Terms"], baseExpr:"player.pos.points.min(player.neg.points)",
      branches:["rs"], upgrades:10, milestones:5,
      source14:"player.pos.points.min(player.neg.points)", cross33:"ab",
 source33:"player.ab.points",
      keepBuy:3, keepUpg:4, passive:'ms("ab",0)', hotkey:"w" },
    { id:"cm", zh:"保角映射", en:"Conformal Maps", row:2, pos:2, symbol:"∠", color:"#48c9b0",
      resource:["保角映射","Conformal Maps"], base:["映射种子","Mapping Seeds"], baseExpr:"player.dom.points.min(player.hol.points)",
      branches:["rm"], upgrades:10, milestones:5,
      source14:"player.dom.points.min(player.hol.points)", cross33:"nd",
 source33:"player.nd.points",
      keepBuy:3, keepUpg:4, passive:'ms("cm",0)', hotkey:"e" },
    { id:"nd", zh:"归一化圆盘映射", en:"Normalized Disk Maps", row:2, pos:3, symbol:"D", color:"#5dade2",
      resource:["归一化圆盘映射","Normalized Disk Maps"], base:["映射种子","Mapping Seeds"], baseExpr:"player.dom.points.min(player.hol.points)",
      branches:["rm"], upgrades:10, milestones:5,
      source14:"player.dom.points.min(player.hol.points)", cross33:"cm",
 source33:"player.cm.points",
      keepBuy:3, keepUpg:4, passive:'ms("cm",0)', hotkey:"r" },
    { id:"rs", zh:"黎曼级数证明", en:"Riemann Series Proof", row:3, pos:1, symbol:"∑", color:"#f4d03f",
      resource:["级数证明","Series Proof"], base:["重排综合","Rearrangement Synthesis"], baseExpr:"player.ab.points.min(player.re.points)",
      branches:["atlas"], upgrades:15, milestones:8,
      source14:"player.ab.points.min(player.re.points)", cross33:"re",
 source33:"player.re.points",
      keepBuy:5, keepUpg:6, passive:'ms("rs",0)', hotkey:"s" },
    { id:"rm", zh:"黎曼映射证明", en:"Riemann Mapping Proof", row:3, pos:2, symbol:"ℝ", color:"#2ec4b6",
      resource:["映射证明","Mapping Proof"], base:["映射综合","Mapping Synthesis"], baseExpr:"player.cm.points.min(player.nd.points)",
      branches:["atlas"], upgrades:15, milestones:8,
      source14:"player.cm.points.min(player.nd.points)", cross33:"nd",
 source33:"player.nd.points",
      keepBuy:5, keepUpg:6, passive:'ms("rs",0)', hotkey:"m" },
    { id:"atlas", zh:"黎曼图谱", en:"The Riemann Atlas", row:4, pos:1.5, symbol:"A", color:"#b388eb",
      resource:["图谱证明","Atlas Proof"], base:["双证明","Dual Proof"], baseExpr:"player.rs.points.min(player.rm.points)",
      branches:[], upgrades:15, milestones:12,
      source14:"player.rs.points.min(player.rm.points)", cross33:"rm",
 source33:"player.rm.points",
      keepBuy:99, keepUpg:99, passive:'ms("rs",0)', hotkey:"a" }
];

const UPG10 = [11, 12, 13, 14, 15, 21, 22, 23, 24, 25];
const UPG15 = UPG10.concat([31, 32, 33, 34, 35]);

// Milestone role map (plan Task 5): exact role text per layer and milestone index.
const ROLES = {
    p:     ["keep upgrades", "passive p", "keep buyables", "p ×2", "p ×3"],
    pos:   ["pos ×2", "pos ×2", "root ×2", "keep buyables", "keep upgrades + pos ×3"],
    neg:   ["passive pos+neg", "neg ×2", "root ×2", "keep buyables", "keep upgrades + neg ×3"],
    dom:   ["dom ×2", "dom ×2", "root ×2", "keep buyables", "keep upgrades + dom ×3"],
    hol:   ["passive dom+hol", "hol ×2", "root ×2", "keep buyables", "keep upgrades + hol ×3"],
    ab:    ["passive ab+re", "ab ×2", "pos ×2", "neg ×2 + keep buyables", "keep upgrades + ab ×3"],
    re:    ["re ×2", "re ×2", "pos ×2", "neg ×2 + keep buyables", "keep upgrades + re ×3"],
    cm:    ["passive cm+nd", "cm ×2", "dom ×2", "hol ×2 + keep buyables", "keep upgrades + cm ×3"],
    nd:    ["nd ×2", "nd ×2", "dom ×2", "hol ×2 + keep buyables", "keep upgrades + nd ×3"],
    rs:    ["passive proof chain", "rs ×2", "ab ×2", "re ×2", "p ×2", "keep buyables", "keep upgrades + rs ×3", "atlas ×2"],
    rm:    ["rm ×2", "rm ×2", "cm ×2", "nd ×2", "p ×2", "keep buyables", "keep upgrades + rm ×3", "atlas ×2"],
    atlas: ["global autoUpgrade", "atlas ×2", "all older ×2", "root ×2", "series ×2", "mapping ×2",
            "atlas ×3", "all older ×2", "root ×3", "atlas ×3", "all older ×3", "atlas ×5"]
};

// Buyables table (plan Task 5): 16 total. target keys into TARGETS below.
const BUYABLES = [
    { layer: "p",     id: 11, zh: "项缓冲",        en: "Term Buffer",            start: "10",  base: "2", slope: "0.1",  target: "row1" },
    { layer: "p",     id: 12, zh: "证明笔记",      en: "Proof Notebook",       start: "1e3", base: "3", slope: "0.05", target: "row1" },
    { layer: "pos",   id: 11, zh: "正项连续段",    en: "Positive Run",         start: "10",  base: "2", slope: "0.1",  target: "abre" },
    { layer: "neg",   id: 11, zh: "负项连续段",    en: "Negative Run",         start: "10",  base: "2", slope: "0.1",  target: "abre" },
    { layer: "dom",   id: 11, zh: "域覆盖",        en: "Domain Cover",         start: "10",  base: "2", slope: "0.1",  target: "cmnd" },
    { layer: "hol",   id: 11, zh: "全纯图谱",      en: "Holomorphic Atlas",    start: "10",  base: "2", slope: "0.1",  target: "cmnd" },
    { layer: "ab",    id: 11, zh: "过冲阻尼",      en: "Overshoot Damping",    start: "10",  base: "2", slope: "0.1",  target: "rsatlas" },
    { layer: "re",    id: 11, zh: "排列账本",      en: "Permutation Ledger",   start: "10",  base: "2", slope: "0.1",  target: "rsatlas" },
    { layer: "cm",    id: 11, zh: "量角规",        en: "Angle Compass",        start: "10",  base: "2", slope: "0.1",  target: "rmatlas" },
    { layer: "nd",    id: 11, zh: "圆盘半径",      en: "Disk Radius",          start: "10",  base: "2", slope: "0.1",  target: "rmatlas" },
    { layer: "rs",    id: 11, zh: "引理链",        en: "Lemma Chain",          start: "10",  base: "2", slope: "0.1",  target: "atlas" },
    { layer: "rs",    id: 12, zh: "反例档案",      en: "Counterexample Archive", start: "1e3", base: "3", slope: "0.05", target: "atlasp" },
    { layer: "rm",    id: 11, zh: "一致化映射",    en: "Uniformization Map",   start: "10",  base: "2", slope: "0.1",  target: "atlas" },
    { layer: "rm",    id: 12, zh: "边界控制",      en: "Boundary Control",     start: "1e3", base: "3", slope: "0.05", target: "atlasp" },
    { layer: "atlas", id: 11, zh: "跨定理索引",    en: "Cross-Theorem Index",  start: "10",  base: "2", slope: "0.1",  target: "allolder" },
    { layer: "atlas", id: 12, zh: "综合图谱",      en: "Synthesis Map",        start: "1e3", base: "3", slope: "0.05", target: "allolderroot" }
];

const TARGETS = {
    row1:           ["第一行所有主层", "all row-1 main layers"],
    abre:           ["交替平衡与重排引擎", "Alternating Balance and Rearrangement Engine"],
    cmnd:           ["保角映射与归一化圆盘映射", "Conformal Maps and Normalized Disk Maps"],
    rsatlas:        ["黎曼级数证明与图谱", "the Riemann Series Proof and the Atlas"],
    rmatlas:        ["黎曼映射证明与图谱", "the Riemann Mapping Proof and the Atlas"],
    atlas:          ["图谱", "the Atlas"],
    atlasp:         ["图谱与部分和", "the Atlas and Partial Sums"],
    // The two Atlas buyables go through atlasBuyableMult(), which every main layer's
    // gainMult() and getPointGen() read: they reach all twelve layers, Atlas included.
    allolder:       ["所有主层", "all main layers"],
    allolderroot:   ["所有主层与洞见产出", "all main layers and root insight"]
};

// ---------------------------------------------------------------------------
// Text helpers.
// ---------------------------------------------------------------------------

function configById(id) {
    return CONFIG.find(c => c.id === id);
}

// Human-readable name of a layer's upgrade-33 cross-resource, for tooltips.
// The raw JS expression (c.source33) must never appear in user-facing text.
function source33Display(c) {
    if (c.cross33 === "pair")
        return ["正项 + 负项 的点数", "points of Positive + Negative Terms"];
    const o = configById(c.cross33);
    return [o.resource[0] + " 的点数", "points of " + o.resource[1]];
}

// Guard `player.<layer>.<field>` references so a layer file works before
// later row files exist; expressions that are already guarded pass through.
function guardExpr(expr) {
    if (/player\.\w+ \?/.test(expr)) return expr;
    return expr.replace(
        /player\.(atlas|pos|neg|dom|hol|ab|re|cm|nd|rs|rm|p)\.(points|best)/g,
        (m, layer, field) => "(player." + layer + " ? player." + layer + "." + field + " : new Decimal(0))"
    );
}

function upgradeIdsFor(count) {
    return count === 10 ? UPG10 : UPG15;
}

function milestoneThresholdsFor(count) {
    if (count === 5) return TUNING.milestones5;
    if (count === 8) return TUNING.milestones8;
    return TUNING.milestones12;
}

// Upgrade 23 thresholds: p/row-1/row-2 use 1e4, proof layers 16, atlas 10.
function threshold23(id) {
    if (id === "atlas") return "10";
    if (id === "rs" || id === "rm") return "16";
    return "1e4";
}

// The same threshold as player-facing text: never the "1e4" code literal.
function threshold23Text(id) {
    return id === "atlas" || id === "rs" || id === "rm" ? threshold23(id) : "10,000";
}

function upgradeTitle(id) {
    const T = {
        11: ["倍率强化 Ⅰ", "Boost I"],
        12: ["倍率强化 Ⅱ", "Boost II"],
        13: ["自增形状", "Self-Shape"],
        14: ["跨资源汲取", "Cross-Resource"],
        15: ["公式面板", "Formula Panel"],
        21: ["指数微调", "Exponent Nudge"],
        22: ["软帽延迟 Ⅰ", "Softcap Delay I"],
        23: ["峰值爆发", "Peak Surge"],
        24: ["笔记面板", "Notes Panel"],
        25: ["跨分支共振", "Cross-Branch Resonance"],
        31: ["核心倍增", "Core Doubling"],
        32: ["对数形状", "Log Shape"],
        33: ["跨资源共振 Ⅱ", "Cross-Resonance II"],
        34: ["里程碑遗产", "Milestone Legacy"],
        35: ["软帽延迟 Ⅱ", "Softcap Delay II"]
    };
    return T[id];
}

function upgradeDesc(c, id) {
    const isRoot = c.id === "p";
    const D = {
        11: isRoot
            ? ["声望增益 ×2；直接作用于洞见产出。", "Prestige gain ×2; boosts root insight output."]
            : ["声望增益 ×2。", "Prestige gain ×2."],
        12: ["声望增益 ×2。", "Prestige gain ×2."],
        13: ["声望增益 ×(点数+1)^0.1，随本层点数成长。", "Prestige gain ×(points + 1)^0.1, growing with this layer's points."],
        14: ["声望增益 ×(log10(资源源+1)+1)；资源源：" + c.base[0] + "。", "Prestige gain ×(log10(source + 1) + 1); source: " + c.base[1] + "."],
        15: ["解锁公式微标签。", "Unlocks the Formula microtab."],
        21: ["声望指数 +0.02。", "Prestige exponent +0.02."],
        22: ["软帽起点 ×10。", "Softcap start ×10."],
        23: ["最佳记录 ≥ " + threshold23Text(c.id) + " 时，声望增益 ×3；否则 ×1。", "Prestige gain ×3 when best ≥ " + threshold23Text(c.id) + ", otherwise ×1."],
        24: ["解锁笔记微标签。", "Unlocks the Notes microtab."],
        25: isRoot
            ? ["声望增益 ×(正项+负项点数+1)^0.05。", "Prestige gain ×(positive + negative points + 1)^0.05."]
            // Every non-root 25 feeds the ROOT layer's gain through crossLayerMult("p"),
            // not its own layer's; the text must say so.
            : ["根源层（部分和）声望增益 ×(本层点数+1)^0.05。", "Root layer (Partial Sums) prestige gain ×(this layer's points + 1)^0.05."],
        31: isRoot
            ? ["洞见产出 ×3。", "Root insight output ×3."]
            : ["声望增益 ×3。", "Prestige gain ×3."],
        32: ["声望增益 ×(log10(点数+1)+1)^1.1。", "Prestige gain ×(log10(points + 1) + 1)^1.1."],
        33: (() => { const n = source33Display(c); return ["声望增益 ×(资源源+1)^0.05；资源源：" + n[0] + "。", "Prestige gain ×(source + 1)^0.05; source: " + n[1] + "."]; })(),
        34: ["达到本地里程碑 m4 后，声望增益 ×2。", "Prestige gain ×2 after local milestone m4."],
        35: ["软帽起点再 ×10。", "Softcap start ×10 more."]
    };
    return D[id];
}

// Bilingual text for a milestone role from the role map.
function roleText(role) {
    const names = {
        root: ["洞见产出", "insight output"],
        "all older": ["所有旧层", "all older layers"],
        series: ["级数分支层", "series-branch layers"],
        mapping: ["映射分支层", "mapping-branch layers"]
    };
    const passive = {
        p: ["部分和", "Partial Sums"],
        "pos+neg": ["正项与负项", "Positive and Negative Terms"],
        "dom+hol": ["单连通域与全纯函数", "Simply Connected Domains and Holomorphic Functions"],
        "ab+re": ["交替平衡与重排引擎", "Alternating Balance and Rearrangement Engine"],
        "cm+nd": ["保角映射与归一化圆盘映射", "Conformal Maps and Normalized Disk Maps"],
        "proof chain": ["级数证明、映射证明与图谱", "the series proof, the mapping proof, and the Atlas"]
    };
    function part(p) {
        if (p === "keep upgrades") return ["重置后保留本层升级", "this layer's upgrades survive its reset"];
        if (p === "keep buyables") return ["重置后保留本层消耗品", "this layer's buyables survive its reset"];
        if (p === "global autoUpgrade") return ["所有主层获得自动升级", "all main layers gain automatic upgrades"];
        if (p.indexOf("passive ") === 0) {
            const key = p.slice(8);
            if (!passive[key]) throw new Error("unknown passive role: " + p);
            return [passive[key][0] + "开始被动生成", passive[key][1] + " gain passive generation"];
        }
        const m = p.match(/^(.+?) ×(\d+)$/);
        if (m) {
            const ref = m[1];
            if (names[ref]) return [names[ref][0] + " ×" + m[2], names[ref][1] + " ×" + m[2]];
            const cfg = configById(ref);
            if (!cfg) throw new Error("unknown role target: " + ref);
            return [cfg.zh + " 增益 ×" + m[2], cfg.en + " gain ×" + m[2]];
        }
        throw new Error("unknown role part: " + p);
    }
    const parts = role.split(" + ").map(part);
    return [
        parts.map(x => x[0]).join("；") + "。",
        parts.map(x => x[1]).join(", ") + "."
    ];
}

// ---------------------------------------------------------------------------
// Emitter.
// ---------------------------------------------------------------------------

const IND = "    ";

function q(s) {
    return '"' + s + '"';
}

// Lines of the gainMult body for a layer config.
function gainMultBody(c) {
    const id = c.id;
    const consumers = id === "p"
        ? [12, 13, 14, 23, 25, 32, 33, 34]
        : c.upgrades === 15
            ? [11, 12, 13, 14, 23, 31, 32, 33, 34]
            : [11, 12, 13, 14, 23, 33];
    const g14 = guardExpr(c.source14);
    const g33 = guardExpr(c.source33);
    const th = threshold23(id);
    const lines = [];
    for (const u of consumers) {
        const head = "        if (hasUpgrade(" + q(id) + ", " + u + "))";
        let tail;
        switch (u) {
            case 11: tail = " m = m.times(new Decimal(2));"; break;
            case 12: tail = " m = m.times(new Decimal(2));"; break;
            case 13: tail = " m = m.times(player." + id + ".points.add(1).pow(new Decimal(0.1)));" +
                " // self-shape"; break;
            case 14: tail = " m = m.times(" + g14 + ".add(1).log(10).add(1));" +
                " // cross-resource (source: " + c.source14 + ")"; break;
            case 23: tail = " m = m.times(player." + id + ".best.gte(new Decimal(" + q(th) + ")) ? new Decimal(3) : new Decimal(1));" +
                " // peak surge"; break;
            case 25: tail = " m = m.times(" + (id === "p" ? g33 : "player." + id + ".points") +
                ".add(1).pow(new Decimal(0.05)));" + " // cross-branch resonance"; break;
            case 31: tail = " m = m.times(new Decimal(3));" + " // core doubling"; break;
            case 32: tail = " m = m.times(player." + id + ".points.add(1).log(10).add(1).pow(new Decimal(1.1)));" +
                " // log shape"; break;
            case 33: tail = " m = m.times(" + g33 + ".add(1).pow(new Decimal(0.05)));" +
                " // cross-resource (source: " + c.source33 + ")"; break;
            case 34: tail = " m = m.times(ms(" + q(id) + ", 4) ? new Decimal(2) : new Decimal(1));" +
                " // milestone legacy"; break;
            default: throw new Error("unknown upgrade consumer: " + u);
        }
        lines.push(head + tail);
    }
    return lines;
}

function upgradeBlock(c, id, u, cost) {
    const L = upgradeTitle(u);
    const D = upgradeDesc(c, u);
    const g14 = guardExpr(c.source14);
    const g33 = guardExpr(c.source33);
    const th = threshold23(id);
    const out = [];
    out.push(IND + u + ": {");
    out.push(IND + "    title() { return L(" + q(L[0]) + ", " + q(L[1]) + "); },");
    out.push(IND + "    description() { return L(" + q(D[0]) + ", " + q(D[1]) + "); },");
    out.push(IND + "    cost: new Decimal(" + q(cost) + "),");
    // The owned check lives inside canAfford(): the engine's autobuyer passes string ids
    // while buyUpg() compares with includes(), so a click-bought numeric id would be
    // bought (and paid for) a second time once autoUpgrade turns on.
    out.push(IND + "    canAfford() { return !hasUpgrade(" + q(id) + ", " + u + ") && player[" + q(id) + "].points.gte(new Decimal(" + q(cost) + ")); },");
    switch (u) {
        case 11:
            if (id === "p") out.push(IND + "    effect() { return new Decimal(2); },");
            out.push(IND + "    effectDisplay() { return " + (id === "p"
                ? "L(" + q("×2（作用于洞见产出）") + ", " + q("×2 (root insight output)") + ");"
                : q("×2") + ";") + " },");
            break;
        case 12:
            out.push(IND + "    effectDisplay() { return " + q("×2") + "; },");
            break;
        case 13:
            out.push(IND + "    effectDisplay() { return " + q("×") + " + formatMult(player." + id + ".points.add(1).pow(new Decimal(0.1))); },");
            break;
        case 14:
            out.push(IND + "    effectDisplay() { return " + q("×") + " + formatMult(" + g14 + ".add(1).log(10).add(1)); },");
            break;
        case 15:
            out.push(IND + "    effectDisplay() { return L(" + q("公式微标签已解锁") + ", " + q("Formula microtab unlocked") + "); },");
            break;
        case 21:
            out.push(IND + "    effectDisplay() { return L(" + q("指数 +0.02") + ", " + q("exponent +0.02") + "); },");
            break;
        case 22:
            out.push(IND + "    effectDisplay() { return L(" + q("软帽起点 ×10") + ", " + q("softcap start ×10") + "); },");
            break;
        case 23:
            out.push(IND + "    effectDisplay() { return player." + id + ".best.gte(new Decimal(" + q(th) + ")) ? " + q("×3") + " : L(" +
                q("×1（最佳 ≥ " + threshold23Text(id) + " 后为 ×3）") + ", " + q("×1 (becomes ×3 once best ≥ " + threshold23Text(id) + ")") + "); },");
            break;
        case 24:
            out.push(IND + "    effectDisplay() { return L(" + q("笔记微标签已解锁") + ", " + q("Notes microtab unlocked") + "); },");
            break;
        case 25:
            out.push(IND + "    effect() { return " + (id === "p" ? g33 : "player." + id + ".points") +
                ".add(1).pow(new Decimal(0.05)); },");
            out.push(IND + "    effectDisplay() { return " + q("×") + " + formatMult(" + (id === "p" ? g33 : "player." + id + ".points") +
                ".add(1).pow(new Decimal(0.05))); },");
            break;
        case 31:
            if (id === "p") out.push(IND + "    effect() { return new Decimal(3); },");
            out.push(IND + "    effectDisplay() { return " + (id === "p"
                ? "L(" + q("×3（作用于洞见产出）") + ", " + q("×3 (root insight output)") + ");"
                : q("×3") + ";") + " },");
            break;
        case 32:
            out.push(IND + "    effectDisplay() { return " + q("×") + " + formatMult(player." + id + ".points.add(1).log(10).add(1).pow(new Decimal(1.1))); },");
            break;
        case 33:
            out.push(IND + "    effectDisplay() { return " + q("×") + " + formatMult(" + g33 + ".add(1).pow(new Decimal(0.05))); },");
            break;
        case 34:
            out.push(IND + "    effectDisplay() { return ms(" + q(id) + ", 4) ? " + q("×2") + " : L(" +
                q("×1（本地 m4 后为 ×2）") + ", " + q("×1 (becomes ×2 after local m4)") + "); },");
            break;
        case 35:
            out.push(IND + "    effectDisplay() { return L(" + q("软帽起点再 ×10") + ", " + q("softcap start another ×10") + "); },");
            break;
    }
    out.push(IND + "},");
    return out;
}

function milestoneBlock(c, i, threshold) {
    const L = roleText(ROLES[c.id][i]);
    const out = [];
    out.push(IND + i + ": {");
    out.push(IND + "    requirementDescription() { return L(" +
        q("最佳 " + c.resource[0] + " ≥ ") + " + formatWhole(new Decimal(" + q(threshold) + ")), " +
        q("Best " + c.resource[1] + " ≥ ") + " + formatWhole(new Decimal(" + q(threshold) + "))); },");
    out.push(IND + "    effectDescription() { return L(" + q(L[0]) + ", " + q(L[1]) + "); },");
    out.push(IND + "    done() { return player[" + q(c.id) + "].best.gte(new Decimal(" + q(threshold) + ")); }");
    out.push(IND + "},");
    return out;
}

function buyableBlock(c, b) {
    const T = TARGETS[b.target];
    const out = [];
    out.push(IND + b.id + ": {");
    out.push(IND + "    title() { return L(" + q(b.zh) + ", " + q(b.en) + "); },");
    out.push(IND + "    display() { return L(" +
        q("效果 ×") + " + formatMult(tmp[" + q(c.id) + "].buyables[" + b.id + "].effect) + " + q("，下次价格 ") +
        " + formatWhole(tmp[" + q(c.id) + "].buyables[" + b.id + "].cost) + " + q(" ") + " + L(" + q(c.resource[0]) + ", " + q(c.resource[1]) + "), " +
        q("Effect ×") + " + formatMult(tmp[" + q(c.id) + "].buyables[" + b.id + "].effect) + " + q(", next cost ") +
        " + formatWhole(tmp[" + q(c.id) + "].buyables[" + b.id + "].cost) + " + q(" ") + " + L(" + q(c.resource[0]) + ", " + q(c.resource[1]) + ")); },");
    out.push(IND + "    tooltip() { return L(" +
        q(T[0] + " 增益 ×(1+" + b.slope + "×已购)。Ctrl/Shift+点击买满。") + ", " +
        q(T[1] + " gain ×(1+" + b.slope + "×owned). Ctrl/Shift-click to buy max.") + "); },");
    out.push(IND + "    cost(x) { return new Decimal(" + q(b.start) + ").times(new Decimal(" + q(b.base) + ").pow(x)); },");
    out.push(IND + "    effect(x) { return new Decimal(1).add(new Decimal(" + q(b.slope) + ").times(x)); },");
    out.push(IND + "    canAfford() { return player[" + q(c.id) + "].points.gte(tmp[" + q(c.id) + "].buyables[" + b.id + "].cost); },");
    out.push(IND + "    buy() {");
    out.push(IND + "        if (!player[" + q(c.id) + "].unlocked) return;");
    out.push(IND + "        if (!tmp[" + q(c.id) + "].buyables[" + b.id + "].canBuy) return;");
    // The engine's click handler only ever calls buy(); buyMax() has no caller of its
    // own, so a modifier click is routed to it from here.
    out.push(IND + "        if (buyMaxPressed()) { geometricBuyMax(" + q(c.id) + ", " + b.id + ", " + q(b.start) + ", " + q(b.base) + "); return; }");
    out.push(IND + "        player[" + q(c.id) + "].points = player[" + q(c.id) + "].points.sub(tmp[" + q(c.id) + "].buyables[" + b.id + "].cost).max(0);");
    out.push(IND + "        setBuyableAmount(" + q(c.id) + ", " + b.id + ", getBuyableAmount(" + q(c.id) + ", " + b.id + ").add(1));");
    out.push(IND + "    },");
    out.push(IND + "    buyMax() { geometricBuyMax(" + q(c.id) + ", " + b.id + ", " + q(b.start) + ", " + q(b.base) + "); }");
    out.push(IND + "},");
    return out;
}

// Microtab buttons print their object key. tabLabel() carries the bilingual text; the
// engine's tab-buttons template prefers it when present.
const MICROTAB_LABELS = {
    Core: ["核心", "Core"],
    Milestones: ["里程碑", "Milestones"],
    Tools: ["工具", "Tools"],
    Formula: ["公式", "Formula"],
    Notes: ["笔记", "Notes"]
};

function microtabHead(name, unlocked) {
    const label = MICROTAB_LABELS[name];
    return [
        IND + "        " + name + ": {",
        IND + "            unlocked() { return " + unlocked + "; },",
        IND + "            tabLabel() { return L(" + q(label[0]) + ", " + q(label[1]) + "); },"
    ];
}

function microtabBlock(c) {
    const id = c.id;
    const out = [];
    out.push(IND + "microtabs: {");
    out.push(IND + "    main: {");
    out.push(...microtabHead("Core", "true"));
    out.push(IND + "            content: [");
    out.push(IND + "                [\"display-text\", function() { return L(" + q("核心") + ", " + q("Core") + "); }],");
    out.push(IND + "                [\"raw-html\", function() { return mainDisplay(" + q(id) + "); }],");
    out.push(IND + "                [\"raw-html\", function() { return contextDisplay(" + q(id) + "); }],");
    out.push(IND + "                \"upgrades\"");
    out.push(IND + "            ]");
    out.push(IND + "        },");
    out.push(...microtabHead("Milestones", "true"));
    out.push(IND + "            content: [");
    out.push(IND + "                [\"display-text\", function() { return L(" + q("里程碑") + ", " + q("Milestones") + "); }],");
    out.push(IND + "                \"milestones\"");
    out.push(IND + "            ]");
    out.push(IND + "        },");
    out.push(...microtabHead("Tools", "true"));
    out.push(IND + "            content: [");
    out.push(IND + "                [\"display-text\", function() { return L(" + q("工具") + ", " + q("Tools") + "); }],");
    out.push(IND + "                \"buyables\"");
    out.push(IND + "            ]");
    out.push(IND + "        },");
    out.push(...microtabHead("Formula", "hasUpgrade(" + q(id) + ", 15)"));
    out.push(IND + "            content: [");
    out.push(IND + "                [\"display-text\", function() { return L(" + q("公式") + ", " + q("Formula") + "); }],");
    out.push(IND + "                [\"raw-html\", function() { return formulaDisplay(" + q(id) + "); }]");
    out.push(IND + "            ]");
    out.push(IND + "        },");
    out.push(...microtabHead("Notes", "hasUpgrade(" + q(id) + ", 24)"));
    out.push(IND + "            content: [");
    out.push(IND + "                [\"display-text\", function() { return L(" + q("笔记") + ", " + q("Notes") + "); }],");
    out.push(IND + "                [\"raw-html\", function() { return notesDisplay(" + q(id) + "); }]");
    out.push(IND + "            ]");
    out.push(IND + "        }");
    out.push(IND + "    }");
    out.push(IND + "},");
    return out;
}

function emitLayer(c) {
    const id = c.id;
    const isRoot = id === "p";
    const upgIds = upgradeIdsFor(c.upgrades);
    const costs = c.upgrades === 10 ? TUNING.costs10 : TUNING.costs15;
    const mThresh = milestoneThresholdsFor(c.milestones);
    const gBase = guardExpr(c.baseExpr);
    const layerBuyables = BUYABLES.filter(b => b.layer === id);

    const out = [];
    out.push("// Generated by tools/generate_layers.js — regenerate with --all instead of editing.");
    out.push("addLayer(" + q(id) + ", {");
    out.push(IND + "type: " + q("normal") + ",");
    out.push(IND + "row: " + c.row + ",");
    out.push(IND + "position: " + c.pos + ",");
    out.push(IND + "symbol: " + q(c.symbol) + ",");
    out.push(IND + "color: " + q(c.color) + ",");
    out.push(IND + "name() {");
    out.push(IND + "    return L(" + q(c.zh) + ", " + q(c.en) + ");");
    out.push(IND + "},");
    out.push(IND + "branches: [" + c.branches.map(b => q(b)).join(", ") + "],");
    out.push(IND + "baseAmount() {");
    out.push(IND + "    return " + gBase + ";");
    out.push(IND + "},");
    out.push(IND + "baseResource() {");
    out.push(IND + "    return L(" + q(c.base[0]) + ", " + q(c.base[1]) + ");");
    out.push(IND + "},");
    out.push(IND + "resource() {");
    out.push(IND + "    return L(" + q(c.resource[0]) + ", " + q(c.resource[1]) + ");");
    out.push(IND + "},");
    out.push(IND + "requires: new Decimal(TUNING.requires[" + q(id) + "]),");
    out.push(IND + "exponent: new Decimal(TUNING.exponents[" + q(id) + "]),");
    if (isRoot) {
        out.push(IND + "layerShown: true,");
    } else {
        out.push(IND + "layerShown() {");
        out.push(IND + "    return " + gBase + ".gte(new Decimal(TUNING.requires[" + q(id) + "]));");
        out.push(IND + "},");
        // The engine's stock locked-node tooltip is English-only; supply a bilingual one.
        out.push(IND + "tooltipLocked() {");
        out.push(IND + "    let req = formatWhole(new Decimal(TUNING.requires[" + q(id) + "])), base = L(" + q(c.base[0]) + ", " + q(c.base[1]) + "), have = formatWhole(" + gBase + ");");
        out.push(IND + "    return L(\"达到 \" + req + \" \" + base + \" 即可解锁（当前 \" + have + \" \" + base + \"）。\", \"Reach \" + req + \" \" + base + \" to unlock (you have \" + have + \" \" + base + \")\");");
        out.push(IND + "},");
    }
    out.push(IND + "startData() {");
    out.push(IND + "    return {");
    out.push(IND + "        unlocked: " + (isRoot ? "true" : "false") + ",");
    out.push(IND + "        points: new Decimal(0),");
    out.push(IND + "        best: new Decimal(0),");
    out.push(IND + "        total: new Decimal(0)");
    out.push(IND + "    };");
    out.push(IND + "},");
    out.push(IND + "doReset(resettingLayer) {");
    out.push(IND + "    if (!(layers[resettingLayer].row > this.row)) return;");
    out.push(IND + "    if (!RESET_SETS[this.layer].includes(resettingLayer)) return;");
    out.push(IND + "    let kept = [" + q("best") + ", " + q("total") + ", " + q("milestones") + "];");
    out.push(IND + "    if (ms(" + q(id) + ", " + c.keepBuy + ")) kept.push(" + q("buyables") + ");");
    out.push(IND + "    if (ms(" + q(id) + ", " + c.keepUpg + ")) kept.push(" + q("upgrades") + ");");
    out.push(IND + "    layerDataReset(this.layer, kept);");
    out.push(IND + "},");
    out.push(IND + "gainMult() {");
    out.push(IND + "    let m = spilloverMult(" + c.row + ").times(achievementMult()).times(atlasBuyableMult()).times(crossLayerMult(" + q(id) + "));");
    for (const line of gainMultBody(c)) out.push(line);
    out.push(IND + "    return m;");
    out.push(IND + "},");
    out.push(IND + "gainExp() {");
    out.push(IND + "    return new Decimal(1).add(new Decimal(0.02).times(hasUpgrade(" + q(id) + ", 21) ? 1 : 0));");
    out.push(IND + "},");
    out.push(IND + "softcap() {");
    out.push(IND + "    return softcapStart(" + q(id) + ");");
    out.push(IND + "},");
    out.push(IND + "softcapPower() {");
    out.push(IND + "    return new Decimal(TUNING.softcapPower);");
    out.push(IND + "},");
    out.push(IND + "passiveGeneration() {");
    out.push(IND + "    return player[" + q(id) + "].unlocked ? (" + c.passive + ") ? 1 : 0 : 0;");
    out.push(IND + "},");
    out.push(IND + "autoUpgrade() {");
    out.push(IND + "    return player[" + q(id) + "].unlocked && ms(" + q("atlas") + ", 0);");
    out.push(IND + "},");
    out.push(IND + "upgrades: {");
    upgIds.forEach((u, i) => {
        const block = upgradeBlock(c, id, u, costs[i]);
        if (i === upgIds.length - 1) block[block.length - 1] = block[block.length - 1].replace(/\,$/, "");
        out.push(...block);
    });
    out.push(IND + "},");
    out.push(IND + "milestones: {");
    for (let i = 0; i < c.milestones; i++) {
        const block = milestoneBlock(c, i, mThresh[i]);
        if (i === c.milestones - 1) block[block.length - 1] = block[block.length - 1].replace(/\,$/, "");
        out.push(...block);
    }
    out.push(IND + "},");
    out.push(IND + "buyables: {");
    layerBuyables.forEach((b, i) => {
        const block = buyableBlock(c, b);
        if (i === layerBuyables.length - 1) block[block.length - 1] = block[block.length - 1].replace(/\,$/, "");
        out.push(...block);
    });
    out.push(IND + "},");
    out.push(IND + "hotkeys: {");
    out.push(IND + "    1: {");
    out.push(IND + "        key: " + q(c.hotkey) + ",");
    // The engine's info tab prints hotkeys[key].description straight off this definition
    // object, so it is a getter (re-read on each render) instead of the usual tmp hook.
    out.push(IND + "        get description() { return L(" +
        q("按 " + c.hotkey + " 重置" + c.resource[0] + "。") + ", " +
        q("Press " + c.hotkey + " to reset " + c.resource[1] + ".") + "); },");
    out.push(IND + "        unlocked() { return player[" + q(id) + "].unlocked; },");
    out.push(IND + "        onPress() { doReset(" + q(id) + "); }");
    out.push(IND + "    }");
    out.push(IND + "},");
    out.push(IND + "tabFormat: [");
    out.push(IND + "    \"prestige-button\",");
    out.push(IND + "    [\"microtabs\", \"main\"]");
    out.push(IND + "],");
    out.push(...microtabBlock(c));
    out.push(IND + "prestigeButtonText() {");
    out.push(IND + "    return function() {");
    out.push(IND + "        return L(" +
        q("重置获得 +") + " + formatWhole(tmp[" + q(id) + "].resetGain) + " + q(" ") + " + L(" + q(c.resource[0]) + ", " + q(c.resource[1]) + ") + " +
        q("，下次在 ") + " + formatWhole(tmp[" + q(id) + "].nextAt) + " + q(" ") + " + L(" + q(c.base[0]) + ", " + q(c.base[1]) + ") + " + q("。") + ", " +
        q("Prestige for +") + " + formatWhole(tmp[" + q(id) + "].resetGain) + " + q(" ") + " + L(" + q(c.resource[0]) + ", " + q(c.resource[1]) + ") + " +
        q(", next at ") + " + formatWhole(tmp[" + q(id) + "].nextAt) + " + q(" ") + " + L(" + q(c.base[0]) + ", " + q(c.base[1]) + ") + " +
        q(".") + ");");
    out.push(IND + "    };");
    out.push(IND + "}");
    out.push("});");
    out.push("");
    return out.join("\n");
}

// ---------------------------------------------------------------------------
// CLI.
// ---------------------------------------------------------------------------

function layerFile(c) {
    return path.join(root, "js", "layers", c.id + ".js");
}

function main() {
    const args = process.argv.slice(2);
    if (args[0] === "--check") {
        const summary = {
            mainLayers: CONFIG.length,
            upgrades: CONFIG.reduce((a, c) => a + c.upgrades, 0),
            milestones: CONFIG.reduce((a, c) => a + c.milestones, 0),
            buyables: BUYABLES.length,
            layers: CONFIG.map(c => ({
                id: c.id,
                type: "normal",
                row: c.row,
                upgrades: c.upgrades,
                milestones: c.milestones,
                buyables: BUYABLES.filter(b => b.layer === c.id).length,
                hotkey: c.hotkey
            }))
        };
        process.stdout.write(JSON.stringify(summary, null, 2) + "\n");
        return;
    }
    if (args[0] === "--only") {
        const c = CONFIG.find(x => x.id === args[1]);
        if (!c) {
            process.stderr.write("unknown layer id: " + args[1] + "\n");
            process.exit(1);
        }
        fs.mkdirSync(path.dirname(layerFile(c)), { recursive: true });
        fs.writeFileSync(layerFile(c), emitLayer(c), "utf8");
        process.stdout.write("wrote js/layers/" + c.id + ".js\n");
        return;
    }
    if (args[0] === "--all") {
        fs.mkdirSync(path.join(root, "js", "layers"), { recursive: true });
        for (const c of CONFIG) {
            fs.writeFileSync(layerFile(c), emitLayer(c), "utf8");
            process.stdout.write("wrote js/layers/" + c.id + ".js\n");
        }
        return;
    }
    process.stderr.write("usage: node tools/generate_layers.js --check | --only <id> | --all\n");
    process.exit(1);
}

main();
