/**
 * 1.0 bridge: poe2db already shows the 1.0 modifier lists, RePoE is still on 0.5.5.
 *
 * Takes the 0.5.5 engine data and makes each poe2db page's mod pool match 1.0 exactly:
 *  - rows that match a RePoE mod (side + level + text, + affix name) keep that mod, with the 1.0 weight;
 *  - RePoE mods that are not on the 1.0 page stop rolling on that page's bases;
 *  - new 1.0 rows become new mods (stats copied from a RePoE mod with the same wording when one exists).
 * Pages poe2db no longer has (the old Shields_* pages) keep the hand-written interim rules.
 *
 * Usage:  npm run data:build && npm run data:poe2db-1.0          (fetch + apply)
 *         npm run data:build && npm run data:poe2db-1.0 -- --offline   (re-apply the saved rows)
 * Once RePoE publishes 1.0, run `npm run data` instead: this bridge is no longer needed.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import type { BaseItem, EngineData, GuaranteedCraft, ModDef, ModDomain, Side } from "../src/engine/types";
import { applyInterim1_0 } from "../src/engine/interim1_0";
import { POE2DB_PAGES, RepoeIndex, UA, extractModsView, normText } from "./fetch-weights";

const ROWS_FILE = "data/weights/poe2db-1_0.json";
const ENGINE_FILE = "data/generated/engine-data.json";
export const BRIDGE_TAG = "+poe2db-1.0";

/** [side, affix name, level, text, families, weight, implicit tags] */
type Row = [Side, string, number, string, string[], number, string[]];
interface CraftRow { item: string; side: Side; level: number; text: string; kind: GuaranteedCraft["kind"]; removes: boolean }
interface PageRows { normal: Row[]; desecrated: Row[]; crafts: CraftRow[] }

const clean = (s: string) =>
  s.replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "").replace(/[—–]/g, "-").replace(/[ \t]+/g, " ").trim();

async function fetchRows(): Promise<Record<string, PageRows>> {
  const out: Record<string, PageRows> = {};
  for (const page of POE2DB_PAGES) {
    const res = await fetch(`https://poe2db.tw/us/${page}`, { headers: { "User-Agent": UA } });
    const view = res.ok ? extractModsView(await res.text()) : null;
    await new Promise((r) => setTimeout(r, 800));
    if (!view) {
      console.warn(`skip ${page}: ${res.ok ? "no modifier table" : `HTTP ${res.status}`}`);
      continue;
    }
    const rows = (section: string): Row[] =>
      (Array.isArray(view[section]) ? view[section] : []).map((r: any) => [
        String(r.ModGenerationTypeID) === "1" ? "prefix" : "suffix",
        String(r.Name ?? ""),
        Number(r.Level) || 1,
        clean(String(r.str ?? "")),
        Array.isArray(r.ModFamilyList) ? r.ModFamilyList.map(String) : [],
        Number(r.DropChance) || 0,
        Array.isArray(r.fossil_no) ? r.fossil_no.map(String) : [],
      ]);
    const crafts: CraftRow[] = [];
    for (const section of ["essence", "perfect_essence", "liquid"]) {
      for (const r of Array.isArray(view[section]) ? view[section] : []) {
        const item = String(r.Name ?? "").replace(/<[^>]+>/g, "").trim();
        if (!item) continue;
        const kind = r.IsAlloy ? "alloy" : section === "liquid" ? "liquid" : section === "perfect_essence" ? "perfect_essence" : "essence";
        crafts.push({
          item, kind, level: Number(r.Level) || 1, text: clean(String(r.str ?? "")),
          side: String(r.ModGenerationTypeID) === "1" ? "prefix" : "suffix",
          removes: !!r.Removes || kind !== "essence",
        });
      }
    }
    out[page] = { normal: rows("normal"), desecrated: rows("desecrated"), crafts };
    console.log(`${page}: ${out[page]!.normal.length} mods, ${out[page]!.desecrated.length} desecrated, ${crafts.length} crafts`);
  }
  return out;
}

/** Numbers in a mod line, in order: "(13-15)" -> [13,15], "+1" -> [1,1]. */
function ranges(text: string): Array<[number, number]> {
  const out: Array<[number, number]> = [];
  const re = /\((-?\d+(?:\.\d+)?)-(-?\d+(?:\.\d+)?)\)|(-?\d+(?:\.\d+)?)/g;
  for (let m; (m = re.exec(text)); ) {
    if (m[3] !== undefined) out.push([Number(m[3]), Number(m[3])]);
    else out.push([Number(m[1]), Number(m[2])]);
  }
  return out;
}

export function applyPoe2db1_0(raw: EngineData, pages: Record<string, PageRows>, repoeMods: Record<string, any>): EngineData {
  const index = new RepoeIndex(repoeMods);
  const covered = Object.keys(pages).filter((p) => raw.bases.some((b) => b.weightPage === p));
  const pageTag = (p: string) => `p2db:${p}`;
  const isJewelPage = (p: string) => raw.bases.some((b) => b.weightPage === p && b.itemClass === "Jewel");

  const mods: ModDef[] = raw.mods.map((m) => ({ ...m, spawn: m.spawn.map((s) => [...s] as [string, number]) }));
  const byId = new Map(mods.map((m) => [m.id, m]));
  // RePoE wording -> an existing mod, to copy stat ids / type / groups for new tiers.
  const byShape = new Map<string, ModDef>();
  for (const m of mods) {
    const k = `${m.side}|${normText(m.text)}`;
    if (!byShape.has(k) || m.domain === "item") byShape.set(k, m);
  }

  const bases: BaseItem[] = raw.bases.map((b) =>
    b.weightPage && covered.includes(b.weightPage) ? { ...b, tags: [pageTag(b.weightPage), ...b.tags] } : b,
  );
  const weightPages: EngineData["weightPages"] = { ...raw.weightPages };
  const synthetic = new Map<string, ModDef>(); // key -> new mod
  const familyType = new Map<string, { type: string; groups: string[] }>();
  let matched = 0;
  let created = 0;
  const retuned = new Set<string>();

  for (const page of covered) {
    const rows = pages[page]!;
    const allowed = new Map<string, number>(); // mod id -> weight
    const domains: ModDomain[] = [isJewelPage(page) ? "misc" : "item"];
    if (rows.desecrated.length) domains.push("desecrated");

    const pageBases = bases.filter((b) => b.weightPage === page);
    const take = (row: Row, domain: ModDomain) => {
      const [side, name, level, text, families, weight, tags] = row;
      const ids = index.findAll(side, level, text, name, domain, repoeMods).filter((x) => byId.get(x)?.domain === domain);
      const id = ids.find((x) => pageBases.some((b) => spawnsOn(byId.get(x)!, b))) ?? ids[0];
      if (id && byId.has(id)) {
        matched++;
        allowed.set(id, weight);
        const m = byId.get(id)!;
        // Same mod, new 1.0 numbers or affix name: take poe2db's.
        const vals = ranges(text);
        const statVals = m.stats.filter((st) => !(st.min === 0 && st.max === 0));
        const differs = vals.length === statVals.length && vals.some(([a, b], i) => statVals[i]!.min !== a || statVals[i]!.max !== b);
        if (differs && !retuned.has(m.id)) {
          let k = 0;
          m.stats = m.stats.map((st) => (st.min === 0 && st.max === 0 ? st : { ...st, min: vals[k]![0], max: vals[k++]![1] }));
          m.text = text;
          retuned.add(m.id);
        }
        if (name && m.name !== name && !retuned.has(`name:${m.id}`)) {
          m.name = name;
          retuned.add(`name:${m.id}`);
        }
        const fk = `${domain}|${side}|${families.join(",")}`;
        if (!familyType.has(fk)) familyType.set(fk, { type: m.type, groups: m.groups });
        return;
      }
      const key = `${domain}|${side}|${name}|${level}|${normText(text)}`;
      let mod = synthetic.get(key);
      if (!mod) {
        const fk = `${domain}|${side}|${families.join(",")}`;
        const shape = byShape.get(`${side}|${normText(text)}`);
        if (!familyType.has(fk) && shape) familyType.set(fk, { type: shape.type, groups: shape.groups });
        const fam = familyType.get(fk) ?? { type: `P2DB_${families.join("_") || name}`, groups: families };
        familyType.set(fk, fam);
        const vals = ranges(text);
        mod = {
          id: `P2DB_${domain}_${side[0]}_${name.replace(/[^A-Za-z0-9]+/g, "")}_${level}`,
          name, side, domain, type: fam.type, groups: fam.groups, level,
          tags: tags.length ? tags : (shape?.tags ?? []),
          spawn: [["default", 0]],
          text,
          stats: vals.map(([min, max], i) => ({ id: shape?.stats[i]?.id ?? `p2db_stat_${i}`, min, max })),
          essenceOnly: false,
        };
        while (byId.has(mod.id)) mod.id += "_";
        synthetic.set(key, mod);
        byId.set(mod.id, mod);
        created++;
      }
      allowed.set(mod.id, weight);
    };
    for (const r of rows.normal) take(r, domains[0]!);
    for (const r of rows.desecrated) take(r, "desecrated");

    // Make the page's pool exactly the 1.0 list.
    const tag = pageTag(page);
    for (const m of byId.values()) {
      if (!domains.includes(m.domain) || m.essenceOnly || m.craftOnly) continue;
      const w = allowed.get(m.id);
      if (w !== undefined) m.spawn.unshift([tag, Math.max(1, w)]);
      else if (pageBases.some((b) => spawnsOn(m, b))) m.spawn.unshift([tag, 0]);
    }

    const weights: Record<string, number> = {};
    for (const [id, w] of allowed) weights[id] = w;
    const old = raw.weightPages[page]?.crafts ?? [];
    const crafts: GuaranteedCraft[] = [];
    for (const c of rows.crafts) {
      const shapeMatch = [...synthetic.values()].find((m) => m.side === c.side && m.level === c.level && normText(m.text) === normText(c.text));
      const modId = index.find(c.side, c.level, c.text, undefined, "item", repoeMods) ?? shapeMatch?.id
        ?? old.find((o) => o.item === c.item && o.side === c.side)?.modId;
      if (modId) crafts.push({ item: c.item, modId, side: c.side, level: c.level, removes: c.removes, kind: c.kind });
    }
    weightPages[page] = { weights, crafts: crafts.length ? crafts : old };
  }

  console.log(`1.0 bridge: ${covered.length} pages, ${matched} rows kept (${retuned.size} retuned), ${created} new mods`);
  return {
    ...raw,
    gameVersion: `${raw.gameVersion}${BRIDGE_TAG}`,
    weightsFetchedAt: new Date().toISOString(),
    bases,
    mods: [...mods, ...synthetic.values()],
    weightPages,
  };
}

function spawnsOn(m: ModDef, b: BaseItem): boolean {
  for (const [t, w] of m.spawn) if (b.tags.includes(t)) return w > 0;
  return false;
}

async function main() {
  const offline = process.argv.includes("--offline");
  let raw = JSON.parse(readFileSync(ENGINE_FILE, "utf8")) as EngineData;
  if (!raw.gameVersion.startsWith("0.")) return console.log(`engine data is ${raw.gameVersion}: no bridge needed`);
  if (raw.gameVersion.includes(BRIDGE_TAG)) throw new Error("already bridged: run `npm run data:build` first");
  const pages = offline && existsSync(ROWS_FILE) ? JSON.parse(readFileSync(ROWS_FILE, "utf8")).pages : await fetchRows();
  if (!offline) {
    writeFileSync(ROWS_FILE, JSON.stringify({ source: "https://poe2db.tw (CC BY-NC-SA 3.0)", fetchedAt: new Date().toISOString(), pages }));
  }
  raw = applyInterim1_0(raw); // hand rules first (shields etc.), then the 1.0 lists override them per page
  raw.gameVersion = raw.gameVersion.replace("+1.0-interim", "");
  const repoeMods = JSON.parse(readFileSync("data/repoe/mods.min.json", "utf8"));
  writeFileSync(ENGINE_FILE, JSON.stringify(applyPoe2db1_0(raw, pages, repoeMods)));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
