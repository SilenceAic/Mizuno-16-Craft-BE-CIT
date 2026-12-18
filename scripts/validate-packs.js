// Fast checks for regressions seen when loading this add-on in Bedrock 26.71.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { parse, printParseErrorCode } = require("jsonc-parser");
const { dependencies, version: projectVersion } = require("../package.json");

function readPack(parent) {
  const root = path.join(__dirname, "..", parent);
  const folders = fs.readdirSync(root).filter((dir) => fs.existsSync(path.join(root, dir, "manifest.json")));
  assert.equal(folders.length, 1, parent);
  const folder = path.join(root, folders[0]);
  const files = new Map();
  for (const name of fs.readdirSync(folder, { recursive: true })) {
    if (!name.endsWith(".json")) continue;
    const errors = [];
    const source = fs.readFileSync(path.join(folder, name), "utf8").replace(/^\uFEFF/, "");
    const data = parse(source, errors, { allowTrailingComma: true });
    if (errors.length) {
      const { offset, error } = errors[0];
      throw new Error(`${name}:${source.slice(0, offset).split("\n").length}: ${printParseErrorCode(error)}`);
    }
    files.set(name.split(path.sep).join("/"), data);
  }
  return files;
}

function definitions(pack, directory, key) {
  const results = new Map();
  for (const [name, json] of pack) {
    if (!name.startsWith(directory + "/")) continue;
    const id = json[key]?.description?.identifier;
    assert.ok(id && !results.has(id), `${name}: invalid or duplicate ${key} identifier ${id}`);
    results.set(id, json[key]);
  }
  return results;
}

const bp = readPack("behavior_packs");
const rp = readPack("resource_packs");
const behavior = bp.get("manifest.json");
const resources = rp.get("manifest.json");
for (const [pack, other] of [[behavior, resources], [resources, behavior]]) {
  assert.equal(pack.header.version.join("."), projectVersion, "Pack version must match package.json");
  assert.equal(pack.header.min_engine_version.join("."), dependencies["@minecraft/vanilla-data"]);
  assert.deepEqual(pack.dependencies.find((d) => d.uuid === other.header.uuid)?.version, other.header.version);
  for (const mod of pack.modules) assert.deepEqual(mod.version, pack.header.version);
}
const server = behavior.dependencies.find((d) => d.module_name === "@minecraft/server");
assert.equal(server?.version, dependencies["@minecraft/server"]);
assert.match(server.version, /^\d+\.\d+\.\d+$/);

const blocks = definitions(bp, "blocks", "minecraft:block");
const entities = definitions(bp, "entities", "minecraft:entity");
const clients = definitions(rp, "entity", "minecraft:client_entity");
const geometries = new Set();
for (const json of rp.values()) {
  for (const geo of json["minecraft:geometry"] ?? []) geometries.add(geo.description.identifier);
}
for (const [id, entity] of entities) {
  assert.ok(entity.components, `${id}: missing components`);
  // The invisible seat has no client rendering.
  if (id !== "cit:bed_entity") assert.ok(clients.has(id), `${id}: no client entity`);
  for (const group of [entity.components, ...Object.values(entity.component_groups ?? {})]) {
    assert.ok(!("minecraft:pushable" in group) && !("minecraft:body_rotation_axis_aligned" in group), id);
  }
}
for (const [id, client] of clients) {
  assert.ok(entities.has(id), `${id}: no behavior entity`);
  for (const geo of Object.values(client.description.geometry ?? {})) assert.ok(geometries.has(geo), `${id}: ${geo}`);
}
for (const [id, block] of blocks) {
  for (const { components } of [block, ...(block.permutations ?? [])]) {
    const boxes = components["minecraft:collision_box"];
    if (boxes !== undefined && typeof boxes !== "boolean") {
      assert.ok(Array.isArray(boxes) && boxes.length > 0 && boxes.length <= 32, `${id}: collision_box`);
      for (const { min, max } of boxes) {
        assert.ok(min?.length === 3 && max?.length === 3 && [16, 24, 16].every((limit, i) =>
          Number.isFinite(min[i]) && Number.isFinite(max[i]) && min[i] >= 0 && min[i] < max[i] && max[i] <= limit
        ), `${id}: invalid collision bounds`);
      }
    }
    for (const condition of components["minecraft:placement_filter"]?.conditions ?? []) {
      assert.ok(!condition.allowed_faces?.includes("side"), `${id}: use explicit horizontal faces`);
    }
    const geometry = components["minecraft:geometry"];
    if (geometry) assert.ok(geometries.has(geometry.identifier ?? geometry), `${id}: unknown geometry`);
  }
}
for (const [file, json] of bp) {
  const recipe = json["minecraft:recipe_shaped"] ?? json["minecraft:recipe_shapeless"];
  if (!recipe) continue;
  const ingredients = recipe.ingredients ?? Object.values(recipe.key);
  assert.ok(!ingredients.some(({ item }) => item === "minecraft:air" || item === "TODO"), `${file}: placeholder ingredient`);
}
console.log(`Checked ${bp.size + rp.size} JSON files, ${blocks.size} blocks and ${entities.size} entities.`);
