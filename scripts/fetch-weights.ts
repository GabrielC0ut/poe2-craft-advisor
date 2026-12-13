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
import { writeFileSync, mkdirSync, readFileSync, existsSync } from "node:fs";

const ARMOUR_SUBTYPES = ["str", "dex", "int", "str_dex", "str_int", "dex_int", "str_dex_int"];
const ARMOUR_CLASSES = ["Body_Armours", "Helmets", "Gloves", "Boots"];
const PLAIN_PAGES = [
  "Amulets", "Rings", "Belts", "Quivers", "Foci", "Bucklers", "Charms", "Life_Flasks", "Mana_Flasks",
  "Tower_Shields", "Crest_Shields", "Targes", "Traps",
  "Bows", "Crossbows", "Wands", "Staves", "Quarterstaves", "Sceptres", "Spears", "Talismans", "Flails",
  "Claws", "Daggers", "One_Hand_Maces", "Two_Hand_Maces", "One_Hand_Swords", "Two_Hand_Swords",
  "One_Hand_Axes", "Two_Hand_Axes",
  "Ruby", "Emerald", "Sapphire", "Time-Lost_Ruby", "Time-Lost_Emerald", "Time-Lost_Sapphire", "Diamond", "Time-Lost_Diamond",
];

export const POE2DB_PAGES: string[] = [
  ...ARMOUR_CLASSES.flatMap((c) => ARMOUR_SUBTYPES.map((s) => `${c}_${s}`)),
  ...PLAIN_PAGES,
];

const SECTIONS = ["normal", "desecrated", "corrupted"] as const;
export const UA = "poe2-craft-advisor/0.1 (non-commercial fan tool; github.com/GabrielC0ut/poe2-craft-advisor)";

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

export function extractModsView(html: string): any | null {
  const marker = "new ModsView(";
  const i = html.indexOf(marker);
  if (i < 0) return null;
  // Walk a balanced JSON object starting at the first "{".
  const start = i + marker.length;
  // Pages without a table (e.g. Crest_Shields in 1.0) hold "new ModsView([])".
  if (html[start] !== "{") return null;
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

/**
 * Since the 1.0 update poe2db hides mod ids (hover links are encrypted and essence rows lost
 * their Code), so rows are matched to RePoE mods by side + required level + text (+ affix name).
 */
export function normText(t: string): string {
  return t
    .replace(/<br\s*\/?>|\n/gi, " / ")
    .replace(/<[^>]+>/g, "")
    .replace(/\[([^\]|]+)\|([^\]]+)\]/g, "$2")
    .replace(/\[([^\]]+)\]/g, "$1")
    .replace(/[—–]/g, "-")
    .replace(/[+-]?\(?\d+(\.\d+)?(\s*-\s*\d+(\.\d+)?)?\)?/g, "#")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase()
    .split(" / ")
    .map((l) => l.trim())
    .sort() // hybrid mods: poe2db and RePoE list the lines in different orders
    .join(" / ");
}

export class RepoeIndex {
  private byKey = new Map<string, string[]>();
  constructor(mods: Record<string, any>) {
    for (const [id, m] of Object.entries(mods)) {
      if (m.generation_type !== "prefix" && m.generation_type !== "suffix") continue;
      const k = `${m.generation_type}|${m.required_level}|${normText(String(m.text ?? ""))}`;
      const list = this.byKey.get(k) ?? [];
      list.push(id);
      this.byKey.set(k, list);
      const kn = `${k}|${m.name ?? ""}`;
      this.byKey.set(kn, [...(this.byKey.get(kn) ?? []), id]);
      if (m.name) {
        const nk = `name|${m.generation_type}|${m.required_level}|${m.name}`;
        this.byKey.set(nk, [...(this.byKey.get(nk) ?? []), id]);
      }
    }
  }
  /** Best RePoE id for a poe2db row, or null when it can't be told apart. */
  find(side: "prefix" | "suffix", level: number, text: string, name?: string, domain?: string, mods?: Record<string, any>): string | null {
    return this.findAll(side, level, text, name, domain, mods)[0] ?? null;
  }

  /** All candidate RePoE ids, best first (e.g. local and global Attack Speed share their text). */
  findAll(side: "prefix" | "suffix", level: number, text: string, name?: string, domain?: string, mods?: Record<string, any>): string[] {
    const k = `${side}|${level}|${normText(text)}`;
    let ids = (name && this.byKey.get(`${k}|${name}`)) || this.byKey.get(k) || [];
    // Last resort: same affix name, side and level (text differs only in formatting).
    if (!ids.length && name) ids = this.byKey.get(`name|${side}|${level}|${name}`) ?? [];
    if (ids.length > 1 && domain && mods) {
      const d = ids.filter((id) => mods[id]?.domain === domain);
      if (d.length) ids = d;
    }
    return ids;
  }
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const out: Record<string, PageWeights> = {};
  const repoeMods: Record<string, any> = existsSync("data/repoe/mods.min.json")
    ? JSON.parse(readFileSync("data/repoe/mods.min.json", "utf8"))
    : {};
  const index = new RepoeIndex(repoeMods);
  let matched = 0;
  let unmatched = 0;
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
        const sideName = String(row.ModGenerationTypeID) === "1" ? "prefix" : "suffix";
        const code = row.Code ? String(row.Code) : index.find(sideName, Number(row.Level) || 1, String(row.str ?? ""), undefined, "item", repoeMods);
        if (!item || !code) continue;
        const kind = row.IsAlloy ? "alloy" : section === "liquid" ? "liquid" : section === "perfect_essence" ? "perfect_essence" : "essence";
        pw.crafts.push({
          item,
          modId: code,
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
        const side = String(row.ModGenerationTypeID) === "1" ? "prefix" : "suffix";
        const domain = section === "desecrated" ? "desecrated" : "item";
        let id = modIdFromHover(row.hover);
        if (!id) {
          id = index.find(side, Number(row.Level) || 1, String(row.str ?? ""), String(row.Name ?? ""), domain, repoeMods);
          if (id) matched++;
          else unmatched++;
        }
        const w = Number(row.DropChance);
        if (id && Number.isFinite(w)) pw.weights[id] = w;
      }
    }
    out[page] = pw;
    console.log(`${page}: ${Object.keys(pw.weights).length} weights, ${pw.crafts.length} guaranteed crafts`);
    await sleep(1000); // be polite
  }
  if (matched || unmatched) console.log(`matched ${matched} rows by text, ${unmatched} not found in RePoE`);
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
