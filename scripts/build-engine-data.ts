/**
 * Builds data/generated/engine-data.json from RePoE + poe2db weights.
 * Run after fetch-repoe / fetch-weights. Rebuild whenever the game version changes.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import type { BaseItem, EngineData, ModDef, ModDomain } from "../src/engine/types.ts";

const CRAFTABLE_CLASSES = new Set([
  "Amulet", "Ring", "Belt", "Body Armour", "Helmet", "Gloves", "Boots", "TowerShield", "CrestShield", "Targe", "Buckler", "Focus", "Quiver",
  "Bow", "Crossbow", "Wand", "Staff", "Warstaff", "Sceptre", "Spear", "Talisman", "Flail", "Claw", "Dagger",
  "TrapTool", "One Hand Mace", "Two Hand Mace", "One Hand Sword", "Two Hand Sword", "One Hand Axe", "Two Hand Axe",
  "Jewel", "LifeFlask", "ManaFlask", "UtilityFlask",
]);

const CLASS_PAGE: Record<string, string> = {
  TowerShield: "Tower_Shields", CrestShield: "Crest_Shields", Targe: "Targes", TrapTool: "Traps",
  Amulet: "Amulets", Ring: "Rings", Belt: "Belts", Quiver: "Quivers", Focus: "Foci", Buckler: "Bucklers",
  Bow: "Bows", Crossbow: "Crossbows", Wand: "Wands", Staff: "Staves", Warstaff: "Quarterstaves",
  Sceptre: "Sceptres", Spear: "Spears", Talisman: "Talismans", Flail: "Flails", Claw: "Claws", Dagger: "Daggers",
  "One Hand Mace": "One_Hand_Maces", "Two Hand Mace": "Two_Hand_Maces", "One Hand Sword": "One_Hand_Swords",
  "Two Hand Sword": "Two_Hand_Swords", "One Hand Axe": "One_Hand_Axes", "Two Hand Axe": "Two_Hand_Axes",
  LifeFlask: "Life_Flasks", ManaFlask: "Mana_Flasks", UtilityFlask: "Charms",
};
const ARMOUR_PAGE: Record<string, string> = {
  "Body Armour": "Body_Armours", Helmet: "Helmets", Gloves: "Gloves", Boots: "Boots",
};
const ATTR_TAGS = ["str_dex_int", "str_dex", "str_int", "dex_int", "str", "dex", "int"];
const DOMAINS: ModDomain[] = ["item", "desecrated", "misc", "flask", "conquerors"];

function weightPageFor(name: string, itemClass: string, tags: string[], pages: Set<string>): string | null {
  if (itemClass === "Jewel") {
    const p = name.replace(/ /g, "_");
    return pages.has(p) ? p : null;
  }
  const armour = ARMOUR_PAGE[itemClass];
  if (armour) {
    const attr = ATTR_TAGS.find((a) => tags.includes(`${a}_armour`));
    if (!attr) return null;
    const p = `${armour}_${attr}`;
    return pages.has(p) ? p : null;
  }
  const p = CLASS_PAGE[itemClass];
  return p && pages.has(p) ? p : null;
}

function main() {
  const version = readFileSync("data/repoe/version.txt", "utf8").trim();
  const rawBases: Record<string, any> = JSON.parse(readFileSync("data/repoe/base_items.json", "utf8"));
  const rawMods: Record<string, any> = JSON.parse(readFileSync("data/repoe/mods.min.json", "utf8"));
  const weightsFile = existsSync("data/weights/poe2db.json")
    ? JSON.parse(readFileSync("data/weights/poe2db.json", "utf8"))
    : { pages: {}, fetchedAt: null, source: "none" };
  const pageNames = new Set(Object.keys(weightsFile.pages));

  // Implicit stats that change affix capacity (e.g. Absent Amulet: -1 prefix, -1 suffix).
  const capacityDelta = (implicitIds: string[]) => {
    let p = 0;
    let s = 0;
    for (const id of implicitIds) {
      for (const st of rawMods[id]?.stats ?? []) {
        if (st.id === "local_maximum_prefixes_allowed_+") p += st.min;
        if (st.id === "local_maximum_suffixes_allowed_+") s += st.min;
      }
    }
    return { p, s };
  };

  const bases: BaseItem[] = [];
  for (const [id, b] of Object.entries(rawBases)) {
    if (b.release_state !== "released" || !CRAFTABLE_CLASSES.has(b.item_class)) continue;
    const tags: string[] = b.tags ?? [];
    const implicits: string[] = b.implicits ?? [];
    const isJewel = b.item_class === "Jewel";
    const isFlask = ["LifeFlask", "ManaFlask", "UtilityFlask"].includes(b.item_class);
    const cap = capacityDelta(implicits);
    bases.push({
      id,
      name: b.name,
      itemClass: b.item_class,
      tags,
      dropLevel: b.drop_level ?? 1,
      implicits,
      weightPage: weightPageFor(b.name, b.item_class, tags, pageNames),
      maxPrefixes: (isJewel ? 2 : 3) + cap.p,
      maxSuffixes: (isJewel ? 2 : 3) + cap.s,
      allowedRarities: isFlask ? ["Normal", "Magic", "Unique"] : ["Normal", "Magic", "Rare", "Unique"],
      ...(b.visual_identity?.dds_file ? { art: String(b.visual_identity.dds_file).replace(/\.dds$/, "") } : {}),
    });
  }

  const craftModIds = new Set<string>();
  const craftSide = new Map<string, "prefix" | "suffix">();
  for (const pw of Object.values<any>(weightsFile.pages)) {
    for (const c of pw.crafts ?? []) {
      craftModIds.add(c.modId);
      if (!craftSide.has(c.modId)) craftSide.set(c.modId, c.side);
    }
  }

  const mods: ModDef[] = [];
  for (const [id, m] of Object.entries(rawMods)) {
    const isCraft = craftModIds.has(id);
    if (!isCraft && !DOMAINS.includes(m.domain)) continue;
    if (!isCraft && m.generation_type !== "prefix" && m.generation_type !== "suffix") continue;
    const spawn: Array<[string, number]> = (m.spawn_weights ?? []).map((s: any) => [s.tag, s.weight]);
    const spawns = spawn.some(([, w]) => w > 0);
    if (!spawns && !isCraft) continue; // can never appear
    const side =
      m.generation_type === "suffix" || m.generation_type === "prefix" ? m.generation_type : (craftSide.get(id) ?? "prefix");
    mods.push({
      id,
      name: m.name ?? "",
      side,
      domain: DOMAINS.includes(m.domain) ? m.domain : "item",
      type: m.type ?? id,
      groups: m.groups ?? [],
      level: m.required_level ?? 1,
      tags: m.implicit_tags ?? [],
      spawn,
      text: m.text ?? "",
      stats: (m.stats ?? []).map((s: any) => ({ id: s.id, min: s.min, max: s.max })),
      essenceOnly: !!m.is_essence_only,
      ...(spawns ? {} : { craftOnly: true }),
    });
  }

  const weightPages: EngineData["weightPages"] = {};
  for (const [page, pw] of Object.entries<any>(weightsFile.pages)) weightPages[page] = { weights: pw.weights, crafts: pw.crafts ?? [] };

  const data: EngineData = {
    gameVersion: version,
    weightsFetchedAt: weightsFile.fetchedAt,
    weightsSource: weightsFile.source,
    bases,
    mods,
    weightPages,
  };
  mkdirSync("data/generated", { recursive: true });
  writeFileSync("data/generated/engine-data.json", JSON.stringify(data));
  const unmapped = bases.filter((b) => !b.weightPage).map((b) => `${b.itemClass}:${b.name}`);
  console.log(`game ${version}: ${bases.length} bases, ${mods.length} mods, ${Object.keys(weightPages).length} weight pages`);
  console.log(`bases without weight page: ${unmapped.length}`, unmapped.slice(0, 12).join(", "));
}

main();
