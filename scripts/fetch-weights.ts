/**
 * Downloads community mod-weight estimates from poe2db.tw.
 *
 * poe2db publishes a "DropChance" per modifier on each item class page. These are
 * community estimates (Krakenbul's recombinator tests, trade-listing parsing for
 * jewels/charms/tablets/waystones), NOT game data. poe2db content is CC BY-NC-SA 3.0:
 * this project is non-commercial and credits poe2db in the README and in the output file.
 *
 * Output: data/weights/poe2db.json
 */
import { writeFileSync, mkdirSync } from "node:fs";

const ARMOUR_SUBTYPES = ["str", "dex", "int", "str_dex", "str_int", "dex_int", "str_dex_int"];
const ARMOUR_CLASSES = ["Body_Armours", "Helmets", "Gloves", "Boots"];
const SHIELD_SUBTYPES = ["str", "str_dex", "str_int"];
const PLAIN_PAGES = [
  "Amulets", "Rings", "Belts", "Quivers", "Foci", "Bucklers", "Charms", "Life_Flasks", "Mana_Flasks",
  "Bows", "Crossbows", "Wands", "Staves", "Quarterstaves", "Sceptres", "Spears", "Talismans", "Flails",
  "Claws", "Daggers", "One_Hand_Maces", "Two_Hand_Maces", "One_Hand_Swords", "Two_Hand_Swords",
  "One_Hand_Axes", "Two_Hand_Axes",
  "Ruby", "Emerald", "Sapphire", "Time-Lost_Ruby", "Time-Lost_Emerald", "Time-Lost_Sapphire", "Diamond", "Time-Lost_Diamond",
];

export const POE2DB_PAGES: string[] = [
  ...ARMOUR_CLASSES.flatMap((c) => ARMOUR_SUBTYPES.map((s) => `${c}_${s}`)),
  ...SHIELD_SUBTYPES.map((s) => `Shields_${s}`),
  ...PLAIN_PAGES,
];

const SECTIONS = ["normal", "desecrated", "corrupted"] as const;
const UA = "poe2-craft-advisor/0.1 (non-commercial fan tool; github.com/GabrielC0ut/poe2-craft-advisor)";

interface GuaranteedCraft {
  item: string; // e.g. "Greater Essence of Sorcery", "Celestial Alloy", "Potent Liquid Contempt"
  modId: string; // RePoE mod id
  side: "prefix" | "suffix";
  level: number;
  /** Perfect/corrupted essences, alloys and liquid emotions remove a random mod first. */
  removes: boolean;
  kind: "essence" | "perfect_essence" | "alloy" | "liquid";
}

interface PageWeights {
  itemClass: string | null;
  weights: Record<string, number>; // RePoE mod id -> weight
  sections: Record<string, number>; // section -> count
  crafts: GuaranteedCraft[];
}

function extractModsView(html: string): any | null {
  const marker = "new ModsView(";
  const i = html.indexOf(marker);
  if (i < 0) return null;
  // Walk a balanced JSON object starting at the first "{".
  const start = i + marker.length;
  let depth = 0;
  let inStr = false;
  let esc = false;
  for (let j = start; j < html.length; j++) {
    const ch = html[j];
    if (inStr) {
      if (esc) esc = false;
      else if (ch === "\\") esc = true;
      else if (ch === '"') inStr = false;
      continue;
    }
    if (ch === '"') inStr = true;
    else if (ch === "{") depth++;
    else if (ch === "}") {
      depth--;
      if (depth === 0) return JSON.parse(html.slice(start, j + 1));
    }
  }
  return null;
}

function modIdFromHover(hover: unknown): string | null {
  if (typeof hover !== "string") return null;
  const m = /Mods%2F([^&]+)$/.exec(hover);
  return m ? decodeURIComponent(m[1]!) : null;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const out: Record<string, PageWeights> = {};
  for (const page of POE2DB_PAGES) {
    const res = await fetch(`https://poe2db.tw/us/${page}`, { headers: { "User-Agent": UA } });
    if (!res.ok) {
      console.warn(`skip ${page}: HTTP ${res.status}`);
      await sleep(1000);
      continue;
    }
    const view = extractModsView(await res.text());
    if (!view) {
      console.warn(`skip ${page}: no modifier table`);
      await sleep(1000);
      continue;
    }
    const pw: PageWeights = { itemClass: view.opt?.ItemClassesCode ?? null, weights: {}, sections: {}, crafts: [] };
    for (const section of ["essence", "perfect_essence", "liquid"]) {
      const rows: any[] = Array.isArray(view[section]) ? view[section] : [];
      for (const row of rows) {
        const item = String(row.Name ?? "").replace(/<[^>]+>/g, "").trim();
        if (!item || !row.Code) continue;
        const kind = row.IsAlloy ? "alloy" : section === "liquid" ? "liquid" : section === "perfect_essence" ? "perfect_essence" : "essence";
        pw.crafts.push({
          item,
          modId: String(row.Code),
          side: String(row.ModGenerationTypeID) === "1" ? "prefix" : "suffix",
          level: Number(row.Level) || 1,
          removes: !!row.Removes || kind !== "essence",
          kind,
        });
      }
    }
    for (const section of SECTIONS) {
      const rows: any[] = Array.isArray(view[section]) ? view[section] : [];
      pw.sections[section] = rows.length;
      for (const row of rows) {
        const id = modIdFromHover(row.hover);
        const w = Number(row.DropChance);
        if (id && Number.isFinite(w)) pw.weights[id] = w;
      }
    }
    out[page] = pw;
    console.log(`${page}: ${Object.keys(pw.weights).length} weights, ${pw.crafts.length} guaranteed crafts`);
    await sleep(1000); // be polite
  }
  mkdirSync("data/weights", { recursive: true });
  writeFileSync(
    "data/weights/poe2db.json",
    JSON.stringify(
      {
        source: "https://poe2db.tw (CC BY-NC-SA 3.0). Community estimates, not game data.",
        fetchedAt: new Date().toISOString(),
        pages: out,
      },
      null,
      0,
    ),
  );
  console.log(`wrote ${Object.keys(out).length} pages`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
