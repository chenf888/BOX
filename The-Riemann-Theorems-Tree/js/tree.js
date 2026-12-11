var layoutInfo = {
    startTab: "p",
    startNavTab: "tree-tab",
    showTree: true,
    treeLayout: ""
};

addLayer("tree-tab", {
    tabFormat: [["tree", function() { return TREE_LAYERS; }]],
    previousTab: "",
    leftTab: true
});
