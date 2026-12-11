/* ---- Full-digit number display (user requirement 2026-12-12: never "1.00e9" style) ----
   The engine's format()/formatWhole() switch to scientific notation at >= 1e9. The Vue
   UI captured those functions into app data at creation, so rebind BOTH the globals and
   the app's data copy to full-digit versions. Only the >= 1e9 range changes behaviour
   (scientific -> digits with thousands separators); every other range and the engine's
   special branches (NaN/Infinity, astronomical slog/F, OOM-inverse) delegate to the
   original implementation verbatim.

   break_eternity moves a value to layer 1 at 9e15 (mag = its log10). commaFormat() writes
   a layer-1 value as mantissa + "e" + exponent and then groups that string, so 1e16 came
   out as "1e20". From 9e15 up to 1e1000 the digits are rebuilt here from the layer-1
   mantissa; past 1e1000 (too long to print) the engine's exponential form is kept. */
(function patchFullDigitDisplay() {
    var origFormat = window.format;
    var origFormatWhole = window.formatWhole;
    var FULL_DIGIT_MAX_EXP = 1000;
    function rebindingReady() {
        try {
            if (app && app._data) {
                app._data.format = fullFormat;
                app._data.formatWhole = fullWhole;
                return true;
            }
        } catch (e) {}
        return false;
    }
    // d >= 1e9, written out in full; null when the value is too large to print or the host
    // is a bare sandbox without the engine formatter (the simulator stubs format()).
    function fullDigits(d, precision) {
        if (typeof commaFormat !== "function") return null;
        if (d.layer === 0) return commaFormat(d, precision);
        if (d.layer !== 1 || d.mag >= FULL_DIGIT_MAX_EXP) return null;
        var exp = Math.floor(d.mag);
        // 13 or 12 significant digits: layer 1 keeps only log10(value) as a double, and at
        // 15 digits the round-off shows (9e15 printed as 9,000,000,000,000,010).
        var places = exp < 100 ? 12 : 11;
        var m = Math.pow(10, d.mag - exp).toFixed(places);
        if (Number(m.slice(0, m.indexOf("."))) >= 10) { // mantissa rounded up to 10: carry into the exponent
            exp += 1;
            m = "1." + new Array(places + 1).join("0");
        }
        var sig = m.replace(".", "").replace(/0+$/, "");
        var digits = sig + new Array(exp + 2 - sig.length).join("0");
        var text = digits.replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1,");
        return precision > 0 ? text + "." + new Array(precision + 1).join("0") : text;
    }
    function fullWhole(d) {
        d = new Decimal(d);
        if (isNaN(d.sign) || isNaN(d.layer) || isNaN(d.mag)) { if (player) player.hasNaN = true; return "NaN"; }
        if (d.mag === Number.POSITIVE_INFINITY) return "Infinity";
        if (d.gte(1e9)) return fullDigits(d, 0) || origFormatWhole(d); // was "1.00e9" -> "1,000,000,000"
        return origFormatWhole(d);                          // unchanged below 1e9
    }
    function fullFormat(d, precision, small) {
        d = new Decimal(d);
        var p = (precision === undefined) ? 2 : precision;
        if (isNaN(d.sign) || isNaN(d.layer) || isNaN(d.mag)) { if (player) player.hasNaN = true; return "NaN"; }
        if (d.mag === Number.POSITIVE_INFINITY) return "Infinity";
        if (d.gte("eeee1000") || d.gte("1e1000000")) return origFormat(d, p, small); // astronomical: keep slog/F
        if (d.lt("0.0001") && small) return origFormat(d, p, small);                  // OOM-inverse: keep
        if (d.gte(1e9)) return fullDigits(d, p) || origFormat(d, p, small);           // was scientific -> full digits
        return origFormat(d, p, small);                                                // unchanged below 1e9
    }
    window.format = fullFormat;
    window.formatWhole = fullWhole;
    window.fullNum = function (x) { return fullWhole(x); };
    if (typeof setTimeout === "function" && !rebindingReady()) setTimeout(rebindingReady, 0); // app (re)created by loadVue() after modFiles
})();

function L(zh, en) { return player.chinesemode ? zh : en; }

function ms(id, n) { return !!(player[id] && hasMilestone(id, n)); }

// "Currently: ×N" text: two decimals below 100 (a buyable at ×1.1 must not read "×1"), full digits above.
function formatMult(x) {
    let d = new Decimal(x);
    if (d.gte(100)) return formatWhole(d);
    return d.toFixed(2).replace(/\.?0+$/, "");
}

// Per-second rates: same rule, without dropping a trailing ".00" rate of zero.
function formatRate(x) {
    let d = new Decimal(x);
    return d.lt(100) ? d.toFixed(2) : formatWhole(d);
}

// "Buy max" modifier state for buyables: the live Ctrl/Shift keys plus the modifiers carried
// by the click itself. The capture-phase listener runs before the button's own click
// handler, so the flag is current even when no keydown reached the page.
var pressMod = { ctrl: false, shift: false };
if (typeof document !== "undefined" && document.addEventListener) {
    document.addEventListener("click", function (e) {
        pressMod.ctrl = e.ctrlKey || e.metaKey;
        pressMod.shift = e.shiftKey;
    }, true);
}
function buyMaxPressed() {
    var ctrl = pressMod.ctrl || (typeof ctrlDown !== "undefined" && ctrlDown);
    var shift = pressMod.shift || (typeof shiftDown !== "undefined" && shiftDown);
    return ctrl || shift;
}

var LAYER_ROWS = {
    p: 0, pos: 1, neg: 1, dom: 1, hol: 1,
    ab: 2, re: 2, cm: 2, nd: 2,
    rs: 3, rm: 3, atlas: 4
};

var RESET_SETS = {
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
};

function highestUnlockedRow() {
    let row = 0;
    for (let id in LAYER_ROWS) {
        if (player[id] && player[id].unlocked && LAYER_ROWS[id] > row) row = LAYER_ROWS[id];
    }
    return row;
}

function spilloverMult(layerRow) {
    return Decimal.pow(new Decimal(TUNING.outputStep), Math.max(0, highestUnlockedRow() - layerRow));
}

function achievementMult() {
    let mult = new Decimal(1);
    if (!player.a) return mult;
    for (let id of TUNING.achievementIds) {
        if (hasAchievement("a", id)) mult = mult.times(achievementEffect("a", id));
    }
    return mult;
}

// Distinct owned upgrades. The engine's autobuyer stores string ids beside the numeric ids
// a click stores, so an array length can exceed the real count on older saves.
function totalUpgrades() {
    let owned = new Set();
    for (let id in LAYER_ROWS) {
        if (player[id] && player[id].upgrades) {
            for (let u of player[id].upgrades) owned.add(id + ":" + u);
        }
    }
    return owned.size;
}

function atlasBuyableMult() {
    if (!player.atlas) return new Decimal(1);
    return buyableEffect("atlas", 11).times(buyableEffect("atlas", 12));
}

function milestoneMult(target) {
    let m = new Decimal(1);
    if (target === "p") {
        if (ms("p", 3)) m = m.times(2);
        if (ms("p", 4)) m = m.times(3);
        if (ms("rs", 4)) m = m.times(2);
        if (ms("rm", 4)) m = m.times(2);
    }
    if (target === "pos") {
        if (ms("pos", 0)) m = m.times(2);
        if (ms("pos", 1)) m = m.times(2);
        if (ms("pos", 4)) m = m.times(3);
        if (ms("ab", 2)) m = m.times(2);
        if (ms("re", 2)) m = m.times(2);
    }
    if (target === "neg") {
        if (ms("neg", 1)) m = m.times(2);
        if (ms("neg", 4)) m = m.times(3);
        if (ms("ab", 3)) m = m.times(2);
        if (ms("re", 3)) m = m.times(2);
    }
    if (target === "dom") {
        if (ms("dom", 0)) m = m.times(2);
        if (ms("dom", 1)) m = m.times(2);
        if (ms("dom", 4)) m = m.times(3);
        if (ms("cm", 2)) m = m.times(2);
        if (ms("nd", 2)) m = m.times(2);
    }
    if (target === "hol") {
        if (ms("hol", 1)) m = m.times(2);
        if (ms("hol", 4)) m = m.times(3);
        if (ms("cm", 3)) m = m.times(2);
        if (ms("nd", 3)) m = m.times(2);
    }
    if (target === "ab") {
        if (ms("ab", 1)) m = m.times(2);
        if (ms("ab", 4)) m = m.times(3);
    }
    if (target === "re") {
        if (ms("re", 0)) m = m.times(2);
        if (ms("re", 1)) m = m.times(2);
        if (ms("re", 4)) m = m.times(3);
    }
    if (target === "cm") {
        if (ms("cm", 1)) m = m.times(2);
        if (ms("cm", 4)) m = m.times(3);
    }
    if (target === "nd") {
        if (ms("nd", 0)) m = m.times(2);
        if (ms("nd", 1)) m = m.times(2);
        if (ms("nd", 4)) m = m.times(3);
    }
    if (target === "rs") {
        if (ms("rs", 1)) m = m.times(2);
        if (ms("rs", 6)) m = m.times(3);
    }
    if (target === "rm") {
        if (ms("rm", 0)) m = m.times(2);
        if (ms("rm", 1)) m = m.times(2);
        if (ms("rm", 6)) m = m.times(3);
    }
    if (target === "atlas") {
        if (ms("rs", 7)) m = m.times(2);
        if (ms("rm", 7)) m = m.times(2);
        if (ms("atlas", 1)) m = m.times(2);
        if (ms("atlas", 6)) m = m.times(3);
        if (ms("atlas", 9)) m = m.times(3);
        if (ms("atlas", 11)) m = m.times(5);
    }
    if (target !== "atlas") {
        if (ms("atlas", 2)) m = m.times(2);
        if (ms("atlas", 7)) m = m.times(2);
        if (ms("atlas", 10)) m = m.times(3);
    }
    if (ms("atlas", 4) && ["pos", "neg", "ab", "re", "rs"].includes(target)) m = m.times(2);
    if (ms("atlas", 5) && ["dom", "hol", "cm", "nd", "rm"].includes(target)) m = m.times(2);
    return m;
}

function rootMilestoneMult() {
    let m = new Decimal(1);
    if (ms("pos", 2)) m = m.times(2);
    if (ms("neg", 2)) m = m.times(2);
    if (ms("dom", 2)) m = m.times(2);
    if (ms("hol", 2)) m = m.times(2);
    if (ms("atlas", 3)) m = m.times(2);
    if (ms("atlas", 8)) m = m.times(3);
    return m;
}

function externalBuyableMult(target) {
    let m = new Decimal(1);
    if (target === "p" && player.rs && player.rm) {
        m = m.times(buyableEffect("rs", 12)).times(buyableEffect("rm", 12));
    }
    if (["pos", "neg", "dom", "hol"].includes(target) && player.p) {
        m = m.times(buyableEffect("p", 11)).times(buyableEffect("p", 12));
    }
    if (["ab", "re"].includes(target) && player.pos && player.neg) {
        m = m.times(buyableEffect("pos", 11)).times(buyableEffect("neg", 11));
    }
    if (["cm", "nd"].includes(target) && player.dom && player.hol) {
        m = m.times(buyableEffect("dom", 11)).times(buyableEffect("hol", 11));
    }
    if (target === "rs" && player.ab && player.re) {
        m = m.times(buyableEffect("ab", 11)).times(buyableEffect("re", 11));
    }
    if (target === "rm" && player.cm && player.nd) {
        m = m.times(buyableEffect("cm", 11)).times(buyableEffect("nd", 11));
    }
    if (target === "atlas" && player.rs && player.rm) {
        m = m.times(buyableEffect("ab", 11)).times(buyableEffect("re", 11));
        m = m.times(buyableEffect("cm", 11)).times(buyableEffect("nd", 11));
        m = m.times(buyableEffect("rs", 11)).times(buyableEffect("rs", 12));
        m = m.times(buyableEffect("rm", 11)).times(buyableEffect("rm", 12));
    }
    return m;
}

function crossLayerMult(target) {
    let m = milestoneMult(target).times(externalBuyableMult(target));
    if (target === "p") {
        for (let id of ["pos", "neg", "dom", "hol", "ab", "re", "cm", "nd", "rs", "rm", "atlas"]) {
            if (player[id] && hasUpgrade(id, 25)) m = m.times(upgradeEffect(id, 25));
        }
    }
    return m;
}

function softcapStart(id) {
    let start = new Decimal(TUNING.softcapStart[id]);
    if (hasUpgrade(id, 22)) start = start.times(TUNING.capDelay);
    if (hasUpgrade(id, 35)) start = start.times(TUNING.capDelay);
    return start;
}

function geometricBuyMax(layer, id, start, base) {
    let x = getBuyableAmount(layer, id);
    let s = new Decimal(start);
    let b = new Decimal(base);
    let balance = player[layer].points;
    let n = balance.times(b.sub(1)).div(s.times(Decimal.pow(b, x))).add(1).log(b).floor().max(0);
    let cost = s.times(Decimal.pow(b, x)).times(Decimal.pow(b, n).sub(1)).div(b.sub(1));
    let tolerance = balance.times("1e-12");
    if (cost.gt(balance)) {
        if (cost.sub(balance).lte(tolerance)) {
            cost = balance;
        } else {
            n = n.sub(1);
            if (n.lt(1)) return;
            cost = s.times(Decimal.pow(b, x)).times(Decimal.pow(b, n).sub(1)).div(b.sub(1));
            if (cost.gt(balance)) return;
        }
    }
    let nextCost = cost.add(s.times(Decimal.pow(b, x.add(n))));
    if (nextCost.lte(balance) || nextCost.sub(balance).lte(tolerance)) {
        n = n.add(1);
        cost = nextCost;
    }
    if (n.lt(1)) return;
    if (balance.sub(cost).abs().lte(tolerance)) cost = balance;
    player[layer].points = balance.sub(cost).max(0);
    setBuyableAmount(layer, id, x.add(n));
}

function mainDisplay(id) {
    let layer = layers[id];
    return `<div class="riemann-main"><span>${L("你拥有", "You have")}</span> <h2 style="color:${layer.color}">${formatWhole(player[id].points)}</h2> ${layer.resource()}</div>`;
}

function contextDisplay(id) {
    let layer = layers[id];
    let cap = softcapStart(id);
    let passive = tmp[id].passiveGeneration || 0;
    let rate = tmp[id].resetGain.times(passive);
    let warning = tmp[id].resetGain.gte(cap.div(2))
        ? `<div class="riemann-warning">${L("当前增益已达到软帽起点的一半。", "Current gain has reached half the softcap start.")}</div>` : "";
    let nextId = nextLayerId(id);
    let goalLabel = nextId ? L("下一层门槛", "Next-row threshold") : L("终局目标", "Endgame target");
    let goal = nextId ? new Decimal(TUNING.requires[nextId]) : new Decimal(TUNING.endgameTarget);
    return `<div class="riemann-context">${L("基础资源", "Base resource")}: ${formatWhole(tmp[id].baseAmount)} ${layer.baseResource()}<br>`
        + `${L("最佳记录", "Best")}: ${formatWhole(player[id].best)} ${layer.resource()}<br>`
        + `${L("被动速率", "Passive rate")}: ${formatRate(rate)} ${layer.resource()} / ${L("秒", "s")}<br>`
        + `${L("软帽起点", "Softcap start")}: ${formatWhole(cap)}<br>`
        + `${goalLabel}: ${formatWhole(goal)}`
        + warning + `</div>`;
}

function nextLayerId(id) {
    return { p: "pos", pos: "ab", neg: "ab", dom: "cm", hol: "cm", ab: "rs", re: "rs", cm: "rm", nd: "rm", rs: "atlas", rm: "atlas", atlas: null }[id];
}

function formulaDisplay(id) {
    let exact = `<code>${L("声望增益 = (基础资源 / 门槛)^指数 × 定理溢出 × 局部 × 跨层 × 成就 × 图谱索引", "prestige gain = (base / requires)^exponent × theorem spillover × local × cross × achievements × atlas index")}
${L("软帽：达到起点 S 后，增益变为 增益^0.1 × S^0.9", "softcap: at start S, gain becomes gain^0.1 × S^0.9")}
${L("消耗品价格 = 基础价格 × 倍率^已购数量；Ctrl/Shift+点击买满，支付等比数列总和", "buyable cost = start × base^owned; Ctrl/Shift-click buys max and spends the geometric sum")}</code>`;
    return `<div class="riemann-formula">${L("本层增益由基础资源、声望指数、定理溢出、局部升级、跨层网络、成就与图谱索引共同决定。", "This layer combines base resource, prestige exponent, theorem spillover, local upgrades, the cross-layer web, achievements, and the atlas index.")}<br>`
        + (shiftDown ? exact : L("按住 Shift 查看公式、软帽与消耗品价格摘要。", "Hold Shift for the formula, softcap, and buyable-cost summary.")) + `</div>`;
}

function notesDisplay(id) {
    if (["p", "pos", "neg", "ab", "re", "rs"].includes(id)) {
        return `<div class="riemann-notes">${L("黎曼级数定理：条件收敛的实级数可通过重排收敛到任意实数或发散。证明交替使用发散的正项子级数与负项子级数，使部分和反复越过目标。", "Riemann series theorem: a conditionally convergent real series can be rearranged to converge to any real number or to diverge. The proof alternates divergent positive and negative subseries so partial sums repeatedly cross the target.")}</div>`;
    }
    if (["dom", "hol", "cm", "nd", "rm"].includes(id)) {
        return `<div class="riemann-notes">${L("黎曼映射定理：复平面中每个非空、单连通且真开的子域，都与开单位圆盘双全纯等价。归一化 f(z₀)=0、f′(z₀)>0 后映射唯一。", "Riemann mapping theorem: every nonempty, simply connected, proper open subset of the complex plane is biholomorphic to the open unit disk. After normalization f(z₀)=0 and f′(z₀)>0, the map is unique.")}</div>`;
    }
    return `<div class="riemann-notes">${L("图谱把两条证明分支汇合：黎曼级数定理与黎曼映射定理都在此归档。它们主题相关，但互不证明。", "The Atlas joins two proof branches: the Riemann series theorem and the Riemann mapping theorem are archived here. They are related by theme, not by proof dependency.")}</div>`;
}
