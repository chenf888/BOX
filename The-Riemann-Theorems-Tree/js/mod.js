let modInfo = {
    name: "The Riemann Theorems Tree",
    id: "the-riemann-theorems-tree-68s847",
    author: "chenf888",
    pointsName: "insight",
    modFiles: [
        "tuning.js", "helpers.js",
        "layers/p.js", "layers/pos.js", "layers/neg.js", "layers/dom.js", "layers/hol.js",
        "layers/ab.js", "layers/re.js", "layers/cm.js", "layers/nd.js",
        "layers/rs.js", "layers/rm.js", "layers/atlas.js",
        "side_layers.js", "tree.js"
    ],
    discordName: "",
    discordLink: "",
    initialStartPoints: new Decimal(10),
    offlineLimit: 1
};

let VERSION = { num: "0.1", name: "Two Proofs" };
let changelog = `<h1>Changelog / 更新日志</h1><h3>v0.1</h3>- Initial Riemann theorems tree.<br>- 初始黎曼定理树。`;
let winText = function() {
    return L("恭喜！你已将黎曼级数定理与黎曼映射定理同时归档。", "Congratulations! You have archived both the Riemann series theorem and the Riemann mapping theorem.");
};

var doNotCallTheseFunctionsEveryTick = [];

function getStartPoints() { return new Decimal(modInfo.initialStartPoints); }
function canGenPoints() { return true; }

function getPointGen() {
    let gain = spilloverMult(0).times(achievementMult()).times(atlasBuyableMult()).times(rootMilestoneMult());
    if (hasUpgrade("p", 11)) gain = gain.times(upgradeEffect("p", 11));
    if (hasUpgrade("p", 31)) gain = gain.times(upgradeEffect("p", 31));
    return gain;
}

function addedPlayerData() { return { chinesemode: false }; }

// Labels the engine's overlay / options templates call from both languages.
var MS_DISPLAYS_ZH = ["全部", "最近、自动、未完成", "自动、未完成", "仅未完成", "无"];
function onOff(value) { return value ? L("开", "ON") : L("关", "OFF"); }
function pointsNameLabel() { return L("洞见", modInfo.pointsName); }
function themeLabel() { return getThemeName() === "aqua" ? L("水蓝", "aqua") : L("默认", "default"); }
function msDisplayLabel() {
    let i = MS_SETTINGS.indexOf(options.msDisplay);
    return L(MS_DISPLAYS_ZH[i], MS_DISPLAYS[i]);
}

function toggleChinese() {
    player.chinesemode = !player.chinesemode;
    window.chinesemode = player.chinesemode;
    updateTemp();
    updateTabFormats();
    needCanvasUpdate = true;
    save();
}

var displayThings = [
    function() {
        return `${L("定理溢出", "Theorem Spillover")}: ×${formatWhole(spilloverMult(0))} · ${L("成就", "Achievements")}: ${player.a && player.a.achievements ? player.a.achievements.length : 0} / 20`;
    }
];

function isEndgame() { return !!(player.atlas && player.atlas.best && player.atlas.best.gte(new Decimal(TUNING.endgameTarget))); }

var backgroundStyle = { backgroundImage: "radial-gradient(circle at top, #2a2418 0%, #14110c 55%, #0b0906 100%)" };
function maxTickLength() { return 3600; }
function fixOldSave(oldVersion) {}
