"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const Decimal = require(path.join(root, "js", "technical", "break_eternity.js"));

function loadTuning() {
    const ctx = {};
    vm.runInNewContext(fs.readFileSync(path.join(root, "js", "tuning.js"), "utf8"), ctx);
    return ctx.TUNING;
}

function loadHelpers(player) {
    const ctx = {
        Decimal, player, TUNING: loadTuning(), window: {},
        layers: {}, tmp: {},
        hasUpgrade: () => false,
        hasMilestone: () => false,
        hasAchievement: () => false,
        getBuyableAmount: () => new Decimal(0),
        setBuyableAmount: () => {},
        buyableEffect: () => new Decimal(1),
        upgradeEffect: () => new Decimal(1),
        achievementEffect: () => new Decimal(1),
        formatWhole: x => x.toString(),
        format: x => x.toString(),
        shiftDown: false,
    };
    vm.runInNewContext(fs.readFileSync(path.join(root, "js", "helpers.js"), "utf8"), ctx);
    return ctx;
}

test("requires ladder is the approved G450+pos-half tiering (2026-12-11 retune)", () => {
    const t = loadTuning();
    // Inter-row growth (×12.5/×22500/×11250/×11250 at row minima) deliberately exceeds the
    // spillover's ×20/row so each era unfolds over hours instead of cascading in seconds.
    const minima = [180, 2250, 50625000, 569531250000, 6407226562500000];
    assert.deepEqual(Object.keys(t.requires).filter((k) => ["p","pos","ab","rs","atlas"].includes(k)).map((k) => Number(t.requires[k])), minima);
    assert.equal(t.rowRatio, "25");
    assert.equal(t.outputStep, "20");
    assert.equal(t.rowTimeMult, "1.25");
});

test("cost ladders have required lengths and six-order spans", () => {
    const t = loadTuning();
    assert.equal(t.costs10.length, 10);
    assert.equal(t.costs15.length, 15);
    assert.ok(Math.log10(Number(t.costs10[9]) / Number(t.costs10[0])) >= 6);
    assert.ok(Math.log10(Number(t.costs15[14]) / Number(t.costs15[0])) >= 6);
    assert.equal(t.costs10[8], "7");
    assert.equal(t.costs15[8], "7");
});

test("spillover uses highest unlocked row and approved output step", () => {
    const player = { p: { unlocked: true }, pos: { unlocked: true }, ab: { unlocked: false } };
    const h = loadHelpers(player);
    assert.equal(h.spilloverMult(0).toString(), "20");
    assert.equal(h.spilloverMult(1).toString(), "1");
    player.ab.unlocked = true;
    // break_eternity.js computes powers through floating logarithms.
    assert.ok(h.spilloverMult(0).sub("400").abs().lte("1e-9"));
    assert.equal(h.spilloverMult(1).toString(), "20");
});

test("geometric buy max solves the cumulative cost without a loop", () => {
    const player = { x: { points: new Decimal(1000), buyables: { 11: new Decimal(0) } } };
    let bought = 0;
    const ctx = loadHelpers(player);
    ctx.getBuyableAmount = (l, id) => player[l].buyables[id];
    ctx.setBuyableAmount = (l, id, n) => { player[l].buyables[id] = n; bought = n.toNumber(); };
    ctx.geometricBuyMax("x", 11, "10", "2");
    assert.equal(bought, 6);
    assert.ok(player.x.points.sub("370").abs().lte("1e-9"));

    player.x.points = new Decimal(4000);
    player.x.buyables[11] = new Decimal(0);
    ctx.geometricBuyMax("x", 11, "1000", "3");
    assert.equal(bought, 2);
    assert.equal(player.x.points.toString(), "0");
});

test("tuning maps exactly lock pacing, milestones, and achievements", () => {
    const t = loadTuning();
    assert.deepEqual(JSON.parse(JSON.stringify(t.requires)), {
        p: "180", pos: "2250", neg: "3600", dom: "5400", hol: "7200",
        ab: "50625000", re: "64800000", cm: "81000000", nd: "101250000",
        rs: "569531250000", rm: "729000000000", atlas: "6407226562500000"
    });
    assert.deepEqual(JSON.parse(JSON.stringify(t.exponents)), {
        p: "0.5", pos: "0.3333333333333333", neg: "0.3333333333333333",
        dom: "0.3333333333333333", hol: "0.3333333333333333",
        ab: "0.25", re: "0.25", cm: "0.25", nd: "0.25",
        rs: "0.2", rm: "0.2", atlas: "0.15"
    });
    assert.deepEqual(JSON.parse(JSON.stringify(t.softcapStart)), {
        p: "250000", pos: "6250000", neg: "6250000", dom: "6250000", hol: "6250000",
        ab: "156250000", re: "156250000", cm: "156250000", nd: "156250000",
        rs: "3906250000", rm: "3906250000", atlas: "3906250000"
    });
    assert.deepEqual(JSON.parse(JSON.stringify(t.costs10)), ["1", "3", "10", "30", "100", "300", "1e3", "3e3", "7", "1e6"]);
    assert.deepEqual(JSON.parse(JSON.stringify(t.costs15)), ["1", "3", "10", "30", "100", "300", "1e3", "3e3", "7", "1e6", "1e7", "1e8", "1e9", "1e10", "1e12"]);
    assert.deepEqual(JSON.parse(JSON.stringify(t.milestones5)), ["1", "10", "100", "1e3", "1e4"]);
    assert.deepEqual(JSON.parse(JSON.stringify(t.milestones8)), ["1", "2", "4", "8", "16", "32", "64", "128"]);
    assert.deepEqual(JSON.parse(JSON.stringify(t.milestones12)), ["1", "2", "3", "4", "6", "8", "10", "12", "15", "18", "21", "25"]);
    assert.deepEqual(JSON.parse(JSON.stringify(t.achievementIds)), [11, 12, 13, 14, 15, 21, 22, 23, 24, 25, 31, 32, 33, 34, 35, 41, 42, 43, 44, 45]);
    assert.equal(t.endgameTarget, "10000000000");
    assert.equal(t.softcapPower, "0.1");
    assert.equal(t.capDelay, "10");
});

test("RESET_SETS are branch-aware and never reset same-row siblings", () => {
    const h = loadHelpers({});
    assert.deepEqual(JSON.parse(JSON.stringify(h.RESET_SETS)), {
        p: ["pos", "neg", "dom", "hol", "ab", "re", "cm", "nd", "rs", "rm", "atlas"],
        pos: ["ab", "re", "rs", "atlas"],
        neg: ["ab", "re", "rs", "atlas"],
        dom: ["cm", "nd", "rm", "atlas"],
        hol: ["cm", "nd", "rm", "atlas"],
        ab: ["rs", "atlas"],
        re: ["rs", "atlas"],
        cm: ["rm", "atlas"],
        nd: ["rm", "atlas"],
        rs: ["atlas"],
        rm: ["atlas"],
        atlas: []
    });
    const sameRowSiblings = {
        p: [], pos: ["neg"], neg: ["pos"], dom: ["hol"], hol: ["dom"],
        ab: ["re"], re: ["ab"], cm: ["nd"], nd: ["cm"],
        rs: ["rm"], rm: ["rs"], atlas: []
    };
    for (const [source, siblings] of Object.entries(sameRowSiblings)) {
        assert.ok(!h.RESET_SETS[source].includes(source), `${source} must not reset itself`);
        for (const sibling of siblings) {
            assert.ok(!h.RESET_SETS[source].includes(sibling), `${source} must not reset sibling ${sibling}`);
        }
    }
});

test("milestone and root consumers use the approved wiring", () => {
    const player = {};
    for (const id of ["p", "pos", "neg", "dom", "hol", "ab", "re", "cm", "nd", "rs", "rm", "atlas"]) player[id] = {};
    const h = loadHelpers(player);
    const active = new Set(["pos:0", "pos:1", "pos:4", "ab:2", "re:2", "atlas:2", "atlas:4"]);
    h.hasMilestone = (id, n) => active.has(`${id}:${n}`);
    assert.equal(h.milestoneMult("pos").toString(), "192");
    assert.equal(h.milestoneMult("atlas").toString(), "1");

    active.clear();
    for (const key of ["rs:7", "rm:7", "atlas:1", "atlas:6", "atlas:9", "atlas:11", "atlas:2", "atlas:7", "atlas:10"]) active.add(key);
    assert.equal(h.milestoneMult("atlas").toString(), "360");

    active.clear();
    for (const key of ["pos:2", "neg:2", "dom:2", "hol:2", "atlas:3", "atlas:8"]) active.add(key);
    assert.equal(h.rootMilestoneMult().toString(), "96");
});

test("external, atlas, and cross-layer consumers use the approved web", () => {
    const player = {};
    for (const id of ["p", "pos", "neg", "dom", "hol", "ab", "re", "cm", "nd", "rs", "rm", "atlas"]) player[id] = {};
    const h = loadHelpers(player);
    const effects = new Map([
        ["p:11", "5"], ["p:12", "7"], ["pos:11", "11"], ["neg:11", "13"],
        ["ab:11", "2"], ["re:11", "3"], ["cm:11", "5"], ["nd:11", "7"],
        ["rs:11", "11"], ["rs:12", "13"], ["rm:11", "17"], ["rm:12", "19"],
        ["atlas:11", "23"], ["atlas:12", "29"]
    ]);
    h.buyableEffect = (layer, id) => new Decimal(effects.get(`${layer}:${id}`) || "1");
    assert.equal(h.externalBuyableMult("p").toString(), "247");
    assert.equal(h.externalBuyableMult("pos").toString(), "35");
    assert.equal(h.externalBuyableMult("ab").toString(), "143");
    assert.equal(h.externalBuyableMult("atlas").toString(), "9699690");
    assert.equal(h.atlasBuyableMult().toString(), "667");

    effects.set("rs:12", "2");
    effects.set("rm:12", "3");
    const active = new Set(["p:3", "rs:4", "rm:4"]);
    h.hasMilestone = (id, n) => active.has(`${id}:${n}`);
    h.hasUpgrade = (id, n) => (id === "pos" || id === "neg") && n === 25;
    h.upgradeEffect = id => new Decimal(id === "pos" ? "5" : "7");
    assert.equal(h.crossLayerMult("p").toString(), "1680");
});

test("partial-load guards return safe identities and language is selected at call time", () => {
    const player = {};
    const h = loadHelpers(player);
    h.hasMilestone = () => { throw new Error("missing layers must not query milestones"); };
    h.hasAchievement = () => { throw new Error("missing achievement layer must not be queried"); };
    for (const id of ["p", "pos", "neg", "dom", "hol", "ab", "re", "cm", "nd", "rs", "rm", "atlas"]) {
        assert.equal(h.milestoneMult(id).toString(), "1", id);
        assert.equal(h.externalBuyableMult(id).toString(), "1", id);
        assert.equal(h.crossLayerMult(id).toString(), "1", id);
    }
    assert.equal(h.atlasBuyableMult().toString(), "1");
    assert.equal(h.achievementMult().toString(), "1");
    assert.equal(h.ms("p", 0), false);
    assert.equal(h.softcapStart("p").toString(), "250000");
    assert.equal(h.L("中文", "English"), "English");
    player.chinesemode = true;
    assert.equal(h.L("中文", "English"), "中文");
});

test("softcap start applies both delay upgrades independently", () => {
    const player = { p: {} };
    const h = loadHelpers(player);
    h.hasUpgrade = (id, n) => id === "p" && n === 22;
    assert.equal(h.softcapStart("p").toString(), "2500000");
    h.hasUpgrade = (id, n) => id === "p" && n === 35;
    assert.equal(h.softcapStart("p").toString(), "2500000");
    h.hasUpgrade = (id, n) => id === "p" && (n === 22 || n === 35);
    assert.equal(h.softcapStart("p").toString(), "25000000");
});

test("geometric buy max handles reviewer boundaries and a small exact-boundary sweep", () => {
    const cases = [
        ["1000", "3", "0", "13000", "3"],
        ["10", "2", "0", "310", "5"],
        ["10", "2", "10", "153600", "14"],
    ];
    for (const [start, base, owned, points, expected] of cases) {
        const player = { x: { points: new Decimal(points), buyables: { 11: new Decimal(owned) } } };
        const h = loadHelpers(player);
        h.getBuyableAmount = () => player.x.buyables[11];
        h.setBuyableAmount = (layer, id, n) => { player.x.buyables[id] = n; };
        h.geometricBuyMax("x", 11, start, base);
        assert.equal(player.x.buyables[11].toString(), expected, `${start}/${base}/${owned}/${points}`);
        assert.equal(player.x.points.toString(), "0", `${start}/${base}/${owned}/${points} remainder`);
    }

    for (const base of [2, 3]) {
        for (const owned of [0, 1, 3, 10]) {
            for (const count of [1, 2, 4, 7]) {
                let points = new Decimal(10);
                for (let i = 0; i < owned; i++) points = points.times(base);
                let sum = new Decimal(0);
                let term = points;
                for (let i = 0; i < count; i++) {
                    sum = sum.add(term);
                    term = term.times(base);
                }
                const player = { x: { points: sum, buyables: { 11: new Decimal(owned) } } };
                const h = loadHelpers(player);
                h.getBuyableAmount = () => player.x.buyables[11];
                h.setBuyableAmount = (layer, id, n) => { player.x.buyables[id] = n; };
                h.geometricBuyMax("x", 11, "10", String(base));
                assert.equal(player.x.buyables[11].toString(), String(owned + count), `base=${base}, owned=${owned}, count=${count}`);
                assert.equal(player.x.points.toString(), "0", `base=${base}, owned=${owned}, count=${count} remainder`);
            }
        }
    }
});

function displayFixture(chinese = false) {
    const player = {
        chinesemode: chinese,
        p: { best: new Decimal(42), points: new Decimal(42) }
    };
    const h = loadHelpers(player);
    h.layers.p = {
        color: "#d9a441",
        baseResource: () => chinese ? "洞见" : "Insight",
        resource: () => chinese ? "部分和" : "Partial Sums"
    };
    h.tmp.p = {
        baseAmount: new Decimal(10),
        passiveGeneration: new Decimal(2),
        resetGain: new Decimal(3)
    };
    return h;
}

test("context display always shows base, best, passive rate, softcap start, and next threshold bilingually", () => {
    const english = displayFixture(false).contextDisplay("p");
    for (const text of ["Base resource", "10", "Insight", "Best", "42", "Partial Sums", "Passive rate", "6", "/ s", "Softcap start", "250000", "Next-row threshold", "250"]) {
        assert.ok(english.includes(text), `English context missing ${text}`);
    }
    assert.ok(!english.includes("riemann-warning"), "ordinary pre-warning state must still show the softcap start");

    const chinese = displayFixture(true).contextDisplay("p");
    for (const text of ["基础资源", "10", "洞见", "最佳记录", "42", "部分和", "被动速率", "6", "/ 秒", "软帽起点", "250000", "下一层门槛", "250"]) {
        assert.ok(chinese.includes(text), `Chinese context missing ${text}`);
    }
    assert.ok(!chinese.includes("riemann-warning"), "普通状态也必须显示软帽起点");
});

test("Shift formula display explains prestige, spillover, softcap, and buyable cost bilingually", () => {
    const english = displayFixture(false);
    english.shiftDown = true;
    const en = english.formulaDisplay("p");
    for (const text of ["prestige gain", "theorem spillover", "softcap", "buyable cost", "Ctrl/Shift-click buys max", "geometric sum"]) {
        assert.ok(en.includes(text), `English formula missing ${text}`);
    }

    const chinese = displayFixture(true);
    chinese.shiftDown = true;
    const zh = chinese.formulaDisplay("p");
    for (const text of ["声望增益", "定理溢出", "软帽", "消耗品价格", "Ctrl/Shift+点击买满", "等比数列总和"]) {
        assert.ok(zh.includes(text), `Chinese formula missing ${text}`);
    }
});

// ---- full-digit number display ---------------------------------------------------
// helpers.js patches the engine's format()/formatWhole() (js/utils/NumberFormating.js), so
// these tests load the real engine formatter first and then the patch on top of it.

function loadFormatter(player) {
    const sandbox = { Decimal, decimalOne: new Decimal(1), modInfo: { allowSmall: false }, player };
    const ctx = vm.createContext(sandbox);
    vm.runInContext("var window = this;", ctx);
    vm.runInContext(fs.readFileSync(path.join(root, "js", "utils", "NumberFormating.js"), "utf8"), ctx);
    vm.runInContext(fs.readFileSync(path.join(root, "js", "helpers.js"), "utf8"), ctx);
    return sandbox;
}

function stockFormat(d, precision, small) {
    const sandbox = { Decimal, decimalOne: new Decimal(1), modInfo: { allowSmall: false }, player: { hasNaN: false } };
    vm.runInNewContext(fs.readFileSync(path.join(root, "js", "utils", "NumberFormating.js"), "utf8"), sandbox);
    return { format: sandbox.format(d, precision, small), whole: sandbox.formatWhole(d) };
}

const group = s => s.replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1,");
const digits = (significand, zeros) => group(String(significand) + "0".repeat(zeros));

test("full-digit display writes out every value from 1e9 up to 1e999, including break_eternity's layer 1", () => {
    const h = loadFormatter({ hasNaN: false });
    const cases = [
        ["1e9", "1,000,000,000"],
        ["8999999999999999", "8,999,999,999,999,999"],     // last layer-0 integers
        ["9e15", "9,000,000,000,000,000"],                 // first layer-1 values: commaFormat printed "9e20"
        ["1e16", "10,000,000,000,000,000"],
        ["9.9999e15", "9,999,900,000,000,000"],
        ["1.234567890123e17", "123,456,789,012,300,000"],
        ["5e30", digits(5, 30)],
        ["1.5e21", digits(15, 20)],
        ["1e100", digits(1, 100)],
        ["123456789012e100", digits(123456789012, 100)], // 12 significant digits past 1e100
        ["1e999", digits(1, 999)]
    ];
    for (const [value, expected] of cases) {
        const d = new Decimal(value);
        assert.equal(h.formatWhole(d), expected, `formatWhole(${value})`);
        assert.equal(h.format(d), expected + ".00", `format(${value})`);
    }
    assert.equal(h.format(new Decimal("1e16"), 0), "10,000,000,000,000,000");
    // Stock formatWhole prints any negative value with two decimals; the sign path still writes full digits.
    assert.equal(h.formatWhole(new Decimal("-1e16")), "-10,000,000,000,000,000.00");
    assert.equal(h.window.fullNum("2e16"), "20,000,000,000,000,000");
    // Regression guards for the defects this replaced.
    assert.notEqual(h.formatWhole(new Decimal("1e16")), "1e20");
    assert.notEqual(h.formatWhole(new Decimal("9e15")), "9,000,000,000,000,010");

    // Sweep: any value with 13 significant digits between 1e16 and 1e99 (12 up to 1e998)
    // prints exactly its digits, so round-off in the layer-1 logarithm never shows.
    let seed = 20261212;
    const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
    for (const [maxLen, minExp, maxExp, runs] of [[13, 16, 100, 400], [12, 100, 999, 150]]) {
        for (let i = 0; i < runs; i++) {
            const len = 1 + Math.floor(rnd() * maxLen);
            let k = String(1 + Math.floor(rnd() * 9));
            for (let j = 1; j < len; j++) k += Math.floor(rnd() * 10);
            const exponent = minExp + Math.floor(rnd() * (maxExp - minExp)); // of the value, not of the literal
            const n = exponent - (len - 1);
            const value = `${k}e${n}`;
            assert.equal(h.formatWhole(new Decimal(value)), digits(Number(k), n), `formatWhole(${value})`);
        }
    }

    // Past 1e1000 the engine's exponential notation is the only printable form.
    assert.equal(h.formatWhole(new Decimal("1e1000")), "1.00e1000");
    assert.ok(h.formatWhole(new Decimal("1e10000")).includes("e"));
});

test("full-digit display leaves every other range exactly as the engine prints it", () => {
    const h = loadFormatter({ hasNaN: false });
    for (const value of ["0", "0.5", "1", "1.2345", "999.99", "1000", "1234.5", "1234567.89", "999999999.99", "0.00001234"]) {
        const d = new Decimal(value);
        const stock = stockFormat(d, 2);
        assert.equal(h.format(d), stock.format, `format(${value})`);
        assert.equal(h.formatWhole(d), stock.whole, `formatWhole(${value})`);
        assert.equal(h.format(d, 4, true), stockFormat(d, 4, true).format, `format(${value}, 4, true)`);
    }
    assert.equal(h.format(new Decimal("eeee1000")), stockFormat(new Decimal("eeee1000"), 2).format);
});

test("multiplier and rate text keep two decimals below 100 and full digits above", () => {
    const h = loadFormatter({ hasNaN: false });
    const mult = [["1", "1"], ["1.1", "1.1"], ["1.271", "1.27"], ["1.5", "1.5"], ["2.35", "2.35"], ["99.996", "100"], ["123.4", "123"], ["1e16", "10,000,000,000,000,000"]];
    for (const [value, expected] of mult) assert.equal(h.formatMult(new Decimal(value)), expected, `formatMult(${value})`);
    const rate = [["0", "0.00"], ["0.4", "0.40"], ["12.345", "12.35"], ["99.99", "99.99"], ["123.4", "123"], ["1e16", "10,000,000,000,000,000"]];
    for (const [value, expected] of rate) assert.equal(h.formatRate(new Decimal(value)), expected, `formatRate(${value})`);
});

test("total upgrades counts distinct ids, not array entries", () => {
    const h = loadHelpers({ p: { upgrades: [11, "11", 12] }, pos: { upgrades: ["11", 12] }, neg: { upgrades: [] } });
    assert.equal(h.totalUpgrades(), 4);
});

test("the display patch never throws in a bare sandbox (the simulator stubs format and has no commaFormat)", () => {
    const h = loadHelpers({ hasNaN: false });
    for (const value of ["5", "1e9", "1e16", "1e1000"]) {
        const d = new Decimal(value);
        assert.equal(h.format(d), d.toString(), `format(${value}) falls back to the host stub`);
        assert.equal(h.formatWhole(d), d.toString(), `formatWhole(${value}) falls back to the host stub`);
    }
    assert.equal(h.buyMaxPressed(), false); // no document, no ctrlDown global
    assert.equal(h.formatMult(new Decimal("1.1")), "1.1");
});

// ---- generated layer contracts ---------------------------------------------------

const MAIN_LAYERS = ["p", "pos", "neg", "dom", "hol", "ab", "re", "cm", "nd", "rs", "rm", "atlas"];
const read = rel => fs.readFileSync(path.join(root, rel), "utf8");
const count = (src, needle) => src.split(needle).length - 1;

test("every generated upgrade refuses to be bought twice, so the autobuyer cannot re-buy a click-bought id", () => {
    for (const id of MAIN_LAYERS) {
        const src = read(`js/layers/${id}.js`);
        const total = ["p", "rs", "rm", "atlas"].includes(id) ? 15 : 10;
        const guarded = src.split("\n").filter(l => l.includes("canAfford() { return !hasUpgrade(") && l.includes("new Decimal("));
        assert.equal(guarded.length, total, `${id}: guarded upgrade canAfford lines`);
        assert.ok(guarded.every(l => l.includes(`!hasUpgrade("${id}", `)), `${id}: guard must name its own layer`);
        assert.ok(!/canAfford\(\) \{ return player\["\w+"\]\.points\.gte\(new Decimal\(/.test(src), `${id}: an unguarded upgrade canAfford remains`);
    }
});

test("buy max is reachable from every buyable's click path, and hotkeys carry a live description", () => {
    for (const id of MAIN_LAYERS) {
        const src = read(`js/layers/${id}.js`);
        const buyables = ["p", "rs", "rm", "atlas"].includes(id) ? 2 : 1;
        assert.equal(count(src, `if (buyMaxPressed()) { geometricBuyMax("${id}", `), buyables, `${id}: modifier-click routes`);
        assert.equal(count(src, "Ctrl/Shift+点击买满"), buyables, `${id}: buy-max hint in the tooltip`);
        assert.equal(count(src, "get description() { return L("), 1, `${id}: hotkey description getter`);
        assert.ok(!src.includes("desc() {"), `${id}: a desc() hotkey is invisible on the info tab`);
        assert.equal(count(src, "tabLabel() { return L("), 5, `${id}: five bilingual microtab labels`);
        if (id !== "p") assert.ok(src.includes("tooltipLocked() {"), `${id}: bilingual locked-node tooltip`);
    }
});

test("player-facing text never shows code-style notation", () => {
    for (const id of MAIN_LAYERS) {
        const src = read(`js/layers/${id}.js`);
        assert.ok(!src.includes("≥ 1e4"), `${id}: scientific notation in upgrade 23 text`);
        assert.ok(!/["“][^"”]*\)\.log10/.test(src), `${id}: method-call notation in a description`);
        assert.ok(!/L\("[^"]*player\.[^"]*"/.test(src), `${id}: raw JS expression leaked into text`);
    }
    const nonRoot = read("js/layers/pos.js");
    assert.ok(nonRoot.includes("根源层（部分和）声望增益 ×(本层点数+1)^0.05。"), "non-root upgrade 25 must name the layer it actually boosts");
    const atlas = read("js/layers/atlas.js");
    assert.ok(atlas.includes("所有主层与洞见产出 增益 ×(1+0.05×已购)"), "atlas-12 reaches every main layer and the root");
});

test("engine chrome is bilingual and the end screen keeps running its popup timer", () => {
    const components = read("js/components.js");
    for (const label of ['{{L("当前：", "Currently:")}}', '{{L("价格：", "Cost:")}}']) assert.ok(components.includes(label), `components.js missing ${label}`);
    const system = read("js/technical/systemComponents.js");
    for (const label of ["自动保存", "离线进度", "高画质树", "单页模式", "里程碑弹窗", "你拥有", "快捷键", "游戏时长", "更新日志", "作者：", "pointsNameLabel()"]) {
        assert.ok(system.includes(label), `systemComponents.js missing ${label}`);
    }
    assert.ok(system.includes("{{ data[tab].tabLabel || tab }}"), "microtab buttons must print tabLabel()");
    assert.ok(!system.includes("needsCanvasUpdate"), "needsCanvasUpdate is a typo for needCanvasUpdate");
    const index = read("index.html");
    assert.ok(index.includes('{{ L("继续游戏", "Keep Going") }}') && index.includes('{{ L("重新开始", "Play Again") }}'), "end-screen buttons");
    assert.ok(!index.includes("Please check the Discord"), "this mod has no Discord to check");
    const game = read("js/game.js");
    assert.ok(game.includes("adjustPopupTime((ended - player.time) / 1e3)"), "end screen must keep expiring popups and must not bank time");
    assert.ok(read("js/technical/canvas.js").includes("if (!tmp || !tmp[layer]) continue"), "drawTree must survive a pre-load resize");
    assert.ok(read("js/side_layers.js").includes("tabFormat: ["), "the achievements page needs no lone \"main\" subtab button");
});

test("achievement product is one modest multiplier zone", () => {
    const player = { a: {} };
    const h = loadHelpers(player);
    h.hasAchievement = () => true;
    h.achievementEffect = () => new Decimal("1.25");
    assert.equal(h.achievementMult().toString(), "86.73617379884035");
});

test("generator check reports twelve normal main layers and exact content counts", () => {
    const { spawnSync } = require("node:child_process");
    const r = spawnSync(process.execPath, [path.join(root, "tools", "generate_layers.js"), "--check"], { encoding: "utf8" });
    assert.equal(r.status, 0, r.stderr);
    const summary = JSON.parse(r.stdout);
    assert.equal(summary.mainLayers, 12);
    assert.equal(summary.upgrades, 140);
    assert.equal(summary.milestones, 73);
    assert.equal(summary.buyables, 16);
    assert.ok(summary.layers.every(x => x.type === "normal"));
});
