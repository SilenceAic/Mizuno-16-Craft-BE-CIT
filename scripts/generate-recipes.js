const fs = require("fs");
const path = require("path");
const ts = require("typescript");

const behaviorPack = path.join(__dirname, "..", "behavior_packs", "Mizuno 16 Craft BE CIT");

function* definitions(folder) {
  for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
    const file = path.join(folder, entry.name);
    if (entry.isDirectory()) {
      yield* definitions(file);
    } else if (entry.name.endsWith(".json")) {
      // 方块定义允许使用行注释。
      const { config, error } = ts.readConfigFile(file, ts.sys.readFile);
      if (error) throw new Error(`${file}: ${ts.flattenDiagnosticMessageText(error.messageText, "\n")}`);
      yield config;
    }
  }
}

// 草稿留在包外，避免将无效的占位配方部署到游戏中。
const results = new Set();
for (const recipe of definitions(path.join(behaviorPack, "recipes"))) {
  const result = (recipe["minecraft:recipe_shaped"] ?? recipe["minecraft:recipe_shapeless"])?.result;
  if (result) {
    for (const item of [result].flat()) results.add(item.item);
  }
}

const missing = [];
for (const block of definitions(path.join(behaviorPack, "blocks"))) {
  const id = block["minecraft:block"].description.identifier;
  if (!results.has(id)) missing.push(id);
}
if (missing.length) {
  const drafts = path.join(__dirname, "..", "dist", "recipe-drafts");
  fs.mkdirSync(drafts, { recursive: true });
  for (const id of missing) {
    const file = path.join(drafts, id.replace(/[^a-z0-9_.-]/gi, "_") + "_r.json");
    if (fs.existsSync(file)) continue;
    const recipe = {
      format_version: "1.12",
      "minecraft:recipe_shaped": {
        description: { identifier: id },
        tags: ["crafting_table"],
        pattern: ["A"],
        key: { A: { item: "TODO" } },
        result: { item: id, count: 1 },
      },
    };
    fs.writeFileSync(file, JSON.stringify(recipe, null, "\t") + "\n");
  }
  console.log(`[recipes] ${missing.length} 个方块缺少配方，草稿位于 dist/recipe-drafts：${missing.sort().join(", ")}`);
} else {
  console.log("[recipes] 所有方块均有配方。");
}
