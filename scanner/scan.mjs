import { readFile, writeFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";

import { evaluateCrafts } from "./opportunities.mjs";

import { buildUsage, currentTradeLeague, matchRecipes } from "./season.mjs";

const catalog = JSON.parse(await readFile(new URL("../src/engine/build-watch.json", import.meta.url), "utf8"));
const headers = {"User-Agent": "PoE2CraftAdvisor/1.0 (+https://github.com/GabrielC0ut/poe2-craft-advisor)"};
const root = "https://poe.ninja/poe2/api/economy/";
const leagueList = await fetch(root + "leagues", {headers, signal: AbortSignal.timeout(30000)});
if (!leagueList.ok) throw Error("League discovery failed: " + leagueList.status);
let league;
try {
  league = currentTradeLeague(await leagueList.json());
} catch (error) {
  // Between leagues (e.g. before 1.0 launches) poe.ninja lists only permanent leagues:
  // keep the last snapshot and skip this run instead of failing every hour.
  console.log("Skipped: " + error.message);
  process.exit(0);
}
const slug = name => name.toLowerCase().replace(/['’]/g, "").replaceAll(" ", "-");
const output = resolve(process.argv[2] || "snapshots");
const prices = new Map();
let unit;
for (const type of ["Currency", "Abyss", "Ritual", "Essences", "Runes", "Verisium", "Expedition", "Delirium", "Breach", "Conquerors"]) {
  const url = new URL("exchange/current/overview", root);
  url.search = new URLSearchParams({league, type}).toString();
  const response = await fetch(url, {headers, signal: AbortSignal.timeout(30000)});
  if (response.status === 404) continue;
  if (!response.ok) throw Error(type + ": " + response.status);
  const {core, lines, items = []} = await response.json();
  if (Array.isArray(lines) && !lines.length) continue;
  if (!core?.primary || !Array.isArray(lines)) throw Error("Unexpected overview: " + type);
  if (unit && unit !== core.primary) throw Error("Mixed reference currencies");
  unit = core.primary;
  prices.set(unit, 1);
  for (const line of lines) {
    if (!(Number.isFinite(line.primaryValue) && line.primaryValue > 0)) continue;
    prices.set(line.id, line.primaryValue);
    const item = (items.length ? items : core.items ?? []).find(i => i.id === line.id);
    if (item?.name) prices.set(slug(item.name), line.primaryValue);
  }
}
const rows = [];
for (const orb of ["exalted-orb", "chaos-orb", "regal-orb", "orb-of-augmentation", "orb-of-transmutation"]) {
  for (const [input, result] of [["perfect-" + orb, "greater-" + orb], ["greater-" + orb, orb]]) {
    const cost = prices.get(input), sale = prices.get(result);
    if (cost && sale) rows.push({name: input + " → 3 × " + result, cost, margin: 3 * sale - cost});
  }
}
unit ??= "unknown";
rows.sort((a,b) => b.margin - a.margin);
const baskets = {
  "Putrefaction helmet": ["omen-of-putrefaction", "preserved-rib"],
  "Physical bow": ["greater-essence-of-abrasion", "preserved-jawbone", "omen-of-the-liege"],
  "Tablet (Regal + Exalt finish)": ["regal-orb", "exalted-orb"]
};
for (const recipe of Object.values(catalog)) baskets[recipe.name] = recipe.materials.map(slug);
const materials = Object.entries(baskets).map(([name, inputs]) => ({
  name, inputs, cost: inputs.every(id => prices.has(id)) ? inputs.reduce((sum,id) => sum + prices.get(id), 0) : null
}));
const now = new Date();
const checked = now.toISOString();
await mkdir(output, {recursive:true});
const path = resolve(output, "history.json");
let history = [];
try { history = JSON.parse(await readFile(path, "utf8")); }
catch (err) { if (err.code !== "ENOENT") throw err; }
const hour = checked.slice(0,13);
// Keep 30 days (720 hourly snapshots). Only the last 24 keep their bulky build sample; older ones
// keep prices (rows, materials) for the history charts, so the file stays small.
history = history.filter(s => s.league === league && s.checked.slice(0,13) !== hour).slice(-719)
  .map((s, i, all) => i < all.length - 23 ? {league: s.league, unit: s.unit, checked: s.checked, rows: s.rows, materials: s.materials} : s);
const previous = history.at(-1);
const sales = JSON.parse(await readFile(new URL("./sales.json", import.meta.url), "utf8"));
const usage = await buildUsage(league, checked, previous);
const evaluated = evaluateCrafts(materials, sales, previous, {league, unit, checked});
const snapshot = {
  league, unit, checked, rows,
  previousCheck: previous?.unit === unit ? previous.checked : null,
  materials: evaluated, buildUsage: usage, candidates: matchRecipes(usage, catalog, evaluated)
};
await writeFile(path, JSON.stringify([...history, snapshot]));
await writeFile(resolve(output, "latest.json"), JSON.stringify(snapshot, null, 2) + "\n");
